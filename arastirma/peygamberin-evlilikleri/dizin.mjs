import {readFileSync} from 'node:fs';
const [,,b,...k]=process.argv;const h=readFileSync(new URL(`./indirilen/b${b}.html`,import.meta.url),'utf8');
console.log('==',b,(/<title>([^<]*)/.exec(h)||[])[1]);
const re=k.length?new RegExp(k.join('|')):null;
let n=0;for(const m of h.matchAll(/<a[^>]*href="(?:https:\/\/shamela\.ws)?\/book\/\d+\/(\d+)[^"]*"[^>]*>([^<]*)</g)){const s=m[2].trim();if(!re||re.test(s)){console.log(m[1],s);if(++n>70)break;}}
