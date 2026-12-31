// Alıntıları indirilen sayfalardan ayıklar → kaynaklar.json. İşaretler yalnız yer bulmak içindir (harekesiz); alıntı sayfadan birebir kopyalanır.
import { readFileSync, writeFileSync } from 'node:fs';
import { indir, sayfa } from './al.mjs';
const HAREKE = /[\u064B-\u0652\u0670\u0640\u200b-\u200f\u202a-\u202e]/;
function esle(metin) {
  let s = ''; const yer = [];
  for (let i = 0; i < metin.length; i++) { let c = metin[i]; if (HAREKE.test(c)) continue; if (/\s/.test(c)) { if (s.endsWith(' ')) continue; c = ' '; } if (/[أإآٱ]/.test(c)) c = 'ا'; s += c; yer.push(i); }
  return { s, yer };
}
const cip = (m) => esle(m).s;
function kes(metin, bas, son) {
  const { s, yer } = esle(metin); const b = s.indexOf(cip(bas)); if (b < 0) throw new Error('Başlangıç yok: ' + bas);
  const e = s.indexOf(cip(son), b); if (e < 0) throw new Error('Bitiş yok: ' + son);
  let k = yer[e + cip(son).length - 1] + 1; while (k < metin.length && HAREKE.test(metin[k])) k++;
  // Açılışı kesimin dışında kalan yetim tırnak kapanışını at
  const yetim = (x) => (x.includes('»') && !x.includes('«') ? x.replace(/»/g, '') : x);
  return yetim(metin.slice(yer[b], k)).replace(/⦗[^⦘]*⦘/g, ' ').replace(/«[\d٠-٩]+»/g, '').replace(/\s+/g, ' ').trim();
}
const S = [
  ['tirmizi-2092', 'tirmizi', 7895, 3661, 'جاءت امرأة سعد', 'وما بقي فهو لك'],
  ['tirmizi-2092-hukum', 'tirmizi', 7895, 3661, 'هذا حديث حسن صحيح', 'بن عقيل'],
  ['arnaut-2891', 'ebu-davud', 117359, 2406, 'إسناده محتمل للتحسين', 'من طريقه'],
  ['ebu-davud-duzeltme', 'ebu-davud', 117359, 2407, 'أخطأ فيه بشر', 'يوم اليمامة'],
  ['buhari-4577', 'buhari', 1681, 6694, 'عادني النبي', 'في أولادكم﴾'],
  ['buhari-4578', 'buhari', 1681, 6696, 'كان المال للولد', 'الشطر والربع'],
  ['buhari-6732', 'buhari', 1681, 10051, 'ألحقوا الفرائض', 'رجل ذكر'],
  ['buhari-6736', 'buhari', 1681, 10058, 'سئل أبو موسى', 'هذا الحبر فيكم'],
  ['buhari-2587', 'buhari', 1681, 4106, 'أعطاني أبي عطية', 'فرد عطيته'],
  ['ibn-kesir-4-7', 'ibn-kesir', 8473, 1001, 'كان المشركون يجعلون', 'ولا الأطفال شيئا'],
  ['ibn-kesir-4-11', 'ibn-kesir', 8473, 1007, 'فإن أهل الجاهلية', 'وتجشم المشقة'],
  ['ibn-kesir-cabir', 'ibn-kesir', 8473, 1007, 'حديث جابر الأول', 'ولم يكن له بنات'],
  ['ibn-kesir-itiraz', 'ibn-kesir', 8473, 1008, 'لما نزلت الفرائض', 'ولا يحوز الغنيمة'],
  ['ibn-kesir-nef', 'ibn-kesir', 8473, 1011, 'النفع متوقع', 'في أصل الميراث'],
  ['kurtubi-sebep', 'kurtubi', 20855, 1728, 'إن أهل الجاهلية كانوا', 'أن لكل صغير وكبير حظه'],
  ['kurtubi-ana-bir', 'kurtubi', 20855, 1748, 'فأجمع العلماء على أن الإخوة فيها', 'للأم'],
  ['kurtubi-zeyd', 'kurtubi', 20855, 1727, 'وكان هذا أعدل', 'المفضل في الأصل'],
  ['razi-nafaka', 'razi', 23635, 1651, 'أن خروج المرأة أقل', 'إلى المال أحوج'],
  ['razi-akil', 'razi', 23635, 1651, 'أن الرجل أكمل حالا', 'أزيد'],
  ['razi-kefa', 'razi', 23635, 1652, 'كفى للذكر', 'بالكلية'],
  ['icma-evlat', 'el-icma', 12445, 68, 'وأجمعوا على أن مال الميت', 'الأنثيين'],
  ['icma-iki-kiz', 'el-icma', 12445, 68, 'وأجمعوا على أن للأنثيين', 'الثلثين'],
  ['icma-koca', 'el-icma', 12445, 70, 'وأجمعوا أن له الربع', 'ولد ولد'],
  ['icma-kari', 'el-icma', 12445, 70, 'وأجمعوا أنها ترث الثمن', 'ولد ابن'],
  ['icma-ana-bir', 'el-icma', 12445, 71, 'فإن ترك أخا وأختا من أمه', 'على الأنثى'],
  ['icma-erkek-kiz-kardes', 'el-icma', 12445, 69, 'أن رجلا لو ترك', 'الأنثيين'],
  ['icma-cocuk-nafaka', 'el-icma', 12445, 82, 'وأجمعوا على أن على المرء', 'لا مال لهم'],
  ['icma-varise-vasiyet', 'el-icma', 12445, 75, 'وأجمعوا على أنه لا وصية', 'ذلك'],
  ['bidaye-evlat', 'bidayetul-muctehid', 21739, 813, 'وأجمع المسلمون على أن ميراث', 'لها النصف'],
  ['bidaye-esler', 'bidayetul-muctehid', 21739, 815, 'وأجمع العلماء على أن ميراث الرجل', 'فالثمن'],
  ['bidaye-anne-baba', 'bidayetul-muctehid', 21739, 815, 'وأجمعوا على أن فرض الأبوين', 'السدس'],
  ['bidaye-garraveyn', 'bidayetul-muctehid', 21739, 816, 'وقالوا في الثانية', 'السدسان'],
  ['bidaye-ibn-abbas', 'bidayetul-muctehid', 21739, 816, 'وقال أيضا في الثانية', 'وللأب ما بقي'],
  ['bidaye-kardesler', 'bidayetul-muctehid', 21739, 817, 'لما أجمعوا على توريث الإخوة', 'البنات'],
  ['bidaye-kiz-kardes', 'bidayetul-muctehid', 21739, 817, 'أما الأخت إذا انفردت', 'مع البنات'],
  ['bidaye-sad', 'bidayetul-muctehid', 21739, 813, 'فذهب الجمهور إلى أن لهما الثلثين', 'النصف'],
  ['bidaye-musterek', 'bidayetul-muctehid', 21739, 818, 'وبالتشريك قال', 'والثوري'],
  ['bidaye-musterek-karsi', 'bidayetul-muctehid', 21739, 818, 'وقال به من فقهاء الأمصار: أبو حنيفة', 'وأحمد'],
  ['bidaye-avl', 'bidayetul-muctehid', 21739, 821, 'وبالعول قال جمهور', 'إلا ابن عباس'],
  ['bidaye-red-karsi', 'bidayetul-muctehid', 21739, 824, 'فكان زيد لا يقول بالرد', 'والشافعي'],
  ['bidaye-red', 'bidayetul-muctehid', 21739, 824, 'وقال جل الصحابة', 'والبصريين'],
  ['mugni-kiz-baba', 'el-mugni', 8463, 2599, 'ولهذا كان للأب السدس مع البنت', 'بالتعصيب'],
  ['mugni-umer', 'el-mugni', 8463, 2601, 'وإذا كان زوج وأبوان', 'وما بقي فللأب'],
  ['mugni-ibn-abbas', 'el-mugni', 8463, 2601, 'وجعل ابن عباس ثلث المال', 'ولا إخوة'],
  ['mugni-baba-bir-erkek', 'el-mugni', 8463, 2603, 'ولو كان مكان ولد الأبوين عصبة', 'في قرابة الأم'],
  ['mugni-baba-bir-kiz', 'el-mugni', 8463, 2603, 'ولو كان مكانهم أخوات', 'لا يرى العول'],
  ['mugni-avl', 'el-mugni', 8463, 2604, 'ومعنى العول أن تزدحم', 'عن وفائهم'],
  ['mugni-avl-ittifak', 'el-mugni', 8463, 2605, 'ولا نعلم اليوم قائلا', 'بالعول'],
  ['mugni-mubahele', 'el-mugni', 8463, 2604, 'إن الذي أحصى رمل', 'موضع الثلث'],
  ['mugni-ana-bir', 'el-mugni', 8463, 2604, 'فسوى بين الذكر والأنثى', 'على بعض'],
  ['mugni-hibe', 'el-mugni', 8463, 2375, 'فالتسوية المستحبة', 'الأنثيين'],
  ['mugni-hibe-gerekce', 'el-mugni', 8463, 2376, 'ولأن الذكر أحوج', 'والأنثى لها ذلك'],
  ['mugni-nafaka', 'el-mugni', 8463, 3571, 'نفقة الزوجة واجبة', 'والإجماع'],
  ['minhac-red', 'minhacut-talibin', 12096, 207, 'وأفتى المتأخرون', 'غير الزوجين'],
  ['mugni-nafaka-zengin', 'el-mugni', 8463, 3572, 'موسرين، فعليه', 'نفقة الموسرين'],
  ['mugni-ilk-avl', 'el-mugni', 8463, 2604, 'وهي أول مسألة عائلة', 'رضي الله عنه'],
  ['mugni-red-ebu-hanife', 'el-mugni', 8463, 2617, 'فإن الفاضل عن ذوي الفروض', 'إلا الزوج والزوجة'],
  ['mugni-huccet', 'el-mugni', 8463, 2601, 'والحجة معه', 'على مخالفته'],
  ['mugni-red-hanbeli', 'el-mugni', 8463, 2619, 'وما بقي يرد عليهن', 'سهامهن'],
  ['mugni-bidaye-musterek-ahmed', 'el-mugni', 8463, 2602, 'فذهب أحمد', 'بالفروض'],
];
const kayitlar = [];
for (const [id, eser, kitap, no, bas, son] of S) {
  const r = sayfa(kitap, no); const c = /ج(\d+)/.exec(r.baslik)?.[1], s = /ص(\d+)/.exec(r.baslik)?.[1];
  try { kayitlar.push({ id, eser, cilt_sayfa: c ? `c. ${c}, s. ${s}` : `s. ${s}`, url: `https://shamela.ws/book/${kitap}/${no}`, ozgun_metin: kes(r.metin, bas, son), dogrulama: 'sayfadan-kopyalandi' }); } catch (h) { console.error('!!', id, h.message); }
}
const ham = readFileSync(new URL('../cok-eslilik/indirilen/nisa.txt', import.meta.url), 'utf8');
const isk = (m) => m.toLowerCase().normalize('NFC').replace(/i̇/g, 'i').replace(/ş|§/g, '').replace(/[ğgımnrtiî]/g, '').replace(/[iî]/g, '').replace(/[^a-zâîûöüç]/g, '');
const iskHam = isk(ham);
for (const [id, yer, metin] of [
  ['elmalili-soru', 's. 1302', 'Zamanımız efkârını işgal eden bu suali müfessirîn ve fukaha mevzui bahs ederek'],
  ['elmalili-nafaka', 's. 1302', 'aile hayatında infak mükellefiyyeti erkeğe tahmil olunmuştur'],
  ['elmalili-4-34', 's. 1350', "Ve kadınların mirastan nasibleri yarım olması bilhassa bu sebeble alâkadardır"],
  ['elmalili-mal', 's. 1304', 'kadının malı kendine kalmalı'],
  ['elmalili-gorev', 's. 1350', 'kadın malına göz diken, ve vazifei infakı yapmayan'],
  ['elmalili-ilk-taksim', 's. 1300-1301', 'işbu âyet mucebince islâmda ilk'],
]) { if (!iskHam.includes(isk(metin))) console.error('!! Elmalılı eşleşmedi', id); kayitlar.push({ id, eser: 'elmalili', cilt_sayfa: yer, url: 'https://archive.org/download/Elmalili-Tefsiri/4-Nisa.pdf', ozgun_metin: metin, dil: 'tr', dogrulama: 'PDF metin katmanından; kayıp harfler onarıldı, kalan harfler ham metinle karşılaştırıldı' }); }
const duz = (h) => h.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, '').replace(/<[^>]+>/g, ' ').replace(/&#(x?[0-9a-fA-F]+);/g, (_, n) => String.fromCodePoint(n[0] === 'x' ? parseInt(n.slice(1), 16) : +n)).replace(/&nbsp;/g, ' ').replace(/&quot;/g, '"').replace(/&uuml;/g,'ü').replace(/&ouml;/g,'ö').replace(/&ccedil;/g,'ç').replace(/&Ccedil;/g,'Ç').replace(/&acirc;/g,'â').replace(/\s+/g, ' ');
const K = 'https://kurul.diyanet.gov.tr/tr/fetva/';
for (const [id, eser, yer, url, alinti, dil] of [
  ['tmk-495', 'turk-medeni-kanunu', 'madde 495', 'https://av-saimincekas.com/kanun/turk-medeni-kanunu/madde-495-tmk/', 'Çocuklar eşit olarak mirasçıdırlar', 'tr'],
  ['tmk-499', 'turk-medeni-kanunu', 'madde 499', 'https://av-saimincekas.com/kanun/turk-medeni-kanunu/madde-499-tmk/', 'Mirasbırakanın altsoyu ile birlikte mirasçı olursa, mirasın dörtte biri', 'tr'],
  ['diyk-ikili-birli', 'diyk-miras-fetvalari', '12 Temmuz 2017 tarihli cevap', K + 'tasinmaz-mallar-miras-kaldiginda-kiz-ve-erkek-evlat-bunlari-esit-olarak-mi-paylasirlar-/0193c42d-92fa-7a76-480e-a4e08bc6dd97', 'erkek ile kız evlatlar mirası ikili birli paylaşırlar', 'tr'],
  ['diyk-bagis', 'diyk-miras-fetvalari', '9 Nisan 2025 tarihli cevap', K + 'insanin-hayatta-iken-cocuklari-arasinda-ayrim-yaparak/0198bbcb-a2f2-7a05-9a91-4e49b07acb98', 'Anne ve babanın hayattayken çocuklarına mal bağışlamasında eşit davranması esastır', 'tr'],
  ['hutbe-riza', 'diyanet-hutbe-miras', 'hutbe metni', 'https://diyanet.gov.tr/icerik/49638', 'vârislerin karşılıklı rızaya dayanarak mirası kendi aralarında diledikleri şekilde taksim etmelerini de meşru görmüştür', 'tr'],
  ['hutbe-kiz', 'diyanet-hutbe-miras', 'hutbe metni', 'https://diyanet.gov.tr/icerik/49638', 'Kız çocuklarına haklarını tam vermemek', 'tr'],
  ['sultan-sayim', 'islamonline-miras', 'Salâhuddin Sultan’dan aktarım', 'https://fiqh.islamonline.net/%d8%a7%d9%84%d8%ad%d9%83%d9%85%d8%a9-%d9%85%d9%86-%d8%a7%d8%ae%d8%aa%d9%84%d8%a7%d9%81-%d8%a7%d9%84%d9%85%d9%8a%d8%b1%d8%a7%d8%ab-%d8%a8%d9%8a%d9%86-%d8%a7%d9%84%d8%b0%d9%83%d8%b1-%d9%88%d8%a7%d9%84/', 'أن هناك أكثر من ثلاثين حالة تأخذ فيها المرأة مثل الرجل أو أكثر منه', 'ar'],
  ['hrw-tunus', 'hrw-tunus-2018', '6 Eylül 2018', 'https://www.hrw.org/news/2018/09/06/tunisia-ennahda-rejects-inheritance-equality', 'allowed people to opt out of the equality rule', 'en'],
  ['misir-oran', 'legal-agenda-misir', '“ridva” bölümü', 'https://english.legal-agenda.com/?p=19805', '95.5% of women in the governorates of Sohag and Qena do not receive their proper', 'en'],
]) { const m = duz(indir(url)); if (!m.includes(alinti)) console.error('!! sayfada yok', id, m.length); kayitlar.push({ id, eser, cilt_sayfa: yer, url, ozgun_metin: alinti, dil, dogrulama: 'sayfadan-kopyalandi' }); }
const bulunamayanlar = ['sunnah.com ve TDV İslâm Ansiklopedisi otomatik erişime kapalıydı; hadisler Şâmile’deki baskılardan alındı, TDV kullanılmadı.', 'Türk Medenî Kanunu’nun resmî metni (mevzuat.gov.tr) indirilemedi; bir hukuk sitesinden okundu.', 'Salâhuddin Sultan’ın kitabının aslı görülmedi; IslamOnline’ın aktarımı kullanıldı.', 'Yukarı Mısır araştırmasının (yüzde 95,5) aslı görülmedi; Legal Agenda’nın aktarımı kullanıldı.'];
writeFileSync(new URL('./kaynaklar.json', import.meta.url), JSON.stringify({ konu: 'miras', tarih: '2026-12-31', kayitlar, bulunamayanlar }, null, 1));
for (const k of kayitlar) console.log(k.id, '|', k.cilt_sayfa, '|', k.ozgun_metin.replace(/[\u064B-\u0652]/g, '').slice(0, 420));
