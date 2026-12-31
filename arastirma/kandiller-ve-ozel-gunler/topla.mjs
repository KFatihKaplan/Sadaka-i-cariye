// İndirilmiş sayfalardan alıntıları KESEREK hadisler.json, alintilar.json ve takvim.json üretir.
// "bas"/"son": yalnız yer bulmak için harekesiz arama anahtarıdır; kaydedilen metin sayfadan aynen kesilir.
//   node arastirma/kandiller-ve-ozel-gunler/topla.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { shamela } from './al.mjs';
const B = dirname(fileURLToPath(import.meta.url));
const HAREKE = /[\u064B-\u0652\u0670\u0640]/;
async function kes(k, s, bas, son) {
  const m = (await shamela(k, s)).metin.replace(/⦗[٠-٩]+⦘/g, ' ').replace(/\s+/g, ' ');
  let d = ''; const yer = [];
  for (let i = 0; i < m.length; i++) if (!HAREKE.test(m[i])) { d += m[i]; yer.push(i); }
  const a = d.indexOf(bas); if (a < 0) throw new Error(`bas yok ${k}/${s}: ${bas}`);
  const z = d.indexOf(son, a); if (z < 0) throw new Error(`son yok ${k}/${s}: ${son}`);
  let bitis = yer[z + son.length - 1] + 1; while (HAREKE.test(m[bitis] ?? '')) bitis++;
  return m.slice(yer[a], bitis).trim();
}
const NOT = 'shamela.ws sayfasından betikle kopyalandı.';
const H = [ // id, kitap, sayfa, bas, son, yer, bab
  ['kadir-gecesi-bagislanma-buhari-1901', 1681, 3035, 'من قام ليلة القدر', 'من ذنبه، ومن صام رمضان إيمانا واحتسابا غفر له ما تقدم من ذنبه', 'c. 3, s. 26', 'باب من صام رمضان إيمانا واحتسابا'],
  ['kadir-gecesi-tek-geceler-buhari-2017', 1681, 3211, 'تحروا ليلة القدر', 'من رمضان', 'c. 3, s. 46', 'باب تحري ليلة القدر في الوتر من العشر الأواخر'],
  ['kadir-gecesi-yirmi-yedi-muslim-762', 1727, 1715, 'والله الذي لا إله إلا هو', 'لا شعاع لها', 'c. 1, s. 525', 'باب الترغيب في قيام رمضان وهو التراويح'],
  ['ramazan-gelince-buhari-1899', 1681, 3032, 'إذا دخل شهر رمضان', 'الشياطين', 'c. 3, s. 25', 'باب هل يقال رمضان أو شهر رمضان'],
  ['iki-bayram-ebu-davud-1134', 117359, 966, 'قدم رسول الله', 'ويوم الفطر', 'c. 2, s. 345', 'باب صلاة العيدين'],
  ['bu-bizim-bayramimiz-buhari-952', 1681, 1552, 'دخل أبو بكر وعندي', 'وهذا عيدنا', 'c. 2, s. 17', 'باب سنة العيدين لأهل الإسلام'],
  ['kurban-gunu-once-namaz-buhari-951', 1681, 1551, 'إن أول ما نبدأ', 'سنتنا', 'c. 2, s. 16-17', 'باب سنة العيدين لأهل الإسلام'],
  ['arefe-asure-orucu-muslim-1162', 1727, 2670, 'صيام يوم عرفة', 'السنة التي قبله"', 'c. 2, s. 818-819', 'باب استحباب ثلاثة أيام من كل شهر وصوم يوم عرفة وعاشوراء والاثنين والخميس'],
  ['arefe-gunu-muslim-1348', 1727, 3214, 'ما من يوم أكثر', 'ما أراد هؤلاء', 'c. 2, s. 982-983', 'باب في فضل الحج والعمرة ويوم عرفة'],
  ['asure-musa-buhari-2004', 1681, 3194, 'قدم النبي', 'وأمر بصيامه', 'c. 3, s. 44', 'باب صيام يوم عاشوراء'],
  ['asure-dokuzuncu-gun-muslim-1134', 1727, 2595, 'لئن بقيت', 'التاسع', 'c. 2, s. 798', 'باب أي يوم يصام في عاشوراء'],
  ['sabanda-oruc-buhari-1969', 1681, 3144, 'كان رسول الله', 'في شعبان', 'c. 3, s. 38', 'باب صوم شعبان'],
  ['berat-bagislanma-ibn-mace-1390', 98138, 970, 'إن الله ليطلع', 'أو مشاحن', 'c. 2, s. 400', 'باب ما جاء في ليلة النصف من شعبان'],
  ['berat-ibadet-ibn-mace-1388', 98138, 969, 'إذا كانت ليلة النصف', 'حتى يطلع الفجر', 'c. 2, s. 399', 'باب ما جاء في ليلة النصف من شعبان'],
  ['pazartesi-dogum-muslim-1162', 1727, 2671, 'وسئل عن صوم الاثنين', 'أو أنزل علي فيه)', 'c. 2, s. 819', 'باب استحباب ثلاثة أيام من كل شهر وصوم يوم عرفة وعاشوراء والاثنين والخميس'],
  ['takvim-baslangici-buhari-3934', 1681, 5929, 'ما عدوا من مبعث', 'مقدمه المدينة', 'c. 5, s. 68', 'باب التاريخ من أين أرخوا التاريخ'],
];
const A = [ // id, eser, kitap, sayfa, bas, son, yer
  ['kesir-kadir-mubarek', 'ibn-kesir', 8473, 4487, 'يخبر الله تعالى أنه أنزل', 'وهي من شهر رمضان', 'c. 8, s. 441 (Kadr 1)'],
  ['kesir-kadir-bin-ay', 'ibn-kesir', 8473, 4489, 'وهذا القول بأنها أفضل', 'لا ما عداه', 'c. 8, s. 443 (Kadr 3)'],
  ['kesir-kadir-melek', 'ibn-kesir', 8473, 4490, 'أي: يكثر', 'لكثرة بركتها', 'c. 8, s. 444 (Kadr 4)'],
  ['kesir-duhan-kadir', 'ibn-kesir', 8473, 3743, 'يقول تعالى مخبرا عن القرآن', 'وكان ذلك في شهر رمضان', 'c. 7, s. 245 (Duhân 3)'],
  ['kesir-duhan-saban', 'ibn-kesir', 8473, 3744, 'ومن قال: إنها ليلة النصف', 'أنها في رمضان', 'c. 7, s. 246 (Duhân 3)'],
  ['kesir-ramazan', 'ibn-kesir', 8473, 550, 'يمدح تعالى شهر', 'القرآن العظيم فيه', 'c. 1, s. 501 (Bakara 185)'],
  ['kesir-ramazan-tekbir', 'ibn-kesir', 8473, 554, 'ولهذا أخذ كثير من العلماء', 'من هذه الآية', 'c. 1, s. 505 (Bakara 185)'],
  ['kesir-bakara-50', 'ibn-kesir', 8473, 309, 'وقد ورد أن هذا اليوم', 'كان يوم عاشوراء', 'c. 1, s. 260 (Bakara 50)'],
  ['kesir-isra', 'ibn-kesir', 8473, 2416, '(ليلا) أي في جنح', 'وهو بيت المقدس', 'c. 5, s. 5 (İsrâ 1)'],
  ['kesir-necm', 'ibn-kesir', 8473, 3949, 'هذه هي المرة الثانية', 'وكانت ليلة الإسراء', 'c. 7, s. 451 (Necm 13-15)'],
  ['kesir-kevser', 'ibn-kesir', 8473, 4549, 'والصحيح القول الأول', 'ثم ينحر نسكه', 'c. 8, s. 503 (Kevser 2)'],
  ['kesir-hac-37', 'ibn-kesir', 8473, 2840, 'إنما شرع لكم نحر', 'عما سواه', 'c. 5, s. 431 (Hac 37)'],
  ['kesir-enbiya', 'ibn-kesir', 8473, 2794, 'يخبر تعالى أن الله جعل', 'سعد في الدنيا والآخرة', 'c. 5, s. 385 (Enbiyâ 107)'],
  ['feth-kadir-kirk-gorus', 'fethul-bari', 1673, 2552, 'وقد اختلف العلماء في ليلة القدر', 'ليقع الجد في', 'c. 4, s. 262'],
  ['feth-kadir-tercih', 'fethul-bari', 1673, 2556, 'وأرجحها كلها', 'أحاديث هذا الباب', 'c. 4, s. 266'],
  ['feth-kadir-cumhur', 'fethul-bari', 1673, 2556, 'وأرجاها عند الجمهور', 'سبع وعشرين', 'c. 4, s. 266'],
  ['feth-mirac-vakti', 'fethul-bari', 1673, 4031, 'فإن في ذلك اختلافا كثيرا', 'عشرة أقوال', 'c. 7, s. 203'],
  ['feth-takvim-omer', 'fethul-bari', 1673, 4096, 'فقال عمر: الهجرة فرقت', 'فاتفقوا عليه', 'c. 7, s. 268'],
  ['feth-takvim-muharrem', 'fethul-bari', 1673, 4096, 'وإنما أخروه من ربيع', 'أن يجعل مبتدأ', 'c. 7, s. 268'],
  ['bidaye-mirac-27', 'el-bidaye', 4445, 1988, 'وقد أورد حديثا لا يصح', 'من رجب', 'c. 4, s. 270'],
  ['bidaye-regaib-isra', 'el-bidaye', 4445, 1988, 'ومن الناس من يزعم', 'ولا أصل لذلك', 'c. 4, s. 270'],
  ['bidaye-mevlid-pazartesi', 'el-bidaye', 4445, 1475, 'وهذا ما لا خلاف فيه', 'يوم الاثنين', 'c. 3, s. 374'],
  ['bidaye-mevlid-sekiz', 'el-bidaye', 4445, 1476, 'ونقل ابن عبد البر عن أصحاب', 'أنهم صححوه', 'c. 3, s. 375'],
  ['bidaye-mevlid-oniki', 'el-bidaye', 4445, 1476, 'وقيل: لثنتي عشرة خلت منه', 'ابن إسحاق', 'c. 3, s. 375'],
  ['bidaye-mevlid-meshur', 'el-bidaye', 4445, 1476, 'وهذا هو المشهور عند', 'الجمهور', 'c. 3, s. 375'],
  ['bidaye-muzaffer', 'el-bidaye', 4445, 10949, 'وكان يعمل المولد', 'عالما عادلا', 'c. 17, s. 205'],
  ['letaif-recep-hadise', 'letaiful-mearif', 1152, 226, 'وروي بإسناد لا يصح عن القاسم', 'الحربي وغيره', 's. 233'],
  ['letaif-regaib', 'letaiful-mearif', 1152, 221, 'فلم يصح في شهر رجب', 'جمهور العلماء', 's. 228'],
  ['letaif-recep-oruc', 'letaiful-mearif', 1152, 221, 'وأما الصيام فلم يصح', 'عن أصحابه', 's. 228'],
  ['letaif-bayram', 'letaiful-mearif', 1152, 221, 'وأصل هذا أنه لا يشرع', 'لا أصل له في الشريعة', 's. 228'],
  ['letaif-berat-zayif', 'letaiful-mearif', 1152, 254, 'ففي سنن ابن', 'بإسناد ضعيف', 's. 261'],
  ['letaif-berat-sam', 'letaiful-mearif', 1152, 256, 'وليلة النصف من شعبان كان التابعون', 'فضلها وتعظيمها', 's. 263'],
  ['letaif-berat-hicaz', 'letaiful-mearif', 1152, 256, 'وأنكر ذلك أكثر العلماء', 'مليكة', 's. 263'],
  ['letaif-duhan', 'letaiful-mearif', 1152, 261, 'والجمهور على أنها ليلة القدر', 'وهو الصحيح', 's. 268'],
  ['letaif-asure-surme', 'letaiful-mearif', 1152, 105, 'وكل ما روي في فضل الاكتحال', 'لا يصح', 's. 112'],
  ['mevzuat-regaib', 'el-mevduat', 882, 546, 'هذا حديث موضوع', 'إلى الكذب', 'c. 2, s. 125'],
  ['mecmu-regaib', 'el-mecmu', 2186, 1713, 'الصلاة المعروفة بصلاة الرغائب', 'فإن كل ذلك باطل', 'c. 4, s. 56'],
  ['hasiye-regaib', 'reddul-muhtar', 21613, 682, 'ومن هنا يعلم كراهة', 'وأنها بدعة', 'c. 2, s. 26'],
  ['hasiye-regaib-mevzu', 'reddul-muhtar', 21613, 682, 'وصرحا بأن ما روي', 'باطل موضوع', 'c. 2, s. 26'],
  ['dur-ihya', 'reddul-muhtar', 21613, 681, 'وإحياء ليلة العيدين، والنصف', 'أو أكثره', 'c. 2, s. 25 (ed-Dürrü’l-muhtâr metni)'],
  ['hasiye-ihya-nasil', 'reddul-muhtar', 21613, 682, 'ويحصل القيام بالصلاة نفلا', 'وقيل بساعة منه', 'c. 2, s. 26'],
  ['hasiye-toplu', 'reddul-muhtar', 21613, 682, 'ويكره الاجتماع على إحياء', 'في المساجد', 'c. 2, s. 26'],
  ['meraki-berat', 'tahtavi-merakil-felah', 11993, 431, 'من شعبان" لأنها', 'ذنوب السنة', 's. 401 (Merâkı’l-felâh metni)'],
  ['meraki-berat-takdir', 'tahtavi-merakil-felah', 11993, 431, 'ولأنها تقدر فيها الأرزاق', 'والآجال', 's. 401 (Merâkı’l-felâh metni)'],
  ['makrizi-dogrusu', 'makrizi-hitat', 11566, 895, 'وكلا الفعلين غير جيد', 'بفعل السلف فقط', 'c. 2, s. 437'],
  ['bidaye-mevlid-sekiz-gun', 'el-bidaye', 4445, 1475, 'وقيل: لثمان خلون', 'خلون', 'c. 3, s. 374'],
  ['meraki-kadir', 'tahtavi-merakil-felah', 11993, 430, 'وفي المبسوط أن المذهب', 'لا تتقدم ولا تتأخر', 's. 400 (Merâkı’l-felâh metni)'],
  ['meraki-asure', 'tahtavi-merakil-felah', 11993, 690, 'المسنون فهو صوم عاشوراء', 'لأصومن التاسع', 's. 639 (Merâkı’l-felâh metni)'],
  ['tahtavi-arefe', 'tahtavi-merakil-felah', 11993, 430, 'فيندب صومه إلا للحاج', 'يومه', 's. 400 (Tahtâvî hâşiyesi)'],
  ['dur-asure-tek', 'reddul-muhtar', 21613, 1031, 'أي مفردا عن التاسع', 'تشبه باليهود', 'c. 2, s. 375'],
  ['dur-asure-mekruh', 'reddul-muhtar', 21613, 1031, 'وتنزيها كعاشوراء', 'وحده', 'c. 2, s. 375 (ed-Dürrü’l-muhtâr metni)'],
  ['dur-bayram-orucu', 'reddul-muhtar', 21613, 1031, 'والمكروه تحريما', 'كالعيدين', 'c. 2, s. 375 (ed-Dürrü’l-muhtâr metni)'],
  ['hasiye-bayram-tesrik', 'reddul-muhtar', 21613, 1031, 'أي وأيام التشريق', 'التشريق', 'c. 2, s. 375'],
  ['hasiye-asure-ibnul-izz', 'reddul-muhtar', 21613, 1074, 'لم يصح عنه', 'غير صومه', 'c. 2, s. 418'],
  ['hasiye-asure-tevsia', 'reddul-muhtar', 21613, 1075, 'نعم حديث التوسعة', 'في الدرر', 'c. 2, s. 419'],
  ['hidaye-bayram-namazi', 'el-hidaye', 11820, 111, 'وتجب صلاة العيد', 'صلاة الجمعة', 'c. 1, s. 84'],
  ['hidaye-fitre', 'el-hidaye', 11820, 111, 'ويؤدي صدقة الفطر', 'قلبه للصلاة', 'c. 1, s. 84'],
  ['hidaye-tesrik', 'el-hidaye', 11820, 114, 'والتكبير أن يقول', 'ولله الحمد', 'c. 1, s. 86'],
  ['dur-tesrik', 'reddul-muhtar', 21613, 836, 'عصر اليوم الخامس', 'وكافة الأعصار', 'c. 2, s. 180 (ed-Dürrü’l-muhtâr metni)'],
  ['hidaye-kurban', 'el-hidaye', 11820, 1011, 'الأضحية واجبة', 'يوم الأضحى', 'c. 4, s. 355'],
  ['makrizi-fatimi', 'makrizi-hitat', 11566, 894, 'وكان للخلفاء الفاطميين في طول', 'ومولد النبي', 'c. 2, s. 436'],
  ['makrizi-geceler', 'makrizi-hitat', 11566, 894, 'وليلة أول رجب', 'وليلة نصفه، وموسم', 'c. 2, s. 436'],
  ['suyuti-ilk', 'el-havi', 21723, 219, 'وأول من أحدث', 'أبو سعيد', 'c. 1, s. 222'],
  ['suyuti-guzel', 'el-havi', 21723, 219, 'هو من البدع الحسنة', 'بمولده الشريف', 'c. 1, s. 222'],
  ['ibn-hacer-mevlid', 'el-havi', 21723, 226, 'أصل عمل المولد بدعة', 'كان بدعة حسنة وإلا فلا', 'c. 1, s. 229 (Süyûtî, İbn Hacer’den naklediyor)'],
  ['kesir-haram-aylar', 'ibn-kesir', 8473, 1944, 'وإن عدة الشهور عند الله اثنا عشر شهرا في كتاب', 'جمادى وشعبان', 'c. 4, s. 145 (Tevbe 36)'],
  ['makrizi-kerbela', 'makrizi-hitat', 11566, 895, 'الذين يتخذون يوم عاشوراء', 'قتل فيه', 'c. 2, s. 437'],
  ['ibn-hacer-sukur', 'el-havi', 21723, 226, 'فيستفاد منه فعل الشكر', 'من كل سنة', 'c. 1, s. 229 (Süyûtî, İbn Hacer’den naklediyor)'],
];
const had = [], ali = [];
for (const [id, k, s, b, z, yer, bab] of H) had.push({ id, bab, yer, url: `https://shamela.ws/book/${k}/${s}`, ozgun_metin: await kes(k, s, b, z), dogrulama: NOT });
for (const [id, eser, k, s, b, z, yer] of A) ali.push({ id, eser, cilt_sayfa: yer, url: `https://shamela.ws/book/${k}/${s}`, ozgun_metin: await kes(k, s, b, z), dogrulama: NOT });
// Türkçe alıntılar da sayfadan aynen kesilir.
const duz = (f) => readFileSync(join(B, 'indirilen', f), 'utf8').replace(/<[^>]*>/g, '').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ');
const DIYK = 'https://kurul.diyanet.gov.tr/tr/fetva/mubarek-gun-ve-geceler-ile-kandillerin-islamdaki-yeri-nedir/a43ec845-60e3-439a-08f5-08dd1c135351';
const T = [
  ['diyk-kandil-adi', 'diyk-kandil-fetvalari', 'k2.html', DIYK, '“Mübârek gün ve geceler ile kandillerin İslam’daki yeri nedir?”', 'Bu gecelere “kandil” denilmesi', 'aydınlatılması sebebiyledir.'],
  ['diyk-toplum', 'diyk-kandil-fetvalari', 'k2.html', DIYK, '“Mübârek gün ve geceler ile kandillerin İslam’daki yeri nedir?”', 'bunlardan bir kısmının önemine', 'kabul görmüştür.'],
  ['diyk-ibadet-yok', 'diyk-kandil-fetvalari', 'k2.html', DIYK, '“Mübârek gün ve geceler ile kandillerin İslam’daki yeri nedir?”', 'Sahih kaynaklarda bu gecelere mahsus', 'bidat olduğu söylenmez.'],
  ['diyk-regaib', 'diyk-kandil-fetvalari', 'k2.html', DIYK, '“Mübârek gün ve geceler ile kandillerin İslam’daki yeri nedir?”', 'Regaib gecesine mahsus namazın', 'bulunmamaktadır.'],
  ['diyk-regaib-anlam', 'diyk-kandil-fetvalari', 'k2.html', DIYK, '“Mübârek gün ve geceler ile kandillerin İslam’daki yeri nedir?”', 'Regaib kandili, üç ayların', 'gecesi kutlanır.'],
  ['diyk-mirac', 'diyk-kandil-fetvalari', 'k2.html', DIYK, '“Mübârek gün ve geceler ile kandillerin İslam’daki yeri nedir?”', 'Bu geceye özel bir ibadet olmasa da', 'ihyâ etmektedirler.'],
  ['diyk-berat', 'diyk-kandil-fetvalari', 'k2.html', DIYK, '“Mübârek gün ve geceler ile kandillerin İslam’daki yeri nedir?”', '“Berat” ismi de', 'anlamına gelir.'],
  ['diyk-mevlid', 'diyk-kandil-fetvalari', 'k2.html', DIYK, '“Mübârek gün ve geceler ile kandillerin İslam’daki yeri nedir?”', 'Kur’an ve Sünnet’te bu gecede', 'ibadet şekli yoktur.'],
  ['diyk-devamli', 'diyk-kandil-fetvalari', 'k2.html', DIYK, '“Mübârek gün ve geceler ile kandillerin İslam’daki yeri nedir?”', 'ibadetleri sadece bu gecelerde', 'yanlış bir davranıştır.'],
  ['diyk-bidat', 'diyk-kandil-fetvalari', 'k2.html', DIYK, '“Mübârek gün ve geceler ile kandillerin İslam’daki yeri nedir?”', 'bidat, Hz. Peygamber’in', 'bir tabirdir.'],
  ['diyk-arefe', 'diyk-kandil-fetvalari', 'k2.html', DIYK, '“Mübârek gün ve geceler ile kandillerin İslam’daki yeri nedir?”', 'Zilhicce’nin dokuzuncu günü', 'ayrı bir önemi vardır.'],
  ['diyk-recep', 'diyk-kandil-fetvalari', 'k2.html', DIYK, '“Mübârek gün ve geceler ile kandillerin İslam’daki yeri nedir?”', 'saygı gösterilmesi istenen', 'Receb ayıdır.'],
  ['diyanet-aylar', 'diyanet-vakit-hesaplama', 'hm.html', 'https://vakithesaplama.diyanet.gov.tr/hicriden_miladiye.php', '“Hicriden Miladiye” sayfasındaki açıklama', 'Hicri Kameri Takvimde aylar', 'sıralanmaktadır.'],
  ['diyk-zorunlu-degil', 'diyk-kandil-fetvalari', 'k2.html', DIYK, '“Mübârek gün ve geceler ile kandillerin İslam’daki yeri nedir?”', 'kandil geceleri vesilesiyle yapılan', 'zorunluluk olarak görülmemeli'],
  ['diyk-berat-1388', 'diyk-kandil-fetvalari', 'k1.html', 'https://kurul.diyanet.gov.tr/tr/fetva/kandil-gecelerine-ait-ozel-bir-namaz-veya-ibadet-sekli-var-midir-mubarek-geceleri-nasil-degerlendirmek-gerekir/0193c42d-55a9-73cc-ca2f-a9e8d2fd61d5', '“Kandil gecelerine ait özel bir namaz veya ibadet şekli var mıdır?”', 'Kandil gecelerinin gündüzlerinde', 'müstehaptır.'],
  ['diyanet-hicri-17', 'diyanet-vakit-hesaplama', 'hm.html', 'https://vakithesaplama.diyanet.gov.tr/hicriden_miladiye.php', '“Hicriden Miladiye” sayfasındaki açıklama', 'Hz. Ömer zamanında Hicretin 17.', 'kabul edilmiştir.'],
  ['aslan-kandil', 'aslan-osmanli-kandiller-2009', 'dp2.txt', 'https://dergipark.org.tr/en/download/article-file/260780', 'İstem, yıl 7, sayı 13, “Kandiller” bölümü', 'âdetinin tam olarak ne zaman', 'kabul edilmektedir.'],
];
for (const [id, eser, f, url, yer, b, z] of T) {
  const m = f === 'dp2.txt' ? duz(f).replace(/-\s(?=[a-zçğıöşü])/g, '') : duz(f); const a = m.indexOf(b); const e = m.indexOf(z, a);
  if (a < 0 || e < 0) throw new Error('TR yok ' + id);
  ali.push({ id, eser, cilt_sayfa: yer, url, ozgun_metin: m.slice(a, e + z.length).trim(), dil: 'tr', dogrulama: 'Sayfadan betikle kesildi.' });
}
writeFileSync(join(B, 'hadisler.json'), JSON.stringify({ kayitlar: had }, null, 2));
writeFileSync(join(B, 'alintilar.json'), JSON.stringify({ kayitlar: ali }, null, 2));

// ---- TAKVİM: Diyanet listelerinden (takvim-ham.json) tarih verisi; haftanın günü ile sınanır.
const ham = JSON.parse(readFileSync(join(B, 'takvim-ham.json'), 'utf8'));
const MIL = ['OCAK', 'ŞUBAT', 'MART', 'NİSAN', 'MAYIS', 'HAZİRAN', 'TEMMUZ', 'AĞUSTOS', 'EYLÜL', 'EKİM', 'KASIM', 'ARALIK'];
const HIC = { MUHARREM: 1, SAFER: 2, 'R.EVVEL': 3, 'R.VVEL': 3, REBİÜLEVVEL: 3, 'R.AHİR': 4, REBİÜLAHİR: 4, 'C.EVVEL': 5, CEMAZİYELEVVEL: 5, 'C.AHİR': 6, CEMAZİYELAHİR: 6, RECEB: 7, ŞABAN: 8, RAMAZAN: 9, ŞEVVAL: 10, ZİLKADE: 11, ZİLHİCCE: 12 };
const HAFTA = ['PAZ', 'P', 'SAL', 'ÇAR', 'PER', 'CUM', 'C'];
const KIM = [[/M[İI]RAC/, 'mirac-kandili'], [/BERAT/, 'berat-kandili'], [/RAMAZAN BAŞ/, 'ramazan-baslangici'], [/KAD[İI]R/, 'kadir-gecesi'], [/RAMAZAN BAYRAMI \(?1/, 'ramazan-bayrami'], [/KURBAN BAYRAMI \(?1/, 'kurban-bayrami'], [/H[İI]CR[İI]/, 'hicri-yilbasi'], [/AŞURE/, 'asure'], [/MEVL[İI][DT]/, 'mevlid-kandili'], [/REGA[İI]B/, 'regaib-kandili']];
const tarihler = [], aylar = new Map(); const sorun = [];
for (const [yil, c] of Object.entries(ham)) {
  const g = [];
  for (const [hg, ha, hy, mg, ma, hafta, ad = ''] of c.satirlar) {
    const ay = MIL.indexOf(ma.split(/[\s\-/]/)[0]) + 1, gun = parseInt(mg, 10), y = Number(ma.match(/\d{4}/)?.[0] ?? yil);
    const iso = `${y}-${String(ay).padStart(2, '0')}-${String(gun).padStart(2, '0')}`;
    const hn = new Date(iso + 'T12:00:00Z').getUTCDay();
    const ilk = hafta.split('/')[0].replace(/\s/g, '');
    const uygun = { 0: /^PAZAR$/, 1: /^(PAZARTESİ|P\.TESİ)/, 2: /^SALI/, 3: /^ÇARŞ/, 4: /^PERŞ/, 5: /^CUMA$/, 6: /^(CUMARTESİ|C\.TESİ)/ }[hn].test(ilk);
    if (!ay || !uygun) sorun.push(`${yil}: ${iso} ${hafta} ${ad}`);
    const hAy = HIC[ha]; if (!hAy) sorun.push('ay? ' + ha);
    if (parseInt(hg, 10) === 1) aylar.set(`${hy.replace(/\s/g, '')}-${hAy}`, { hicriYil: Number(hy.replace(/\s/g, '')), ay: hAy, tarih: iso });
    if (/AREFE/.test(ad) && hAy === 12) g.push(['arefe', iso]);
    for (const [r, k] of KIM) if (r.test(ad)) g.push([k, iso]);
  }
  tarihler.push({ yil: Number(yil), url: c.url, gunler: g });
}
// Ay uzunlukları 29 ya da 30 olmalı; başka çıkarsa liste hatalıdır ya da ay eksiktir.
const sirali = [...aylar.values()].sort((a, b) => a.tarih.localeCompare(b.tarih));
for (let i = 1; i < sirali.length; i++) {
  const f = (Date.parse(sirali[i].tarih) - Date.parse(sirali[i - 1].tarih)) / 864e5;
  if (f !== 29 && f !== 30) sorun.push(`ay arası ${f} gün: ${sirali[i - 1].tarih} → ${sirali[i].tarih}`);
}
writeFileSync(join(B, 'takvim.json'), JSON.stringify({ tarihler, ayBaslangiclari: sirali, sorun }, null, 1));
console.log(had.length, 'hadis', ali.length, 'alıntı; takvim sorunları:', sorun);
for (const t of tarihler) console.log(t.yil, t.gunler.map((x) => x.join('=')).join(' '));
if (process.argv.includes('goster')) for (const k of [...had, ...ali]) console.log(k.id, '|', k.ozgun_metin);
