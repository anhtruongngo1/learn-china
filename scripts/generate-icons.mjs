import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i];
    for (let k = 0; k < 8; k++) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
  }
  return (c ^ 0xffffffff) >>> 0;
}

function makeChunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, 'ascii');
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
  return Buffer.concat([len, typeBuf, data, crcBuf]);
}

function createIconPng(size) {
  const raw = Buffer.alloc((size * 4 + 1) * size);
  const rCorner = size * 0.22;
  const cx = size / 2;
  const cy = size / 2;
  const borderIn = size * 0.06;
  const borderOut = size * 0.085;

  for (let y = 0; y < size; y++) {
    const rowStart = y * (size * 4 + 1);
    raw[rowStart] = 0; // filter none
    for (let x = 0; x < size; x++) {
      const idx = rowStart + 1 + x * 4;
      // Gradient crimson background
      const t = (x + y) / (2 * size);
      let r = Math.round(220 - t * 65);
      let g = Math.round(38 - t * 11);
      let b = Math.round(38 - t * 11);
      let a = 255;

      // Gold inner frame
      const nearEdge =
        (x >= borderIn && x <= size - borderIn && (Math.abs(y - borderIn) < borderOut - borderIn || Math.abs(y - (size - borderIn)) < borderOut - borderIn)) ||
        (y >= borderIn && y <= size - borderIn && (Math.abs(x - borderIn) < borderOut - borderIn || Math.abs(x - (size - borderIn)) < borderOut - borderIn));

      if (nearEdge) {
        r = 251;
        g = 191;
        b = 36;
      }

      // Stylized "中" emblem in crisp white in center
      const nx = (x - cx) / (size * 0.32);
      const ny = (y - cy) / (size * 0.34);
      const inVerticalBar = Math.abs(nx) < 0.14 && Math.abs(ny) < 0.92;
      const inBoxOuter = Math.abs(nx) < 0.78 && Math.abs(ny) < 0.44;
      const inBoxInner = Math.abs(nx) < 0.56 && Math.abs(ny) < 0.24;
      const inZhong = inVerticalBar || (inBoxOuter && !inBoxInner);

      if (inZhong) {
        r = 255;
        g = 255;
        b = 255;
      }

      // Soft rounded corners mask
      const dx = Math.max(rCorner - x, 0, x - (size - 1 - rCorner));
      const dy = Math.max(rCorner - y, 0, y - (size - 1 - rCorner));
      if (dx * dx + dy * dy > rCorner * rCorner) {
        a = 0;
      }

      raw[idx] = r;
      raw[idx + 1] = g;
      raw[idx + 2] = b;
      raw[idx + 3] = a;
    }
  }

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const idat = zlib.deflateSync(raw, { level: 9 });
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  return Buffer.concat([sig, makeChunk('IHDR', ihdr), makeChunk('IDAT', idat), makeChunk('IEND', Buffer.alloc(0))]);
}

const outDir = path.resolve('public/icons');
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'icon-192.png'), createIconPng(192));
fs.writeFileSync(path.join(outDir, 'icon-512.png'), createIconPng(512));
console.log('Generated PNG icons successfully.');
