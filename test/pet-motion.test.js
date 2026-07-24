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

test("idle sprite is scaled to match the action sprites' on-screen size", () => {
  // dragon-cutout.png is tightly cropped (166x246) while the action sprites sit
  // on a 1254x1254 canvas, so under object-fit:contain the idle dragon rendered
  // ~1.35x larger and visibly popped on every return to idle.
  assert.match(source, /currentPetSprite\(\)/);
  assert.match(source, /scale: "0\.74"/);
});

test("prefers-reduced-motion disables the pet's ambient animation", () => {
  const block = source.match(
    /@media \(prefers-reduced-motion: reduce\) \{([\s\S]*?)\n  \}/
  );
  assert.ok(block, "prefers-reduced-motion block is missing");
  assert.match(block[1], /pet-sprite-stack/);
  assert.match(block[1], /animation:\s*none/);
});
