// Ekran görüntüsü iş listesini üretir: node arastirma/kelime-sayilari/isler.mjs > <gecici>.json
const is = [];
const git = "window.scrollTo(0, document.querySelector('[data-kelime-sayilari]').getBoundingClientRect().top + scrollY - 70);";
const kural = (k, r) => `const s=document.querySelector('[data-kelime]');s.value='${k}';s.dispatchEvent(new Event('change'));document.querySelector('[data-kural="${r}"]').click();`;
for (const t of ['a', 'b']) for (const m of ['acik', 'koyu']) for (const [ad, w, h, o, mob] of [['tel', 390, 2300, 1, true], ['masa', 1280, 1900, 1, false]]) {
  is.push({ url: 'http://localhost:4321/sorular/kelime-sayilari/', cikti: `arastirma/kelime-sayilari/goruntuler/${t}-${m}-${ad}.png`, genislik: w, yukseklik: h, olcek: o, mobil: mob,
    onBetik: `localStorage.setItem('gorunum-tasarim','${t}');localStorage.setItem('gorunum-tema','${m}')`, sonBetik: kural(t === 'a' ? 'gun' : 'kadin', m === 'acik' ? 'a' : 'd') + git });
}
is.push({ url: 'http://localhost:4321/sorular/kelime-sayilari/', cikti: 'arastirma/kelime-sayilari/goruntuler/dar-360.png', genislik: 360, yukseklik: 900, olcek: 2, mobil: true,
  sonBetik: "document.querySelector('h1').textContent='W '+document.documentElement.scrollWidth+'/'+innerWidth;" });
for (const [i, sec] of ['#delil', '#itiraz', '#derin'].entries()) is.push({ url: 'http://localhost:4321/sorular/kelime-sayilari/', cikti: `arastirma/kelime-sayilari/goruntuler/bolum-${i}.png`, genislik: 390, yukseklik: 3000, olcek: 1, mobil: true, sonBetik: `document.querySelector('${sec}').scrollIntoView()` });
console.log(JSON.stringify(is));
