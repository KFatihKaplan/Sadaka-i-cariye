// node oku.mjs <kitap> <ilk> [son] : harekesiz yazar (yalnız okumak için)
import { sayfa } from './shamela.mjs';
const [k,a,b]=process.argv.slice(2);for(let s=+a;s<=+(b??a);s++){const p=await sayfa(k,s);console.log(`### ${s} c.${p?.cilt} s.${p?.no} [${p?.baslik}]\n${p?.metin.replace(/[\u064B-\u065F\u0670\u0640]/g,'')}`);}
