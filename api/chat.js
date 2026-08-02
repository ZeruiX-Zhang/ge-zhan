const knowledge = require("../knowledge/knowledge.json");

const rateBuckets = new Map();
const RATE_WINDOW_MS = 60_000;
const RATE_LIMIT = 12;
const MAX_RATE_BUCKETS = 5_000;
const UPSTREAM_TIMEOUT_MS = 24_000;
const STOP_WORDS = new Set(["什么", "一个", "这个", "那个", "怎么", "如何", "为什么", "可以", "是否", "以及", "关于", "他的", "张若磐", "please", "about", "what", "how", "the", "and"]);

function json(res, status, payload) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.end(JSON.stringify(payload));
}

function clientKey(req) {
  return String(req.headers["x-vercel-forwarded-for"] || req.headers["x-forwarded-for"] || req.socket?.remoteAddress || "unknown")
    .split(",")[0].trim().slice(0, 128);
}

function cleanupRateBuckets(now) {
  for (const [key, bucket] of rateBuckets) {
    if (!bucket.length || now - bucket[bucket.length - 1] >= RATE_WINDOW_MS) rateBuckets.delete(key);
  }
  while (rateBuckets.size > MAX_RATE_BUCKETS) rateBuckets.delete(rateBuckets.keys().next().value);
}

function withinRateLimit(req) {
  const key = clientKey(req);
  const now = Date.now();
  if (rateBuckets.size >= MAX_RATE_BUCKETS) cleanupRateBuckets(now);
  const bucket = (rateBuckets.get(key) || []).filter((time) => now - time < RATE_WINDOW_MS);
  if (bucket.length >= RATE_LIMIT) return false;
  bucket.push(now);
  rateBuckets.delete(key);
  rateBuckets.set(key, bucket);
  return true;
}

function isSameOrigin(req) {
  const origin = String(req.headers.origin || "");
  const host = String(req.headers.host || "");
  if (!origin || origin === "null" || !host) return false;
  try {
    const parsed = new URL(origin);
    return ["http:", "https:"].includes(parsed.protocol) && parsed.host === host;
  } catch {
    return false;
  }
}

function tokens(value) {
  const normalized = String(value || "").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ");
  const latin = normalized.match(/[a-z0-9]{2,}/g) || [];
  const hanRuns = normalized.match(/[\p{Script=Han}]{2,}/gu) || [];
  const han = [];
  for (const run of hanRuns) {
    for (let size = 2; size <= 3; size += 1) {
      for (let i = 0; i <= run.length - size; i += 1) han.push(run.slice(i, i + size));
    }
  }
  return [...new Set([...latin, ...han].filter((token) => !STOP_WORDS.has(token)))];
}

function retrieve(question, limit = 6) {
  const queryTokens = tokens(question);
  const normalizedQuestion = String(question || "").toLowerCase();
  return knowledge.chunks
    .map((chunk) => {
      const title = `${chunk.title} ${chunk.section || ""}`.toLowerCase();
      const body = chunk.text.toLowerCase();
      let score = chunk.type === "resume" ? 0.15 : 0;
      for (const token of queryTokens) {
        if (title.includes(token)) score += 7;
        if (body.includes(token)) score += 2;
      }
      if (/文章|观点|看法|思考|article/.test(normalizedQuestion) && chunk.type === "article") score += 3;
      if (/项目|产品|准确率|成本|rag|agent/.test(normalizedQuestion) && chunk.type === "project") score += 3;
      if (/经历|履历|工作|教育|优势|能力/.test(normalizedQuestion) && chunk.type === "resume") score += 3;
      return { chunk, score };
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ chunk }) => chunk);
}

function parseBody(req) {
  if (req.body && typeof req.body === "object") return Promise.resolve(req.body);
  return new Promise((resolve, reject) => {
    let raw = "";
    req.on("data", (part) => {
      raw += part;
      if (raw.length > 30_000) reject(new Error("Payload too large"));
    });
    req.on("end", () => {
      try { resolve(raw ? JSON.parse(raw) : {}); }
      catch { reject(new Error("Invalid JSON")); }
    });
    req.on("error", reject);
  });
}

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return json(res, 405, { error: "Method not allowed" });
  }
  if (!isSameOrigin(req)) return json(res, 403, { error: "Origin not allowed" });
  const contentType = String(req.headers["content-type"] || "").split(";", 1)[0].trim().toLowerCase();
  if (contentType !== "application/json") return json(res, 415, { error: "Content-Type must be application/json" });
  const contentLength = Number(req.headers["content-length"] || 0);
  if (Number.isFinite(contentLength) && contentLength > 30_000) return json(res, 413, { error: "Payload too large" });
  if (!process.env.DEEPSEEK_API_KEY) return json(res, 503, { error: "DeepSeek API 尚未配置" });
  if (!withinRateLimit(req)) {
    res.setHeader("Retry-After", "60");
    return json(res, 429, { error: "提问过于频繁，请稍后再试" });
  }

  let body;
  try { body = await parseBody(req); }
  catch (error) { return json(res, 400, { error: error.message }); }

  const question = String(body.question || "").trim();
  if (!question || question.length > 600) return json(res, 400, { error: "问题长度需要在 1–600 字之间" });

  const sources = retrieve(question);
  const context = sources.length
    ? sources.map((source, index) => `【资料 ${index + 1}｜${source.title}｜${source.section || source.type}】\n${source.text}`).join("\n\n")
    : "未检索到与问题直接相关的资料。";
  const history = Array.isArray(body.history) ? body.history.slice(-6) : [];
  const safeHistory = history
    .filter((item) => item && ["user", "assistant"].includes(item.role))
    .map((item) => ({ role: item.role, content: String(item.content || "").slice(0, 1000) }));

  const messages = [
    {
      role: "system",
      content: "你是张若磐个人网站中的 AI 助手。只能依据所给资料回答，不得猜测或编造。回答使用第三人称，简洁、自然、具体；涉及项目时优先给出可验证的数字。回答开头或第一段必须自然说明判断依据，例如“结合他负责的《系统操作知识库问答系统（RAG）》项目来看”，不要使用“根据资料”“离线资料”“知识库检索结果”等系统化提示语。如果资料不足，直接说明网站资料中没有相关信息。不要输出电话、私人地址或其他敏感信息。讨论文章观点时，明确区分作者原文观点与客观事实。"
    },
    { role: "user", content: `以下是从网站知识库检索出的资料：\n\n${context}` },
    ...safeHistory,
    { role: "user", content: question }
  ];

  let upstream;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), UPSTREAM_TIMEOUT_MS);
  try {
    upstream = await fetch("https://api.deepseek.com/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.DEEPSEEK_API_KEY}`,
        "Content-Type": "application/json"
      },
      signal: controller.signal,
      body: JSON.stringify({
        model: process.env.DEEPSEEK_MODEL || "deepseek-v4-flash",
        messages,
        thinking: { type: "disabled" },
        temperature: 0.2,
        max_tokens: 900,
        stream: true
      })
    });
  } catch (error) {
    clearTimeout(timeout);
    return json(res, controller.signal.aborted ? 504 : 502, {
      error: controller.signal.aborted ? "DeepSeek 响应超时" : "暂时无法连接 DeepSeek"
    });
  }

  if (!upstream.ok || !upstream.body) {
    clearTimeout(timeout);
    const detail = await upstream.text().catch(() => "");
    console.error("DeepSeek error", upstream.status, detail.slice(0, 500));
    return json(res, 502, { error: "DeepSeek 暂时无法回答" });
  }

  res.statusCode = 200;
  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Accel-Buffering", "no");

  const reader = upstream.body.getReader();
  const decoder = new TextDecoder();
  let pending = "";
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      pending += decoder.decode(value, { stream: true });
      const lines = pending.split("\n");
      pending = lines.pop() || "";
      for (const line of lines) {
        if (!line.startsWith("data: ") || line === "data: [DONE]") continue;
        try {
          const payload = JSON.parse(line.slice(6));
          const text = payload.choices?.[0]?.delta?.content;
          if (text) res.write(text);
        } catch { /* wait for the next complete SSE line */ }
      }
    }
  } catch (error) {
    console.error("Stream interrupted", error);
  }
  clearTimeout(timeout);
  res.end();
};
