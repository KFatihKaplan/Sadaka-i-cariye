import { writeFileSync } from 'node:fs';
const u = 'http://localhost:4321/sorular/oruc/', g = 'arastirma/oruc/goruntuler/', isler = [];
const sec = (t, k) => `localStorage.setItem('gorunum-tasarim','${t}');localStorage.setItem('gorunum-tema','${k}')`;
let n = 0;
for (const t of ['a', 'b']) for (const k of ['acik', 'koyu']) for (const [en, boy] of [[390, 1250], [1280, 950]]) {
  const s = [1, 2, 3, 0][n++ % 4];
  isler.push({ url: u, cikti: `${g}${t}-${k}-${en}.png`, genislik: en, yukseklik: boy, olcek: 1, mobil: en < 500, onBetik: sec(t, k), sonBetik: `document.querySelector('[data-oruc]').scrollIntoView();document.querySelectorAll('[data-sec]')[${s}].click();new Promise(r=>setTimeout(r,500))` });
}
isler.push({ url: u, cikti: g + 'sayfa-1280-ust.png', genislik: 1280, yukseklik: 2600, olcek: 1, onBetik: sec('a', 'acik') });
isler.push({ url: u, cikti: g + 'sayfa-390-delil.png', genislik: 390, yukseklik: 3000, olcek: 1, mobil: true, onBetik: sec('b', 'acik'), sonBetik: `document.querySelector('#delil').scrollIntoView();new Promise(r=>setTimeout(r,300))` });
isler.push({ url: u, cikti: g + 'sayfa-1280-derin.png', genislik: 1280, yukseklik: 3000, olcek: 1, onBetik: sec('b', 'koyu'), sonBetik: `document.querySelector('#derin').scrollIntoView();new Promise(r=>setTimeout(r,300))` });
isler.push({ url: u, cikti: g + 'olcum-360.png', genislik: 360, yukseklik: 500, olcek: 1, mobil: true, sonBetik: `(()=>{const i=document.querySelector('[data-ileri]');for(let x=0;x<5;x++)i.click();document.querySelector('h1').textContent='taşma '+(document.documentElement.scrollWidth-innerWidth)+' ileri kapalı '+i.disabled+' odak '+document.activeElement.textContent+' secili '+document.querySelectorAll('.asamalar>li.secili').length+' en küçük '+Math.min(...[...document.querySelectorAll('[data-oruc] button')].map(b=>b.offsetHeight));scrollTo(0,0)})()` });
writeFileSync('arastirma/oruc/isler.json', JSON.stringify(isler, null, 1));
