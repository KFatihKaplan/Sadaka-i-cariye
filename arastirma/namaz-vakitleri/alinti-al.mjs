// Alıntıları indirilen sayfalardan KESER (baş ve son sözcükleriyle bulur); Arapça elle yazılmaz.
import { sayfa } from './shamela.mjs';
import { readFileSync, writeFileSync } from 'node:fs';
import { duz } from './metin.mjs';
const sade = (s) => { let o = '', h = []; for (let i = 0; i < s.length; i++) { const c = s[i]; if (/[\u064B-\u065F\u0670\u0640]/.test(c)) continue; o += /[أإآٱ]/.test(c) ? 'ا' : c === 'ى' ? 'ي' : c; h.push(i); } return [o, h]; };
export function kes(m, b, s) { const [o, h] = sade(m); const B = sade(b)[0], X = sade(s)[0]; const i = o.indexOf(B); if (i < 0) throw Error('baş yok: ' + b); const j = o.indexOf(X, i + (B === X ? 0 : B.length)); if (j < 0) throw Error('son yok: ' + s); let e = h[j + X.length - 1] + 1; while (/[\u064B-\u065F\u0670]/.test(m[e] ?? '')) e++; return m.slice(h[i], e); }
const sh = [
 ['bedai-ayet-asil','bedaius-sanai',8183,121,'فهذه الآيات تشتمل','فإنما عرف بالأخبار','Bu ayetler namazların farz oluşunu ve vakitlerin esasını bildirir; başlangıç ve bitiş sınırları haberlerle bilinmiştir.'],
 ['bedai-iki-fecr','bedaius-sanai',8183,121,'والتقييد بالفجر الثاني','يخلف ويعقبه الظلام','Birinci fecir, göğün bir yanında uzayan ve ardından karanlık gelen beyazlıktır; bu yüzden yalancı fecir denir.'],
 ['bedai-ikindi-iki-imam','bedaius-sanai',8183,122,'احدهما - انه صلى العصر','ضرورة','Cibrîl ilk gün ikindiyi gölge bir misli olunca kıldırdı; ikindinin başı ve öğlenin sonu budur.'],
 ['bedai-ikindi-ebu-hanife','bedaius-sanai',8183,122,'فدل الحديث على أن مدة العصر','قاله أبو حنيفة','İşçiler hadisi ikindinin süresinin öğleninkinden kısa olduğunu gösterir; bu da Ebû Hanîfe\'nin dediği gibidir.'],
 ['bedai-nesih','bedaius-sanai',8183,122,'والإجماع منعقد','في الفرع','Öğle ile ikindi vaktinin ayrı olduğunda icmâ vardır; bu ayrıntıda hadis mensuhtur.'],
 ['bedai-ibrad','bedaius-sanai',8183,122,'والإبراد يحصل','في بلادهم','Serinleme, gölge iki misli olunca gerçekleşir.'],
 ['bedai-safak','bedaius-sanai',8183,123,'فعند أبي حنيفة هو البياض','هو الحمرة','Şafak Ebû Hanîfe\'ye göre beyazlık, Ebû Yûsuf, Muhammed ve Şâfiî\'ye göre kızıllıktır.'],
 ['bedai-fikhi-vecih','bedaius-sanai',8183,123,'أن صلاتين تؤديان في أثر الشمس','وهما العشاء والوتر','İki namaz güneşin izinde, iki namaz gün ışığında, ikisi karanlıkta kılınır.'],
 ['hidaye-fecr-cibril','el-hidaye',11820,46,'"أول وقت الفجر إذا طلع','وقت لك ولأمتك"','Sabah vakti ikinci fecirle başlar, güneş doğana kadar sürer; delili Cibrîl\'in imamlığı hadisidir.'],
 ['hidaye-ogle','el-hidaye',11820,46,'"وأول وقت الظهر إذا زالت الشمس','حين زالت الشمس','Öğle, güneş tepe noktasından kayınca başlar.'],
 ['hidaye-ikindi','el-hidaye',11820,46,'"وآخر وقتها عند أبي حنيفة','وقت الزوال','Öğlenin sonu Ebû Hanîfe\'ye göre gölge iki misli, iki öğrencisine göre bir misli olunca; zevâl gölgesi bunun dışındadır.'],
 ['hidaye-ikindi-son','el-hidaye',11820,46,'وأول وقت العصر إذ خرج','تغرب الشمس','İkindi öğlenin çıkmasıyla başlar, güneş batıncaya kadar sürer.'],
 ['hidaye-aksam','el-hidaye',11820,46,'وأول وقت المغرب إذا غربت','يغب الشفق','Akşam güneş batınca başlar, şafak kayboluncaya kadar sürer.'],
 ['hidaye-safak','el-hidaye',11820,46,'ثم الشفق هو البياض','هو الحمرة','Şafak Ebû Hanîfe\'ye göre kızıllıktan sonraki beyazlık, iki öğrencisine göre kızıllıktır.'],
 ['hidaye-yatsi','el-hidaye',11820,47,'وأول وقت العشاء إذا غاب','يطلع الفجر الثاني','Yatsı şafak kaybolunca başlar, ikinci fecre kadar sürer.'],
 ['hidaye-aksam-acele','el-hidaye',11820,48,'"تعجيل المغرب"','لأن تأخيرها مكروه','Akşamı geciktirmeden kılmak müstehaptır.'],
 ['hidaye-ikindi-kerahet','el-hidaye',11820,48,'والمعتبر تغير القرص','والتأخير إليه مكروه','İkindiyi güneşin göz kamaştırmaz hâle gelmesine kadar geciktirmek mekruhtur.'],
 ['hidaye-yatsi-ertele','el-hidaye',11820,48,'والتأخير إلى نصف الليل مباح','انقطع السمر قبله','Yatsıyı gece yarısına ertelemek mübah, ondan sonraya bırakmak mekruhtur.'],
 ['durr-fetva','reddul-muhtar',21613,354,'(إلى بلوغ الظل مثليه','وبه يفتى','(ed-Dürrü\'l-muhtâr) Öğle iki misline kadar sürer; Ebû Hanîfe\'den bir misli de aktarılır, bu iki öğrencisinin görüşüdür. Feyz\'de: Bugün insanların uygulaması ve fetva buna göredir.'],
 ['ibn-abidin-zahir','reddul-muhtar',21613,354,'هذا ظاهر الرواية عن الإمام','بدائع','İbn Âbidîn: İki misli, imamdan gelen esas rivayettir (zâhirü\'r-rivâye); sahih olan odur.'],
 ['ibn-abidin-feyz-itiraz','reddul-muhtar',21613,354,'وما في الفيض من أنه يفتى','على ما فيه','İbn Âbidîn: Feyz\'deki “ikindide ve yatsıda iki imamın görüşüyle fetva verilir” sözü yalnız yatsıda kabul edilebilir.'],
 ['ibn-abidin-uc-derece','reddul-muhtar',21613,354,'أن التفاوت بين الفجرين','بثلاث درج','İki fecir arasında ve kızıl ile beyaz şafak arasında üç derece fark vardır.'],
 ['ibn-abidin-hesap','reddul-muhtar',21613,426,'فينبغي الاعتماد في أوقات الصلاة','كافية في ذلك','Namaz vakitlerinde ve kıblede, güvenilir âlimlerin vakit kitaplarında yazdıklarına ve yaptıkları aletlere dayanmak gerekir; bunlar kesin bilgi vermese de güçlü kanaat verir, o da yeter.'],
 ['ibn-abidin-ihtiyat','reddul-muhtar',21613,354,'أن الاحتياط أن لا يؤخر','بالإجماع','İhtiyat: öğleyi bir misle bırakmamak, ikindiyi iki misil olmadan kılmamaktır; böylece iki namaz da herkese göre vaktinde kılınmış olur.'],
 ['ibn-abidin-iki-kavil','reddul-muhtar',21613,360,'والحاصل أنهما قولان','بالوجوب','Sonuç: ikisi de sahih sayılmış iki görüştür; “vaciptir” diyen görüş ayrıca desteklenir.'],
 ['durr-bulgar-hayir','reddul-muhtar',21613,358,'(وقيل لا)','لعدم سببهما','Bir görüşe göre sebep (vakit) olmadığı için yatsı ve vitirle yükümlü olmazlar.'],
 ['hidaye-mekruh','el-hidaye',11820,50,'"لا تجوز الصلاة عند طلوع','غروبها"','Güneş doğarken, tam tepedeyken ve batarken namaz kılınmaz.'],
 ['hidaye-mekruh-istisna','el-hidaye',11820,50,'إلا عصر يومه','عند الغروب','O günün ikindisi bunun dışındadır.'],
 ['durr-bulgar','reddul-muhtar',21613,357,'(وفاقد وقتهما','فيقدر لهما)','Bulgar gibi yatsı vaktinin oluşmadığı yerde yaşayan yatsı ve vitirle yükümlüdür; onlar için vakit takdir edilir.'],
 ['hadis-tirmizi-149','tirmizi',1435,268,'أمني جبريل عند','هذين الوقتين','Cibrîl hadisi (Tirmizî 149).'],
 ['hadis-tirmizi-hukum','tirmizi',1435,269,'حديث ابن عباس حديث حسن','النبي صلى الله عليه وسلم»','Tirmizî: İbn Abbas hadisi hasendir. Buhârî: Vakitler hakkında en sahih şey Câbir hadisidir.'],
 ['hadis-muslim-614','muslim',1727,1334,'أنه أتاه سائل','بين هذين','Vakitleri soran kişiye iki gün uygulamalı gösterim (Müslim 614).'],
 ['hadis-muslim-2937','muslim',1727,7304,'وما لبثه في الأرض','اقدروا له قدره','Deccâl hadisinden: Bir yıl gibi süren günde vakitleri takdir edin (Müslim 2937).'],
 ['hadis-buhari-535','buhari',1681,895,'أذن مؤذن النبي','فيء التلول','Öğleyi serinliğe bırakma (Buhârî 535).'],
];
const kayitlar = [];
for (const [id, eser, kitap, s, b, x, tr] of sh) { try { const p = await sayfa(kitap, s); const m = kes(p.metin, b, x).replace(/⦗[٠-٩]+⦘\s*/g, ''); kayitlar.push({ id, eser, yer: `c. ${p.cilt}, s. ${p.no}`, url: `https://shamela.ws/book/${kitap}/${s}`, ozgun_metin: m, dil: 'ar', turkce_aktarim: tr, dogrulama: 'Sayfadan betikle kesildi.', notlar: '' }); } catch (e) { console.log('!!', id, e.message); } }
const DY = [
 ['vh-temkin','diyanet-vakit-hesaplama','Sözlük, “Temkin Vakti”','sozluk','Güneşin doğuş, batış vakti ile namaz vakitlerinin','etkili olmaktadır.','https://vakithesaplama.diyanet.gov.tr/sozluk.php'],
 ['dib-19-18','diyanet-imsak-2013','2. madde','basin','Geçmiş İslam âlimlerinin büyük','esas almışlardır.','https://www.diyanet.gov.tr/tr-TR/Kurumsal/Detay/2921/basin-aciklamasi'],
 ['dib-20dk','diyanet-imsak-2013','giriş','basin','Nitekim ülkemizde yayınlanan bazı takvimler','önce vermektedirler.','https://www.diyanet.gov.tr/tr-TR/Kurumsal/Detay/2921/basin-aciklamasi'],
 ['diyk-45-farkli','diyk-45-enlem','4. madde, e bendi','enlem45','bu bölgeler için farklı takdir','görülmeyeceğine','https://kurul.diyanet.gov.tr/tr/fetva/45-enlemin-otesinde-namaz-vakitleri/d681fdc5-924c-4f02-bb74-08dd1c135350'],
 ['dib-1949-19','diyanet-imsak-2013','2. madde','basin','Ancak Başkanlığımız 1982','benimsemiştir.','https://www.diyanet.gov.tr/tr-TR/Kurumsal/Detay/2921/basin-aciklamasi'],
 ['dib-hesap-eski','diyanet-imsak-2013','1. madde','basin','Namaz vakitlerinin hesaplarla belirlenmeye başladığı','hesapla belirlenmektedir.','https://www.diyanet.gov.tr/tr-TR/Kurumsal/Detay/2921/basin-aciklamasi'],
 ['dib-gozlem','diyanet-imsak-2013','7. madde','basin','Buna göre; Başkanlık takvimlerinde','denk gelmektedir.','https://www.diyanet.gov.tr/tr-TR/Kurumsal/Detay/2921/basin-aciklamasi'],
 ['dib-17-18','diyanet-imsak-2013','7. madde','basin','Başkanlık takvimlerinde yatsı vakti için','esas kabul edildiği','https://www.diyanet.gov.tr/tr-TR/Kurumsal/Detay/2921/basin-aciklamasi'],
 ['diyk-ikindi','diyk-ikindi-vakti','“İkindi namazının vakti ne zaman başlar ve ne zaman sona erer?”','ikindifetva','Diyanet İşleri Başkanlığı takviminde asr-ı evvel','esas alınmaktadır.','https://fetva.diyanet.gov.tr/tr/fetva/ikindi-namazinin-vakti-ne-zaman-baslar-ve-ne-zaman-sona-erer-/0193c42d-4d7a-7845-4556-cee1e1d23dd6'],
 ['diyk-45-takdir','diyk-45-enlem','2. madde','enlem45','Bu ölçülerin kısmen veya tamamen oluşmadığı','bir meseledir.','https://kurul.diyanet.gov.tr/tr/fetva/45-enlemin-otesinde-namaz-vakitleri/d681fdc5-924c-4f02-bb74-08dd1c135350'],
 ['diyk-45-62','diyk-45-enlem','4. madde, d bendi','enlem45','62. Enlemin ötesinde','kullanılmasına','https://kurul.diyanet.gov.tr/tr/fetva/45-enlemin-otesinde-namaz-vakitleri/d681fdc5-924c-4f02-bb74-08dd1c135350'],
 ['diyk-45-mucmel','diyk-45-enlem','1. madde','enlem45','Kur’an-ı Kerim’de mücmel olarak','açıklanmıştır.','https://kurul.diyanet.gov.tr/tr/fetva/45-enlemin-otesinde-namaz-vakitleri/d681fdc5-924c-4f02-bb74-08dd1c135350'],
 ['diyk-takvim','diyk-takvim-calismalari','“Namaz Vakitleri ve Takvim Hizmetleri”','takvimcal','Namaz vakitleri, Güneşin görünür hareketine','hesaplanmaktadır.','https://kurul.diyanet.gov.tr/tr/faaliyetler/2020-2025/ibadet-vakitleri-dini-gun-ve-gecelerin-tespiti/namaz-vakitleri-takvim-calismalari'],
 ['diyk-temkin','diyk-aksam-temkin','Cevap bölümü','aksamfetva','Diyanet İşleri Başkanlığınca hazırlanan takvimlerde','temkin uygulanmaktadır.','https://kurul.diyanet.gov.tr/tr/fetva/aksam-ezaninin-yanlislikla-bir-iki-dakika-erken/0193c42d-71bd-7134-2fe7-86cf7af71923'],
 ['vh-sabah-ezani','diyanet-vakit-hesaplama','“Sabah Ezanı”','sabah_ezani','Ramazan ayı dışında ise sabah ezanı','okunmaktadır.','https://vakithesaplama.diyanet.gov.tr/sabah_ezani.php'],
 ['vh-kiyas','diyanet-vakit-hesaplama','“Vakit Kıyaslamaları”, Örnek-1','kiyas','Güneş Adana boylamından','365 gün boyunca sabittir.','https://vakithesaplama.diyanet.gov.tr/vakit_kiyaslamalari.php'],
 ['si-temkin','sorularla-temkin','“Takvimlerde namaz vakitleri için uygulanan temkin vakti”','sorularla','Güneş\'in doğuşu ve batışı hariç, diğer vakitlerdeki','kaldırılmıştır.','https://sorularlaislamiyet.com/takvimlerde-namaz-vakitleri-oruc-icin-uygulanan-temkin-vakti-hakkinda-bilgi-verir-misiniz-diyanetin'],
];
for (const [id, eser, yer, f, b, x, url] of DY) { const t = duz(readFileSync(new URL(`./indirilen/${f}.html`, import.meta.url), 'utf8')); const i = t.indexOf(b), j = t.indexOf(x, i); if (i < 0 || j < 0) { console.log('!!', id, i, j); continue; } kayitlar.push({ id, eser, yer, url, ozgun_metin: t.slice(i, j + x.length), dil: 'tr', turkce_aktarim: '', dogrulama: 'Sayfadan betikle kesildi.', notlar: '' }); }
const ad = readFileSync(new URL('./indirilen/adhanm.js', import.meta.url), 'utf8'); { const i = ad.indexOf("params = new _CalculationParameters[\"default\"]('Turkey'"); const p = ad.slice(i, ad.indexOf('return params', i)); kayitlar.push({ id: 'adhan-turkey', eser: 'adhan-js', yer: 'CalculationMethod.Turkey (sürüm 4.4.4)', url: 'https://cdn.jsdelivr.net/npm/adhan@4.4.4/lib/cjs/CalculationMethod.js', ozgun_metin: "Turkey', 18, 17 […] " + p.match(/sunrise[\s\S]*maghrib: 7/)[0].replace(/\s+/g, ' '), dil: 'en', turkce_aktarim: '', dogrulama: 'Dosyadan betikle kesildi.', notlar: '' }); }
writeFileSync(new URL('./alintilar.json', import.meta.url), JSON.stringify({ kayitlar, bulunamayanlar: ['Temkin dakikalarını tek tek veren resmî Diyanet belgesi', '0,833° ufuk açısını yazan resmî Diyanet belgesi', 'TDV İslâm Ansiklopedisi "Vakit", "Mîkat" maddeleri (403)', 'sunnah.com sayfaları (birkaç istekten sonra 403)'] }, null, 1));
for (const k of kayitlar) console.log(`${k.id} | ${k.yer} | ${k.ozgun_metin}`);
