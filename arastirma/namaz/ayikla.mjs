// sunnah.com sayfasından hadis metnini ve künyesini ayıklar: node ayikla.mjs [parça…]
import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const K = join(dirname(fileURLToPath(import.meta.url)), 'indirilen');
const duz = (s) => s?.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&quot;/g,'"').replace(/&#39;|&#x27;/g,"'").replace(/\s+/g, ' ').trim();
export function hadis(ad) {
  const h = readFileSync(join(K, `sunnah-${ad}.html`), 'utf8');
  const al = (r) => duz(h.match(r)?.[1]);
  return {
    bab: al(/class="?arabicchapter[^>]*>([\s\S]*?)<\/div>/), kitap: al(/class="?book_page_arabic_name[^>]*>([\s\S]*?)<\/div>/),
    sanad: al(/class="?arabic_sanad[^>]*>([\s\S]*?)<\/span>/), metin: al(/class="?arabic_text_details[^>]*>([\s\S]*?)<\/span>/),
    tam: al(/class="?arabic_hadith_full[^>]*>([\s\S]*?)<\/div>/),
    en: al(/class="?english_hadith_full[^>]*>([\s\S]*?)<div class=clear/) ?? al(/class="?text_details[^>]*>([\s\S]*?)<\/div>/),
    hukum: al(/class="?gradetable[^>]*>([\s\S]*?)<\/table>/), ref: al(/class="?hadith_reference[^>]*>([\s\S]*?)<\/table>/),
  };
}
if (process.argv[2]) for (const f of readdirSync(K).filter((f) => f.startsWith('sunnah-') && process.argv.slice(2).some((p) => f.includes(p) || p === 'hepsi'))) {
  const ad = f.slice(7, -5); const x = hadis(ad); console.log('##', ad, '\n', x.bab, '|', x.hukum, '|', x.ref, '\n', (x.tam ?? x.metin)?.slice(0, 900));
}
