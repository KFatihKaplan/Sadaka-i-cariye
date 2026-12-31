// Üslup düzeltmesi workflow'unun günlüğünden (journal.jsonl) konu raporlarını çıkarır
// ve arastirma/RAPORLAR-USLUP.json dosyasına yazar.
//   node arastirma/uslup-raporlari-al.mjs <journal.jsonl yolu>
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const kok = join(dirname(fileURLToPath(import.meta.url)), '..');
const gunluk = process.argv[2];
if (!gunluk) { console.error('Kullanım: node arastirma/uslup-raporlari-al.mjs <journal.jsonl>'); process.exit(1); }

const raporlar = {};
const arastirma = [];
for (const satir of readFileSync(gunluk, 'utf8').split('\n')) {
  let kayit;
  try { kayit = JSON.parse(satir); } catch { continue; }
  if (kayit?.type !== 'result' || !kayit.result) continue;
  if (kayit.result.konu) raporlar[kayit.result.konu] = kayit.result;
  else arastirma.push(kayit.result);
}
if (arastirma.length) raporlar._arastirma = arastirma;
writeFileSync(join(kok, 'arastirma/RAPORLAR-USLUP.json'), JSON.stringify(raporlar, null, 2) + '\n', 'utf8');
console.log(`✓ RAPORLAR-USLUP.json (${Object.keys(raporlar).filter((k) => !k.startsWith('_')).length} konu, ${arastirma.length} araştırma raporu)`);
