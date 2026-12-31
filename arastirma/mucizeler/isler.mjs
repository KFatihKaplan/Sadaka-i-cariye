import { writeFileSync } from 'node:fs';
const url='http://localhost:4321/kelam/mucizeler/', D='arastirma/mucizeler/goruntuler/';
const on=(t,m)=>`localStorage.setItem('gorunum-tasarim','${t}');localStorage.setItem('gorunum-tema','${m}')`;
const git=(sec,ek='')=>`${ek}document.documentElement.style.scrollBehavior='auto';document.querySelector('${sec}').scrollIntoView();window.scrollBy(0,-10)`;
const tik=(g)=>`document.querySelector('[data-grup="${g}"]').click();`;
const olc=`document.title`;
const i=[];
for(const t of ['a','b'])for(const m of ['acik','koyu'])for(const [w,ad] of [[390,'tel'],[1280,'masa']]){
  const o={url,genislik:w,yukseklik:w===390?1900:1500,olcek:1,mobil:w===390,onBetik:on(t,m)};
  i.push({...o,cikti:`${D}${t}-${m}-${ad}-gorsel.png`,sonBetik:git('[data-mucize-kartlari]')});
  i.push({...o,cikti:`${D}${t}-${m}-${ad}-filtre.png`,sonBetik:git('[data-mucize-kartlari]',tik(m==='acik'?'uydurma':'zayif'))});
}
const o={url,olcek:1,onBetik:on('a','acik')};
i.push({...o,genislik:360,yukseklik:1400,mobil:true,cikti:D+'tasma-360.png',sonBetik:"const f=[...document.querySelectorAll('main *')].filter(e=>e.getBoundingClientRect().right>document.documentElement.clientWidth+1).length;document.body.insertAdjacentHTML('afterbegin','<h1>genislik '+document.documentElement.scrollWidth+'/'+document.documentElement.clientWidth+' tasan '+f+'</h1>');window.scrollTo(0,0)"});
for(const [ad,s] of [['ust','h1'],['aciklama','#aciklama'],['delil','#delil'],['hikmet','#hikmet'],['itiraz','#itiraz'],['derin','#derin'],['kaynaklar','.kaynaklar']])i.push({...o,genislik:1280,yukseklik:1800,cikti:`${D}masa-${ad}.png`,sonBetik:git(s)});
writeFileSync('arastirma/mucizeler/isler.json',JSON.stringify(i));
