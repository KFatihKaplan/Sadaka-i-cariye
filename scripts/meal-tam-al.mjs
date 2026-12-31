// İki mealin TAMAMINI kaynaktan alır (Kitaplık okuyucusu için); meal metni elle yazılmaz.
//
// - Kaynak: kuranmeali.com "Sayfalar" görünümü (mushaf sayfası başına bir istek; 605 sayfa × meal).
// - Hangi mealler, hangi düzeltmeler: src/data/kuran/meal-ayarlari.json (elle düzenlenir).
// - İndirilen sayfalar: arastirma/meal/indirilen/<meal>/<sayfa>.html (depoya girmez; yeniden çalıştırınca
//   oradan okunur, siteye tekrar gidilmez).
// - Çıktı: src/data/kuran/meal-tam/<meal>.json (bu betik üretir; elle düzenlenmez).
//
// Metne yapılan işlemler scripts/meal-al.mjs ile aynıdır: HTML etiketleri silinir, boşluklar teke iner,
// kaynağın dipnot işaretleri çıkar, meal-ayarlari.json'daki gerekçeli düzeltmeler uygulanır, mealin
// "kesmeYerine" işareti kesmeye çevrilir, birlikte çevrilen ayetlerin aralığı ("2–4") "b" alanına yazılır ve metin o ayetlerin hepsine konur.
// Ham metin işlenmiş metinden farklıysa "h" alanında saklanır.
//
// Kullanım: node scripts/meal-tam-al.mjs            (eksik sayfaları indirir, dosyaları üretir)
//           node scripts/meal-tam-al.mjs --yenile   (hepsini yeniden indirir)

import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const KLASOR = 'src/data/kuran';
const ONBELLEK = 'arastirma/meal/indirilen';
const SON_SAYFA = 604;
const ADRES = (meal, sayfa) => `https://www.kuranmeali.com/Sayfalar.php?meal=${meal}&sayfa=${sayfa}`;

const ayarlar = JSON.parse(readFileSync(join(KLASOR, 'meal-ayarlari.json'), 'utf8'));
const eskiMeal = existsSync(join(KLASOR, 'meal.json')) ? JSON.parse(readFileSync(join(KLASOR, 'meal.json'), 'utf8')).mealler : {};
const yenile = process.argv.includes('--yenile');
const bugun = new Date().toISOString().slice(0, 10);

// Tanzil metnindeki ayet anahtarları (eksik/fazla denetimi için)
const tumAyetler = readFileSync(join(KLASOR, 'quran-uthmani.txt'), 'utf8')
  .split(/\r?\n/).map((s) => /^(\d+)\|(\d+)\|/.exec(s)).filter(Boolean).map(([, s, a]) => `${s}:${a}`);

const VARLIKLAR = { '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'", '&nbsp;': ' ' };
const duzMetin = (html) => html.replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/gi, (v) => VARLIKLAR[v] ?? v).replace(/\s+/g, ' ').trim();
const dipnotsuz = (metin) => metin.replace(/\s*\[[⁰¹²³⁴⁵⁶⁷⁸⁹0-9]+\]/g, '').replace(/\s+/g, ' ').trim();
const bekle = (ms) => new Promise((r) => setTimeout(r, ms));

async function sayfayiAl(meal, sayfa) {
  const dosya = join(ONBELLEK, meal, `${sayfa}.html`);
  if (!yenile && existsSync(dosya)) return readFileSync(dosya, 'utf8');
  for (let deneme = 1; ; deneme++) {
    try {
      const yanit = await fetch(ADRES(meal, sayfa), { headers: { 'User-Agent': 'Mozilla/5.0 (meal-tam-al betigi)' } });
      if (!yanit.ok) throw new Error(`HTTP ${yanit.status}`);
      const html = await yanit.text();
      if (satirlar(html).length === 0) throw new Error('meal satırı yok');
      writeFileSync(dosya, html, 'utf8');
      await bekle(250); // kaynağı yormamak için
      return html;
    } catch (hata) {
      if (deneme >= 4) throw new Error(`${meal} sayfa ${sayfa}: ${hata.message}`);
      await bekle(2000 * deneme);
    }
  }
}

/** Sayfadaki meal satırları: <a href='AyetKarsilastirma.php?sure=S&ayet=A' …><b>N. </b>METİN</a> */
function satirlar(html) {
  const sonuc = [];
  for (const [, sure, ayet, no, govde] of html.matchAll(/<a href='AyetKarsilastirma\.php\?sure=(\d+)&(?:amp;)?ayet=(\d+)'[^>]*><b>([^<]*)<\/b>([\s\S]*?)<\/a>/g)) {
    // Kaynak birkaç ayeti tek cümlede çevirmişse numara "2, 4." biçimindedir: 2'den 4'e kadar demektir.
    const aralik = /^(\d+)\s*,\s*(\d+)\.?$/.exec(no.trim());
    // Aralık sayfa sonuna denk gelirse kaynak aynı satırı iki sayfada da (bağlantıdaki ayet farklı olarak) verir.
    const ilk = aralik ? Number(aralik[1]) : Number(ayet), son = aralik ? Number(aralik[2]) : ilk;
    if (Number(ayet) < ilk || Number(ayet) > son) throw new Error(`${sure}:${ayet} numara uyuşmuyor: "${no}"`);
    if (son < ilk || son - ilk > 12) throw new Error(`${sure}:${ayet} beklenmeyen aralık: "${no}"`);
    for (let a = ilk; a <= son; a++) sonuc.push({ anahtar: `${sure}:${a}`, ham: duzMetin(govde), tek: son === ilk, ...(son > ilk && { birlikte: `${ilk}–${son}` }) });
  }
  return sonuc;
}

const sorunlar = [];
const notlar = []; // kaynağın tutarsız olduğu, betiğin kuralla çözdüğü yerler
for (const [kimlik, meal] of Object.entries(ayarlar.mealler)) {
  mkdirSync(join(ONBELLEK, meal.sayfadakiKimlik), { recursive: true });
  const ham = new Map();
  const birlikte = new Map();
  const hepsi = [];
  const sayfalar = Array.from({ length: SON_SAYFA }, (_, i) => i + 1);
  let sira = 0;
  await Promise.all(Array.from({ length: 3 }, async () => {
    while (sira < sayfalar.length) {
      const sayfa = sayfalar[sira++];
      const html = await sayfayiAl(meal.sayfadakiKimlik, sayfa);
      hepsi.push(...satirlar(html).map((s) => ({ ...s, sayfa })));
      if (sayfa % 100 === 0) console.log(`${kimlik}: sayfa ${sayfa}`);
    }
  }));

  // Tek ayetlik satır, aralık satırından önce gelir: kaynak bir aralığın numarasını yanlış yazmışsa
  // (ör. İzmirli Yûsuf 45-46 satırı bir yerde "44, 45." diye etiketli) ayetin kendi satırı korunur.
  hepsi.sort((a, b) => a.sayfa - b.sayfa);
  for (const s of hepsi.filter((s) => s.tek)) {
    if (ham.has(s.anahtar) && ham.get(s.anahtar) !== s.ham) sorunlar.push(`${kimlik} ${s.anahtar}: iki sayfada farklı metin`);
    ham.set(s.anahtar, s.ham);
  }
  const tekler = new Set(ham.keys());
  for (const s of hepsi.filter((s) => !s.tek)) {
    if (tekler.has(s.anahtar)) { if (ham.get(s.anahtar) !== s.ham) notlar.push(`${kimlik} ${s.anahtar}: kaynakta hem kendi satırı hem "${s.birlikte}" aralığı var; kendi satırı alındı`); continue; }
    ham.set(s.anahtar, s.ham);
    birlikte.set(s.anahtar, s.birlikte);
  }
  // Sayfa görünümünde hiç satırı olmayan ayet (kaynak önceki ayetle birlikte çevirip numarasını yazmamış olabilir):
  // ayetin kendi karşılaştırma sayfasına bakılır; metin önceki ayetinkiyle aynıysa ikisi birlikte çevrilmiş sayılır.
  for (const anahtar of tumAyetler.filter((a) => !ham.has(a))) {
    const [sure, ayet] = anahtar.split(':').map(Number);
    const dosya = join(ONBELLEK, meal.sayfadakiKimlik, `ayet-${sure}-${ayet}.html`);
    const adres = `https://www.kuranmeali.com/AyetKarsilastirma.php?sure=${sure}&ayet=${ayet}`;
    if (yenile || !existsSync(dosya)) writeFileSync(dosya, await (await fetch(adres, { headers: { 'User-Agent': 'Mozilla/5.0 (meal-tam-al betigi)' } })).text(), 'utf8');
    const html = readFileSync(dosya, 'utf8');
    const bas = html.indexOf(`<div id='${meal.sayfadakiKimlik}+1'`);
    const eslesme = bas < 0 ? null : /<span style='font-size:16px;'>([\s\S]*?)<\/span>/.exec(html.slice(bas, bas + 6000));
    if (!eslesme) continue;
    const metin = duzMetin(eslesme[1]);
    const onceki = `${sure}:${ayet - 1}`;
    if (ham.get(onceki) !== metin) { sorunlar.push(`${kimlik} ${anahtar}: sayfa görünümünde yok; karşılaştırma sayfasındaki metin önceki ayetten farklı, alınmadı`); continue; }
    ham.set(anahtar, metin);
    const aralik = `${(birlikte.get(onceki) ?? String(ayet - 1)).split('–')[0]}–${ayet}`;
    for (let a = Number(aralik.split('–')[0]); a <= ayet; a++) birlikte.set(`${sure}:${a}`, aralik);
    notlar.push(`${kimlik} ${anahtar}: sayfa görünümünde satırı yok; karşılaştırma sayfasında ${onceki} ile aynı metin, "${aralik}" olarak birlikte işaretlendi (${adres})`);
  }

  const ayetler = {};
  for (const anahtar of tumAyetler) {
    const hamMetin = ham.get(anahtar);
    if (!hamMetin) { sorunlar.push(`${kimlik} ${anahtar}: kaynakta bulunamadı`); continue; }
    let metin = dipnotsuz(hamMetin);
    for (const d of ayarlar.duzeltmeler.filter((d) => d.meal === kimlik && d.ayet === anahtar)) {
      if (!metin.includes(d.bul)) { sorunlar.push(`${kimlik} ${anahtar}: düzeltilecek "${d.bul}" metinde yok`); continue; }
      metin = metin.replace(d.bul, d.koy);
    }
    if (meal.kesmeYerine) metin = metin.replace(new RegExp(`(?<=\\p{L})\\${meal.kesmeYerine}`, 'gu'), "'");
    const b = birlikte.get(anahtar);
    ayetler[anahtar] = { m: metin, ...(b && { b }), ...(hamMetin !== metin && { h: hamMetin }) };
    // Konu sayfalarında kullanılan (ayet ayet alınmış) metinle aynı mı?
    const eski = eskiMeal?.[kimlik]?.[anahtar];
    if (eski && eski.metin !== metin) sorunlar.push(`${kimlik} ${anahtar}: meal.json'daki metinden farklı\n   eski: ${eski.metin}\n   yeni: ${metin}`);
  }
  for (const anahtar of ham.keys()) if (!tumAyetler.includes(anahtar)) sorunlar.push(`${kimlik} ${anahtar}: Tanzil metninde olmayan ayet`);

  mkdirSync(join(KLASOR, 'meal-tam'), { recursive: true });
  writeFileSync(
    join(KLASOR, 'meal-tam', `${kimlik}.json`),
    JSON.stringify({
      _aciklama: 'Bu dosyayı scripts/meal-tam-al.mjs üretir; elle düzenlemeyin. m: gösterilen metin, b: kaynağın tek cümlede birlikte çevirdiği ayet aralığı, h: kaynaktaki ham metin (farklıysa).',
      kaynak: ADRES(meal.sayfadakiKimlik, '<sayfa>'), alinmaTarihi: bugun, ayetler,
    }) + '\n',
    'utf8'
  );
  console.log(`✓ ${kimlik}: ${Object.keys(ayetler).length} / ${tumAyetler.length} ayet`);
}
for (const not of notlar) console.log('NOT', not);
for (const sorun of sorunlar) console.log('SORUN', sorun);
console.log(`${sorunlar.length} sorun.`);
