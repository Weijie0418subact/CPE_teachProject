// Generates multi-resolution PNG-in-ICO desktop/app.ico matching Amber Study warm lamp badge.
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.resolve(__dirname, "..", "desktop", "app.ico");

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i];
    for (let k = 0; k < 8; k++) c = (c >>> 1) ^ (0xedb88320 & -(c & 1));
  }
  return (c ^ 0xffffffff) >>> 0;
}

function pngChunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const t = Buffer.from(type, "ascii");
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(Buffer.concat([t, data])), 0);
  return Buffer.concat([len, t, data, crc]);
}

function encodePng(w, h, rgba) {
  const raw = Buffer.alloc(h * (1 + w * 4));
  for (let y = 0; y < h; y++) {
    const rowOff = y * (1 + w * 4);
    raw[rowOff] = 0;
    rgba.copy(raw, rowOff + 1, y * w * 4, (y + 1) * w * 4);
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(w, 0);
  ihdr.writeUInt32BE(h, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  const idat = zlib.deflateSync(raw, { level: 9 });
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    pngChunk("IHDR", ihdr),
    pngChunk("IDAT", idat),
    pngChunk("IEND", Buffer.alloc(0))
  ]);
}

function clamp(v, lo = 0, hi = 255) { return Math.max(lo, Math.min(hi, Math.round(v))); }

function renderIcon(size) {
  const buf = Buffer.alloc(size * size * 4);
  const cx = size / 2;
  const cy = size * 0.48;
  const rx = size * 0.19;
  const pad = size * 0.08;
  const half = size / 2 - pad;

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const px = x + 0.5;
      const py = y + 0.5;
      // Rounded rect SDF
      const qx = Math.abs(px - size / 2) - (half - rx);
      const qy = Math.abs(py - size / 2) - (half - rx);
      const dist = Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - rx;
      if (dist > 0.7) continue;

      const aa = dist > -0.7 ? Math.max(0, Math.min(1, (0.7 - dist) / 1.4)) : 1;
      const t = (px + py) / (2 * size);
      let r = 42 * (1 - t) + 24 * t;
      let g = 32 * (1 - t) + 19 * t;
      let b = 25 * (1 - t) + 16 * t;

      // Border stroke
      if (dist > -size * 0.032) {
        const bt = py / size;
        r = 242 * (1 - bt) + 185 * bt;
        g = 196 * (1 - bt) + 103 * bt;
        b = 128 * (1 - bt) + 40 * bt;
      } else {
        // Warm lamp halo
        const dHalo = Math.hypot(px - cx, py - cy) / (size * 0.34);
        if (dHalo < 1) {
          const a = Math.pow(1 - dHalo, 1.8) * 0.65;
          r = r * (1 - a) + 245 * a;
          g = g * (1 - a) + 178 * a;
          b = b * (1 - a) + 92 * a;
        }
        // Triangle lampshade (y from 0.31 to 0.55)
        const ly0 = size * 0.31, ly1 = size * 0.55;
        if (py >= ly0 && py <= ly1) {
          const f = (py - ly0) / (ly1 - ly0);
          const halfW = f * size * 0.14;
          if (Math.abs(px - cx) <= halfW) {
            r = 217; g = 138; b = 66;
          }
        }
        // Bulb circle
        if (Math.hypot(px - cx, py - size * 0.56) <= size * 0.042) {
          r = 255; g = 242; b = 214;
        }
        // Stand pole
        if (Math.abs(px - cx) <= size * 0.018 && py >= size * 0.60 && py <= size * 0.72) {
          r = 231; g = 178; b = 114;
        }
        // Base
        if (Math.abs(px - cx) <= size * 0.12 && Math.abs(py - size * 0.72) <= size * 0.018) {
          r = 231; g = 178; b = 114;
        }
      }

      const o = (y * size + x) * 4;
      buf[o] = clamp(r);
      buf[o + 1] = clamp(g);
      buf[o + 2] = clamp(b);
      buf[o + 3] = clamp(aa * 255);
    }
  }
  return encodePng(size, size, buf);
}

const sizes = [16, 32, 48, 256];
const images = sizes.map((s) => ({ size: s, data: renderIcon(s) }));
const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(images.length, 4);

let offset = 6 + images.length * 16;
const entries = [];
for (const img of images) {
  const e = Buffer.alloc(16);
  e[0] = img.size === 256 ? 0 : img.size;
  e[1] = img.size === 256 ? 0 : img.size;
  e[2] = 0;
  e[3] = 0;
  e.writeUInt16LE(1, 4);
  e.writeUInt16LE(32, 6);
  e.writeUInt32LE(img.data.length, 8);
  e.writeUInt32LE(offset, 12);
  offset += img.data.length;
  entries.push(e);
}

fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, Buffer.concat([header, ...entries, ...images.map((i) => i.data)]));
console.log(`Generated ${OUT} (${fs.statSync(OUT).size} bytes)`);
