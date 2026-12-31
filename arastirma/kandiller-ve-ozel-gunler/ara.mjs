import {shamela} from './al.mjs';
// node ara.mjs <kitap> <ilk> <son> <regex harekesiz> : eşleşen PARAGRAFLARI yazar
const [,,k,a,b,rx,len]=process.argv;const R=new RegExp(rx);
for(let p=+a;p<=+b;p++){let r;try{r=await shamela(k,p)}catch(e){continue}for(const l of r.metin.split('\n')){const n=l.replace(/[\u064B-\u0652\u0670]/g,'');const m=R.exec(n);if(m){console.log(`\n## ${k}/${p} ${r.baslik.slice(0,14)}\n${l.length>+(len??1500)? n.slice(Math.max(0,m.index-500),m.index+(+(len??1500))): l}`)}}}
