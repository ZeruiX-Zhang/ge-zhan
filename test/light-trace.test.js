// Guards the "light trace" interaction system (spec:
// docs/specs/2026-07-27-light-trace-design.md). Core invariant: every
// gradient in the interaction system runs left→right with strictly
// increasing luminance — "dark" means low luminance, not a deep hue.
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const source = fs.readFileSync(path.join(root, "首页 v2（浅色）.dc.html"), "utf8");

// Relative luminance of a #rrggbb hex (linear-ish gamma is fine for ordering).
function lum(hex) {
  const n = parseInt(hex.slice(1), 16);
  const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  return 0.2126 * (r / 255) ** 2.2 + 0.7152 * (g / 255) ** 2.2 + 0.0722 * (b / 255) ** 2.2;
}

// Pull a custom property's hex value out of the source CSS.
function tokenHex(name) {
  const m = source.match(new RegExp(`${name}:(#[0-9a-fA-F]{6})`));
  assert.ok(m, `token ${name} is missing`);
  return m[1];
}

const PAIRS = [
  ["--lx-sapphire-deep", "--lx-sapphire"],
  ["--lx-glacier-deep", "--lx-glacier"],
  ["--lx-amethyst-deep", "--lx-amethyst"],
  ["--lx-jade-deep", "--lx-jade"]
];

test("every gem pair is defined and its deep end is truly darker", () => {
  for (const [deep, bright] of PAIRS) {
    const d = lum(tokenHex(deep)), b = lum(tokenHex(bright));
    // The bright end must not just edge past the deep end — it carries the
    // "light" of the design, so demand a decisive gap.
    assert.ok(b > d * 3, `${bright} (${b.toFixed(3)}) must be much brighter than ${deep} (${d.toFixed(3)})`);
  }
});

test("static card border is a permanent left-dark right-bright gradient", () => {
  const rule = source.match(/\.treasure-trace::before \{([^}]*)\}/);
  assert.ok(rule, ".treasure-trace::before rule missing");
  const body = rule[1];
  assert.match(body, /linear-gradient\(90deg/);
  // deep must be listed before bright so the bright end lands on the right.
  const deepAt = body.indexOf("--treasure-deep");
  const brightAt = body.indexOf("--treasure-accent");
  assert.ok(deepAt !== -1 && brightAt !== -1 && deepAt < brightAt,
    "border gradient must run deep → bright");
});

test("comet trace exists, spins via a registered angle property", () => {
  assert.match(source, /@property --lx-trace-angle/);
  assert.match(source, /syntax:\s*["']<angle>["']/);
  assert.match(source, /\.treasure-trace::after \{[^}]*conic-gradient\(from var\(--lx-trace-angle/);
  assert.match(source, /@keyframes lx-trace/);
});

test("hover glow only blooms on the right — the light source side", () => {
  const rule = source.match(/\.treasure-surface:hover,\.treasure-surface:focus-within \{([^}]*)\}/);
  assert.ok(rule, "treasure hover rule missing");
  // A positive x-offset shadow (right side) with the accent is required…
  assert.match(rule[1], /16px 0 [0-9]+px -?[0-9]+px color-mix\(in srgb,var\(--treasure-accent\)/);
  // …and no negative-x accent glow may exist anywhere in the system.
  assert.doesNotMatch(source, /-\d+px 0 \d+px -?\d+px color-mix\(in srgb,var\(--treasure-(accent|deep)\)/);
});

test("key metrics render as left-dark right-bright gradient text", () => {
  for (const sel of ["\\.metric-value", "\\.project-metric strong"]) {
    const rule = source.match(new RegExp(`${sel} \\{([^}]*)\\}`));
    assert.ok(rule, `${sel} rule missing`);
    assert.match(rule[1], /linear-gradient\(90deg/, `${sel} must use a 90deg gradient`);
    assert.match(rule[1], /background-clip:text/, `${sel} must clip to text`);
    const deepAt = rule[1].indexOf("deep");
    const brightAt = rule[1].search(/--treasure-accent|--card-accent(?!-)/);
    assert.ok(deepAt !== -1 && deepAt < brightAt, `${sel} gradient must run deep → bright`);
  }
});

test("section head underline fades in from darkness and ends at its brightest", () => {
  const rule = source.match(/\.section-head::after \{([^}]*)\}/);
  assert.ok(rule, "section-head::after rule missing");
  assert.match(rule[1], /linear-gradient\(90deg,\s*transparent/);
  // A bright star caps the right end.
  assert.match(source, /\.section-head::before \{[^}]*border-radius:50%/);
});

test("the candy palette has fully retired from the interaction system", () => {
  // These five hexes only ever appeared in interactive accents, so none may remain.
  for (const hex of ["#c9b9ff", "#91dcff", "#97ffb7", "#ffab89", "#ffd67d"]) {
    const hits = source.split(hex).length - 1;
    assert.equal(hits, 0, `${hex} still appears ${hits}x`);
  }
  // #b89cff survives only inside the untouched brand-mark gradient.
  const b89 = source.split("#b89cff").length - 1;
  assert.ok(b89 <= 1, `#b89cff appears ${b89}x, expected at most the brand-mark`);
});

test("every card template carries the trace layer", () => {
  const count = source.split('class="treasure-trace"').length - 1;
  assert.ok(count >= 5, `expected >=5 treasure-trace spans, found ${count}`);
});

test("reduced motion stills the comet but keeps the static gradient border", () => {
  const block = source.match(/@media \(prefers-reduced-motion: reduce\)[\s\S]*?\n  \}/g);
  assert.ok(block, "reduced-motion block missing");
  assert.ok(block.some(b => /treasure-trace::after[^}]*animation:\s*none/.test(b)),
    "comet must stop under reduced motion");
});
