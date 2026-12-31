// node no.mjs <kitap> <numara...> : hadis numarasının geçtiği Şâmile sayfasını ikili aramayla bulur ve harekesiz yazar
import { shamela, yalin } from './al.mjs';
const UST = { 1681: 11300, 1727: 8600, 117359: 6000, 7895: 3700 };
const ar = (s) => +s.replace(/[٠-٩]/g, (c) => c.charCodeAt(0) - 0x660);
const [, , k, ...ns] = process.argv;
const nolar = async (p) => { const { metin } = await shamela(k, p); const r = k === '1727' ? /\(([٠-٩]+)\)\s*(?:-|وحدثن|حدثن|\()/g : /(?:^|\n)\s*([٠-٩]+) - /g; return [...metin.matchAll(k === '1727' ? /[٠-٩]+ - \(([٠-٩]+)\)/g : r)].map((m) => ar(m[1])).filter((n) => n > 0); };
for (const N of ns.map(Number)) {
  let a = 1, b = UST[k], son = null;
  while (a <= b) { let o = (a + b) >> 1, p = o, l = []; for (; p <= b && p < o + 12; p++) { l = await nolar(p).catch(() => []); if (l.length) break; }
    if (!l.length) { b = o - 1; continue; }
    if (l.includes(N)) { son = p; break; } if (Math.min(...l) > N) b = o - 1; else a = p + 1; }
  if (!son) { console.log('##', N, 'yok, yakın', a, b); continue; }
  const x = await shamela(k, son); const m = x.metin.replace(/[\u064B-\u065F\u0670\u0640]/g, ''); console.log('##', k, N, 'sayfa', son, x.baslik.slice(0, 16), '\n', m.slice(0, 1900));
}
