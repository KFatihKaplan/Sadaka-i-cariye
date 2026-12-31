// 114 surenin Türkçe adını kaynaktan alır (elle yazılmaz) ve src/data/kuran/sure-adlari.json'a kaydeder.
// Kaynak: kuranmeali.com sure seçim listesi. Kullanım: node scripts/sure-adlari-al.mjs
import { writeFileSync } from 'node:fs';

const ADRES = 'https://www.kuranmeali.com/AyetKarsilastirma.php?sure=1&ayet=1';
const html = await (await fetch(ADRES, { headers: { 'User-Agent': 'Mozilla/5.0 (sure-adlari betigi)' } })).text();
const liste = html.slice(html.search(/<select[^>]*name="sure"/), html.indexOf('</select>', html.search(/<select[^>]*name="sure"/)));
const adlar = {};
for (const [, no, ad, no2, ayetSayisi] of liste.matchAll(/<option[^>]*value='(\d+)'>\s*([^<(]+)\((\d+)\/(\d+)\)/g)) {
  if (no !== no2) throw new Error(`Sıra uyuşmuyor: ${no} / ${no2}`);
  adlar[no] = { ad: ad.trim().replace(/’/g, "'"), ayetSayisi: Number(ayetSayisi) };
}
if (Object.keys(adlar).length !== 114) throw new Error(`114 sure bekleniyordu, bulunan: ${Object.keys(adlar).length}`);
const toplam = Object.values(adlar).reduce((t, s) => t + s.ayetSayisi, 0);
if (toplam !== 6236) throw new Error(`Ayet sayıları toplamı 6236 olmalı, bulunan: ${toplam}`);
writeFileSync('src/data/kuran/sure-adlari.json', JSON.stringify({ kaynak: ADRES, alinmaTarihi: new Date().toISOString().slice(0, 10), sureler: adlar }, null, 1) + '\n', 'utf8');
console.log(`✓ 114 sure, toplam ${toplam} ayet`);
