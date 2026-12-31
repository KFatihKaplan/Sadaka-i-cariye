import { writeFileSync } from 'node:fs';
const u = 'http://localhost:4321/sorular/musluman-nufusu/', g = 'arastirma/musluman-nufusu/goruntuler/', isler = [];
const sec = (t, k) => `localStorage.setItem('gorunum-tasarim','${t}');localStorage.setItem('gorunum-tema','${k}')`;
let n = 0;
for (const t of ['a', 'b']) for (const k of ['acik', 'koyu']) for (const en of [390, 1280]) for (const s of en === 390 ? [0, 1, 2] : [n++ % 3])
  isler.push({ url: u, cikti: `${g}${t}-${k}-${en}-s${s}.png`, genislik: en, yukseklik: en === 390 ? 1000 : 850, olcek: 1, mobil: en < 500, onBetik: sec(t, k), sonBetik: `document.documentElement.style.scrollBehavior='auto';document.querySelectorAll('[data-sekme]')[${s}].click();document.querySelectorAll('[data-yil]')[${n % 3}].click();document.querySelector('[data-nufus]').scrollIntoView();scrollBy(0,-65);new Promise(r=>setTimeout(r,400))` });
for (let i = 0; i < 6; i++) isler.push({ url: u, cikti: `${g}sayfa-${i}.png`, genislik: 390, yukseklik: 2400, olcek: 1, mobil: true, onBetik: sec(i % 2 ? 'b' : 'a', 'acik'), sonBetik: `document.documentElement.style.scrollBehavior='auto';scrollTo(0,${i * 2300})` });
isler.push({ url: u, cikti: g + 'olcum-360.png', genislik: 360, yukseklik: 500, olcek: 1, mobil: true, sonBetik: `(()=>{const o=[];document.querySelectorAll('[data-sekme]').forEach(b=>{b.click();o.push(document.documentElement.scrollWidth-innerWidth)});document.querySelector('h1').textContent='taşma '+o+' boy '+document.documentElement.scrollHeight+' min düğme '+Math.min(...[...document.querySelectorAll('[data-sekme]')].map(b=>b.offsetHeight));scrollTo(0,0)})()` });
writeFileSync('arastirma/musluman-nufusu/isler.json', JSON.stringify(isler, null, 1));
