// İndirilen web sayfasını düz metne çevirir: node metin.mjs <ad> [regex] [çevre]
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const K = join(dirname(fileURLToPath(import.meta.url)), 'indirilen');
export const metin = (ad) => readFileSync(join(K, ad), 'utf8').replace(/<(script|style|noscript|svg)[\s\S]*?<\/\1>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/&nbsp;|&#160;/g, ' ').replace(/&#x([0-9a-f]+);/gi, (_, x) => String.fromCodePoint(parseInt(x, 16))).replace(/&#(\d+);/g, (_, x) => String.fromCodePoint(+x)).replace(/&quot;/g, '"').replace(/&rsquo;/g, '’').replace(/&lsquo;/g, '‘').replace(/&amp;/g, '&').replace(/&sigma;/g, 'σ').replace(/&uuml;/g, 'ü').replace(/&ndash;/g, '–').replace(/\s+/g, ' ').trim();
if (process.argv[1].endsWith('metin.mjs')) {
  const [ad, r, c = 300] = process.argv.slice(2); const m = metin(ad);
  if (!r) console.log(m); else { let son = -1; for (const e of m.matchAll(new RegExp(r, 'gi'))) { if (e.index < son) continue; son = e.index + +c; console.log(`@${e.index}`, m.slice(Math.max(0, e.index - c), son), '\n'); } }
}
