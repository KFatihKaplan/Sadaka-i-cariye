// Shamela sayfa getirici (araştırma aracı). Kullanım:
//   node getir.mjs oku <kitap> <sayfa> [<son>]      → metni yazdırır
//   node getir.mjs yol <kitap> <sayfa> <sayfa> ...   → yalnız konum başlığı
//   node getir.mjs ara <kitap> <ilk> <son> <regex>  → harekesiz arama
// İndirilen sayfalar indirilen/ altında saklanır.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const D = join(dirname(fileURLToPath(import.meta.url)), 'indirilen');
mkdirSync(D, { recursive: true });
export async function sayfa(kitap, no) {
  const f = join(D, `s-${kitap}-${no}.html`);
  if (!existsSync(f)) {
    const r = await fetch(`https://shamela.ws/book/${kitap}/${no}`, { headers: { 'user-agent': 'Mozilla/5.0' } });
    if (!r.ok) throw new Error(`${kitap}/${no}: ${r.status}`);
    writeFileSync(f, await r.text());
    await new Promise((c) => setTimeout(c, 150));
  }
  const h = readFileSync(f, 'utf8');
  const coz = (s) => s.replace(/<sup[^>]*>.*?<\/sup>/g, '').replace(/<[^>]+>/g, ' ').replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&nbsp;/g, ' ').replace(/&[lr]aquo;/g, '"').replace(/\s+/g, ' ').trim();
  const baslik = coz(h.match(/<title>([^<]*)/)?.[1] ?? '');
  const yol = coz(h.match(/<nav class="reader-path"[\s\S]*?<\/nav>/)?.[0] ?? '');
  const parca = h.split(/<div class="nass[^>]*>/)[1] ?? '';
  const metin = coz(parca.split(/<\/div>/)[0].replace(/<p class="hamesh"[\s\S]*?<\/p>/g, (m) => ` [HAŞİYE] ${m}`));
  return { baslik, yol, metin, url: `https://shamela.ws/book/${kitap}/${no}` };
}
export const yalin = (s) => s.replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه');
if (process.argv[1]?.endsWith('getir.mjs')) {
  const [, , k, kitap, ...a] = process.argv;
  if (k === 'oku') for (let i = +a[0]; i <= +(a[1] ?? a[0]); i++) { const s = await sayfa(kitap, i); console.log(`#${i} ${s.baslik}\n${s.yol}\n${s.metin}\n`); }
  if (k === 'yol') for (const i of a) { try { const s = await sayfa(kitap, i); console.log(i, s.baslik.slice(0, 40), '|', s.yol.slice(-150)); } catch (e) { console.log(i, e.message); } }
  if (k === 'ara') {
    const re = new RegExp(yalin(a[2]), 'g'); let i = +a[0];
    const isci = async () => { while (i <= +a[1]) { const n = i++; try { const s = await sayfa(kitap, n); const y = yalin(s.metin); for (const m of y.matchAll(re)) console.log(`${n} [${s.baslik.slice(0, 14)}] …${y.slice(Math.max(0, m.index - 120), m.index + 260)}…`); } catch (e) { console.log(n, e.message); } } };
    await Promise.all([isci(), isci(), isci(), isci()]);
  }
}
