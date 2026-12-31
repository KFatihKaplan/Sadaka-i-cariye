// İndirilmiş sayfalardan Arapça alıntıları (harekeli asıl metniyle) kesip JSON'a yazar. Başlangıç ve bitiş
// sözcükleri harekesiz verilir; metnin kendisi sayfadan kopyalanır, elle yazılmaz.
import { writeFileSync } from 'node:fs';
import { shamela, yalin } from './al.mjs';
import { E, K } from './k.mjs';
const kayitlar = [];
for (const [id, eser, sayfa, bas, son] of K) {
  const [kimlik, kitap] = E[eser];
  const { baslik, metin } = await shamela(kitap, sayfa);
  const asil = metin.replace(/⦗[^⦘]*⦘/g, ' ').replace(/\s+/g, ' ');
  // Harekesiz metindeki her harfin asıl metindeki yerini tut.
  let sade = ''; const yer = [];
  [...asil].reduce((i, h) => { const y = yalin(h); if (y) { for (const c of y) { sade += c; yer.push(i); } } return i + h.length; }, 0);
  const b = sade.indexOf(yalin(bas));
  if (b < 0) { console.log('✗ BAŞ', id); continue; }
  let e = -1, uz = 0;
  for (const s of son.split('|')) { const j = sade.indexOf(yalin(s), b); if (j >= 0) { e = j; uz = yalin(s).length; break; } }
  if (e < 0) { console.log('✗ SON', id); continue; }
  const bitis = e + uz < yer.length ? yer[e + uz] : asil.length;
  // er-Risâle: Ahmed Şâkir baskısının paragraf numaraları (١٦٧٤ -) metne ait değildir.
  let ozgun = asil.slice(yer[b], bitis).replace(/\s*[٠-٩]{4} - (\([٠-٩]+\) )?/g, " ").trim();
  if ((ozgun.match(/"/g) ?? []).length % 2) ozgun = ozgun.replace(/"(?!.*")/, "");
  if (ozgun.split("«").length < ozgun.split("»").length + 0) ozgun = ozgun.replace("»", "");
  if (ozgun.split("«").length > ozgun.split("»").length) ozgun = ozgun.replace("«", "");
  const m = /(?:ج(\d+) - )?ص(\d+)/.exec(baslik);
  kayitlar.push({ id, eser: kimlik, yer: `${m[1] ? `c. ${m[1]}, ` : ''}s. ${m[2]}`, url: `https://shamela.ws/book/${kitap}/${sayfa}`, ozgun_metin: ozgun, dogrulama: 'sayfadan betikle kopyalandı' });
  if (ozgun.length > 900) console.log('UZUN', id, ozgun.length);
}
writeFileSync(new URL('./alintilar.json', import.meta.url), JSON.stringify({ kayitlar }, null, 1));
console.log(kayitlar.length, '/', K.length);
for (const k of kayitlar) console.log(k.id, '|', k.yer, '|', yalin(k.ozgun_metin));
