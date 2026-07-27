// Turns the chroma-key dragon renders in media/agent-pet/source/ into
// transparent, uniformly-framed sprites in media/agent-pet/actions/.
//
// Three things happen per image, in order:
//   1. chroma key    — green background → transparent, with spill suppression
//                      so translucent crystal edges don't keep a green fringe
//   2. normalise     — crop to the dragon's actual bounds, then re-place it on
//                      a square canvas at a fixed height ratio. Without this,
//                      each pose renders at a different on-screen size and the
//                      pet visibly jumps whenever its action changes.
//   3. encode        — write .png (PNG carries the alpha channel we need; no
//                      webp encoder is available on this machine, and at these
//                      dimensions the size difference does not matter)
//
// Run: node scripts/build-pet-sprites.mjs
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SRC = path.join(root, "media/agent-pet/source");
const OUT = path.join(root, "media/agent-pet/actions");

const CANVAS = 512;        // output canvas, square
const FILL = 0.86;         // dragon height as a share of the canvas
const BOTTOM_PAD = 0.04;   // gap under the feet, so it doesn't sit flush

// Chinese source filename → sprite name used by the site.
const ACTIONS = {
  "待机": "idle",
  "打招呼": "wave",
  "思考": "think",
  "说话": "talk",
  "庆祝": "celebrate",
  "睡觉": "sleep",
  "惊讶": "drag"
};

// ---------- PNG decode / encode (8-bit RGBA, non-interlaced) ----------

// The renders come out as RGB (colour type 2) with no alpha channel. Rather
// than teach the decoder every PNG variant, let ffmpeg normalise to RGBA
// first — it is already a dependency for the webp encode below.
function toRgba(file) {
  const tmp = path.join(OUT, ".rgba-tmp.png");
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", file,
    "-pix_fmt", "rgba", "-f", "image2", tmp]);
  return tmp;
}

function decodePng(file) {
  const data = fs.readFileSync(file);
  let pos = 8, idat = [], w = 0, h = 0;
  while (pos < data.length) {
    const len = data.readUInt32BE(pos);
    const type = data.toString("ascii", pos + 4, pos + 8);
    const body = data.subarray(pos + 8, pos + 8 + len);
    if (type === "IHDR") {
      w = body.readUInt32BE(0);
      h = body.readUInt32BE(4);
      if (body[8] !== 8 || body[9] !== 6) throw new Error(`${file}: need 8-bit RGBA`);
    } else if (type === "IDAT") idat.push(body);
    else if (type === "IEND") break;
    pos += 12 + len;
  }

  const raw = zlib.inflateSync(Buffer.concat(idat));
  const stride = w * 4;
  const px = Buffer.alloc(h * stride);
  let p = 0;
  for (let y = 0; y < h; y++) {
    const filter = raw[p++];
    const line = raw.subarray(p, p + stride);
    p += stride;
    const cur = px.subarray(y * stride, (y + 1) * stride);
    const prev = y > 0 ? px.subarray((y - 1) * stride, y * stride) : null;
    for (let i = 0; i < stride; i++) {
      const a = i >= 4 ? cur[i - 4] : 0;
      const b = prev ? prev[i] : 0;
      const c = (prev && i >= 4) ? prev[i - 4] : 0;
      let v = line[i];
      if (filter === 1) v += a;
      else if (filter === 2) v += b;
      else if (filter === 3) v += (a + b) >> 1;
      else if (filter === 4) {
        const pa = Math.abs(b - c), pb = Math.abs(a - c), pc = Math.abs(a + b - 2 * c);
        v += (pa <= pb && pa <= pc) ? a : (pb <= pc ? b : c);
      }
      cur[i] = v & 0xff;
    }
  }
  return { w, h, px };
}

function encodePng(w, h, px) {
  const stride = w * 4;
  const raw = Buffer.alloc(h * (stride + 1));
  for (let y = 0; y < h; y++) {
    raw[y * (stride + 1)] = 0; // filter: none — deflate handles the rest
    px.copy(raw, y * (stride + 1) + 1, y * stride, (y + 1) * stride);
  }
  const chunk = (type, body) => {
    const len = Buffer.alloc(4);
    len.writeUInt32BE(body.length);
    const td = Buffer.concat([Buffer.from(type, "ascii"), body]);
    const crc = Buffer.alloc(4);
    crc.writeUInt32BE(crc32(td) >>> 0);
    return Buffer.concat([len, td, crc]);
  };
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(w, 0);
  ihdr.writeUInt32BE(h, 4);
  ihdr[8] = 8; ihdr[9] = 6;
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk("IHDR", ihdr),
    chunk("IDAT", zlib.deflateSync(raw, { level: 9 })),
    chunk("IEND", Buffer.alloc(0))
  ]);
}

let CRC_TABLE = null;
function crc32(buf) {
  if (!CRC_TABLE) {
    CRC_TABLE = new Int32Array(256);
    for (let n = 0; n < 256; n++) {
      let c = n;
      for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
      CRC_TABLE[n] = c;
    }
  }
  let c = -1;
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return c ^ -1;
}

// ---------- 1. chroma key ----------

// Green screen removal in RGB space. A pixel is background when green
// dominates both other channels; partial dominance becomes partial alpha so
// the crystal's soft edges stay smooth instead of turning jagged.
function chromaKey(w, h, px) {
  for (let i = 0; i < px.length; i += 4) {
    const r = px[i], g = px[i + 1], b = px[i + 2];
    const rival = Math.max(r, b);
    const excess = g - rival; // how much greener than anything else

    if (excess > 90) {
      px[i + 3] = 0; // solid background
      continue;
    }
    if (excess > 10) {
      // Edge pixel: fade out proportionally…
      px[i + 3] = Math.round(255 * (1 - (excess - 10) / 80));
      // …and pull green down to its rival so no fringe survives.
      px[i + 1] = rival;
    }
  }
}

// ---------- 2. normalise framing ----------

function bounds(w, h, px, threshold = 24) {
  let x0 = w, y0 = h, x1 = -1, y1 = -1;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (px[(y * w + x) * 4 + 3] > threshold) {
        if (x < x0) x0 = x;
        if (x > x1) x1 = x;
        if (y < y0) y0 = y;
        if (y > y1) y1 = y;
      }
    }
  }
  return { x0, y0, x1, y1 };
}

// Box sampling: averages the source pixels behind each destination pixel, so
// downscaling stays clean (nearest-neighbour would alias the faceted scales).
function resample(sw, sh, src, dw, dh) {
  const dst = Buffer.alloc(dw * dh * 4);
  const xr = sw / dw, yr = sh / dh;
  for (let y = 0; y < dh; y++) {
    const sy0 = Math.floor(y * yr), sy1 = Math.max(sy0 + 1, Math.floor((y + 1) * yr));
    for (let x = 0; x < dw; x++) {
      const sx0 = Math.floor(x * xr), sx1 = Math.max(sx0 + 1, Math.floor((x + 1) * xr));
      let r = 0, g = 0, b = 0, a = 0, n = 0;
      for (let sy = sy0; sy < sy1; sy++) {
        for (let sx = sx0; sx < sx1; sx++) {
          const i = (sy * sw + sx) * 4;
          const al = src[i + 3] / 255;
          // Weight colour by alpha, otherwise transparent pixels drag in
          // their (meaningless) colour and darken the edges.
          r += src[i] * al; g += src[i + 1] * al; b += src[i + 2] * al;
          a += src[i + 3];
          n++;
        }
      }
      const o = (y * dw + x) * 4;
      const aa = a / n;
      const norm = aa > 0 ? n * (aa / 255) : 1;
      dst[o] = Math.min(255, Math.round(r / norm));
      dst[o + 1] = Math.min(255, Math.round(g / norm));
      dst[o + 2] = Math.min(255, Math.round(b / norm));
      dst[o + 3] = Math.round(aa);
    }
  }
  return dst;
}

// Crop to the subject, scale it to a fixed height, and centre it horizontally
// on a square canvas with its feet on a common baseline.
function normalise(w, h, px) {
  const { x0, y0, x1, y1 } = bounds(w, h, px);
  const sw = x1 - x0 + 1, sh = y1 - y0 + 1;

  const crop = Buffer.alloc(sw * sh * 4);
  for (let y = 0; y < sh; y++) {
    px.copy(crop, y * sw * 4, ((y + y0) * w + x0) * 4, ((y + y0) * w + x0 + sw) * 4);
  }

  const targetH = Math.round(CANVAS * FILL);
  const scale = targetH / sh;
  let dw = Math.round(sw * scale), dh = targetH;
  if (dw > CANVAS) { // very wide poses (sleep) fit to width instead
    const s = CANVAS / dw;
    dw = CANVAS;
    dh = Math.round(dh * s);
  }

  const scaled = resample(sw, sh, crop, dw, dh);
  const out = Buffer.alloc(CANVAS * CANVAS * 4);
  const ox = Math.round((CANVAS - dw) / 2);
  const oy = CANVAS - dh - Math.round(CANVAS * BOTTOM_PAD);
  for (let y = 0; y < dh; y++) {
    scaled.copy(out, ((y + oy) * CANVAS + ox) * 4, y * dw * 4, (y + 1) * dw * 4);
  }
  return { out, dw, dh, srcBox: `${sw}x${sh}` };
}

// ---------- run ----------

fs.mkdirSync(OUT, { recursive: true });
const rows = [];

for (const [zh, name] of Object.entries(ACTIONS)) {
  const file = path.join(SRC, `${zh}.png`);
  if (!fs.existsSync(file)) throw new Error(`missing source: ${file}`);

  const rgbaFile = toRgba(file);
  const { w, h, px } = decodePng(rgbaFile);
  fs.unlinkSync(rgbaFile);
  chromaKey(w, h, px);
  const { out, dw, dh, srcBox } = normalise(w, h, px);

  const pngPath = path.join(OUT, `${name}.png`);
  fs.writeFileSync(pngPath, encodePng(CANVAS, CANVAS, out));
  const kb = (fs.statSync(pngPath).size / 1024).toFixed(0);

  rows.push(`  ${name.padEnd(10)} src ${srcBox.padEnd(11)} → ${dw}x${dh} on ${CANVAS}²  ${kb}KB`);
}

console.log(`Built ${rows.length} pet sprites (transparent, uniform framing):`);
console.log(rows.join("\n"));
