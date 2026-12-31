// Ekran görüntüsü iş listesini yazar; çekmek için: node scripts/ekran-goruntusu.mjs arastirma/kuranin-korunmasi/isler.json
import { writeFileSync } from 'node:fs';
const u = 'http://localhost:4321/sorular/kuranin-korunmasi/', g = 'arastirma/kuranin-korunmasi/goruntuler/', isler = [];
const sec = (t, k) => `localStorage.setItem('gorunum-tasarim','${t}');localStorage.setItem('gorunum-tema','${k}')`;
let n = 0;
for (const t of ['a', 'b']) for (const k of ['acik', 'koyu']) for (const [en, boy] of [[390, 1500], [1280, 1150]]) {
  const s = (n++ + (t === 'b' ? 1 : 0)) % 2;
  isler.push({ url: u, cikti: `${g}${t}-${k}-${en}.png`, genislik: en, yukseklik: boy, olcek: 1, mobil: en < 500, onBetik: sec(t, k), sonBetik: `document.querySelectorAll('[data-sec]')[${s}].click();[...document.querySelectorAll('[data-paralel] section:not([hidden]) details')][2].open=true;document.querySelector('[data-paralel]').scrollIntoView();new Promise(r=>setTimeout(r,400))` });
}
for (const [ad, sel, t, k, en] of [['ust', 'h1', 'a', 'acik', 1280], ['delil', '#delil', 'b', 'acik', 390], ['derin', '#derin', 'b', 'koyu', 1280]])
  isler.push({ url: u, cikti: `${g}sayfa-${en}-${ad}.png`, genislik: en, yukseklik: 3000, olcek: 1, mobil: en < 500, onBetik: sec(t, k), sonBetik: `document.querySelector('${sel}').scrollIntoView();new Promise(r=>setTimeout(r,400))` });
isler.push({ url: u, cikti: g + 'sayfa-1280-itiraz.png', genislik: 1280, yukseklik: 3400, olcek: 1, onBetik: sec('a', 'koyu'), sonBetik: `document.querySelector('#delil').scrollIntoView();scrollBy(0,2600);new Promise(r=>setTimeout(r,400))` });
isler.push({ url: u, cikti: g + 'olcum-360.png', genislik: 360, yukseklik: 400, olcek: 1, mobil: true, sonBetik: `(()=>{const b=document.querySelectorAll('[data-sec]');b[1].click();const a=document.documentElement.scrollWidth-innerWidth;b[0].click();const m=Math.min(...[...document.querySelectorAll('[data-paralel] button,[data-paralel] section:not([hidden]) summary')].map(x=>x.offsetHeight));document.querySelector('h1').textContent='taşma '+a+'/'+(document.documentElement.scrollWidth-innerWidth)+' en küçük hedef '+m+' basılı '+b[0].getAttribute('aria-pressed')+' h4 '+document.querySelectorAll('[data-paralel] h4').length;scrollTo(0,0)})()` });
writeFileSync('arastirma/kuranin-korunmasi/isler.json', JSON.stringify(isler, null, 1));
