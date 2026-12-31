// Bir metin dosyasında ifade arar: node ara.mjs dosya ifade once sonra enCok
import { readFileSync } from 'node:fs';
const [f, p, a = 200, b = 400, n = 4] = process.argv.slice(2);
const s = readFileSync(f, 'utf8').replace(/\n~~/g, ' ').replace(/\s+/g, ' ').replace(/[\u064B-\u0652]/g, '');
let son = -1e9, i = 0;
for (const m of s.matchAll(new RegExp(p, 'gi'))) { if (m.index < son + +b) continue; son = m.index; console.log('>> ' + s.slice(Math.max(0, m.index - a), m.index + +b)); if (++i >= n) break; }
console.log('======', f, p);
