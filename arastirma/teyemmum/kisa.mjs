import {yalin,shamela} from './al.mjs';
const [,,k,s,n]=process.argv;for(let p=+s;p<+s+ +(n??1);p++){const x=await shamela(k,p);console.log('##',p,x.baslik.split(' - ').slice(0,2).join(' '),'\n'+yalin(x.metin))}
