// Génère les icônes du site à partir de l'icône de l'application (plus grande image PNG du .ico) et l'image og.
// Usage : npm run brand (lit ../PayrollCalculator/dotnet/src/PayrollCalculator.Wpf/Assets/app.ico)
import { readFile, mkdir } from 'node:fs/promises';
import sharp from 'sharp';
const ico = await readFile(process.argv[2]);
const count = ico.readUInt16LE(4);
let best = null;
for (let i = 0; i < count; i++) {
  const o = 6 + i * 16;
  const w = ico[o] || 256, size = ico.readUInt32LE(o + 8), off = ico.readUInt32LE(o + 12);
  if (!best || w > best.w) best = { w, buf: ico.subarray(off, off + size) };
}
if (!best.buf.subarray(0, 4).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47]))) throw new Error('BMP image in the .ico: convert it first');
const img = best.buf;
await mkdir('public/brand', { recursive: true });
for (const s of [32, 180, 512]) await sharp(img).resize(s, s).png().toFile(`public/brand/icon-${s}.png`);
await sharp(img).resize(32, 32).png().toFile('public/favicon.png');
const icon = await sharp(img).resize(260, 260).png().toBuffer();
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1F1A2E"/><stop offset="1" stop-color="#2E1A4A"/></linearGradient>
<linearGradient id="b" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9B3FD9"/><stop offset=".5" stop-color="#D9509B"/><stop offset="1" stop-color="#FFA93B"/></linearGradient></defs>
<rect width="1200" height="630" fill="url(#g)"/><rect x="0" y="606" width="1200" height="24" fill="url(#b)"/></svg>`;
await sharp(Buffer.from(svg)).composite([{ input: icon, left: 470, top: 170 }]).jpeg({ quality: 85 }).toFile('public/og.jpg');
console.log('brand ok, source', best.w, 'px');
