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

// Konu dosyalarında geçen ayetler ("5:90-91" → 5:90 ve 5:91)
const ayetler = new Set();
for (const dosya of readdirSync(KONULAR, { recursive: true }).filter((ad) => String(ad).endsWith('.md'))) {
  for (const [, sure, ilk, son] of readFileSync(join(KONULAR, String(dosya)), 'utf8').matchAll(/ref:\s*["']?(\d+):(\d+)(?:-(\d+))?/g)) {
    for (let ayet = Number(ilk); ayet <= Number(son ?? ilk); ayet++) ayetler.add(`${sure}:${ayet}`);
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
for (const anahtar of [...ayetler].sort((a, b) => a.localeCompare(b, 'tr', { numeric: true }))) {
  const eksik = Object.keys(ayarlar.mealler).some((kimlik) => !sonuc.mealler[kimlik][anahtar]);
  if (!hepsi && !eksik) continue;
  const [sure, ayet] = anahtar.split(':');
  const adres = SAYFA(sure, ayet);
  const yanit = await fetch(adres, { headers: { 'User-Agent': 'Mozilla/5.0 (meal-al betigi)' } });
  if (!yanit.ok) throw new Error(`${adres} alınamadı: ${yanit.status}`);
  const html = await yanit.text();
  for (const [kimlik, meal] of Object.entries(ayarlar.mealler)) {
    const ham = metniCikar(html, meal.sayfadakiKimlik);
    if (!ham) throw new Error(`${anahtar}: "${meal.ad}" metni sayfada bulunamadı (${adres}).`);
    let metin = dipnotsuz(ham);
    for (const d of ayarlar.duzeltmeler.filter((d) => d.meal === kimlik && d.ayet === anahtar)) {
      if (!metin.includes(d.bul)) throw new Error(`${anahtar}/${kimlik}: düzeltilecek "${d.bul}" metinde yok; meal-ayarlari.json güncellenmeli.`);
      metin = metin.replace(d.bul, d.koy);
    }
    sonuc.mealler[kimlik][anahtar] = { metin, ham, adres, alinmaTarihi: new Date().toISOString().slice(0, 10) };
  }
  alinan++;
  console.log('✓', anahtar);
  await new Promise((bekle) => setTimeout(bekle, 800)); // kaynağı yormamak için
}

writeFileSync(join(KLASOR, 'meal.json'), JSON.stringify(sonuc, null, 2) + '\n', 'utf8');
console.log(`${alinan} ayet alındı; toplam ${Object.keys(sonuc.mealler[ayarlar.secili] ?? {}).length} ayet kayıtlı.`);
