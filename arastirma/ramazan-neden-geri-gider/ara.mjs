// node ara.mjs <kitap> <ilk> <son> <regex harekesiz> [genişlik]: harekesiz arar, harekeli bağlamı basar
import {sayfa} from './shamela.mjs';
const [k,a,b,re,g=500]=process.argv.slice(2);const H=/[\u064B-\u065F\u0670]/;
for(let s=+a;s<=+b;s++){const p=await sayfa(k,s);if(!p)continue;let c='',ix=[];[...p.metin].forEach((x,i)=>{if(!H.test(x)){c+=x;ix.push(i)}});const m=[...p.metin];let son=-1;
for(const e of c.matchAll(new RegExp(re,'g'))){const i=ix[e.index];if(i<son)continue;son=i+ +g;console.log(`\n### ${k}/${s} c.${p.cilt} s.${p.no}\n${m.slice(Math.max(0,i-g/2),son).join('')}`)}}
