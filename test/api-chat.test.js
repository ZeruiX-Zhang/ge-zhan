const test = require("node:test");
const assert = require("node:assert/strict");

const handler = require("../api/chat");

function request(overrides = {}) {
  return {
    method: "POST",
    headers: {
      host: "portfolio.example",
      origin: "https://portfolio.example",
      "content-type": "application/json"
    },
    socket: { remoteAddress: "127.0.0.1" },
    body: { question: "物流单证项目的准确率是多少？", history: [] },
    ...overrides
  };
}

async function invoke(req) {
  let body = "";
  const headers = {};
  const res = {
    statusCode: 200,
    setHeader(name, value) { headers[name.toLowerCase()] = value; },
    write(value) { body += value; },
    end(value = "") { body += value; }
  };
  await handler(req, res);
  return { status: res.statusCode, headers, body };
}

test("rejects unsupported methods", async () => {
  const result = await invoke(request({ method: "GET" }));
  assert.equal(result.status, 405);
  assert.equal(result.headers.allow, "POST");
});

test("requires a same-origin JSON request", async () => {
  process.env.DEEPSEEK_API_KEY = "test-key";
  const crossOrigin = await invoke(request({
    headers: { host: "portfolio.example", origin: "https://attacker.example", "content-type": "application/json" }
  }));
  assert.equal(crossOrigin.status, 403);

  const wrongType = await invoke(request({
    headers: { host: "portfolio.example", origin: "https://portfolio.example", "content-type": "text/plain" }
  }));
  assert.equal(wrongType.status, 415);
});

test("validates empty questions", async () => {
  process.env.DEEPSEEK_API_KEY = "test-key";
  const result = await invoke(request({
    socket: { remoteAddress: "127.0.0.2" },
    body: { question: "" }
  }));
  assert.equal(result.status, 400);
});

test("retrieves knowledge and streams the upstream answer", async () => {
  process.env.DEEPSEEK_API_KEY = "test-key";
  const originalFetch = global.fetch;
  let upstreamBody;
  global.fetch = async (_url, options) => {
    upstreamBody = JSON.parse(options.body);
    return {
      ok: true,
      body: new ReadableStream({
        start(controller) {
          controller.enqueue(new TextEncoder().encode('data: {"choices":[{"delta":{"content":"测试成功"}}]}\n\ndata: [DONE]\n\n'));
          controller.close();
        }
      })
    };
  };

  try {
    const result = await invoke(request({ socket: { remoteAddress: "127.0.0.3" } }));
    assert.equal(result.status, 200);
    assert.equal(result.body, "测试成功");
    assert.equal(upstreamBody.model, "deepseek-v4-flash");
    assert.equal(upstreamBody.thinking.type, "disabled");
    assert.match(upstreamBody.messages[1].content, /物流履约智能受理平台/);
  } finally {
    global.fetch = originalFetch;
  }
});
