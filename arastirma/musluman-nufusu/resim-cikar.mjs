// Pew PDF'indeki gömülü görselleri (grafikler) çıkarır; sayıları gözle okuyup doğrulamak için.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import zlib from 'node:zlib';
const D = new URL('./indirilen/', import.meta.url); const b = readFileSync(new URL('rapor.pdf', D)); const s = b.toString('latin1');
mkdirSync(new URL('resim/', D), { recursive: true });
const re = /(\d+) 0 obj\s*<<((?:(?!endobj|stream)[\s\S])*?\/Subtype\s*\/Image(?:(?!endobj|stream)[\s\S])*?)>>\s*stream\r?\n/g; let m, n = 0;
while ((m = re.exec(s))) {
  const h = m[2], g = (k) => h.match(new RegExp('/' + k + '\\s*/?([^/\\s>]+)'))?.[1];
  let L = +h.match(/\/Length (\d+)(?: 0 R)?/)[1]; const ref = h.match(/\/Length (\d+) 0 R/); if (ref) L = +s.match(new RegExp('\\n' + ref[1] + ' 0 obj\\s*(\\d+)'))[1];
  const v = b.subarray(re.lastIndex, re.lastIndex + L); const f = h.match(/\/Filter\s*\[?\s*\/(\w+)/)?.[1];
  console.log(m[1], g('Width'), g('Height'), f, h.match(/\/ColorSpace\s*([^\r\n]{0,40})/)?.[1], g('BitsPerComponent'), L);
  if (f === 'DCTDecode') writeFileSync(new URL(`resim/${m[1]}.jpg`, D), v);
  n++;
}
console.log(n);
// Renkli grafikler PNG'ye çevrilir (öngörücü yoksa ham RGB satırları).
import('node:zlib').then(() => {
  const crcT = Array.from({ length: 256 }, (_, i) => { let c = i; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; });
  const crc = (x) => { let c = ~0; for (const y of x) c = crcT[(c ^ y) & 255] ^ (c >>> 8); return ~c >>> 0; };
  const parca = (t, d) => { const g = Buffer.concat([Buffer.from(t), d]); const o = Buffer.alloc(8); o.writeUInt32BE(d.length); const e = Buffer.alloc(4); e.writeUInt32BE(crc(g)); return Buffer.concat([o.subarray(0, 4), g, e]); };
  re.lastIndex = 0;
  while ((m = re.exec(s))) {
    const h = m[2]; if (!/DeviceRGB\s*\/BitsPer/.test(h.replace(/\s+/g, '')) && !/\/ColorSpace\s*\/DeviceRGB/.test(h)) continue;
    const W = +h.match(/\/Width (\d+)/)[1], H = +h.match(/\/Height (\d+)/)[1]; if (W < 100) continue;
    let r; try { r = zlib.inflateSync(b.subarray(re.lastIndex), { finishFlush: zlib.constants.Z_SYNC_FLUSH }); } catch { continue; }
    if (r.length < W * H * 3) continue;
    const on = r.length >= (W * 3 + 1) * H && /Predictor/.test(h);
    const sat = on ? r.subarray(0, (W * 3 + 1) * H) : Buffer.concat(Array.from({ length: H }, (_, y) => Buffer.concat([Buffer.from([0]), r.subarray(y * W * 3, (y + 1) * W * 3)])));
    const ih = Buffer.alloc(13); ih.writeUInt32BE(W); ih.writeUInt32BE(H, 4); ih[8] = 8; ih[9] = 2;
    writeFileSync(new URL(`resim/${m[1]}.png`, D), Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), parca('IHDR', ih), parca('IDAT', zlib.deflateSync(sat)), parca('IEND', Buffer.alloc(0))]));
  }
});
