// Harekesiz arama: node ara.mjs <kitap> <s1,s2-s3> <kelime|kelime> [bağlam]
import { shamela } from './al.mjs';
const [, , k, ss, re, n = 350] = process.argv; const sade = (t) => t.replace(/[\u064B-\u0652\u0670\u0640]/g, '');
const l = ss.split(',').flatMap((x) => { const [a, b = a] = x.split('-').map(Number); return Array.from({ length: b - a + 1 }, (_, i) => a + i); });
for (const p of l) { const r = await shamela(k, p); const t = sade(r.metin); let son = -1; for (const m of t.matchAll(new RegExp(re, 'g'))) { if (m.index < son) continue; son = m.index + +n; console.log(`\n[${k}/${p} ${/ج\d+ - ص\d+|ص\d+/.exec(r.baslik)?.[0]}]`, t.slice(Math.max(0, m.index - n / 3), son).replace(/\n/g, ' ')); } }
