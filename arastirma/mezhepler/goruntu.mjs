import { writeFileSync } from 'node:fs';
const g = 'arastirma/mezhepler/goruntuler/', url = 'http://localhost:4321/sorular/mezhepler/', isler = [];
const sec = (t, k) => `localStorage.setItem('gorunum-tasarim','${t}');localStorage.setItem('gorunum-tema','${k}')`;
const bas = (s) => `document.querySelector('${s}').click();`;
const ac = { a: bas('[data-hepsi]'), b: bas('[data-mesele-sec="dokunma"]') + bas('[data-izle="hanbeli"]') };
for (const t of ['a', 'b']) for (const k of ['acik', 'koyu']) for (const [ad, en, boy, olcek] of [['390', 390, 1750, 1], ['1280', 1280, 1100, 1]])
  isler.push({ url, cikti: `${g}${t}-${k}-${ad}-gorsel.png`, genislik: en, yukseklik: boy, olcek, mobil: en < 500, onBetik: sec(t, k), sonBetik: `document.querySelector('[data-agac]').scrollIntoView();${ac[t]}new Promise(r=>setTimeout(r,900))` });
isler.push({ url, cikti: `${g}a-acik-390-ilk.png`, genislik: 390, yukseklik: 1700, olcek: 1, mobil: true, onBetik: sec('a', 'acik'), sonBetik: 'new Promise(r=>setTimeout(r,300))' });
isler.push({ url, cikti: `${g}b-acik-1280-kuru.png`, genislik: 1280, yukseklik: 1000, olcek: 1, onBetik: sec('b', 'acik'), sonBetik: `document.querySelector('[data-agac]').scrollIntoView();${bas('[data-mesele-sec="kuru"]')}${bas('[data-ilerle]')}${bas('[data-ilerle]')}new Promise(r=>setTimeout(r,900))` });
for (let i = 0; i < 6; i++) isler.push({ url, cikti: `${g}sayfa-1280-${i}.png`, genislik: 1280, yukseklik: 2600, olcek: 1, onBetik: sec(i % 2 ? 'b' : 'a', i % 2 ? 'koyu' : 'acik'), sonBetik: `window.scrollTo(0,${900 + i * 2500});new Promise(r=>setTimeout(r,300))` });
for (let i = 0; i < 3; i++) isler.push({ url, cikti: `${g}sayfa-390-${i}.png`, genislik: 390, yukseklik: 2800, olcek: 1, mobil: true, onBetik: sec('a', 'koyu'), sonBetik: `window.scrollTo(0,${1700 + i * 6000});new Promise(r=>setTimeout(r,300))` });
isler.push({ url, cikti: `${g}olcum-360.png`, genislik: 360, yukseklik: 500, olcek: 1, mobil: true, sonBetik: `${bas('[data-hepsi]')}document.querySelector('h1').textContent='taşma: '+(document.documentElement.scrollWidth-innerWidth)+' boy '+document.documentElement.scrollHeight;window.scrollTo(0,0)` });
writeFileSync('arastirma/mezhepler/isler.json', JSON.stringify(isler, null, 1));
