import { writeFileSync } from 'node:fs';
const url = 'http://localhost:4321/sorular/miras/'; const isler = [];
const ornek = { 'a-acik': 'ogul-kiz', 'a-koyu': 'baba-bir', 'b-acik': 'sad-kizlari', 'b-koyu': 'koca-anne-baba' };
for (const [ad, d] of Object.entries(ornek)) for (const g of [390, 1280]) {
  const [t, m] = ad.split('-');
  isler.push({ url, cikti: `arastirma/miras/goruntuler/${ad}-${g}.png`, genislik: g, yukseklik: g === 390 ? 1500 : 1000, olcek: 1, mobil: g === 390,
    onBetik: `localStorage.setItem('gorunum-tasarim','${t}');localStorage.setItem('gorunum-tema','${m}')`,
    sonBetik: `document.querySelector('[data-durum="${d}"]').click();document.querySelector('[data-miras]').scrollIntoView();document.title='tasma:'+(document.documentElement.scrollWidth-innerWidth);new Promise(r=>setTimeout(r,700))` });
}
writeFileSync(new URL('./isler.json', import.meta.url), JSON.stringify(isler, null, 1));
const uzun = []; for (let i = 0; i < 8; i++) uzun.push({ url, cikti: `arastirma/miras/goruntuler/sayfa-${i}.png`, genislik: 1280, yukseklik: 1900, olcek: 1, onBetik: "localStorage.setItem('gorunum-tasarim','a');localStorage.setItem('gorunum-tema','acik')", sonBetik: `document.querySelectorAll('details').forEach(d=>{if(!d.closest('.atif'))d.open=true});window.scrollTo(0,${i * 1850});new Promise(r=>setTimeout(r,500))` });
writeFileSync(new URL('./isler-uzun.json', import.meta.url), JSON.stringify(uzun, null, 1));
