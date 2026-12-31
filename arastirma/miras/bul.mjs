// node bul.mjs h <kitap> <hadisNo> <lo> <hi>  |  node bul.mjs s <kitap> <cilt> <sayfa> <hi>
import { sayfa } from './al.mjs';
const [,,t,k,a,b,c]=process.argv; const rk=s=>+s.replace(/[٠-٩]/g,d=>d.charCodeAt(0)-0x660);
if(t==='h'){let lo=+b,hi=+c;const no=(p)=>{for(let q=p;q<p+6;q++){const m=[...sayfa(k,q).metin.matchAll(/(?:^|[ \[])([٠-٩]{3,4}) ?[-–(]/g)].map(m=>rk(m[1])).filter(x=>x>50&&Math.abs(x-+a)<4500);if(m.length)return m[0]}return 0};
while(lo<hi){const m=(lo+hi)>>1;if(no(m)<=+a)lo=m+1;else hi=m}console.log('hadis',a,'~',lo-1);for(const q of [lo-2,lo-1,lo]){const x=sayfa(k,q);console.log(q,x.baslik.slice(0,20),x.metin.replace(/[\u064B-\u0652]/g,'').slice(0,1500))}}
else{const v=p=>{const m=/(?:ج(\d+) - )?ص(\d+)/.exec(sayfa(k,p).baslik);return m?(+(m[1]??1))*10000+ +m[2]:0};let lo=1,hi=+c;const h=+a*10000+ +b;while(lo<hi){const o=(lo+hi)>>1;v(o)<h?lo=o+1:hi=o}console.log(k,lo,sayfa(k,lo).baslik.slice(0,60))}
