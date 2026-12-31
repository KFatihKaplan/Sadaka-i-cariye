// Ekran görüntüsü işlerini yazar: node arastirma/faiz/ekranlar.mjs && node scripts/ekran-goruntusu.mjs arastirma/faiz/isler.json
import { writeFileSync } from 'node:fs';
const url = 'http://localhost:4321/sorular/faiz/';
const on = (t, m) => `localStorage.setItem('gorunum-tasarim','${t}');localStorage.setItem('gorunum-tema','${m}')`;
const bekle = 'await new Promise(r=>setTimeout(r,500));';
const git = (n, ek = '') => `(async()=>{const d=document.querySelectorAll('[data-senaryo]');d[${n}].click();${ek}document.querySelector('[data-borc]').scrollIntoView();${bekle}})()`;
const tasma = "document.title;const p=document.createElement('p');p.style.cssText='position:fixed;top:0;left:0;z-index:99;background:#fff;color:#000;font-size:14px';p.textContent='kaydırma '+document.documentElement.scrollWidth+' / '+innerWidth;document.body.append(p);";
const isler = [];
const ekle = (ad, t, m, genislik, yukseklik, son) => isler.push({ url, cikti: `arastirma/faiz/goruntuler/${ad}.png`, genislik, yukseklik, olcek: genislik < 500 ? 2 : 1, mobil: genislik < 500, onBetik: on(t, m), sonBetik: son });
for (const t of ['a', 'b']) for (const m of ['acik', 'koyu']) {
  ekle(`gorsel-${t}-${m}-1280`, t, m, 1280, 1000, git(0));
  ekle(`gorsel-${t}-${m}-390`, t, m, 390, 1500, git(t === 'a' ? 1 : 0));
}
ekle('faizsiz-1280', 'a', 'acik', 1280, 1000, git(2));
ekle('cahiliye-360', 'b', 'acik', 360, 1500, git(3, tasma));
ekle('uc-deger-360', 'a', 'acik', 360, 1900, git(0, `for(const [a,v] of [['anapara',100000],['oran',100],['sure',20]]){const g=document.querySelector('[data-alan="'+a+'"]');g.value=v;g.dispatchEvent(new Event('input'))};document.querySelector('[data-borc] details').open=true;const c=document.querySelector('[data-cizim]').getBoundingClientRect();document.querySelector('[data-cizim]').dispatchEvent(new PointerEvent('pointermove',{clientX:c.left+c.width*.4}));${tasma}`));
isler.push({ url, cikti: 'arastirma/faiz/goruntuler/tam-1280.png', genislik: 1280, yukseklik: 900, tamSayfa: true, onBetik: on('a', 'acik') });
isler.push({ url, cikti: 'arastirma/faiz/goruntuler/tam-390.png', genislik: 390, yukseklik: 844, mobil: true, tamSayfa: true, onBetik: on('b', 'acik') });
writeFileSync(new URL('./isler.json', import.meta.url), JSON.stringify(isler, null, 1));
