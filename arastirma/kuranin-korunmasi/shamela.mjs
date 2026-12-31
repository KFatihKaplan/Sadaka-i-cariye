// shamela.ws sayfası indirir ve metni ayıklar.
//   node shamela.mjs <kitap> <ilk> [son]            sayfaları yaz
//   node shamela.mjs <kitap> ara <cilt> <sayfa>     basılı cilt/sayfanın site sayfasını bul (ikili arama)
//   node shamela.mjs <kitap> icindekiler <regex>    kitap sayfasındaki başlıklar
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const K = join(dirname(fileURLToPath(import.meta.url)), 'indirilen');
async function indir(kitap, s) {
  const yol = join(K, `shamela-${kitap}-${s}.html`);
  if (existsSync(yol)) return readFileSync(yol, 'utf8');
  for (let i = 0; i < 4; i++) {
    const r = await fetch(`https://shamela.ws/book/${kitap}${s ? '/' + s : ''}`, { headers: { 'User-Agent': 'Mozilla/5.0' } });
    if (r.ok) { const t = await r.text(); writeFileSync(yol, t); await new Promise((c) => setTimeout(c, 250)); return t; }
    if (r.status === 404) return null;
    await new Promise((c) => setTimeout(c, 2000 * (i + 1)));
  }
  return null;
}
const coz = (s) => s.replace(/<[^>]+>/g, ' ').replace(/&nbsp;|&zwnj;|&#8204;/g, ' ').replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
export async function sayfa(kitap, s) {
  const h = await indir(kitap, s);
  if (!h) return null;
  const cilt = h.match(/"volumeNumber":"?([^",}]+)/)?.[1]; const no = h.match(/"pageStart":"?(\d+)/)?.[1];
  const i = h.search(/<div class="nass/); let g = i < 0 ? '' : h.slice(i);
  g = g.split(/تحميل الصفحة/)[0]; const son = g.search(/<div class="(?:row|panel|text-center|hamesh-end)|<nav|<footer|<script/); if (son > 0) g = g.slice(0, son);
  return { cilt: Number(cilt), no: Number(no), baslik: h.match(/"@type":"Chapter","name":"([^"]*)/)?.[1], metin: coz(g.replace(/<p class="hamesh[\s\S]*?<\/p>/g, '')) };
}
if (process.argv[1].endsWith('shamela.mjs')) {
  const [kitap, a, b, c] = process.argv.slice(2);
  if (a === 'icindekiler') {
    const h = await indir(kitap, 0) ?? ''; for (const m of h.matchAll(/href="https:\/\/shamela\.ws\/book\/\d+\/(\d+)[^>]*>([^<]*)/g)) if (new RegExp(b).test(m[2])) console.log(m[1], m[2]);
  } else if (a === 'ara') {
    let lo = 1, hi = +(process.argv[7] ?? 16000);
    while (lo < hi) { const m = (lo + hi) >> 1; const p = await sayfa(kitap, m); if (!p || Number.isNaN(p.no) ? !p : p.cilt > +b || (p.cilt === +b && p.no >= +c)) hi = m; else lo = m + 1; }
    const p = await sayfa(kitap, lo); console.log(kitap, lo, p?.cilt, p?.no, p?.baslik);
  } else for (let s = +a; s <= +(b ?? a); s++) { const p = await sayfa(kitap, s); console.log(`### ${s} c.${p?.cilt} s.${p?.no} [${p?.baslik}]\n${p?.metin}`); }
}
