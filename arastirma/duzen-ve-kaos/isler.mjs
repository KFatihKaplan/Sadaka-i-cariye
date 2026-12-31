// Ekran görüntüsü iş listesini üretir: node isler.mjs > isler.json
const url = 'http://localhost:4321/kelam/duzen-ve-kaos/', c = 'arastirma/duzen-ve-kaos/goruntuler/', out = [];
const on = (t, m) => `localStorage.setItem('gorunum-tasarim','${t}');localStorage.setItem('gorunum-tema','${m}')`;
const oynat = (n) => `(async()=>{for(let i=0;i<${n};i++)document.querySelector('[data-adim]').click();document.querySelector('[data-sarkac]').scrollIntoView();scrollBy(0,-10);await new Promise(r=>setTimeout(r,300))})()`;
for (const t of ['a', 'b']) for (const m of ['acik', 'koyu']) {
  out.push({ url, cikti: `${c}${t}-${m}-390-gorsel.png`, genislik: 390, yukseklik: 1750, olcek: 1, mobil: true, onBetik: on(t, m), sonBetik: oynat(15) });
  out.push({ url, cikti: `${c}${t}-${m}-1280-gorsel.png`, genislik: 1280, yukseklik: 1000, onBetik: on(t, m), sonBetik: oynat(15) });
}
const git = (s) => `document.querySelector('${s}').scrollIntoView()`;
for (const [ad, s] of [['ust', 'h1'], ['aciklama', '#aciklama'], ['delil', '#delil'], ['itiraz', '#itiraz'], ['derin', '#derin']]) {
  out.push({ url, cikti: `${c}a-acik-390-${ad}.png`, genislik: 390, yukseklik: 2400, mobil: true, onBetik: on('a', 'acik'), sonBetik: git(s) });
  out.push({ url, cikti: `${c}b-koyu-1280-${ad}.png`, genislik: 1280, yukseklik: 1500, onBetik: on('b', 'koyu'), sonBetik: git(s) });
}
// 360 px taşma ölçümü ve gerçek oynatma: sonuç sayfa başlığına yazılır
out.push({ url, cikti: `${c}olcum-360.png`, genislik: 360, yukseklik: 900, mobil: true, onBetik: on('b', 'acik'), sonBetik: `(async()=>{const q=(s)=>document.querySelector(s);const w=document.documentElement.scrollWidth;q('[data-baslat]').click();await new Promise(r=>setTimeout(r,2500));const z=q('[data-zaman]').textContent,b=q('[data-baslat]').textContent;q('[data-baslat]').click();const z1=q('[data-zaman]').textContent;await new Promise(r=>setTimeout(r,400));const durdu=z1===q('[data-zaman]').textContent;const b2=q('[data-baslat]').textContent;q('[data-secim="fark"][value="0"]').click();for(let i=0;i<40;i++)q('[data-adim]').click();const il=q('[data-ileti]').textContent;const u=q('[data-uzaklik]').textContent;q('[data-secim="aci"][value="15"]').click();q('[data-secim="fark"][value="1"]').click();for(let i=0;i<40;i++)q('[data-adim]').click();const il2=q('[data-ileti]').textContent;const b3=q('[data-baslat]').textContent;q('[data-sifirla]').click();document.body.innerHTML='<pre style="white-space:pre-wrap;font-size:16px">'+[w,z,b,'durdu '+durdu,b2,il,u,il2,b3,q&&'bitti'].join('\\n')+'</pre>'})()` });
console.log(JSON.stringify(out, null, 1));
