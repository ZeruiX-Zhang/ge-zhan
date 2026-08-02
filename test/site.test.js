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
  assert.match(source, /title: t\("仓储管理系统"/);
  assert.match(source, /物料平均查找时间由约 30 分钟缩短至 3 分钟/);
  assert.doesNotMatch(source, /维修与试机环节产能优化|核心配件自产化|克运物流安全管理平台/);
  assert.match(source, /class="article-grid"/);
  assert.match(source, /class="article-card article-link motion-reveal treasure-surface"/);
  assert.match(source, /class="treasure-light" aria-hidden="true"/);
  assert.match(source, /document\.addEventListener\("pointermove", this\._onTreasurePointerMove/);
  assert.match(source, /document\.removeEventListener\("pointermove", this\._onTreasurePointerMove/);
  assert.match(source, /class="contact-footer/);
});
