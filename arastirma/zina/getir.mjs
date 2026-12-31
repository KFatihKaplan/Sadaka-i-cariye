// Shamela sayfasını indirir (önbellekli) ve düz metnini, cilt/sayfasını verir. node getir.mjs <kitap> <ilk> <son> [aranan]
import {readFileSync,writeFileSync,existsSync,mkdirSync} from 'node:fs';import {dirname,join} from 'node:path';import {fileURLToPath} from 'node:url';
const D=join(dirname(fileURLToPath(import.meta.url)),'indirilen');mkdirSync(D,{recursive:true});
const yalinHtml=(x)=>x.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
export async function sayfa(k,s){const f=join(D,`${k}-${s}.html`);if(!existsSync(f)){const r=await fetch(`https://shamela.ws/book/${k}/${s}`,{headers:{'user-agent':'Mozilla/5.0'}});if(!r.ok)throw Error(k+'/'+s+' '+r.status);writeFileSync(f,await r.text())}
const h0=readFileSync(f,'utf8');const h=h0.replace(/<p[^>]*class="hamesh[\s\S]*/,'');const dip=yalinHtml(h0.match(/<p[^>]*class="hamesh[\s\S]*?<\/p>/)?.[0]??'');const b=h.match(/<div class="nass[^>]*>([\s\S]*)/)?.[1]??'';
const metin=b.replace(/<a[^>]*btn_tag[\s\S]*?<\/a>/g,'').replace(/<[^>]+>/g,' ').replace(/&nbsp;/g,' ').replace(/&quot;/g,'"').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/\s+/g,' ').trim();
const _=0;const cs=h.match(/<title>([^<]*)/)?.[1];const no=h.match(/id="fld_goto_bottom"[^>]*value="([^"]*)"/)?.[1];const c=h.match(/name="part"[\s\S]*?>([^<]*)/)?.[1];return{metin:metin.replace(/ (تحميل |الصفحة التالية)[\s\S]*/,''),dip,cs,no:h0.match(/id="fld_goto_bottom"[^>]*value="([^"]*)"/)?.[1],h:h0}}
export const yalin=(s)=>s.replace(/[\u064B-\u065F\u0670\u0640]/g,'');
if(process.argv[1]?.endsWith('getir.mjs')){const[,,k,a,b,q]=process.argv;for(let s=+a;s<=+(b||a);s++){const p=await sayfa(k,s);const y=yalin(p.metin);if(q&&!new RegExp(q).test(y))continue;console.log(`## ${k}/${s} | ${p.cs} | s.${p.no}\n${q==undefined||process.argv[6]?p.metin+"\n   DİPNOT: "+p.dip:y.slice(Math.max(0,y.search(new RegExp(q))-150),y.search(new RegExp(q))+500)}\n`)}}
