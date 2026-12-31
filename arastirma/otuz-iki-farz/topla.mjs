// İndirilen shamela sayfalarından ve makale metinlerinden alıntıları keser, alintilar.json ve hadisler.json yazar.
// Arapça elle yazılmaz: yalnız kesim noktaları (harekesiz) verilir, metin sayfadan kopyalanır.
import { readFileSync, writeFileSync } from 'node:fs';
import { sayfa } from './shamela.mjs';
const H = /[\u064B-\u0652\u0670\u0640]/;
async function kes(kitap, s, bas, son) {
  const p = await sayfa(kitap, s); const c = [...p.metin]; let d = ''; const h = [];
  c.forEach((x, j) => { if (!H.test(x)) { for (const y of x) { d += y; h.push(j); } } });
  const i = d.indexOf(bas); if (i < 0) throw new Error(`baş yok ${kitap}/${s}: ${bas}`);
  const k = d.indexOf(son, i); if (k < 0) throw new Error(`son yok ${kitap}/${s}: ${son}`);
  const bitis = k + son.length; return c.slice(h[i], bitis < h.length ? h[bitis] : c.length).join('').replace(/\s*\([٠-٩]+\)/g, '').trim();
}
// [id, eser, yer, kitap, [[sayfa, baş, son], ...], türkçe aktarım, not]
const A = [
 ['hidaye-abdest','el-hidaye','c. 1, s. 15',11820,[[11,'ففرض الطهارة','بهذا النص']],'Abdestin farzı üç uzvu yıkamak ve başı mesh etmektir; dayanağı Mâide 6.'],
 ['hidaye-bas','el-hidaye','c. 1, s. 15',11820,[[11,'والمفروض في مسح الرأس','فالتحق بيانا به']],'Başta farz olan ölçü perçem kadar, yani başın dörtte biridir; Mugîre hadisi ayetin kapalı yerini açıklar.'],
 ['hidaye-gusul','el-hidaye','c. 1, s. 19',11820,[[17,'وفرض الغسل','وغسل سائر البدن'],[17,'ولنا قوله تعالى','بتطهير جميع البدن']],'Guslün farzı ağzı çalkalamak, burna su çekmek ve bütün bedeni yıkamaktır; ayet bütün bedeni temizlemeyi emreder.'],
 ['hidaye-teyemmum','el-hidaye','c. 1, s. 27',11820,[[28,'والتيمم ضربتان','إلى المرفقين']],'Teyemmüm iki vuruştur: biriyle yüz, öbürüyle dirseklere kadar kollar mesh edilir.'],
 ['hidaye-teyemmum-niyet','el-hidaye','c. 1, s. 28',11820,[[29,'والنية فرض في التيمم','والنية فرض في التيمم'],[29,'ولنا أنه ينبئ عن القصد','فلا يتحقق دونه']],'Teyemmümde niyet farzdır; “teyemmüm” kelimesi zaten kastetmeyi bildirir.'],
 ['hidaye-sart-temizlik','el-hidaye','c. 1, s. 45',11820,[[55,'يجب على المصلي','المائدة: ٦]']],'Namaz kılan önce hadesten ve necasetten temizlenir (Müddessir 4, Mâide 6).'],
 ['hidaye-sart-setr','el-hidaye','c. 1, s. 45',11820,[[55,'ويستر عورته','عند كل صلاة']],'Avret yerini örter (A‘râf 31).'],
 ['hidaye-sart-niyet','el-hidaye','c. 1, s. 46',11820,[[56,'وينوي الصلاة التي','الأعمال بالنيات'],[56,'والنية هي الإرادة','أي صلاة يصلي']],'Kılacağı namaza niyet eder; niyet, hangi namazı kıldığını kalben bilmektir.'],
 ['hidaye-sart-kible','el-hidaye','c. 1, s. 47',11820,[[57,'ويستقبل القبلة','البقرة: ١٤٤]']],'Kıbleye döner (Bakara 144).'],
 ['hidaye-alti-farz','el-hidaye','c. 1, s. 47',11820,[[58,'فرائض الصلاة ستة','فقد تمت صلاتك']],'Namazın farzları altıdır: iftitah tekbiri, kıyam, kıraat, rükû, secde, teşehhüt miktarı son oturuş; her birinin delili.'],
 ['hidaye-tahrime-sart','el-hidaye','c. 1, s. 48',11820,[[59,'وهو شرط عندنا','خلافا للشافعي']],'İftitah tekbiri bizde (Hanefîlerde) şarttır, Şâfiî buna katılmaz.'],
 ['hidaye-fatiha','el-hidaye','c. 1, s. 50',11820,[[61,'فقراءة الفاتحة لا تتعين','ركنا عندنا'],[61,'والزيادة عليه بخبر الواحد','فقلنا بوجوبهما']],'Fâtiha bizde rükün değildir; tek kanaldan gelen haber ayete ekleme yapmaz ama amel gerektirir, bu yüzden vaciptir.'],
 ['hidaye-zekat','el-hidaye','c. 1, s. 95',11820,[[133,'أما الوجوب فلقوله','لأنه لا شبهة فيه']],'Zekâtın farzlığı Bakara 43, hadis ve ümmetin icmâı ile sabittir.'],
 ['hidaye-oruc','el-hidaye','c. 1, s. 116',11820,[[167,'اعلم أن صوم رمضان','انعقد الإجماع']],'Ramazan orucu farzdır (Bakara 183); farzlığında icmâ vardır.'],
 ['hidaye-hac','el-hidaye','c. 1, s. 132',11820,[[187,'وهو فريضة محكمة','الا مرة واحدة']],'Hac, Âl-i İmrân 97 ile sabit kesin bir farzdır; ömürde bir kez gerekir.'],
 ['kasani-namaz','bedaius-sanai','c. 1, s. 89',8183,[[88,'أما فرضيتها فثابتة','فرضا مؤقتا']],'Namazın farzlığı Kitap, sünnet, icmâ ve akılla sabittir.'],
 ['kasani-vakit','bedaius-sanai','c. 1, s. 121',8183,[[120,'الوقت لأن الوقت','قبل وقته']],'Vakit, namazın hem sebebi hem şartıdır (Nisâ 103); farz, vaktinden önce kılınamaz.'],
 ['kasani-rukun-sart','bedaius-sanai','c. 1, s. 105',8183,[[104,'كل ما يدوم من ابتداء','فهو ركن']],'Namazın başından sonuna kadar süren şey şart, bitip yerini başkasına bırakan şey rükündür.'],
 ['kasani-alti-rukun','bedaius-sanai','c. 1, s. 113',8183,[[112,'(ومنها) الانتقال','دون الباقيتين']],'Rükünden rükne geçiş de rükün anlamındadır; bu altı rüknün ilk dördü asıl rükünlerdir, son ikisi değil.','Kâsânî’nin altısı: kıyam, rükû, secde, kıraat, son oturuş, geçiş. İftitah tekbiri bu altıda yok; onu şart sayar.'],
 ['serahsi-farz','usulus-serahsi','c. 1, s. 110',6301,[[102,'هذه المشروعات تنقسم','أو الإجماع']],'İbadetler dört kısımdır: farz, vacip, sünnet, nafile. Farz, dinin ölçüsünü belirlediği, arttırıp eksiltmeye kapalı, kesin delille sabit olandır.'],
 ['serahsi-farz-hukmu','usulus-serahsi','c. 1, s. 111',6301,[[103,'أنه موجب للعلم','للاعتقاد']],'Farz hem inanmayı hem yapmayı gerektirir; inkâr eden dinden çıkar, yapmayan ise günahkâr olur.'],
 ['serahsi-kolaylik','usulus-serahsi','c. 1, s. 110',6301,[[102,'وفي هذا الاسم','علينا أداؤه']],'“Farz” adında hem titizlikle korumaya hem kolaylığa işaret vardır; yerine getirmesi zor gelmesin diye ölçülü ve sonludur.'],
 ['serahsi-vacip','usulus-serahsi','c. 1, s. 112',6301,[[104,'وهذا نحو تعيين قراءة','والوتر'],[104,'أنه لا يكفر جاحده','موجب للعمل']],'Fâtiha, ta‘dîl-i erkân, vitir gibi: vacibi inkâr eden dinden çıkmaz, çünkü delili kesin bilgi vermez; ama yapılması gerekir.'],
 ['serahsi-sunnet','usulus-serahsi','c. 1, s. 114',6301,[[106,'حكم السنة هو الاتباع','هو الاتباع'],[106,'السنة سنتان','لا بأس به']],'Sünnetin hükmü ona uymaktır. İki türlüdür: tutulması hidayet, bırakılması yanlış olan; tutulması güzel, bırakılmasında sakınca olmayan.'],
 ['serahsi-nafile','usulus-serahsi','c. 1, s. 115',6301,[[107,'أنه يثاب على فعله','على تركه']],'Nafileyi yapan sevap alır, bırakan ceza görmez.'],
 ['serahsi-tadil','usulus-serahsi','c. 1, s. 113',6301,[[105,'أصل الركوع والسجود','بخبر الواحد']],'Rükû ve secdenin aslı ayetle, ta‘dîl-i erkân ise tek kanallı hadisle sabittir.'],
 ['nur-abdest','nurul-izah','s. 20',12117,[[14,'أركان الوضوء أربعة','مسح ربع رأسه']],'Abdestin rükünleri, yani farzları dörttür.'],
 ['nur-gusul','nurul-izah','s. 28',12117,[[31,'يفترض في الاغتسال','والفرج الخارج']],'Gusülde on bir şey farzdır: ağız, burun, bedeni bir kez yıkamak ve bunun ayrıntıları.'],
 ['nur-teyemmum-sart','nurul-izah','s. 32',12117,[[37,'يصح التيمم بشروط ثمانية','النية']],'Teyemmüm sekiz şartla geçerli olur; ilki niyettir.'],
 ['nur-teyemmum-rukun','nurul-izah','s. 33',12117,[[38,'السادس: أن يكون','الكفين'],[38,'وركناه مسح','والوجه']],'İki vuruş şarttır; rüknü ise kolları ve yüzü mesh etmektir.'],
 ['nur-yirmi-yedi','nurul-izah','s. 50-51',12117,[[58,'لابد لصحة الصلاة','الطهارة من الحدث'],[58,'وستر العورة','وستر العورة'],[58,'واستقبال القبلة','واستقبال القبلة'],[58,'والوقت','والنية'],[58,'والتحريمة','والتحريمة'],[59,'والقيام في غير','والقراءة']],'Namazın geçerli olması için yirmi yedi şey gerekir: hadesten temizlik, örtünme, kıble, vakit, niyet, iftitah tekbiri, kıyam, kıraat…'],
 ['nur-dort-rukun','nurul-izah','s. 52',12117,[[60,'والأركان من المذكورات','مقدار التشهد']],'Bunların dördü rükündür: kıyam, kıraat, rükû, secde. Son oturuşun da rükün olduğu söylenmiştir.'],
 ['ibn-kesir-iman','ibn-kesir','c. 1, s. 736',8473,[[785,'فالمؤمنون يؤمنون','عباد الله المرسلين والأنبياء']],'Müminler Allah’ın bir olduğuna inanır; bütün peygamberleri ve indirilen kitapları doğrular.'],
 ['ibn-kesir-136','ibn-kesir','c. 2, s. 434',8473,[[1216,'يأمر الله تعالى عباده المؤمنين','والاستمرار عليه']],'Allah müminlere imanın bütün esaslarını benimsemeyi ve bunda sebat etmeyi emreder.'],
 ['fikhul-ekber-alti','el-fikhul-ekber','s. 5-9',6388,[[1,'أصل التوحيد','آمنت بالله'],[2,'وملائكته','ورسله'],[3,'والبعث بعد الموت','من الله تعالى']],'İnancın temeli: “Allah’a, meleklerine, kitaplarına, peygamberlerine, öldükten sonra dirilmeye, kaderin iyisi ve kötüsüyle Allah’tan olduğuna inandım” demek.','Metin Shamela’da dört kısa sayfaya bölünmüştür (book/6388/1-4); eser Ebû Hanîfe’ye nispet edilir.'],
];
const alintilar = [];
for (const [id, eser, yer, kitap, parca, tr, not] of A) {
  const m = []; for (const p of parca) m.push(await kes(kitap, ...p));
  alintilar.push({ id, eser, yer, url: `https://shamela.ws/book/${kitap}/${parca[0][0]}`, ozgun_metin: m.join(' […] '), turkce_aktarim: tr, dogrulama: 'sayfadan betikle kopyalandı', notlar: not ?? '' });
}
const T = (id, eser, yer, url, dosya, bas, son) => {
  const t = readFileSync(new URL(`./indirilen/${dosya}.txt`, import.meta.url), 'utf8').replace(/\s+/g, ' ');
  const i = t.indexOf(bas), k = t.indexOf(son, i); if (i < 0 || k < 0) throw new Error('makale: ' + id);
  alintilar.push({ id, eser, yer, url, ozgun_metin: t.slice(i, k + son.length), turkce_aktarim: '', dogrulama: 'PDF metninden betikle kopyalandı', notlar: '', dil: 'tr' });
};
const S = 'https://dergipark.org.tr/tr/download/article-file/593607';
T('sengun-tanim','sengun-otuz-iki-farz-2018','s. 9',S,'sengun','Otuz iki farz; İslâm’ın beş şartı','oluşmaktadır.');
T('sengun-mechul','sengun-otuz-iki-farz-2018','s. 10',S,'sengun','Otuz iki ve elli dört farz meselesinin tarih','meçhulümüzdür.');
T('sengun-ezber','sengun-otuz-iki-farz-2018','s. 7',S,'sengun','İslâm’ın şer’î, fıkhî ve ahlâkî esaslarını','bir hayli fazladır.');
T('sengun-54','sengun-otuz-iki-farz-2018','s. 9',S,'sengun','elli dört farz ise; yine temelleri','esaslardır.');
T('sengun-evlilik','sengun-otuz-iki-farz-2018','s. 7',S,'sengun','bir zamanlar evlenecek erkeklere','derecede önemli olan');
T('kablander-genel','kablander-elli-dort-farz-2024','s. 384','https://dergipark.org.tr/tr/download/article-file/3890692','dp-3890692','İslâm geleneğinde bir Müslümanın inanması','hazırlanmıştır');
T('kablander-hasan','kablander-elli-dort-farz-2024','s. 384','https://dergipark.org.tr/tr/download/article-file/3890692','dp-3890692','Hasan-ı Basrî’den rivayetle oluşturulan Elli Dört Farz’ı onun','görüş olacağıdır');
T('arpagus-kolay','arpagus-ilmihal-2002','s. 40','https://dergipark.org.tr/tr/download/article-file/162631','dp-162631','otuz iki farz ile elli dört farz isimleri altında öğrenmeyi','etmiş');
writeFileSync(new URL('./alintilar.json', import.meta.url), JSON.stringify({ kayitlar: alintilar, bulunamayanlar: ['TDV İslâm Ansiklopedisi: site otomatik isteği engelliyor (403), açılmadı.', '32’li sayımı ilk kimin yaptığı: Şengün 2018 bilinmediğini söylüyor.'] }, null, 2));

const hadisler = [
 { id: 'cibril-hadisi-muslim-8', ozgun_metin: `${await kes(1727, 62, 'وقال: يا محمد! أخبرني عن الإسلام', 'خيره وشره')}" […] ${await kes(1727, 62, 'فإنه جبريل', 'يعلمكم دينكم')}`, url: 'https://shamela.ws/book/1727/62' },
 { id: 'temizliksiz-namaz-muslim-224', ozgun_metin: await kes(1727, 484, 'لا تقبل صلاة', 'من غلول'), url: 'https://shamela.ws/book/1727/484' },
 { id: 'namazin-anahtari-ebu-davud-61', ozgun_metin: await kes(117359, 175, 'مفتاح الصلاة', 'التسليم'), url: 'https://shamela.ws/book/117359/175' },
 { id: 'peygamberin-guslu-buhari-259', ozgun_metin: await kes(1681, 450, 'صببت للنبي', 'فغسل قدميه'), url: 'https://shamela.ws/book/1681/450' },
];
writeFileSync(new URL('./hadisler.json', import.meta.url), JSON.stringify({ kayitlar: hadisler }, null, 2));
for (const k of [...alintilar, ...hadisler]) console.log(k.id, '|', k.ozgun_metin.slice(0, 700));
