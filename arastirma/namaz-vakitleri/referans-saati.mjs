// Diyanet tablosu güneşin konumunu günün hangi anına göre alıyor? (0h UT, öğle, olayın kendi anı) denemesi
import { S, ADLAR, tablo, gunes } from './hesap-denetimi.mjs';
const r=Math.PI/180,sin=x=>Math.sin(x*r),cos=x=>Math.cos(x*r),tan=x=>Math.tan(x*r);const T0={imsak:0,gunes:-7,ogle:5,ikindi:4,aksam:7,yatsi:0};
for(const saat of [0,3,6,9,12]){let s='UT '+saat;const say={};for(const k in S){const[,en,bo]=S[k];for(const t of tablo(k)){const jd=Date.parse(t.tarih)/864e5+2440587.5+saat/24;const g=gunes(jd),og=15-bo/15-g.E,H=a=>Math.acos((sin(a)-sin(en)*sin(g.d))/(cos(en)*cos(g.d)))/r/15;
const v={imsak:og-H(-18),gunes:og-H(-.833),ogle:og,ikindi:og+H(Math.atan(1/(1+tan(Math.abs(en-g.d))))/r),aksam:og+H(-.833),yatsi:og+H(-17)};
for(const n of ADLAR){const[h,d]=t.vakitler[n].split(':').map(Number);const f=h*60+d-(v[n]*60+T0[n]);(say[n]??=[]).push(f)}}}
console.log(s,ADLAR.map(n=>n+' '+Math.min(...say[n]).toFixed(2)+'..'+Math.max(...say[n]).toFixed(2)).join(' | '))}
