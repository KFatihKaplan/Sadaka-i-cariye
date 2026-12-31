import { sayfa } from './shamela.mjs';
const [k,a,b]=process.argv.slice(2); for(let i=+a;i<=+(b??a);i++){const p=await sayfa(k,i);console.log('###',k,i,p.cilt,p.no,p.baslik,'\n',p.metin.replace(/[\u064B-\u065F\u0670]/g,''))}
