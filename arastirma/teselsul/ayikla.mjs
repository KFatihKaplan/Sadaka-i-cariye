// İndirilen sayfalardan alıntıları kopyalayıp alintilar.json ve hadisler.json üretir: node arastirma/teselsul/ayikla.mjs
// "bas" ve "son" ifadeleri yalnız YER BULMAK içindir (harekesiz aranır); kaydedilen metin sayfadan aynen gelir.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { shamela } from './al.mjs';
const B = dirname(fileURLToPath(import.meta.url));
const HAREKE = /[\u064B-\u0652\u0670]/;
const cip = (m) => m.replace(/[أإآٱ]/g, "ا");
function kes(ham, bas, son, ad) {
  const s = ham.replace(/&mdash;/g, '—').replace(/&hellip;/g, '…').replace(/&[lr]squo;/g, "'").replace(/\s+/g, ' ');
  let duz = ''; const harita = [];
  for (let i = 0; i < s.length; i++) if (!HAREKE.test(s[i])) { duz += cip(s[i]); harita.push(i); }
  const i = duz.indexOf(cip(bas)), j = i < 0 ? -1 : duz.indexOf(cip(son), i);
  if (j < 0) throw new Error(`${ad}: "${i < 0 ? bas : son}" bulunamadı`);
  return s.slice(harita[i], harita[j + son.length] ?? s.length).trim();
}
const dosya = (d) => readFileSync(join(B, 'indirilen', d), 'utf8');
// OpenITI işaretleri (satır, sayfa ve elyazması numaraları) çıkarılır; söz değişmez.
const maqasid = dosya('maqasid.txt').replace(/\n~~/g, ' ').replace(/\s*PageV\d+P\d+/g, '').replace(/\s+ms\d+/g, '').replace(/#/g, '');
const MURL = 'https://raw.githubusercontent.com/OpenITI/0800AH/master/data/0792IbnCumarTaftazani/0792IbnCumarTaftazani.SharhMaqasid/0792IbnCumarTaftazani.SharhMaqasid.ShamAY0033884-ara1';
const KOZ = 'https://plato.stanford.edu/entries/cosmological-argument/', GER = 'https://plato.stanford.edu/entries/infinite-regress/', HUME = 'https://www.gutenberg.org/ebooks/4583';
// [id, eser, yer, kaynak, bas, son, türkçe aktarım]; kaynak: "kitap/sayfa" (shamela) ya da özel ad
const T = [
  ['tanim', 'dusturul-ulema', 'c. 1, s. 198', '7038/192', 'وفي الاصطلاح ترتب', 'مجتمعة في الوجود', 'Terim olarak: birlikte var olan sonsuz şeylerin bir sıra içinde dizilmesi.'],
  ['tatbik-elestiri-dustur', 'dusturul-ulema', 'c. 1, s. 198', '7038/192', 'وفيه أن التضعيف', 'تناهي غير المتناهي', 'Katlama sonlu sayılara özgüdür; sonsuza uygulamak imkânsız bir varsayımdır.'],
  ['iktisad-kiyas', 'el-iktisad', 's. 24', '9217/16', 'كل حادث فلحدوثه سبب', 'أن له سببا', 'Her hâdisin bir sebebi vardır; âlem hâdistir; öyleyse bir sebebi vardır.'],
  ['iktisad-hadis', 'el-iktisad', 's. 25', '9217/17', 'فانا نعني بالحادث', 'ثم صار موجودا', 'Hâdis: yokken sonra var olan.'],
  ['iktisad-muraccih', 'el-iktisad', 's. 25', '9217/17', 'والحاصل أن المعدوم', 'استمرار العدم', 'Yok olan şey, varlığını yokluğuna tercih ettiren bir şey olmadıkça var olmaz.'],
  ['iktisad-teselsul', 'el-iktisad', 's. 30', '9217/22', 'ندعي أن السبب الذي', 'صانع العالم', 'Âlemin sebebi hâdis olsaydı başka sebebe muhtaç olurdu; zincir ya sonsuza gider (muhal) ya da kadîm bir varlıkta durur.'],
  ['iktisad-kadim', 'el-iktisad', 's. 30', '9217/22', 'ولا نعني بقولنا قديم', 'غير مسبوق بعدم', 'Kadîm derken yalnız, varlığından önce yokluk bulunmamasını kastederiz.'],
  ['iktisad-gecmis', 'el-iktisad', 's. 28', '9217/20', 'أن ذلك لو ثبت لكان', 'ما لا يتناهى وأن ينتهي وينقضي ما لا يتناهى', 'Başlangıçsız olaylar varsa sonsuz olan bitmiş olur; bitmeyenin bitmesi açık bir imkânsızlıktır.'],
  ['tehafut-ilk', 'tehafutul-felasife', 's. 155 (4. mesele)', '11055/65', 'وإن كان العالم موجودا بنفسه', 'وهو ثابت بالضرورة', '(Filozofların sözü) Âlem kendi başına, sebepsiz varsa ilk ilke yine ortaya çıkmış olur; sebebi olmayan bir varlık zorunlu olarak sabittir.'],
  ['tehafut-sifat', 'tehafutul-felasife', 's. 156 (4. mesele)', '11055/66', 'والمقصود أن موجودا', 'وهو الذي نعنيه بالمبدأ الأول', '(Filozofların sözü) Sebebi olmayan bir varlık zorunlu olarak ve ittifakla sabittir; ihtilaf yalnız sıfatlardadır.'],
  ['tehafut-itiraz', 'tehafutul-felasife', 's. 156 (4. mesele)', '11055/66', 'وإذا جاز أن يدخل', 'إلى علة لا علة لها', 'Sonsuz olan varlığa girebiliyorsa bir kısmının ötekine sebep olması da uzak görülmez.'],
  ['tehafut-toplam', 'tehafutul-felasife', 's. 158 (4. mesele)', '11055/68', 'وليس كل ما صدق', 'ولا يصدق على المجموع', 'Tek tek parçalar için doğru olan, toplam için doğru olmak zorunda değildir.'],
  ['tehafut-sonuc', 'tehafutul-felasife', 's. 158 (4. mesele)', '11055/68', 'فتبين أن من يجوز حوادث', 'علل لا نهاية لها', 'Başlangıçsız olayları mümkün gören, sonsuz sebepleri inkâr edemez.'],
  ['razi-toplam', 'mealimu-usulid-din', 's. 44', '6372/22', 'والتسلسل إلى غير النهاية باطل', 'وله مؤثر', 'Sonsuz zincir bâtıldır; çünkü toplam, her biri mümkün olan parçalara muhtaçtır; öyleyse toplam da mümkündür ve bir etkileyeni vardır.'],
  ['razi-harici', 'mealimu-usulid-din', 's. 44', '6372/22', 'وإما أن يكون المؤثر في ذلك المجموع أمرا', 'وهو المطلوب', 'Etkileyen, toplamın dışında olmalıdır; bütün mümkünlerin dışında olan ise mümkün değil, zorunludur.'],
  ['kurtubi-tur', 'kurtubi', 'c. 17, s. 74', '20855/6341', 'قال ابن عباس', 'خلقهم وقدرهم', 'İbn Abbas: Onları yaratan ve ölçüp biçen bir Rab olmadan mı?'],
  ['kurtubi-tur2', 'kurtubi', 'c. 17, s. 74', '20855/6341', 'وقيل: من غير أم', 'كالجماد لا يعقلون', 'Bir görüş: ana babasız, cansız varlıklar gibi mi yaratıldılar?'],
  ['kurtubi-tur3', 'kurtubi', 'c. 17, s. 74', '20855/6341', 'وقال ابن كيسان', 'بمعنى اللام', 'İbn Keysân: Boşuna mı yaratıldılar, bir amaç olmadan mı?'],
  ['ibnkesir-tur', 'ibn-kesir', 'c. 7, s. 437', null, 'أوجدوا من غير موجد', 'شيئا مذكورا', 'Var eden olmadan mı var oldular, yoksa kendilerini mi var ettiler? Ne o ne bu; onları Allah yarattı.'],
  ['ibnkesir-cubeyr', 'ibn-kesir', 'c. 7, s. 437', null, 'وجبير بن مطعم كان', 'بعد ذلك', 'Cübeyr o sırada müşrikti; bu ayeti işitmesi, sonradan İslam\'a girmesini sağlayan şeylerdendi.'],
  ['razi-tur', 'razi', 'c. 28, s. 216', '23635/5296', 'ما المراد من قوله تعالى: من غير شيء', 'من غير أب وأم', 'Yaratıcısız, boşuna, ana babasız: “min gayri şey\'” için aktarılan anlamlar.'],
  ['kurtubi-evvel', 'kurtubi', 'c. 17, s. 236', '20855/6503', 'اختلف في معاني هذه', 'فليس قبلك شي', 'Bu isimlerin anlamında ihtilaf edildi; Resûlullah bunu açıkladı: Sen ilksin, senden önce hiçbir şey yoktur.'],
  ['teymiyye-iki', 'der-u-tearuz', 'c. 1, s. 321 (Reşâd Sâlim neşri)', '21506/320', 'ولفظ التسلسل يراد به', 'يحيلون ذلك', 'Teselsül ya faillerde olur (imkânsızlığında ittifak vardır) ya da eserlerde, yani art arda gelen olaylarda olur (iki meşhur görüş vardır).'],
  ['teymiyye-hadis', 'der-u-tearuz', 'c. 1, s. 363 (Reşâd Sâlim neşri)', '21506/362', 'ولفظ التسلسل يراد به', 'آمنت بالله ورسله', 'Hadiste Allah\'a sığınılması ve durulması istenen, faillerdeki bu teselsüldür.'],
  ['mazeri', 'serhu-sahihi-muslim', 'c. 2, s. 155', '1711/399', 'أن الخواطر على قسمين', 'في إبطالها', 'Vesvese iki türlüdür: Kökü olmayan, yüz çevirerek savılır; bir şüpheden doğup yerleşen ise ancak delil ve düşünmeyle giderilir.'],
  ['ibnhacer-tevhid', 'fethul-bari', 'c. 13, s. 410', '1673/7841', 'وهي أصرح في الرد', 'لا العكس', 'Bu lafız, başlangıçsız olaylar bulunduğunu söyleyenlere karşı daha açıktır; bu, İbn Teymiyye\'ye nispet edilen yadırganmış meselelerdendir. O, öteki lafzı tercih eder; oysa iki rivayeti uzlaştırmak, ötekini buna göre anlamayı gerektirir.'],
  ['ibnhacer-hudus', 'fethul-bari', 'c. 13, s. 410', '1673/7841', 'واستدل به على أن العالم حادث', 'أن لم يكن موجودا', 'Hadis âlemin sonradan var olduğuna delil getirilmiştir; “başka hiçbir şey yoktu” sözü bunda açıktır.'],
  ['taftazani-tanim', 'serhul-makasid', 'c. 1, s. 164', 'M', 'وهي أن يتراقى عروض', 'وإلا فهو التسلسل', 'Sebep zincirinin, sebebi olmayan bir sebepte bitmeden sürmesi: sonluysa devir, değilse teselsül.'],
  ['taftazani-toplam', 'serhul-makasid', 'c. 1, s. 165', 'M', 'الأول أنه لو تسلسلت', 'لواحد منها', 'Birinci delil: Zincir bitmezse elimizde, her biri ötekinin eseri olan mümkünlerin toplamı olur.'],
  ['taftazani-on', 'serhul-makasid', 'c. 1, s. 167', 'M', 'لانم افتقار الجملة المفروضة', 'لا يفتقر إلى غير علل الآحاد', 'Toplamın, tek tek parçaların sebepleri dışında bir sebebe muhtaç olduğunu kabul etmeyiz; on adamın toplamı da böyledir.'],
  ['taftazani-tatbik', 'serhul-makasid', 'c. 1, s. 167-168', 'M', 'ويسمى برهان التطبيق', 'فيلزم تناهيها', 'Burhân-ı tatbîk: Zincir ile bir eksiği eşleştirilir; ya parça bütüne eşit olur ya da zincir sonludur.'],
  ['taftazani-sonsuz', 'serhul-makasid', 'c. 1, s. 168', 'M', 'وحاصل الاعتراض أنا', 'فقد يكون لعدم التناهي', 'İtiraz: Birebir eşleşme eşitlikten olabileceği gibi sonsuzluktan da olabilir.'],
  ['taftazani-hak', 'serhul-makasid', 'c. 1, s. 169', 'M', 'والحق أن تحصيل', 'فضلا عما عداها', 'Doğrusu, eşleştirme dışarıda değil akıldadır; akla bu yeterliyse delil sayılara da uygulanır, yetmiyorsa sıralı varlıklarda bile tamamlanmaz.'],
  ['hume-yirmi', 'hume-diyaloglar', 'IX. bölüm', 'H', 'Did I show you the particular causes', 'cause of the parts.', 'Yirmi parçacığın her birinin sebebini gösterdiysem bir de yirmisinin birden sebebini sormak makul olmaz.', 'en'],
  ['hume-evren', 'hume-diyaloglar', 'IX. bölüm', 'H', 'why may not the material universe', 'explication of necessity?', 'Zorunlu varlık neden maddi evrenin kendisi olmasın?', 'en'],
  ['hume-ezeli', 'hume-diyaloglar', 'IX. bölüm', 'H', 'How can any thing, that exists from eternity', 'beginning of existence?', 'Ezelden beri var olanın nasıl sebebi olabilir?', 'en'],
  ['sep-russell', 'sep-kozmolojik', '§5.2', 'K', 'Bertrand Russell denies that', 'it just is.', 'Russell, evrenin açıklamaya ihtiyacı olmadığını söyler: Evren vardır, o kadar.', 'en'],
  ['sep-terkip', 'sep-kozmolojik', '§5.2', 'K', 'Sometimes the totality has the same quality', 'built of bricks', 'Bazen bütün, parçaların doğası gereği onlarla aynı özelliği taşır: tuğladan duvar tuğladır.', 'en'],
  ['sep-rowe', 'sep-kozmolojik', '§5.3 (Rowe\'dan)', 'K', 'For it is one thing for there', 'dependent beings at all.', 'Her bağımlı varlığın açıklanması başka, bağımlı varlıkların neden bulunduğunun açıklanması başkadır.', 'en'],
  ['sep-oberle', 'sep-kozmolojik', '§5.3', 'K', 'if each of the contingent facts', 'contingent facts is explained.', 'Oberle: Her biri ötekiyle açıklanıyorsa, sonsuza dek de gitse, hepsi açıklanmış olur.', 'en'],
  ['sep-kaba-olgu', 'sep-kozmolojik', '§5.1', 'K', 'is the brute fact of the universe', 'such as God?', 'Evrenin “öylece var olması”, zorunlu bir varlığın öylece var olmasından daha mı kabul edilemez?', 'en'],
  ['sep-cantor', 'sep-kozmolojik', '§8.2', 'K', 'They see the fact that an infinite set', 'not an absurdity.', 'Matematikçiler, sonsuz kümenin kendi parçasıyla eşleşmesini saçmalık değil sonsuzluğun tanımlayıcı özelliği sayar.', 'en'],
  ['sep-gecmis', 'sep-kozmolojik', '§8.3 (Morriston\'dan)', 'K', "Why couldn't there have been an infinite series", 'no first year?', 'İlk yılı olmayan sonsuz bir yıllar dizisi neden olamasın?', 'en'],
  ['sep-kuantum', 'sep-kozmolojik', '§8.1', 'K', 'quantum events are not completely devoid', 'causal conditions.', 'Craig: Kuantum olayları da sebep niteliğindeki şartlardan tümüyle yoksun değildir.', 'en'],
  ['sep-kuantum-itiraz', 'sep-kozmolojik', '§8.1', 'K', 'On the quantum level, the connection', 'loosened.', 'Kuantum düzeyinde sebep-sonuç bağı kopmasa bile bir ölçüde gevşer.', 'en'],
  ['sep-hangi-tanri', 'sep-kozmolojik', '§10', 'K', 'even if the cosmological argument is sound', 'properties it might have.', 'Delil sağlam olsa bile, vardığı varlığın dinin anlattığı Tanrı olup olmadığını göstermek ayrı ve zor bir iştir.', 'en'],
  ['sep-tartismali', 'sep-kozmolojik', '§10', 'K', 'it is clear that every thesis', 'seriously contested.', 'Lehte ve aleyhte her tez ciddi biçimde tartışmalıdır.', 'en'],
  ['sep-kelam', 'sep-kozmolojik', '§1', 'K', 'Islamic philosophy enriches the tradition', 'types of arguments.', 'İslam felsefesi bu geleneği zenginleştirdi ve iki tür delil geliştirdi.', 'en'],
  ['ger-borc', 'sep-sonsuz-gerileme', '§2', 'G', 'But if the chain never ends, Anne', 'to pass it on.', 'Zincir hiç bitmezse Anne\'in elinde kimseden gelmemiş görünen bir şeker torbası kalır.', 'en'],
  ['ger-bliss', 'sep-sonsuz-gerileme', '§2', 'G', 'If all we want is an account of why each', 'it is vicious.', 'Tek tek şeylerin neden var olduğunu soruyorsak sonsuz zincir zararsızdır; neden bir şeylerin var olduğunu soruyorsak kusurludur.', 'en'],
];
const ozel = { M: [maqasid, MURL], H: [dosya('hume.txt'), HUME], K: [dosya('sep-cosmo.txt'), KOZ], G: [dosya('sep-regress.txt'), GER] };
const kayitlar = [];
for (const [id, eser, yer, k0, bas, son, turkce_aktarim, dil = 'ar'] of T) {
  let k = k0;
  if (!k) { // İbn Kesîr: sayfa numarası indirilen dosyalardan bulunur
    k = '8473/3935';
  }
  const [ham, url] = ozel[k] ?? [(await shamela(...k.split('/'))).metin, `https://shamela.ws/book/${k}`];
  let yerSon = yer;
  if (!ozel[k]) { const b = (await shamela(...k.split('/'))).baslik; const s = /ص(\d+)/.exec(b)?.[1]; if (s && !yer.includes(`s. ${s}`)) throw new Error(`${id}: sayfa ${s} ≠ ${yer}`); }
  kayitlar.push({ id, eser, yer: yerSon, url, dil, ozgun_metin: kes(ham, bas, son, id), turkce_aktarim, dogrulama: 'indirilen sayfadan betikle kopyalandı', notlar: eser === 'serhul-makasid' ? 'Metin OpenITI dijital nüshasından; basılı kitapla karşılaştırılmadı.' : '' });
}
const H = [
  ['rabbini-kim-yaratti-buhari-3276', '1681/5126', 'يأتي الشيطان أحدكم', 'ولينته'],
  ['tur-suresi-cubeyr-buhari-4854', '1681/7181', 'سمعت النبي', 'أن يطير'],
  ['allah-vardi-buhari-3191', '1681/5034', 'كان الله ولم يكن', 'السماوات والأرض'],
];
const hadisler = [];
for (const [id, k, bas, son] of H) hadisler.push({ id, url: `https://shamela.ws/book/${k}`, bolum: /السلطانية - (.*?) - المكتبة/.exec((await shamela(...k.split('/'))).baslik)?.[1], ozgun_metin: kes((await shamela(...k.split('/'))).metin, bas, son, id) });
writeFileSync(join(B, 'hadisler.json'), JSON.stringify({ kayitlar: hadisler }, null, 2));
const bulunamayanlar = [
  { ne: 'TDV İslâm Ansiklopedisi teselsül, devir, burhân-ı tatbîk, imkân, hudûs, isbât-ı vâcib maddeleri', neden: 'Site otomatik isteği engelledi (Cloudflare); içeriği görülmediği için kullanılmadı.' },
  { ne: 'sunnah.com hadis sayfaları', neden: 'Tarayıcı doğrulaması istedi; metin Shamela Sultâniyye nüshasından alındı.' },
  { ne: 'Cürcânî, et-Ta‘rîfât (kendi sayfası)', neden: 'Shamela sayfası bulunamadı; tanım Destûru\'l-ulemâ\'dan verildi.' },
  { ne: 'Russell-Copleston tartışmasının özgün metni', neden: 'Telifli; Stanford Felsefe Ansiklopedisi üzerinden özetlendi.' },
];
writeFileSync(join(B, 'alintilar.json'), JSON.stringify({ kayitlar, bulunamayanlar }, null, 2));
for (const k of [...kayitlar, ...hadisler]) console.log(`${k.id} [${k.ozgun_metin.length}] ${k.ozgun_metin}`);
