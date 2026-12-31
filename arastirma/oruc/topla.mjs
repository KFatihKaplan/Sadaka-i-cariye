// Alıntıları indirilen shamela sayfalarından ayıklayıp alintilar.json, hadisler.json ve arastirmalar.json'a yazar.
// Buradaki Arapça parçalar yalnız ARAMA İŞARETİDİR; metin sayfadan harekeleriyle kopyalanır.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { sayfa } from './shamela.mjs';
const B = dirname(fileURLToPath(import.meta.url));
const HAREKE = /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640\u200c-\u200f]/;
const esit = (c) => ('أإآٱ'.includes(c) ? 'ا' : c === 'ى' ? 'ي' : c);
function kes(metin, bas, son) {
  const h = [], yer = [];
  [...metin].reduce((i, c) => { if (!HAREKE.test(c)) { h.push(esit(c)); yer.push(i); } return i + c.length; }, 0);
  const duz = h.join(''); const sade = (s) => [...s].filter((c) => !HAREKE.test(c)).map(esit).join('');
  const a = duz.indexOf(sade(bas)); if (a < 0) throw new Error('Başlangıç yok: ' + bas);
  const z = duz.indexOf(sade(son), a); if (z < 0) throw new Error('Bitiş yok: ' + son);
  const uc = z + sade(son).length; return metin.slice(yer[a], uc < yer.length ? yer[uc] : metin.length).trim();
}
const T = 7798, K = 20855, IK = 8473, R = 23635;
const AL = [
  // id, eser, kitap, sayfa, başlangıç, bitiş, Türkçe aktarım
  ['taberi-183-farz', 'taberi', T, 1803, 'فرض عليكم الصيام', 'الصيام', '“Yazıldı”: oruç size farz kılındı.'],
  ['taberi-183-takva', 'taberi', T, 1807, 'لتتقوا أكل الطعام', 'في وقت صومكم', 'Takva burada: yemeden, içmeden ve cinsel ilişkiden sakınasınız diye.'],
  ['taberi-183-ehli-kitap', 'taberi', T, 1806, 'فرض عليكم الصيام كما', 'من أهل الكتاب', 'Oruç, sizden önceki Ehl-i kitaba farz kılındığı gibi size de farz kılındı.'],
  ['taberi-ucgun-ata', 'taberi', T, 1808, 'كان عليهم الصيام ثلاثة', 'شهر رمضان', 'Atâ: Önce her aydan üç gün oruç vardı; sonra ramazan ayı farz kılındı.'],
  ['taberi-ucgun-tatavvu', 'taberi', T, 1810, 'أمرهم بصيام ثلاثة', 'لا فريضة', 'Üç günü farz olarak değil, gönüllü olarak tutmalarını istedi.'],
  ['taberi-ucgun-tercih', 'taberi', T, 1810, 'لم يأت خبر تقوم', 'بصوم شهر رمضان', 'Ramazandan başka bir orucun önce farz kılınıp sonra kaldırıldığına dair kesin delil sayılacak bir haber gelmemiştir.'],
  ['taberi-184-tercih', 'taberi', T, 1829, 'وأولى هذه الأقوال', 'الشهر فليصمه', 'En uygun görüş: fidye seçeneği, “aya yetişen onu tutsun” ayetiyle neshedilmiştir.'],
  ['taberi-184-icma', 'taberi', T, 1829, 'وكان الجميع من أهل', 'بطعام مسكين', 'Sağlıklı ve mukim, orucu tutabilen erkeğin oruç yerine fidye veremeyeceğinde bütün Müslümanlar birleşir.'],
  ['taberi-hasta', 'taberi', T, 1854, 'والصواب من القول', 'غير محتمل', 'Oruç bozmaya izin verilen hastalık, orucun kişiyi dayanılmaz ölçüde zorladığı hastalıktır.'],
  ['ibn-kesir-183', 'ibn-kesir', IK, 546, 'لما فيه زكاة', 'والأخلاق الرذيلة', 'Oruçta nefsin arınması, kötü huylardan temizlenmesi vardır.'],
  ['ibn-kesir-183-ornek', 'ibn-kesir', IK, 546, 'وذكر أنه كما أوجبه', 'فلهم فيه أسوة', 'Öncekilere de farz kılındığını bildirir; onlarda bu ümmet için örnek vardır.'],
  ['ibn-kesir-184-tahyir', 'ibn-kesir', IK, 547, 'وأما الصحيح المقيم', 'كل يوم مسكينا', 'Sağlıklı ve mukim olan, oruç tutmakla her gün için bir yoksul doyurmak arasında serbestti.'],
  ['ibn-kesir-184-hasil', 'ibn-kesir', IK, 549, 'فحاصل الأمر أن النسخ', 'ولا قضاء عليه', 'Özetle: nesih, sağlıklı ve mukim kişi hakkındadır; oruca gücü yetmeyen yaşlı ise tutmaz ve kaza etmez.'],
  ['ibn-kesir-185', 'ibn-kesir', IK, 552, 'هذا إيجاب حتم', 'لا محالة', 'Bu, ay başladığında mukim ve sağlıklı olana kesin bir farzdır.'],
  ['ibn-kesir-185-nesh', 'ibn-kesir', IK, 552, 'ونسخت هذه الآية', 'كل يوم', 'Bu ayet, sağlıklı ve mukim olana tanınan fidye iznini kaldırdı.'],
  ['ibn-kesir-185-kolaylik', 'ibn-kesir', IK, 552, 'إنما رخص لكم', 'ورحمة بكم', 'Hastalıkta ve yolculukta oruç tutmamaya, size kolaylık ve rahmet olsun diye izin verdi.'],
  ['ibn-kesir-186', 'ibn-kesir', IK, 558, 'الباعثة على الدعاء', 'عند كل فطر', 'Dua ayetinin oruç hükümlerinin arasında gelmesi, ayın tamamlanmasında ve her iftarda duaya gayret etmeye yönlendirir.'],
  ['ibn-kesir-187', 'ibn-kesir', IK, 559, 'هذه رخصة من الله', 'مشقة كبيرة', 'Bu bir kolaylıktır; daha önce uyuyan ya da yatsıyı kılan kişiye ertesi akşama kadar yeme, içme ve cinsel ilişki yasaktı ve bundan büyük sıkıntı çekiyorlardı.'],
  ['kurtubi-183-hilaf-yok', 'kurtubi', K, 744, 'كتب عليهم الصيام', 'ولا خلاف فيه', 'Orucu onlara yazdı, gerekli ve farz kıldı; bunda ihtilaf yoktur.'],
  ['kurtubi-183-iki-sebep', 'kurtubi', K, 746, 'أن الصوم يمنع من', 'صار مختصا به', 'Oruç nefsin isteklerini başka ibadetlerin engellemediği ölçüde engeller; ayrıca kul ile Rabbi arasında bir sırdır.'],
  ['kurtubi-183-takva', 'kurtubi', K, 748, 'لتتقوا المعاصي', 'يميت الشهوات', '“Günahlardan sakınasınız diye”; oruç takvaya sebeptir, çünkü istekleri dizginler.'],
  ['kurtubi-184-iki', 'kurtubi', K, 760, 'فقد ثبت بالأسانيد', 'النسخ هناك', 'İbn Abbas\'tan ayetin neshedilmediği sağlam senetlerle sabittir; ilk görüş de doğrudur, fakat oradaki nesih…'],
  ['kurtubi-184-tahsis', 'kurtubi', K, 761, 'بمعنى التخصيص', 'بمعناه', '…“kapsamını daraltma” anlamında olabilir; öncekiler “nesih” kelimesini çoğu kez bu anlamda kullanırdı.'],
  ['kurtubi-184-kiraat', 'kurtubi', K, 759, 'وليست من القرآن', 'على التفسير', '“Yutavvekûnehû” okuyuşu Kur\'an\'dan değildir; açıklama niteliğinde bir okuyuştur.'],
  ['kurtubi-184-yasli', 'kurtubi', K, 761, 'وأجمعوا على أن المشايخ', 'أن يفطروا', 'Oruca gücü yetmeyen ya da çok zorlanan yaşlıların tutmayabileceğinde birleşmişlerdir.'],
  ['kurtubi-hasta', 'kurtubi', K, 748, 'للمريض حالتان', 'إلا جاهل', 'Hastanın iki hâli vardır: Hiç güç yetiremiyorsa tutmaması gerekir; zarar ve zorlukla tutabiliyorsa tutmaması daha iyidir, ancak bilgisiz olan tutar.'],
  ['razi-183-sevk', 'razi', R, 860, 'هذه العبادة كانت', 'سهل تحمله', 'Bu ibadet önceki peygamberlere ve ümmetlere de farzdı. Oruç zor bir ibadettir; zor bir şey yaygın olunca katlanmak kolaylaşır.'],
  ['razi-183-takva', 'razi', R, 861, 'أن الصوم يورث', 'والفواحش', 'Oruç takva kazandırır: şehveti kırar, hevâyı bastırır; şımarıklıktan ve çirkin işlerden alıkoyar.'],
  ['razi-183-kolay', 'razi', R, 862, 'فإذا سهل عليكم', 'أسهل وأخف', 'Yemeyi ve eşle birlikteliği Allah için bırakmak size kolay gelirse, diğer şeyleri bırakmak daha kolay olur.'],
  ['razi-184-rahmet', 'razi', R, 864, 'بين أنه مختص بأيام', 'الرفاهية والسكون', 'Oruç sayılı günlere özgüdür; sürekli olsaydı büyük sıkıntı olurdu. Zorlanan yolcu ve hasta için ertelenmesine izin verildi.'],
  ['razi-184-asamm', 'razi', R, 870, 'ولو كانت الآية ناسخة', 'وإثباتا للعسر', 'İtiraz: Ayet seçeneği kaldırsaydı kolaylığı kaldırıp zorluğu getirmiş olurdu; “kolaylık diler” sözü oraya uymazdı.'],
  ['razi-184-cogunluk', 'razi', R, 870, 'وأكثر المفسرين', 'القول الثاني', 'Müfessirlerin ve fakihlerin çoğu ikinci görüştedir (seçenek vardı, sonra kaldırıldı).'],
  ['razi-184-tilavet', 'razi', R, 863, 'أن الاتصال في التلاوة', 'في النزول', 'Ayetlerin okunuşta yan yana olması, aynı anda indiklerini göstermez.'],
  ['razi-185-kolay', 'razi', R, 879, 'أوجب الصوم على سبيل', 'اليسر والسهولة', 'Allah orucu kolaylık yoluyla farz kıldı: yılın az bir bölümünde; onu da hastaya ve yolcuya hemen gerekli kılmadı.'],
  ['razi-185-kuran', 'razi', R, 873, 'فلما كان هذا الشهر', 'مختصا بالصوم', 'Bu ay Kur\'an\'ın inişiyle seçildiği için oruçla da seçilmesi uygun düştü.'],
  ['razi-183-zayif', 'razi', R, 861, 'التشبيه يعود إلى وقت', 'في كل الأمور فلا', 'Benzerliği orucun vaktine ve miktarına bağlayan görüş zayıftır; bir şeyi başka bir şeye benzetmek her yönden eşitlik gerektirmez.'],
  ['razi-184-asamm-2', 'razi', R, 870, 'والمراد من قوله: وعلى الذين', 'ليس بضعيف', 'Bu görüşe göre “gücü yetenler”, oruç tutabilen yolcu ve hastadır; bu görüş zayıf değildir.'],
  ['ibn-kesir-187-ad', 'ibn-kesir', IK, 560, 'صرمة بن قيس', 'فنام', 'Sırma b. Kays el-Ensârî\'yi akşam namazından sonra uyku bastırdı, uyudu.'],
  ['mugni-sinir', 'el-mugni', 8463, 1064, 'والنهار الذي يجب', 'غروب الشمس', 'Oruç tutulması gereken gündüz, fecrin doğuşundan güneşin batışına kadardır.'],
  ['ibn-rusd-gebe', 'bidayetul-muctehid', 21739, 308, 'أنهما يطعمان ولا', 'وابن عباس', 'Yalnız yoksul doyururlar, kaza gerekmez; İbn Ömer ve İbn Abbas\'tan aktarılır.'],
  ['mugni-icma', 'el-mugni', 8463, 1063, 'وصوم رمضان واجب', 'والإجماع', 'Ramazan orucu farzdır; dayanağı Kitap, sünnet ve icmâdır.'],
  ['mugni-icma-2', 'el-mugni', 8463, 1063, 'وأجمع المسلمون', 'شهر رمضان', 'Müslümanlar ramazan orucunun farz olduğunda birleşmiştir.'],
  ['mugni-gebe', 'el-mugni', 8463, 1108, 'أن الحامل والمرضع', 'على نفسه', 'Kendileri için korkan gebe ve emziren tutmaz, yalnız kaza eder; bunda ihtilaf bilmiyoruz.'],
  ['mugni-gebe-cocuk', 'el-mugni', 8463, 1108, 'وإن خافتا على ولديهما', 'عن كل يوم', 'Çocukları için korkarlarsa tutmaz, hem kaza eder hem her gün için bir yoksul doyururlar.'],
  ['mugni-yasli', 'el-mugni', 8463, 1110, 'أن الشيخ الكبير', 'لكل يوم مسكينا', 'Orucun çok zorladığı yaşlılar tutmayabilir ve her gün için bir yoksul doyurur.'],
  ['mugni-aciz', 'el-mugni', 8463, 1110, 'فإن كان عاجزا عن الإطعام', 'إلا وسعها', 'Yaşlı kişi yoksul doyurmaya da güç yetiremiyorsa ona bir şey gerekmez; Allah kimseye gücünün üstünde yüklemez.'],
  ['mugni-iyilesmez', 'el-mugni', 8463, 1110, 'والمريض الذي لا يرجى', 'في معنى الشيخ', 'İyileşmesi umulmayan hasta da yaşlı gibidir: tutmaz, her gün için bir yoksul doyurur.'],
  ['hidaye-icma', 'el-hidaye', 11820, 167, 'صوم رمضان فريضة', 'انعقد الإجماع', 'Ramazan orucu farzdır; farz oluşunda icmâ vardır.'],
  ['hidaye-hasta', 'el-hidaye', 11820, 177, 'ومن كان مريضا', 'أفطر وقضى', 'Oruç tutarsa hastalığının artmasından korkan hasta tutmaz, kaza eder.'],
  ['hidaye-gebe', 'el-hidaye', 11820, 178, 'والحامل والمرضع', 'ولا فدية عليهما', 'Gebe ve emziren kendileri ya da çocukları için korkarsa tutmaz ve kaza eder; keffâret de fidye de gerekmez.'],
  ['hidaye-yasli', 'el-hidaye', 11820, 178, 'والشيخ الفاني الذي', 'كل يوم مسكينا', 'Oruca gücü yetmeyen yaşlı tutmaz, her gün için bir yoksul doyurur.'],
  ['ibn-rusd-icma', 'bidayetul-muctehid', 21739, 292, 'وأما الإجماع', 'الأئمة في ذلك', 'İcmâ: İmamların hiçbirinden bu konuda aykırı görüş nakledilmemiştir.'],
  ['ibn-rusd-sebep', 'bidayetul-muctehid', 21739, 309, 'وسبب اختلافهم', 'وبين المريض', 'Ayrılığın sebebi: Bu kişiler orucun zorladığı kimseye mi, hastaya mı benziyor?'],
  ['ibn-rusd-yasli', 'bidayetul-muctehid', 21739, 309, 'وأما الشيخ الكبير', 'إلا أنه استحبه', 'Oruca gücü yetmeyen yaşlının tutmayabileceğinde birleşmişlerdir; fidye Şâfiî ve Ebû Hanîfe\'ye göre gerekir, Mâlik\'e göre gerekmez ama iyidir.'],
  ['minhac-yasli', 'minhacut-talibin', 12096, 91, 'والأظهر وجوب المد', 'للكبر', 'Yaşlılık sebebiyle tutmayana bir müd gerekir.'],
  ['minhac-gebe', 'minhacut-talibin', 12096, 91, 'وأما الحامل والمرضع', 'الفدية في الأظهر', 'Gebe ve emziren kendileri için tutmazsa yalnız kaza; çocuk için tutmazsa fidye de gerekir.'],
  ['kafi-gebe', 'el-kafi', 7367, 247, 'والحامل كالمريض', 'لمسكين مع القضاء', 'Gebe hasta gibidir: tutmaz, kaza eder. Çocuğu için korkan emziren ise kazayla birlikte her gün için bir müd yedirir.'],
  ['ibn-abidin-tarih', 'reddul-muhtar', 21613, 1026, 'وفرض بعد صرف القبلة', 'بسنة ونصف', 'Kıblenin Kâbe\'ye çevrilmesinden sonra, hicretten bir buçuk yıl sonra şâbanın onunda farz kılındı.'],
  ['ibn-abidin-sira', 'reddul-muhtar', 21613, 1026, 'أشق التكاليف على النفوس', 'بالأشق وهو الصوم', 'Oruç nefse en ağır gelen yükümlülüktür; ilahî hikmet hafif olan namazla başlamayı, zekâtla sürdürmeyi, oruçla tamamlamayı gerektirdi.'],
];
const alinti = [];
for (const [id, eser, kitap, s, bas, son, turkce] of AL) {
  const p = await sayfa(kitap, s);
  try { alinti.push({ id, eser, yer: Number.isNaN(p.cilt) ? `s. ${p.no}` : `c. ${p.cilt}, s. ${p.no}`, url: `https://shamela.ws/book/${kitap}/${s}`, ozgun_metin: kes(p.metin, bas, son), turkce_aktarim: turkce, dogrulama: 'Sayfadan betikle kopyalandı.', notlar: '' }); }
  catch (e) { console.error(id, e.message); process.exitCode = 1; }
}
const BU = 1681, MU = 1727, ED = 117359;
const HD = [
  // id, kitap, sayfalar, başlangıç, bitiş
  ['asure-ramazan-oncesi-buhari-2002', BU, [3192], 'كان يوم عاشوراء', 'ومن شاء تركه'],
  ['fidye-serbestligi-buhari-4507', BU, [6577], 'لما نزلت', 'بعدها فنسختها'],
  ['fidye-yasli-buhari-4505', BU, [6574], 'سمع ابن عباس يقرأ', 'كل يوم مسكينا'],
  ['iftarda-uyuyan-buhari-1915', BU, [3058], 'كان أصحاب محمد', 'الخيط الأسود﴾'],
  ['ramazan-geceleri-buhari-4508', BU, [6579], 'لما نزل صوم رمضان', 'وعفا عنكم﴾'],
  ['beyaz-iplik-buhari-1917', BU, [3061], 'أنزلت: ﴿وكلوا', 'الليل والنهار'],
  ['yalani-birakmayan-buhari-1903', BU, [3039], 'من لم يدع قول', 'طعامه وشرابه'],
  ['oruc-kalkandir-buhari-1904', BU, [3041], 'قال الله', 'فرح بصومه'],
  ['yolculukta-oruc-buhari-1946', BU, [3105], 'كان رسول الله', 'الصوم في السفر'],
  ['hayiz-oruc-kazasi-muslim-335', MU, [708], 'سألت عائشة فقلت', 'بقضاء الصلاة'],
  ['orucun-halleri-ebu-davud-507', ED, [511, 512], 'فإن رسول الله', 'لا يستطيعان الصوم'],
];
const hadisler = [];
for (const [id, kitap, ss, bas, son] of HD) {
  const p = await Promise.all(ss.map((s) => sayfa(kitap, s)));
  try { hadisler.push({ id, bab: p[0].baslik, yer: `c. ${p[0].cilt}, s. ${p.map((x) => x.no).join('-')}`, url: `https://shamela.ws/book/${kitap}/${ss[0]}`, ozgun_metin: kes(p.map((x) => x.metin).join(' '), bas, son).replace(/[\u200e\u200f]/g, '').replace(/ ([،.:])/g, '$1'), dogrulama: 'shamela.ws sayfasından betikle kopyalandı.' }); }
  catch (e) { console.error(id, e.message); process.exitCode = 1; }
}
const pub = ['pubmed.txt', 'pubmed-epidiar.txt'].map((f) => readFileSync(join(B, 'indirilen', f), 'utf8')).join('\n').replace(/\s+/g, ' ').replace(/⁻/g, '-');
const kesEn = (a, b) => { const i = pub.indexOf(a), j = pub.indexOf(b, i); if (i < 0 || j < 0) throw new Error('İngilizce parça yok: ' + a); return pub.slice(i, j + b.length); };
const cagdas = [
  { id: 'kilo', eser: 'fernando-oruc-kilo-2019', yer: 'özet (Nutrients 11/2, 478)', url: 'https://pubmed.ncbi.nlm.nih.gov/30813495/', ozgun_metin: kesEn('At 2-5 weeks after', 'weight and body composition.') },
  { id: 'kilo-gecici', eser: 'fernando-oruc-kilo-2019', yer: 'özet (Nutrients 11/2, 478)', url: 'https://pubmed.ncbi.nlm.nih.gov/30813495/', ozgun_metin: kesEn('there are consistent-albeit', 'the Ramadan fast') },
  { id: 'epidiar', eser: 'epidiar-2004', yer: 'özet (s. 2306-2311)', url: 'https://pubmed.ncbi.nlm.nih.gov/15451892/', ozgun_metin: kesEn('Severe hypoglycemic episodes were', 'P < 0.0001)') },
  { id: 'idf-dar', eser: 'idf-dar-diyabet-ramazan-2021', yer: 'özet (185, 109185)', url: 'https://pubmed.ncbi.nlm.nih.gov/35016991/', ozgun_metin: kesEn('Though individuals with some', 'receive proper care.') },
].map((x) => ({ ...x, dil: 'en', dogrulama: 'PubMed özetinden betikle kopyalandı; makalenin tam metni okunmadı.' }));
const yaz = (ad, v) => writeFileSync(join(B, ad), JSON.stringify(v, null, 2));
yaz('alintilar.json', { kayitlar: alinti, bulunamayanlar: [
  { konu: 'TDV İslâm Ansiklopedisi “Oruç”, “Şâban”, “Ramazan” maddeleri', neden: 'Site otomatik isteğe 403 döndü; metin kullanılmadı. Tarih İbn Âbidîn\'den alındı.' },
  { konu: 'sunnah.com hadis sayfaları', neden: 'Tarayıcı doğrulaması istedi; hadisler shamela.ws\'deki basılı nüshalardan alındı.' },
] });
yaz('hadisler.json', { kayitlar: hadisler }); yaz('arastirmalar.json', { kayitlar: cagdas });
for (const x of [...alinti, ...hadisler, ...cagdas]) console.log(x.id, '|', x.yer, '|', x.ozgun_metin.replace(/[\u064B-\u065F]/g, '').slice(0, 700));
