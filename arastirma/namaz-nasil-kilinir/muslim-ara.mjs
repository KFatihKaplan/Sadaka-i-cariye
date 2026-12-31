// Müslim'de (Abdülbâkî) parantez içindeki genel numarayla sayfa bulur.
import { sayfa } from './shamela.mjs';
const ar=(s)=>Number([...s].map(c=>'٠١٢٣٤٥٦٧٨٩'.indexOf(c)).join(''));
const nol=(t)=>[...t.matchAll(/-\s*\(([٠-٩]{1,4})\)/g)].map(m=>ar(m[1]));
for(const x of process.argv.slice(2).map(Number)){let lo=100,hi=3400,r;
 while(lo<hi){const m=(lo+hi)>>1;let k=m,n=[];while(k<hi+4&&!n.length){const p=await sayfa(1727,k);n=p?nol(p.metin):[];k++;}
  if(n.includes(x)){r=k-1;break;} if(!n.length||n[0]>x)hi=m;else lo=m+1;}
 console.log('####',x,r??lo);const p=await sayfa(1727,r??lo);console.log(p.cilt,p.no,p.baslik,p.metin.slice(0,1900));}
