// kullanım: node sayfa.mjs <kitap> <ilk> <son> → indirilen/s<kitap>-<n>.txt
import {writeFileSync,existsSync,readFileSync} from 'node:fs';
const [,,b,i,j,sessiz]=process.argv;const t=s=>s.replace(/<span class="anchor"[^>]*><\/span>/g,'').replace(/<\/p>|<br[^>]*>/g,'\n').replace(/<[^>]+>/g,'').replace(/&nbsp;/g,' ').replace(/&quot;/g,'"').replace(/[ \t]+/g,' ').trim();
for(let n=+i;n<=+(j||i);n++){const f=new URL(`./indirilen/s${b}-${n}.txt`,import.meta.url);
 if(!existsSync(f)){const r=await fetch(`https://shamela.ws/book/${b}/${n}`,{headers:{'user-agent':'Mozilla/5.0'}});const h=await r.text();
  const g=(/<div class="nass[^>]*>([\s\S]*?)<\/div>\s*(?:<div|<\/div>)/.exec(h)||[])[1]||'';
  const p=(/<input[^>]*id="fld_goto_bottom"[^>]*value="([^"]*)"/.exec(h)||[])[1]||'';const c=(/<input[^>]*id="fld_part[^>]*value="([^"]*)"/.exec(h)||[])[1]||'';
  const tit=(/<title>([^<]*)/.exec(h)||[])[1];
  const pg=(/الجزء[^<]*|ص[-: ]*\d+/.exec(h)||[])[0]||'';
  const pt=[...h.matchAll(/id="(?:part|page)[^"]*"[^>]*>([^<]*)</g)].map(m=>m[1]).join('|');
  writeFileSync(f,`#${n} [${tit}] ${c}/${p} ${pg} ${pt}\n`+t(g));}
 if(!sessiz)console.log(readFileSync(f,'utf8'),'\n');}
