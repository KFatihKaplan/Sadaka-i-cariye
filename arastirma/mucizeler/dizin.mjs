// Kitabın içindekiler listesinden kalıba uyan başlıkları yazar: node dizin.mjs <kitap> <kalip>
import {indir} from './al.mjs';
const [,,k,r]=process.argv;const h=await indir('https://shamela.ws/book/'+k);const cip=s=>s.replace(/[\u064B-\u0652\u0670\u0640]/g,'').replace(/[أإآٱ]/g,'ا');const re=new RegExp(cip(r));
for(const m of h.matchAll(/href="https:\/\/shamela\.ws\/book\/\d+\/(\d+)[^"]*"[^>]*>([^<]+)</g)){if(re.test(cip(m[2])))console.log(m[1],m[2].trim())}
