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
const uyarilar = [];
const konuKimlikleri = new Set(dosyalar(join(KOK, 'konular')).map((yol) => relative(join(KOK, 'konular'), yol).replaceAll('\\', '/').replace(/\.md$/, '')));
const terimKimlikleri = new Set(dosyalar(join(KOK, 'sozluk')).map((yol) => relative(join(KOK, 'sozluk'), yol).replaceAll('\\', '/').replace(/\.ya?ml$/, '')));
const liste = (metin, alan) => (new RegExp('^' + alan + ':\\s*\\[(.*)\\]', 'm').exec(metin)?.[1] ?? '').split(',').map((x) => x.trim().replace(/^["']|["']$/g, '')).filter(Boolean);
for (const yol of dosyalar(KOK).sort()) {
  const metin = readFileSync(yol, 'utf8');
  const durum = /^durum:\s*["']?(\w+)/m.exec(metin)?.[1];
  if (!durum) continue; // durum alanı olmayan dosyalar (ör. kaynaklar.yaml) denetim dışıdır
  const eksik = (metin.match(YER_TUTUCU) ?? []).length;
  const ad = relative(KOK, yol).replaceAll('\\', '/');
  satirlar.push({ ad, durum, eksik });
  if (ad.startsWith('konular/')) {
    // Özet en çok 80 kelime
    const ozet = /^kisaCevap:\s*(?:>-\r?\n((?:[ \t]+.*\r?\n|\r?\n)+)|"(.*)")/m.exec(metin);
    const kelime = (ozet?.[1] ?? ozet?.[2] ?? '').trim().split(/\s+/).filter(Boolean).length;
    if (kelime > 80) uyarilar.push(`${ad}: özet (kisaCevap) ${kelime} kelime; en çok 80 olmalı.`);
    for (const kimlik of liste(metin, 'ilgili')) if (!konuKimlikleri.has(kimlik)) uyarilar.push(`${ad}: ilgili soru "${kimlik}" bulunamadı.`);
    for (const kimlik of liste(metin, 'terimler')) if (!terimKimlikleri.has(kimlik)) uyarilar.push(`${ad}: "${kimlik}" terimi sözlükte yok.`);
  }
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

if (uyarilar.length > 0) console.log('\nUYARI:\n' + uyarilar.map((u) => `  - ${u}`).join('\n'));

if (hatalar.length > 0) {
  console.error('\nHATA:\n' + hatalar.map((h) => `  - ${h}`).join('\n'));
  process.exit(1);
}
