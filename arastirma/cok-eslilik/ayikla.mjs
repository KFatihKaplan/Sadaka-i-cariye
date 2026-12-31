// Alıntıları indirilen sayfalardan ayıklar ve kaynaklar.json'a yazar. Başlangıç/bitiş işaretleri
// yalnız YER BULMAK içindir (harekesiz karşılaştırılır); alıntının kendisi sayfadan birebir kopyalanır.
import { readFileSync, writeFileSync } from 'node:fs';
import { indir, duz, shamela } from './al.mjs';
const HAREKE = /[\u064B-\u0652\u0670\u0640\u200b-\u200f\u202a-\u202e]/;
function esle(metin) {
  let s = ''; const yer = [];
  for (let i = 0; i < metin.length; i++) {
    let c = metin[i];
    if (HAREKE.test(c)) continue;
    if (/\s/.test(c)) { if (s.endsWith(' ')) continue; c = ' '; }
    if (/[أإآٱ]/.test(c)) c = 'ا';
    s += c; yer.push(i);
  }
  return { s, yer };
}
const cip = (m) => esle(m).s;
export function kes(metin, bas, son) {
  const { s, yer } = esle(metin);
  const b = s.indexOf(cip(bas)); if (b < 0) throw new Error('Başlangıç yok: ' + bas);
  const e = s.indexOf(cip(son), b); if (e < 0) throw new Error('Bitiş yok: ' + son);
  let k = yer[e + cip(son).length - 1] + 1;
  while (k < metin.length && HAREKE.test(metin[k])) k++;
  return metin.slice(yer[b], k).replace(/⦗[^⦘]*⦘/g, ' ').replace(/«\d+»|«[٠-٩]+»/g, '').replace(/\s+/g, ' ').trim();
}
// id, eser, kitap, sayfa, başlangıç, bitiş, Türkçe aktarım
const S = [
  ['buhari-4574', 'buhari', 1681, 6688, 'أنه سأل عائشة', 'من النساء سواهن'],
  ['buhari-5127', 'buhari', 1681, 7639, 'أن النكاح في الجاهلية', 'إلا نكاح الناس اليوم'],
  ['buhari-5230', 'buhari', 1681, 7809, 'سمعت رسول الله', 'ويؤذيني ما آذاها'],
  ['buhari-3110', 'buhari', 1681, 4920, 'وإني لست أحرم حلالا', 'وبنت عدو الله أبدا'],
  ['ebu-davud-2241', 'ebu-davud', 117359, 1826, 'أسلمت وعندي ثمان', 'اختر منهن أربعا"'],
  ['ibn-abdilber-senet', 'ebu-davud', 117359, 1827, 'قال ابن عبد البر', 'والأصول تعضدها'],
  ['tirmizi-1128', 'tirmizi', 7895, 1940, 'أسلم وله عشر نسوة', 'أربعا منهن'],
  ['ebu-davud-2133', 'ebu-davud', 117359, 1739, 'من كانت له امرأتان، فمال', 'وشقه مائل'],
  ['ebu-davud-2134', 'ebu-davud', 117359, 1740, 'كان رسول الله', 'يعني القلب'],
  ['kurtubi-sinirsiz', 'kurtubi', 20855, 1682, 'وقال الضحاك والحسن', 'على أربع'],
  ['kurtubi-korku-genel', 'kurtubi', 20855, 1683, 'إذ قد أجمع المسلمون', 'أعم من ذلك'],
  ['kurtubi-adalet', 'kurtubi', 20855, 1690, 'فمنع من الزيادة', 'على وجوب ذلك'],
  ['kurtubi-cariye', 'kurtubi', 20855, 1690, 'أو ما ملكت أيمانكم) يريد الإماء', 'فما ملكت يمينه'],
  ['kurtubi-4-129', 'kurtubi', 20855, 2077, 'أخبر تعالى بنفي الاستطاعة', 'دون بعض'],
  ['kurtubi-mucahid', 'kurtubi', 20855, 2077, 'قال مجاهد: لا تتعمدوا', 'مما يستطاع'],
  ['taberi-katade', 'taberi', 7798, 4201, 'وكان الرجل في الجاهلية يتزوج العشر', 'إلى أربع'],
  ['taberi-kureys', 'taberi', 7798, 4199, 'أن قريشا', 'فنهوا عن ذلك'],
  ['taberi-tercih', 'taberi', 7798, 4205, 'وأولى هذه الأقوال', 'من واحدة إلى الأربع'],
  ['ibn-kesir-sinir', 'ibn-kesir', 8473, 991, 'لأن المقام مقام امتنان', 'لذكره'],
  ['ibn-kesir-icma', 'ibn-kesir', 8473, 991, 'وهذا الذي قاله الشافعي', 'بلا حصر'],
  ['ibn-kesir-tek', 'ibn-kesir', 8473, 994, 'فمن خاف من ذلك', 'فيقتصر على واحدة'],
  ['ibn-kesir-la-teulu', 'ibn-kesir', 8473, 994, 'والصحيح قول الجمهور', 'لا تجوروا'],
  ['ibn-kesir-4-24', 'ibn-kesir', 8473, 1038, 'وحرم عليكم الأجنبيات', 'وهن المزوجات'],
  ['ibn-kesir-4-24-esir', 'ibn-kesir', 8473, 1038, 'ملكتموهن بالسبي', 'فإن الآية نزلت في ذلك'],
  ['ibn-kesir-4-129', 'ibn-kesir', 8473, 1212, 'لن تستطيعوا أيها الناس', 'والشهوة والجماع'],
  ['ibn-kesir-gaylan', 'ibn-kesir', 8473, 994, 'فهذه كلها شواهد', 'من حديث غيلان'],
  ['cessas-basamak', 'cessas', 7370, 1013, 'فإن خاف أن لا يعدل اقتصر من الأربع', 'اقتصر على الواحدة'],
  ['icma-dort', 'meratibul-icma', 12446, 58, 'واتفقوا على أن نكاح', 'صلى الله عليه وسلم'],
  ['icma-kadin', 'meratibul-icma', 12446, 61, 'واتفقوا أن من تزوجت', 'أو بفسخها'],
  ['icma-adalet', 'meratibul-icma', 12446, 60, 'وأجمعوا أن العدل', 'واجب'],
  ['mugni-dort', 'el-mugni', 8463, 2895, 'أجمع أهل العلم على هذا', 'أباح تسعا'],
  ['mugni-sart', 'el-mugni', 8463, 2903, 'أو لا يتزوج عليها، ولا يتسرى عليها', 'فلها فسخ النكاح'],
  ['mugni-sart-karsi', 'el-mugni', 8463, 2903, 'وأبطل هذه الشروط', 'وأصحاب الرأي'],
  ['mugni-iddet-nesep', 'el-mugni', 8463, 3500, 'ولأن العدة إنما اعتبرت', 'وهي في نكاحه'],
  ['mugni-iddet-rahim-bos', 'el-mugni', 8463, 3486, 'وقد تجب العدة مع العلم', 'ولزمتها العدة'],
  ['bidaye-sart', 'bidayetul-muctehid', 21739, 538, 'فقال مالك: إن اشترط ذلك', 'بعتق أو طلاق'],
  ['bidaye-dort', 'bidayetul-muctehid', 21739, 521, 'واتفق المسلمون على جواز', 'للأحرار من الرجال'],
  ['kasani-adalet', 'bedaius-sanai', 8183, 655, 'فعليه العدل بينهن', 'والبيتوتة'],
  ['kasani-tek', 'bedaius-sanai', 8183, 655, 'ندب', 'خوف ترك العدل في الزيادة'],
  ['kasani-sinir', 'bedaius-sanai', 8183, 655, 'قصر الإباحة في النكاح', 'خوف الجور في الزيادة'],
  ['ravza-mustehap', 'ravzatut-talibin', 499, 2692, 'والمستحب أن لا يزيد', 'حاجة ظاهرة'],
  ['kessaf-mustehap', 'kessaful-kina', 21642, 2175, 'أن لا يزيد على واحدة', 'من التعرض للمحرم'],
  ['ibn-kayyim-hikmet', 'ilamul-muvakkiin', 17798, 1119, 'ولو أبيح للمرأة', 'واشتدت الفتنة'],
  ['ibn-kayyim-mizac', 'ilamul-muvakkiin', 17798, 1119, 'لما كانت المرأة من عادتها', 'أقل من حركته'],
  ['menar-dar', 'tefsirul-menar', 12304, 1387, 'فمن تأمل الآيتين', 'والأمن من الجور'],
  ['menar-haram', 'tefsirul-menar', 12304, 1388, 'وبهذا يعلم أن تعدد', 'من عدم العدل'],
  ['menar-butlan', 'tefsirul-menar', 12304, 1388, 'فإن الحرمة عارضة', 'بطلان العقد'],
  ['menar-asil', 'tefsirul-menar', 12304, 1388, 'وإن تعدد الزوجات خلاف الأصل', 'امرأة واحدة'],
  ['menar-ruhsat', 'tefsirul-menar', 12304, 1394, 'جعل التعدد في الإسلام رخصة', 'الآية الكريمة'],
  ['menar-savas', 'tefsirul-menar', 12304, 1394, 'وفي كل بلاد تقع فيها حرب', 'زيادة فاحشة'],
  ['menar-cahiliye', 'tefsirul-menar', 12304, 1393, 'ولكن تعدد الزوجات لم يكن محدودا', 'مقيدا بشرط'],
];
const sayi = (n) => n;
const kayitlar = [];
for (const [id, eser, kitap, sayfa, bas, son] of S) {
  const r = await shamela(kitap, sayfa);
  const c = /ج(\d+)/.exec(r.baslik)?.[1], s = /ص(\d+)/.exec(r.baslik)?.[1];
  try {
    kayitlar.push({ id, eser, cilt_sayfa: c ? `c. ${c}, s. ${s}` : `s. ${s}`, url: `https://shamela.ws/book/${kitap}/${sayfa}`, ozgun_metin: kes(r.metin, bas, son), dogrulama: 'sayfadan-kopyalandi' });
  } catch (h) { console.error('!!', id, h.message); }
}
// Elmalılı: PDF metin katmanında ş/ğ/ı/İ kayıp. Elle onarılan metin, ham metinle harf harf (bu harfler dışında) karşılaştırılır.
const ham = readFileSync(new URL('./indirilen/nisa.txt', import.meta.url), 'utf8');
const iskelet = (m) => m.toLowerCase().normalize('NFC').replace(/i̇/g, 'i').replace(/[^a-zâîûöüç]/g, '');
const E = [
  ['elmalili-himaye', 's. 1287', "taaddüde müsaade de nev'i nisvanın sefaletine meydan vermemek ve tezyidi hars etmek hikmet ve faidesi tazammun etmiştir"],
  ['elmalili-asim', 's. 1289', 'adalet yapamıyacağını bilen bir adam birden ziyade tezevvüc ederse cevrden hazer etmediği için âsim olur. Fakat nikâhı da dörtten ziyade almış gibi batıl ve fasid olmaz'],
  ['elmalili-ibaha', 's. 1290', "Taaddüde gelince: Bunun esas itibariyle mahza bir müsaade ve ibaha olduğunda ve havfi cevr takdirinde mekruh bulunduğunda söz yoktur. Maamafih âyet bununda bazı ahvalde nedbini ve belki vücubunu iş'ardan hali değildir"],
  ['elmalili-tek-es', 's. 1488', 'Bunun için burada vahdeti zevceye teşvik eden nassın izahiyle beraber'],
];
for (const [id, yer, metin] of E) {
  if (!iskelet(ham).includes(iskelet(metin))) console.error('!! Elmalılı eşleşmedi', id);
  kayitlar.push({ id, eser: 'elmalili', cilt_sayfa: yer, url: 'https://archive.org/download/Elmalili-Tefsiri/4-Nisa.pdf', ozgun_metin: metin, dil: 'tr', dogrulama: 'PDF metin katmanından; kayıp ş/ğ/ı/İ harfleri onarıldı, kalan harfler ham metinle karşılaştırıldı' });
}
// Çağdaş kaynaklar: kısa alıntı, sayfada geçtiği doğrulanır.
const W = [
  ['pew-oran', 'pew-cok-eslilik-2020', '7 Aralık 2020', 'https://www.pewresearch.org/short-reads/2020/12/07/polygamy-is-rare-around-the-world-and-mostly-confined-to-a-few-regions/', 'Only about 2% of the global population lives in polygamous households', 'en'],
  ['pew-ulkeler', 'pew-cok-eslilik-2020', '7 Aralık 2020', 'https://www.pewresearch.org/short-reads/2020/12/07/polygamy-is-rare-around-the-world-and-mostly-confined-to-a-few-regions/', 'Fewer than 1% of Muslim men live with more than one spouse in Afghanistan, Pakistan, Bangladesh, Iran and Egypt', 'en'],
  ['henrich-ozet', 'henrich-tek-eslilik-2012', 's. 657 (özet)', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3260845/', 'normative monogamy reduces intra-household conflict', 'en'],
  ['henrich-yuzde85', 'henrich-tek-eslilik-2012', 's. 657', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3260845/', 'Approximately 85 per cent of societies in the anthropological record permit men to marry multiple wives', 'en'],
  ['henrich-babalik', 'henrich-tek-eslilik-2012', 'çok kocalılıkla ilgili bölüm', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3260845/', 'Polyandrous men face paternity uncertainty', 'en'],
  ['starkweather', 'starkweather-hames-2012', 'özet', 'https://digitalcommons.unl.edu/anthropologyfacpub/50/', 'although polyandry is rare it is not as rare as commonly believed', 'en'],
  ['iifa-dna', 'fikih-akademisi-karar-194', '194 (9/20) sayılı karar, 4. bölüm', 'https://iifa-aifi.org/en/33049.html', 'a means that can hardly fail in the verification of biological fatherhood', 'en'],
  ['rabita-dna', 'islamonline-dna-karari', 'karar metninin 3. maddesi (İngilizce çeviri)', 'https://fiqh.islamonline.net/en/establishing-paternity-through-dna/', 'nor is it lawful to give it priority over the', 'en'],
  ['tmk-145', 'turk-medeni-kanunu', 'madde 145', 'https://av-saimincekas.com/kanun/turk-medeni-kanunu/madde-145-tmk/', 'Eşlerden birinin evlenme sırasında evli bulunması', 'tr'],
  ['tck-230', 'turk-ceza-kanunu', 'madde 230/1', 'https://av-saimincekas.com/kanun/turk-ceza-kanunu/madde-230-tck/', 'Evli olmasına rağmen, başkasıyla evlenme işlemi yaptıran kişi, altı aydan iki yıla kadar hapis cezası ile cezalandırılır', 'tr'],
  ['diyk-sart', 'diyk-nikah-sartlari', '43 No.lu karar', 'https://kurul.diyanet.gov.tr/tr/kurul/karar/nikah-akdi-esnasinda-ileri-surulen-sartlar-baglayici-midir/01a1ca88-1db8-7a3f-aba6-fec0f3f4169c', 'Bu tür şartlara bağlılık gösterilmesi esastır', 'tr'],
];
for (const [id, eser, yer, url, alinti, dil] of W) {
  const m = duz(await indir(url).catch((e) => '')).replace(/\s+/g, ' ');
  if (!m.includes(alinti)) console.error('!! sayfada bulunamadı', id, m.length);
  kayitlar.push({ id, eser, cilt_sayfa: yer, url, ozgun_metin: alinti, dil, dogrulama: 'sayfadan-kopyalandi' });
}
const bulunamayanlar = [
  'TDV İslâm Ansiklopedisi “Çok Evlilik” maddesi: site 403 verdi, açılamadı; kullanılmadı.',
  'sunnah.com: 403 verdi; hadis metinleri Şâmile’deki baskılardan alındı.',
  'Dünya İslam Birliği (Râbıta) Fıkıh Meclisi 16. dönem DNA kararının resmî metni bulunamadı; IslamOnline’daki İngilizce çeviriden okundu.',
];
writeFileSync(new URL('./kaynaklar.json', import.meta.url), JSON.stringify({ konu: 'cok-eslilik', tarih: '2026-12-31', kayitlar, bulunamayanlar }, null, 1));
for (const k of kayitlar) console.log(k.id, '|', k.cilt_sayfa, '|', k.ozgun_metin.slice(0, 260));
