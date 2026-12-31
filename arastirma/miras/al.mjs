// Shamela/sunnah sayfalarını indirir (indirilen/ önbelleği) ve düz metni basar. node al.mjs <kitap> <sayfa|a-b> [regex]
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const D = join(dirname(fileURLToPath(import.meta.url)), 'indirilen');
export function indir(url) {
  const f = join(D, url.replace(/^https?:\/\//, '').replace(/[^\w.-]/g, '_') + '.html');
  if (!existsSync(f)) writeFileSync(f, execFileSync('curl', ['-sL', '-m', '60', '--ssl-no-revoke', '-A', 'Mozilla/5.0', url], { maxBuffer: 1e9 }));
  return readFileSync(f, 'utf8');
}
const coz = (s) => s.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&#(\d+);/g, (_, n) => String.fromCharCode(n)).replace(/\s+/g, ' ').trim();
export function sayfa(kitap, no) {
  const h = indir(`https://shamela.ws/book/${kitap}/${no}`);
  const i = h.indexOf('class="nass'); const j = h.indexOf('</article', i);
  const baslik = coz((h.match(/<title>[\s\S]*?<\/title>/) ?? [''])[0]);
  const g = h.slice(i, j > 0 ? j : i + 40000).replace(/^[^>]*>/, '');
  return { baslik, metin: coz(g), yer: (h.match(/id="fld_goto_bottom"[^>]*value="([^"]*)"/) || h.match(/value="(\d+)"[^>]*id="fld_goto/) || [])[1] };
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [, , k, s, r] = process.argv; const [a, b = a] = s.split('-').map(Number);
  for (let n = a; n <= b; n++) { const x = sayfa(k, n); if (!r || new RegExp(r).test(x.metin.replace(/[\u064B-\u0652\u0670]/g, ''))) console.log(process.env.DUZ ? ('### '+k+'/'+n+' '+x.baslik.slice(0,14)+x.baslik.split(' - ').slice(-2,-1)+'\n'+x.metin.replace(/[\u064B-\u0652\u0670]/g,'')+'\n') : `### ${k}/${n} [${x.yer}] ${x.baslik}\n${x.metin}\n`); }
}
