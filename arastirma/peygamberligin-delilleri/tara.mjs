// Bir kitabın sayfa aralığında harekesiz arama yapar: node tara.mjs <kitap> <bas> <son> <kalip>
import { shamela } from './al.mjs';
export const cip = (s) => s.replace(/[\u064B-\u0652\u0670\u0640]/g, '').replace(/[أإآٱ]/g, 'ا');
const [, , k, a, b, r] = process.argv; const re = new RegExp(cip(r));
for (let p = +a; p <= +b; p += 8) {
  const x = await Promise.all([...Array(8).keys()].map((i) => p + i).filter((q) => q <= +b).map(async (q) => [q, await shamela(k, q).catch((e) => ({ baslik: e.message, metin: '' }))]));
  for (const [q, s] of x) { const m = cip(s.metin); const i = m.search(re); if (i >= 0) console.log(q, s.baslik.slice(0, 14), '…' + m.slice(Math.max(0, i - 80), i + 200).replace(/\n/g, ' ')); }
}
