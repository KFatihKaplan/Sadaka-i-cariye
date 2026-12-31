// Alıntıları indirilen Shamela sayfalarından ayıklayıp alintilar.json ve hadisler.json dosyalarına yazar.
// Buradaki Arapça parçalar yalnız ARAMA İŞARETİDİR (nereden nereye kesileceği); metin sayfadan harekeleriyle kopyalanır.
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { shamela } from './al.mjs';
const B = dirname(fileURLToPath(import.meta.url));
const HAREKE = /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640\u200c-\u200f]/;
const esit = (c) => ('أإآٱ'.includes(c) ? 'ا' : c === 'ى' ? 'ي' : c);
const latin = (s) => s.replace(/[٠-٩]/g, (r) => '٠١٢٣٤٥٦٧٨٩'.indexOf(r));
function kes(ham, bas, son) {
  const metin = ham.replace(/\s+/g, ' '); const h = [], yer = [];
  [...metin].reduce((i, c) => { if (!HAREKE.test(c)) { h.push(esit(c)); yer.push(i); } return i + c.length; }, 0);
  const duz = h.join(''); const sade = (s) => [...s].filter((c) => !HAREKE.test(c)).map(esit).join('');
  const a = duz.indexOf(sade(bas)); if (a < 0) throw new Error('Başlangıç yok: ' + bas);
  const z = duz.indexOf(sade(son), a); if (z < 0) throw new Error('Bitiş yok: ' + son);
  const uc = z + sade(son).length; return metin.slice(yer[a], uc < yer.length ? yer[uc] : metin.length).trim();
}
const AL = [
  // id, eser, kitap, sayfa, başlangıç, bitiş, Türkçe aktarım
  ['mugni-dil', 'el-mugni', 8463, 170, 'التيمم في اللغة القصد', 'اللغة القصد', 'Teyemmüm sözlükte yönelmek, kastetmek demektir.'],
  ['mugni-tarif', 'el-mugni', 8463, 170, 'ثم نقل في عرف', 'بشيء من الصعيد', 'Fakihlerin dilinde yüzü ve elleri yer yüzeyinden bir şeyle mesh etmek anlamına gelmiştir.'],
  ['mugni-delil', 'el-mugni', 8463, 170, 'وهو جائز بالكتاب', 'والإجماع', 'Kitap, sünnet ve icmâ ile caizdir.'],
  ['mugni-icma', 'el-mugni', 8463, 170, 'فأجمعت الأمة', 'في الجملة', 'Ümmet, teyemmümün genel olarak caiz olduğunda icmâ etmiştir.'],
  ['mugni-tek-vurus', 'el-mugni', 8463, 177, 'المسنون عند أحمد', 'والكمال ضربتان', 'Ahmed\'e göre sünnet olan tek vuruştur; iki vuruş da caizdir. Kādî: bir vuruş yeter, kemali ikidir.'],
  ['mugni-kef', 'el-mugni', 8463, 177, 'نعم ضربة للوجه', 'زاده', 'Ahmed: Yüz ve eller için bir vuruş; iki diyen kendiliğinden eklemiştir.'],
  ['mugni-hadisler', 'el-mugni', 8463, 178, 'قال الخلال', 'ضعيفة جدا', 'Hallâl: Bu konudaki (iki vuruş, dirseğe kadar) hadisler çok zayıftır.'],
  ['mugni-ibn-omer', 'el-mugni', 8463, 178, 'وقال أحمد: ليس بصحيح', 'حديث منكر', 'Ahmed: Hz. Peygamber\'den sahih değildir; İbn Ömer\'in sözüdür.'],
  ['mugni-toprak', 'el-mugni', 8463, 180, 'لا يجوز التيمم إلا بتراب', 'باليد', 'Teyemmüm ancak ele bulaşan tozu olan temiz toprakla caizdir.'],
  ['mugni-vakit', 'el-mugni', 8463, 192, 'ولأنها طهارة ضرورة', 'المستحاضة', 'Zaruret temizliği olduğu için vakitle sınırlıdır.'],
  ['mugni-kiyas', 'el-mugni', 8463, 191, 'ولكن القياس أنه', 'أو يحدث', 'Ahmed: Kıyasa göre su bulununcaya ya da abdest bozuluncaya kadar abdest gibidir.'],
  ['hidaye-iki-vurus', 'el-hidaye', 11820, 28, 'والتيمم ضربتان', 'إلى المرفقين', 'Teyemmüm iki vuruştur: biriyle yüz, diğeriyle dirseklere kadar kollar mesh edilir.'],
  ['hidaye-silkele', 'el-hidaye', 11820, 28, 'وينفض يديه', 'التراب', 'Toprak dökülecek kadar ellerini silkeler.'],
  ['hidaye-hasta', 'el-hidaye', 11820, 28, 'ولو كان يجد الماء إلا أنه', 'يتيمم', 'Su bulduğu hâlde kullanırsa hastalığının artmasından korkan hasta teyemmüm eder.'],
  ['hidaye-cins', 'el-hidaye', 11820, 29, 'ويجوز التيمم عند أبي حنيفة ومحمد', 'والزرنيخ', 'Ebû Hanîfe ve Muhammed: toprak, kum, taş, kireç gibi yer cinsinden her şeyle caizdir.'],
  ['hidaye-toz', 'el-hidaye', 11820, 29, 'ثم لا يشترط أن يكون عليه غبار', 'أبي حنيفة', 'Ebû Hanîfe\'ye göre üzerinde toz bulunması şart değildir.'],
  ['hidaye-niyet', 'el-hidaye', 11820, 29, 'والنية فرض في التيمم', 'ليست بفرض', 'Teyemmümde niyet farzdır; Züfer farz saymaz.'],
  ['hidaye-namaz', 'el-hidaye', 11820, 30, 'ويصلي بتيممه ما شاء', 'والنوافل', 'Teyemmümüyle dilediği kadar farz ve nafile kılar.'],
  ['minhac-sebep', 'minhacut-talibin', 12096, 17, 'مرض يخاف معه', 'كمرض', 'Suyun uzva zarar vermesinden veya iyileşmenin gecikmesinden korkulan hastalık; şiddetli soğuk da hastalık gibidir.'],
  ['minhac-susuzluk', 'minhacut-talibin', 12096, 17, 'أن يحتاج إليه لعطش', 'مآلا', 'Suya, korunması gereken bir canın susuzluğu için ihtiyaç duyması.'],
  ['minhac-toprak', 'minhacut-talibin', 12096, 17, 'يتيمم بكل تراب طاهر', 'فيه غبار', 'Her temiz toprakla ve tozlu kumla teyemmüm edilir.'],
  ['minhac-niyet', 'minhacut-talibin', 12096, 17, 'ونية استباحة الصلاة', 'لا رفع الحدث', 'Niyet, hadesi kaldırmaya değil namazı mubah kılmaya yapılır.'],
  ['minhac-dirsek', 'minhacut-talibin', 12096, 18, 'مع مرفقيه', 'مرفقيه', 'Yüzünü, sonra dirsekleriyle birlikte kollarını mesh eder.'],
  ['minhac-iki', 'minhacut-talibin', 12096, 18, 'الأصح المنصوص وجوب ضربتين', 'والله أعلم', 'Nevevî: Daha doğru ve İmam Şâfiî\'nin metninde olan, iki vuruşun vâcip oluşudur.'],
  ['minhac-hafif', 'minhacut-talibin', 12096, 18, 'ويقدم يمينه', 'ويخفف الغبار', 'Sağ kolunu ve yüzünün üstünü öne alır, tozu hafifletir.'],
  ['minhac-farz', 'minhacut-talibin', 12096, 18, 'ولا يصلي بتيمم غير فرض', 'ما شاء', 'Bir teyemmümle tek farz, dilediği kadar nafile kılar.'],
  ['mugni-niyet', 'el-mugni', 8463, 183, 'وسائر أهل العلم على إيجاب', 'النية فيه', 'İlim ehlinin geri kalanı teyemmümde niyeti gerekli görür.'],
  ['mugni-bilek', 'el-mugni', 8463, 184, 'فيضرب ضربة واحدة', 'بباطن راحتيه', 'Bir kez vurur; parmak içleriyle yüzünü, avuçlarıyla bileklere kadar ellerinin dışını mesh eder.'],
  ['mugni-ufle', 'el-mugni', 8463, 179, 'إذا علا على يديه تراب', 'نفخه', 'Ellerine çok toprak yapışırsa üflemek mekruh olmaz.'],
  ['kafi-sifat', 'el-kafi', 7367, 51, 'وصفة التيمم أن يضرب', 'إلى المرفقين', 'Ellerini toprağa vurur, yüzünü mesheder; sonra ikinci vuruşla kollarını dirseklere kadar mesheder.'],
  ['kafi-tek', 'el-kafi', 7367, 52, 'ولو مسح وجهه وذراعيه', 'مذهب ابن القاسم', 'Tek vuruş yeter; yalnız bileklere kadar mesheden için görüşler ayrıdır.'],
  ['kafi-iade', 'el-kafi', 7367, 52, 'وقيل: يعيد على كل حال', 'أحب إلي', 'Dirseğe kadar mesh etmeyen her durumda iade eder diyenler vardır; İbn Abdilber bunu tercih eder.'],
  ['kafi-niyet', 'el-kafi', 7367, 51, 'ولا يجزأ التيمم إلا بنية', 'إلا بنية', 'Teyemmüm niyetsiz yeterli olmaz.'],
  ['kafi-hasta', 'el-kafi', 7367, 51, 'والجنب الصحيح إذا خاف', 'يناوله الماء تيمم', 'Soğuktan ölmekten korkan cünüp, hastalığının artmasından korkan veya kendisine su verecek kimse bulamayan hasta teyemmüm eder.'],
  ['kafi-tas', 'el-kafi', 7367, 53, 'والحجارة والحصاة', 'على الثلج', 'Taş, çakıl ve yere yapışmış kar da sayılır; kar konusunda Mâlik\'ten farklı görüşler gelmiştir.'],
  ['kafi-yer', 'el-kafi', 7367, 52, 'والصعيد كل ما اتصل', 'السباخ', 'Saîd, yere bitişik olan ve üstünde yükselen her şeydir.'],
  ['kafi-namaz', 'el-kafi', 7367, 53, 'ولا يصلي صلاتي فرض', 'بتيمم واحد', 'Bir teyemmümle iki farz kılınmaz.'],
  ['kafi-susuz', 'el-kafi', 7367, 50, 'ومن لم يكن معه من الماء', 'ويتيمم', 'Yalnız içecek kadar suyu olan, suyu olmayan gibidir ve teyemmüm eder.'],
  ['rusd-buyuk', 'bidayetul-muctehid', 21739, 62, 'اتفق العلماء على أن', 'عامة الفقهاء', 'Abdest yerine geçtiğinde ittifak, gusül yerine geçtiğinde ihtilaf vardır; Ömer ve İbn Mes\'ûd kabul etmezdi.'],
  ['rusd-cumhur', 'bidayetul-muctehid', 21739, 63, 'لكن الجمهور رأوا', 'بحديث عمار', 'Çoğunluk, Ammâr ve İmrân hadisleriyle bunu sabit görmüştür.'],
  ['rusd-hazir', 'bidayetul-muctehid', 21739, 64, 'وأما الحاضر الصحيح', 'وإن عدم الماء', 'Yerleşik ve sağlıklı kişi su bulamazsa: Mâlik ve Şâfiî teyemmümü caiz görür, Ebû Hanîfe görmez.'],
  ['rusd-ayrilik', 'bidayetul-muctehid', 21739, 67, 'والسبب في اختلافهم اشتراك', 'والعضد', 'Ayrılığın sebebi Arapçada “yed” kelimesinin birden çok anlama gelmesidir.'],
  ['rusd-kiyas', 'bidayetul-muctehid', 21739, 67, 'فذهب الجمهور إلى ترجيح', 'على الوضوء', 'Çoğunluk, abdeste kıyasla desteklendiği için dirsek hadislerini tercih etti.'],
  ['rusd-tercih', 'bidayetul-muctehid', 21739, 67, 'أن الصواب هو أن يعتقد', 'الكفان فقط', 'İbn Rüşd: Doğrusu, farzın yalnız eller olduğudur.'],
  ['rusd-malik', 'bidayetul-muctehid', 21739, 67, 'الاستحباب إلى المرفقين', 'عن مالك', 'Dirseğe kadarı müstehap, farz olan ellerdir; Mâlik\'ten rivayet edilmiştir.'],
  ['rusd-vurus', 'bidayetul-muctehid', 21739, 68, 'والسبب في اختلافهم أن الآية مجملة', 'غير متفق عليه', 'Ayet bu konuda ayrıntı vermez, hadisler farklıdır, abdeste kıyas da ittifaklı değildir.'],
  ['rusd-min', 'bidayetul-muctehid', 21739, 68, 'وسبب اختلافهم الاشتراك الذي في حرف', 'لتمييز الجنس', 'Toprağın uzva ulaşması ihtilafı “min” edatının iki anlamından doğar.'],
  ['rusd-toprak', 'bidayetul-muctehid', 21739, 69, 'اشتراك اسم الصعيد', 'أجزاء الأرض الظاهرة', '“Saîd” bazen saf toprağa, bazen yeryüzünün bütün görünen parçalarına denir.'],
  ['nevevi-ozel', 'serhu-sahihi-muslim', 1711, 767, 'واعلم أن التيمم ثابت', 'هذه الأمة', 'Teyemmüm Kitap, sünnet ve icmâ ile sabittir; bu ümmete özgüdür.'],
  ['nevevi-iki-uzuv', 'serhu-sahihi-muslim', 1711, 767, 'وأجمعت الأمة على أن التيمم', 'أصغر اوأكبر', 'Teyemmümün yalnız yüz ve ellerde olduğunda ümmet icmâ etmiştir; küçük veya büyük hades fark etmez.'],
  ['nevevi-dirsek', 'serhu-sahihi-muslim', 1711, 767, 'فمذهبنا ومذهب الأكثرين', 'إلى المرفقين', 'Bizim ve çoğunluğun görüşü: iki vuruş; biri yüz, biri dirseklere kadar kollar için.'],
  ['nevevi-tek', 'serhu-sahihi-muslim', 1711, 767, 'وذهبت طائفة إلى أن الواجب', 'أصحاب الحديث', 'Atâ, Evzâî, Ahmed, İshak ve hadisçilerin geneli: tek vuruş, yüz ve eller.'],
  ['nevevi-cunup', 'serhu-sahihi-muslim', 1711, 768, 'ولم يخالف فيه أحد', 'رجعا عنه', 'Cünübün teyemmümüne yalnız Ömer, İbn Mes\'ûd ve Nehaî karşı çıktı; ilk ikisinin döndüğü de söylenir.'],
  ['nevevi-toprak', 'serhu-sahihi-muslim', 1711, 768, 'فذهب الشافعي وأحمد', 'المغسولة', 'Şâfiî ve Ahmed: tozu uzva bulaşan toprak; Ebû Hanîfe ve Mâlik: yıkanmış kaya dâhil yerin her türü.'],
  ['icma-toprak', 'el-icma', 12445, 34, 'وأجمعوا على أن التيمم بالتراب', 'جائز', 'Tozlu toprakla teyemmümün caiz olduğunda icmâ ettiler.'],
  ['icma-iade', 'el-icma', 12445, 34, 'وأجمعوا على أن من تيمم وصلى', 'لا إعادة عليه', 'Teyemmümle kılıp vakit çıktıktan sonra su bulana iade gerekmediğinde icmâ ettiler.'],
  ['icma-su', 'el-icma', 12445, 34, 'وأجمعوا على أن من تيمم كما أمر', 'ويصلي', 'Namaza başlamadan su bulanın teyemmümünün bozulduğunda icmâ ettiler.'],
  ['kesir-kolaylik', 'ibn-kesir', 8473, 1103, 'ومن عفوه عنكم', 'ورخصة لكم', 'Teyemmümü meşru kılması, Allah\'ın affından ve size tanıdığı genişliktendir.'],
  ['kesir-once', 'ibn-kesir', 8473, 1103, 'لأن هذه الآية التي في النساء', 'ما نزل', 'Nisâ\'daki ayet Mâide\'dekinden önce indi: içki kesin yasaklanmadan önceydi; Mâide ise son inenlerdendir.'],
  ['kesir-bedel', 'ibn-kesir', 8473, 1101, 'التيمم بدل عن الوضوء', 'بالإجماع', 'Teyemmüm abdestin yerini tutar ama bütün uzuvlarında değil; yüz ve eller yeter, bunda icmâ vardır.'],
  ['kesir-zayif', 'ibn-kesir', 8473, 1101, 'ولكن لا يصح', 'الحديث بهم', '“İki vuruş” hadisi sahih değildir; senetlerinde zayıf râviler vardır.'],
  ['kesir-ihtiyar', 'ibn-kesir', 8473, 1101, 'ورواه غيره من الثقات', 'هو الصواب', 'Güvenilir râviler onu İbn Ömer\'in kendi uygulaması olarak aktardı; Buhârî, Ebû Zür\'a ve İbn Adî bunu doğru bulur.'],
  ['kesir-maide', 'ibn-kesir', 8473, 1325, 'فلهذا سهل عليكم', 'ورحمة بكم', 'Bu yüzden size kolaylaştırdı; hastalıkta ve su yokken teyemmümü rahmet olarak serbest bıraktı.'],
  ['kurtubi-avf', 'kurtubi', 20855, 1884, 'هذه آية التيمم', 'في جميع الناس', 'Bu ayet yaralı hâlde cünüp olan Abdurrahman b. Avf hakkında indi, sonra herkes için genel oldu.'],
  ['kurtubi-iki-ayet', 'kurtubi', 20855, 1886, 'ليس التيمم مذكورا', 'مدنيتان', 'Teyemmüm bu iki ayetten başka yerde anılmaz; ikisi de Medine\'de inmiştir.'],
  ['kurtubi-darlik', 'kurtubi', 20855, 2205, 'أي من ضيق في الدين', 'في الدين', 'Yani dinde darlık istemez.'],
  ['kurtubi-nimet', 'kurtubi', 20855, 2205, 'أي بالترخيص في التيمم', 'والسفر', 'Nimetin tamamlanması: hastalıkta ve yolculukta teyemmüm izni verilmesiyle.'],
  ['razi-itiraz', 'razi', 23635, 1965, 'أن الشرع أقام التيمم', 'والوضاءة', 'Din teyemmümü abdestin yerine koydu; oysa o, temizliğin ve parlaklığın zıddıdır.'],
  ['razi-umum', 'razi', 23635, 1965, 'العبرة بعموم اللفظ', 'بخصوص السبب', 'Ölçü, sebebin özel oluşu değil sözün genel oluşudur.'],
  ['razi-taabbud', 'razi', 23635, 1965, 'إما لمحض التعبد', 'لا نعرفها', 'Ya yalnız kulluk için ya da bilmediğimiz gizli hikmetler için.'],
  ['razi-anlam', 'razi', 23635, 1979, 'التيمم طهارة غير معقولة المعنى', 'مورد النص', 'Teyemmüm, sebebi akılla bulunamayan bir temizliktir; nasta gelenle yetinmek gerekir.'],
  ['kayyim-itiraz', 'ilamul-muvakkiin', 17798, 985, 'أن التراب ملوث', 'الثوب', 'Toprak kirletir; kiri gidermez, elbiseyi temizlemediği gibi bedeni de temizlemez.'],
  ['kayyim-cevap', 'ilamul-muvakkiin', 17798, 985, 'فالتراب أصل ما خلق', 'حياة كل شيء', 'Toprak insanların yaratıldığı asıl, su her şeyin hayatıdır.'],
  ['kayyim-ic', 'ilamul-muvakkiin', 17798, 985, 'وإن لوث ظاهرا', 'أو يخففه', 'Dıştan bulaştırsa da içi temizler.'],
  ['kayyim-tevazu', 'ilamul-muvakkiin', 17798, 985, 'وفي تتريب الوجه', 'للعبد', 'Yüzü toprağa değdirmekte Allah\'a boyun eğiş ve O\'nu yüceltme vardır.'],
  ['kayyim-cunup', 'ilamul-muvakkiin', 17798, 986, 'إذ في ذلك من المشقة', 'رخصة التيمم', 'Bütün bedeni toprakla mesh etmek teyemmüm kolaylığıyla çelişecek bir zorluk olurdu.'],
  ['hacer-maide', 'fethul-bari', 1673, 920, 'وخفي على الجميع ما ظهر', 'بغير تردد', 'Hepsinin gözünden kaçan, Buhârî\'nin gördüğüdür: kastedilen tereddütsüz Mâide ayetidir.'],
  ['hacer-ibn-arabi', 'fethul-bari', 1673, 920, 'هذه معضلة', 'عنت عائشة', 'İbnü\'l-Arabî: Çaresini bulamadığım bir güçlüktür; Âişe\'nin hangi ayeti kastettiğini bilmiyoruz.'],
  ['hacer-kurtubi', 'fethul-bari', 1673, 920, 'وقال القرطبي: هي آية النساء', 'بآية التيمم', 'Kurtubî: Nisâ ayetidir; Mâide\'dekine abdest ayeti denir.'],
  ['hacer-abdest', 'fethul-bari', 1673, 920, 'معلوم عند جميع أهل المغازي', 'معاند', 'İbn Abdilber: Hz. Peygamber\'in namaz farz kılındığından beri abdestsiz kılmadığı bilinir.'],
  ['hacer-gazve', 'fethul-bari', 1673, 918, 'يقال إنه كان في غزاة بني المصطلق', 'ذلك في الاستذكار', 'İbn Abdilber: Bunun Benî Mustalik gazvesinde olduğu söylenir.'],
  ['hacer-uzak', 'fethul-bari', 1673, 918, 'واستبعد بعض شيوخنا', 'من ناحية خيبر', 'Bazı hocalarımız bunu uzak gördü; çünkü Müreysî Mekke tarafında, bu olay Hayber tarafındadır.'],
  ['hacer-sonra', 'fethul-bari', 1673, 921, 'فهذا يدل على تأخرها', 'السابعة', 'Bu, olayın Benî Mustalik gazvesinden sonra olduğunu gösterir; Ebû Hüreyre yedinci yılda Müslüman oldu.'],
  ['hacer-tek-olay', 'fethul-bari', 1673, 921, 'فكان نزول آية المائدة بسبب عقد', 'أظهر', 'Buhârî iki ayrı olaya meyleder; olayın tek olması daha açıktır.'],
  ['hacer-emanet', 'fethul-bari', 1673, 921, 'والجمع بينهما أن إضافة القلادة', 'لكونها ملكها', 'Kolye Âişe\'nin elinde, Esmâ\'nın mülküydü; iki anlatım böyle birleşir.'],
  ['hacer-sekil', 'fethul-bari', 1673, 920, 'لم يقع في شيء من طرق حديث عائشة', 'كيفية التيمم', 'Âişe hadisinin hiçbir tarikinde teyemmümün nasıl yapıldığı geçmez.'],
  ['muslim-522', 'muslim', 1727, 1112, 'وجعلت لنا الأرض كلها مسجدا', 'لم نجد الماء', 'Bize bütün yeryüzü mescit, su bulamadığımızda toprağı da temizleyici kılındı.'],
  ['vahidi-4-43', 'vahidi', 11314, 151, 'فأنزل الله تعالى آية التيمم', 'آية التيمم', 'Vâhidî aynı olayı Nisâ 43 başlığı altında verir.'],
];
const alinti = [];
for (const [id, eser, kitap, s, bas, son, turkce] of AL) {
  try {
    const p = await shamela(kitap, s); const m = /^(?:ج(\d+|[٠-٩]+) - )?ص([\d٠-٩]+)/.exec(p.baslik);
    alinti.push({ id, eser, yer: id === 'muslim-522' ? 'no: 522' : `${m[1] ? `c. ${latin(m[1])}, ` : ''}s. ${latin(m[2])}`, url: `https://shamela.ws/book/${kitap}/${s}`, ozgun_metin: kes(p.metin, bas, son), turkce_aktarim: turkce, dogrulama: 'Sayfadan betikle kopyalandı.', notlar: '' });
  } catch (e) { console.error(id, e.message); process.exitCode = 1; }
}
const HD = [
  ['gerdanlik-teyemmum-buhari-334', 1681, 574, 'خرجنا مع', 'العقد تحته', 'Hz. Âişe'],
  ['odunc-gerdanlik-buhari-336', 1681, 577, 'أنها استعارت', 'فيه خيرا', 'Hz. Âişe'],
  ['teyemmum-ayeti-buhari-4608', 1681, 6752, 'سقطت قلادة', 'بركة لهم', 'Hz. Âişe'],
  ['ammar-teyemmum-buhari-338', 1681, 581, 'جاء رجل إلى عمر', 'وجهه وكفيه', 'Abdurrahman b. Ebzâ (Ammâr b. Yâsir\'den)'],
  ['yeryuzu-temizleyici-buhari-335', 1681, 575, 'أعطيت خمسا', 'الناس عامة', 'Câbir b. Abdullah'],
  ['topraga-yonel-buhari-348', 1681, 595, 'أن رسول الله', 'فإنه يكفيك', 'İmrân b. Husayn'],
  ['temiz-toprak-ebu-davud-332', 117359, 376, 'الصعيد الطيب وضوء', 'فإن ذلك خير', 'Ebû Zer'],
  ['soguk-gece-ebu-davud-334', 117359, 379, 'احتلمت في ليلة', 'ولم يقل شيئا', 'Amr b. el-Âs'],
  ['yarali-adam-ebu-davud-337', 117359, 383, 'أصاب رجلا جرح', 'العي السؤال"', 'Abdullah b. Abbas'],
  ['iki-vurus-ebu-davud-330', 117359, 375, 'مر رجل على', 'أكن على طهر"', 'Abdullah b. Ömer'],
];
// Bab adı sayfa başlığından gelir; 348 babsız bölümdedir, 337'nin babı bir önceki sayfanın başlığındadır.
const BAB = { 'topraga-yonel-buhari-348': null, 'yarali-adam-ebu-davud-337': (await shamela(117359, 381)).baslik.split(' - ').at(-2) };
const hadisler = [];
for (const [id, kitap, s, bas, son, ravi] of HD) {
  try { const p = await shamela(kitap, s);
    hadisler.push({ id, bab: BAB[id] !== undefined ? BAB[id] : p.baslik.split(' - ').at(-2), ravi, url: `https://shamela.ws/book/${kitap}/${s}`, ozgun_metin: kes(p.metin, bas, son), dogrulama: 'Shamela sayfasından betikle kopyalandı.' });
  } catch (e) { console.error(id, e.message); process.exitCode = 1; }
}
writeFileSync(join(B, 'alintilar.json'), JSON.stringify({ kayitlar: alinti, bulunamayanlar: [
  { konu: 'sunnah.com hadis sayfaları', neden: 'Site otomatik isteğe bot doğrulaması gösterdi; aşılmaya çalışılmadı. Hadisler Shamela\'daki Buhârî (Sultâniyye), Müslim (Abdülbâkī) ve Ebû Dâvûd (Arnaût) baskılarından alındı.' },
  { konu: 'TDV İslâm Ansiklopedisi “Teyemmüm” maddesi', neden: 'Kullanılmadı; birincil kaynaklar yeterli oldu.' },
  { konu: 'Olayın kesin yılı', neden: 'Kaynaklar ayrılıyor (İbn Hacer, Fethu\'l-bârî, c. 1, s. 432-435); metinde kesin yıl verilmedi.' },
] }, null, 2));
writeFileSync(join(B, 'hadisler.json'), JSON.stringify({ kayitlar: hadisler }, null, 2));
for (const x of [...alinti, ...hadisler]) console.log(x.id, '|', x.yer ?? x.bab, '|', x.ozgun_metin.replace(HAREKE.source ? new RegExp(HAREKE.source, 'g') : '', ''));
