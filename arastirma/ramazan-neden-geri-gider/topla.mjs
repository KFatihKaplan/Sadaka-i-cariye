// İndirilen sayfalardan alıntıları keser, alintilar.json + hadisler.json + tarihler.json üretir. Arapça elle yazılmaz:
// aşağıdaki kısa harekesiz ibareler yalnız kesim yerini bulmak içindir.
import {readFileSync,writeFileSync} from 'node:fs';import {dirname,join} from 'node:path';import {fileURLToPath} from 'node:url';
import {sayfa} from './shamela.mjs';import {duz} from './metin.mjs';
const D=dirname(fileURLToPath(import.meta.url)),I=(f)=>join(D,'indirilen',f);
const H=/[\u064B-\u065F\u0670]/;
function kes(metin,bas,son){const m=[...metin],ix=[];let c='';m.forEach((x,i)=>{if(!H.test(x)){for(const _ of x){c+=_;ix.push(i)}}});
 const a=c.indexOf(bas);if(a<0)throw Error('baş yok: '+bas);const b=c.indexOf(son,a);if(b<0)throw Error('son yok: '+son);
 let e=ix[b+son.length-1]+1;while(H.test(m[e]??''))e++;return m.slice(ix[a],e).join('').replace(/\s+/g,' ').trim()}
const T=[
 ['cessas-on-bir-gun','cessas',7370,2284,'واختلفت السنة الشمسية والقمرية في الكسر','أحد عشر يوما بالتقريب','İki yıl arasındaki fark yaklaşık on bir gündür.'],
 ['cessas-on-iki-ay','cessas',7370,2284,'أن عدة شهور السنة اثنا عشر شهرا لا زيادة فيها','وإما أن تكون ثلاثين','Yılın ayları on ikidir; bunlar 29 ya da 30 günlük kamerî aylardır.'],
 ['cessas-kebise-iptal','cessas',7370,2284,'وأبطل به الكبيسة','في بعض السنة','Ayet, bazı yılları on üç aya çıkaran eklemeyi geçersiz kıldı.'],
 ['cessas-mevsimler','cessas',7370,2284,'لما علم تبارك وتعالى من تعلق مصالح','بالمصلحة في ذلك','Oruç kâh baharda, kâh yazda, güzde ve kışta olur; Allah bundaki faydayı bildiği için.'],
 ['cessas-nesi','cessas',7370,2286,'ومراد الله تعالى ذكره النسيء','في غير زمانه','Nesî, Arapların ayları geciktirmesidir; hac vaktinin dışına düşüyordu.'],
 ['razi-fasildan-fasila','razi',23635,2769,'والسنة القمرية أقل من السنة الشمسية','وفي الصيف أخرى','Ay yılı güneş yılından kısadır; bu eksiklik yüzünden kamerî aylar mevsimden mevsime geçer.'],
 ['razi-kamer-yili','razi',23635,2769,'اعلم أن السنة عند العرب','هذه الآية','Araplarda yıl on iki kamerî aydır; delili bu ayettir.'],
 ['razi-on-uc-ay','razi',23635,2769,'واعلم أن السنة الشمسية لما كانت زائدة','لا أقل ولا أزيد','Farkı biriktirip bir yılı on üç ay yaptılar; Allah bunu reddetti.'],
 ['razi-ticaret','razi',23635,2769,'فهذا النسيء وإن كان سببا','تغير حكم الله تعالى','Nesî dünyevî fayda sağlasa da Allah’ın hükmünü değiştiriyordu.'],
 ['razi-dunya-maslahati','razi',23635,2774,'أن بناء العبادات على السنة','رعاية مصالح الدنيا','İbadetleri ay yılına bağlamak dünya işlerini aksatır; güneş yılına bağlamak onları gözetir.'],
 ['kurtubi-aylar','kurtubi',20855,3075,'هذه الآية تدل على أن الواجب تعليق الأحكام','التي تعرفها العرب','İbadetler Arapların bildiği ay ve yıllara bağlanır.'],
 ['kurtubi-nesi-geciktirme','kurtubi',20855,3079,'فيقولون: أنسئنا شهرا','فيحل لهم المحرم','“Bize bir ay ertele” derlerdi; Muharrem’in haramlığı Safer’e kaydırılırdı.'],
 ['kurtubi-ramazan-adi','kurtubi',20855,763,'إنهم لما نقلوا أسماء الشهور','فسمي بذلك','Ayların adlarını o sıradaki zamana göre koydular; bu ay sıcak günlere rastladı.'],
 ['kurtubi-ramazan-gunahlari-yakar','kurtubi',20855,763,'وقيل: إنما سمي رمضان','بالأعمال الصالحة','Günahları yaktığı için bu adı aldığı da söylenmiştir.'],
 ['ibn-kesir-ay-adlari','ibn-kesir',8473,1946,'إذ كانت شهورهم منوطة بالأهلة','في البرد','Ayları hilale bağlıydı ve dönmeleri kaçınılmazdı; adı ilk konduğunda soğuğa rastlamış olmalı.'],
 ['ibn-kesir-ramazan-adi','ibn-kesir',8473,1946,'ورمضان: من شدة الرمضاء','وهو الحر','Ramazan, şiddetli sıcak anlamındaki ramdâdandır.'],
 ['ibn-kesir-gunes-ay','ibn-kesir',8473,2047,'فبالشمس تعرف الأيام','الشهور والأعوام','Günler güneşle, aylar ve yıllar ayın seyriyle bilinir.'],
 ['ibn-kesir-uc-yuz-dokuz','ibn-kesir',8473,2560,'وأنه كان مقداره ثلاثمائة','ثلاث سنين','309 ay yılı, 300 güneş yılıdır; her yüz yılda fark üç yıldır.'],
 ['ibn-kesir-katade-itiraz','ibn-kesir',8473,2560,'وقال قتادة في قوله','هذا قول أهل الكتاب','Katâde bu sözü Ehl-i kitabın sözü sayar.'],
 ['ibn-kesir-istidare','ibn-kesir',8473,1945,'تقرير منه','ولا نسيء ولا تبديل','Hadis, işin başta konduğu hâl üzere, eklemesiz ve ertelemesiz sabitlenmesidir.'],
 ['taberi-hilal','taberi',7798,1931,'فجعلها لصوم المسلمين','ومحل دينهم','Hilalleri oruç, bayram, hac, iddet ve borç vadesi için kıldı.'],
 ['taberi-soru','taberi',7798,1931,'ذكر أن رسول الله ﷺ سئل عن زيادة','فيما سألوا عنه','Hz. Peygamber’e hilallerin artıp eksilmesi soruldu, ayet buna cevap olarak indi.'],
 ['taberi-nesi-ibn-abbas','taberi',7798,7827,'قال: فهو المحرم، كان يحرم عاما','فعاب الله ذلك','Muharrem bir yıl haram sayılır, bir yıl sayılmazdı; Allah bunu ayıpladı.'],
 ['hidaye-hilal','el-hidaye',11820,169,'وينبغي للناس أن يلتمسوا الهلال','ثلاثين يوما ثم صاموا','Şaban’ın 29’unda hilale bakılır; görülürse oruç tutulur, görülmezse Şaban otuza tamamlanır.'],
 ['ibn-abidin-hesap','reddul-muhtar',21613,1043,'ولا عبرة بقول المؤقتين','على المذهب','Mezhepte esas alınan görüşe göre hesapçıların sözüne itibar edilmez.'],
 ['ibn-abidin-subki','reddul-muhtar',21613,1043,'وللإمام السبكي الشافعي تأليف','لأن الحساب قطعي','Sübkî, hesap kesin olduğu için hesapçıların sözüne dayanmaya meyletmiştir.'],
 ['ibn-abidin-subki-red','reddul-muhtar',21613,1043,'قلت ما قاله السبكي رده','في شرحي المنهاج','Sübkî’nin görüşünü kendi mezhebinin sonraki âlimleri reddetmiştir.'],
 ['ibn-abidin-hadis','reddul-muhtar',21613,1043,'أن الشارع لم يعتمد الحساب','ولا نحسب','Şâri hesaba dayanmamış, “hesap yapmayız” sözüyle onu bütünüyle geçersiz saymıştır.'],
 ['ibn-abidin-metali','reddul-muhtar',21613,1049,'(واختلاف المطالع','ظاهر (المذهب)','Hilalin doğuş yerlerinin farklı olması mezhebin zahirine göre dikkate alınmaz.'],
 ['kurtubi-ay-herkese-acik','kurtubi',20855,762,'والشهر مشتق من الإشهار','على أحد يريده','“Şehr” (ay), herkese açık olmaktan gelir; isteyen kimsenin onu bilmesi zor değildir.'],
 ['ibn-kesir-2-185','ibn-kesir',8473,552,'هذا إيجاب','لا محالة','Ramazan hilaline mukim ve sağlıklı olarak yetişenin oruç tutması kesin olarak gerekir.'],
];
const kayitlar=[];
for(const [id,eser,k,s,b,e,tr] of T){const p=await sayfa(k,s);try{kayitlar.push({id,eser,yer:`c. ${p.cilt}, s. ${p.no}`,url:`https://shamela.ws/book/${k}/${s}`,ozgun_metin:kes(p.metin,b,e),turkce_aktarim:tr,dogrulama:'sayfadan betikle kesildi',notlar:''})}catch(x){console.log('!!',id,x.message)}}
const N='https://eclipse.gsfc.nasa.gov/SEhelp/calendars.html',U='https://aa.usno.navy.mil/faq/islamic',V='https://vakithesaplama.diyanet.gov.tr/';
const W=[
 ['nasa-gunes-yili','doggett-takvimler','böl. 1.1 (Astronomical Bases of Calendars)',N,'nasa-cal.html','The tropical year is defined as','cycle of the seasons.','en'],
 ['nasa-gunes-yili-sayi','doggett-takvimler','böl. 1.1, denklem 1.1-1 (tropik yılın uzunluğu, gün)',N,'nasa-cal.html','365.2421896698','365.2421896698','en'],
 ['nasa-ay-yili','doggett-takvimler','böl. 1.1',N,'nasa-cal.html','For convenience it is common','354.36707 days.','en'],
 ['nasa-kayma','doggett-takvimler','böl. 1.1',N,'nasa-cal.html','A lunar calendar , such as','Gregorian calendar.','en'],
 ['nasa-ay-gunes','doggett-takvimler','böl. 1.1',N,'nasa-cal.html','The third type of calendar','tropical year.','en'],
 ['nasa-otuz-uc','doggett-takvimler','böl. 4 (The Islamic Calendar)',N,'nasa-cal.html','The Islamic calendar is a purely lunar','about 33 years.','en'],
 ['nasa-iki-saniye','doggett-takvimler','böl. 4',N,'nasa-cal.html','The mean length of the month of the thirty-year','synodic period of the Moon.','en'],
 ['usno-on-bir','usno-islam-takvimi','The Islamic Calendar',U,'usno-moon.html','Since 12 lunar months are','about this amount.','en'],
 ['diyanet-gorulebilirlik','diyanet-vakit-hesaplama','Hicri Takvim Farkı, Soru-1',V+'hicri_farki.php','hicri_farki.html','Diyanet İşleri Başkanlığı tarafından yapılan hesaplamalarda','hazırlanmaktadır.','tr'],
 ['diyanet-metali','diyanet-vakit-hesaplama','Hicri Takvim Farkı, Soru-1',V+'hicri_farki.php','hicri_farki.html','Bazı İslam ülkeleri ise','dikkate almaktadırlar.','tr'],
 ['diyanet-ulkeler','diyanet-vakit-hesaplama','Hicri Takvim Farkı, Soru-1',V+'hicri_farki.php','hicri_farki.html','Bu tür ictihat','zarar vermez.','tr'],
];
for(const [id,eser,yer,url,f,b,e,dil] of W){const t=duz(I(f));const a=t.indexOf(b),z=t.indexOf(e,a);if(a<0||z<0){console.log('!!',id,a,z);continue}
 kayitlar.push({id,eser,yer,url,ozgun_metin:t.slice(a,z+e.length).replace(/ ([,.])/g,'$1'),dil,turkce_aktarim:'',dogrulama:'sayfadan betikle kesildi',notlar:''})}
// Tarihler
const AY={OCAK:1,'ŞUBAT':2,MART:3,'NİSAN':4,MAYIS:5,'HAZİRAN':6,TEMMUZ:7,'AĞUSTOS':8,'EYLÜL':9,'EKİM':10,KASIM:11,ARALIK:12},GUN=['PAZAR','PAZARTESİ','SALI','ÇARŞAMBA','PERŞEMBE','CUMA','CUMARTESİ'];
const tarihler=[];const S=[...[2022,2023,2024,2025,2026].map(y=>[`dg${y}.html`,`${V}dinigunler.php?yil=${y}`]),...[154,185,186,187,188,189,190,191,192].map(i=>[`ic${i}.html`,`${V}icerik.php?icerik=${i}`])];
for(const [f,url] of S){for(const m of duz(I(f)).matchAll(/0?1 RAMAZAN (\d{4}) (\d\d) (\S+?) ?- ?(\d{4}) (\S+) RAMAZAN BAŞLANGICI/g)){const tarih=`${m[4]}-${String(AY[m[3]]).padStart(2,'0')}-${m[2]}`;const g=GUN[new Date(tarih+'T00:00Z').getUTCDay()];tarihler.push({hicri:+m[1],tarih,kaynakUrl:url});if(g!==m[5])console.log('!! gün uyuşmuyor',m[0],g)}}
tarihler.forEach((t,i)=>{if(i){const p=tarihler[i-1];const g=(new Date(t.tarih)-new Date(p.tarih))/864e5;const [y,a,d]=p.tarih.split('-');t.fark=Math.round((new Date(`${+y+1}-${a}-${d}`)-new Date(t.tarih))/864e5);if(t.hicri!==p.hicri+1||g<354||g>355)console.log('!! ardışık değil',t,g)}});
console.log(tarihler.map(t=>`${t.hicri} ${t.tarih} -${t.fark}`).join('\n'));
// Hadisler
const hadisler=[];const HD=[['hilali-gorunce-buhari-1909',3048,'صوموا لرؤيته','شعبان ثلاثين'],['ay-yirmi-dokuz-buhari-1907',3046,'الشهر تسع وعشرون','العدة ثلاثين'],['ummi-ummet-ay-buhari-1913',3054,'إنا أمة أمية','ومرة ثلاثين'],['zaman-dondu-buhari-4406',6442,'الزمان قد استدار','جمادى وشعبان']];
for(const [id,s,b,e] of HD){const p=await sayfa(1681,s);hadisler.push({id,eser:'buhari',numara:id.split('-').pop(),bolum:p.baslik,cilt_sayfa:`c. ${p.cilt}, s. ${p.no}`,url:`https://shamela.ws/book/1681/${s}`,ozgun_metin:kes(p.metin,b,e),dogrulama:'shamela Sultâniyye nüshasından betikle kesildi; sunnah.com 403'})}
writeFileSync(join(D,'alintilar.json'),JSON.stringify({kayitlar,bulunamayanlar:['TDV İslâm Ansiklopedisi (takvim, nesî, ramazan maddeleri): site otomatik isteğe 403 döndü','Britannica: 403','sunnah.com: 403','Diyanet 2015-2021 Ramazan başlangıçları: yıl sayfaları boş geldi, sorgu formu sonuç vermedi']},null,1));
writeFileSync(join(D,'hadisler.json'),JSON.stringify({kayitlar:hadisler},null,1));writeFileSync(join(D,'tarihler.json'),JSON.stringify(tarihler,null,1));
for(const k of [...kayitlar,...hadisler])console.log(`\n${k.id} ${k.yer??k.bolum}\n  ${k.ozgun_metin}`);
