// Alıntıları indirilen sayfalardan ayıklar ve kaynaklar.json'a yazar. Başlangıç/bitiş işaretleri
// yalnız YER BULMAK içindir (harekesiz karşılaştırılır); alıntının kendisi sayfadan birebir kopyalanır.
import { readFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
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
function kes(metin, bas, son) {
  const { s, yer } = esle(metin);
  const b = s.indexOf(cip(bas)); if (b < 0) throw new Error('Başlangıç yok: ' + bas);
  const e = s.indexOf(cip(son), b); if (e < 0) throw new Error('Bitiş yok: ' + son);
  let k = yer[e + cip(son).length - 1] + 1;
  while (k < metin.length && HAREKE.test(metin[k])) k++;
  return metin.slice(yer[b], k).replace(/⦗[^⦘]*⦘/g, ' ').replace(/«\d+»|«[٠-٩]+»/g, '').replace(/\s+/g, ' ').trim();
}
// id, eser, shamela kitap, sayfa, başlangıç, bitiş, Türkçe aktarım
const S = [
  ['buhari-6922', 'buhari', 1681, 10338, 'أتي علي', 'من بدل دينه فاقتلوه', 'Hz. Ali zındıkları yaktırdı; İbn Abbas: yakmazdım, “dinini değiştireni öldürün” sözü yüzünden öldürürdüm.'],
  ['buhari-6878', 'buhari', 1681, 10267, 'لا يحل دم امرئ', 'التارك الجماعة', 'Üç sebep dışında Müslümanın kanı helal olmaz.'],
  ['buhari-3015', 'buhari', 1681, 4778, 'وجدت امرأة مقتولة', 'قتل النساء والصبيان', 'Savaşta kadın ve çocukların öldürülmesi yasaklandı.'],
  ['buhari-1883', 'buhari', 1681, 3008, 'جاء أعرابي', 'وينصع طيبها', 'Biatını geri isteyen bedevî; kabul edilmedi.'],
  ['buhari-6923', 'buhari', 1681, 10339, 'ثم اتبعه معاذ بن جبل', 'فأمر به فقتل', 'Muâz: Allah ve Resulünün hükmü.'],
  ['buhari-3617', 'buhari', 1681, 5538, 'كان رجل نصرانيا', 'فأماته الله', 'Müslüman olup vahiy yazan, sonra Hristiyanlığa dönen adam.'],
  ['buhari-233', 'buhari', 1681, 407, 'فهؤلاء سرقوا', 'وحاربوا الله ورسوله', 'Ebû Kılâbe: çaldılar, öldürdüler, dinden döndüler, savaştılar.'],
  ['ebu-davud-4353', 'ebu-davud', 117359, 3648, 'لا يحل دم امرئ', 'فيقتل بها', 'Üç sebep; biri Allah ve Resulüne savaş açarak çıkan kişi.'],
  ['ebu-davud-4353-hukum', 'ebu-davud', 117359, 3648, 'صحيح بلفظ الحديث الذي قبله', 'أو ينفى من الأرض', 'Arnaût: râvi metni garip biçimde aktarmış.'],
  ['ebu-davud-4358', 'ebu-davud', 117359, 3653, 'كان عبد الله بن سعد', 'فأجاره رسول الله', 'İbn Ebî Serh.'],
  ['mugni-tanim', 'el-mugni', 8463, 3917, 'المرتد: هو الراجع', 'إلى الكفر', 'Mürted, İslam dininden küfre dönendir.'],
  ['mugni-icma', 'el-mugni', 8463, 3917, 'وأجمع أهل العلم', 'فكان إجماعا', 'Mürtedin öldürülmesi gerektiğinde âlimler birleşti.'],
  ['mugni-kadin', 'el-mugni', 8463, 3917, 'أنه لا فرق بين الرجال', 'والشافعي، وإسحاق', 'Kadın erkek farkı yok.'],
  ['mugni-asli', 'el-mugni', 8463, 3918, 'ويخالف الكفر الأصلي', 'ولا حبس', 'Aslî inkârcı kendi hâline bırakılır.'],
  ['mugni-akil', 'el-mugni', 8463, 3918, 'أن الردة لا تصح إلا من عاقل', 'بغير خلاف', 'Akıl şartı.'],
  ['mugni-istitabe', 'el-mugni', 8463, 3918, 'أنه لا يقتل حتى يستتاب', 'وأصحاب الرأي', 'Üç gün tövbeye çağrı çoğunluğun görüşü.'],
  ['mugni-omer', 'el-mugni', 8463, 3919, 'فهلا حبستموه ثلاثا', 'ولم أرض إذ بلغني', 'Hz. Ömer: keşke üç gün tutsaydınız.'],
  ['mugni-nehai', 'el-mugni', 8463, 3920, 'وقال النخعي', 'للسنة والإجماع', 'Nehaî: sürekli tövbeye çağrılır; İbn Kudâme bunu sünnet ve icmaa aykırı bulur.'],
  ['mugni-imam', 'el-mugni', 8463, 3922, 'وقتل المرتد إلى الإمام', 'أهل العلم', 'Uygulama devlet başkanına aittir.'],
  ['mugni-kufur', 'el-mugni', 8463, 3922, 'فإنه قتل لكفره', 'لا حدا في حقه', 'Öldürülmesi inkârı sebebiyledir, had değildir.'],
  ['mebsut-erkek', 'el-mebsut', 5423, 2103, 'وإذا ارتد المسلم عرض', 'أجل ثلاثة أيام', 'Önce İslam teklif edilir; dönmezse öldürülür.'],
  ['mebsut-ahiret', 'el-mebsut', 5423, 2115, 'أن تبديل الدين', 'مصالح تعود إلى العباد', 'Din değiştirmek kul ile Rabbi arasındadır; karşılığı ahirete bırakılmıştır.'],
  ['mebsut-savas', 'el-mebsut', 5423, 2115, 'وبالإصرار على الكفر', 'فيقتل لدفع المحاربة', 'İnkârda ısrarla Müslümanlara savaşan sayılır; savaşı savmak için öldürülür.'],
  ['mebsut-kadin', 'el-mebsut', 5423, 2115, 'فإذا ثبت أن القتل باعتبار المحاربة', 'ولكنها تحبس', 'Kadın savaşacak yapıda görülmediğinden öldürülmez, hapsedilir.'],
  ['ibn-humam-gerekce', 'fethul-kadir', 21744, 2646, 'يجب في القتل بالردة', 'وهو الرجل', 'Ceza, savaş zararını savmak içindir; inkârın karşılığı değildir.'],
  ['ibn-humam-kadin', 'fethul-kadir', 21744, 2646, 'لو كانت المرتدة ذات رأي', 'في الأرض بالفساد', 'Savaşa önderlik eden kadın öldürülür; dinden döndüğü için değil, bozgunculuk için.'],
  ['ibn-humam-izinsiz', 'fethul-kadir', 21744, 2645, 'إذا فعل ذلك: أي القتل', 'أدب', 'Yöneticinin izni olmadan yapan cezalandırılır.'],
  ['hidaye-suphe', 'el-hidaye', 11820, 547, 'فإن كانت له شبهة كشفت', 'فتزاح', 'Şüphesi varsa giderilir.'],
  ['kasani-tanim', 'bedaius-sanai', 8183, 1865, 'فهو إجراء كلمة الكفر', 'الرجوع عن الإيمان', 'Mürtedlik, iman bulunduktan sonra inkâr sözünü söylemektir.'],
  ['kasani-ikrah', 'bedaius-sanai', 8183, 1865, 'ومنها الطوع', 'مطمئنا بالإيمان', 'Zorlanan kişi mürted sayılmaz.'],
  ['kasani-lazim', 'bedaius-sanai', 8183, 1865, 'والقتل ليس من لوازم الردة', 'والردة موجودة', 'Öldürme, mürtedliğin ayrılmaz sonucu değildir.'],
  ['kasani-omer-suphe', 'bedaius-sanai', 8183, 1866, 'ولأن من الجائز أنه عرضت', 'في هذه المدة', 'Bir şüphe yüzünden dönmüş olabilir.'],
  ['kasani-kadin', 'bedaius-sanai', 8183, 1866, 'وأما المرأة فلا يباح دمها', 'إلى أن تسلم أو تموت', 'Kadın öldürülmez; Müslüman oluncaya veya ölünceye dek hapsedilir.'],
  ['kasani-aile', 'bedaius-sanai', 8183, 1866, 'صبي أبواه مسلمان', 'سابقة التصديق', 'Müslüman ana babanın çocuğu ergenlikten sonra hiç ikrar etmemişse öldürülmez.'],
  ['kasani-aile-hapis', 'bedaius-sanai', 8183, 1866, 'فلم يكن الموجود منه ردة حقيقة', 'ولكنه يحبس', 'Yine de hapsedilir.'],
  ['bidaye-ittifak', 'bidayetul-muctehid', 21739, 929, 'والمرتد إذا ظفر به', 'بالكافرة الأصلية', 'Savaşmadan önce yakalanan erkek mürtedin öldürüleceğinde birleştiler; kadında ayrıldılar.'],
  ['bidaye-istitabe', 'bidayetul-muctehid', 21739, 929, 'وأما الاستتابة فإن مالكا', 'عن عمر', 'Mâlik tövbeye çağrıyı şart koştu.'],
  ['umm-kadin', 'el-umm', 1655, 1663, 'قلت أقول إن قتلها نص', 'فحل دمها', 'Şâfiî: kadın da hadisin kapsamındadır.'],
  ['kurtubi-kadin', 'kurtubi', 20855, 956, 'وقال الثوري وأبو حنيفة', 'عطاء والحسن', 'Kadın mürted hakkında ayrılık.'],
  ['kurtubi-istitabe', 'kurtubi', 20855, 955, 'واختلف العلماء في المرتد', 'أم لا', 'Tövbeye çağrı ihtilaflı.'],
  ['kurtubi-2-256', 'kurtubi', 20855, 1188, 'اختلف العلماء في', 'على ستة أقوال', 'Bakara 256 hakkında altı görüş.'],
  ['ibn-kesir-2-256', 'ibn-kesir', 8473, 731, 'أي: لا تكرهوا أحدا', 'على الدخول فيه', 'Kimseyi İslam’a girmeye zorlamayın.'],
  ['taberi-2-256', 'taberi', 7798, 2963, 'وأولى هذه الأقوال', 'وأخذ الجزية منه', 'Belirli kimseler hakkında: kendi dininde kalması kabul edilenler.'],
  ['taberi-3-86', 'taberi', 7798, 3674, 'كان رجل من الأنصار', 'هل لى من توبة', 'Ensardan bir adam döndü, pişman oldu, tövbesini sordu.'],
  ['ibn-kesir-16-106', 'ibn-kesir', 8473, 2405, 'اتفق العلماء', 'إبقاء لمهجته', 'Zorlanan kişi canını kurtarmak için söyleyebilir.'],
  ['ibn-kesir-4-137', 'ibn-kesir', 8473, 1216, 'يخبر تعالى عمن دخل', 'حتى مات', 'İman edip dönen, sonra yine dönen ve ölünceye dek süren.'],
  ['menar-4-90', 'tefsirul-menar', 12304, 1759, 'وفي الآية من الأحكام', 'بقتل المرتد', 'Barış içindeki mürtedler öldürülmez; Kur’an’da mürtedin öldürülmesi hakkında açık hüküm yok.'],
  ['menar-hadis', 'tefsirul-menar', 12304, 1759, 'ثبت في الحديث الصحيح', 'وعليه الجمهور', 'Sahih hadiste öldürme emri vardır; çoğunluk da bu görüştedir.'],
  ['ebu-davud-4356', 'ebu-davud', 117359, 3652, 'فأتي أبو موسى', 'فضرب عنقه', 'Ebû Mûsâ yirmi gece kadar davet etti; Muâz da davet etti, adam reddetti.'],
  ['mebsut-ayet', 'el-mebsut', 5423, 2103, 'والأصل في وجوب قتل المرتدين', 'الآية في المرتدين', 'Serahsî, Fetih 16’yı da “denildi ki” diyerek delil gösterir.'],
  ['mebsut-ozurlu', 'el-mebsut', 5423, 2116, 'فعلى هذا القول لا يقتلون', 'في الكفر الأصلي', 'Bir görüşe göre savaşamayacak durumdaki erkek mürtedler de öldürülmez.'],
  ['menar-ridde', 'tefsirul-menar', 12304, 1759, 'لأن الذين ارتدوا صاروا', 'لكل أحد لم يعاهدوه', 'Dönenler anlaşması olmayan herkese karşı savaşır hâle gelmişti.'],
  ['ibn-hacer-cemaat', 'fethul-bari', 1673, 7188, 'والمراد بالجماعة', 'لا صفة', '“Cemaatten ayrılan”, dinden dönmenin niteliğidir.'],
  ['ibn-hacer-bedevi', 'fethul-bari', 1673, 2387, 'ظاهره أنه سأل الإقالة', 'قتله على الردة', 'Bedevî İslam’dan mı hicretten mi dönmek istedi?'],
  ['ibn-hacer-nehai', 'fethul-bari', 1673, 7257, 'وعن النخعي', 'تكررت منه الردة', 'Nehaî’nin sözü tekrar tekrar dönen kişi hakkındadır.'],
  ['ibn-dakik', 'fethul-bari', 1673, 7189, 'الردة سبب لإباحة', 'ففيها خلاف', 'Erkekte icma, kadında ayrılık.'],
  ['ibn-teymiyye-ikili', 'es-sarimul-meslul', 7344, 371, 'وقد رأينا سنة رسول الله', 'الطعن عليه والافتراء', 'Sünnet iki türü ayırdı.'],
  ['ibn-teymiyye-mucerred', 'es-sarimul-meslul', 7344, 371, 'ولأن المرتد المجرد', 'زال المبيح لدمه', 'Yalın mürted, dönüşünde ısrar ettiği için öldürülür; dönerse sebep kalkar.'],
  ['abdurrezzak-omer', 'musannef-abdurrezzak', 84, 4753, 'كنت عارضا عليهم الباب', 'استودعتهم السجن', 'Hz. Ömer: dönmezlerse hapsederdim.'],
  ['abdurrezzak-nehai', 'musannef-abdurrezzak', 84, 4753, 'عن إبراهيم قال في المرتد', 'هذا الذي نأخذ به', 'Nehaî: sürekli tövbeye çağrılır; Süfyân: biz de bunu alırız.'],
  ['ibn-abbas-kadin-hanefi', 'fethul-kadir', 21744, 2646, 'وقد روى أبو يوسف', 'لا تقتل', 'Hanefîlerin İbn Abbas’tan aktarımı: kadın öldürülmez.'],
  ['ibn-abbas-kadin-hacer', 'fethul-bari', 1673, 7259, 'وتعقب بأن ابن عباس', 'تقتل المرتدة', 'İbn Hacer: İbn Abbas “mürted kadın öldürülür” demiştir.'],
  ['kurtubi-tercih', 'kurtubi', 20855, 956, 'فعم كل من كفر', 'وهو أصح', 'Kurtubî kadını da kapsayan görüşü daha doğru bulur.'],
];
const kayitlar = [];
for (const [id, eser, kitap, sayfa, bas, son, tr] of S) {
  const r = await shamela(kitap, sayfa);
  const c = /ج(\d+)/.exec(r.baslik)?.[1], s = /ص(\d+)/.exec(r.baslik)?.[1];
  try {
    kayitlar.push({ id, eser, cilt_sayfa: c ? `c. ${c}, s. ${s}` : `s. ${s}`, url: `https://shamela.ws/book/${kitap}/${sayfa}`, ozgun_metin: kes(r.metin, bas, son), turkce_aktarim: tr, dogrulama: 'sayfadan-kopyalandi', notlar: '' });
  } catch (h) { console.error('!!', id, h.message); }
}
// Web sayfaları
const W = [
  ['ifta-seltut', 'darul-ifta-misir', '4435 no.lu yazı (Şeltût, “el-İslâm akîde ve şerîa”, s. 103’ten aktarır)', 'https://www.dar-alifta.org/ar/articles/details/4435/x', 'ar', 'وقد يتغير وجه النظر', 'تأبى الإكراه في الدين', 'Şeltût: inkâr tek başına kanı helal kılmaz.'],
  ['ifta-ihanet', 'darul-ifta-misir', '4435 no.lu yazı', 'https://www.dar-alifta.org/ar/articles/details/4435/x', 'ar', 'لم تعن الخروج من الإسلام', 'لجريمة الخيانة العظمى', 'İslam’dan çıkmak değil, İslam’a karşı çıkmak; vatana ihanete denk.'],
  ['ifta-sonuc', 'darul-ifta-misir', '4435 no.lu yazı', 'https://www.dar-alifta.org/ar/articles/details/4435/x', 'ar', 'فقتل المرتد لم يكن لمجرد', 'يفرق جماعة المسلمين', 'Yalnız dönme yüzünden değildi.'],
  ['ifta-anayasa', 'darul-ifta-misir', '4435 no.lu yazı', 'https://www.dar-alifta.org/ar/articles/details/4435/x', 'ar', 'ويغفلون عن دستور المسلمين', 'حرية الاعتقاد', 'İnanç özgürlüğü konusunda Müslümanların anayasası (ardından Bakara 256’yı anar).'],
  ['ifta-ubey', 'darul-ifta-misir', '4435 no.lu yazı', 'https://www.dar-alifta.org/ar/articles/details/4435/x', 'ar', 'فأما في عهد النبي', 'لم يقتل عبد الله بن أبي', 'Hz. Peygamber döneminde: Abdullah b. Übey’i öldürtmedi.'],
  ['ifta-sozler', 'darul-ifta-misir', '4435 no.lu yazı', 'https://www.dar-alifta.org/ar/articles/details/4435/x', 'ar', 'وغير هؤلاء ممن كان يبلغه', 'يرتد بها قائلها قطعا', 'Kendisine eziyet eden sözleri ulaşan başkalarını da öldürtmedi; bunlar söyleyeni kesin olarak dinden çıkaran sözlerdir.'],
  ['ifta-bedevi', 'darul-ifta-misir', '4435 no.lu yazı', 'https://www.dar-alifta.org/ar/articles/details/4435/x', 'ar', 'فهو لم يقتله', 'فهو لم يقتله', 'Biatını geri isteyen bedevîyi öldürmedi.'],
  ['ifta-omer', 'darul-ifta-misir', '4435 no.lu yazı', 'https://www.dar-alifta.org/ar/articles/details/4435/x', 'ar', 'فلم ير عمر', 'وإلا سجنهم', 'Hz. Ömer, dönüp Müslümanlarla savaştıkları hâlde baştan öldürülmelerini uygun görmedi; tövbeye çağrılmalarını, olmazsa hapsedilmelerini uygun gördü.'],
  ['ifta-uygulama', 'darul-ifta-misir', '4435 no.lu yazı', 'https://www.dar-alifta.org/ar/articles/details/4435/x', 'ar', 'ومما سبق يتبين لنا', 'ضد حرية الفكر والعقيدة', 'Mürtedin öldürülmesi yaşanan uygulamada tatbik edilmemektedir; kaynaklardaki varlığı düşünce ve inanç özgürlüğüne karşı bir ceza değildi.'],
  ['karadavi-cumhur', 'karadavi-ridde', 'IslamOnline, 1160 no.lu yazı', 'https://fiqh.islamonline.net/1160', 'ar', 'أجمع فقهاء الإسلام', 'المذاهب الأربعة', 'Fakihler cezada birleşti; çoğunluğa göre öldürme.'],
  ['karadavi-ayrim', 'karadavi-ridde', 'IslamOnline, 1160 no.lu yazı', 'https://fiqh.islamonline.net/1160', 'ar', 'وكذلك يجب أن نفرق', 'وغير الداعية', 'Çağıran ile çağırmayan ayrılmalı.'],
  ['karadavi-alinabilir', 'karadavi-ridde', 'IslamOnline, 1160 no.lu yazı', 'https://fiqh.islamonline.net/1160', 'ar', 'وإلا فيمكن الأخذ', 'الفاروق عمر', 'Aksi hâlde Nehaî, Sevrî ve Hz. Ömer’den gelen görüş alınabilir.'],
  ['karadavi-ferd', 'karadavi-ridde', 'IslamOnline, 1160 no.lu yazı', 'https://fiqh.islamonline.net/1160', 'ar', 'إن إعطاء عامة الأفراد', 'وأعراضهم', 'Kişilere hüküm verme ve uygulama hakkı tanımak büyük tehlikedir.'],
  ['ince-peygamber', 'ince-irtidat-tubitak', 'TÜBİTAK Ansiklopedi “İrtidat” maddesi (Habertürk aktarımı)', 'https://www.haberturk.com/tubitak-ansiklopedi/irtidat-nedir', 'tr', 'sadece dinden döndüğü için', 'örnek bulunmamaktadır', ''],
  ['ince-bugun', 'ince-irtidat-tubitak', 'TÜBİTAK Ansiklopedi “İrtidat” maddesi (Habertürk aktarımı)', 'https://www.haberturk.com/tubitak-ansiklopedi/irtidat-nedir', 'tr', 'halen tartışılan', 'konudur', ''],
];
for (const [id, eser, yer, url, dil, bas, son, tr] of W) {
  try { kayitlar.push({ id, eser, cilt_sayfa: yer, url, dil, ozgun_metin: kes(duz(await indir(url)), bas, son), turkce_aktarim: tr, dogrulama: 'sayfadan-kopyalandi', notlar: '' }); } catch (h) { console.error('!!', id, h.message); }
}
const PDF = 'https://dergipark.org.tr/en/download/article-file/2515979';
const pdf = execFileSync('pdftotext', ['-enc', 'UTF-8', new URL('./indirilen/312da751.pdf', import.meta.url).pathname.replace(/^\/(\w:)/, '$1').replaceAll('%20', ' ').replaceAll('%C3%A2', 'â'), '-'], { encoding: 'utf8' });
for (const [id, bas, son] of [['irmakli-ayet', 'mürtedin cezası hususunda', 'dikkat çekmektedir'], ['irmakli-saf', 'sadece bir din değiştirme değil', 'durumu yaşanmaktadır'], ['irmakli-sonuc', 'ölüm cezasının inkârın yanında', 'söylemek mümkündür'], ['irmakli-ittifak', 'Müslümanlar aleyhine fiilen girişimde', 'ittifak edilmekle beraber']]) {
  try { kayitlar.push({ id, eser: 'irmakli-irtidat-2021', cilt_sayfa: 'sy. 1 (2021)', url: PDF, dil: 'tr', ozgun_metin: kes(pdf, bas, son), turkce_aktarim: '', dogrulama: 'pdf-metninden-kopyalandi', notlar: '' }); } catch (h) { console.error('!!', id, h.message); }
}
const bulunamayanlar = [
  { konu: 'TDV İslâm Ansiklopedisi “İrtidad / Ridde” maddeleri', neden: 'Site 403 döndürdü; açılamadı.' },
  { konu: 'Diyanet Din İşleri Yüksek Kurulu’nun mürtedin cezası hakkında resmî kararı', neden: 'Aramalarda kurula ait bir karar sayfası çıkmadı; yalnız bir kurul üyesinin kişisel makalesi bulundu.' },
  { konu: 'Şeltût’un kitabının kendisi', neden: 'Açılamadı; söz Mısır Dârü’l-İftâ yazısından aktarıldı.' },
  { konu: 'Abdürrezzâk 19895 (Hz. Ömer, Tüster rivayeti) için sıhhat hükmü', neden: 'Açılan sayfalarda bir âlimin hükmü görülmedi.' },
  { konu: 'Bugün hangi ülkelerin yasasında ceza bulunduğu (Pew)', neden: 'pewresearch.org 403 döndürdü; sayı sayfaya yazılmadı.' },
  { konu: 'sunnah.com', neden: '403 döndürdü; hadis metinleri shamela.ws’deki baskılardan alındı.' },
];
writeFileSync(new URL('./kaynaklar.json', import.meta.url), JSON.stringify({ kayitlar, bulunamayanlar }, null, 1));
console.log(kayitlar.length, 'kayıt;', S.length + W.length + 4, 'beklenen');
for (const k of kayitlar) console.log(k.id, '|', k.cilt_sayfa, '|', k.ozgun_metin.length, k.ozgun_metin.length > 500 ? '(UZUN)' : '');
