// Alıntıları indirilen sayfalardan ayıklar: alintilar.json (Arapça ve web), hadisler.json.
// Buradaki Arapça parçalar yalnız ARAMA İŞARETİDİR; metin sayfadan harekeleriyle kopyalanır.
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { sayfa } from './shamela.mjs';
import { metin } from './metin.mjs';
const B = dirname(fileURLToPath(import.meta.url));
const HAREKE = /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640\u200c-\u200f]/;
const esit = (c) => ('أإآٱ'.includes(c) ? 'ا' : c === 'ى' ? 'ي' : c);
function kes(m, bas, son) {
  const h = [], yer = [];
  [...m].reduce((i, c) => { if (!HAREKE.test(c)) { h.push(esit(c)); yer.push(i); } return i + c.length; }, 0);
  const duz = h.join(''); const sade = (s) => [...s].filter((c) => !HAREKE.test(c)).map(esit).join('');
  const a = duz.indexOf(sade(bas)); if (a < 0) throw new Error('Başlangıç yok: ' + bas);
  const z = duz.indexOf(sade(son), a); if (z < 0) throw new Error('Bitiş yok: ' + son);
  const uc = z + sade(son).length; return m.slice(yer[a], uc < yer.length ? yer[uc] : m.length).trim();
}
const T = 7798, K = 20855, IK = 8473, R = 23635, FB = 1673, IT = 11728;
const AL = [
  ['taberi-hicr9', 'taberi', T, [9479], 'وإنا للقرآن لحافظون', 'وفرائضه', 'Biz Kur\'an\'ı, ona ondan olmayan bir bâtılın eklenmesinden ya da ondan olan bir şeyin eksiltilmesinden koruruz.'],
  ['kurtubi-hicr9', 'kurtubi', K, [3722], 'فتولى سبحانه حفظه', 'فبدلوا وغيروا', 'Kur\'an\'ın korunmasını Allah üstlendi; önceki kitapların korunmasını ise onlara bıraktı, onlar da değiştirdiler.'],
  ['razi-iki-gorus', 'razi', R, [3370], 'الضمير في قوله', 'فيه قولان', '“Onu” zamirinin neye döndüğü konusunda iki görüş vardır.'],
  ['razi-tercih', 'razi', R, [3370], 'إلا أن القول الأول أرجح', 'لظاهر التنزيل', 'Ancak ilk görüş (zamirin Kur\'an\'a döndüğü) daha ağır basar.'],
  ['razi-sahabe', 'razi', R, [3370], 'فإن قيل: فلم اشتغلت', 'قيضهم لذلك', 'Allah koruyacağını vaat etmişken sahabe neden Kur\'an\'ı topladı? Onların toplaması, Allah\'ın onu koruma sebeplerindendi.'],
  ['razi-ezber', 'razi', R, [3370], 'بأن قيض جماعة يحفظونه', 'بقاء التكليف', 'Onu ezberleyen, okutan ve insanlar arasında yayan topluluklar var ederek korudu.'],
  ['razi-cocuk', 'razi', R, [3370], 'أن الشيخ المهيب', 'وصوابه كذا وكذا', 'Saygın bir hoca bile bir harfte yanılsa bütün çocuklar “Yanıldın hocam, doğrusu şöyle” der.'],
  ['razi-dongu', 'razi', R, [3371], 'وهذا الاستدلال ضعيف', 'إثبات الشيء بنفسه', 'Bu delillendirme zayıftır; çünkü bir şeyi kendisiyle ispatlamaya benzer.'],
  ['ibn-kesir-maide48', 'ibn-kesir', IK, [1393], 'فإن اسم', 'كل كتاب قبله', '“Müheymin” adı bunların hepsini içerir: kendinden önceki her kitap üzerinde güvenilir, şahit ve hakemdir.'],
  ['ibn-kesir-cureyc', 'ibn-kesir', IK, [1393], 'القرآن أمين على الكتب', 'فهو باطل', 'İbn Cüreyc: Kur\'an önceki kitaplar üzerinde güvenilir bir ölçüdür; onlardan ona uyan haktır.'],
  ['ibn-kesir-78', 'ibn-kesir', IK, [848], 'وليس أحد من خلق الله', 'على غير تأويله', 'Hiç kimse Allah\'ın kitaplarından birinin lafzını yok edemez; fakat onu asıl anlamından başka bir anlama yorarlar.'],
  ['ibn-kesir-78-vehb', 'ibn-kesir', IK, [848], 'فإن عنى وهب ما', 'والزيادة والنقص', 'Ellerinde bulunan nüshalar kastediliyorsa onlara değiştirme, ekleme ve eksiltme girmiştir.'],
  ['ibn-hacer-1', 'fethul-bari', FB, [7954], 'أحدها: أنها بدلت كلها', 'لم تبدل', 'Birinci görüş: Hepsi değiştirilmiştir. Bu aşırılıktır; onlardan pek çok şeyin değişmeden kaldığını gösteren ayet ve haberler çoktur.'],
  ['ibn-hacer-2', 'fethul-bari', FB, [7955], 'ثانيها: أن التبديل', 'هنا', 'İkinci: çoğunda değişiklik olmuştur. Üçüncü: azında olmuş, çoğu olduğu gibi kalmıştır; İbn Teymiyye bunu destekler. Dördüncü: değişiklik lafızda değil, anlamdadır.'],
  ['ibn-hacer-celiski', 'fethul-bari', FB, [7954], 'وهو كالصريح في أن', 'تفسير الآية', 'İbnü\'l-Mulakkın\'ın sözü, bu cümlenin Buhârî\'ye ait olduğunu açıkça söyler gibidir; İbn Abbas\'ın sözünün devamı olması da mümkündür.'],
  ['ibn-hacer-tercih', 'fethul-bari', FB, [7955], 'وإنما النزاع هل حرفت', 'أصلا', 'Tartışma lafızların değişip değişmediğindedir. İki kitapta, bu lafızlarla Allah katından olması mümkün olmayan şeyler bulunmuştur.'],
  ['ibn-hacer-4981', 'fethul-bari', FB, [5096], 'ومعجزة القرآن مستمرة', 'يوم القيامة', 'Kur\'an mucizesi kıyamete kadar sürer.'],
  ['itkan-yazili', 'el-itkan', IT, [195], 'وقد كان القرآن كتب كله', 'ولا مرتب السور', 'Kur\'an\'ın tamamı Hz. Peygamber döneminde yazılmıştı; ama tek yerde toplanmamıştı ve sureleri sıralanmamıştı.'],
  ['itkan-hattabi', 'el-itkan', IT, [195], 'إنما لم يجمع', 'الراشدين ذلك', 'Hattâbî: Hz. Peygamber, bazı hükümleri ya da okunuşu kaldıran yeni vahiy gelebileceği için onu tek kitapta toplamadı; inişi onun vefatıyla bitince Allah bunu Râşid halifelere ilham etti.'],
  ['itkan-sahit', 'el-itkan', IT, [198], 'وكان لا يقبل من أحد', 'مبالغة في الاحتياط', 'İki şahit olmadıkça kimseden bir şey kabul etmezdi. Zeyd ezbere bildiği hâlde yalnız yazılı bulmakla yetinmez, son derece ihtiyatlı davranırdı.'],
  ['itkan-sahit-anlam', 'el-itkan', IT, [198], 'وكأن المراد بالشاهدين', 'والكتاب', 'İbn Hacer: İki şahitle kastedilen, ezber ve yazı olabilir.'],
  ['itkan-tevbe', 'el-itkan', IT, [199], 'أي لم أجدها مكتوبة', 'دون الكتابة', '“Başkasında bulamadım”, yani başkasında yazılı bulamadım; çünkü yazı olmadan yalnız ezberle yetinmiyordu.'],
  ['itkan-yil', 'el-itkan', IT, [202], 'وكان ذلك في سنة خمس', 'مستندا', 'İbn Hacer: Bu, 25 yılındaydı; 30 yılı dolayında olduğunu ileri sürenler dayanak göstermedi.'],
  ['itkan-fark', 'el-itkan', IT, [203], 'الفرق بين جمع أبي بكر', 'في موضع واحد', 'Ebû Bekir\'in toplaması, taşıyanların ölmesiyle Kur\'an\'dan bir şeyin kaybolması korkusundandı.'],
  ['itkan-fark-osman', 'el-itkan', IT, [203], 'وجمع عثمان كان لما كثر', 'تخطئة بعض', 'Osman\'ınki ise okuyuş ayrılıkları çoğalıp insanlar birbirinin okuyuşunu yanlış saymaya başladığı içindi.'],
  ['itkan-ali', 'el-itkan', IT, [203], 'قال علي: لا تقولوا', 'عن ملأ منا', 'Ali: Osman hakkında yalnız iyi söz söyleyin; mushaflar konusunda yaptığını bizim topluluğumuzun gözü önünde ve onayıyla yaptı.'],
  ['itkan-kac', 'el-itkan', IT, [204], 'اختلف في عدة المصاحف', 'أنها خمسة', 'Gönderilen mushafların sayısında ihtilaf edilmiştir; yaygın olan beştir.'],
  ['itkan-icma', 'el-itkan', IT, [204], 'الإجماع والنصوص المترادفة', 'لا شبهة في ذلك', 'Ayetlerin sırasının Hz. Peygamber\'in bildirmesiyle belirlendiğinde icmâ ve birbirini destekleyen metinler vardır.'],
];
const alinti = [];
const hata = (id, e) => { console.error('HATA', id, e.message); process.exitCode = 1; };
const kiyi = (s) => s.replace(/[\u200e\u200f]/g, '').replace(/ ([،.:؛])/g, '$1');
for (const [id, eser, kitap, ss, bas, son, turkce] of AL) {
  const p = await sayfa(kitap, ss[0]);
  try { alinti.push({ id, eser, yer: `c. ${p.cilt}, s. ${p.no}`, url: `https://shamela.ws/book/${kitap}/${ss[0]}`, ozgun_metin: kiyi(kes(p.metin, bas, son)), turkce_aktarim: turkce, dogrulama: 'Sayfadan betikle kopyalandı.', notlar: '' }); } catch (e) { hata(id, e); }
}
const TDV = 'https://islamansiklopedisi.org.tr/';
const WEB = [
  // id, eser, dosya, yer, url, dil, başlangıç, bitiş, not
  ['tdv-kuran-yazi', 'tdv-islam-ansiklopedisi', 'tdv-kuran.html', '“Kur\'an” maddesi', TDV + 'kuran', 'tr', 'Hz. Peygamber gelen vahiyleri öncelikle', 'yazdırıyordu.'],
  ['tdv-kuran-osman', 'tdv-islam-ansiklopedisi', 'tdv-kuran.html', '“Kur\'an” maddesi', TDV + 'kuran', 'tr', '25-30 (646-651) yılları arasında', 'Kur’an nüshası'],
  ['tdv-kuran-imha', 'tdv-islam-ansiklopedisi', 'tdv-kuran.html', '“Kur\'an” maddesi', TDV + 'kuran', 'tr', 'Hz. Osman bunların dışında', 'emretmiştir'],
  ['tdv-kuran-ibnmesud', 'tdv-islam-ansiklopedisi', 'tdv-kuran.html', '“Kur\'an” maddesi', TDV + 'kuran', 'tr', 'İbn Mes‘ûd, yapılan işten ziyade', 'tâbi olmuştur'],
  ['tdv-kuran-ibadet', 'tdv-islam-ansiklopedisi', 'tdv-kuran.html', '“Kur\'an” maddesi', TDV + 'kuran', 'tr', 'Bu nakilde tayin edici olan etken', 'ibadet olmasıdır.'],
  ['tdv-kuran-nokta', 'tdv-islam-ansiklopedisi', 'tdv-kuran.html', '“Kur\'an” maddesi', TDV + 'kuran', 'tr', 'Hz. Osman’ın mushaflarında noktaların', 'bulunmayışıydı.'],
  ['tdv-mushaf-fark', 'tdv-islam-ansiklopedisi', 'tdv-mushaf.html', '“Mushaf” maddesi', TDV + 'mushaf', 'tr', 'bu mushafların kendi aralarında', 'bulunmasıdır'],
  ['tdv-mushaf-asil', 'tdv-islam-ansiklopedisi', 'tdv-mushaf.html', '“Mushaf” maddesi', TDV + 'mushaf', 'tr', 'yapılan çalışmalar sonunda bunların imam mushaf', 'anlaşılmıştır'],
  ['tdv-arza', 'tdv-islam-ansiklopedisi', 'tdv-arza.html', '“Arza” maddesi', TDV + 'arza', 'tr', 'Her yıl ramazan ayında, o zamana kadar', 'mânasına bir terim.'],
  ['tdv-mushaf-ozel', 'tdv-islam-ansiklopedisi', 'tdv-mushaf.html', '“Mushaf” maddesi', TDV + 'mushaf', 'tr', 'bu özel koleksiyonlar arasındaki', 'sonucunu doğurmuştur.'],
  ['tdv-incil-yazma', 'tdv-islam-ansiklopedisi', 'tdv-incil.html', '“İncil” maddesi', TDV + 'incil', 'tr', 'Hıristiyan inancına göre Hz. Îsâ İncil’i yazmamış', 'nakledilmiştir.'],
  ['tdv-incil-tarih', 'tdv-islam-ansiklopedisi', 'tdv-incil.html', '“İncil” maddesi', TDV + 'incil', 'tr', 'Genelde sinoptik İnciller’in', 'kabul edilmektedir'],
  ['tdv-incil-ilham', 'tdv-islam-ansiklopedisi', 'tdv-incil.html', '“İncil” maddesi', TDV + 'incil', 'tr', 'Hıristiyanlar, İnciller’in kutsal ruhun', 'inanmaktadır.'],
  ['tdv-incil-kanon', 'tdv-islam-ansiklopedisi', 'tdv-incil.html', '“İncil” maddesi', TDV + 'incil', 'tr', 'Hıristiyan kutsal yazılar koleksiyonunun', 'gerçekleşmiştir'],
  ['tdv-incil-5-47', 'tdv-islam-ansiklopedisi', 'tdv-incil.html', '“İncil” maddesi', TDV + 'incil', 'tr', 'Müfessirlere göre bu âyetten maksat', 'korumalarıdır'],
  ['tdv-incil-tahrif', 'tdv-islam-ansiklopedisi', 'tdv-incil.html', '“İncil” maddesi', TDV + 'incil', 'tr', 'Hıristiyanların kendi kutsal kitaplarını', 'varılmıştır.'],
  ['tdv-tevrat-inanc', 'tdv-islam-ansiklopedisi', 'tdv-tevrat.html', '“Tevrat” maddesi', TDV + 'tevrat', 'tr', 'Tevrat’ın baştan sona bütün harf', 'dogmalarındandır.'],
  ['tdv-tevrat-kopya', 'tdv-islam-ansiklopedisi', 'tdv-tevrat.html', '“Tevrat” maddesi', TDV + 'tevrat', 'tr', 'her kelimeyi bu nüshadan okuyarak', 'yazmamalıdır.'],
  ['tdv-tevrat-halep', 'tdv-islam-ansiklopedisi', 'tdv-tevrat.html', '“Tevrat” maddesi', TDV + 'tevrat', 'tr', 'Bugünkü Tevrat’ın yazım şekli', 'nüshaya dayanmaktadır.'],
  ['tdv-tevrat-kaynak', 'tdv-islam-ansiklopedisi', 'tdv-tevrat.html', '“Tevrat” maddesi', TDV + 'tevrat', 'tr', 'Tevrat’ın dört farklı kaynaktan', 'ileri sürülmüştür.'],
  ['tdv-tevrat-samiri', 'tdv-islam-ansiklopedisi', 'tdv-tevrat.html', '“Tevrat” maddesi', TDV + 'tevrat', 'tr', 'Sâmirîler’in Tevrat’ı ile', 'farklılık vardır.'],
  ['bham-tarih', 'birmingham-kuran-parsomeni', 'bham.html', 'üniversitenin tanıtım sayfası', 'https://www.birmingham.ac.uk/facilities/cadbury/birmingham-quran-mingana-collection/birmingham-quran/what-is', 'en', 'The result of radiocarbon dating', '95.4% probability.'],
  ['bham-kapsam', 'birmingham-kuran-parsomeni', 'bham-news.html', 'üniversitenin 22 Temmuz 2015 haberi', 'https://www.birmingham.ac.uk/news-archive/2015/birmingham-quran-manuscript-dated-among-the-oldest-in-the-world', 'en', 'Consisting of two parchment leaves', 'known as Hijazi.'],
  ['bham-hayvan', 'birmingham-kuran-parsomeni', 'bham-news.html', 'üniversitenin 22 Temmuz 2015 haberi', 'https://www.birmingham.ac.uk/news-archive/2015/birmingham-quran-manuscript-dated-among-the-oldest-in-the-world', 'en', 'the strong probability that the animal', 'shortly afterwards.'],
  ['bham-olum', 'birmingham-kuran-parsomeni', 'bham-faqs.html', 'üniversitenin sık sorulanlar sayfası', 'https://www.birmingham.ac.uk/facilities/cadbury/birmingham-quran-mingana-collection/birmingham-quran/faqs', 'en', 'The radiocarbon result gives the date range', 'of the manuscript.'],
  ['bham-murekkep', 'birmingham-kuran-parsomeni', 'bham-faqs.html', 'üniversitenin sık sorulanlar sayfası', 'https://www.birmingham.ac.uk/facilities/cadbury/birmingham-quran-mingana-collection/birmingham-quran/faqs', 'en', 'The inks have not been age-tested', 'dating inks.'],
  ['sanaa-lab', 'islamic-awareness-karbon', 'islamic-awareness.html', 'radyokarbon sayfası', 'https://www.islamic-awareness.org/quran/text/mss/radio.html', 'en', 'the radiocarbon dating results from the labs in Arizona', 'very close agreement.'],
  ['sanaa-lyon', 'islamic-awareness-karbon', 'islamic-awareness.html', 'radyokarbon sayfası', 'https://www.islamic-awareness.org/quran/text/mss/radio.html', 'en', 'One may conclude that the radiocarbon tests', 'irreproducibility.'],
  ['bham-vahiy', 'birmingham-kuran-parsomeni', 'bham.html', 'üniversitenin tanıtım sayfası', 'https://www.birmingham.ac.uk/facilities/cadbury/birmingham-quran-mingana-collection/birmingham-quran/what-is', 'en', 'the Prophet Muhammad received', 'around 650.'],
  ['tubingen', 'tubingen-kuran-parcasi', 'tub.html', 'üniversitenin 10 Kasım 2014 bülteni', 'https://uni-tuebingen.de/en/university/news-and-publications/press-release/raritaet-entdeckt-koranhandschrift-stammt-aus-der-fruehzeit-des-islam/', 'en', 'Expert analysis of three samples', 'Prophet Mohammed.'],
  ['sadeghi', 'sadeghi-bergmann-2010', 'sadeghi.html', 'özet (s. 343-436)', 'https://brill.com/view/journals/arab/57/4/article-p343_1.xml', 'en', 'The essay discusses a manuscript', 'text type.'],
  ['sanaa-karbon', 'sadeghi-bergmann-2010', 'islamic-awareness.html', 'islamic-awareness.org aktarımı (ikinci elden)', 'https://www.islamic-awareness.org/quran/text/mss/radio.html', 'en', 'It has a 95%', '578 CE and 669 CE'],
  ['van-putten', 'van-putten-2019', 'vanputten2.html', 'özet (BSOAS 82/2)', 'https://hdl.handle.net/1887/79373', 'en', 'It is argued that such consistency', 'first century.'],
  ['van-putten-sonuc', 'van-putten-2019', 'vanputten.html', 'sonuç bölümü (BSOAS 82/2)', 'https://doi.org/10.1017/S0041977X19000338', 'en', 'The manuscripts examined in this study', 'ʿAffān.'],
  ['shoemaker-sinir', 'shoemaker-karbon-2023', 'shoe-blog.html', 'yazarın yazısı', 'https://ehrmanblog.org/radiocarbon-dating-of-the-quran-has-it-solved-the-problem-guest-post-by-stephen-shoemaker/', 'en', 'Within a range of centuries, then', 'rather than centuries.'],
  ['shoemaker-lab', 'shoemaker-karbon-2023', 'shoe-blog.html', 'yazarın yazısı', 'https://ehrmanblog.org/radiocarbon-dating-of-the-quran-has-it-solved-the-problem-guest-post-by-stephen-shoemaker/', 'en', 'a folio dated to 611-660', '388-535.'],
  ['shoemaker-sekizinci', 'shoemaker-karbon-2023', 'shoe-blog.html', 'yazarın yazısı', 'https://ehrmanblog.org/radiocarbon-dating-of-the-quran-has-it-solved-the-problem-guest-post-by-stephen-shoemaker/', 'en', 'There can be little question', 'solidly confirms.'],
  ['fudge', 'fudge-2025', 'shoerev.html', 'inceleme makalesi (BSOAS 88/3)', 'https://www.cambridge.org/core/product/118AF4B5308122CE4AEAAAF257E97680', 'en', 'The sources are far more complex', 'treatment.'],
  ['isaya', 'isaya-tomari', 'isaiah.html', 'müzenin tanıtım sayfası', 'http://dss.collections.imj.org.il/isaiah', 'en', 'Dating from ca. 125 BCE', 'scrolls\' discovery.'],
  ['isaya-fark', 'isaya-tomari', 'isaiah.html', 'müzenin tanıtım sayfası', 'http://dss.collections.imj.org.il/isaiah', 'en', 'The version of the text is generally', 'and corrections.'],
  ['kumran-tarih', 'kumran-iaa', 'iaa.html', 'giriş sayfası', 'https://www.deadseascrolls.org.il/learn-about-the-scrolls/introduction', 'en', 'Scroll dates range from', '70 ce'],
  ['kumran-benzer', 'kumran-iaa', 'iaa.html', 'giriş sayfası', 'https://www.deadseascrolls.org.il/learn-about-the-scrolls/introduction', 'en', 'Many biblical manuscripts closely', 'language and spelling.'],
  ['masora', 'britannica', 'brit-masoretic.html', '“Masoretic text” maddesi', 'https://www.britannica.com/topic/Masoretic-text', 'en', 'This monumental work was begun', 'Hebrew Old Testament'],
  ['isa-tarih', 'britannica', 'brit-jesus.html', '“Jesus” maddesi', 'https://www.britannica.com/biography/Jesus', 'en', 'born c. 6–4 BCE', 'Jerusalem)'],
  ['musa-tarih', 'britannica', 'brit-moses.html', '“Moses” maddesi', 'https://www.britannica.com/biography/Moses-Hebrew-prophet', 'en', 'Flourished: 14th–13th', 'bce'],
  ['p52', 'nongbri-p52-2020', 'p52.html', 'özet (NTS 66/4)', 'https://www.cambridge.org/core/journals/new-testament-studies/article/abs/palaeography-precision-and-publicity-further-thoughts-on-pryliii457-p52/1D4E56BF0E9D4DDDA313D0C2754E2F28', 'en', 'Yet the date generally assigned', 'precise date.'],
  ['p52-aralik', 'nongbri-p52-2020', 'p52.html', 'özet (NTS 66/4)', 'https://www.cambridge.org/core/journals/new-testament-studies/article/abs/palaeography-precision-and-publicity-further-thoughts-on-pryliii457-p52/1D4E56BF0E9D4DDDA313D0C2754E2F28', 'en', 'the range of possible palaeographic dates', 'third century.'],
  ['sina', 'codex-sinaiticus-bl', 'bl-sin.html', 'katalog kaydı, Add MS 43725', 'https://searcharchives.bl.uk/catalog/032-002169711', 'en', 'Date Range: 2nd quarter', '3rd quarter of the 4th century'],
  ['sina-duzeltme', 'codex-sinaiticus-bl', 'bl-sin.html', 'katalog kaydı, Add MS 43725', 'https://searcharchives.bl.uk/catalog/032-002169711', 'en', 'Includes numerous corrections', 'later correctors.'],
  ['ebubekir', 'britannica', 'brit-rasidun.html', '“Rashidun” maddesi', 'https://www.britannica.com/topic/Rashidun', 'en', 'Abū Bakr (reigned', '644–656)'],
];
for (const [id, eser, dosya, yer, url, dil, bas, son] of WEB) try {
  const m = metin(dosya); const i = m.indexOf(bas); if (i < 0) throw new Error('Başlangıç yok: ' + bas);
  const j = m.indexOf(son, i); if (j < 0 || j - i > 900) throw new Error('Bitiş yok/uzak: ' + son);
  alinti.push({ id, eser, yer, url, dil, ozgun_metin: m.slice(i, j + son.length).replace(/ ([,.;)])/g, '$1'), dogrulama: 'Sayfadan betikle kopyalandı.', notlar: '' });
} catch (e) { hata(id, e); }
const HD = [
  ['vahiy-mucizesi-buhari-4981', [7426], 'ما من الأنبياء', 'يوم القيامة'],
  ['kuran-toplanmasi-buhari-4986', [7433], 'أرسل إلي أبو بكر', 'بنت عمر'],
  ['mushaflarin-cogaltilmasi-buhari-4987', [7434], 'أن حذيفة بن اليمان', 'أن يحرق'],
  ['vahiy-yazimi-buhari-4990', [7438], 'لما نزلت', 'أولي الضرر'],
  ['yedi-harf-buhari-4992', [7441], 'سمعت هشام بن حكيم', 'ما تيسر منه'],
  ['arza-buhari-4998', [7449], 'كان يعرض على النبي', 'الذي قبض، وكان'],
  ['ehli-kitaba-sormak-buhari-7523', [11152], 'يا معشر المسلمين', 'أنزل عليكم'],
];
const hadisler = [];
for (const [id, ss, bas, son] of HD) try {
  const p = await sayfa(1681, ss[0]); let bab = p.baslik;
  hadisler.push({ id, bab, yer: `c. ${p.cilt}, s. ${p.no}`, url: `https://shamela.ws/book/1681/${ss[0]}`, ozgun_metin: kiyi(kes(p.metin.replace(/⦗[٠-٩]+⦘\s*/g, ''), bas, son)).replace(/،? وَ?كَانَ$/, ''), dogrulama: 'shamela.ws sayfasından betikle kopyalandı; sayfa numarası işareti çıkarıldı.' });
} catch (e) { hata(id, e); }
const yaz = (ad, v) => writeFileSync(join(B, ad), JSON.stringify(v, null, 2));
yaz('hadisler.json', { kayitlar: hadisler });
yaz('alintilar.json', { kayitlar: alinti, bulunamayanlar: [
  { konu: 'TDV “Tahrif”, “Kıraat”, “Hâfız” maddeleri', neden: 'Site tarayıcı doğrulaması istedi (403); kullanılmadı.' },
  { konu: 'codexsinaiticus.org', neden: 'Bağlantı zaman aşımı; tarih British Library katalog kaydından alındı.' },
  { konu: 'Sadeghi–Bergmann 2010 makalesinin tam metni', neden: 'Ücretli; yalnız özet okundu. 578-669 aralığı islamic-awareness.org aktarımından (ikinci elden).' },
  { konu: 'Shoemaker, Creating the Qur\'an (2022) kitabı', neden: 'PDF açılamadı; yazarın aynı bölümü özetleyen kendi yazısı kullanıldı.' },
] });
for (const x of [...alinti, ...hadisler]) console.log(x.id, '|', x.yer, '|', x.bab ?? '', '|', x.ozgun_metin.replace(/[\u064B-\u065F]/g, '').slice(0, 420));
