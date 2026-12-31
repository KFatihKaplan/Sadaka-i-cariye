import { indir } from './al.mjs';
const duz=(h)=>h.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g,'').replace(/<[^>]+>/g,' ').replace(/&nbsp;/g,' ').replace(/&[#a-z0-9]+;/g,"'").replace(/\s+/g,' ');
const [,,u,r,n]=process.argv;const t=duz(indir(u));const re=new RegExp(r,'g');let m,i=0;while((m=re.exec(t))&&i++<6)console.log('>>',m.index,t.slice(Math.max(0,m.index-100),m.index+ +(n??900)),'\n');console.log(t.length);
