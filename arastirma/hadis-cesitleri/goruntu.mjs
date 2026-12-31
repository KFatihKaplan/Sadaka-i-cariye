import { mkdirSync, writeFileSync } from 'node:fs';
const g = 'arastirma/hadis-cesitleri/goruntuler/', url = 'http://localhost:4321/hadis-usulu/hadis-cesitleri/', isler = [];
mkdirSync(g, { recursive: true });
const sec = (t, k) => `localStorage.setItem('gorunum-tasarim','${t}');localStorage.setItem('gorunum-tema','${k}')`;
const bekle = (n) => `new Promise(r=>setTimeout(r,${n}))`;
const K = `document.querySelector('[data-hadis-agaci]')`;
const ac = (...i) => i.map((x) => `{const t=document.getElementById('tur-${x}');t.closest('[data-dal]').open=true;t.open=true}`).join('');
const agac = (i) => `document.querySelector('[data-agac-sec="${i}"]').click();`;
for (const t of ['a', 'b']) for (const k of ['acik', 'koyu']) for (const en of [390, 1280]) {
  const h = (t === 'b') !== (k === 'koyu');
  isler.push({ url, cikti: `${g}${t}-${k}-${en}-gorsel.png`, genislik: en, yukseklik: en < 500 ? 1750 : 1150, olcek: 1, mobil: en < 500, onBetik: sec(t, k), sonBetik: `${agac(h ? 'hanefi' : 'hadisci')}${h ? ac('h-meshur', 'h-belva') : ac('e-hasen', 'e-mursel')}${K}.scrollIntoView();${bekle(600)}` });
}
isler.push({ url, cikti: `${g}a-acik-390-ilk.png`, genislik: 390, yukseklik: 1700, olcek: 1, mobil: true, onBetik: sec('a', 'acik'), sonBetik: bekle(300) });
for (let i = 0; i < 5; i++) isler.push({ url, cikti: `${g}sayfa-1280-${i}.png`, genislik: 1280, yukseklik: 2600, olcek: 1, onBetik: sec(i % 2 ? 'b' : 'a', i % 2 ? 'koyu' : 'acik'), sonBetik: `window.scrollTo(0,${900 + i * 2500});${bekle(300)}` });
isler.push({ url, cikti: `${g}sayfa-390.png`, genislik: 390, yukseklik: 2800, olcek: 1, mobil: true, onBetik: sec('b', 'acik'), sonBetik: `window.scrollTo(0,5000);${bekle(300)}` });
// Ölçüm: 360 px taşma, klavye odağı, ağaç değiştirme, küçük dokunma hedefi
isler.push({ url, cikti: `${g}olcum-360.png`, genislik: 360, yukseklik: 700, olcek: 1, mobil: true, sonBetik: `(async()=>{const k=${K};k.querySelectorAll('details').forEach(d=>d.open=true);const f=document.documentElement;const t1=f.scrollWidth-innerWidth;
const kucuk=[...k.querySelectorAll('button,summary,.obur')].filter(e=>e.offsetParent&&e.getBoundingClientRect().height<43.5).length;
k.querySelector('#tur-e-mursel [data-obur]').click();await ${bekle(300)};const o=document.activeElement.closest('details')?.id;const h=[...k.querySelectorAll('[data-agac]')].map(a=>a.dataset.agac+':'+!a.hidden).join(' ');k.querySelectorAll('details').forEach(d=>d.open=true);const t2=f.scrollWidth-innerWidth;const d=k.querySelector('[data-durum]').textContent;
const ids=[...k.querySelectorAll('[id]')].map(x=>x.id);const kirik=[...k.querySelectorAll('[data-obur]')].filter(x=>!ids.includes(x.hash.slice(1))).length;
document.querySelector('h1').textContent='taşma '+t1+'/'+t2+' küçük '+kucuk+' odak '+o+' '+h+' kırık '+kirik+' tür '+k.querySelectorAll('[data-tur]').length+' | '+d;window.scrollTo(0,0);await ${bekle(500)}})()` });
writeFileSync('arastirma/hadis-cesitleri/isler.json', JSON.stringify(isler, null, 1));
