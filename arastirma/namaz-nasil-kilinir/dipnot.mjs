// Ebû Dâvûd (Arnaût) sayfasının dipnotlarını (hadis hükmü) yazar.
import { readFileSync, existsSync } from 'node:fs'; import { sayfa } from './shamela.mjs';
export async function dipnot(k,s){await sayfa(k,s);const h=readFileSync(new URL(`./indirilen/shamela-${k}-${s}.html`,import.meta.url),'utf8');return [...h.matchAll(/<p class="hamesh[\s\S]*?<\/p>/g)].map(m=>m[0].replace(/<br[^>]*>/g,'\n').replace(/<[^>]+>/g,' ').replace(/[ \t]+/g,' ')).join('\n');}
if(process.argv[1]?.endsWith('dipnot.mjs')){const [k,...s]=process.argv.slice(2);for(const x of s){console.log('=====',x);console.log((await dipnot(k,x)).slice(0,2600));}}
