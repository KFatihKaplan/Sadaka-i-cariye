// ŞEHİR VERİSİ: 81 il merkezinin adı ve koordinatı (namaz vakti hesabı için).
// Kaynak: GeoNames (https://www.geonames.org/), Creative Commons Attribution 4.0.
// İndirilen dosya arastirma/sehirler/indirilen/ içinde saklanır (depoya girmez); çıktı src/data/sehirler.json.
//   node scripts/sehir-verisi-al.mjs
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const kok = join(dirname(fileURLToPath(import.meta.url)), '..');
const klasor = join(kok, 'arastirma/sehirler/indirilen');
const ADRES = 'https://download.geonames.org/export/dump/TR.zip';
mkdirSync(klasor, { recursive: true });
if (!existsSync(join(klasor, 'TR.txt'))) {
  execFileSync('curl', ['-sL', '-A', 'Mozilla/5.0 (egitim-sitesi-betigi)', '-o', join(klasor, 'TR.zip'), ADRES]);
  execFileSync('unzip', ['-o', '-q', join(klasor, 'TR.zip'), '-d', klasor]);
}
// Sütunlar (readme.txt): 1 ad, 4 enlem, 5 boylam, 7 özellik kodu, 10 il kodu (admin1), 14 nüfus
const satirlar = readFileSync(join(klasor, 'TR.txt'), 'utf8').split('\n').map((s) => s.split('\t'));
// GeoNames il merkezinin adını verir; il adı farklı olanlar ve Türkçe yazımı eksik olanlar burada eşlenir (arayüz etiketi).
const IL_ADI = { Istanbul: 'İstanbul', Adapazarı: 'Sakarya (Adapazarı)', Antakya: 'Hatay (Antakya)', İzmit: 'Kocaeli (İzmit)' };
const iller = satirlar
  .filter((s) => s[7] === 'PPLA' || s[7] === 'PPLC') // il merkezleri ve başkent
  .map((s) => ({ ad: IL_ADI[s[1]] ?? s[1], enlem: Number(Number(s[4]).toFixed(3)), boylam: Number(Number(s[5]).toFixed(3)) }))
  .sort((a, b) => a.ad.localeCompare(b.ad, 'tr'));
if (iller.length !== 81) throw new Error(`81 il bekleniyordu, ${iller.length} bulundu`);
writeFileSync(
  join(kok, 'src/data/sehirler.json'),
  JSON.stringify(
    {
      _aciklama: 'Betik üretir (scripts/sehir-verisi-al.mjs); elle düzenlenmez. 81 il merkezinin koordinatı.',
      kaynak: 'GeoNames',
      adres: ADRES,
      lisans: 'Creative Commons Attribution 4.0 (https://creativecommons.org/licenses/by/4.0/)',
      alinmaTarihi: new Date().toISOString().slice(0, 10),
      iller,
    },
    null,
    1
  ) + '\n'
);
console.log(`✓ src/data/sehirler.json (${iller.length} il)`);
