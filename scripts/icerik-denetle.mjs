// İÇERİK DENETİMİ
// Her içerik dosyasının durumunu ve doldurulmamış yer sayısını raporlar.
// "onayli" bir dosyada [KAYNAK GEREKLİ] / [YER TUTUCU] varsa ya da onaylayan bilgisi eksikse hata verir.
// (Aynı kural derlemede de uygulanır: src/lib/icerik.ts ve src/content.config.ts.)
//
// Kullanım: npm run denetle

import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const KOK = 'src/content';
const YER_TUTUCU = /\[(KAYNAK GEREKLİ|YER TUTUCU)\]/g;

function dosyalar(klasor) {
  return readdirSync(klasor).flatMap((ad) => {
    const yol = join(klasor, ad);
    if (statSync(yol).isDirectory()) return dosyalar(yol);
    return /\.(md|ya?ml)$/.test(ad) ? [yol] : [];
  });
}

const satirlar = [];
const hatalar = [];
for (const yol of dosyalar(KOK).sort()) {
  const metin = readFileSync(yol, 'utf8');
  const durum = /^durum:\s*["']?(\w+)/m.exec(metin)?.[1];
  if (!durum) continue; // durum alanı olmayan dosyalar (ör. kaynaklar.yaml) denetim dışıdır
  const eksik = (metin.match(YER_TUTUCU) ?? []).length;
  const ad = relative(KOK, yol).replaceAll('\\', '/');
  satirlar.push({ ad, durum, eksik });
  if (durum === 'onayli') {
    if (eksik > 0) hatalar.push(`${ad}: onaylı içerikte ${eksik} doldurulmamış yer var.`);
    if (!/^inceleyen:\s*\S/m.test(metin) || !/^onayTarihi:\s*\S/m.test(metin)) {
      hatalar.push(`${ad}: onaylı içerikte "inceleyen" ve "onayTarihi" zorunlu.`);
    }
  }
}

const genislik = Math.max(8, ...satirlar.map((s) => s.ad.length));
console.log(`${'Dosya'.padEnd(genislik)}  Durum       Eksik`);
for (const s of satirlar) console.log(`${s.ad.padEnd(genislik)}  ${s.durum.padEnd(10)}  ${s.eksik || '-'}`);

const say = (d) => satirlar.filter((s) => s.durum === d).length;
console.log(`\nToplam ${satirlar.length} içerik: ${say('onayli')} onaylı, ${say('incelemede')} incelemede, ${say('taslak')} taslak.`);
console.log('Canlı siteye yalnız onaylı içerik girer.');

// Meal: seçili meal onaylanmadan, ayet içeren onaylı bir konu canlıya çıkamaz (derleme durur).
const mealAyarlari = JSON.parse(readFileSync('src/data/kuran/meal-ayarlari.json', 'utf8'));
const seciliMeal = mealAyarlari.mealler[mealAyarlari.secili];
console.log(`\nSeçili meal: ${seciliMeal?.ad ?? '(yok)'} · durum: ${seciliMeal?.durum ?? '-'}`);
if (seciliMeal && seciliMeal.durum !== 'onayli') console.log(`  Doğrulama notu: ${seciliMeal.dogrulama}`);

if (hatalar.length > 0) {
  console.error('\nHATA:\n' + hatalar.map((h) => `  - ${h}`).join('\n'));
  process.exit(1);
}
