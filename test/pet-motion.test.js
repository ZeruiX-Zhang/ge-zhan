// Guards the agent pet's motion behaviour: idle float, action cross-fade,
// and sprite size normalisation. All assertions read the source page
// (首页 v2（浅色）.dc.html), since index.html is only a build copy of it.
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const source = fs.readFileSync(path.join(root, "首页 v2（浅色）.dc.html"), "utf8");

// Pull one @keyframes body out so assertions cannot leak into the next block.
function keyframeBody(name) {
  const match = source.match(new RegExp(`@keyframes ${name} \\{([\\s\\S]*?)\\n  \\}`));
  assert.ok(match, `@keyframes ${name} is missing`);
  return match[1];
}

test("float and wiggle animate separate properties so neither overrides the other", () => {
  // Two animations both writing `transform` collide: the later entry in the
  // animation list wins outright rather than composing, which pinned the pet
  // in place between wiggles. `translate` and `rotate` are standalone
  // properties, so the browser can run both at once.
  const bob = keyframeBody("pet-bob");
  assert.match(bob, /translate:/);
  assert.doesNotMatch(bob, /transform:/);

  const wiggle = keyframeBody("pet-wiggle");
  assert.match(wiggle, /rotate:/);
  assert.doesNotMatch(wiggle, /transform:/);
});

test("drag swing also avoids the transform property", () => {
  const swing = keyframeBody("pet-drag-swing");
  assert.match(swing, /rotate:/);
  assert.doesNotMatch(swing, /transform:/);
});

test("ambient animation lives on the sprite stack, not the individual sprites", () => {
  // Both sprites must stay perfectly superimposed while cross-fading, so the
  // float/wiggle runs once on their shared wrapper instead of per-image.
  assert.match(source, /class="pet-sprite-stack"[^>]+animation:\{\{ petAnim \}\}/);
  assert.doesNotMatch(source, /data-pet-image[^>]+animation:\{\{ petAnim \}\}/);
});

test("pet renders a ghost layer used for cross-fading between action sprites", () => {
  assert.match(source, /data-pet-ghost/);
  assert.match(source, /data-pet-ghost[^>]+aria-hidden="true"/);
  // The ghost is painted above the live sprite, so it must come second.
  const stack = source.match(/<span class="pet-sprite-stack"[\s\S]*?<\/span>/);
  assert.ok(stack, "pet-sprite-stack markup is missing");
  assert.ok(
    stack[0].indexOf("data-pet-image") < stack[0].indexOf("data-pet-ghost"),
    "ghost layer must be painted above the live sprite"
  );
});

test("the live sprite's visibility never depends on a transition completing", () => {
  // A backgrounded tab pauses transitions indefinitely (startTime stays null).
  // Fading the live sprite *in* would strand the pet at opacity 0; only the
  // ghost may be animated, and the live sprite stays opaque via a static rule.
  assert.match(source, /\[data-pet-image\] \{ opacity:1; \}/);
  assert.match(source, /\[data-pet-ghost\] \{ opacity:0; \}/);
  // Neither sprite may carry an inline opacity that would outrank those rules.
  assert.doesNotMatch(source, /data-pet-image=""[^>]*style="[^"]*opacity/);
  assert.doesNotMatch(source, /data-pet-ghost=""[^>]*style="[^"]*opacity/);
  // The live sprite's opacity must never be scripted.
  assert.doesNotMatch(source, /petImage\.style\.opacity/);
});

test("switching action sprites cross-fades instead of swapping instantly", () => {
  assert.match(source, /crossFadePet\(/);
  // The outgoing frame is handed to the ghost layer before the live img changes.
  assert.match(source, /ghost\.setAttribute\("src", previous\)/);
  assert.match(source, /petImage\.setAttribute\("src", next\.src\)/);
});

test("pose changes use a staged settle instead of a flat dissolve", () => {
  const enter = keyframeBody("pet-pose-enter");
  const leave = keyframeBody("pet-pose-leave");
  assert.match(enter, /scale:/);
  assert.match(enter, /translate:/);
  assert.doesNotMatch(enter, /opacity:/, "the live sprite must remain visible");
  assert.match(leave, /opacity:/);
  assert.match(leave, /scale:/);
  assert.match(source, /pet-pose-enter 460ms/);
  assert.match(source, /pet-pose-leave 460ms/);
});

test("rapid pose changes restart one clean transition", () => {
  assert.match(source, /ghost\.classList\.remove\("pet-pose-leave"\)/);
  assert.match(source, /petImage\.classList\.remove\("pet-pose-enter"\)/);
  assert.match(source, /ghost\.classList\.add\("pet-pose-leave"\)/);
  assert.match(source, /petImage\.classList\.add\("pet-pose-enter"\)/);
  assert.doesNotMatch(source, /ghost\.style\.transition/);
});

test("all seven sprites share one canvas, so no per-state scale patch remains", () => {
  // scripts/build-pet-sprites.mjs places every pose on the same 512² canvas at
  // a fixed height — that is what the old scale:0.74 patch compensated for.
  // The patch must be gone, not merely unused.
  assert.match(source, /currentPetSprite\(\)/);
  assert.doesNotMatch(source, /scale: "0\.74"/);
  assert.doesNotMatch(source, /dragon-cutout/);
});

test("every pet action maps to a built sprite file", () => {
  const dir = path.join(root, "media/agent-pet/actions");
  for (const name of ["idle", "wave", "think", "talk", "celebrate", "sleep", "drag"]) {
    assert.equal(fs.existsSync(path.join(dir, `${name}.png`)), true, `${name}.png missing`);
  }
  // Every action must be preloaded, idle included — it is a real sprite now.
  assert.match(source, /petAssets\(\)[\s\S]{0,180}"idle"[\s\S]{0,120}"drag"/);
});

test("every sprite the page requests actually ships to production", () => {
  // The sprites moved from .webp to .png, but .vercelignore still excluded
  // *.png under actions/ — so the deployed site 404'd on every pose while
  // local dev looked fine. Deployability is part of "the asset exists".
  const ignore = fs.readFileSync(path.join(root, ".vercelignore"), "utf8")
    .split("\n").map(l => l.trim()).filter(l => l && !l.startsWith("#"));

  const referenced = [...source.matchAll(/media\/agent-pet\/actions\/([a-z]+)\.(png|webp)/g)]
    .map(m => ({ file: `media/agent-pet/actions/${m[1]}.${m[2]}`, ext: m[2] }));
  assert.ok(referenced.length > 0, "no sprite references found");

  for (const { file, ext } of referenced) {
    assert.ok(fs.existsSync(path.join(root, file)), `${file} is missing on disk`);
    // A bare `dir/*.ext` pattern would strip this file out of the deployment.
    const blocked = ignore.some(p => p === `media/agent-pet/actions/*.${ext}` || p === file);
    assert.equal(blocked, false, `.vercelignore excludes ${file} from deployment`);
  }
});

test("pet chrome is dark-themed, not leftover light-theme surfaces", () => {
  // The bubble and the minimise/restore buttons were opaque white with dark
  // text — light-theme leftovers that clashed with the near-black page.
  // Scope to the pet markup only — the chat panel below it is a separate
  // surface that still awaits its own dark treatment.
  const petBlock = source.slice(source.indexOf("AGENT PET"), source.indexOf("AGENT CHAT PANEL"));
  assert.doesNotMatch(petBlock, /background:#fff\b/);
  assert.doesNotMatch(petBlock, /background:rgba\(255,255,255,0\.92\)/);
  // They must instead use the shared dark glass surface.
  assert.match(source, /\.pet-bubble \{/);
  assert.match(source, /\.pet-chip \{/);
  const bubble = source.match(/\.pet-bubble \{([^}]*)\}/)[1];
  assert.match(bubble, /backdrop-filter:blur/);
  assert.match(bubble, /--lx-sapphire/);
});

test("pet aura carries the site's gem palette per action", () => {
  // The pet should read as part of the same light system as the cards.
  assert.match(source, /\.pet-aura/);
  assert.match(source, /--pet-glow/);
  assert.match(source, /petGlow/);
  assert.match(source, /think:\s*"var\(--lx-amethyst\)"/);
});

test("prefers-reduced-motion disables the pet's ambient animation", () => {
  const block = source.match(
    /@media \(prefers-reduced-motion: reduce\) \{([\s\S]*?)\n  \}/
  );
  assert.ok(block, "prefers-reduced-motion block is missing");
  assert.match(block[1], /pet-sprite-stack/);
  assert.match(block[1], /animation:\s*none/);
});
