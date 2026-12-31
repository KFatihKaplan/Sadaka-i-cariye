import { writeFileSync } from 'node:fs';
const url = 'http://localhost:4321/kelam/peygamberligin-delilleri/', C = 'arastirma/peygamberligin-delilleri/goruntuler/';
const on = (t, m) => `localStorage.setItem('gorunum-tasarim','${t}');localStorage.setItem('gorunum-tema','${m}')`;
const git = "document.documentElement.style.scrollBehavior='auto';document.querySelector('[data-delil-kartlari]').scrollIntoView();window.scrollBy(0,-70)";
const ac = "document.querySelector('[data-sec=\"6\"]').click();const i=document.querySelectorAll('[data-ilerle]')[6];i.click();i.click();";
const is = [];
for (const t of ['a', 'b']) for (const m of ['acik', 'koyu']) for (const [ad, g, y, mob] of [['tel', 390, 1500, true], ['masa', 1280, 1150, false]])
  is.push({ url, onBetik: on(t, m), genislik: g, yukseklik: y, olcek: 1, mobil: mob, cikti: `${C}${t}-${m}-${ad}.png`, sonBetik: ac + git });
is.push({ url, onBetik: on('a', 'acik'), genislik: 390, yukseklik: 1100, olcek: 1, mobil: true, cikti: C + 'ilk-hal.png', sonBetik: git });
for (let n = 0; n < 12; n++) is.push({ url, onBetik: on(n % 2 ? 'b' : 'a', 'acik'), genislik: 1000, yukseklik: 2400, olcek: 1, mobil: false, cikti: `${C}bolum-${n}.png`, sonBetik: `document.documentElement.style.scrollBehavior='auto';window.scrollTo(0,${n * 2300})` });
is.push({ url, onBetik: on('a', 'acik'), genislik: 360, yukseklik: 500, olcek: 1, mobil: true, cikti: C + 'tasma-360.png', sonBetik: "document.querySelector('[data-hepsi]').click();document.body.prepend(Object.assign(document.createElement('div'),{textContent:'genişlik '+document.documentElement.scrollWidth+' boy '+document.documentElement.scrollHeight,style:'position:fixed;top:80px;z-index:99;background:#fff;color:#000;font-size:24px'}))" });
writeFileSync(new URL('./isler.json', import.meta.url), JSON.stringify(is, null, 1));
