import {readFileSync} from 'node:fs';
const t=readFileSync(process.argv[2],'utf8');const re=new RegExp(process.argv[3]);
for(const m of t.matchAll(/<a[^>]*href="([^"]*\/book\/\d+\/\d+)[^"]*"[^>]*>([\s\S]*?)<\/a>/g)){const s=m[2].replace(/<[^>]+>/g,'').trim();if(re.test(s))console.log(m[1],s)}
