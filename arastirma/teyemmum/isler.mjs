// Ekran görüntüsü iş listesini üretir: node isler.mjs > isler.json
const G = 'arastirma/teyemmum/goruntuler/', url = 'http://localhost:4321/sorular/teyemmum/', isler = [];
const on = (t, m) => `localStorage.setItem('gorunum-tasarim','${t}');localStorage.setItem('gorunum-tema','${m}')`;
const adim = (n, mez) => `document.querySelectorAll('[data-durak]')[${n}].click();${mez ? `document.querySelector('[data-mezhep-sec="${mez}"]').click();` : ''}document.querySelector('[data-teyemmum]').scrollIntoView();window.scrollBy(0,-70);new Promise(r=>setTimeout(r,400))`;
for (const t of ['a', 'b']) for (const m of ['acik', 'koyu']) {
  isler.push({ url, onBetik: on(t, m), sonBetik: adim(5), cikti: `${G}${t}-${m}-390-uzunluk.png`, genislik: 390, yukseklik: 1250, olcek: 1, mobil: true });
  isler.push({ url, onBetik: on(t, m), sonBetik: adim(1), cikti: `${G}${t}-${m}-1280-zemin.png`, genislik: 1280, yukseklik: 800 });
}
isler.push({ url, onBetik: on('a', 'acik'), sonBetik: adim(4, 'hanbeli'), cikti: `${G}a-acik-360-hanbeli.png`, genislik: 360, yukseklik: 800, mobil: true });
for (const [ad, sec] of [['ust', 'h1'], ['ayet', '#ayet-5-6'], ['delil', '#delil'], ['hikmet', '#hikmet'], ['itiraz', '#itiraz'], ['derin', '#derin']])
  for (const [t, m, w] of [['a', 'acik', 390], ['b', 'koyu', 1280]])
    isler.push({ url, onBetik: on(t, m), sonBetik: `document.querySelector('${sec}').scrollIntoView();new Promise(r=>setTimeout(r,300))`, cikti: `${G}bolum-${ad}-${t}-${m}-${w}.png`, genislik: w, yukseklik: 1500, mobil: w < 500 });
isler.push({ url, onBetik: on('a','acik'), sonBetik: `document.body.innerHTML='<pre style="font-size:20px">'+[innerWidth,document.documentElement.scrollWidth].join(' / ')+'</pre>'`, cikti: `${G}tasma-360.png`, genislik: 360, yukseklik: 100, mobil: true });
console.log(JSON.stringify(isler, null, 1));
