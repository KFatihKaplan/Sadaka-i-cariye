// node bulsayfa.mjs <kitap> <cilt> <sayfa> <üst sınır>: basılı cilt/sayfanın Şâmile sıra numarasını ikili aramayla bulur
import {shamela} from './al.mjs';
const [,,k,c,s,ust]=process.argv;let a=1,b=+ust;
const no=async p=>{const m=/(?:ج(\d+) - )?ص(\d+)/.exec((await shamela(k,p)).baslik);return m?(+(m[1]??1))*10000+ +m[2]:0};
const h=+c*10000+ +s;while(a<b){const o=(a+b)>>1;if(await no(o)<h)a=o+1;else b=o}
console.log(k,a,(await shamela(k,a)).baslik.slice(0,60));
