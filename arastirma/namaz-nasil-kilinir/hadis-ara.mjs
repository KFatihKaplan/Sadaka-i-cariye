// Hadis numarasından shamela sayfasını bulur: node hadis-ara.mjs <kitap> <son-sayfa> <numara…>
import { sayfa } from './shamela.mjs';
const ar = (s) => Number([...s].map((c) => '٠١٢٣٤٥٦٧٨٩'.indexOf(c)).join(''));
const nolar = (t) => [...t.matchAll(/(?:^|[\s\[])([٠-٩]{1,5})\s*(?:-|–|\()/g)].map((m) => ar(m[1]));
export async function bul(kitap, son, no) {
  let lo = 1, hi = son, iz = [];
  while (lo < hi) {
    const m = (lo + hi) >> 1; let k = m, n = [];
    while (k <= hi && !n.length) { const p = await sayfa(kitap, k); n = p ? nolar(p.metin).filter((x) => x > 0) : []; k++; }
    if (!n.length) { hi = m; continue; }
    iz.push([k - 1, n[0]]);
    if (n[0] > no) hi = m; else if (n.includes(no)) return k - 1; else lo = Math.max(k - 1, m + 1);
    if (hi - lo < 2 ) break;
  }
  for (let s = lo - 3; s <= hi + 3; s++) { const p = await sayfa(kitap, s); if (p && nolar(p.metin).includes(no)) return s; }
  return 'yok ' + JSON.stringify(iz.slice(-4));
}
const [k, s, ...n] = process.argv.slice(2);
for (const x of n) { const r = await bul(k, +s, +x); console.log(`\n#### ${k} no ${x} → ${r}`); if (typeof r === 'number') console.log((await sayfa(k, r)).metin.slice(0, 1800)); }
