import {readFileSync,readdirSync,writeFileSync} from 'node:fs';
const D=new URL('./indirilen/',import.meta.url);const out={};
const t=s=>s.replace(/<br[^>]*>/g,' ').replace(/<[^>]+>/g,'').replace(/&nbsp;/g,' ').replace(/&quot;/g,'"').replace(/&#39;|&#x27;/g,"'").replace(/&amp;/g,'&').replace(/\s+/g,' ').trim();
for(const f of readdirSync(D).filter(x=>/^(bukhari|muslim|tirmidhi|ibnmajah|abudawud|nasai|ahmad)-/.test(x))){
 const h=readFileSync(new URL(f,D),'utf8');
 const ar=[...h.matchAll(/<div class="arabic_hadith_full[^>]*>([\s\S]*?)<\/div>/g)].map(m=>t(m[1]));
 const en=[...h.matchAll(/<div class="?english_hadith_full"?[^>]*>([\s\S]*?)<\/div>\s*<div/g)].map(m=>t(m[1]));
 const gr=[...h.matchAll(/<td class="?(?:english|arabic)_grade"?[^>]*>([\s\S]*?)<\/td>/g)].map(m=>t(m[1])).join(' ');
 const ch=t((/<div class="?arabicchapter[^>]*>([\s\S]*?)<\/div>/.exec(h)||[])[1]||'');
 const bk=t((/<div class="?book_page_arabic_name[^>]*>([\s\S]*?)<\/div>/.exec(h)||[])[1]||'');
 const ref=t((/<table class="?hadith_reference"?[^>]*>([\s\S]*?)<\/table>/.exec(h)||[])[1]||'');
 out[f.replace('.html','')]={ar,en,gr,ch,bk,ref};
}
writeFileSync(new URL('sunnah.json',D),JSON.stringify(out,null,1));
for(const[k,v]of Object.entries(out))console.log(k,'|',v.ar.length,'|',v.gr,'|',v.bk,'|',v.ch,'|',v.ref,'\n AR',(v.ar[0]||'').slice(0,900),'\n EN',(v.en[0]||'').slice(0,500));
