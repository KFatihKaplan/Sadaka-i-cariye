// Kaynak indirme ve arama aracı.
//   node al.mjs oku <kitap> <sayfa> [adet]      sayfa metnini yazdırır
//   node al.mjs ara <kitap> <ilk> <son> <regex>  harekesiz metinde arar
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const IND = join(dirname(fileURLToPath(import.meta.url)), 'indirilen');
mkdirSync(IND, { recursive: true });
export async function indir(url) {
  const d = join(IND, url.replace(/^https?:\/\//, '').replace(/[^\w.-]+/g, '_') + '.html');
  if (existsSync(d)) return readFileSync(d, 'utf8');
  for (let i = 0; i < 4; i++) {
    const r = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }).catch(() => null);
    if (r?.ok) { const t = await r.text(); writeFileSync(d, t); return t; }
    await new Promise((c) => setTimeout(c, 1500 * (i + 1)));
  }
  throw new Error('inmedi ' + url);
}
export const duz = (h) => h.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, '').replace(/<br\s*\/?>|<\/p>|<\/div>/g, '\n').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&#0?39;/g, "'").replace(/[\u200e\u200f]/g, '').replace(/[ \t]+/g, ' ').replace(/\s*\n\s*/g, '\n').trim();
export async function shamela(k, s) {
  const h = await indir(`https://shamela.ws/book/${k}/${s}`);
  const baslik = duz(/<title>([\s\S]*?)<\/title>/.exec(h)?.[1] ?? '');
  const i = h.search(/<div class="nass/);
  let g = i < 0 ? '' : h.slice(i);
  const alt = g.indexOf('تحميل الصفحة التالية'); if (alt > 0) g = g.slice(0, alt);
  return { baslik, metin: duz(g) };
}
export const yalin = (t) => t.replace(/[\u064B-\u065F\u0670\u0640]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي');
if (process.argv[1]?.endsWith('al.mjs')) {
  const [, , is, k, a, b, r] = process.argv;
  if (is === 'oku') for (let p = +a; p < +a + +(b ?? 1); p++) { const x = await shamela(k, p); console.log(`\n#### ${k}/${p} ${x.baslik}\n${x.metin}`); }
  if (is === 'ara') {
    const nolar = Array.from({ length: +b - +a + 1 }, (_, i) => +a + i); const re = new RegExp(yalin(r), 'g');
    const cikti = {};
    await Promise.all(Array.from({ length: 6 }, async () => { while (nolar.length) { const p = nolar.shift(); try { const x = await shamela(k, p); const m = yalin(x.metin).replace(/\n/g, ' '); const y = [...m.matchAll(re)].slice(0, 3).map((e) => m.slice(Math.max(0, e.index - 60), e.index + 120)); if (y.length) cikti[p] = [x.baslik, ...y]; } catch (e) { console.log(p, e.message); } } }));
    for (const [p, y] of Object.entries(cikti)) console.log(p, y.join('\n    '));
  }
}
