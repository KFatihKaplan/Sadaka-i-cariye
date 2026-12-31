import { writeFileSync } from 'node:fs';
const isler = []; const g = 'arastirma/namaz/goruntuler/';
const sec = (t, k) => `localStorage.setItem('gorunum-tasarim','${t}');localStorage.setItem('gorunum-tema','${k}')`;
for (const t of ['a', 'b']) for (const k of ['acik', 'koyu']) for (const [ad, en, boy, olcek] of [['390', 390, 1500, 1.5], ['1280', 1280, 1000, 1]])
  isler.push({ url: 'http://localhost:4321/sorular/namaz/', cikti: `${g}${t}-${k}-${ad}-gorsel.png`, genislik: en, yukseklik: boy, olcek, mobil: en < 500, onBetik: sec(t, k),
    sonBetik: `document.querySelector('[data-gun]').scrollIntoView();document.querySelectorAll('[data-vakit] button')[${k === 'koyu' ? 4 : 2}].click();document.querySelectorAll('[data-ayet]')[${k === 'koyu' ? 2 : 0}].click();document.querySelectorAll('[data-ayet]')[1].click();new Promise(r=>setTimeout(r,900))` });
for (const [y, i] of [[0, 0], [3000, 1], [6500, 2], [10000, 3], [13500, 4], [17000, 5], [20500, 6]]) isler.push({ url: 'http://localhost:4321/sorular/namaz/', cikti: `${g}sayfa-390-${i}.png`, genislik: 390, yukseklik: 3500, olcek: 1, mobil: true, onBetik: sec('a', 'acik'), sonBetik: `window.scrollTo(0,${y});new Promise(r=>setTimeout(r,300))` });
isler.push({ url: 'http://localhost:4321/sorular/namaz/', cikti: `${g}b-koyu-1280-derin.png`, genislik: 1280, yukseklik: 3000, olcek: 1, onBetik: sec('b', 'koyu'), sonBetik: `document.querySelector('#hikmet').scrollIntoView();new Promise(r=>setTimeout(r,300))` });
isler.push({ url: 'http://localhost:4321/sorular/namaz/', cikti: `${g}olcum-360.png`, genislik: 360, yukseklik: 700, olcek: 1, mobil: true, sonBetik: `document.title;document.querySelector('h1').textContent='taşma: '+(document.documentElement.scrollWidth-innerWidth)+' boy '+document.documentElement.scrollHeight` });
writeFileSync('arastirma/namaz/isler.json', JSON.stringify(isler, null, 1));
