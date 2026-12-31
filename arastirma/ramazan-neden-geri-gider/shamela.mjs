// Kullanım: node shamela.mjs <kitap> <sayfa> [bitiş] : sayfaları indirilen/ altına alır, cilt/sayfa ve metni yazar
import {existsSync,readFileSync,writeFileSync} from 'node:fs';
import {dirname,join} from 'node:path';import {fileURLToPath} from 'node:url';
const D=join(dirname(fileURLToPath(import.meta.url)),'indirilen');
export async function sayfa(k,s){const f=join(D,`sh-${k}-${s}.html`);
 if(!existsSync(f)){const r=await fetch(`https://shamela.ws/book/${k}/${s}`,{headers:{'user-agent':'Mozilla/5.0'}});if(!r.ok)throw Error(`${k}/${s} ${r.status}`);writeFileSync(f,await r.text())}
 const h=readFileSync(f,'utf8');
 const i=h.indexOf('class="nass');const g=h.slice(i,h.indexOf('id="fld_',i)>0?h.indexOf('id="fld_',i):undefined);
 const metin=g.replace(/^[^>]*>/,'').replace(/<script[\s\S]*?<\/script>/g,'').replace(/<[^>]+>/g,' ').replace(/&nbsp;/g,' ').replace(/&quot;/g,'"').replace(/\s+/g,' ').trim();
 const t=(h.match(/<title>([^<]*)/)||[])[1];
 return {t,metin,h}}
if(process.argv[1].endsWith('shamela.mjs')){const [,,k,a,b]=process.argv;for(let s=+a;s<=+(b||a);s++){const r=await sayfa(k,s);console.log(`\n=== ${k}/${s} | ${r.t}\n${r.metin.slice(0,process.env.N||6000)}`)}}
