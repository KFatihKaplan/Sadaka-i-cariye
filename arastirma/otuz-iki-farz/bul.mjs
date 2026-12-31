// node bul.mjs <kitap> <ilk> <son> <harekesiz regex> [önce] [sonra]  — harekesiz arar, özgün metni basar
import { sayfa } from './shamela.mjs';
const [k,a,b,r,o=100,s=600]=process.argv.slice(2);const H=/[\u064B-\u0652\u0670\u0640]/;
for(let i=+a;i<=+b;i++){const p=await sayfa(k,i);if(!p)continue;let d='',h=[];[...p.metin].forEach((c,j)=>{if(!H.test(c)){d+=c;h.push(j)}});const m=d.match(new RegExp(r));if(m){const x=h[Math.max(0,m.index-o)],y=h[Math.min(h.length-1,m.index+ +s)];console.log(`### ${i} c.${p.cilt} s.${p.no}\n`+[...p.metin].slice(x,y).join(''))}}
