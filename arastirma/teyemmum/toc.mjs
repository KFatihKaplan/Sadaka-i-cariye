import {indir,duz} from './al.mjs';
const [,,k,r]=process.argv;const h=await indir('https://shamela.ws/book/'+k);
console.log('==',k,duz(/<title>([\s\S]*?)<\/title>/.exec(h)?.[1]??''));
const re=new RegExp(r);for(const m of h.matchAll(/<a[^>]*href="[^"]*\/book\/\d+\/(\d+)[^"]*"[^>]*>([\s\S]*?)<\/a>/g)){const t=duz(m[2]).replace(/[\u064B-\u065F]/g,'');if(re.test(t))console.log(m[1],t.slice(0,120))}
