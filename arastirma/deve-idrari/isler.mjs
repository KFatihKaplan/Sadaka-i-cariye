import { writeFileSync } from 'node:fs';
const U='http://localhost:4321/sorular/deve-idrari/', C='arastirma/deve-idrari/goruntuler/';
const g=(t,m)=>`localStorage.setItem('gorunum-tasarim','${t}');localStorage.setItem('gorunum-tema','${m}')`;
const kay=(sec)=>`document.querySelector('${sec}').scrollIntoView({behavior:'instant'})`;
const M={genislik:390,yukseklik:844,olcek:1,mobil:true}, D={genislik:1280,yukseklik:1000,olcek:1};
const is=[];
for(const t of ['a','b']) for(const m of ['acik','koyu']) {
  is.push({url:U,cikti:`${C}${t}-${m}-390.png`,...M,yukseklik:2600,onBetik:g(t,m)});
  is.push({url:U,cikti:`${C}${t}-${m}-1280.png`,...D,yukseklik:1900,onBetik:g(t,m)});
}
is.push({url:U,cikti:`${C}a-acik-390-bugun.png`,...M,yukseklik:1700,onBetik:g('a','acik'),sonBetik:`document.querySelector('[data-gorunum=ogun]').click();document.querySelectorAll('[data-cevir]')[1].click();${kay('[data-ogun-bugun]')}`});
is.push({url:U,cikti:`${C}b-koyu-1280-bugun.png`,...D,onBetik:g('b','koyu'),sonBetik:`document.querySelector('[data-gorunum=bugun]').click();${kay('[data-ogun-bugun]')}`});
is.push({url:U,cikti:`${C}a-acik-360-ust.png`,...M,genislik:360,yukseklik:2600,onBetik:g('a','acik'),sonBetik:`document.title='tasma:'+(document.documentElement.scrollWidth-innerWidth);document.querySelector('h1').textContent+=' tasma='+(document.documentElement.scrollWidth-innerWidth)`});
[['#aciklama','aciklama'],['#hikmet','hikmet'],['#derin','derin']].forEach(([s,a])=>{is.push({url:U,cikti:`${C}b-acik-390-${a}.png`,...M,yukseklik:3600,onBetik:g('b','acik'),sonBetik:kay(s)});is.push({url:U,cikti:`${C}a-koyu-1280-${a}.png`,...D,yukseklik:2600,onBetik:g('a','koyu'),sonBetik:kay(s)});});
is.push({url:U,cikti:`${C}b-acik-390-son.png`,...M,yukseklik:3000,onBetik:g('b','acik'),sonBetik:'scrollTo(0,1e7)'});
writeFileSync('arastirma/deve-idrari/isler.json',JSON.stringify(is,null,1));
