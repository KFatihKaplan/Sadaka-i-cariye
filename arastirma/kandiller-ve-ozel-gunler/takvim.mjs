// Diyanet'in dinî günler sayfalarını (indirilen/) satır satır tabloya çevirir: node takvim.mjs [goster]
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const B = dirname(fileURLToPath(import.meta.url));
const duz = (h) => h.replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&#0?39;/g, "'").replace(/\s+/g, ' ').trim();
const yillar = { 2026: 'dinigunler.php?yil=2026', 2027: 'icerik.php?icerik=154', 2028: 'icerik.php?icerik=185', 2029: 'icerik.php?icerik=186', 2030: 'icerik.php?icerik=187' };
const cikti = {};
for (const [y, yol] of Object.entries(yillar)) {
  let h = readFileSync(join(B, 'indirilen', `dg${y}.html`), 'utf8');
  h = h.slice(h.search(/LER L[İI]STES[İI]\s*</));
  const satirlar = [...h.matchAll(/<tr[\s\S]*?<\/tr>/g)].map((m) => [...m[0].matchAll(/<td[\s\S]*?<\/td>/g)].map((c) => duz(c[0]))).filter((s) => s.length >= 6 && /^\d/.test(s[0]));
  cikti[y] = { url: 'https://vakithesaplama.diyanet.gov.tr/' + yol, satirlar };
}
writeFileSync(join(B, 'takvim-ham.json'), JSON.stringify(cikti, null, 1));
for (const [y, c] of Object.entries(cikti)) { console.log('==', y, c.url); for (const s of c.satirlar) console.log(s.join(' | ')); }
