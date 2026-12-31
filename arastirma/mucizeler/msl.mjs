import {shamela} from './al.mjs';
const rak=s=>+[...s].map(c=>'٠١٢٣٤٥٦٧٨٩'.indexOf(c)).join('');
for(const n of process.argv.slice(2).map(Number)){let lo=1,hi=6500;while(lo<hi){const m=(lo+hi)>>1;let q=m,f=[];while(q<hi&&!f.length){f=[...(await shamela(1727,q).catch(()=>({metin:'(٩٩٩٩)'}))).metin.matchAll(/^[٠-٩ م]+ ?- ?\(([٠-٩]{1,4})/gm)].map(x=>rak(x[1]));q++}if(!f.length||f[0]>=n)hi=m;else lo=m+1}
const son=lo;for(let p=Math.max(1,lo-1);p<lo+4;p++){const r=await shamela(1727,p);if(r.metin.split('\n').some(l=>{const x=/^[٠-٩ م]+ ?- ?\(([٠-٩]{1,4})/.exec(l);return x&&rak(x[1])===n})){console.log(`\n#### 1727/${p} ${r.baslik}\n${r.metin.slice(0,3500)}`);break}}}
