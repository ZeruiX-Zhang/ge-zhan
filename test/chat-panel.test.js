// Guards the agent chat panel's dark treatment. The panel was the last
// light-theme surface on the site: opaque white glass with near-black text,
// which flew open over a near-black page.
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const source = fs.readFileSync(path.join(root, "首页 v2（浅色）.dc.html"), "utf8");

// The panel markup, from its section comment to the end of the file's body.
const panel = source.slice(source.indexOf("AGENT CHAT PANEL"), source.indexOf("</x-dc>"));

test("panel shell is dark glass, not white", () => {
  assert.match(source, /\.chat-panel \{/);
  const rule = source.match(/\.chat-panel \{([^}]*)\}/)[1];
  assert.match(rule, /backdrop-filter:blur/);
  // Its ground must actually be dark — assert on the channel values rather
  // than a digit pattern, so a re-tint can't sneak a light panel back in.
  const bg = rule.match(/background:rgba\((\d+),(\d+),(\d+)/);
  assert.ok(bg, "panel background must be an rgba() colour");
  const [r, g, b] = bg.slice(1, 4).map(Number);
  assert.ok(Math.max(r, g, b) < 40, `panel ground rgb(${r},${g},${b}) is not dark`);
  assert.doesNotMatch(panel, /background:rgba\(255,255,255,0\.92\)/);
});

test("no near-black text or white fills survive in the panel markup", () => {
  // These were the light-theme text/fill colours; on a dark panel they vanish.
  assert.doesNotMatch(panel, /color:#1a1a1c/);
  assert.doesNotMatch(panel, /background:#1a1a1c/);
  assert.doesNotMatch(panel, /background:rgba\(255,255,255,0\.[68]\d*\)/);
  assert.doesNotMatch(panel, /color:rgba\(26,26,28/);
  assert.doesNotMatch(panel, /background:rgba\(26,26,28/);
});

test("chat controls are styled through classes that use the gem tokens", () => {
  for (const cls of [".chat-close", ".chat-suggestion", ".chat-input", ".chat-send-button"]) {
    const m = source.match(new RegExp(`\\${cls} \\{([^}]*)\\}`));
    assert.ok(m, `${cls} rule missing`);
  }
  // The send button and suggestion hover carry the sapphire light.
  assert.match(source.match(/\.chat-send-button \{([^}]*)\}/)[1], /--lx-sapphire/);
  assert.match(source, /\.chat-suggestion:hover[^{]*\{[^}]*--lx-sapphire/);
});

test("the input placeholder is legible on the dark ground", () => {
  // Browsers default placeholders to a dark grey that disappears on black.
  assert.match(source, /\.chat-input::placeholder \{[^}]*color:rgba\(244,241,234/);
});

test("message bubbles read against the dark panel", () => {
  const map = source.match(/const styledMessages = messages\.map\(\(m\) => \{([\s\S]*?)\n    \}\);/);
  assert.ok(map, "styledMessages mapping missing");
  const body = map[1];
  // The user bubble used the `accent` prop, whose default #1a1a1c is
  // near-invisible on a dark panel; it now carries the sapphire light.
  assert.match(body, /bg: m\.role === "user" \? "#8fc2ff"/);
  assert.match(body, /color: m\.role === "user" \? "#0c0c0f"/);
  // The assistant bubble must be a light-on-dark surface.
  assert.match(body, /rgba\(244,241,234/);
});

test("agent answers can expose contextual source buttons", () => {
  assert.match(panel, /class="chat-reference-list"/);
  assert.match(panel, /class="chat-reference"/);
  assert.match(source, /chatReferences\(question, answer\)/);
  assert.match(source, /查看依据 · RAG 项目/);
  assert.match(source, /openChatReference\(item\.target\)/);
});

test("local fallback answers do not announce offline mode", () => {
  assert.doesNotMatch(source, /当前使用站内离线资料回答/);
  assert.doesNotMatch(source, /Using the site's offline reference answer/);
  assert.match(source, /const offlineReply = this\.agentReply\(trimmed\)/);
});

test("project source links have stable in-page targets", () => {
  for (const anchor of ["project-support", "project-listing", "project-docs", "project-rag"]) {
    assert.match(source, new RegExp(`anchor: "${anchor}"`));
  }
  assert.match(source, /id="\{\{ project\.anchor \}\}"/);
});

test("the panel's edge highlight runs light-to-dark, matching the site's light logic", () => {
  const rule = source.match(/\.chat-panel::before \{([^}]*)\}/);
  assert.ok(rule, ".chat-panel::before rule missing");
  assert.match(rule[1], /--lx-sapphire/);
  assert.match(rule[1], /mask-composite:exclude/);
});
