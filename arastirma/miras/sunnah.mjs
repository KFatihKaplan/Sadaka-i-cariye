import { readdirSync, readFileSync } from 'node:fs';
const t=s=>s.replace(/<br[^>]*>/g,' ').replace(/<[^>]+>/g,'').replace(/&nbsp;/g,' ').replace(/&quot;/g,'"').replace(/&#39;|&#x27;/g,"'").replace(/&amp;/g,'&').replace(/\s+/g,' ').trim();
export function hadisler(){const D=new URL('./indirilen/',import.meta.url),o={};
for(const f of readdirSync(D).filter(x=>x.startsWith('sunnah'))){const h=readFileSync(new URL(f,D),'utf8');
const al=(r)=>t((r.exec(h)||[])[1]||'');
o[f.replace('sunnah.com_','').replace('.html','')]={ar:al(/<div class="arabic_hadith_full[^>]*>([\s\S]*?)<\/div>/),en:al(/<div class="?english_hadith_full"?[^>]*>([\s\S]*?)<\/div>\s*<div/),gr:[...h.matchAll(/<td class="?(?:english|arabic)_grade"?[^>]*>([\s\S]*?)<\/td>/g)].map(m=>t(m[1])).join(' '),bab:al(/<div class="?arabicchapter[^>]*>([\s\S]*?)<\/div>/),kitap:al(/<div class="?book_page_arabic_name[^>]*>([\s\S]*?)<\/div>/)};}return o}
if(process.argv[2])for(const[k,v]of Object.entries(hadisler()))console.log('##',k,'|',v.gr,'|',v.kitap,'|',v.bab,'\n',v.ar.replace(/[\u064B-\u0652]/g,''),'\n',v.en.slice(0,700));
