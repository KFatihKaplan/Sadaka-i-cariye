// node bak.mjs <kitap> <ilk> <son> : harekesiz okuma çıktısı
import { shamela } from './al.mjs';
const [, , k, a, b] = process.argv;
for (let p = +a; p <= +b; p++) { const x = await shamela(k, p); let t=x.metin; if(process.argv[5]!=="d") t=t.split(/\n(?=\([٠-٩]+\)|= )/)[0]; x.metin=t; console.log(`## ${p} ${x.baslik.slice(0, 14)}\n` + x.metin.replace(/[\u064B-\u065F\u0670\u0640]/g, '').replace(/[^\S\n]+/g,' ')); }
