// Shamela sayfasını cilt/sayfa ile bulan küçük indirici (araştırma aracı).
// node shamela.mjs <kitap> <cilt> <sayfa> [adet]   ·   node shamela.mjs <kitap> id <kimlik> [adet]
import { existsSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const K = join(dirname(fileURLToPath(import.meta.url)), 'indirilen'); mkdirSync(K, { recursive: true });
export async function sayfa(kitap, id) {
  const d = join(K, `sh-${kitap}-${id}.html`);
  if (existsSync(d)) return readFileSync(d, 'utf8');
  for (let i = 0; i < 3; i++) {
    try {
      const r = await fetch(`https://shamela.ws/book/${kitap}/${id}`, { signal: AbortSignal.timeout(25000), headers: { 'user-agent': 'Mozilla/5.0' } });
      if (r.status === 404) return null;
      if (r.ok) { const t = await r.text(); writeFileSync(d, t); return t; }
    } catch {}
    await new Promise((c) => setTimeout(c, 1500));
  }
  throw new Error(`alınamadı ${kitap}/${id}`);
}
export const yer = (h) => { const t = h.match(/<title>([^<]*)/)[1]; const m = t.match(/^\s*(?:ج(\d+)\s*-\s*)?ص(\d+)/); return m ? [Number(m[1] ?? 1), Number(m[2])] : null; };
export const metin = (h) => { const i = h.indexOf('class="nass'); let t = h.slice(i); t = t.slice(t.indexOf('>') + 1); const s = t.search(/تحميل الصفحة التالية|<div class="(?:betaka|text-center|clearfix)|<div id="fld_goto|<nav|<footer|<script/); if (s > 0) t = t.slice(0, s); return t.replace(/<a [^>]*btn[^>]*>[\s\S]*?<\/a>/g, '').replace(/<br\s*\/?>|<\/p>/g, '\n').replace(/<[^>]+>/g, '').replace(/&quot;/g,'"').replace(/&nbsp;/g,' ').replace(/[ \t]+/g, ' ').replace(/\n\s*/g, '\n').trim(); };
export async function bulId(kitap, c, s) {
  const ks = (p) => p[0] * 1e5 + p[1]; const hedef = c * 1e5 + s;
  const olc = async (id) => { for (let k = id; k < id + 6; k++) { const h = await sayfa(kitap, k); if (!h) return Infinity; const y = yer(h); if (y) return ks(y); } return -1; };
  let a = 1, b = 512; while ((await olc(b)) < hedef) { a = b; b *= 2; if (b > 40000) break; }
  while (a < b) { const o = (a + b) >> 1; if ((await olc(o)) < hedef) a = o + 1; else b = o; }
  return a;
}
if (process.argv[1]?.endsWith('shamela.mjs')) {
  const [, , kitap, c, s, n = 1] = process.argv;
  const ilk = c === 'id' ? Number(s) : await bulId(kitap, Number(c), Number(s));
  for (let i = ilk; i < ilk + Number(n); i++) { const h = await sayfa(kitap, i); if (h) console.log(`\n### ${kitap}/${i} ${yer(h)}\n${metin(h)}`); }
}
