// Araştırma için harekesiz okuma: node oku.mjs <kitap> <ilk> [son]   |  node oku.mjs ara <kitap> <ilk> <son> <regex>
import { sayfa } from './shamela.mjs';
const y=(t)=>t.replace(/[\u0610-\u061A\u064B-\u065F\u0670\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/\s*\([٠-٩]+\)/g,'').replace(/حدثن[يا]|قال: ثنا/g,'~');
const a=process.argv.slice(2);
if(a[0]==='ara'){const n=[];for(let i=+a[2];i<=+a[3];i++)n.push(i);const o={};await Promise.all([1,2,3,4].map(async()=>{while(n.length){const s=n.shift();const p=await sayfa(a[1],s);if(!p)continue;const m=y(p.metin);const x=[...m.matchAll(new RegExp(y(a[4]),'g'))].slice(0,2).map(e=>m.slice(Math.max(0,e.index-50),e.index+130));if(x.length)o[s]=`c${p.cilt} s${p.no} ${x.join(' ## ')}`}}));for(const k in o)console.log(k,o[k])}
else for(let s=+a[1];s<=+(a[2]??a[1]);s++){const p=await sayfa(a[0],s);console.log(`#${s} c${p?.cilt} s${p?.no}\n${p?y(p.metin):''}`)}
