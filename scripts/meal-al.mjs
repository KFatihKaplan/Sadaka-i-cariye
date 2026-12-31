// Konularda geçen ayetlerin mealini kaynaktan alır; meal metni elle yazılmaz.
//
// - Hangi ayetler: src/content/konular/*.md içindeki bütün `ref: "2:219"` satırları.
// - Hangi mealler, hangi düzeltmeler: src/data/kuran/meal-ayarlari.json (elle düzenlenir).
// - Çıktı: src/data/kuran/meal.json (bu betik üretir; elle düzenlenmez).
//
// Metne yapılan işlemler: HTML etiketleri silinir, boşluklar teke indirilir, kaynağın dipnot
// işaretleri ([²] gibi) çıkarılır ve yalnız meal-ayarlari.json'daki gerekçeli düzeltmeler uygulanır.
// Kaynaktaki ham metin "ham" alanında saklanır.
//
// Kullanım: node scripts/meal-al.mjs          (eksik ayetleri alır)
//           node scripts/meal-al.mjs --hepsi  (hepsini yeniden alır)

import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const KLASOR = 'src/data/kuran';
const KONULAR = 'src/content/konular';
const SAYFA = (sure, ayet) => `https://www.kuranmeali.com/AyetKarsilastirma.php?sure=${sure}&ayet=${ayet}`;

const ayarlar = JSON.parse(readFileSync(join(KLASOR, 'meal-ayarlari.json'), 'utf8'));
const eski = existsSync(join(KLASOR, 'meal.json')) ? JSON.parse(readFileSync(join(KLASOR, 'meal.json'), 'utf8')) : {};
const hepsi = process.argv.includes('--hepsi');

// Konu dosyalarında geçen ayetler ("5:90-91" → 5:90 ve 5:91):
// `ref: "2:219"` satırları ve bölümlerdeki `ayetler: ["6:116"]` listeleri (satır içi ya da alt alta).
const ayetler = new Set();
const AYET = /["']?(\d{1,3}):(\d{1,3})(?:-(\d{1,3}))?["']?/g;
function ekle(metin) {
  for (const [, sure, ilk, son] of metin.matchAll(AYET)) {
    for (let ayet = Number(ilk); ayet <= Number(son ?? ilk); ayet++) ayetler.add(`${sure}:${ayet}`);
  }
}
for (const dosya of readdirSync(KONULAR, { recursive: true }).filter((ad) => String(ad).endsWith('.md'))) {
  let listede = false;
  for (const satir of readFileSync(join(KONULAR, String(dosya)), 'utf8').split('\n')) {
    const ref = satir.match(/^\s*(?:-\s*)?ref:\s*(.+)$/);
    const liste = satir.match(/^\s*ayetler:\s*(.*)$/);
    if (ref) ekle(ref[1]);
    else if (liste) { ekle(liste[1]); listede = liste[1].trim() === ''; }
    else if (listede && /^\s*-\s*["']?\d{1,3}:\d{1,3}(-\d{1,3})?["']?\s*$/.test(satir)) ekle(satir);
    else listede = false;
  }
}

const VARLIKLAR = { '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'", '&nbsp;': ' ' };
/** Sayfadan bir mealin metnini çıkarır: <div id='KİMLİK+1'> içindeki ilk 16px'lik <span>. */
function metniCikar(html, kimlik) {
  const bas = html.indexOf(`<div id='${kimlik}+1'`);
  if (bas < 0) return null;
  const eslesme = /<span style='font-size:16px;'>([\s\S]*?)<\/span>/.exec(html.slice(bas, bas + 6000));
  if (!eslesme) return null;
  return eslesme[1]
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[a-z#0-9]+;/gi, (v) => VARLIKLAR[v] ?? v)
    .replace(/\s+/g, ' ')
    .trim();
}
/** Kaynağın dipnot işaretlerini çıkarır: "şıra [²], güzel" → "şıra, güzel" */
const dipnotsuz = (metin) => metin.replace(/\s*\[[⁰¹²³⁴⁵⁶⁷⁸⁹0-9]+\]/g, '').replace(/\s+/g, ' ').trim();

const sonuc = { _aciklama: 'Bu dosyayı scripts/meal-al.mjs üretir; elle düzenlemeyin.', kaynakSitesi: 'https://www.kuranmeali.com/', mealler: {} };
for (const kimlik of Object.keys(ayarlar.mealler)) sonuc.mealler[kimlik] = { ...(eski.mealler?.[kimlik] ?? {}) };

let alinan = 0;
const sorunlar = []; // bir ayet alınamazsa diğerleri yine kaydedilir; sorun sonda listelenir
for (const anahtar of [...ayetler].sort((a, b) => a.localeCompare(b, 'tr', { numeric: true }))) {
  const eksik = Object.keys(ayarlar.mealler).some((kimlik) => !sonuc.mealler[kimlik][anahtar]);
  if (!hepsi && !eksik) continue;
  const [sure, ayet] = anahtar.split(':');
  const adres = SAYFA(sure, ayet);
  const yanit = await fetch(adres, { headers: { 'User-Agent': 'Mozilla/5.0 (meal-al betigi)' } });
  if (!yanit.ok) { sorunlar.push(`${anahtar}: sayfa alınamadı (${yanit.status}) ${adres}`); continue; }
  const html = await yanit.text();
  for (const [kimlik, meal] of Object.entries(ayarlar.mealler)) {
    const ham = metniCikar(html, meal.sayfadakiKimlik);
    if (!ham) { sorunlar.push(`${anahtar}: "${meal.ad}" metni sayfada bulunamadı (${adres})`); continue; }
    sonuc.mealler[kimlik][anahtar] = { ham, adres, alinmaTarihi: new Date().toISOString().slice(0, 10) };
  }
  alinan++;
  console.log('✓', anahtar);
  await new Promise((bekle) => setTimeout(bekle, 800)); // kaynağı yormamak için
}

// Gösterilecek metin her çalıştırmada ham metinden yeniden üretilir (ham metin olduğu gibi saklanır):
// 1) dipnot işaretleri çıkarılır, 2) meal-ayarlari.json'daki tek tek düzeltmeler uygulanır,
// 3) mealin "kesmeYerine" ayarı varsa (kaynak, kesme işaretini başka işaretle yazmışsa) o işaret kesmeye çevrilir,
// 4) kaynak birkaç ayeti birlikte çevirmişse baştaki "88, 89." numarası ayrılıp "birlikte" alanına yazılır.
for (const [kimlik, meal] of Object.entries(ayarlar.mealler)) {
  for (const [anahtar, kayit] of Object.entries(sonuc.mealler[kimlik])) {
    let metin = dipnotsuz(kayit.ham);
    for (const d of ayarlar.duzeltmeler.filter((d) => d.meal === kimlik && d.ayet === anahtar)) {
      if (!metin.includes(d.bul)) throw new Error(`${anahtar}/${kimlik}: düzeltilecek "${d.bul}" metinde yok; meal-ayarlari.json güncellenmeli.`);
      metin = metin.replace(d.bul, d.koy);
    }
    if (meal.kesmeYerine) metin = metin.replace(new RegExp(`(?<=\\p{L})\\${meal.kesmeYerine}`, 'gu'), "'");
    const birlikte = /^(\d+(?:\s*,\s*\d+)+)\.\s*/.exec(metin);
    if (birlikte) metin = metin.slice(birlikte[0].length);
    sonuc.mealler[kimlik][anahtar] = { metin, ...(birlikte && { birlikte: birlikte[1].replace(/\s*,\s*/g, ', ') }), ham: kayit.ham, adres: kayit.adres, alinmaTarihi: kayit.alinmaTarihi };
  }
}

writeFileSync(join(KLASOR, 'meal.json'), JSON.stringify(sonuc, null, 2) + '\n', 'utf8');
for (const sorun of sorunlar) console.log('SORUN', sorun);
console.log(`${alinan} ayet alındı; toplam ${Object.keys(sonuc.mealler[ayarlar.secili] ?? {}).length} ayet kayıtlı.`);
