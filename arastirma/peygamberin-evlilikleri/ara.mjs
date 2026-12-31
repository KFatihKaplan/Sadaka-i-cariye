import {readFileSync,readdirSync} from 'node:fs';
const [,,b,kalip,i='0',j='999999',g='160']=process.argv;const D=new URL('./indirilen/',import.meta.url);
const sade=s=>s.replace(/[\u064B-\u0652\u0670\u0640]/g,'').replace(/[أإآٱ]/g,'ا');
const re=new RegExp(kalip,'g');
for(const f of readdirSync(D).filter(x=>x.startsWith(`s${b}-`)).sort((a,c)=>+a.match(/-(\d+)/)[1]-+c.match(/-(\d+)/)[1])){const n=+f.match(/-(\d+)/)[1];if(n<+i||n>+j)continue;const t=sade(readFileSync(new URL(f,D),'utf8')).replace(/\s+/g,' ');for(const m of t.matchAll(re))console.log(n,'…'+t.slice(Math.max(0,m.index-+g),m.index+m[0].length+ +g)+'\n');}
