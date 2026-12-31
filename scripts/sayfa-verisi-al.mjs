// Mushafın sayfa, cüz ve sure bilgisini Tanzil Project'in metadata dosyasından alır (elle yazılmaz).
// Lisans: Creative Commons Attribution 3.0 (dosyanın başındaki bildirimde yazar); kaynak gösterilir.
// Sayfa bölünmesi Medine mushafının 604 sayfalık düzenidir: her sayfanın başladığı sure ve ayet.
//
// Kullanım: node scripts/sayfa-verisi-al.mjs

import { writeFileSync } from 'node:fs';

const ADRES = 'https://tanzil.net/res/text/metadata/quran-data.js';
const yanit = await fetch(ADRES);
if (!yanit.ok) throw new Error(`Tanzil metadata indirilemedi: ${yanit.status}`);
const metin = await yanit.text();

const baslik = metin.slice(0, metin.indexOf('var QuranData')).split(/\r?\n/).map((s) => s.replace(/^\/\/\s?/, '').trim()).filter(Boolean);
if (!baslik.some((s) => /Creative Commons Attribution 3\.0/.test(s))) throw new Error('Lisans bildirimi beklenen biçimde değil; dosya kaydedilmedi.');

/** "QuranData.Ad = [ ... ];" bloğundaki satırları dizi olarak okur (yalnız sayı ve tırnaklı metin içerir). */
function blok(ad) {
  const bas = metin.indexOf(`QuranData.${ad} = [`);
  if (bas < 0) throw new Error(`QuranData.${ad} bulunamadı`);
  const govde = metin.slice(metin.indexOf('[', bas) + 1, metin.indexOf('];', bas));
  return [...govde.matchAll(/\[([^\[\]]+)\]/g)].map(([, ic]) => [...ic.matchAll(/'((?:[^'\\]|\\.)*)'|"((?:[^"\\]|\\.)*)"|(-?\d+)/g)].map((m) => (m[3] !== undefined ? Number(m[3]) : (m[1] ?? m[2]))));
}

// Sura: [start, ayas, order, rukus, name, tname, ename, type]; son satır toplamı gösteren bekçi kayıttır.
const sureler = blok('Sura').filter((s) => s.length === 8).map(([, ayetSayisi, inisSirasi, , arapcaAd, , , tur]) => ({ ayetSayisi, inisSirasi, arapcaAd, donem: tur === 'Meccan' ? 'mekki' : 'medeni' }));
const sayfalar = blok('Page').filter((s) => s.length === 2 && s[0] <= 114);
const cuzler = blok('Juz').filter((s) => s.length === 2 && s[0] <= 114);
const secdeler = blok('Sajda').map(([sure, ayet]) => `${sure}:${ayet}`);

if (sureler.length !== 114) throw new Error(`114 sure bekleniyordu, ${sureler.length} bulundu`);
if (sayfalar.length !== 604) throw new Error(`604 sayfa bekleniyordu, ${sayfalar.length} bulundu`);
if (cuzler.length !== 30) throw new Error(`30 cüz bekleniyordu, ${cuzler.length} bulundu`);
if (sureler.reduce((t, s) => t + s.ayetSayisi, 0) !== 6236) throw new Error('Ayet toplamı 6236 değil');

writeFileSync(
  'src/data/kuran/sayfalar.json',
  JSON.stringify({
    _aciklama: 'Bu dosyayı scripts/sayfa-verisi-al.mjs üretir; elle düzenlemeyin. sayfalar[i] ve cuzler[i]: (i+1). sayfanın/cüzün başladığı [sure, ayet].',
    kaynak: 'Tanzil Project, Quran Metadata', adres: ADRES, lisans: 'Creative Commons Attribution 3.0', bildirim: baslik,
    alinmaTarihi: new Date().toISOString().slice(0, 10), sureler, sayfalar, cuzler, secdeler,
  }) + '\n',
  'utf8'
);
console.log(`✓ ${sayfalar.length} sayfa, ${cuzler.length} cüz, ${sureler.length} sure, ${secdeler.length} secde ayeti`);
console.log(baslik.join(' | '));
