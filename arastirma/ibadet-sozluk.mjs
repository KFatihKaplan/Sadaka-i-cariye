// İbadet konularının raporlarındaki terimleri sözlüğe ekler ve "açıklayıcı kutu" alanlarını (ornek, nerede) doldurur.
//
//   node arastirma/ibadet-sozluk.mjs          → ne yapacağını listeler, yazmaz
//   node arastirma/ibadet-sozluk.mjs --yaz    → yazar
//
// Kurallar:
// - Sözlükte OLMAYAN terim için yeni dosya açar (durum: incelemede).
// - Sözlükte OLAN dosyanın tanımına ve atıflarına dokunmaz; yalnız `ornek` / `nerede` alanı yoksa sona ekler.
// - Örnekler iki yerden gelir: arastirma/RAPORLAR-IBADET.json (konu ajanları) ve
//   arastirma/sozluk-ornekleri.json (eski terimler için ayrıca yazılan örnekler).
// `sozluk-uret.mjs --yaz` bütün eski dosyaları baştan yazar; ondan sonra bu betik yeniden çalıştırılmalıdır.

import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { notuAyir } from '../scripts/lib/icerik-yaz.mjs';

const kok = join(dirname(fileURLToPath(import.meta.url)), '..');
const sozlukKlasoru = join(kok, 'src/content/sozluk');
const yaz = process.argv.includes('--yaz');
const oku = (yol) => JSON.parse(readFileSync(join(kok, yol), 'utf8'));
const y = (metin) => JSON.stringify(String(metin).trim()); // YAML çift tırnaklı dize, JSON diziyle aynıdır

const raporlar = oku('arastirma/RAPORLAR-IBADET.json');
const ekOrnekler = existsSync(join(kok, 'arastirma/sozluk-ornekleri.json')) ? oku('arastirma/sozluk-ornekleri.json') : {};
const kaynaklar = new Set(readdirSync(join(kok, 'src/content/kaynaklar')).map((d) => d.replace(/\.yaml$/, '')));

// Aynı terim birkaç raporda varsa ilk gelen esas alınır (rapor sırası = konu sırası).
const terimler = new Map();
for (const rapor of raporlar) {
  for (const t of rapor.terimler ?? []) {
    if (!terimler.has(t.kimlik)) terimler.set(t.kimlik, { ...t, konu: rapor.konu });
  }
}

const sonuc = { yeni: [], eklenen: [], atlanan: [] };
// Ajanın bize yazdığı not ("sözlükte kaydı zaten var") okura gösterilmez.
const ajanNotsuz = (metin) => String(metin).replace(/\s*\(sözlükte kaydı zaten var\)/g, '');
const ekAlanlar = (ornek, nerede) => [ornek ? `ornek: ${y(ornek)}` : null, nerede ? `nerede: ${y(ajanNotsuz(nerede))}` : null].filter(Boolean);

for (const [kimlik, t] of terimler) {
  const dosya = join(sozlukKlasoru, `${kimlik}.yaml`);
  if (existsSync(dosya)) continue; // aşağıdaki ortak döngü yalnız eksik alanları ekler
  if (!/^[a-z0-9-]+$/.test(kimlik) || !t.terim || !t.kisaAciklama) { sonuc.atlanan.push(`${kimlik}: kimlik ya da tanım eksik`); continue; }
  if (!kaynaklar.has(t.kaynakKimlik)) { sonuc.atlanan.push(`${kimlik}: "${t.kaynakKimlik}" adlı kaynak kaydı yok`); continue; }
  const { tanim, not: editorNotu } = notuAyir(t.kisaAciklama);
  const satirlar = [
    `# ${t.konu} konusunun raporundan arastirma/ibadet-sozluk.mjs ile üretildi.`,
    `terim: ${y(t.terim)}`,
    `kisaAciklama: ${y(tanim)}`,
    editorNotu ? `editorNotu: ${y(editorNotu)}` : null,
    t.arapca ? `arapca: ${y(t.arapca)}` : null,
    ...ekAlanlar(t.ornek, t.nerede),
    `durum: "incelemede"`,
    `atiflar:`,
    `  - kaynak: ${y(t.kaynakKimlik)}`,
    `    yer: ${y(t.kaynakYer || '[KAYNAK GEREKLİ]')}`,
    t.kaynakUrl ? `    url: ${y(t.kaynakUrl)}` : null,
  ].filter(Boolean);
  if (yaz) writeFileSync(dosya, satirlar.join('\n') + '\n');
  sonuc.yeni.push(kimlik);
}

// Var olan dosyalar: yalnız eksik `ornek` / `nerede` sona eklenir.
for (const ad of readdirSync(sozlukKlasoru)) {
  const kimlik = ad.replace(/\.yaml$/, '');
  if (sonuc.yeni.includes(kimlik)) continue;
  const dosya = join(sozlukKlasoru, ad);
  const metin = readFileSync(dosya, 'utf8');
  const kaynak = terimler.get(kimlik) ?? ekOrnekler[kimlik];
  if (!kaynak) continue;
  const ek = ekAlanlar(/^ornek:/m.test(metin) ? null : kaynak.ornek, /^nerede:/m.test(metin) ? null : kaynak.nerede);
  if (ek.length === 0) continue;
  if (yaz) writeFileSync(dosya, metin.replace(/\n*$/, '\n') + ek.join('\n') + '\n');
  sonuc.eklenen.push(kimlik);
}

console.log(`${yaz ? 'Yazıldı' : 'Yazılacak (deneme; yazmak için --yaz)'}:`);
console.log(`  yeni terim: ${sonuc.yeni.length}`);
console.log(`  örnek/yer eklenen eski terim: ${sonuc.eklenen.length}`);
if (sonuc.atlanan.length) console.log('  ATLANAN:\n   - ' + sonuc.atlanan.join('\n   - '));
