// Projedeki bütün konuların indirdiği Şâmile sayfalarında arar (yalnız okur). node yerel.mjs <kitap> <regex> [regex...]
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { duz, yalin } from './al.mjs';
const [, , kit, ...reler] = process.argv; const rs = reler.map((r) => new RegExp(yalin(r))); const gor = new Set();
for (const k of readdirSync('..')) { const d = `../${k}/indirilen`; if (!existsSync(d)) continue;
  for (const f of readdirSync(d)) { const m = /shamela\.ws_book_(\d+)[_-](\d+)\.html$/.exec(f); if (!m || m[1] !== kit || gor.has(m[2])) continue; gor.add(m[2]);
    const h = readFileSync(`${d}/${f}`, 'utf8'); const b = /<title>([\s\S]*?)<\/title>/.exec(h)?.[1] ?? ''; const t = yalin(duz(h.slice(h.search(/<div class="nass/)))).replace(/\n/g, ' ');
    rs.forEach((r, i) => { const e = r.exec(t); if (e) console.log(i, m[2], b.split(' - ').slice(0, 2).join(' ').slice(0, 14), '|', t.slice(Math.max(0, e.index - 260), e.index + 160)); }); } }
console.log(gor.size, 'sayfa');
