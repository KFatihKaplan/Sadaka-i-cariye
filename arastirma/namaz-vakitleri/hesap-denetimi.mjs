// Diyanet'in yıllık tablolarını (indirilen/*.html) bağımsız güneş hesabıyla karşılaştırır.
// Amaç: resmî açıların (18°/17°) tabloyu tutup tutmadığını ve geriye kalan dakika farkını (temkin) ölçmek.
import { readFileSync, writeFileSync } from 'node:fs';
import { duz } from './metin.mjs';
const AY=['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'];
// Koordinatlar: İstanbul ve Ankara Diyanet'in "Vakit Kıyaslamaları" sayfasından; Erzurum ve İzmir için yaklaşık il merkezi koordinatı kullanıldı (kaynaklı değil; yalnız bu sınama içindir, siteye alınmaz).
export const S={ist:['İstanbul',41.012,28.974,9541],ank:['Ankara',39.938,32.848,9206],erz:['Erzurum',39.905,41.27,9451],izm:['İzmir',38.42,27.13,9560]};
const r=Math.PI/180,sin=x=>Math.sin(x*r),cos=x=>Math.cos(x*r),tan=x=>Math.tan(x*r);
export function gunes(jd){const n=jd-2451545,g=357.529+.98560028*n,q=280.459+.98564736*n,L=q+1.915*sin(g)+.02*sin(2*g),e=23.439-.00000036*n;
 const ra=Math.atan2(cos(e)*sin(L),cos(L))/r; let E=(q-ra)/15; E=((E+12)%24+24)%24-12; return{d:Math.asin(sin(e)*sin(L))/r,E};}
export function vakit(y,m,g,en,bo,aci={f:18,y:17,u:.833,k:1}){const jd0=Date.UTC(y,m-1,g)/864e5+2440587.5;
 const coz=(h0,fn)=>{let t=h0;for(let i=0;i<6;i++){const s=gunes(jd0+(t-3)/24);t=fn(s);}return t;};
 const og=s=>12+3-bo/15-s.E, H=(s,a)=>Math.acos((sin(a)-sin(en)*sin(s.d))/(cos(en)*cos(s.d)))/r/15;
 return{imsak:coz(6,s=>og(s)-H(s,-aci.f)),gunes:coz(7,s=>og(s)-H(s,-aci.u)),ogle:coz(13,og),ikindi:coz(16,s=>og(s)+H(s,Math.atan(1/(aci.k+tan(Math.abs(en-s.d))))/r)),aksam:coz(18,s=>og(s)+H(s,-aci.u)),yatsi:coz(20,s=>og(s)+H(s,-aci.y))};}
export const ADLAR=['imsak','gunes','ogle','ikindi','aksam','yatsi'];
export function tablo(k){const h=readFileSync(new URL('./indirilen/'+k+'.html',import.meta.url),'utf8');const son=h.slice(h.indexOf('table-caption-yearly'));
 return [...son.matchAll(/<tr>\s*((?:<td>[^<]*<\/td>\s*){8})<\/tr>/g)].map(m=>{const c=[...m[1].matchAll(/<td>([^<]*)/g)].map(x=>duz(x[1]));const[g,a,y]=c[0].split(' ');
 return{tarih:`${y}-${String(AY.indexOf(a)+1).padStart(2,'0')}-${g.padStart(2,'0')}`,vakitler:Object.fromEntries(ADLAR.map((n,i)=>[n,c[i+2]]))}});}
if(process.argv[1].endsWith('hesap-denetimi.mjs')){const rapor={};
 for(const[k,[ad,en,bo]]of Object.entries(S)){const T=tablo(k);rapor[ad]={gun:T.length};
  for(const n of ADLAR){const f=T.map(t=>{const[y,m,g]=t.tarih.split('-').map(Number);const[h,d]=t.vakitler[n].split(':').map(Number);return(h+d/60-vakit(y,m,g,en,bo)[n])*60});
   const o=f.reduce((a,b)=>a+b)/f.length;rapor[ad][n]={ort:+o.toFixed(2),enAz:+Math.min(...f).toFixed(2),enCok:+Math.max(...f).toFixed(2)};}}
 console.log(JSON.stringify(rapor,null,0).replace(/},"/g,'},\n"'));writeFileSync(new URL('./hesap-denetimi.json',import.meta.url),JSON.stringify(rapor,null,1));
 for(const k in S)for(const t of tablo(k))if(/-(01-15|06-21)$/.test(t.tarih))console.log(k,JSON.stringify(t));}
