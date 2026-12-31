// Diğer konu ajanlarının indirdiği sayfalarda arama (yalnız okur)
import {readdirSync,readFileSync,existsSync} from 'node:fs';import {duz,yalin} from './al.mjs';
const [,,kit,re]=process.argv;const r=new RegExp(yalin(re));const gor=new Set();
for(const k of readdirSync('..')){const d='../'+k+'/indirilen';if(!existsSync(d))continue;for(const f of readdirSync(d)){const m=/(\d+)[_-](\d+)\.html$/.exec(f);if(!m||m[1]!==kit||gor.has(m[2]))continue;gor.add(m[2]);const h=readFileSync(d+'/'+f,'utf8');const b=/<title>([\s\S]*?)<\/title>/.exec(h)?.[1]??'';const i=h.search(/<div class="nass/);const t=yalin(duz(h.slice(i)));const e=r.exec(t);if(e)console.log(m[2],b.split(' - ').slice(0,2).join(' '),'|',t.slice(Math.max(0,e.index-80),e.index+160).replace(/\n/g,' '))}}
