// Kur'an metnini Tanzil Project'ten indirir ve HİÇ DEĞİŞTİRMEDEN kaydeder.
// Lisans: birebir kopya serbest, değiştirmek yasak, kaynak gösterme ve bağlantı şart.
// Dosyanın başındaki/sonundaki telif bildirimi korunur.
//
// Kullanım: node scripts/kuran-metni-al.mjs

import { createHash } from 'node:crypto';
import { mkdirSync, writeFileSync } from 'node:fs';

const ADRES = 'https://tanzil.net/pub/download/index.php?quranType=uthmani&outType=txt-2&agree=true';
const KLASOR = 'src/data/kuran';

const yanit = await fetch(ADRES);
if (!yanit.ok) throw new Error(`Tanzil indirilemedi: ${yanit.status}`);
const baytlar = Buffer.from(await yanit.arrayBuffer());
const metin = baytlar.toString('utf8');

const ayetSayisi = metin.split(/\r?\n/).filter((satir) => /^\d+\|\d+\|/.test(satir)).length;
if (ayetSayisi !== 6236) throw new Error(`Beklenen 6236 ayet, bulunan ${ayetSayisi}. Dosya kaydedilmedi.`);
if (!metin.includes('Tanzil Quran Text')) throw new Error('Telif bildirimi bulunamadı. Dosya kaydedilmedi.');

const surum = /Tanzil Quran Text \(([^)]+)\)/.exec(metin)?.[1] ?? 'bilinmiyor';
const sha256 = createHash('sha256').update(baytlar).digest('hex');

mkdirSync(KLASOR, { recursive: true });
writeFileSync(`${KLASOR}/quran-uthmani.txt`, baytlar);
writeFileSync(
  `${KLASOR}/KAYNAK.json`,
  JSON.stringify(
    {
      dosya: 'quran-uthmani.txt',
      kaynak: 'Tanzil Project',
      adres: 'https://tanzil.net',
      indirmeAdresi: ADRES,
      surum,
      lisans: 'Creative Commons Attribution 3.0 (birebir kopya; değiştirmek yasak)',
      lisansAdresi: 'https://tanzil.net/docs/Text_License',
      indirmeTarihi: new Date().toISOString().slice(0, 10),
      ayetSayisi,
      sha256,
    },
    null,
    2
  ) + '\n'
);
console.log(`✓ ${ayetSayisi} ayet · ${surum} · sha256 ${sha256}`);
