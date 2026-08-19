const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const source = fs.readFileSync(path.join(root, "首页 v2（浅色）.dc.html"), "utf8");

test("public page has launch metadata and landmarks", () => {
  assert.match(source, /<html lang="zh-CN">/);
  assert.match(source, /<title>张若磐｜AI 产品经理<\/title>/);
  assert.match(source, /<meta name="description"/);
  assert.match(source, /<main id="main-content"/);
  assert.match(source, /class="skip-link"/);
});

test("public page contains no unfinished public placeholders", () => {
  assert.doesNotMatch(source, /〔占位〕|\[Placeholder\]|https:\/\/example\.com|hello@example\.com/);
  assert.doesNotMatch(source, /\bsrc="\{\{/);
});

test("required local runtime and media files exist", () => {
  for (const file of [
    "resources.js",
    "support.js",
    "vendor/react.production.min.js",
    "vendor/react-dom.production.min.js",
    "media/favicon.svg",
    "media/meteor-impact-hero.jpg",
    "Zhangruopan-AI-Homepage-Bookline-v2.mp4"
  ]) {
    assert.equal(fs.existsSync(path.join(root, file)), true, `${file} is missing`);
  }
});

test("agent chat keeps new answers visible and locks controls only while answering", () => {
  assert.match(source, /id="agent-chat-log"/);
  assert.match(source, /scrollChatToBottom\(\)/);
  assert.match(source, /log\.scrollTop = log\.scrollHeight/);
  assert.match(source, /finally \{\s*this\.setState\(\{ chatLoading: false \}/);
  assert.match(source, /class="chat-suggestion"[^>]+disabled="\{\{ chatLoading \}\}"/);
  assert.match(source, /class="chat-send-button"[^>]+disabled="\{\{ chatLoading \}\}"/);
});

test("portfolio uses the motion-inspired visual hierarchy", () => {
  assert.match(source, /class="hero-title hero-name">Zhangruopan/);
  assert.match(source, /谨慎看待技术，理性判断价值，持续提升自己/);
  assert.match(source, /class="hero-metrics"/);
  assert.match(source, /class="ambient-background"/);
  assert.match(source, /\.nav-section-link\.is-active \{ color:#0c0c0f !important/);
  // 2026-07-27 起导航配色为冷调宝石光（spec: docs/specs/2026-07-27-light-trace-design.md）
  assert.match(source, /\.nav-section-link\[data-nav-target="projects"\] \{ --nav-deep:var\(--lx-sapphire-deep\); --nav-accent:var\(--lx-sapphire\)/);
  assert.match(source, /onClick="\{\{ onNavProjects \}\}"/);
  assert.doesNotMatch(source, /nav-oval-breathe/);
  assert.match(source, /class="hero-impact-scene"/);
  assert.match(source, /src="media\/meteor-impact-hero\.jpg"/);
  assert.match(source, /class="project-grid"/);
  assert.match(source, /class="project-card motion-reveal treasure-surface"/);
  assert.match(source, /title: t\("跨境电商 AI 客服与售后 Agent"/);
  assert.match(source, /title: t\("Amazon Listing 内容生产 Copilot"/);
  assert.match(source, /AI Eligible 解决率约 75%/);
  assert.match(source, /单 SKU 核心内容准备时间由约 90 分钟降至约 23 分钟/);
  assert.doesNotMatch(source, /仓储管理系统|深圳嘉航|武警湖北总队/);
  assert.match(source, /class="article-grid"/);
  assert.match(source, /class="article-card article-link motion-reveal treasure-surface"/);
  assert.match(source, /class="treasure-light" aria-hidden="true"/);
  assert.match(source, /document\.addEventListener\("pointermove", this\._onTreasurePointerMove/);
  assert.match(source, /document\.removeEventListener\("pointermove", this\._onTreasurePointerMove/);
  assert.match(source, /class="contact-footer/);
});

test("portfolio resume content matches the latest supplied resume", () => {
  assert.match(source, /长沙佳标电子科技有限公司 · AI 产品经理/);
  assert.match(source, /2021\.08 — 2024\.09/);
  assert.match(source, /产品经理 → AI 产品经理/);
  assert.match(source, /整票一次通过率约 63%/);
  assert.match(source, /同类项目交付周期由约 1 个月缩短至 2 周/);
});
