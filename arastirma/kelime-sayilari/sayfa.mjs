// Shamela sayfasını indirir, metni ve cilt/sayfa bilgisini ayıklar. node sayfa.mjs <kitap> <ilk> <son> [aranan]
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
const [, , kitap, ilk, son, aranan] = process.argv;
const yol = new URL('./indirilen/', import.meta.url);
export const sade = (s) => s.replace(/[\u064B-\u065F\u0670]/g, '');
for (let p = +ilk; p <= +son; p++) {
  const d = new URL(`s-${kitap}-${p}.html`, yol);
  if (!existsSync(d)) writeFileSync(d, await (await fetch(`https://shamela.ws/book/${kitap}/${p}`, { headers: { 'user-agent': 'Mozilla/5.0' } })).text());
  const h = readFileSync(d, 'utf8');
  const baslik = /<title>([^<]*)/.exec(h)?.[1];
  const m = /<div class="nass[^>]*>([\s\S]*?)<div class="(?:text-center|clearfix|btn)/.exec(h)?.[1] ?? /<div class="nass[^>]*>([\s\S]*)/.exec(h)?.[1]?.slice(0, 9000) ?? '';
  const t = m.replace(/<br[^>]*>|<\/p>/g, '\n').replace(/<[^>]*>/g, '').replace(/&[a-z]+;/g, ' ');
  if (!aranan) console.log('##', p, baslik, '\n', t.trim());
  else if (new RegExp(aranan).test(sade(t))) console.log('BULUNDU', p, baslik);
}
