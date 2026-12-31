// Ekran görüntüsü iş listesini üretir: node isler.mjs > isler.json
const url = 'http://localhost:4321/kelam/teselsul/', c = 'arastirma/teselsul/goruntuler/', out = [];
const on = (t, m) => `localStorage.setItem('gorunum-tasarim','${t}');localStorage.setItem('gorunum-tema','${m}')`;
const gorsel = (is) => `(async()=>{const q=(s)=>document.querySelector(s);${is};q('[data-domino]').scrollIntoView();scrollBy(0,-10)})()`;
const bekle = (ms) => `await new Promise(r=>setTimeout(r,${ms}))`;
const EKLE = `q('[data-ilk]').click();${bekle(3400)}`;
for (const t of ['a', 'b']) for (const m of ['acik', 'koyu']) for (const g of [390, 1280]) {
  const ortak = { url, genislik: g, yukseklik: g === 390 ? 1500 : 950, mobil: g === 390, onBetik: on(t, m) };
  out.push({ ...ortak, cikti: `${c}${t}-${m}-${g}-var.png`, sonBetik: gorsel(EKLE) });
  if (t === 'a' && m === 'acik' || t === 'b' && m === 'koyu') out.push({ ...ortak, cikti: `${c}${t}-${m}-${g}-yok.png`, sonBetik: gorsel(`q('[data-geri]').click();q('[data-geri]').click();${bekle(400)}`) });
}
out.push({ url, cikti: `${c}ortada.png`, genislik: 390, yukseklik: 800, mobil: true, onBetik: on('b', 'acik'), sonBetik: gorsel(`q('[data-ilk]').click();${bekle(1650)}`) });
for (const [ad, s] of [['ust', 'h1'], ['aciklama', '#aciklama'], ['delil', '#delil'], ['itiraz', '#itiraz'], ['derin', '#derin']]) {
  out.push({ url, cikti: `${c}a-acik-390-${ad}.png`, genislik: 390, yukseklik: 2600, mobil: true, onBetik: on('a', 'acik'), sonBetik: `document.querySelector('${s}').scrollIntoView()` });
  out.push({ url, cikti: `${c}b-koyu-1280-${ad}.png`, genislik: 1280, yukseklik: 1700, onBetik: on('b', 'koyu'), sonBetik: `document.querySelector('${s}').scrollIntoView()` });
}
// Ölçüm: 360 px taşma ve düğmelerin davranışı; hareket azaltma açıkken adım adım kip (matchMedia taklit edilir)
const olc = (ad, on2, is) => out.push({ url, cikti: `${c}${ad}.png`, genislik: 360, yukseklik: 700, mobil: true, onBetik: on('b', 'acik') + on2, sonBetik: `(async()=>{const q=(s)=>document.querySelector(s),L=[];const d=(x)=>L.push(x+' | '+q('[data-ilk]').textContent+' | geri '+!q('[data-geri]').hidden+' adım '+!q('[data-adim]').hidden+' '+q('[data-adim]').disabled+' | '+q('[data-sayac]').textContent+' | '+q('[data-ileti]').textContent);L.push('genişlik '+document.documentElement.scrollWidth);${is};document.body.innerHTML='<pre style="white-space:pre-wrap;font-size:13px">'+L.join('\\n\\n')+'</pre>'})()` });
olc('olcum', '', `d('başta');q('[data-geri]').click();d('geri');q('[data-ilk]').click();d('eklendi');${bekle(1300)};d('sürerken');q('[data-ilk]').click();${bekle(900)};d('kaldırıldı');q('[data-ilk]').click();${bekle(3000)};d('bitti')`);
olc('olcum-az-hareket', `;const m=matchMedia.bind(window);window.matchMedia=(s)=>s.includes('reduced-motion')?{matches:true,addEventListener(){}}:m(s)`, `q('[data-ilk]').click();${bekle(1500)};d('eklendi');q('[data-adim]').click();d('adım');for(let i=0;i<7;i++)q('[data-adim]').click();d('son')`);
console.log(JSON.stringify(out, null, 1));
