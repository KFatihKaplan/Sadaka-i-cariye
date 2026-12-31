// Hadis numarasının sayfasını bulur: node yer.mjs <kitap> <numara> <lo> <hi>
import { sayfa } from './shamela.mjs';
const [k, n, lo0, hi0] = process.argv.slice(2); let lo = +lo0, hi = +hi0; const ar = (s) => +[...s].map((c) => '٠١٢٣٤٥٦٧٨٩'.indexOf(c)).join('');
const ilk = async (s) => { for (let i = s; i < s + 8; i++) { const p = await sayfa(k, i); const m = p?.metin.match(/(?:^|\s|\()([٠-٩]{1,4})(?:م)?\)?\s*-\s/); if (m) return ar(m[1]); } return Infinity; };
while (lo < hi) { const o = (lo + hi) >> 1; const v = await ilk(o); if (v < +n) lo = o + 1; else hi = o; }
for (let i = lo - 2; i <= lo + 1; i++) { const p = await sayfa(k, i); console.log('###', i, p.cilt, p.no, p.baslik, '\n', p.metin.replace(/[\u064B-\u065F]/g, '').slice(0, 1500)); }
