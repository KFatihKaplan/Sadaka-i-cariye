// Kaynak sayfası indirir ve metnini gösterir: node al.mjs <shamela-kitap> <sayfa> [adet] | node al.mjs sunnah <kitap:no>
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const IND = join(dirname(fileURLToPath(import.meta.url)), 'indirilen');
mkdirSync(IND, { recursive: true });
export async function indir(url) {
  const d = join(IND, url.replace(/^https?:\/\//, '').replace(/[^\w.-]+/g, '_') + '.html');
  if (existsSync(d)) return readFileSync(d, 'utf8');
  const r = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
  if (!r.ok) throw new Error(url + ' ' + r.status);
  const t = await r.text(); writeFileSync(d, t); return t;
}
export const duz = (h) => h.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, '').replace(/<br\s*\/?>|<\/p>|<\/div>/g, '\n').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&#0?39;/g, "'").replace(/\u200f|\u200e/g, '').replace(/[ \t]+/g, ' ').replace(/\s*\n\s*/g, '\n').trim();
export async function shamela(k, s) {
  const h = await indir(`https://shamela.ws/book/${k}/${s}`);
  const b = /<title>([\s\S]*?)<\/title>/.exec(h)?.[1] ?? '';
  const i = h.search(/<div class="nass/);
  let g = i < 0 ? h : h.slice(i); const alt = g.indexOf('تحميل الصفحة التالية'); if (alt > 0) g = g.slice(0, alt);
  const j = g.search(/<(div|section|nav)[^>]*(id="fld_goto|class="[^"]*(pagination|nav-page|row ))/); if (j > 0) g = g.slice(0, j);
  return { baslik: b, metin: duz(g) };
}
if (process.argv[1]?.endsWith('al.mjs')) {
  const [, , k, s, n] = process.argv;
  if (k === "sunnah") { const h = await indir('https://sunnah.com/' + s); const i = h.indexOf('AllHadith'); console.log(duz(h.slice(i)).slice(0, +(n ?? 5000))); }
  else if (n === 't') for (const p of s.split(',')) console.log(p, (await shamela(k, p)).baslik);
  else for (let p = +s; p < +s + +(n ?? 1); p++) { const r = await shamela(k, p); console.log(`\n#### ${k}/${p} ${r.baslik}\n${r.metin}`); }
}
