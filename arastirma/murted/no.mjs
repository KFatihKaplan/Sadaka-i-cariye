// Hadis numarasıyla sayfa bulur: node no.mjs <kitap> <hadis no> <ilk> <son> [adet] (numara sayfa metninde "٦٩٢٢ -" biçiminde)
import { shamela } from './al.mjs';
let [, , k, no, lo, hi, n] = process.argv; lo = +lo; hi = +hi;
const enc = (p, m) => { const r = [...m.matchAll(/(?:^|\n|\s)([٠-٩]{1,5}|\d{1,5})\s*(?:\/\s*[٠-٩]+)?\s*(?:\([^)]*\)\s*)?[-–]/g)].map((x) => +x[1].replace(/[٠-٩]/g, (c) => '٠١٢٣٤٥٦٧٨٩'.indexOf(c))).filter((x) => x > 0 && x < 8000); return r[0]; };
while (hi - lo > 1) { const o = (lo + hi) >> 1; let v; for (let q = o; q < Math.min(hi, o + 8) && v === undefined; q++) v = enc(q, (await shamela(k, q)).metin); if (v === undefined || v > +no) hi = o; else lo = o; }
for (let p = lo; p < lo + +(n ?? 2); p++) { const r = await shamela(k, p); console.log(`\n#### ${k}/${p} ${r.baslik}\n${r.metin}`); }
