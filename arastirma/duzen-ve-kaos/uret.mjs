// DÜZEN VE KAOS KONUSUNU ÜRETEN BETİK
// Türkçe metinler burada yazılıdır; alıntı, yer ve adresler alintilar.json'dan (ayikla.mjs),
// tablo sayıları benzetim.mjs'ten gelir. DİKKAT: konu dosyasının ÜZERİNE YAZAR.
// Çalıştırmak için: node arastirma/duzen-ve-kaos/uret.mjs --yaz
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { dosyalariYaz, temizle, yamlYaz as yaz } from '../../scripts/lib/icerik-yaz.mjs';
import { uzaklik } from './benzetim.mjs';

const BURASI = dirname(fileURLToPath(import.meta.url));
const KOK = join(BURASI, '..', '..');
const { kayitlar } = JSON.parse(readFileSync(join(BURASI, 'alintilar.json'), 'utf8'));
// Alıntılardaki dizgi artıkları (LaTeX işaretleri, dipnot numaraları) çıkarılır; söz değişmez.
const sade = (m) => temizle(m).replace(/\s*«[١-٩]+»/g, '').replace(/\$/g, '').replace(/\\simeq/g, '≈').replace(/\\sim\s*/g, '~').replace(/\\pm/g, '±').replace(/_\{\\rm (\w+)\}/g, ' ($1)').replace('studies 2 ,', 'studies,');
const a = (...idler) => idler.map((id) => {
  const k = kayitlar.find((x) => x.id === id);
  if (!k) throw new Error(`Alıntı yok: ${id}`);
  return { kaynak: k.eser, yer: k.yer, url: k.url, alinti: sade(k.ozgun_metin), ...(k.dil === 'en' ? { alintiDili: 'en' } : {}) };
});

const kaynaklar = {
  'el-iktisad': { yazar: 'Gazzâlî', vefat: 'h. 505', eser: "el-İktisâd fi'l-i'tikâd", baski: "haş. Abdullah Muhammed el-Halîlî, Dârü'l-Kütübi'l-İlmiyye, Beyrut, 1. baskı, 1424/2004", url: 'https://shamela.ws/book/9217', tur: 'kelam' },
  'tehafutul-felasife': { yazar: 'Gazzâlî', vefat: 'h. 505', eser: "Tehâfütü'l-felâsife", baski: "thk. Süleyman Dünyâ, Dârü'l-Maârif, Kahire, 6. baskı", url: 'https://shamela.ws/book/11055', tur: 'kelam' },
  'tehafutut-tehafut': { yazar: 'İbn Rüşd', vefat: 'h. 595', eser: "Tehâfütü't-Tehâfüt", baski: "nşr. Maurice Bouyges, Imprimerie Catholique, Beyrut, 1930 (dijital metin: DARE / OpenITI)", url: 'https://github.com/OpenITI/0600AH/tree/master/data/0595IbnRushdHafid/0595IbnRushdHafid.TahafudTahafud', tur: 'kelam' },
  'der-u-tearuz': { yazar: 'İbn Teymiyye', vefat: 'h. 728', eser: "Der'u teâruzi'l-akl ve'n-nakl", baski: 'Arapça Vikikaynak metni (esas aldığı baskı belirtilmemiş)', url: 'https://ar.wikisource.org/wiki/%D8%AF%D8%B1%D8%A1_%D8%AA%D8%B9%D8%A7%D8%B1%D8%B6_%D8%A7%D9%84%D8%B9%D9%82%D9%84_%D9%88%D8%A7%D9%84%D9%86%D9%82%D9%84', tur: 'kelam' },
  'bishop-chaos': { yazar: 'Robert Bishop', eser: 'Chaos', baski: 'Stanford Encyclopedia of Philosophy', url: 'https://plato.stanford.edu/entries/chaos/', tur: 'bilim', dil: 'en' },
  'shinbrot-1992': { yazar: 'Troy Shinbrot, Celso Grebogi, Jack Wisdom, James A. Yorke', eser: 'Chaos in a double pendulum', baski: 'American Journal of Physics 60/6, 1992', url: 'https://doi.org/10.1119/1.16860', tur: 'bilim', dil: 'en' },
  'laskar-2013': { yazar: 'Jacques Laskar', eser: 'Is the Solar System Stable?', baski: 'Progress in Mathematical Physics 66, 2013', url: 'https://arxiv.org/abs/1209.5996', tur: 'bilim', dil: 'en' },
  'laskar-gastineau-2009': { yazar: 'Jacques Laskar, Mickaël Gastineau', eser: 'Existence of collisional trajectories of Mercury, Mars and Venus with the Earth', baski: 'Nature 459, 2009', url: 'https://doi.org/10.1038/nature08096', tur: 'bilim', dil: 'en' },
  'davis-hamdan-2015': { yazar: 'Leila Hamdan, Edward D. Davis', eser: 'Bound on the variation in the fine structure constant implied by Oklo data', baski: 'DPF 2015 bildirisi, arXiv:1510.00856', url: 'https://arxiv.org/abs/1510.00856', tur: 'bilim', dil: 'en' },
  'murphy-cooksey-2017': { yazar: 'Michael T. Murphy, Kathy L. Cooksey', eser: 'Subaru Telescope limits on cosmological variations in the fine-structure constant', baski: 'arXiv:1708.00014, 2017', url: 'https://arxiv.org/abs/1708.00014', tur: 'bilim', dil: 'en' },
  'webb-2011': { yazar: 'John K. Webb ve diğerleri', eser: 'Indications of a spatial variation of the fine structure constant', baski: 'Physical Review Letters 107, 2011', url: 'https://arxiv.org/abs/1008.3907', tur: 'bilim', dil: 'en' },
  'wilczynska-2020': { yazar: 'Michael R. Wilczynska ve diğerleri', eser: 'Four direct measurements of the fine-structure constant 13 billion years ago', baski: 'Science Advances, 2020', url: 'https://arxiv.org/abs/2003.07627', tur: 'bilim', dil: 'en' },
  'hume-diyaloglar': { yazar: 'David Hume', vefat: '1776', eser: 'Dialogues Concerning Natural Religion', baski: '1779; Project Gutenberg metni', url: 'https://www.gutenberg.org/ebooks/4583', tur: 'diger', dil: 'en' },
  'sep-teleolojik': { yazar: 'Del Ratzsch, Jeffrey Koperski', eser: 'Teleological Arguments for God’s Existence', baski: 'Stanford Encyclopedia of Philosophy', url: 'https://plato.stanford.edu/entries/teleological-arguments/', tur: 'diger', dil: 'en' },
  'sep-ince-ayar': { yazar: 'Simon Friederich', eser: 'Fine-Tuning', baski: 'Stanford Encyclopedia of Philosophy', url: 'https://plato.stanford.edu/entries/fine-tuning/', tur: 'diger', dil: 'en' },
};

// ---------------------------------------------------------------- GÖRSEL
const cm = (s) => (s === 0 ? '0' : s < 0.1 ? 'yaklaşık 0,1’den az' : s.toLocaleString('tr-TR', { maximumFractionDigits: s < 10 ? 1 : 0 })).replace('yaklaşık 0,1’den az', '< 0,1');
const FARKLAR = [0, 0.01, 0.1, 1];
const buyuk = FARKLAR.map((f) => uzaklik(120, f, 20));
const kucuk = uzaklik(15, 1, 20);
const enCokKucuk = kucuk.enCok;
const sn = (s) => s.toLocaleString('tr-TR', { maximumFractionDigits: 1 });
console.log('ayrılma', buyuk.map((b) => b.ayri), '15° 1° en çok', enCokKucuk);

const veri = {
  baslik: 'Aynı kural, başka son: iki çift sarkaç',
  aciklama: 'Ucuna ikinci bir sarkaç bağlanmış iki sarkaç aynı yerden bırakılıyor; ikisi de hiç şaşmadan aynı hareket kuralına uyuyor. Tek fark, birinin gözle görülmeyecek kadar farklı bir açıyla başlaması. Başlat ve ne zaman ayrıldıklarına bak. Sonra farkı “Yok” yap ya da açıyı küçült.',
  adlar: ['Birinci sarkaç', 'İkinci sarkaç (açısı biraz fazla)'],
  sure: 20,
  esik: 50,
  acilar: [{ deger: 15, ad: 'Küçük (15°)' }, { deger: 60, ad: 'Orta (60°)' }, { deger: 120, ad: 'Büyük (120°)' }],
  farklar: [{ deger: 0, ad: 'Yok' }, { deger: 0.01, ad: '0,01°' }, { deger: 0.1, ad: '0,1°' }, { deger: 1, ad: '1°' }],
  ilk: { aci: 120, fark: 0.1 },
  iletiler: {
    hazir: 'Sarkaçlar bırakılmayı bekliyor; şimdilik üst üste görünüyorlar.',
    suruyor: 'Sarkaçlar hareket ediyor; uçları henüz yarım metreden fazla ayrılmadı.',
    ayni: 'Fark yoktu, 20 saniye boyunca hiç ayrılmadılar: aynı başlangıç, aynı kural, aynı son.',
    birlikte: '20 saniye boyunca birlikte kaldılar; uçları en çok {cm} cm uzaklaştı. Bu ayarda küçük fark küçük kalıyor.',
    ayrildi: '{sn} saniye sonra uçları yarım metreden fazla ayrıldı. Kural değişmedi; başlangıçtaki küçük fark büyüdü.',
  },
  tablo: {
    baslik: 'Tablo: 120° açıyla bırakılınca uçlar arası uzaklık (cm)',
    sutunlar: ['Süre', 'Fark yok', '0,01° fark', '0,1° fark', '1° fark'],
    satirlar: [0, 2, 4, 6, 8, 10].map((t) => [`${t} sn`, ...buyuk.map((b) => cm(b.cikti[t]))]),
  },
  notlar: [
    `Bu, sürtünmesiz ve kolları 1 metre olan ideal bir sarkacın bilgisayar benzetimidir. 120° ile bırakıldığında uçların yarım metre ayrılması 0,01° farkla ${sn(buyuk[1].ayri)} saniye, 0,1° farkla ${sn(buyuk[2].ayri)} saniye, 1° farkla ${sn(buyuk[3].ayri)} saniye sürer. 15° ile bırakıldığında 1° fark bile 20 saniyede en çok ${sn(enCokKucuk)} cm açar.`,
    'Dürüst bir not: Büyük açıda yaklaşık 12-15 saniyeden sonra bilgisayarın yuvarlama ve adım hataları da büyür. Yani son saniyelerde gördüğün yol, gerçek bir sarkacın izleyeceği yol değildir. Kaosun anlattığı da tam budur.',
  ],
  kaynaklar: [
    { ad: 'Shinbrot ve diğerleri, Chaos in a double pendulum (1992)', url: 'https://doi.org/10.1119/1.16860' },
    { ad: 'Bishop, Chaos (Stanford Felsefe Ansiklopedisi)', url: 'https://plato.stanford.edu/entries/chaos/' },
  ],
};

// ---------------------------------------------------------------- KONU
const konu = {
  baslik: 'Evrende düzen mi var, kaos mu?',
  soru: 'Evrende düzen mi var, kaos mu?',
  bolum: 'kelam',
  durum: 'incelemede',
  sira: 16,
  kisaCevap: 'İkisi bir arada. Ölçebildiğimiz kadarıyla doğa, çok uzak gökadalarda da aynı yasalarla işler. Bilimdeki “kaos” yasasızlık değildir: yasaya uyduğu hâlde başlangıçtaki küçücük farkı hızla büyüten, bu yüzden uzun süre öngörülemeyen davranıştır. Kelam âlimleri bu düzenden, onu kuran bilgi ve kudret sahibi bir Yaratıcı\'ya ulaşır; buna nizam delili denir. Delilin ciddi itirazları vardır ve tek başına her şeyi ispatlamaz, ama düşünen için güçlü bir işarettir.',
  gorsel: { tur: 'ozel', bilesen: 'CiftSarkac', ad: 'Çift sarkaç deneyi', veri },
  dayanaklar: ['ayet', 'akil', 'veri'],
  ayetler: [
    {
      ref: '67:3-4',
      asama: 'Yaratılışta uyumsuzluk ara',
      ozet: 'İnsanı göğe tekrar tekrar bakıp bir kusur aramaya çağırır.',
      aciklama: 'Ayetteki “tefâvüt” kelimesini Râzî parçaların birbirine uymaması diye açıklar. Kurtubî\'ye göre anlam şudur: Şekilleri ve nitelikleri farklı olsa da yaratılışta eğrilik, çelişki ve uyumsuzluk göremezsin. Yani ayet her şeyin tıpatıp aynı olduğunu değil, farklı şeylerin birbirine uyduğunu söyler. Kurtubî\'nin aktardığı başka bir görüşe göre söz yalnız gökler hakkındadır. Ayeti modern bir fizik yasasının haberi gibi okumak bu tefsirlerin söylediğinden fazlasını söylemek olur.',
      aciklamaAtiflari: a('razi-tefavut', 'kurtubi-tefavut'),
    },
    {
      ref: '36:40',
      asama: 'Her birinin kendi yolu var',
      ozet: 'Güneş, ay, gece ve gündüz birbirinin alanına girmez.',
      aciklama: 'Kurtubî\'nin aktardığı bir açıklamaya göre güneşin de ayın da kendi alanı vardır; Allah kurduğu bu düzeni kaldırıncaya kadar biri diğerinin alanına girmez. Burada iki fikir yan yanadır: Düzen vardır, ama kendi başına ayakta duran sonsuz bir düzen değildir.',
      aciklamaAtiflari: a('kurtubi-yasin'),
    },
  ],
  bolumler: [
    {
      baslik: 'Her yerde aynı yasalar mı?',
      katman: 'aciklama',
      metin: [
        'Bunu sınamanın bir yolu, doğanın temel sayılarını uzakta ve geçmişte ölçmektir. Örneğin “ince yapı sabiti” elektromanyetik kuvvetin şiddetini belirler. Uzak bir gök cisminden gelen ışık, yolda geçtiği gaz bulutlarının izini taşır; bu izden sayının orada ve o zamanda kaç olduğu hesaplanır.',
        'Subaru teleskobuyla yapılan ölçümlerde, milyonda birkaçlık hata payı içinde hiçbir değişim görülmedi. Oklo\'da 1,8 milyar yıl önce çalışmış doğal nükleer reaktörün izlerinden de değişimin milyarda yaklaşık 10\'dan küçük olduğu sonucu çıkarıldı.',
        'Yine de kesin konuşmayalım. 2011\'de bir ekip, bu sayının gökyüzünün bir yönünden ötekine çok az değiştiğine dair işaret bulduğunu yazdı; ölçüm hatası olabileceğini de ekledi. Daha sonraki bir çalışma, eski verilerin büyük olasılıkla ayar bozulmalarından etkilendiğini söyledi. 2020\'deki bir çalışma ise zamanla değişim bulmadı, ama yöne bağlı değişim ihtimalini açık bıraktı. En doğru cümle şu: Bugüne kadar baktığımız yerlerde yasalar aynı görünüyor.',
      ].join('\n\n'),
      atiflar: a('alfa-subaru-sonuc', 'alfa-oklo', 'alfa-webb', 'alfa-subaru', 'alfa-2020'),
    },
    {
      baslik: 'Kaos yasasızlık mıdır?',
      katman: 'aciklama',
      metin: [
        'Gündelik dilde kaos “karmakarışık, kuralsız” demektir. Bilimdeki kaos başka bir şeydir. Kaotik bir sistemin denklemi bellidir; aynı başlangıçtan hep aynı sonuç çıkar. Buna belirlenimcilik (determinizm) denir. Ama başlangıçtaki ufacık bir fark hızla büyür. Biz de hiçbir şeyi sonsuz hassaslıkla ölçemediğimiz için uzun vadeyi göremeyiz. Stanford Felsefe Ansiklopedisi karışıklığın kaynağını açıkça söyler: “Belirlenmiş olmak” ile “öngörülebilir olmak” aynı şey değildir.',
        'Edward Lorenz 1963\'te bir hava modelinin başlangıçtaki küçük değişikliklere aşırı duyarlı olabileceğini gösterdi. Gerçek bir çift sarkaçla yapılan deneyde de belirsizliğin katlanarak büyüdüğü ölçüldü; bulunan hıza göre fark yaklaşık her onda bir saniyede ikiye katlanıyordu. Aynı denklemle çalışan bilgisayar benzetimi de yaklaşık aynı değeri verdi. Yani sarkacın “başına buyrukluğu” bile hesaplanabiliyor.',
        'Güneş sistemi de bu anlamda kaotiktir. Gezegenlerin yeri birkaç on milyon yıldan ötesi için kesin hesaplanamaz. Beş milyar yıllık 2.501 benzetimin yüzde birinde Merkür\'ün yörüngesi, Venüs\'le veya Güneş\'le çarpışabilecek kadar basıklaştı. Demek ki göklerdeki düzen, “hiçbir şey asla değişmez” demek değildir.',
      ].join('\n\n'),
      atiflar: a('kaos-determinizm', 'kaos-lorenz', 'sarkac', 'laskar-ongoru', 'laskar-yuzde'),
    },
    {
      baslik: 'Hikmet: düzen ne işe yarar?',
      katman: 'aciklama',
      metin: [
        'Delil “Bu düzen kimi gösterir?” diye sorar; hikmet ise “Bu düzenin bize faydası ne?” diye. İkisi ayrı sorulardır. Kurtubî, gece ile gündüzün art arda gelmesini insanların yararıyla açıklar: Yılları sayarız, gece dinlenir, gündüz çalışırız.',
        'İbn Kesîr de Âl-i İmrân 191\'de övülen düşünmeyi, göklerde ve yerde Yaratan\'ın büyüklüğünü, bilgisini ve rahmetini gösteren hikmetleri anlamak diye açıklar. Kaosun payına da bir ders düşer (bu bizim çıkarımımız): Yasayı bilmek, yarını bilmek değildir. Bu da insanı hem araştırmaya hem tevazuya çağırır.',
      ].join('\n\n'),
      atiflar: a('kurtubi-maslahat', 'ibnkesir-tefekkur'),
    },
    {
      baslik: 'Yasa mı yapıyor, Allah mı?',
      katman: 'derin',
      metin: [
        '“Bunu yer çekimi yapıyor” demek, Allah\'a yer bırakmamak mıdır? Şöyle düşünülebilir: Yasa bir fail değil, işleyişin tarifidir. Gazzâlî bunu ileri bir noktaya taşır: Yanmayı yapan ateş değil, Allah\'tır; ateşle yanmanın birlikteliği kendiliğinden zorunlu değildir; Allah onları art arda yarattığı için böyledir.',
        'İbn Rüşd buna itiraz eder: Akıl, varlıkları sebepleriyle kavramaktan başka bir şey değildir; sebepleri kaldıran aklı da kaldırmış olur. Ona göre eserdeki sağlamlığın, yapanın bilgisini göstermesi bile eşyanın değişmez özellikleri bulunmasına bağlıdır.',
        'İki görüş de düzenin varlığını kabul eder ve Allah\'a dayandırır. Ayrıldıkları yer, düzenin nasıl işlediğidir. İkisine göre de bilimsel açıklama ile yaratma aynı sorunun iki rakip cevabı olmak zorunda değildir.',
      ].join('\n\n'),
      atiflar: a('gazali-sebep', 'gazali-takdir', 'gazali-fail', 'ibnrusd-sebep'),
    },
  ],
  adimlarBasligi: 'Delil: düzenden Yaratıcı\'ya nasıl varılır?',
  hukumAdimlari: [
    { metin: 'Evrende uyum ve düzen vardır. Gazzâlî “muhkem” derken tertip, nizam ve uyumu kastettiğini söyler; bunun gözlemle bilindiğini, insanın kendi organlarına bakmasının yeteceğini belirtir.', dayanak: 'veri', atiflar: a('gazali-kudret') },
    { metin: 'Düzenli iş, bilgi ve kudret ister. Gazzâlî\'nin örneği yazıdır: Düzgün satırlar gören birinin, onları yazanın yazı bilip bilmediğinden kuşku duyması akla uymaz.', dayanak: 'akil', atiflar: a('gazali-yazi') },
    { metin: 'Kur\'an da göğe bakmaya çağırır. Râzî, Mülk 3\'ten aynı sonucu çıkarır: Gökler sağlam ve düzenli yaratılmıştır; işi böyle olan her fail bilendir; öyleyse Allah her şeyi bilir.', dayanak: 'ayet', atiflar: a('razi-ilim') },
    { metin: 'Kaos bu delili bozmaz, çünkü kaotik hareket de yasaya uyar. Delilin dayandığı düzen “her şey öngörülebilir” iddiası değil, işleyişin kurallı olmasıdır. Bu adım bizim çıkarımımızdır; kaos teorisi ne Allah\'ın varlığını ne yokluğunu ispatlar.', dayanak: 'akil', atiflar: a('kaos-determinizm') },
  ],
  itirazlar: [
    {
      itiraz: 'Evren bir ev ya da saat değil. Evlerin yapıldığını gördük, ama hiç evren yapıldığını görmedik. Belki madde, düzenin kaynağını kendi içinde taşıyor. Tasarlandıysa bile neden tek ve kusursuz bir Tanrı? Belki acemice denenmiş nice dünyadan biri bu, belki de birkaç ilahın ortak işi. (David Hume\'un itirazı)',
      cevap: 'Bu, delile yöneltilen en güçlü itirazdır ve bir kısmı haklıdır: Düzen tek başına Yaratıcı\'nın birliğini, kusursuzluğunu veya vahyi ispatlamaz. Kelam kitapları da bunlar için ayrı deliller kurar. Nizam delilinden, Gazzâlî ve Râzî\'nin yaptığı gibi kudret ve bilgi sonucunu çıkarmak daha ölçülüdür.\n\nBenzetme kısmına gelince, delil “evren saate benziyor” cümlesine mecbur değildir. Soru şudur: Neden kuralsızlık değil de kurallı bir işleyiş var? “Yasalar öyle, işte o kadar” demek mümkündür; ama bu, düzeni açıklamak değil, açıklamayı orada bırakmaktır. Çağdaş felsefede bu düşünceyi savunanlar olduğu gibi, düzenliliğin açıklama gerektirmeyen bir temel olgu olabileceğini söyleyenler de vardır. Tartışma bitmiş değildir.',
      atiflar: a('hume-benzerlik', 'hume-birlik', 'hume-duzen', 'sep-yasa'),
    },
    {
      itiraz: 'Canlılardaki düzeni evrim açıklıyor. Doğal seçilim, tasarlanmış gibi duran organları tasarımcıya ihtiyaç duymadan ortaya çıkarabiliyor.',
      cevap: 'Delili “Bilim şunu açıklayamıyor, demek ki Allah yaptı” diye kurarsan bu itiraz gerçekten yıkıcıdır; bilim boşluğu doldurdukça delil küçülür. O yüzden delili bilinmeyene değil, bilinene dayandırmak daha sağlamdır: Doğal seçilimin işlemesi için de kararlı yasalar gerekir ve soru bu yasalara taşınır.\n\nBunun da bir sınırı var: Organlardaki uyum, artık yüzyıllar önceki kadar doğrudan bir delil sayılmıyor. Evrimin dinle ilişkisi ise bu sayfanın dışında kalan ayrı bir konudur.',
      atiflar: a('sep-evrim'),
    },
    {
      itiraz: 'Belki sayısız evren var ve biz doğal olarak yaşama uygun olanındayız. Uygun olmasaydı bu soruyu soracak kimse de olmazdı.',
      cevap: 'Çoklu evren ciddiye alınan bir fikirdir, ama tartışmalıdır. Çarpıcı bir sonuca bakıp “Demek ki çok deneme yapılmış” demenin bir akıl yürütme hatası olduğunu savunanlar vardır (ters kumarbaz yanılgısı). Ayrıca evrenleri üreten bir işleyiş varsa, onun yasası için de aynı soru sorulabilir.\n\nÖte yandan “Bu evrenin tesadüfen oluşma ihtimali şu kadar sıfırlı bir sayıdır” demekten de kaçınmak gerekir; evrenler için böyle bir olasılığın anlamlı biçimde tanımlanıp tanımlanamayacağı tartışmalıdır.',
      atiflar: a('sep-kumar', 'sep-ince-ayar'),
    },
    {
      itiraz: 'Depremler, hastalıklar, çarpışan gök cisimleri var. Bu nasıl kusursuz düzen? Hume\'un kitabında söylendiği gibi, makinenin işçiliği pek de iyi görünmüyor.',
      cevap: 'Nizam delili “Her şey insanın rahatına göre ayarlıdır” demez; işleyişin kurallı olduğunu söyler. Deprem de, çarpışma da aynı yasalarla olur. Kaffâl, Mülk 3\'teki uyumun Yapan\'ın hikmetini göstermede de olabileceğini, yani yaratılışın boşuna olmadığını belirtir.\n\nFakat bu, acının neden var olduğunu açıklamaz. Kötülük meselesi başlı başına bir sorudur. Acı çeken birine “Ama evren düzenli” demek de cevap olmaz.',
      atiflar: a('hume-kusur', 'razi-kaffal'),
    },
  ],
  tefsirler: [
    { mufessir: 'Fahreddin er-Râzî (ö. h. 606) · Mefâtîhu\'l-gayb', ozet: 'Mülk 3\'ün ilk yarısını kudret, “uyumsuzluk göremezsin” kısmını ilim delili olarak okur: Sağlam ve düzenli iş yapan, bilen biri olmak zorundadır. Kaffâl\'den ikinci bir ihtimal daha aktarır: Uyum, yaratılışın Yapan\'ın hikmetini göstermesindedir.', atiflar: a('razi-ilim', 'razi-kaffal') },
    { mufessir: 'Kurtubî (ö. h. 671) · el-Câmi\' li-ahkâmi\'l-Kur\'ân', ozet: 'Yaratılışta eğrilik ve çelişki bulunmadığını, şekiller farklı olsa da bütünün düzgün olduğunu ve yaratanını gösterdiğini söyler. “Bundan yalnız gökler kastedilmiştir” görüşünü de aktarır.', atiflar: a('kurtubi-tefavut') },
    { mufessir: 'İbn Kesîr (ö. h. 774) · Tefsîru\'l-Kur\'âni\'l-azîm', ozet: 'Âl-i İmrân 191\'deki tefekkürü, göklerde ve yerde Yaratan\'ın büyüklüğünü, kudretini, ilmini, hikmetini, iradesini ve rahmetini gösteren hikmetleri kavramak diye açıklar.', atiflar: a('ibnkesir-tefekkur') },
  ],
  gorusler: [
    { sahip: 'Gazzâlî (ö. h. 505)', gorus: 'Delili kısa bir kıyasla kurar: Her sağlam ve düzenli iş, kudretli bir failden çıkar; âlem böyle bir iştir; öyleyse kudretli bir failden çıkmıştır. İkinci öncülü gözleme, birincisini aklın apaçık bilgisine dayandırır.', atiflar: a('gazali-kudret') },
    { sahip: 'İbn Rüşd (ö. h. 595)', gorus: 'Kur\'an\'ın gösterdiği iki yol olduğunu söyler. İnâyet delili, varlıkların insanın hayatına uygunluğundan; ihtirâ delili, cansız maddede hayatın, algının ve aklın ortaya çıkarılmasından hareket eder. Ona göre bu uygunluk tesadüfle olamaz; bunu isteyen bir fail gerekir. Bu görüş burada İbn Rüşd\'ün kendi kitabından değil, İbn Teymiyye\'nin ondan yaptığı alıntıdan verilmiştir.', atiflar: a('ibnrusd-iki-yol', 'ibnrusd-inayet') },
    { sahip: 'David Hume (ö. 1776)', gorus: 'Diyaloglar\'ında konuşturduğu Philon, düzenin zihinden geldiği kadar maddenin kendisinden de gelebileceğini, benzetmenin zayıf olduğunu ve sonucun tek Tanrı\'ya götürmediğini savunur.', atiflar: a('hume-duzen', 'hume-birlik') },
  ],
  terimler: ['nizam-delili', 'inayet-delili', 'kaos', 'determinizm'],
  ilgili: ['teselsul', 'mucizeler', 'peygamberligin-delilleri'],
  etiketler: ['kelam', 'nizam delili', 'kaos', 'evren', 'bilim'],
};

const kelime = konu.kisaCevap.split(/\s+/).length;
if (kelime > 80) throw new Error(`Özet ${kelime} kelime`);
const NOT = '# Bu içerik İNCELEMEDEDİR. Kaynaklarıyla karşılaştırılıp onaylanmadan "durum: onayli" yapılmamalıdır.\n';
// Başka bir konu aynı kaynağı yazmış olabilir: var olanın üzerine yazılmaz.
dosyalariYaz(KOK, {
  ...Object.fromEntries(Object.entries(kaynaklar).filter(([id]) => !existsSync(join(KOK, `src/content/kaynaklar/${id}.yaml`))).map(([id, k]) => [`src/content/kaynaklar/${id}.yaml`, yaz(k, 0) + '\n'])),
  'src/content/konular/duzen-ve-kaos.md': `---\n${NOT}${yaz(konu, 0)}\n---\n`,
});
