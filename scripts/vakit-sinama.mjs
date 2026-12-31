// Tarayıcıdaki vakit hesabını (src/scripts/vakit-hesabi.ts) konu dosyasındaki Diyanet saatleriyle karşılaştırır.
// Kullanım (depo kökünden): node scripts/vakit-sinama.mjs
import { readFileSync } from 'node:fs';
import { parse } from 'yaml';
import { vakitleriHesapla, vakitTarihi, VAKIT_SIRASI } from '../src/scripts/vakit-hesabi.ts';
const md = readFileSync('src/content/konular/namaz-vakitleri.md', 'utf8');
const on = parse(md.split(/^---$/m)[1]);
const v = on.gorsel.veri;
console.log(JSON.stringify(v.hesap, null, 1).slice(0, 900));
const iller = JSON.parse(readFileSync('src/data/sehirler.json', 'utf8')).iller;
const olcu = { ...v.hesap, ufukAcisi: v.hesap.ufukAcisi ?? 0.833 };
let enBuyuk = 0, toplam = 0, n = 0;
for (const k of v.karsilastirma) {
  const il = iller.find((i) => i.ad === k.sehir);
  if (!il) { console.log('il yok', k.sehir); continue; }
  const [y, a, g] = k.tarih.split('-').map(Number);
  const h = vakitleriHesapla(y, a, g, il.enlem, il.boylam, olcu);
  const satir = VAKIT_SIRASI.map((kim) => {
    const t = vakitTarihi(y, a, g, h[kim]);
    const bizim = new Intl.DateTimeFormat('tr-TR', { timeZone: 'Europe/Istanbul', hour: '2-digit', minute: '2-digit' }).format(t);
    const [s1, d1] = bizim.split(':').map(Number), [s2, d2] = k.vakitler[kim].split(':').map(Number);
    const fark = s1 * 60 + d1 - (s2 * 60 + d2);
    enBuyuk = Math.max(enBuyuk, Math.abs(fark)); toplam += Math.abs(fark); n++;
    return `${kim} ${bizim}/${k.vakitler[kim]}(${fark >= 0 ? '+' : ''}${fark})`;
  });
  console.log(k.sehir, k.tarih, il.enlem, il.boylam, '|', satir.join(' '));
}
console.log('en büyük fark', enBuyuk, 'dk; ortalama', (toplam / n).toFixed(2));
