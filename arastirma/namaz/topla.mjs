// Alıntıları indirilen sayfalardan ayıklayıp alintilar.json ve hadisler.json dosyalarına yazar.
// Buradaki Arapça parçalar yalnız ARAMA İŞARETİDİR (nereden nereye kesileceği); metin sayfadan harekeleriyle kopyalanır.
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { sayfa } from './shamela.mjs';
import { hadis } from './ayikla.mjs';
const B = dirname(fileURLToPath(import.meta.url));
const HAREKE = /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640\u200c-\u200f]/;
const esit = (c) => ('أإآٱ'.includes(c) ? 'ا' : c === 'ى' ? 'ي' : c);
/** Harekesiz arama: başlangıç işaretinden bitiş işaretinin sonuna kadar özgün metni keser. */
function kes(metin, bas, son) {
  const h = [], yer = [];
  [...metin].reduce((i, c) => { if (!HAREKE.test(c)) { h.push(esit(c)); yer.push(i); } return i + c.length; }, 0);
  const duz = h.join(''); const sade = (s) => [...s].filter((c) => !HAREKE.test(c)).map(esit).join('');
  const a = duz.indexOf(sade(bas)); if (a < 0) throw new Error('Başlangıç yok: ' + bas);
  const z = duz.indexOf(sade(son), a); if (z < 0) throw new Error('Bitiş yok: ' + son);
  const uc = z + sade(son).length; return metin.slice(yer[a], uc < yer.length ? yer[uc] : metin.length).trim();
}
const AL = [
  // id, eser, kitap, sayfa, başlangıç, bitiş, Türkçe aktarım
  ['mugni-icma', 'el-mugni', 8463, 265, 'وأما الإجماع فقد', 'في اليوم والليلة', 'Ümmet, bir gün ve gecede beş vakit namazın farz olduğunda icmâ etmiştir.'],
  ['mugni-kitap-sunnet', 'el-mugni', 8463, 265, 'وهي واجبة بالكتاب', 'والإجماع', 'Namaz Kitap, sünnet ve icmâ ile farzdır.'],
  ['taberi-4-103', 'taberi', 7798, 5017, 'إنما هو كانت على المؤمنين فرضا', 'فبين ذلك لهم', 'Namaz müminlere farzdır; Allah onun eda vaktini belirlemiş ve bunu onlara açıklamıştır.'],
  ['taberi-4-103-zeyd', 'taberi', 7798, 5016, 'كلما مضى وقت', 'جاء وقت آخر', 'Zeyd b. Eslem: Bir vakit geçtikçe başka bir vakit gelir.'],
  ['ibn-kesir-17-78', 'ibn-kesir', 8473, 2513, 'فعلى هذا تكون هذه الآية', 'يعني: صلاة الفجر', 'Buna göre ayet beş vakti kapsar: öğle, ikindi, akşam, yatsı ve sabah.'],
  ['ibn-kesir-sunnet-tevatur', 'ibn-kesir', 8473, 2513, 'وقد ثبتت السنة', 'وقرنا بعد قرن', 'Vakitlerin ayrıntısı, Resûlullah\'ın söz ve fiillerinden tevatürle sabittir.'],
  ['kurtubi-17-78-farz', 'kurtubi', 20855, 4020, 'بإجماع من المفسرين', 'الصلوات المفروضة', 'Müfessirlerin icmâıyla bu ayet farz namazlara işarettir.'],
  ['kurtubi-17-78-duluk', 'kurtubi', 20855, 4020, 'واختلف العلماء في الدلوك', 'الثاني- أن الدلوك هو المغرب', 'Dulûk hakkında iki görüş: güneşin tepe noktasından kayması veya batması.'],
  ['razi-17-78', 'razi', 23635, 3625, 'فإذا حملنا الدلوك', 'المغرب والعشاء والفجر', 'Dulûk zevâl sayılırsa ayete beş namaz girer; batış sayılırsa yalnız üç namaz girer.'],
  ['razi-17-78-cem', 'razi', 23635, 3626, 'إلا أنه دل الدليل', 'المطر', 'Mazeretsiz birleştirmenin caiz olmadığına delil vardır; yolculuk ve yağmur özründe caizdir.'],
  ['kurtubi-30-17', 'kurtubi', 20855, 5193, 'قال ابن عباس: الصلوات الخمس في القرآن', 'الظهر', 'İbn Abbas: Beş vakit Kur\'an\'dadır.'],
  ['kurtubi-30-17-dort', 'kurtubi', 20855, 5193, 'وعن ابن عباس أيضا وقتادة', 'والظهر', 'İbn Abbas\'tan diğer rivayet ve Katâde: ayet dört namaza işaret eder.'],
  ['ibn-kesir-30-17', 'ibn-kesir', 8473, 3212, 'هذا تسبيح منه تعالى', 'وعظيم سلطانه', 'Birbirini izleyen bu vakitler Allah\'ın kudretine işaret eder; kullar tesbihe yönlendirilir.'],
  ['kurtubi-11-114-farz', 'kurtubi', 20855, 3440, 'لم يختلف أحد', 'الصلوات المفروضة', 'Ayetteki namazla farz namazların kastedildiğinde ihtilaf yoktur.'],
  ['kurtubi-11-114-taraf', 'kurtubi', 20855, 3440, 'قال مجاهد: الطرف الأول', 'والحسن', 'Mücâhid: ilk uç sabah, ikinci uç öğle ve ikindi. Başka görüş: sabah ve akşam.'],
  ['ibn-kesir-11-114-zulef', 'ibn-kesir', 8473, 2154, 'وكذا قال مجاهد', 'المغرب والعشاء', 'Gecenin yakın saatleri: akşam ve yatsı.'],
  ['ibn-kesir-11-114-once', 'ibn-kesir', 8473, 2154, 'وقد يحتمل أن تكون', 'وصلاة قبل غروبها', 'Ayet, beş vaktin farz kılınmasından önce inmiş olabilir; o zaman yalnız iki namaz vardı.'],
  ['kurtubi-20-14', 'kurtubi', 20855, 4316, 'وهذا تنبيه على عظم', 'هي الذكر', 'Bu, namazın değerinin büyüklüğüne dikkat çeker; namaz Allah\'a yakarış ve huzurunda duruştur.'],
  ['kurtubi-20-14-manalar', 'kurtubi', 20855, 4316, 'فقيل: يحتمل أن يريد لتذكرني', 'في عليين بها', '“Zikrim için”: beni onda anman için, ya da seni anmam için.'],
  ['kurtubi-20-14-unutan', 'kurtubi', 20855, 4316, 'من نام عن صلاة', 'إذا ذكرها', 'Uyuyup kaçıran veya unutan, hatırlayınca kılsın.'],
  ['taberi-29-45', 'taberi', 7798, 12508, 'تنهى من كان فيها', 'عن الشغل بالمنكر', 'Namaz içindekini alıkoyar; onunla meşgul oluşu kötülükle meşgul olmasını keser.'],
  ['taberi-29-45-itaat', 'taberi', 7798, 12508, 'وذلك أن طاعته لها', 'عن الفحشاء والمنكر', 'Namaza itaat, onu hakkıyla kılmaktır; bu itaatte kötülükten alıkoyan bir güç vardır.'],
  ['ibn-kesir-29-45', 'ibn-kesir', 8473, 3185, 'أن الصلاة تشتمل على شيئين', 'تحمل على ترك ذلك', 'Namaza devam etmek, çirkin işleri bırakmaya götürür.'],
  ['ibn-kesir-29-45-hirsiz', 'ibn-kesir', 8473, 3187, 'جاء رجل إلى النبي', 'سينهاه ما يقول', 'Gece namaz kılıp sabah hırsızlık yapan kişi için: “Söylediği şey onu alıkoyacaktır.”'],
  ['ibn-kesir-29-45-mevkuf', 'ibn-kesir', 8473, 3186, 'والأصح في هذا كله الموقوفات', 'وغيرهم', 'Bu konuda en doğrusu, sözün Hz. Peygamber\'e değil sahâbe ve tâbiîne ait olmasıdır.'],
  ['kurtubi-29-45-golge', 'kurtubi', 20855, 5162, 'فإذا دخل المصلي في محرابه', 'إلى أفضل حالة', 'Namazın etkisi sönmeye yüz tutmadan yeni bir namaz üzerine gölge salar ve onu en iyi hâline döndürür.'],
  ['kurtubi-29-45-uzaklik', 'kurtubi', 20855, 5162, 'فغير جائز أن يقول', 'كأنها معصية', 'Günahkârın namazının kendisi onu Allah\'tan uzaklaştırır demek doğru değildir.'],
  ['ibn-kesir-107', 'ibn-kesir', 8473, 4539, 'إما عن فعلها بالكلية', 'فاللفظ يشمل هذا كله', 'Gaflet: hiç kılmamak, vaktinden çıkarmak, hakkını vermemek, huşûsuz kılmak; lafız hepsini kapsar.'],
  ['ibn-kesir-51-56', 'ibn-kesir', 8473, 3923, 'إنما خلقتهم لآمرهم', 'لا لاحتياجي إليهم', 'Onları kendilerine ibadeti emredeyim diye yarattım; onlara ihtiyacım olduğu için değil.'],
  ['ibn-kesir-51-56-fakir', 'ibn-kesir', 8473, 3923, 'وأخبر أنه غير محتاج', 'في جميع أحوالهم', 'Allah onlara muhtaç değildir; her hâllerinde onlar O\'na muhtaçtır.'],
  ['razi-4-103-hikmet', 'razi', 23635, 1875, 'فأوجب عند قرب الشمس', 'الحياة', 'Fecirde namaz, karanlığın gidip ışığın gelmesine ve uykudan uyanmaya şükür olarak gerekli kılındı.'],
  ['razi-4-103-hikmet-son', 'razi', 23635, 1875, 'ثم إذا غربت الشمس', 'صلاة العشاء', 'Güneşin batması insanın ölümüne, şafağın kaybolması izinin silinmesine benzer.'],
  ['razi-4-103-sir', 'razi', 23635, 1875, 'والله أعلم بأسرار', 'أفعاله', 'Fiillerinin sırlarını en iyi Allah bilir.'],
  ['mugni-hasta', 'el-mugni', 8463, 777, 'وإن تركها لمرض', 'على حسب طاقته', 'Hastalık veya güçsüzlük namazı düşürmez; kişi gücü yettiği ölçüde kılar.'],
  ['mugni-katl', 'el-mugni', 8463, 777, 'وإن تركها تهاونا أو كسلا', 'وجب قتله', 'Tembellikle terk eden çağrılır; kılmazsa öldürülür (Hırakî metni ve İbn Kudâme).'],
  ['mugni-imamlar', 'el-mugni', 8463, 777, 'وبهذا قال مالك', 'ولا يقتل', 'Mâlik ve Şâfiî de böyle der; Ebû Hanîfe: dövülür ve hapsedilir, öldürülmez.'],
  ['mugni-inkar', 'el-mugni', 8463, 777, 'فلا يجحدها إلا تكذيبا', 'ولا أعلم في هذا خلافا', 'Farz oluşunu bilerek inkâr eden dinden çıkar; bunda ihtilaf bilmiyorum.'],
  ['mugni-ikinci-rivayet', 'el-mugni', 8463, 779, 'والرواية الثانية', 'والشافعي', 'İkinci rivayet: Müslüman sayılır. Fakihlerin çoğunun, Ebû Hanîfe, Mâlik ve Şâfiî\'nin görüşü budur.'],
  ['mugni-dogru-gorus', 'el-mugni', 8463, 780, 'وأما الأحاديث المتقدمة', 'لا على الحقيقة', '“Küfür” diyen hadisler ağır uyarı içindir, hakiki anlamda değildir.'],
  ['ibn-abidin-hanefi', 'reddul-muhtar', 21613, 347, 'ويكفر جاحدها', 'يحبس حتى يصلي', 'İnkâr eden kâfir olur; tembellikle terk eden fâsıktır, kılıncaya kadar hapsedilir.'],
  ['ibn-abidin-hanbeli', 'reddul-muhtar', 21613, 348, 'وفي رواية عن أحمد', 'يقتل كفرا', 'Ahmed\'den bir rivayete göre —mezhep âlimlerinin çoğunun seçtiği budur— küfür sebebiyle öldürülür.'],
  ['ibn-abidin-isra', 'reddul-muhtar', 21613, 347, 'أنهم اختلفوا في أي سنة', 'وقيل بخمس سنين', 'İsrâ\'nın yılında ihtilaf edildi: hicretten bir yıl önce, beş yıl önce…'],
  ['ibn-abidin-iki-namaz', 'reddul-muhtar', 21613, 347, 'فرضت في الإسراء', 'وقبل غروبها', 'Beş vakit İsrâ gecesi, hicretten bir buçuk yıl önce farz kılındı; öncesinde iki namaz vardı.'],
  ['minhac-terk', 'minhacut-talibin', 12096, 64, 'إن ترك الصلاة جاحدا', 'أو كسلا قتل حدا', 'İnkârla terk eden kâfir olur; tembellikle terk eden had olarak öldürülür.'],
  ['minhac-cenaze', 'minhacut-talibin', 12096, 64, 'ويغسل ويصلى عليه', 'مع المسلمين', 'Yıkanır, cenaze namazı kılınır, Müslümanlarla birlikte gömülür.'],
  ['ibn-rusd-kufur', 'bidayetul-muctehid', 21739, 90, 'وعلى الجملة فاسم الكفر', 'معلوم أنه ليس بمكذب', 'Küfür adı gerçekte yalanlamaya verilir; namazı terk edenin yalanlamadığı bilinir.'],
  ['ibn-rusd-had', 'bidayetul-muctehid', 21739, 90, 'وأما من قال يقتل حدا فضعيف', 'شبه ضعيف', '“Had olarak öldürülür” görüşü zayıftır; zayıf bir kıyastan başka dayanağı yoktur.'],
  ['ibn-rusd-vitir', 'bidayetul-muctehid', 21739, 88, 'قول مالك والشافعي والأكثر', 'مع الخمس', 'Mâlik, Şâfiî ve çoğunluk: yalnız beş vakit; Ebû Hanîfe ve ashabı: vitir de vâcip.'],
  ['ibn-rusd-cem', 'bidayetul-muctehid', 21739, 173, 'واختلفوا في الجمع في غير', 'وأصحابه بإطلاق', 'Arafat ve Müzdelife dışında birleştirmeyi çoğunluk, yerlerinde ayrılarak caiz görür; Ebû Hanîfe ve ashabı bütünüyle yasaklar.'],
  ['hidaye-ikindi', 'el-hidaye', 11820, 46, 'وآخر وقتها عند أبي حنيفة', 'إذا صار الظل مثله', 'Öğlenin sonu: Ebû Hanîfe\'ye göre gölge iki misli, iki öğrencisine göre bir misli olunca.'],
  ['hidaye-fecr', 'el-hidaye', 11820, 46, 'أول وقت الفجر إذا طلع', 'ما لم تطلع الشمس', 'Sabahın vakti ikinci fecrin doğuşuyla başlar, güneş doğuncaya kadar sürer.'],
  ['hidaye-safak', 'el-hidaye', 11820, 46, 'ثم الشفق هو البياض', 'وعندهما هو الحمرة', 'Şafak Ebû Hanîfe\'ye göre kızıllıktan sonraki beyazlık, iki öğrencisine göre kızıllıktır.'],
  ['hidaye-yatsi', 'el-hidaye', 11820, 47, 'وأول وقت العشاء', 'الفجر الثاني', 'Yatsı şafak kaybolunca başlar, ikinci fecre kadar sürer.'],
  ['minhac-vakit', 'minhacut-talibin', 12096, 21, 'الظهر وأول وقته زوال', 'ويبقى حتى تغرب', 'Öğle zevâlle başlar; gölge bir misli olunca ikindi girer, güneş batıncaya kadar sürer.'],
  ['minhac-yatsi', 'minhacut-talibin', 12096, 21, 'والعشاء بمغيب الشفق', 'نصفه', 'Yatsı fecre kadar sürer; tercih edileni gecenin üçte birini, bir görüşe göre yarısını geçirmemektir.'],
  ['minhac-fecr', 'minhacut-talibin', 12096, 21, 'والصبح بالفجر الصادق', 'حتى تطلع الشمس', 'Sabah, ışığı ufukta enlemesine yayılan fecr-i sâdıkla başlar.'],
];
const alinti = [];
for (const [id, eser, kitap, s, bas, son, turkce] of AL) {
  const p = await sayfa(kitap, s); let metin;
  try { metin = kes(p.metin, bas, son); } catch (e) { console.error(id, e.message); process.exitCode = 1; continue; }
  alinti.push({ id, eser, yer: Number.isNaN(p.cilt) ? `s. ${p.no}` : `c. ${p.cilt}, s. ${p.no}`, url: `https://shamela.ws/book/${kitap}/${s}`, ozgun_metin: metin, turkce_aktarim: turkce, dogrulama: 'Sayfadan betikle kopyalandı.', notlar: '' });
}
const HD = [
  ['bes-vakit-elli-sevap-buhari-349', 'bukhari-349', 'ففرض الله على أمتي', 'لا يبدل القول لدى'],
  ['bir-gunde-bes-namaz-buhari-46', 'bukhari-46', 'فإذا هو يسأل عن الإسلام', 'إلا أن تطوع'],
  ['nehir-benzetmesi-buhari-528', 'bukhari-528', 'أرأيتم لو أن', 'يمحو الله بها الخطايا'],
  ['namaz-vakitleri-muslim-612', 'muslim-612d', 'وقت الظهر إذا زالت', 'ما لم تطلع الشمس'],
  ['namazi-terk-muslim-82', 'muslim-82a', 'إن بين الرجل', 'ترك الصلاة'],
  ['ilk-hesap-namaz-tirmizi-413', 'tirmidhi-413', 'إن أول ما يحاسب', 'سائر عمله على ذلك'],
  ['bes-namaz-ahid-ebu-davud-1420', 'abudawud-1420', 'خمس صلوات كتبهن', 'أدخله الجنة'],
  ['dinin-diregi-namaz-tirmizi-2616', 'tirmidhi-2616', 'رأس الأمر الإسلام', 'سنامه الجهاد'],
  ['bes-esas-buhari-8', 'bukhari-8', 'بني الإسلام على خمس', 'وصوم رمضان'],
];
const hadisler = HD.map(([id, ad, bas, son]) => {
  const h = hadis(ad); const [k, n] = ad.split('-');
  return { id, bab: h.bab?.replace(/[\u200e\u200f]/g, '').trim(), site_hukmu: h.hukum ?? null, url: `https://sunnah.com/${k}:${n}`, ozgun_metin: kes(h.tam, bas, son).replace(/[\u200e\u200f]/g, '').trim(), dogrulama: 'sunnah.com sayfasından betikle kopyalandı.' };
});
writeFileSync(join(B, 'alintilar.json'), JSON.stringify({ kayitlar: alinti, bulunamayanlar: [
  { konu: 'TDV İslâm Ansiklopedisi “Namaz” ve “Vakit” maddeleri', neden: 'Site otomatik isteği 403 ile reddetti; kullanılmadı.' },
  { konu: 'Buhârî 597, 1117; Müslim 2577', neden: 'sunnah.com bot doğrulaması istedi; kart yapılmadı, yerine tefsir ve fıkıh kitaplarındaki ifadeler kullanıldı.' },
  { konu: 'Mâlikî mezhebinin kendi temel metninde namazı terk bahsi', neden: 'el-Kâfî taramasında bulunamadı; Mâlikî görüş İbn Kudâme\'nin aktarımıyla, İbn Rüşd\'ün değerlendirmesiyle verildi.' },
] }, null, 2));
writeFileSync(join(B, 'hadisler.json'), JSON.stringify({ kayitlar: hadisler }, null, 2));
for (const x of [...alinti, ...hadisler]) console.log(x.id, '|', x.yer ?? x.bab, '|', x.ozgun_metin.length > 420 ? x.ozgun_metin.slice(0, 160) + ' … ' + x.ozgun_metin.slice(-160) : x.ozgun_metin);
