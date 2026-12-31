import { shamela } from './al.mjs';
const [k,a,b]=process.argv.slice(2);for(let p=+a;p<=+b;p++){const x=await shamela(k,p);console.log(`### ${p} ${x.baslik}\n`+x.metin.replace(/[\u064B-\u065F\u0670\u0640]/g,'').slice(0,3600));}
