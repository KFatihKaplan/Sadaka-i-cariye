import {shamela} from './al.mjs';
const [,,k,lo0,hi0,...ns]=process.argv;
const rak=s=>+[...s].map(c=>'٠١٢٣٤٥٦٧٨٩'.indexOf(c)).join('');
const nos=t=>[...t.matchAll(/(?:^|\n)\s*(?:\[)?([٠-٩]{1,4})(?:م)?(?:\])? ?[-–(]/g)].map(m=>rak(m[1]));
for(const n of ns.map(Number)){let lo=+lo0,hi=+hi0,son;while(lo<hi){const m=(lo+hi)>>1;let q=m,f=[];while(q<hi&&!f.length){f=nos((await shamela(k,q)).metin);q++}if(!f.length||f[0]>=n)hi=m;else lo=m+1}
for(let p=Math.max(1,lo-1);p<lo+4;p++){const r=await shamela(k,p);if(nos(r.metin).includes(n)){son=p;const i=r.metin.split('\n');console.log(`\n#### ${k}/${p} ${r.baslik}\n${r.metin.slice(0,6000)}`);break}}if(!son)console.log('YOK',n,lo)}
