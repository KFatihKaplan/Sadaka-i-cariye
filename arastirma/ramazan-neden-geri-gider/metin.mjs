import {readFileSync} from 'node:fs';
export const duz=(f)=>readFileSync(f,'utf8').replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g,'').replace(/<[^>]+>/g,' ').replace(/&nbsp;/g,' ').replace(/&#0?39;/g,"'").replace(/\s+/g,' ');
if(process.argv[2]) console.log(duz(process.argv[2]));
