import { indir, duz } from './al.mjs';
for (const u of process.argv.slice(2)) { try { console.log('\n#### ' + u + '\n' + duz(await indir(u)).slice(0, 60000)); } catch (e) { console.log(u, e.message); } }
