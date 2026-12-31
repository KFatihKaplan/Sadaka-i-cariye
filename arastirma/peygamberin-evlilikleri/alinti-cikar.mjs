// İndirilen sayfalardan alıntıları keser ve kaynaklar.json / hadisler.json yazar.
// "basla" ve "bit" yalnız ARAMA anahtarıdır (harekesiz); alıntının kendisi sayfadan birebir kesilir.
import { readFileSync, writeFileSync } from 'node:fs';
const D = new URL('./indirilen/', import.meta.url);
const HAREKE = /[\u064B-\u0652\u0670\u0640\u200f\u200e]/;
function kes(ham, basla, bit) {
  let s = '', m = [];
  for (let i = 0; i < ham.length; i++) {
    let c = ham[i];
    if (HAREKE.test(c)) continue;
    if (/\s/.test(c)) c = ' ';
    if (c === ' ' && s.endsWith(' ')) continue;
    if (/[أإآٱ]/.test(c)) c = 'ا';
    s += c; m.push(i);
  }
  const a = s.indexOf(basla); if (a < 0) throw new Error('başlangıç yok: ' + basla);
  const b = s.indexOf(bit, a); if (b < 0) throw new Error('bitiş yok: ' + bit);
  let son = m[b + bit.length - 1] + 1; while (HAREKE.test(ham[son] ?? '')) son++;
  return ham.slice(m[a], son).replace(/\s+/g, ' ').replace(/«[٠-٩]+»|\s?\[[٠-٩]+\]/g, '').trim();
}
const S = { 'ibn-hisam': 23833, 'ibn-sad': 9351, 'fethul-bari': 1673, 'ibn-kesir': 8473, kurtubi: 20855 };
const T = [
 ['hisam-dokuz','ibn-hisam',1380,'وكن تسعا','حيي بن اخطب'],
 ['hisam-onbir','ibn-hisam',1384,'اللاتي بنى بهن','لم يدخل بهما'],
 ['hisam-aise','ibn-hisam',1381,'عائشة بنت ابي بكر الصديق بمكة','بكرا غيرها'],
 ['hisam-mesakin','ibn-hisam',1384,'وكانت تسمى ام المساكين','ورقتها عليهم'],
 ['sad-hatice-yas','ibn-sad',3395,'تزوج رسول الله، صلى الله عليه وسلم، خديجة وهي','ابن خمس وعشرين سنة'],
 ['sad-hatice-28','ibn-sad',3395,'كانت خديجة يوم تزوجها','ثمان وعشرين سنة'],
 ['sad-hatice-vefat','ibn-sad',3595,'وتوفيت خديجة','بنت خمس وستين سنة'],
 ['sad-havle','ibn-sad',3435,'فقالت: يا رسول الله كاني اراك','وربة البيت'],
 ['sad-sevde','ibn-sad',3595,'فتزوج رسول الله بعدها سودة','رمضان سنة عشر من النبوة'],
 ['sad-aise','ibn-sad',3595,'ثم تزوج على اثرها عائشة','ثماني عشرة سنة'],
 ['sad-hafsa','ibn-sad',3595,'ثم تزوج حفصة','قبل احد بشهرين'],
 ['sad-hafsa-dogum','ibn-sad',3459,'ولدت حفصة وقريش','بخمس سنين'],
 ['sad-zeyneb-h','ibn-sad',3493,'وكان تزويجه اياها في شهر رمضان','ثمانية اشهر'],
 ['sad-zeyneb-h-yas','ibn-sad',3494,'كم كان سنها','او نحوها'],
 ['sad-ummu-seleme','ibn-sad',3465,'فاعتدت امي وحلت','في ليال بقين من شوال سنة اربع'],
 ['sad-ummu-seleme-soz','ibn-sad',3469,'اما قولك اني امراة مسنة','على الله وعلى رسوله'],
 ['sad-cuveyriye','ibn-sad',3595,'ثم تزوج جويرية','فاعتقها وتزوجها'],
 ['sad-cuveyriye-yas','ibn-sad',3498,'تزوجني رسول الله وانا بنت','عشرين سنة'],
 ['sad-zeyneb-c','ibn-sad',3492,'تزوج رسول الله، صلى الله عليه وسلم، زينب بنت جحش لهلال','خمس وثلاثين سنة'],
 ['sad-ummu-habibe','ibn-sad',3477,'وذلك سنة سبع','بضع وثلاثون سنة'],
 ['sad-ummu-habibe-koca','ibn-sad',3596,'ثم تزوج ام حبيبة','على النصرانية'],
 ['sad-safiyye','ibn-sad',3596,'ثم تزوج صفية','سنة سبع من الهجرة'],
 ['sad-safiyye-yas','ibn-sad',3507,'ما بلغت سبع عشرة سنة','عليه وسلم'],
 ['sad-safiyye-secim','ibn-sad',3501,'اختاري، فان اخترت','وان ارجع الى قومي'],
 ['sad-meymune','ibn-sad',3510,'وكانت اخر امراة','في عمرة القضية'],
 ['sad-meymune-koca','ibn-sad',3596,'ثم تزوج ميمونة','ولم تلد له شيئا'],
 ['sad-icma','ibn-sad',3598,'المجتمع عليه','لا اختلاف فيهن'],
 ['sad-onbes','ibn-sad',3597,'تزوج رسول الله، صلى الله عليه وسلم، خمس عشرة','خمس عشرة'],
 ['sad-reyhane','ibn-sad',3508,'كانت ريحانة مما افاء الله','وضرب عليها الحجاب'],
 ['fb-dokuz','fethul-bari',5202,'اي عند موته','قبله او لا'],
 ['fb-vakidi','fethul-bari',5202,'لكن في الاسانيد الثلاثة','وليس بحجة'],
 ['fb-ittifak','fethul-bari',5203,'وقد اتفق العلماء','انتهاء او لا'],
 ['fb-hikmet','fethul-bari',5204,'والذي تحصل من كلام','للزيادة في تالفهم لذلك'],
 ['fb-nakil','fethul-bari',5204,'سادسها','يختفي مثله'],
 ['fb-ahlak','fethul-bari',5204,'سابعها','جميع اهلهن'],
 ['ik-safii','ibn-kesir',991,'وقد دلت سنة رسول الله','اكثر من اربع نسوة'],
 ['ik-hasais','ibn-kesir',991,'وهذا عند العلماء من خصائص','على الحصر في اربع'],
 ['ik-3350','ibn-kesir',3350,'في اربع نسوة حرائر','وقد رخصنا لك في ذلك'],
 ['ik-mehir','ibn-kesir',3346,'وقد كان مهره','خمسمائة درهم'],
 ['ik-kasm','ibn-kesir',3351,'ثم مع هذا انت تقسم لهن','وعدلك فيهن'],
 ['ik-52','ibn-kesir',3352,'ان هذه الاية نزلت مجازاة','كما تقدم في الاية'],
 ['ik-52-yok','ibn-kesir',3352,'ثم انه تعالى رفع عنه','عليهن'],
 ['ik-52-sinif','ibn-kesir',3353,'بل معنى الاية','فلا يحل لك'],
 ['ik-zeyneb','ibn-kesir',3330,'عنها صفحا','فلا نوردها'],
 ['ik-zeyneb-ali','ibn-kesir',3330,'ولكن الله اعلم نبيه','وامسك عليك زوجك'],
 ['ik-cariye','ibn-kesir',3347,'وقد ملك صفية وجويرية','من السراري'],
 ['kt-icma','kurtubi',1687,'وهذا كله جهل','اكثر من اربع'],
 ['kt-hasais','kurtubi',5391,'واما ما احل له','اربع نسوة'],
 ['kt-yuk','kurtubi',5390,'خص الله تعالى رسوله','لم تحلل لهم'],
 ['kt-istemeyen','kurtubi',5391,'نكاح امراة تكره','صحبته'],
 ['kt-52','kurtubi',5398,'انها منسوخة بالسنة','حتى احل له النساء'],
 ['kt-52-nahhas','kurtubi',5398,'وهذا والله اعلم اولى','في النسخ'],
];
const kayitlar = T.map(([id, eser, n, a, b]) => {
  const ham = readFileSync(new URL(`s${S[eser]}-${n}.txt`, D), 'utf8');
  const [, c, s] = /\] (\d+)\/(\d+)/.exec(ham);
  return { id, eser, cilt_sayfa: `c. ${c}, s. ${s}`, url: `https://shamela.ws/book/${S[eser]}/${n}`, ozgun_metin: kes(ham.slice(ham.indexOf('\n') + 1), a, b), dogrulama: 'sayfadan-kopyalandi' };
});
const TR = [
 ['tdv-sevde','tdv-sevde.txt','“Sevde bint Zem‘a”, c. 36, s. 584-585','https://islamansiklopedisi.org.tr/sevde','Resûl-i Ekrem, Medine’ye hicret','tek eşi oldu'],
 ['tdv-sevde-yas','tdv-sevde.txt','“Sevde bint Zem‘a”, c. 36, s. 584-585','https://islamansiklopedisi.org.tr/sevde','kendisiyle evlendiğinde yaşı','korudu'],
 ['tdv-aise-yas','tdv-aise.txt','“Âişe”, c. 2, s. 201-205','https://islamansiklopedisi.org.tr/aise','Onun daha önce doğduğunu','sağlam değildir'],
 ['tdv-aise-dugun','tdv-aise.txt','“Âişe”, c. 2, s. 201-205','https://islamansiklopedisi.org.tr/aise','Hicretin 2. yılı Şevval','edenler de vardır'],
 ['tdv-aise-yasak','tdv-aise.txt','“Âişe”, c. 2, s. 201-205','https://islamansiklopedisi.org.tr/aise','Peygamber hanımlarının müminlerin','(bk. el-Ahzâb 33/6, 53)'],
 ['tdv-hatice-yas','tdv-hatice.txt','“Hatice”, c. 16, s. 465-466','https://islamansiklopedisi.org.tr/hatice','Bu evlilik sırasında Hatice','bağdaşmaktadır'],
 ['tdv-hafsa','tdv-hafsa.txt','“Hafsa”, c. 15, s. 119-120','https://islamansiklopedisi.org.tr/hafsa','3. yılın Şâban ayında','rivayetler de vardır'],
 ['tdv-zeyneb-h','tdv-zeyneb-bint-huzeyme.txt','“Zeyneb bint Huzeyme”, c. 44, s. 361','https://islamansiklopedisi.org.tr/zeyneb-bint-huzeyme','Zeyneb’in bu evlilikten önce','rivayetler vardır'],
 ['tdv-ummu-seleme','tdv-ummu-seleme.txt','“Ümmü Seleme”, c. 42, s. 328-330','https://islamansiklopedisi.org.tr/ummu-seleme','Kendisine önce Hz. Ebû Bekir','evlenme teklifi geldi'],
 ['tdv-ummu-habibe','tdv-ummu-habibe.txt','“Ümmü Habîbe”, c. 42, s. 318-319','https://islamansiklopedisi.org.tr/ummu-habibe','Köklü ve zengin bir aileye','yalnız kaldı'],
 ['tdv-ummu-habibe-yil','tdv-ummu-habibe.txt','“Ümmü Habîbe”, c. 42, s. 318-319','https://islamansiklopedisi.org.tr/ummu-habibe','6 veya 7 yılında (628-629)','Habeşistan’a gönderdi'],
 ['tdv-zeyneb-c-yil','tdv-zeyneb-bint-cahs.txt','“Zeyneb bint Cahş”, c. 44, s. 357-358','https://islamansiklopedisi.org.tr/zeyneb-bint-cahs','Katâde b. Diâme ile','ikinci rivayettir'],
 ['makale-sekiz','dp4213826.txt','İlahiyat 13 (2024), s. 155','https://dergipark.org.tr/tr/download/article-file/4213826','Nisâ Sûresi’nin hicretin 8.','kaydedilmektedir'],
 ['makale-hamidullah','dp4213826.txt','İlahiyat 13 (2024), s. 161','https://dergipark.org.tr/tr/download/article-file/4213826','Muhammed Hamidullah (1908-2002)','ileri sürmüştür'],
 ['makale-rezin','dp4213826.txt','İlahiyat 13 (2024), s. 166','https://dergipark.org.tr/tr/download/article-file/4213826','Bununla birlikte Ebu Rezîn','tespit edilmiştir'],
 ['makale-52','dp4213826.txt','İlahiyat 13 (2024), s. 162','https://dergipark.org.tr/tr/download/article-file/4213826','Hz. Peygamber’e yeni bir evliliği','kuşku yoktur'],
];
for (const [id, f, yer, url, a, b] of TR) {
  const t = readFileSync(new URL(f, D), 'utf8').replace(/\s+/g, ' ');
  const i = t.indexOf(a), j = t.indexOf(b, i); if (i < 0 || j < 0) throw new Error(id);
  kayitlar.push({ id, eser: f.startsWith('dp') ? 'toguslu-sabuncu-2024' : 'tdv-islam-ansiklopedisi', cilt_sayfa: yer, url, ozgun_metin: t.slice(i, j + b.length).replace(/(\p{L}|\))\d{2,3}(?=[ .])/gu, '$1'), dil: 'tr', dogrulama: 'sayfadan-kopyalandi' });
}
writeFileSync(new URL('./kaynaklar.json', import.meta.url), JSON.stringify({ konu: 'peygamberin-evlilikleri/kaynaklar', tarih: '2026-12-31', kayitlar, bulunamayanlar: [
 'Hz. Meymûne’nin evlilik yaşı: açılan İbn Sa‘d ve İbn Hişâm sayfalarında yok; TDV “Meymûne” maddesi robot doğrulaması istediği için açılamadı.',
 'Hz. Ümmü Seleme’nin rakamla yaşı: açılan sayfalarda yok; yalnız kendisinin “yaşlı bir kadınım” sözü var.',
 'TDV Safiyye, Cüveyriye, Meymûne, Mâriye, Muhammed, Ümmehâtü’l-mü’minîn maddeleri robot doğrulaması istedi; açılmadı.',
 'Nisâ 3’ün kesin iniş tarihi: klasik kaynaktan tarih bulunamadı; yalnız Toğuşlu-Sabuncu makalesindeki “8. yıl” kaydı var.',
] }, null, 1));
const H = JSON.parse(readFileSync(new URL('sunnah.json', D), 'utf8'));
const h = (id, k, ravi, ceviri, a, b) => {
  const v = H[k], [kitap, no] = k.split('-'); let ar = v.ar[0]; if (a) ar = kes(ar, a, b);
  return { id, numara: no, numaralandirma: 'sunnah.com ana numarası; ' + v.ref.replace(/.*In-book reference : Book (\d+), Hadith (\d+).*/, 'kitap içi: Kitap $1, Hadis $2'), bolum: `${v.bk} — ${v.ch}`, ravi, ozgun_metin: ar.replace(/[\u200f\u200e]/g, '').replace(/\s+([.،])/g, '$1').trim(), site_derecesi: v.gr, url: `https://sunnah.com/${kitap}:${no}`, turkce_aktarim: ceviri, dogrulama: 'sayfadan-kopyalandi' };
};
const hadisler = [
 h('hatice-tek-es-muslim-2436','muslim-2436','Hz. Âişe','Hz. Âişe dedi ki: Peygamber (s.a.v.), Hatice ölünceye kadar onun üzerine başka bir kadınla evlenmedi.'),
 h('hatice-anilmasi-buhari-3818','bukhari-3818','Hz. Âişe','Hz. Âişe dedi ki: Peygamber’in (s.a.v.) hanımlarından hiçbirini Hatice kadar kıskanmadım; üstelik onu görmemiştim. Ama Peygamber ondan çok söz ederdi. Bazen bir koyun keser, parçalara ayırır, sonra Hatice’nin arkadaşlarına gönderirdi. Bazen ona, “Sanki dünyada Hatice’den başka kadın yok!” derdim. O da, “O şöyleydi, böyleydi; çocuklarım da ondan oldu” derdi.'),
 h('dokuz-es-buhari-5068','bukhari-5068','Enes b. Mâlik','Enes’ten (r.a.) rivayete göre Peygamber (s.a.v.) bir gecede hanımlarını dolaşırdı; o sırada dokuz hanımı vardı.','حدثنا مسدد','وله تسع نسوة'),
 h('nisa-3-yetim-kizlar-buhari-4574','bukhari-4574','Hz. Âişe (Urve b. Zübeyr aracılığıyla)','Urve, Nisâ 3’ü Hz. Âişe’ye sordu. O şöyle dedi: Ey kız kardeşimin oğlu! Bu, velisinin himayesinde olup malına ortak olan yetim kızdır. Velisi onun malını ve güzelliğini beğenir, onunla evlenmek ister; ama başkasının vereceği mehri ona vermez, mehrinde adil davranmaz. İşte onlara, hakkını gözetip benzerlerine verilen mehrin en yükseğini vermedikçe bu kızlarla evlenmeleri yasaklandı ve onların dışında kendilerine uygun kadınlarla evlenmeleri söylendi.','حدثنا عبد العزيز','من النساء سواهن'),
 h('sekiz-es-dordunu-sec-ebu-davud-2241','abudawud-2241','Hâris b. Kays (doğrusu Kays b. Hâris denmiştir)','Dedi ki: Sekiz hanımım varken Müslüman oldum. Bunu Peygamber’e (s.a.v.) söyledim. Peygamber (s.a.v.), “Onlardan dördünü seç” buyurdu.','حدثنا مسدد','اختر منهن اربعا'),
 h('tahyir-buhari-4785','bukhari-4785','Hz. Âişe','Hz. Âişe anlattı: Allah, hanımlarını seçimlerinde serbest bırakmasını emredince Resûlullah (s.a.v.) önce bana geldi: “Sana bir şey söyleyeceğim; anne babana danışmadan acele karar vermen gerekmez” dedi. Anne babamın ondan ayrılmamı istemeyeceklerini biliyordu. Sonra “Ey Peygamber! Hanımlarına söyle…” diye başlayan iki ayeti sonuna kadar okudu. Ona, “Bunun nesini anne babama danışayım? Ben Allah’ı, Resûlünü ve ahiret yurdunu istiyorum” dedim.'),
 h('kiskanclik-ahzab-51-buhari-4788','bukhari-4788','Hz. Âişe','Hz. Âişe dedi ki: Kendilerini Resûlullah’a (s.a.v.) adayan kadınları kıskanır, “Bir kadın kendini adar mı hiç?” derdim. Allah, Ahzâb 51’i indirince, “Görüyorum ki Rabbin senin arzunu hemen yerine getiriyor” dedim.'),
 h('kadinlar-helal-kilindi-tirmizi-3216','tirmidhi-3216','Hz. Âişe','Hz. Âişe dedi ki: Resûlullah (s.a.v.) vefat etmeden önce kadınlarla evlenmesi ona helal kılındı.'),
 h('aise-yas-buhari-5134','bukhari-5134','Hz. Âişe','Hz. Âişe’den rivayete göre Peygamber (s.a.v.) onunla altı yaşındayken nikâhlandı, dokuz yaşındayken evlilik hayatına başladı. Râvi Hişâm, “Bana onun yanında dokuz yıl kaldığı haber verildi” dedi.'),
 h('hafsa-teklif-buhari-5122','bukhari-5122','Abdullah b. Ömer','Abdullah b. Ömer anlattı: Hafsa, Medine’de vefat eden kocası Huneys b. Huzâfe’den dul kalınca Ömer onu Osman’a teklif etti; Osman birkaç gün düşünüp “Şimdilik evlenmemeyi uygun gördüm” dedi. Ömer sonra Ebû Bekir’e teklif etti; o sustu. Ömer buna Osman’ınkinden daha çok gücendi. Birkaç gece sonra Resûlullah (s.a.v.) Hafsa’yı istedi ve Ömer onu nikâhladı. Ebû Bekir, Ömer’e şöyle dedi: “Sana cevap vermememin tek sebebi, Resûlullah’ın ondan söz ettiğini bilmemdi; onun sırrını açmak istemedim. O vazgeçseydi ben kabul ederdim.”'),
 h('ummu-seleme-muslim-918','muslim-918a','Hz. Ümmü Seleme','Ümmü Seleme dedi ki: Ebû Seleme ölünce, “Müslümanlar içinde Ebû Seleme’den daha hayırlı kim olabilir? Resûlullah’a (s.a.v.) hicret eden ilk aile onunkiydi” dedim. Sonra (öğretilen) duayı okudum; Allah bana onun yerine Resûlullah’ı verdi. Resûlullah beni istemek için Hâtıb b. Ebû Beltea’yı gönderdi. “Benim bir kızım var, üstelik kıskancım” dedim. O da, “Kızı için Allah’a dua ederiz, onu annesine muhtaç etmesin; kıskançlığını gidermesi için de dua ederim” dedi.','قالت فلما مات ابو سلمة','ان يذهب بالغيرة'),
 h('cuveyriye-ebu-davud-3931','abudawud-3931','Hz. Âişe','Hz. Âişe anlattı: Mustalikoğulları’ndan Hâris’in kızı Cüveyriye, Sâbit b. Kays’ın veya onun amcaoğlunun payına düştü ve bedelini ödeyip özgür kalmak üzere sözleşme yaptı. Göz alan, alımlı bir kadındı. Resûlullah’tan (s.a.v.) bu bedel için yardım istemeye geldi. Onu kapıda görünce gelişinden hoşlanmadım; benim onda gördüğümü Resûlullah’ın da göreceğini anladım. Resûlullah ona, “Senin için daha hayırlısı olsa? Bedelini ben öderim ve seninle evlenirim” dedi. “Kabul ettim” dedi. İnsanlar bunu duyunca, “Onlar artık Resûlullah’ın hısımları” diyerek ellerindeki esirleri serbest bıraktı. Kavmine ondan daha bereketli gelen bir kadın görmedik; onun sebebiyle Mustalikoğulları’ndan yüz aile özgür kaldı.'),
 h('zeyneb-saklasaydi-buhari-7420','bukhari-7420','Enes b. Mâlik','Enes dedi ki: Zeyd b. Hârise (eşinden) şikâyetle geldi. Peygamber (s.a.v.) ona, “Allah’tan kork, eşini yanında tut” diyordu. Hz. Âişe dedi ki: Resûlullah bir şey gizleyecek olsaydı bu ayeti gizlerdi. Zeyneb, Peygamber’in öteki hanımlarına karşı, “Sizi aileleriniz evlendirdi; beni ise yedi göğün üstünden Allah evlendirdi” diye övünürdü. (Sâbit’ten: Ahzâb 37’deki söz, Zeyneb ile Zeyd hakkında indi.)'),
 h('ummu-habibe-ebu-davud-2107','abudawud-2107','Hz. Ümmü Habîbe','Ümmü Habîbe, Ubeydullah b. Cahş ile evliydi; kocası Habeşistan’da öldü. Necâşî onu Peygamber’le (s.a.v.) evlendirdi, mehrini onun adına dört bin olarak verdi ve onu Şürahbîl b. Hasene ile Resûlullah’a gönderdi.'),
 h('safiyye-buhari-371','bukhari-371','Enes b. Mâlik','(Hayber alınınca) esirler toplandı. Dihye gelip bir esir istedi; Peygamber (s.a.v.) “Git, birini al” dedi. O da Huyey’in kızı Safiyye’yi aldı. Bir adam gelip, “Kurayza ve Nadîr’in hanımefendisi Safiyye’yi Dihye’ye verdin; o ancak sana uygundur” dedi. Peygamber, “Onu çağırın, onunla gelsin” dedi. Onu görünce Dihye’ye, “Esirlerden başka birini al” dedi. Peygamber onu azat etti ve onunla evlendi.','فجاء دحية','فاعتقها النبي صلى الله عليه وسلم وتزوجها'),
 h('ay-boyu-ates-yanmazdi-buhari-6458','bukhari-6458','Hz. Âişe','Hz. Âişe dedi ki: Bazen bir ay geçerdi, evimizde ateş yakmazdık; yiyeceğimiz yalnız hurma ve suydu. Bize gönderilen azıcık et bunun dışındaydı.'),
];
writeFileSync(new URL('./hadisler.json', import.meta.url), JSON.stringify({ konu: 'peygamberin-evlilikleri/hadisler', tarih: '2026-12-31', kayitlar: hadisler }, null, 1));
for (const k of kayitlar) console.log(k.id, '|', k.cilt_sayfa, '|', k.ozgun_metin, '\n');
console.log(hadisler.map((x) => x.id + ' ' + x.numaralandirma + ' ' + x.ozgun_metin.length).join('\n'));
