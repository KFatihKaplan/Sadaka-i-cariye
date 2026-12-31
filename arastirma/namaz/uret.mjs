// NAMAZ KONUSUNU ÜRETEN BETİK
// Türkçe metin burada yazılıdır; Arapça alıntı, cilt/sayfa ve adresler alintilar.json / hadisler.json'dan kopyalanır
// (onları topla.mjs indirilen sayfalardan üretir). Çalıştırmak için: node arastirma/namaz/uret.mjs --yaz
// DİKKAT: konu dosyasının ve bu konunun hadis dosyalarının üzerine yazar; elle düzeltmeden sonra çalıştırma.
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { dosyalariYaz, temizle, yamlYaz as yaz } from '../../scripts/lib/icerik-yaz.mjs';

const BURASI = dirname(fileURLToPath(import.meta.url));
const KOK = join(BURASI, '..', '..');
const oku = (ad) => JSON.parse(readFileSync(join(BURASI, ad), 'utf8')).kayitlar;
const alintilar = oku('alintilar.json');
const hadisKayitlari = oku('hadisler.json');
const bul = (liste, id) => liste.find((k) => k.id === id) ?? (() => { throw new Error('Araştırma kaydı yok: ' + id); })();
const atif = (id) => {
  const k = bul(alintilar, id);
  return { kaynak: k.eser, yer: k.yer, url: k.url, alinti: temizle(k.ozgun_metin.replace(/«[٠-٩]+»/g, '')) };
};
/** Aynı sayfadan gelen alıntılar tek atıfta toplanır (araya […] girer). */
const atiflar = (...idler) => {
  const liste = [];
  for (const a of idler.map(atif)) {
    const ayni = liste.find((x) => x.url === a.url);
    if (ayni) ayni.alinti += ' […] ' + a.alinti;
    else liste.push(a);
  }
  return liste;
};

// ---------------------------------------------------------------- HADİSLER
const SUNNAH = 'sunnah.com numarası';
const H = {
  'bes-vakit-elli-sevap-buhari-349': {
    kaynak: 'buhari', numara: '349', ravi: 'Enes b. Mâlik ve İbn Hazm (uzun hadisin baş tarafı Ebû Zer\'den)', sihhat: 'sahih', hukmuVeren: "Buhârî'nin Sahîh'inde yer alır",
    digerKaynaklar: ["Müslim, Sahîh, no. 163"], not: 'Mi‘rac hadisinin yalnız namazın farz kılınmasıyla ilgili bölümüdür.',
    ceviri: 'Allah ümmetime elli namaz farz kıldı. Bununla dönerken Mûsâ\'ya uğradım. “Allah ümmetine ne farz kıldı?” diye sordu. “Elli namaz” dedim. “Rabbine dön, ümmetinin buna gücü yetmez” dedi. Döndüm, Allah bir kısmını kaldırdı. Mûsâ\'ya dönüp “Bir kısmını kaldırdı” dedim. “Rabbine yine başvur, ümmetinin gücü yetmez” dedi. Başvurdum, bir kısmını daha kaldırdı. Ona döndüm; “Rabbine dön, ümmetinin buna gücü yetmez” dedi. Yine başvurdum. Allah şöyle buyurdu: “Onlar beştir ve onlar ellidir; benim katımda söz değiştirilmez.”',
  },
  'bir-gunde-bes-namaz-buhari-46': {
    kaynak: 'buhari', numara: '46', ravi: 'Talha b. Ubeydullah', sihhat: 'sahih', hukmuVeren: "Buhârî'nin Sahîh'inde yer alır", not: 'Hadisin devamında oruç ve zekât da anlatılır; burada yalnız namazla ilgili bölümü verilmiştir.',
    ceviri: '(Necidli bir adam) İslam\'ı soruyordu. Resûlullah (s.a.v.) “Bir gün ve gecede beş namaz” buyurdu. Adam “Üzerime bunlardan başkası var mı?” dedi. “Hayır; ancak gönüllü kılarsan o başka” buyurdu.',
  },
  'nehir-benzetmesi-buhari-528': {
    kaynak: 'buhari', numara: '528', ravi: 'Ebû Hüreyre', sihhat: 'sahih', hukmuVeren: "Buhârî'nin Sahîh'inde yer alır", digerKaynaklar: ['Müslim, Sahîh, no. 667'],
    ceviri: '“Ne dersiniz, birinizin kapısının önünde bir nehir olsa ve her gün onda beş kez yıkansa, bu onun kirinden bir şey bırakır mı?” Dediler ki: “Kirinden hiçbir şey bırakmaz.” Buyurdu ki: “İşte beş vakit namaz da böyledir; Allah onlarla hataları siler.”',
  },
  'namaz-vakitleri-muslim-612': {
    kaynak: 'muslim', numara: '612d', ravi: 'Abdullah b. Amr', sihhat: 'sahih', hukmuVeren: "Müslim'in Sahîh'inde yer alır", numaralandirma: 'Standart baskı numarası (612); “d” harfi sunnah.com tarik ayrımı',
    ceviri: 'Öğlenin vakti, güneş tepe noktasından kayıp kişinin gölgesi boyu kadar oluncaya, ikindi gelinceye kadardır. İkindinin vakti güneş sararmadığı sürecedir. Akşam namazının vakti şafak kaybolmadığı sürecedir. Yatsı namazının vakti gecenin yarısına kadardır. Sabah namazının vakti ise fecrin doğuşundan güneş doğmadığı sürecedir.',
  },
  'namazi-terk-muslim-82': {
    kaynak: 'muslim', numara: '82a', ravi: 'Câbir b. Abdullah', sihhat: 'sahih', hukmuVeren: "Müslim'in Sahîh'inde yer alır", numaralandirma: 'Standart baskı numarası (82); “a” harfi sunnah.com tarik ayrımı',
    not: 'Buradaki “küfür” kelimesinin gerçek anlamda mı, ağır uyarı olarak mı anlaşılacağı âlimler arasında tartışmalıdır; bkz. Derin katmanı.',
    ceviri: 'Kişi ile şirk ve küfür arasında namazı terk etmek vardır.',
  },
  'ilk-hesap-namaz-tirmizi-413': {
    kaynak: 'tirmizi', numara: '413', ravi: 'Ebû Hüreyre', sihhat: 'hasen', hukmuVeren: 'Tirmizî (“hasen garîb”); Dârüsselâm baskısında “sahih”. Benzer rivayeti (Ebû Dâvûd 864) Elbânî sahih saymıştır.', digerKaynaklar: ['Ebû Dâvûd, Sünen, no. 864'],
    ceviri: 'Kıyamet günü kulun amellerinden ilk hesaba çekileceği şey namazıdır. Namazı düzgünse kurtulur ve başarır, bozuksa kaybeder ve zarar eder. Farzından bir şey eksik kalmışsa Rab (azze ve celle) “Bakın, kulumun gönüllü namazı var mı?” buyurur; farzdan eksik kalan onlarla tamamlanır. Sonra diğer amelleri de böyle değerlendirilir.',
  },
  'bes-namaz-ahid-ebu-davud-1420': {
    kaynak: 'ebu-davud', numara: '1420', ravi: 'Ubâde b. Sâmit', sihhat: 'sahih', hukmuVeren: 'Elbânî (sunnah.com kaydı)', not: 'Ubâde, vitrin vâcip olduğunu söyleyen birine cevap verirken bu hadisi aktarmıştır.',
    ceviri: 'Allah kullarına beş namaz yazmıştır. Kim onları, haklarını hafife alıp hiçbirini zayi etmeden yerine getirirse, onu cennete koyacağına dair Allah katında bir sözü vardır. Kim onları yerine getirmezse Allah katında bir sözü yoktur; Allah dilerse ona azap eder, dilerse onu cennete koyar.',
  },
  'dinin-diregi-namaz-tirmizi-2616': {
    kaynak: 'tirmizi', numara: '2616', ravi: 'Muâz b. Cebel', sihhat: 'hasen-sahih', hukmuVeren: 'Tirmizî (“hasen sahih”)', not: 'Uzun bir hadisin bir cümlesidir.',
    ceviri: 'İşin başı İslam, direği namaz, zirvesi cihaddır.',
  },
  'bes-esas-buhari-8': {
    kaynak: 'buhari', numara: '8', ravi: 'Abdullah b. Ömer', sihhat: 'sahih', hukmuVeren: "Buhârî'nin Sahîh'inde yer alır",
    ceviri: 'İslam beş şey üzerine kurulmuştur: Allah\'tan başka ilah olmadığına ve Muhammed\'in Allah\'ın elçisi olduğuna şahitlik etmek, namazı kılmak, zekâtı vermek, hac ve ramazan orucu.',
  },
};
const hadisler = Object.fromEntries(Object.entries(H).map(([id, h]) => {
  const k = bul(hadisKayitlari, id);
  return [id, { durum: 'incelemede', kaynak: h.kaynak, numara: h.numara, numaralandirma: h.numaralandirma ?? SUNNAH, bolum: k.bab, ravi: h.ravi, sihhat: h.sihhat, hukmuVeren: h.hukmuVeren, not: h.not, digerKaynaklar: h.digerKaynaklar ?? [], url: k.url, ceviriTuru: 'editor-meali', ceviri: h.ceviri, arapca: k.ozgun_metin }];
}));

// ---------------------------------------------------------------- KONU
const konu = {
  baslik: 'Namaz neden bu kadar önemli?',
  soru: 'Namaz neden bu kadar önemli?',
  bolum: 'sorular',
  sira: 4,
  durum: 'incelemede',
  kisaCevap:
    'Çünkü namaz, insanın Allah\'ı andığı ve O\'nun huzurunda durduğu ibadettir. Kur\'an onu vakitleri belli bir farz olarak bildirir ve insanı kötülükten alıkoyduğunu söyler. Hz. Peygamber namazı dinin direği diye anar; beş vakti, kapının önünden akan ve günde beş kez yıkanılan bir nehre benzetir. Beş vaktin farz olduğunda Müslümanlar birleşir. Kapı zorlanana da açıktır: Unutan hatırladığında, gücü yetmeyen gücünün yettiği biçimde kılar.',
  gorsel: {
    tur: 'ozel', bilesen: 'GunDairesi', ad: '24 saatlik gün dairesi',
    veri: {
      baslik: 'Beş vakit günü nasıl böler?',
      uyari: 'Örnek bir gün: Güneş 06.00\'da doğuyor, 18.00\'de batıyor; diğer saatler de örnektir. Gerçek vakitler bulunduğun yere ve mevsime göre her gün değişir, bu çizim vakit hesabı için kullanılmaz.',
      baslangic: 780,
      vakitler: [
        { id: 'sabah', ad: 'Sabah', basla: 270, bitir: 360, baslar: 'Tan yeri ağarınca (fecr-i sâdık)', biter: 'Güneş doğunca' },
        { id: 'ogle', ad: 'Öğle', basla: 720, bitir: 930, baslar: 'Güneş tepe noktasından kayınca (zevâl)', biter: 'İkindi vakti girince' },
        { id: 'ikindi', ad: 'İkindi', basla: 930, bitir: 1080, baslar: 'Gölge belli bir boya ulaşınca (mezheplere göre bir veya iki misli)', biter: 'Güneş batınca' },
        { id: 'aksam', ad: 'Akşam', basla: 1080, bitir: 1170, baslar: 'Güneş batınca', biter: 'Batı ufkundaki aydınlık (şafak) kaybolunca' },
        { id: 'yatsi', ad: 'Yatsı', basla: 1170, bitir: 270, baslar: 'Şafak kaybolunca', biter: 'Tan yeri ağarınca; gece yarısından sonraya bırakmamak öğütlenir' },
      ],
      bosluk: 'Güneş doğduktan öğleye kadar farz namaz vakti yoktur.',
      isaretler: { ust: 'Güneş tepede', alt: 'Gece yarısı', sol: 'Doğuş', sag: 'Batış' },
      ayetler: [
        { ref: '17:78', ad: 'İsrâ 78', hedef: '#ayet-17-78', vakitler: ['sabah', 'aksam', 'yatsi'], gorusle: ['ogle', 'ikindi'], not: 'Ayetteki “dulûk” güneşin tepeden kayması sayılırsa beş vakit de ayete girer. Batması sayılırsa öğle ve ikindi dışarıda kalır.' },
        { ref: '11:114', ad: 'Hûd 114', hedef: '#ayet-11-114', vakitler: ['sabah', 'aksam', 'yatsi'], gorusle: ['ogle', 'ikindi'], not: '“Gündüzün iki ucu” Mücâhid\'e göre sabah ile öğle-ikindidir. İbn Abbas ve Hasan-ı Basrî\'ye göre sabah ve akşamdır.' },
        { ref: '30:17-18', ad: 'Rûm 17-18', hedef: '#ayet-30-17-18', vakitler: ['sabah', 'ogle', 'ikindi', 'aksam'], gorusle: ['yatsi'], not: 'İbn Abbas\'tan gelen bir rivayete göre beş vaktin beşi de buradadır. Ondan gelen diğer rivayette yatsı başka ayetlerden çıkarılır.' },
      ],
      kaynaklar: [
        { ad: 'Müslim, no. 612d', url: bul(hadisKayitlari, 'namaz-vakitleri-muslim-612').url },
        { ad: 'el-Hidâye, ' + atif('hidaye-fecr').yer, url: atif('hidaye-fecr').url },
        { ad: 'Minhâcü\'t-tâlibîn, ' + atif('minhac-vakit').yer, url: atif('minhac-vakit').url },
        { ad: 'Kurtubî, ' + atif('kurtubi-30-17').yer, url: atif('kurtubi-30-17').url },
        { ad: 'Râzî, ' + atif('razi-17-78').yer, url: atif('razi-17-78').url },
      ],
    },
  },
  dayanaklar: ['ayet', 'hadis', 'icma'],
  ayetler: [
    {
      ref: '20:14', asama: 'Niçin?', ozet: 'Namaz, Allah\'ı anmak içindir.',
      aciklama: 'Bu sözler Hz. Mûsâ\'ya söylenir ve namazı doğrudan Allah\'ı anmaya bağlar. Kurtubî iki anlam aktarır: “Namazda beni anasın diye” ve “namaz sayesinde ben seni anayım diye.” Ona göre ayet namazın değerinin büyüklüğünü gösterir; çünkü namaz Allah\'a yakarış ve O\'nun huzurunda duruştur.',
      aciklamaAtiflari: atiflar('kurtubi-20-14-manalar', 'kurtubi-20-14'),
    },
    {
      ref: '29:45', asama: 'Hayata etkisi', ozet: 'Namaz çirkin işlerden ve kötülükten alıkoyar.',
      aciklama: 'Taberî\'ye göre namaz, içinde olanı alıkoyar; onunla meşgul olan kötülükle meşgul olamaz. Namaza “uymak” da onu hakkıyla kılmaktır ve bunda kötülükten caydıran bir güç vardır. İbn Kesîr namaza devam etmenin zamanla kötülüğü bırakmaya götürdüğünü söyler.',
      aciklamaAtiflari: atiflar('taberi-29-45', 'taberi-29-45-itaat', 'ibn-kesir-29-45'),
    },
    {
      ref: '4:103', asama: 'Vakitli bir farz', ozet: 'Namaz, vakti belirlenmiş bir farzdır.',
      aciklama: 'Ayet savaş sırasında kılınan “korku namazı”nın ardından gelir. Taberî\'ye göre anlamı şudur: Namaz müminlere farzdır, Allah onu yerine getirecekleri vakti belirlemiş ve bildirmiştir. İlk nesillerden Zeyd b. Eslem bunu “bir vakit geçtikçe başka bir vakit gelir” diye anlatır.',
      aciklamaAtiflari: atiflar('taberi-4-103', 'taberi-4-103-zeyd'),
    },
    {
      ref: '17:78', asama: 'Günün içinde nereye?', ozet: 'Gün ortasından gece karanlığına ve sabaha uzanan vakitler.',
      aciklama: 'Kurtubî, müfessirlerin bu ayetin farz namazlara işaret ettiğinde birleştiğini söyler. İbn Kesîr\'e göre beş vakit de ayetin içindedir: Güneşin kaymasından gece karanlığına kadar öğle, ikindi, akşam ve yatsı; “fecir Kur\'an\'ı” ise sabah namazı. Râzî de “dulûk” kelimesinin güneşin tepeden kayması olarak anlaşılmasını savunur; böylece ayet beş vakti kapsar. Diğer yorum Derin katmanındadır.',
      aciklamaAtiflari: atiflar('kurtubi-17-78-farz', 'ibn-kesir-17-78', 'razi-17-78'),
    },
    {
      ref: '11:114', asama: 'Gündüzün uçları, gecenin başı', ozet: 'Gündüzün iki ucunda ve geceye yakın saatlerde namaz.',
      aciklama: 'Kurtubî, burada farz namazların kastedildiğinde müfessirlerin ayrılmadığını yazar. İlk nesillerden Mücâhid\'e göre ilk uç sabah, ikinci uç öğle ve ikindidir; “geceye yakın saatler” ise akşam ve yatsıdır. Böyle okununca beş vaktin beşi de ayetin içindedir. Diğer yorumlar Derin katmanındadır.',
      aciklamaAtiflari: atiflar('kurtubi-11-114-farz', 'kurtubi-11-114-taraf', 'ibn-kesir-11-114-zulef'),
    },
    {
      ref: '30:17-18', asama: 'Akşam, sabah, gündüzün sonu, öğle', ozet: 'Günün dönüm noktalarında Allah\'ı tesbih.',
      aciklama: 'Kurtubî\'nin aktardığına göre İbn Abbas “Beş vakit Kur\'an\'dadır” demiş, nerede olduğu sorulunca bu iki ayeti okumuştur. İbn Kesîr burada önce bir tesbih çağrısı görür: Birbirini izleyen bu vakitler Allah\'ın kudretini gösterir.',
      aciklamaAtiflari: atiflar('kurtubi-30-17', 'ibn-kesir-30-17'),
    },
  ],
  adimlarBasligi: 'Delil: beş vakit neden farz?',
  hukumAdimlari: [
    { dayanak: 'ayet', metin: 'Kur\'an namazı emreder ve Nisâ 103\'te onu vakti belirlenmiş bir farz diye niteler.', atiflar: atiflar('taberi-4-103') },
    { dayanak: 'ayet', metin: 'İsrâ 78, Hûd 114 ve Rûm 17-18 namazı günün belli dönüm noktalarına bağlar. İbn Kesîr İsrâ 78\'de beş vaktin beşini de bulur; İbn Abbas da “Beş vakit Kur\'an\'dadır” diyerek Rûm 17-18\'i okumuştur.', atiflar: atiflar('ibn-kesir-17-78', 'kurtubi-30-17') },
    { dayanak: 'hadis', metin: 'Hz. Peygamber “beş” sayısını açıkça söyler. İslam\'ı soran bir adama bir gün ve gecede beş namaz olduğunu bildirmiştir.', hadisler: ['bir-gunde-bes-namaz-buhari-46'] },
    { dayanak: 'hadis', metin: 'Her vaktin nerede başlayıp nerede bittiğini de hadisler gösterir. İbn Kesîr, vakitlerin ayrıntısının Hz. Peygamber\'in sözleri ve uygulamasıyla tevatüren, yani her kuşakta büyük topluluklarca aktarılarak geldiğini söyler.', hadisler: ['namaz-vakitleri-muslim-612'], atiflar: atiflar('ibn-kesir-sunnet-tevatur') },
    { dayanak: 'icma', metin: 'İbn Kudâme, ümmetin bir gün ve gecede beş vakit namazın farz olduğunda icmâ ettiğini, yani görüş birliğine vardığını kaydeder.', atiflar: atiflar('mugni-kitap-sunnet', 'mugni-icma') },
  ],
  bolumler: [
    {
      baslik: 'Hadislerde namazın yeri', katman: 'aciklama',
      metin: 'Namaz, İslam\'ın üzerine kurulduğu beş esas sayılırken şehadetten hemen sonra gelir. Bir başka hadiste “direk” diye anılır. Çadırı düşün: Direk çekilirse örtü yere iner.\n\nBir hadis de kıyamet günü ilk sorulacak amelin namaz olduğunu söyler. Ama aynı hadisin içinde bir kolaylık vardır: Farzlardaki eksikler gönüllü kılınan namazlarla tamamlanır.',
      hadisler: ['bes-esas-buhari-8', 'dinin-diregi-namaz-tirmizi-2616', 'ilk-hesap-namaz-tirmizi-413'],
    },
    {
      baslik: 'Aksatıyorsan ya da zorlanıyorsan', katman: 'aciklama',
      metin: 'Kapı açık. Uyuyakalan veya unutan, hatırladığında kılar. Hasta olan veya güç yetiremeyen, gücünün yettiği biçimde kılar; İbn Kudâme bunu “gücü ölçüsünde” diye ifade eder. Su bulamayan için de teyemmüm vardır.\n\nUbâde b. Sâmit\'in aktardığı hadis, beş vakti yerine getirene bir söz verir. Yerine getirmeyen için ise azabı da affı da Allah\'ın dilemesine bırakır. Ciddiyet ve umut aynı cümlede yan yanadır.\n\nİbn Kudâme\'nin aktardığına göre fakihlerin çoğu, namazı tembellikle bırakan kişiyi de Müslüman sayar. Görüş ayrılığı ve klasik kitaplardaki hükümler Derin katmanındadır.',
      hadisler: ['bes-namaz-ahid-ebu-davud-1420'], atiflar: atiflar('kurtubi-20-14-unutan', 'mugni-hasta', 'mugni-ikinci-rivayet'),
    },
    {
      baslik: 'Tartışmanın kaynağındaki hadis', katman: 'derin',
      metin: 'Yukarıdaki görüş ayrılığı şu hadisin nasıl anlaşılacağından doğar. İbn Kudâme, kelimeyi gerçek anlamıyla almayanların bunu “Müslümana sövmek günahtır, onunla savaşmak küfürdür” gibi hadislerdeki ağır uyarı diline benzettiğini anlatır.',
      hadisler: ['namazi-terk-muslim-82'], atiflar: atiflar('mugni-dogru-gorus'),
    },
    {
      baslik: 'Beş vakit ne zaman farz kılındı?', katman: 'derin',
      metin: 'Buhârî\'deki Mi‘rac hadisine göre beş vakit Mekke döneminde, Mi‘rac gecesinde farz kılındı. Hadis önce elli vakit bildirildiğini, sonra beşe indirildiğini, karşılığının ise elli sayıldığını anlatır.\n\nBu gecenin tarihi kesin değildir. İbn Âbidîn\'in şerh ettiği Hanefî metni hicretten bir buçuk yıl önceyi verir. İbn Âbidîn ise bir yıl ve beş yıl önce diyenleri de sıralar. Aynı metin ve İbn Kesîr, daha önce iki namaz bulunduğunu kaydeder: güneş doğmadan önce ve batmadan önce.',
      hadisler: ['bes-vakit-elli-sevap-buhari-349'], atiflar: atiflar('ibn-abidin-iki-namaz', 'ibn-abidin-isra', 'ibn-kesir-11-114-once'),
    },
    {
      baslik: 'Hangi ayet hangi vakti gösterir?', katman: 'derin',
      metin: 'Müfessirler İsrâ 78 ve Hûd 114\'ün farz namazlarla ilgili olduğunda birleşir. Hangi kelimenin hangi vakti gösterdiğinde ise yorumları farklıdır.\n\nİsrâ 78: Kurtubî, Hz. Ömer, oğlu, Ebû Hüreyre ve İbn Abbas\'ın “dulûk” kelimesini “güneşin tepeden kayması” diye açıkladığını aktarır. Bazı sahâbîler ise “güneşin batması” diye anlamıştır. Râzî bu durumda ayete yalnız üç namazın gireceğini belirtir.\n\nHûd 114: Mücâhid\'e göre gündüzün iki ucu sabah ile öğle-ikindidir; başkalarına göre sabah ve akşamdır. “Geceye yakın saatler”i Mücâhid, Katâde ve Dahhâk akşam ve yatsı diye açıklar. İbn Kesîr bir ihtimali daha hatırlatır: Ayet, beş vakit farz kılınmadan önce inmiş olabilir.\n\nRûm 17-18: İbn Abbas\'tan gelen bir rivayette ayetler beş, bir başkasında dört namaza işaret eder.',
      atiflar: atiflar('kurtubi-17-78-farz', 'kurtubi-17-78-duluk', 'razi-17-78', 'kurtubi-11-114-farz', 'kurtubi-11-114-taraf', 'ibn-kesir-11-114-zulef', 'ibn-kesir-11-114-once', 'kurtubi-30-17', 'kurtubi-30-17-dort'),
    },
    {
      baslik: 'Namaz ve kötülük üzerine iki rivayet', katman: 'derin',
      metin: 'İbn Kesîr, Ahmed b. Hanbel\'in Müsned\'inden şunu aktarır: Gece namaz kılıp sabah hırsızlık yapan biri için “söylediği şey onu alıkoyacaktır” denmiştir. Baktığımız sayfada bu rivayetin sıhhat derecesi verilmiyor.\n\n“Namazı kendisini alıkoymayan Allah\'tan ancak uzaklaşır” sözü yaygındır. İbn Kesîr\'e göre bu sözün Hz. Peygamber\'e değil, ilk nesillere ait olması daha doğrudur. Kurtubî\'nin aktardığı bir açıklamaya göre de günahkârın namazı, bir günah gibi onu Allah\'tan uzaklaştırmaz.',
      atiflar: atiflar('ibn-kesir-29-45-hirsiz', 'ibn-kesir-29-45-mevkuf', 'kurtubi-29-45-uzaklik'),
    },
    {
      baslik: 'Vakitlerin sınırında farklı görüşler', katman: 'derin',
      metin: 'Beş vaktin kendisinde değil, bazı sınırlarında görüş ayrılığı vardır.\n\nİkindinin başı: Şâfiî metni Minhâc\'a göre gölge bir misli olunca başlar. Hanefî kaynağı el-Hidâye\'ye göre iki öğrencisi Ebû Yûsuf ve Muhammed de böyle der; Ebû Hanîfe ise iki misli şartını arar.\n\nAkşamın sonu: “Şafak” Ebû Hanîfe\'ye göre kızıllıktan sonraki beyazlık, iki öğrencisine göre kızıllığın kendisidir.\n\nYatsının sonu: Müslim\'deki hadis gecenin yarısını söyler. Fıkıh kitapları vaktin tan yeri ağarıncaya kadar sürdüğünü, ama o kadar geciktirmemenin daha iyi olduğunu yazar.\n\nBirleştirme (cem): Hacda Arafat ve Müzdelife dışında iki namazı birleştirmeyi çoğunluk belli durumlarda caiz görür; Ebû Hanîfe ve öğrencileri görmez. Râzî, yolculuk ve yağmuru bu özürlere örnek verir, mazeretsiz birleştirmeyi caiz saymaz.',
      atiflar: atiflar('minhac-vakit', 'hidaye-ikindi', 'hidaye-safak', 'hidaye-yatsi', 'minhac-yatsi', 'ibn-rusd-cem', 'razi-17-78-cem'),
    },
    {
      baslik: 'Vitir altıncı bir farz mı?', katman: 'derin',
      metin: 'İbn Rüşd\'ün aktardığına göre Mâlik, Şâfiî ve çoğunluk yalnız beş vakti gerekli görür. Ebû Hanîfe ve öğrencileri yatsıdan sonra kılınan vitir namazını da vâcip sayar. Ayrılık, bu konudaki hadislerin birbirinden farklı görünmesinden doğar. Beş vaktin farz oluşu bu tartışmadan etkilenmez.',
      atiflar: atiflar('ibn-rusd-vitir'),
    },
  ],
  hikmetler: [
    { baslik: 'Unutkan insana düzenli bir hatırlatma', metin: 'Tâhâ 14 namazı “anmak” ile açıklar. Kurtubî, namazda Allah\'ın huzurunda olduğunu düşünen kişinin hâlinin düzeldiğini söyler. Bu etki sönmeye yüz tutmadan yeni bir namaz gelir ve onu yine en iyi hâline döndürür. Günün bölünmesi bu yüzden değerlidir: Ara çok uzamaz.', atiflar: atiflar('kurtubi-29-45-golge') },
    { baslik: 'Günün her dönümünde bir durak', metin: 'Râzî beş vakti insan ömrüne benzetir. Sabah, uykudan uyanıp ışığa kavuşmanın şükrüdür. Öğleyle birlikte güneş alçalmaya başlar, ikindi yaşlılığı andırır. Batış ölüm gibidir; yatsıda güneşin izi de silinir. Râzî sözünü “Allah fiillerinin sırlarını en iyi bilendir” diye bitirir.', atiflar: atiflar('razi-4-103-hikmet', 'razi-4-103-hikmet-son', 'razi-4-103-sir') },
    { baslik: 'Günde beş kez arınma', metin: 'Hz. Peygamber beş vakti, kapının önünden akan ve günde beş kez yıkanılan bir nehre benzetir. Benzetme, hata yapan insana günde beş kez yeniden temizlenme imkânı verildiğini anlatır.', hadisler: ['nehir-benzetmesi-buhari-528'] },
  ],
  itirazlar: [
    {
      itiraz: 'Namaz kılıp yalan söyleyen, kul hakkı yiyen, zulmeden bunca insan var. Kılmayıp dürüst yaşayanlar da var. O hâlde “namaz kötülükten alıkoyar” sözü gerçeğe uymuyor.',
      cevap: 'Kur\'an kılınan her namazı övmez. Mâûn sûresinde namazından gafil olanlar kınanır; İbn Kesîr bunu vaktini geçirmekten, özensiz ve huşûsuz kılmaya kadar geniş anlar. Yani anlattığın çelişkiyi önce Kur\'an dile getirir.\n\nMüfessirler alıkoymanın nasıl olduğunu da açıklar. Taberî\'ye göre namaz, onu hakkıyla kılanı ve ona uyanı alıkoyar. İbn Kesîr\'e göre bu, devam ettikçe gerçekleşir: Namaza bağlılık insanı kötülüğü bırakmaya götürür. Namaz ahlakın yerine geçmez; insanı ahlaka taşımak için vardır. Kötülükten uzaklaştırmıyorsa kişinin kendi namazına bakması gerekir.\n\nGözlemin doğru yanı da var: Ayet bir istatistik vermez, namaz kılmayan herkesin kötü olduğunu da söylemez.',
      atiflar: atiflar('ibn-kesir-107', 'taberi-29-45-itaat', 'ibn-kesir-29-45'),
    },
    {
      itiraz: 'Hiçbir şeye ihtiyacı olmayan bir Allah neden günde beş kez kendisine secde edilmesini istesin? Bu, övülme ihtiyacı değil mi?',
      cevap: 'Hayır; muhtaç olan Allah değil, insandır. İbn Kesîr, Zâriyât 56-58\'i açıklarken Allah\'ın insanları “onlara ihtiyacı olduğu için değil”, kendilerine ibadeti emretmek üzere yarattığını söyler. İnsanlar ise her hâllerinde O\'na muhtaçtır.\n\nÖyleyse namaz kimin işine yarar? Tâhâ 14 hatırlamaktan, Ankebût 45 kötülükten korunmaktan söz eder; ikisi de insanda gerçekleşir. Yani namaz, Allah\'a bir şey katmak için değil, insana bir şey kazandırmak içindir. Allah\'ın var olup olmadığı ise ayrı ve daha temel bir sorudur.',
      atiflar: atiflar('ibn-kesir-51-56', 'ibn-kesir-51-56-fakir', 'kurtubi-20-14'),
    },
    {
      itiraz: 'Kur\'an\'da “beş vakit” ifadesi geçmiyor. Demek ki bu sayı sonradan konmuş.',
      cevap: 'Sayıyı bizzat Hz. Peygamber söyler: “Bir gün ve gecede beş namaz.” Beş vakit, onun her gün yaşanan uygulamasıyla da bilinir. İbn Kesîr bu aktarımın kuşaktan kuşağa kesintisiz geldiğini, İbn Kudâme ümmetin bunda birleştiğini söyler. Sonradan konmuş bir sayı değildir.\n\nBu ayetlerde “beş” sayısının geçmediği doğrudur; Kur\'an vakitlere işaret eder. İbn Abbas\'a beş vaktin Kur\'an\'da nerede olduğu sorulunca Rûm 17-18\'i okumuştur; ondan gelen başka bir rivayet bu ayetlerde dört vakit sayar. Delil, ayet ile sünnetin birlikte okunmasıdır. Sünneti delil saymayan biriyle ise önce sünnetin yeri konuşulmalıdır.',
      hadisler: ['bir-gunde-bes-namaz-buhari-46'], atiflar: atiflar('ibn-kesir-sunnet-tevatur', 'mugni-icma', 'kurtubi-30-17', 'kurtubi-30-17-dort'),
    },
  ],
  tefsirler: [
    { mufessir: 'Taberî (ö. h. 310) · Câmiu\'l-beyân', ozet: 'Nisâ 103\'te “farz” ve “vakitli” açıklamalarını birbirine yakın bulur; en doğrusunun “vakti belirlenmiş farz” olduğunu söyler. Ankebût 45\'te namazın kişiyi iki yoldan alıkoyduğunu anlatır: Namazdayken kötülükle meşgul olamaz; namazı hakkıyla kılması da onu kötülükten caydırır.', atiflar: atiflar('taberi-4-103', 'taberi-29-45', 'taberi-29-45-itaat') },
    { mufessir: 'Kurtubî (ö. h. 671) · el-Câmi\' li-ahkâmi\'l-Kur\'ân', ozet: 'Vakit ayetlerinin farz namazlarla ilgili olduğunda birlik bulunduğunu, hangi kelimenin hangi vakti gösterdiğinde ise ayrılık olduğunu ayrıntısıyla aktarır. Ankebût 45\'te namazın etkisini, huzurda olduğunu bilmenin insanda bıraktığı izle açıklar.', atiflar: atiflar('kurtubi-17-78-farz', 'kurtubi-11-114-taraf', 'kurtubi-29-45-golge') },
    { mufessir: 'Fahreddin er-Râzî (ö. h. 606) · Mefâtîhu\'l-gayb', ozet: 'İsrâ 78\'de “dulûk”un güneşin tepeden kayması olarak anlaşılmasını savunur; böylece ayet beş vakti kapsar. Nisâ 103\'te vakitlerin güneşin doğuş, yükseliş, alçalış ve batışıyla uyumunu insan ömrüne benzeterek anlatır. Bu bir benzetmedir, vakitlerin kesin sebebi değildir; Râzî de sözünü “Allah fiillerinin sırlarını en iyi bilendir” diye bitirir.', atiflar: atiflar('razi-17-78', 'razi-4-103-hikmet', 'razi-4-103-sir') },
    { mufessir: 'İbn Kesîr (ö. h. 774) · Tefsîru\'l-Kur\'âni\'l-azîm', ozet: 'İsrâ 78\'de beş vaktin de bulunduğunu, ayrıntının ise sünnetle geldiğini söyler. Hûd 114\'ün beş vakitten önce inmiş olabileceğini not eder. Mâûn sûresindeki “gaflet”i namazı terk etmekten huşûsuz kılmaya kadar geniş tutar.', atiflar: atiflar('ibn-kesir-17-78', 'ibn-kesir-11-114-once', 'ibn-kesir-107') },
  ],
  gorusAyriligi: {
    metin: 'Farz olduğunu kabul eden ama tembellikle namazı bırakan kişi Müslüman mıdır? Fakihlerin çoğuna göre evet; İbn Kudâme bu görüşü Ebû Hanîfe, Mâlik ve Şâfiî\'den aktarır ve kendisi de destekler. Hadiste geçen “küfür” kelimesini “hakiki anlamda değil, sakındırma için” diye açıklar. İbn Rüşd de küfrün gerçekte yalanlamak olduğunu, namazı bırakanın yalanlamadığını hatırlatır. Bazı âlimler ise kelimeyi gerçek anlamıyla almıştır. Klasik kitaplar bu kişi için ceza hükümleri de yazar ve bunlarda ayrılırlar. Ebû Hanîfe\'ye göre öldürülmez. Mâlik, Şâfiî ve Ahmed b. Hanbel\'den ölüm cezası aktarılır; Mâlikî âlim İbn Rüşd bu görüşü zayıf bulur. Bu hükümler burada olduğu gibi aktarılmıştır; bir çağrı değildir ve kimseye başkasını yargılama yetkisi vermez. Namazın farz oluşunu bilerek inkâr etmek ayrı bir konudur; İbn Kudâme bunun dinden çıkardığında ihtilaf bilmediğini yazar.',
    atiflar: atiflar('mugni-ikinci-rivayet', 'mugni-dogru-gorus', 'ibn-rusd-kufur', 'mugni-imamlar', 'mugni-katl', 'ibn-rusd-had', 'mugni-inkar'),
  },
  mezhepler: [
    { mezhep: 'hanefi', gorus: 'Tembellikle namazı bırakan günahkârdır, ama Müslümandır. Öldürülmez; namaz kılıncaya kadar hapsedilir. İbn Âbidîn, dövülmesi görüşünü de aktarır.', atiflar: atiflar('ibn-abidin-hanefi', 'mugni-imamlar') },
    { mezhep: 'maliki', gorus: 'İbn Kudâme\'nin aktardığına göre Mâlik, çağrıldığı hâlde kılmayanın öldürüleceği görüşündedir; ama onu dinden çıkmış saymaz. Mâlikî âlim İbn Rüşd bu ceza görüşünü zayıf bulur ve sağlam bir dayanağı olmadığını söyler.', atiflar: atiflar('mugni-imamlar', 'mugni-ikinci-rivayet', 'ibn-rusd-had') },
    { mezhep: 'safii', gorus: 'Nevevî\'ye göre inkâr ederek bırakan dinden çıkar. Tembellikle bırakana tövbe çağrısından sonra ölüm cezası öngörülür; ancak Müslüman sayılır: yıkanır, cenaze namazı kılınır ve Müslümanların arasına gömülür.', atiflar: atiflar('minhac-terk', 'minhac-cenaze') },
    { mezhep: 'hanbeli', gorus: 'Ahmed b. Hanbel\'den iki rivayet vardır. Birine göre namazı bırakmak dinden çıkarır; İbn Âbidîn, mezhep âlimlerinin çoğunun bunu seçtiğini aktarır. Diğerine göre kişi Müslüman kalır. İbn Kudâme bu ikincisini daha doğru bulur. Her iki rivayette de ceza ölümdür.', atiflar: atiflar('mugni-katl', 'mugni-ikinci-rivayet', 'ibn-abidin-hanbeli', 'mugni-dogru-gorus') },
  ],
  terimler: ['fecr-i-sadik', 'zeval', 'safak', 'vitir'],
  ilgili: ['teyemmum', 'oruc', 'mezhepler'],
  etiketler: ['namaz', 'ibadet', 'beş vakit', 'vakit', 'zikir'],
};
const kelime = konu.kisaCevap.split(/\s+/).length;
if (kelime > 80) throw new Error(`Özet ${kelime} kelime (en çok 80).`);
console.log('Özet:', kelime, 'kelime');

const NOT = '# Bu içerik İNCELEMEDEDİR. Kaynaklarıyla karşılaştırılıp onaylanmadan "durum: onayli" yapılmamalıdır.\n';
dosyalariYaz(KOK, {
  'src/content/konular/namaz.md': `---\n${NOT}${yaz(konu, 0)}\n---\n`,
  ...Object.fromEntries(Object.entries(hadisler).map(([id, h]) => [`src/content/hadisler/${id}.yaml`, NOT + yaz(h, 0) + '\n'])),
});
