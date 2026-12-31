// Alıntıları shamela sayfalarından ayıklayıp alintilar.json, hadisler.json ve okunanlar.json dosyalarına yazar.
// Buradaki Arapça parçalar yalnız ARAMA İŞARETİDİR; metin sayfadan harekeleriyle kopyalanır.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { sayfa } from './shamela.mjs';
import { dipnot } from './dipnot.mjs';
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
/** Basılı sayfa geçiş işaretini (⦗١٤٧⦘) çıkarır. */
const sayfasiz = (s) => s.replace(/\s*⦗[٠-٩]+⦘\s*/g, ' ').replace(/[\u200c-\u200f]/g, '').replace(/\s+/g, ' ').trim();
const K = { 'el-ihtiyar': 1066, 'merakil-felah': 412, 'el-hidaye': 11820, 'reddul-muhtar': 21613, kurtubi: 20855, 'bedaius-sanai': 8183, 'ibn-kesir': 8473, 'es-sunenul-kubra-beyhaki': 7861, buhari: 1681 };
const AL = [
  ['ih-sartlar', 'el-ihtiyar', 41, 'وهي ست فرائض', 'والنية', 'Namazdan önceki altı farz: bedenin, elbisenin ve yerin temizliği, örtünme, kıbleye yönelme, niyet.'],
  ['ih-niyet', 'el-ihtiyar', 43, 'وينوي الصلاة التي', 'ولا معتبر باللسان', 'Hangi namazı kıldığını kalbiyle bilir; dille söylemek esas değildir.'],
  ['ih-niyet-dil', 'el-ihtiyar', 44, 'قال محمد بن الحسن', 'والجمع بينهما أفضل', 'Muhammed b. Hasan: kalple niyet farz, dille anmak sünnettir; ikisini birleştirmek daha iyidir.'],
  ['me-niyet-dil', 'merakil-felah', 95, 'فمن قال من مشايخنا', 'سنة بعض المشايخ', 'Dille niyete “sünnet” diyenler, Hz. Peygamber\'in değil bazı âlimlerin âdetini kasteder.'],
  ['ih-husu', 'el-ihtiyar', 44, 'وينبغي للمصلي أن يخشع', 'موضع سجوده', 'Kılan kişi huşû içinde olmalı, secde edeceği yere bakmalıdır.'],
  ['ih-tekbir', 'el-ihtiyar', 45, 'ويرفع يديه ليحاذي', 'في تكبيرة سواها', 'Ellerini başparmakları kulak memelerine denk gelecek kadar kaldırır; başka tekbirde kaldırmaz.'],
  ['hi-tekbir-anlam', 'el-hidaye', 59, 'والأصح أنه يرفع يديه', 'مقدم على الإثبات', 'Önce el kaldırıp sonra tekbir alır; el kaldırmak büyüklüğü Allah\'tan başkasından reddetmektir.'],
  ['hi-farzlar', 'el-hidaye', 58, 'فرائض الصلاة ستة', 'مقدار التشهد', 'Namazın farzları altıdır: tekbir, kıyam, kıraat, rükû, secde ve sonda teşehhüd kadar oturmak; delilleriyle.'],
  ['hi-tekbir-sart', 'el-hidaye', 59, 'وهو شرط عندنا', 'خلافا للشافعي', 'Açılış tekbiri bizde (Hanefîlerde) şarttır.'],
  ['ih-el-baglama', 'el-ihtiyar', 45, 'ثم يعتمد بيمينه', 'تحت سرته', 'Sonra sağ eliyle sol bileğini tutup göbeğinin altında bağlar.'],
  ['me-subhaneke', 'merakil-felah', 121, 'سبحانك اللهم وبحمدك وتبارك', 'ولا إله غيرك', 'Sübhâneke\'nin metni.'],
  ['me-subhaneke-anlam', 'merakil-felah', 121, 'ومعنى سبحانك اللهم', 'معبود بحق', 'Sübhâneke\'nin anlamı.'],
  ['me-euzu-besmele', 'merakil-felah', 121, 'ثم تعوذ للقراءة', 'قبل الفاتحة فقط', 'Sonra okumak için eûzü çeker; ardından sessizce besmele; besmele her rekâtta yalnız Fâtiha\'dan önce.'],
  ['ih-kiraat', 'el-ihtiyar', 52, 'ومقدار الفرض آية', 'أو ثلاث آيات', 'Farz olan her rekâtta bir ayettir; vâcip olan Fâtiha ile bir sûre veya üç ayettir.'],
  ['ih-kiraat-yerleri', 'el-ihtiyar', 52, 'القراءة فرض في ركعتين', 'في الأخريين', 'Kıraat iki rekâtta farz, diğer ikisinde sünnettir.'],
  ['ih-uzunluk', 'el-ihtiyar', 52, 'والسنة أن يقرأ في الفجر', 'بقدر الحال', 'Sünnet olan, sabah ve öğlede mufassalın uzun sûrelerini okumaktır; zorunlulukta ve yolda duruma göre okunur.'],
  ['ih-sesli', 'el-ihtiyar', 46, 'ثم إن كان إماما جهر', 'وإن شاء خافت', 'İmam sabahta sesli okur; tek kılan isterse sesli, isterse sessiz okur.'],
  ['ih-imama-uyan', 'el-ihtiyar', 46, 'وإن كان مأموما لا يقرأ', 'ويخفيها', 'İmama uyan okumaz; “veleddâllîn”den sonra sessizce âmin der.'],
  ['hi-fatiha', 'el-hidaye', 61, 'ولنا قوله تعالى', 'فقلنا بوجوبهما', 'Ayet Kur\'an\'dan kolay geleni emreder; âhâd haber farz ekleyemez ama amel gerektirir. Bu yüzden Fâtiha ve sûre vâciptir.'],
  ['ih-ruku', 'el-ihtiyar', 47, 'فإذا أراد الركوع كبر', 'سبحان ربي العظيم ثلاثا', 'Rükûda ellerini dizlerine koyar, parmaklarını açar, sırtını düz tutar, üç kez tesbih eder.'],
  ['hi-ruku-sunnet', 'el-hidaye', 63, 'ثم تسبيحات الركوع', 'سنة', 'Rükû ve secde tesbihleri sünnettir.'],
  ['ih-dogrulma', 'el-ihtiyar', 47, 'ثم يرفع رأسه ويقول', 'ربنا لك الحمد', 'Başını kaldırır ve “semiallâhü limen hamideh” der; imama uyan “rabbenâ leke\'l-hamd” der.'],
  ['hi-munferid', 'el-hidaye', 62, 'والمنفرد يجمع', 'في الأصح', 'Tek kılan, daha doğru görüşe göre ikisini de söyler.'],
  ['ih-secde', 'el-ihtiyar', 48, 'ويضع ركبتيه قبل يديه', 'سبحان ربي الأعلى ثلاثا', 'Secdeye önce dizlerini, sonra ellerini koyarak iner; kollarını yere sermez; üç kez tesbih eder.'],
  ['me-secde-burun', 'merakil-felah', 107, 'ضم الأنف " أي', 'على الصحيح', 'Secdede burnu alna eklemek vâciptir; yalnız burunla yetinmek doğru görüşe göre caiz değildir.'],
  ['rm-ayak', 'reddul-muhtar', 499, 'وقدمنا أن في وضع القدم', 'الرواية الأولى', 'Secdede ayağı yere koymanın hükmünde üç rivayet vardır; mezhep kitaplarında meşhur olan farz oluşudur, bir parmak bile olsa.'],
  ['rm-celse', 'reddul-muhtar', 500, 'ويجلس بين السجدتين', 'ذكر مسنون', 'İki secde arasında sükûnetle oturur, ellerini uyluklarına koyar; arada sünnet bir zikir yoktur.'],
  ['rm-celse-dua', 'reddul-muhtar', 501, 'وبين السجدتين', 'وصححه الحاكم', 'İki secde arasında okunan dua Ebû Dâvûd\'da rivayet edilmiştir.'],
  ['ih-kalkis', 'el-ihtiyar', 48, 'ثم يكبر وينهض', 'والتعوذ', 'Tekbirle ayağa kalkar; ikinci rekâtı aynı yapar, yalnız Sübhâneke ve eûzü yoktur.'],
  ['ih-oturus', 'el-ihtiyar', 49, 'فإذا رفع رأسه في الركعة الثانية', 'وتشهد', 'İkinci rekâtın secdelerinden sonra sol ayağının üstüne oturur, sağını diker, ellerini uyluklarına koyar, teşehhüd okur.'],
  ['ih-son-oturus', 'el-ihtiyar', 50, 'والقعدة الأخيرة فرض', 'والتشهد فيها واجب', 'Son oturuş farz, içindeki teşehhüd vâciptir.'],
  ['ih-oturus-olcu', 'el-ihtiyar', 50, 'ومقدار الفرض', 'مقدار التشهد', 'Oturuşta farz olan süre, teşehhüd okuyacak kadardır.'],
  ['ih-salavat', 'el-ihtiyar', 50, 'ويصلي على النبي', 'المأثورة', 'Hz. Peygamber\'e salavat okur ve Kur\'an sözlerine, nakledilen dualara benzeyen dilediği duayı eder.'],
  ['ih-salavat-sunnet', 'el-ihtiyar', 50, '(ويصلي على النبي', 'وهو سنة', 'Salavat sünnettir.'],
  ['me-dua', 'merakil-felah', 115, 'فلا يدعو فيها إلا', 'ألفاظ "السنة"', 'Namazda yalnız Kur\'an ve sünnet sözlerine benzeyen dualar edilir.'],
  ['me-parmak', 'merakil-felah', 115, 'والإشارة في الصحيح بالمسبحة', 'عند الإثبات', 'Doğru görüşe göre şehadet cümlesinde işaret parmağıyla işaret edilir: “lâ”da kaldırılır, “illâ”da indirilir.'],
  ['ih-selam', 'el-ihtiyar', 50, 'ثم يسلم عن يمينه', 'وعن يساره كذلك', 'Sağına “es-selâmü aleyküm ve rahmetullâh” diye selam verir, soluna da öyle.'],
  ['hi-selam-vacip', 'el-hidaye', 65, 'ثم إصابة لفظة السلام', 'وليست بفرض', 'Selam lafzını söylemek bizde vâciptir, farz değildir.'],
  ['ih-selam-niyet', 'el-ihtiyar', 50, 'وينوي بالأولى', 'خطاب الحاضرين', 'İlk selamda sağındaki melekleri ve insanları, ikincide solundakileri düşünür.'],
  ['ih-tadil', 'el-ihtiyar', 48, 'ثم تعديل الأركان', 'بين السجدتين', 'Ta\'dîl-i erkân farz değildir; Ebû Yûsuf “farzdır” der. Rükû ve secdede sükûnet, tam doğrulmak ve iki secde arasında oturmaktır.'],
  ['ih-tadil-vacip', 'el-ihtiyar', 49, 'وهي واجبة عندنا', 'هي سنة', 'Bizde vâciptir; unutulursa sehiv secdesi gerekir. “Sünnettir” de denmiştir.'],
  ['me-tadil-tarif', 'merakil-felah', 107, 'الاطمئنان " وهو التعديل', 'كما قاله أبو يوسف', 'Ta\'dîl, rükû ve secdede eklemler yatışıncaya kadar organları sakinleştirmektir.'],
  ['rm-tadil', 'reddul-muhtar', 459, 'والحاصل أن الأصح', 'ومن بعده من المتأخرين', 'En doğrusu ta\'dîlin vâcip olmasıdır. Doğrulma ve ara oturuş için meşhur görüş sünnettir; vâcip olduğu da rivayet edilmiştir ve delillere uygun olan budur.'],
  ['me-farz-sayi', 'merakil-felah', 92, 'لابد لصحة الصلاة', 'وعشرين', 'Namazın geçerli olması için yirmi yedi şey gereklidir (şartlar ve rükünler).'],
  ['me-vacip', 'merakil-felah', 106, 'وحكم الواجب', 'ولم يعد', 'Vâcibi unutana sehiv secdesi, bile bile bırakana namazı yeniden kılmak gerekir.'],
  ['me-sunnet', 'merakil-felah', 110, 'أن تركها لا يفسد', 'ويلام على تركها', 'Sünnetin terki namazı bozmaz, sehiv secdesi gerektirmez; yapan sevap kazanır.'],
  ['me-vacip-tamamlar', 'merakil-felah', 106, 'وشرعت الواجبات', 'لإكمال السنة', 'Vâcipler farzları, sünnetler vâcipleri, edepler sünnetleri tamamlamak için konmuştur.'],
  ['me-bakis', 'merakil-felah', 118, 'ونظر المصلي إلى موضع سجوده', 'المنكبين مسلما', 'Bakış yerleri: ayakta secde yeri, rükûda ayak üstü, secdede burun ucu, otururken kucak, selamda omuzlar.'],
  ['me-zikirsiz', 'merakil-felah', 122, 'فلا تخلو حالة', 'عن ذكر', 'Böylece namazın hiçbir hâli zikirsiz kalmaz.'],
  ['me-ayak-arasi', 'merakil-felah', 112, '"تفريج القدمين في القيام قدر', 'إلى الخشوع', 'Ayakta iki ayağın arasını dört parmak kadar açmak huşûya daha yakındır.'],
  ['ih-ilk-oturus', 'el-ihtiyar', 49, 'ولا يزيد على التشهد', 'ثم ينهض مكبرا', 'İlk oturuşta teşehhüde bir şey eklemez, tekbirle kalkar.'],
  ['ih-son-iki', 'el-ihtiyar', 50, 'ويقرأ فيهما فاتحة الكتاب', 'ويجلس في آخر الصلاة', 'Son iki rekâtta Fâtiha okur ve sonda oturur.'],
  ['me-ilk-oturus-vacip', 'merakil-felah', 107, '" و " يجب " القعود الأول', 'في الصحيح', 'İlk oturuş doğru görüşe göre vâciptir.'],
  ['ih-vitir', 'el-ihtiyar', 51, 'وهي ثلاث', 'ثم يقنت', 'Vitir akşam gibi üç rekâttır; üçünde de sûre okunur, üçüncüde rükûdan önce tekbir alınıp kunut okunur.'],
  ['hi-kadin-el', 'el-hidaye', 59, 'والمرأة ترفع يديها', 'أستر لها', 'Kadın ellerini omuz hizasına kaldırır; bu onun için daha örtücüdür.'],
  ['ih-kadin-baglama', 'el-ihtiyar', 45, 'والمرأة تضع يدها', 'أستر لها', 'Kadın elini göğsünün üstüne koyar.'],
  ['rm-kadin-ruku', 'reddul-muhtar', 499, 'وتنحني في الركوع قليلا', 'بل تضمها', 'Kadın rükûda az eğilir, parmaklarını açmaz.'],
  ['hi-kadin-secde', 'el-hidaye', 63, 'والمرأة تنخفض', 'استر لها', 'Kadın secdede toplanır, karnını uyluklarına yaklaştırır.'],
  ['hi-kadin-oturus', 'el-hidaye', 64, 'فإن كانت امرأة جلست', 'أستر لها', 'Kadın sol kalçası üzerine oturur, iki ayağını sağ yana çıkarır.'],
  ['be-kadin-munkati', 'es-sunenul-kubra-beyhaki', 3629, 'وروي فيه حديث منقطع', 'قبله', 'Beyhakî: bu konuda munkatı bir hadis de vardır; önceki iki bitişik rivayetten iyidir.'],
  ['be-kadin-metin', 'es-sunenul-kubra-beyhaki', 3630, 'مر على امرأتين', 'كالرجل', 'Namaz kılan iki kadına uğrayıp secdede toplanmalarını söylediği rivayeti.'],
  ['ku-beyan', 'kurtubi', 44, 'ثم البيان منه', 'وسائر أحكامها', 'Hz. Peygamber\'in açıklaması iki türlüdür; biri Kitap\'taki kapalı ifadeyi açmaktır: beş vaktin vakitleri, secdesi, rükûu ve diğer hükümleri gibi.'],
  ['ku-imran', 'kurtubi', 45, 'أتجد الظهر', 'السنة تفسر هذا', 'İmrân b. Husayn: Öğlenin dört rekât olduğunu, sessiz okunduğunu Allah\'ın Kitabı\'nda buluyor musun? Kitap bunu kapalı bıraktı, sünnet açıklıyor.'],
  ['ik-husu', 'ibn-kesir', 2869, 'خائفون ساكنون', 'والزهري', 'İbn Abbas: huşû içinde olanlar, korkan ve sakin duranlardır.'],
  ['ik-husu-ali', 'ibn-kesir', 2869, 'الخشوع: خشوع القلب', 'النخعي', 'Hz. Ali: Huşû, kalbin huşûudur.'],
  ['ik-husu-nasil', 'ibn-kesir', 2869, 'والخشوع في الصلاة إنما', 'وقرة عين', 'Huşû, kalbini namaza ayıran ve onu başka şeylere tercih eden kimsede oluşur; o zaman namaz ona rahatlık olur.'],
  ['hi-kible', 'el-hidaye', 57, 'ويستقبل القبلة', 'بحسب الوسع', 'Kıbleye döner; uzakta olanın farzı o yöne dönmektir, çünkü yükümlülük güce göredir.'],
  ['ih-husu-ayet', 'el-ihtiyar', 44, '(وينبغي للمصلي أن يخشع', 'كأزيز المرجل', 'Müellif, huşû için Mü\'minûn 1-2\'yi delil getirir.'],
  ['hi-fars-donus', 'el-hidaye', 60, 'ويروى رجوعه', 'وعليه الاعتماد', 'Ebû Hanîfe\'nin iki öğrencisinin görüşüne döndüğü rivayet edilir; esas alınan da budur.'],
  ['hi-aciz', 'el-hidaye', 59, 'إلا أن عند العجز', 'كالإيماء', 'Güç yetmediğinde anlamla yetinilir.'],
  ['hi-raf', 'el-hidaye', 63, 'ولا يرفع يديه إلا', 'وفي الرفع منه', 'Eller yalnız ilk tekbirde kaldırılır; Şâfiî rükûda ve doğrulurken de kaldırır.'],
  ['rm-yalniz-tesbih', 'reddul-muhtar', 500, 'وكذا لا يأتي في ركوعه', 'على المذهب', 'Mezhebe göre rükû ve secdede tesbihten başkası okunmaz; başka dua rivayetleri nafileye yorulur.'],
  ['bu-ummudderda', 'buhari', 1358, 'وكانت أم الدرداء', 'فقيهة', 'Ümmü\'d-Derdâ namazda erkek gibi otururdu; fıkıh bilen bir kadındı.'],
  ['me-amin', 'merakil-felah', 111, '"التأمين" للإمام', 'استجب دعاءنا', "Âmin demek imama, imama uyana ve tek kılana sünnettir; anlamı “duamızı kabul et”tir."],
  ['me-avuc', 'merakil-felah', 120, 'ويجعل باطن كفيه', 'ولا يضمها', "Avuç içlerini kıbleye çevirir; parmaklarını ne açar ne birleştirir."],
  ['me-euzu', 'merakil-felah', 111, '"التعوذ" فيقول', 'الشيطان الرجيم', "Eûzü sünnettir: “Eûzü billâhi mine'ş-şeytâni'r-racîm” der."],
  ['me-tesbih-tek', 'merakil-felah', 113, 'وكلما زاد المنفرد', 'على وتر', "Tek başına kılan artırdıkça daha iyidir; tek sayıda bitirir."],
  ['me-ilk-uzun', 'merakil-felah', 112, 'إطالة الأولى في الفجر " اتفاقا', 'في الثانية', "Sabah namazında ilk rekâtı uzatmak sünnettir."],
  ['me-dayanmadan', 'merakil-felah', 123, 'للنهوض بلا اعتماد', 'وبلا قعود', "Elleriyle yere dayanmadan ve ara oturuş yapmadan kalkar."],
  ['me-selam-vacip', 'merakil-felah', 108, 'لفظ السلام" مرتين', 'بلفظ السلام', "Vâcip olan, sağa ve sola iki kez “es-selâm” demektir."],
  ['me-selam-donus', 'merakil-felah', 116, 'الالتفات يمينا ثم يسارا بالتسليمتين" لأنه', 'عن يمينه', "Selamlarda sağa ve sola dönmek sünnettir."],
  ['me-selam-eksik', 'merakil-felah', 116, 'فإن نقص فقال', 'وصح فرضه', "Yalnız “es-selâmü aleyküm” diyen sünneti bırakmış olur, farzı geçerlidir."],
  ['me-konusma', 'merakil-felah', 115, 'إن صلاتنا هذه', 'كلام الناس', "Namazımızda insan konuşması olmaz (hadis)."],
  ['me-uyan-subhaneke', 'merakil-felah', 121, 'ويستفتح كل مصل" سواء', 'الإمام بالقراءة', "Sübhâneke'yi imama uyan da okur; imam okumaya başlamadıysa."],
  ['me-uyan-tahiyyat', 'merakil-felah', 124, '"وقرأ" المصلي ولو مقتديا', 'رضي الله عنه', "İmama uyan da Tahiyyât okur."],
  ['me-vakit', 'merakil-felah', 94, 'والوقت واعتقاد دخوله', 'والنية', "Vakit, vaktin girdiğine inanmak ve niyet de şartlardandır."],
  ['me-secde-inis', 'merakil-felah', 122, 'ثم وضع ركبتيه ثم يديه', 'بين كفيه', "Önce dizlerini, sonra ellerini, sonra yüzünü iki elinin arasına koyar."],
  ['me-mufassal', 'merakil-felah', 112, 'والمفصل هو السبع', 'إلى البروج', "Mufassal, Kur'an'ın son yedide biridir; çoğunluğa göre Hucurât'tan başlar, uzunları Bürûc'a kadardır."],
  ['hi-salma', 'el-hidaye', 60, 'ويرسل في القومة', 'الأعياد', 'Rükûdan doğrulunca eller salınır.'],
  ['ih-cemaat-niyet', 'el-ihtiyar', 44, 'وإن كان مأموما ينوي', 'والمتابعة', 'İmama uyan, vaktin farzına ve uymaya niyet eder.'],
  ['be-rekatlar', 'bedaius-sanai', 90, 'فإن كان مقيما فعدد', 'وثلاث، وأربع', 'Yolcu olmayan için günlük farz on yedi rekâttır: iki, dört, dört, üç, dört.'],
  ['be-mucmel', 'bedaius-sanai', 90, 'عرفنا ذلك بفعل', 'قولا وفعلا', 'Bunu Hz. Peygamber\'in uygulamasından ve “beni gördüğünüz gibi kılın” sözünden biliyoruz. Kur\'an\'da rekât sayıları yoktur; kapalı kalan yer onun sözü ve fiiliyle açıklanmıştır.'],
  ['ih-dayanak-el', 'el-hidaye', 60, 'إن من السنة وضع', 'تحت السرة', 'Hanefî metninin göbek altı için gösterdiği rivayet.'],
];
const alinti = [];
for (const [id, eser, s, bas, son, turkce] of AL) {
  const p = await sayfa(K[eser], s); let m;
  try { m = kes(p.metin, bas, son); } catch (e) { console.error(id, e.message); process.exitCode = 1; continue; }
  if (m.length > 700) console.error('UZUN', id, m.length);
  alinti.push({ id, eser, yer: Number.isNaN(p.cilt) ? `s. ${p.no}` : `c. ${p.cilt}, s. ${p.no}`, url: `https://shamela.ws/book/${K[eser]}/${s}`, ozgun_metin: sayfasiz(m), turkce_aktarim: turkce, dogrulama: 'Sayfadan betikle kopyalandı.', notlar: '' });
}
// Ebû Dâvûd dipnotları (Arnaût'un hükümleri)
for (const [id, s, bas, son, turkce] of [
  ['ed-756-dipnot', 691, 'إسناده ضعيف، عبد الرحمن', 'مجهول', 'Arnaût: isnadı zayıf.'],
  ['ed-776-dipnot', 704, 'صحيح لغيره', 'رجاله ثقات', 'Arnaût: sahih li-gayrihî.'],
  ['ed-omer-dipnot', 704, 'وثالث عن عمر', 'وإسناده صحيح', 'Arnaût: Hz. Ömer\'in okuduğu rivayetin isnadı sahih.'],
]) alinti.push({ id, eser: 'ebu-davud', yer: (id.includes('756') ? 'no. 756' : 'no. 775-776') + ' dipnotu (Arnaût)', url: 'https://shamela.ws/book/117359/' + s, ozgun_metin: sayfasiz(kes(await dipnot(117359, s), bas, son)), turkce_aktarim: turkce, dogrulama: 'Dipnottan betikle kopyalandı.', notlar: '' });
{ const p = await sayfa(117359, 773); alinti.push({ id: 'ed-870', eser: 'ebu-davud', yer: 'no. 870', url: 'https://shamela.ws/book/117359/773', ozgun_metin: sayfasiz(kes(p.metin, 'إذا ركع قال', 'أن لا تكون محفوظة')), turkce_aktarim: 'Rükûda ve secdede tesbihi üçer kez söylerdi; Ebû Dâvûd “ve bi-hamdih” ekinin mahfuz olmamasından çekinir.', dogrulama: 'Sayfadan betikle kopyalandı.', notlar: '' }); }
const OK = [
  ['tekbir', 1066, 44, 'الله أكبر', 'أكبر', 'el-İhtiyâr'], ['subhaneke', 7895, 423, 'سبحانك اللهم', 'غيرك', 'Tirmizî'],
  ['euzu', 1681, 9157, 'أعوذ بالله', 'الرجيم', 'Buhârî'], ['amin', 1066, 46, 'آمين', 'آمين', 'el-İhtiyâr'],
  ['ruku', 1066, 47, 'سبحان ربي العظيم', 'العظيم', 'el-İhtiyâr'], ['semi', 1066, 47, 'سمع الله لمن', 'حمده', 'el-İhtiyâr'],
  ['rabbena', 1066, 47, 'ربنا لك الحمد', 'الحمد', 'el-İhtiyâr'], ['secde', 1066, 48, 'سبحان ربي الأعلى', 'الأعلى', 'el-İhtiyâr'],
  ['tesehhud', 1066, 49, 'التحيات لله والصلوات', 'ورسوله', 'el-İhtiyâr'],
  ['salli', 1681, 5232, 'اللهم صل على', 'إنك حميد مجيد', 'Buhârî'], ['barik', 1681, 5232, 'اللهم بارك', 'إنك حميد مجيد', 'Buhârî'],
  ['selam', 1066, 50, 'السلام عليكم ورحمة الله', 'ورحمة الله', 'el-İhtiyâr'],
];
const okunan = [];
for (const [id, k, s, bas, son, eser] of OK) { const p = await sayfa(k, s); okunan.push({ id, eser, yer: `c. ${p.cilt}, s. ${p.no}`, url: `https://shamela.ws/book/${k}/${s}`, metin: sayfasiz(kes(p.metin, bas, son)) }); }
const HD = [
  ['namazi-ogretme-buhari-757', 1681, 1242, 'أن رسول الله', 'صلاتك كلها'], ['benim-gibi-kilin-buhari-631', 1681, 1042, 'ارجعوا إلى أهليكم', 'أكبركم'],
  ['el-baglama-muslim-401', 1727, 841, 'أنه رأى النبي', 'على اليسرى'], ['el-kaldirma-buhari-735', 1681, 1208, 'أن رسول الله', 'في السجود'],
  ['yalniz-ilk-tekbirde-tirmizi-257', 7895, 449, 'ألا أصلي', 'في أول مرة'], ['subhaneke-ebu-davud-776', 117359, 704, 'كان رسول', 'ولا إله غيرك'],
  ['fatiha-buhari-756', 1681, 1241, 'لا صلاة لمن', 'الكتاب'], ['namaz-tekbirleri-buhari-789', 1681, 1296, 'كان رسول الله', 'بعد الجلوس'],
  ['tesbihlerin-yeri-ebu-davud-869', 117359, 772, 'لما نزلت', 'في سجودكم'], ['uc-tesbih-tirmizi-261', 7895, 456, 'إذا ركع أحدكم', 'سجوده، وذلك أدناه'],
  ['huzeyfe-gece-namazi-muslim-772', 1727, 1743, 'ثم ركع فجعل', 'قريبا من قيامه'], ['yedi-aza-buhari-812', 1681, 1334, 'أمرت أن', 'القدمين'],
  ['kollari-yaymamak-buhari-822', 1681, 1350, 'اعتدلوا', 'الكلب'], ['namazin-tarifi-muslim-498', 1727, 1057, 'كان رسول الله', 'بالتسليم'],
  ['ebu-humeyd-tarifi-buhari-828', 1681, 1360, 'أنا كنت', 'على مقعدته'], ['tesehhud-buhari-831', 1681, 1366, 'إن الله هو السلام', 'عبده ورسوله'],
  ['salavat-buhari-3370', 1681, 5232, 'سألنا رسول الله', 'اللهم بارك'], ['rabbena-atina-buhari-6389', 1681, 9587, 'كان أكثر', 'عذاب النار'],
  ['ebu-bekir-duasi-buhari-834', 1681, 1370, 'علمني دعاء', 'الغفور الرحيم'], ['secdede-yakinlik-muslim-482', 1727, 1030, 'أقرب ما', 'الدعاء'],
  ['iki-yana-selam-ebu-davud-996', 117359, 859, 'أن النبي', 'ورحمة الله، السلام عليكم ورحمة الله'], ['goge-bakmak-buhari-750', 1681, 1232, 'ما بال أقوام', 'أبصارهم.'],
  ['saga-sola-bakmak-buhari-751', 1681, 1234, 'سألت رسول الله', 'العبد'], ['namaz-hirsizi-ahmed-22642', 25794, 18825, 'أسوأ الناس', 'في الركوع والسجود'],
];
const hadis = [];
for (const [id, k, s, bas, son] of HD) {
  const p = await sayfa(k, s); let m;
  try { m = id.startsWith('salavat') ? kes(p.metin, 'سألنا رسول الله', 'اللهم بارك') + kes(p.metin.slice(p.metin.lastIndexOf('بَارِكْ') + 'بَارِكْ'.length), ' ', 'حميد مجيد').replace(/^/, ' ') : kes(p.metin, bas, son); } catch (e) { console.error(id, e.message); process.exitCode = 1; continue; }
  hadis.push({ id, bab: p.baslik, cilt_sayfa: `c. ${p.cilt}, s. ${p.no}`, url: `https://shamela.ws/book/${k}/${s}`, ozgun_metin: sayfasiz(m).replace(/"\s*"/g, '"'), dogrulama: 'shamela.ws sayfasından betikle kopyalandı.' });
}
const yaz = (ad, v) => writeFileSync(join(B, ad), JSON.stringify(v, null, 2) + '\n');
yaz('alintilar.json', { kayitlar: alinti, bulunamayanlar: [
  { konu: 'sunnah.com hadis sayfaları ve Elbânî hükümleri', neden: 'Site 403 döndürdü; metinler shamela.ws nüshalarından, hükümler Arnaût dipnotlarından ve Tirmizî\'den alındı.' },
  { konu: 'TDV İslâm Ansiklopedisi “Namaz”, “Ta\'dîl-i erkân” maddeleri', neden: 'Site 403 döndürdü; kullanılmadı.' },
  { konu: 'Kadın secdesi rivayeti için Ebû Dâvûd\'un Merâsîl\'i', neden: 'Eser ayrıca açılmadı; rivayet Beyhakî\'nin Ebû Dâvûd senediyle aktarımından alındı.' },
] });
yaz('okunanlar.json', { kayitlar: okunan }); yaz('hadisler.json', { kayitlar: hadis });
for (const x of okunan) console.log(x.id, '|', x.metin);
for (const x of alinti) console.log(x.id, '|', x.yer, '|', x.ozgun_metin);
for (const x of hadis) console.log(x.id, '|', x.bab, '|', x.ozgun_metin);
