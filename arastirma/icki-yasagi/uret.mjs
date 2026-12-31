// İÇKİ YASAĞI KONUSUNU ÜRETEN BETİK (bir kerelik)
//
// Türkçe metinler bu dosyada yazılıdır. Arapça alıntılar, cilt/sayfa bilgisi ve bağlantılar
// aynı klasördeki araştırma dosyalarından (hadisler.json, tefsirler.json, fikih.json) kopyalanır;
// böylece Arapça metin elle yazılmaz.
//
// DİKKAT: Bu betik src/content altındaki dosyaların ÜZERİNE YAZAR. İçerik elle düzeltildikten
// sonra yeniden çalıştırılırsa düzeltmeler kaybolur. Çalıştırmak için: node arastirma/icki-yasagi/uret.mjs --yaz

import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { dosyalariYaz, ilkAdres, temizle, yamlYaz as yaz } from '../../scripts/lib/icerik-yaz.mjs';

const BURASI = dirname(fileURLToPath(import.meta.url));
const KOK = join(BURASI, '..', '..');
const oku = (ad) => JSON.parse(readFileSync(join(BURASI, ad), 'utf8'));
const arastirma = {
  hadis: oku('hadisler.json').kayitlar,
  tefsir: oku('tefsirler.json').kayitlar,
  fikih: oku('fikih.json').kayitlar,
  elmalili: oku('meal-ve-elmalili.json').elmalili_tefsir,
};
const bul = (tur, id) => {
  const kayit = arastirma[tur].find((k) => k.id === id);
  if (!kayit) throw new Error(`Araştırma kaydı yok: ${tur}/${id}`);
  return kayit;
};

/** Tefsir veya fıkıh kaydından atıf üretir. */
const atif = (tur, id) => {
  const k = bul(tur, id);
  return { kaynak: k.eser, yer: k.cilt_sayfa, url: ilkAdres(k.url), alinti: temizle(k.ozgun_metin) };
};
/** Elmalılı tefsirinden Türkçe alıntılı atıf (sayfa numarası dijital kopyadaki "Sh:" işaretlerinden). */
const elmalili = (id) => {
  const k = bul('elmalili', id);
  return { kaynak: 'elmalili', yer: k.cilt_sayfa.replace(/\s*\(.*$/, ''), url: k.url, alinti: k.ozgun_metin.trim(), alintiDili: 'tr' };
};
/** Hadis araştırma dosyasındaki bir rivayeti (Vâhidî, Taberî) atıf olarak kullanır. */
const rivayet = (id, kaynak) => {
  const k = bul('hadis', id);
  return { kaynak, yer: k.numara, url: ilkAdres(k.url), alinti: temizle(k.ozgun_metin) };
};

// ---------------------------------------------------------------- KAYNAKLAR
const kaynaklar = {
  taberi: { yazar: 'Taberî', vefat: 'h. 310', eser: "Câmiu'l-beyân an te'vîli âyi'l-Kur'ân", baski: "thk. Abdullah b. Abdülmuhsin et-Türkî, Dâru Hecer, Kahire, 1. baskı, 1422/2001", url: 'https://shamela.ws/book/7798', tur: 'tefsir' },
  'ibn-kesir': { yazar: 'İbn Kesîr', vefat: 'h. 774', eser: "Tefsîru'l-Kur'âni'l-azîm", baski: 'thk. Sâmî b. Muhammed es-Selâme, Dâru Taybe, Riyad, 2. baskı, 1420/1999', url: 'https://shamela.ws/book/8473', tur: 'tefsir' },
  kurtubi: { yazar: 'Kurtubî', vefat: 'h. 671', eser: "el-Câmi' li-ahkâmi'l-Kur'ân", baski: "thk. Ahmed el-Berdûnî – İbrâhim Ettafeyyiş, Dârü'l-Kütübi'l-Mısriyye, Kahire, 2. baskı, 1384/1964", url: 'https://shamela.ws/book/20855', tur: 'tefsir' },
  razi: { yazar: 'Fahreddin er-Râzî', vefat: 'h. 606', eser: "Mefâtîhu'l-gayb (et-Tefsîru'l-kebîr)", baski: "Dâru İhyâi't-Türâsi'l-Arabî, Beyrut, 3. baskı, 1420", url: 'https://shamela.ws/book/23635', tur: 'tefsir' },
  cessas: { yazar: 'Cessâs', vefat: 'h. 370', eser: "Ahkâmü'l-Kur'ân", baski: "thk. Abdüsselâm Muhammed Ali Şâhin, Dârü'l-Kütübi'l-İlmiyye, Beyrut, 1. baskı, 1415/1994", url: 'https://shamela.ws/book/7370', tur: 'tefsir' },
  vahidi: { yazar: 'Vâhidî', eser: "Esbâbü'n-nüzûl", baski: "thk. İsâm b. Abdülmuhsin el-Humeydân, Dârü'l-Islâh, Demmâm, 2. baskı, 1412/1992", url: 'https://shamela.ws/book/11314', tur: 'tefsir' },
  elmalili: { yazar: 'Elmalılı Muhammed Hamdi Yazır', vefat: '1942', eser: "Hak Dini Kur'an Dili", baski: 'dijital metin kopyası (archive.org, “Elmalili-Tefsiri”); eski baskının sayfa numaralarını taşır, basılı nüshayla karşılaştırılmadı', url: 'https://archive.org/details/Elmalili-Tefsiri', tur: 'tefsir', dil: 'tr' },
  'ebu-davud': { yazar: 'Ebû Dâvûd es-Sicistânî', eser: 'Sünen', url: 'https://sunnah.com/abudawud', tur: 'hadis' },
  muslim: { yazar: 'Müslim b. el-Haccâc', eser: 'Sahîh', url: 'https://sunnah.com/muslim', tur: 'hadis' },
  buhari: { yazar: 'Buhârî', eser: 'Sahîh', url: 'https://sunnah.com/bukhari', tur: 'hadis' },
};
// Fıkıh eserleri araştırma dosyasındaki künyelerden alınır.
const FIKIH_ESERLERI = ['bidayetul-muctehid', 'el-icma', 'et-temhid', 'serhu-sahihi-muslim', 'ravzatut-talibin', 'minhacut-talibin', 'el-mugni', 'el-hidaye', 'reddul-muhtar', 'el-mudevvene', 'el-kafi', 'ilamul-muvakkiin'];
const YAZAR_ADI = { 'reddul-muhtar': 'İbn Âbidîn', 'el-mudevvene': 'Mâlik b. Enes (İbnü\'l-Kâsım rivayeti)' };
const VEFAT = { 'reddul-muhtar': 'h. 1252', 'el-mudevvene': 'h. 179', 'el-icma': 'h. 319' };
for (const eser of oku('fikih.json').eserler.filter((e) => FIKIH_ESERLERI.includes(e.id))) {
  kaynaklar[eser.id] = {
    yazar: YAZAR_ADI[eser.id] ?? eser.yazar.replace(/\s*\(.*$/, ''),
    vefat: VEFAT[eser.id] ?? eser.vefat.replace(/\s*\(.*$/, ''),
    eser: eser.eser,
    baski: eser.baski,
    url: eser.kaynak_url,
    tur: 'fikih',
  };
}

// ---------------------------------------------------------------- HADİSLER
const hadisTanimi = {
  'omer-dua-ebu-davud-3670': {
    kaynak: 'ebu-davud', sihhat: 'sahih',
    hukmuVeren: 'el-Elbânî (Sahîhu Ebî Dâvûd): sahih; Şuayb el-Arnaût (Sünen tahkiki): isnadı sahih',
    not: "Senedi tartışmalıdır: Ebû Meysere'nin Hz. Ömer'den işitip işitmediği konusunda görüş ayrılığı vardır. Ebû Zür'a rivayeti mürsel saymış, Tirmizî mürsel rivayeti daha sahih bulmuş, el-Vâdiî senedi kopuk (munkatı') kabul etmiştir; Ali b. el-Medînî, el-Elbânî ve Arnaût ise sahih saymıştır.",
    digerKaynaklar: ['Tirmizî 3049', 'Nesâî 5540', 'Ahmed b. Hanbel, Müsned 378'],
  },
  'namaz-sarhos-ebu-davud-3671': {
    kaynak: 'ebu-davud', sihhat: 'sahih',
    hukmuVeren: 'el-Elbânî: sahih; Şuayb el-Arnaût (Sünen tahkiki): isnadı sahih',
    not: "Namazı kimin kıldırdığı rivayetlerde farklıdır: bu rivayette Hz. Ali, başka rivayetlerde Abdurrahman b. Avf veya adı verilmeyen biri. Münzirî, hadisin metninde ve senedinde ihtilaf bulunduğunu aktarır.",
    digerKaynaklar: ['Tirmizî 3026'],
  },
  'sad-kavga-muslim-1748': {
    kaynak: 'muslim', sihhat: 'sahih', hukmuVeren: "Müslim'in Sahîh'inde yer alır",
    not: 'Hadis uzundur; burada yalnız içkiyle ilgili bölümü verilmiştir.',
    digerKaynaklar: ["Vâhidî, Esbâbü'n-nüzûl, s. 206-208"],
  },
  'nesh-ibn-abbas-ebu-davud-3672': {
    kaynak: 'ebu-davud', sihhat: 'hasen',
    hukmuVeren: 'el-Elbânî: isnadı hasen; Şuayb el-Arnaût (Sünen tahkiki): sahih, bu isnad hasen',
    not: "Mevkuftur: Hz. Peygamber'in değil, İbn Abbas'ın sözüdür.",
  },
  'enes-dokulen-icki-buhari-2464': {
    kaynak: 'buhari', sihhat: 'sahih', hukmuVeren: "Buhârî'nin Sahîh'inde yer alır",
    not: 'Rivayetin son kısmı Mâide 93 ile ilgilidir. “Fadîh” kelimesinin parantez içindeki açıklaması çevirene aittir.',
    digerKaynaklar: ['Buhârî 4620', 'Müslim 1980'],
  },
  'her-sarhos-edici-hamrdir-muslim-2003': { kaynak: 'muslim', sihhat: 'sahih', hukmuVeren: "Müslim'in Sahîh'inde yer alır" },
  'cogu-sarhos-edenin-azi-ebu-davud-3681': {
    kaynak: 'ebu-davud', sihhat: 'hasen-sahih',
    hukmuVeren: 'el-Elbânî: hasen-sahih; Şuayb el-Arnaût (Sünen tahkiki): sahih li-gayrihî, bu isnad hasen',
    digerKaynaklar: ['Tirmizî 1865', 'Nesâî 5607', 'İbn Mâce 3392-3394'],
  },
};
const hadisler = Object.fromEntries(
  Object.entries(hadisTanimi).map(([id, t]) => {
    const k = bul('hadis', id);
    return [id, {
      durum: 'incelemede',
      kaynak: t.kaynak,
      numara: k.numara,
      numaralandirma: k.numaralandirma,
      bolum: k.bolum,
      ravi: k.ravi,
      sihhat: t.sihhat,
      hukmuVeren: t.hukmuVeren,
      ...(t.not && { not: t.not }),
      ...(t.digerKaynaklar && { digerKaynaklar: t.digerKaynaklar }),
      url: ilkAdres(k.url),
      ceviriTuru: 'editor-meali',
      ceviri: k.turkce_aktarim,
      arapca: temizle(k.ozgun_metin),
    }];
  })
);

// ---------------------------------------------------------------- KONU
const konu = {
  baslik: 'İçki neden aşama aşama yasaklandı?',
  soru: 'İçki yasağına hangi ayetlerle, hangi sırayla varıldı?',
  bolum: 'sorular',
  durum: 'incelemede',
  sira: 1,
  kisaCevap:
    `İnsanlar içkiye alışkındı; bu yüzden yasak bir anda değil, adım adım geldi. Önce Bakara 219 içkinin günahının faydasından büyük olduğunu bildirdi. Sonra Nisâ 43 sarhoşken namaza yaklaşmayı yasakladı. En sonunda Mâide 90-91 “ondan kaçının” emriyle içkiyi kesin olarak haram kıldı. Ayet gerekçesini de söyler: şeytan içki ve kumarla insanların arasına düşmanlık ve kin sokmak, onları Allah'ı anmaktan ve namazdan alıkoymak ister. Yasak duyurulunca içkiler döküldü, Medine sokaklarında aktı.`,
  gorsel: { tur: 'zaman-cizgisi' },
  dayanaklar: ['ayet', 'hadis', 'icma', 'kiyas'],
  etiketler: ['içki', 'tedric', 'nesih', 'haram'],
  ilgili: ['faiz', 'oruc', 'teyemmum'],
  terimler: ['nesih', 'tedric', 'hamr', 'icma', 'kiyas'],
  ayetler: [
    {
      ref: '16:67',
      asama: 'Öncesi (Mekke)',
      ozet: 'Hurma ve üzümden elde edilenleri nimet olarak anar; yasak içermez.',
      aciklama:
        `Ayet Mekke'de, içki yasağından önce inmiştir; hurma ve üzümden elde edilenleri nimet olarak anar. Elmalılı ince bir noktaya dikkat çeker: içki burada “güzel rızık”tan ayrı anılmış, böylece güzel bir şey olmadığı sezdirilmiştir. Kurtubî'nin aktardığına göre çoğunluk ayetteki “seker” kelimesini sarhoş edici içki olarak anlar; Taberî ise helal içecekler olarak yorumlar.`,
      aciklamaAtiflari: [elmalili('a4'), atif('tefsir', 'ibn-kesir-16-67-mubahlik-sonra-tahrim'), atif('tefsir', 'kurtubi-16-67-cumhur-ve-nesih'), atif('tefsir', 'taberi-16-67-diger-gorusler-ve-tercih')],
      inisOlayi: {
        metin:
          `Taberî, İbn Abbas'tan bu ayetin içki haram kılınmadan önce indiğini aktarır. Bu bir iniş olayı değil, ayetin yorumudur; Vâhidî'nin Esbâbü'n-nüzûl'ünde Nahl 67 için kayıt yoktur.`,
        atiflar: [rivayet('taberi-nahl-67-ibn-abbas', 'taberi')],
      },
    },
    {
      ref: '2:219',
      asama: 'Uyarı',
      ozet: 'İçkide büyük günah ve bazı faydalar bulunduğunu, günahının daha büyük olduğunu bildirir.',
      aciklama:
        `Bu ayet içkinin günahının faydasından büyük olduğunu bildirir. İbn Kesîr'e göre ayet kesin yasağa zemin hazırlamıştır; çünkü içkinin zararı akılla ve dinle ilgilidir, faydası bunu karşılamaz. Taberî'nin naklettiğine göre ayet inince bir grup “büyük günah vardır” sözü sebebiyle içkiden uzaklaşmış, bir grup ise “faydalar vardır” sözüne dayanarak içmeyi sürdürmüştür. Müfessirlerin çoğuna göre kesin haramlık Mâide'deki ayetle gelmiştir; Cessâs ve Râzî ise bu ayeti de haramlığın delili sayar.`,
      aciklamaAtiflari: [atif('tefsir', 'ibn-kesir-2-219-hazirlayici-ayet'), atif('tefsir', 'taberi-2-219-yasaktan-once'), atif('tefsir', 'kurtubi-2-219-haram-kildi-mi'), atif('tefsir', 'cessas-2-219-tek-basina-yeterli'), atif('tefsir', 'razi-2-219-tahrime-delalet')],
      inisOlayi: {
        metin:
          'Hz. Ömer\'in “Allah\'ım, içki hakkında bize yeterli bir açıklama yap” diye dua ettiği, bunun üzerine önce bu ayetin, sonra Nisâ 43\'ün, en sonunda Mâide\'deki ayetlerin indiği rivayet edilir. Vâhidî ayrıca Hz. Ömer, Muâz b. Cebel ve ensardan bir grubun “İçki ve kumar hakkında bize fetva ver; çünkü bunlar aklı giderir, malı yok eder” dediklerini ve ayetin bunun üzerine indiğini nakleder.',
        not: 'Hz. Ömer rivayetinin senedinde kopukluk olup olmadığı tartışılmıştır; ayrıntısı hadis kartındadır. Vâhidî ikinci rivayeti senedini vermeden nakleder.',
        hadisler: ['omer-dua-ebu-davud-3670'],
        atiflar: [rivayet('vahidi-bakara-219', 'vahidi')],
      },
    },
    {
      ref: '4:43',
      asama: 'Kısıtlama',
      ozet: 'Sarhoşken namaza yaklaşmayı yasaklar.',
      aciklama:
        `İkinci adımda sarhoş hâlde namaz yasaklandı. Taberî ve İbn Kesîr'in Katâde'den naklettiğine göre bundan sonra namaz vakitleri geldiğinde sarhoşluktan kaçınılırdı. İbn Kesîr burada sarhoşluğun büsbütün yasaklanacağına üstü kapalı bir işaret de bulunabileceğini söyler: günde beş vakit namazla yükümlü olan biri, içki içerse namazı her zaman vaktinde kılamaz. Mücâhid ve Katâde'ye göre bu hüküm, içkinin haram kılınmasıyla neshedilmiştir (yerini yeni hükme bırakmıştır).`,
      aciklamaAtiflari: [atif('tefsir', 'taberi-4-43-yasak-ve-nesih'), atif('tefsir', 'ibn-kesir-4-43-ima-yoluyla')],
      inisOlayi: {
        metin:
          'İçki henüz yasaklanmamışken bir davette içki içildiği, ardından akşam namazında imamın Kâfirûn sûresini karıştırarak okuduğu ve ayetin bunun üzerine indiği rivayet edilir.',
        not: 'Namazı kimin kıldırdığı rivayetlerde farklıdır: Ebû Dâvûd ve Tirmizî rivayetinde Hz. Ali, Taberî\'nin bir rivayetinde Abdurrahman b. Avf\'tır; Vâhidî\'nin naklettiği rivayette ise imamın adı verilmez.',
        hadisler: ['namaz-sarhos-ebu-davud-3671'],
        atiflar: [rivayet('namaz-sarhos-taberi-abdurrahman', 'taberi'), rivayet('vahidi-nisa-43', 'vahidi')],
      },
    },
    {
      ref: '5:90-91',
      asama: 'Kesin yasak',
      ozet: 'İçkiyi “şeytan işi pislik” diye niteler ve “ondan kaçının” diye emreder.',
      aciklama:
        'İçki bu ayetlerle kesin olarak haram kılınmıştır. Ayet içkiyi kumar, dikili taşlar ve fal oklarıyla birlikte anar, “ondan kaçının” diye emreder ve gerekçesini de kendisi söyler: şeytan bunlarla insanların arasına düşmanlık ve kin sokmak, onları Allah\'ı anmaktan ve namazdan alıkoymak ister. Kurtubî “içki bununla haram kılındı” der ve Mâide sûresinin içkiyi haram kılarak indiğinde âlimler arasında görüş ayrılığı bulunmadığını belirtir. Taberî\'ye göre ayetin ulaştığı her yükümlüye bunlardan kaçınmak farzdır.',
      aciklamaAtiflari: [atif('tefsir', 'kurtubi-5-90-ictinab-emri'), atif('tefsir', 'taberi-5-90-rics-ve-ictinab'), atif('tefsir', 'ibn-kesir-5-90-rics-tergib-terhib')],
      inisOlayi: {
        metin:
          'Bu ayetler için birden çok olay nakledilir. Sa\'d b. Ebî Vakkâs, içki içilen bir sofrada çıkan tartışmada yaralandığını ve ayetin bunun üzerine indiğini anlatır. İbn Abbas\'tan gelen bir rivayete göre ayet, sarhoşken birbirine sataşan ve aralarına kin giren ensardan iki kabile hakkında inmiştir. Hz. Ömer\'in duası rivayeti de bu ayetlerle son bulur.',
        not: 'Taberî bu rivayetleri ayrı görüşler olarak sıralar.',
        hadisler: ['sad-kavga-muslim-1748'],
        atiflar: [rivayet('iki-kabile-ibn-abbas-taberi', 'taberi')],
      },
    },
  ],
  hukumAdimlari: [
    {
      dayanak: 'ayet',
      metin:
        `Kurtubî, içkinin adım adım (tedricen) ve birçok olay üzerine haram kılındığını, çünkü insanların ona düşkün olduğunu söyler. İbn Kesîr'in aktardığına göre İbn Ömer, Şa'bî, Mücâhid, Katâde ve başkaları sırayı şöyle verir: önce Bakara 219, sonra Nisâ 43, sonra Mâide'deki ayet.`,
      atiflar: [atif('tefsir', 'kurtubi-5-90-tedric'), atif('tefsir', 'ibn-kesir-2-219-ilk-ayet')],
    },
    {
      dayanak: 'ayet',
      metin:
        `Mâide 90-91 içkiyi kesin olarak haram kıldı. Kurtubî, bu ayetteki yasaklama ve alıkoyma kipinin haram kılmanın en güçlü şekli olduğunu söyler. Cessâs üç ifadeyi ayrı ayrı delil sayar: “şeytan işi pislik (rics)” nitelemesi, “ondan kaçının” emri ve “vazgeçin” anlamındaki “artık vazgeçtiniz mi?” sorusu. Kurtubî, Hz. Ömer'in bu soruya “Vazgeçtik” diye karşılık verdiğini aktarır.`,
      atiflar: [atif('tefsir', 'cessas-5-90-uc-lafiz'), atif('tefsir', 'kurtubi-5-90-ictinab-emri')],
    },
    {
      dayanak: 'hadis',
      metin:
        'Yasak ilan edildiğinde uygulama hemen başladı: Enes b. Mâlik, münâdînin “İçki haram kılınmıştır” diye seslenmesi üzerine evdeki içkinin döküldüğünü ve Medine sokaklarında aktığını anlatır.',
      hadisler: ['enes-dokulen-icki-buhari-2464'],
      atiflar: [],
    },
    {
      dayanak: 'hadis',
      metin: `Sahâbî İbn Abbas, Bakara 219 ve Nisâ 43'ü Mâide'deki ayetin neshettiğini söyler: son söz Mâide'nindir.`,
      hadisler: ['nesh-ibn-abbas-ebu-davud-3672'],
      atiflar: [],
    },
    {
      dayanak: 'icma',
      metin:
        `Üzümden yapılan sarhoş edici içkinin (hamr) azının da çoğunun da haram olduğunda âlimler görüş birliği (icmâ) içindedir. İbn Rüşd, diğer içeceklerin sarhoş eden miktarının haram olduğunda da icmâ bulunduğunu belirtir.`,
      atiflar: [atif('fikih', 'ibn-munzir-hamr-icma'), atif('fikih', 'ibn-abdilber-uzum-hamri-icma'), atif('fikih', 'ibn-rusd-ittifak-ve-ihtilaf'), atif('fikih', 'ibn-kudame-hamr-icma')],
    },
    {
      dayanak: 'hadis',
      metin:
        `Hadisler hükmü üzümle sınırlı bırakmaz: “Sarhoşluk veren her şey hamrdır ve sarhoşluk veren her şey haramdır” ve “Çoğu sarhoşluk veren şeyin azı da haramdır.” Mâlikî, Şâfiî ve Hanbelî kaynakları her sarhoş edici içeceğin azını da haram sayar. Hanefî mezhebinde Ebû Hanîfe'nin bu konudaki görüşü farklıdır; ama İbn Âbidîn'in aktardığına göre fetva, bal, incir ve benzerlerinden yapılan içeceklerin azını da haram sayan İmam Muhammed'in görüşüne göredir.`,
      hadisler: ['her-sarhos-edici-hamrdir-muslim-2003', 'cogu-sarhos-edenin-azi-ebu-davud-3681'],
      atiflar: [atif('fikih', 'ibn-abdilber-kafi-azi-da-haram'), atif('fikih', 'ibn-kudame-her-sarhos-edici'), atif('fikih', 'ibn-rusd-ittifak-ve-ihtilaf'), atif('fikih', 'ibn-abidin-fetva-imam-muhammed')],
    },
    {
      dayanak: 'kiyas',
      metin:
        `Nevevî aynı sonuca kıyasla da varır: ayetin bildirdiği gerekçe (Allah'ı anmaktan ve namazdan alıkoyma) bütün sarhoş edicilerde bulunur, öyleyse hüküm hepsine yürütülmelidir. Hanefî kaynağı el-Hidâye bu kıyası kabul etmez; tartışması Derin bölümündedir.`,
      atiflar: [atif('fikih', 'nevevi-iskar-illeti-kiyas'), atif('fikih', 'hidaye-hukum-tasinmaz')],
    },
  ],
  hikmetler: [
    {
      baslik: 'Neden bir anda değil?',
      metin:
        'Râzî\'nin Kaffâl\'den aktardığına göre insanlar içkiye alışmıştı ve ondan çok yararlanıyordu; bir defada yasaklansaydı bu onlara ağır gelirdi, bu yüzden yasak yumuşak bir sırayla geldi. Kurtubî de yasağın adım adım ve birçok olay üzerine gelmesini insanların içkiye düşkünlüğüyle açıklar.',
      atiflar: [atif('tefsir', 'razi-2-219-dort-ayet-ve-hikmet'), atif('tefsir', 'kurtubi-5-90-tedric')],
    },
    {
      baslik: 'Aklı ve toplumu korumak',
      metin:
        'Mâide 91 yasağın neyi gözettiğini kendisi söyler: şeytan içki ve kumarla insanların arasına düşmanlık ve kin sokmak, onları Allah\'ı anmaktan ve namazdan alıkoymak ister. İbn Kesîr, Nahl 67\'nin akıl sahiplerine seslenerek bitmesinden hareketle, sarhoş edici içeceklerin bu ümmete akıllarını korumak için haram kılındığını söyler; Bakara 219\'daki zararın da akıl ve dinle ilgili olduğunu belirtir.',
      atiflar: [atif('tefsir', 'kurtubi-5-90-ictinab-emri'), atif('tefsir', 'ibn-kesir-16-67-mubahlik-sonra-tahrim'), atif('tefsir', 'ibn-kesir-2-219-hazirlayici-ayet')],
    },
  ],
  itirazlar: [
    {
      itiraz: 'Önce serbest bırakıp sonra yasaklamak bir çelişki, bir fikir değişikliği değil mi?',
      cevap:
        `Hayır; kaynaklar bunu bilinçli bir sıralama olarak anlatır. Râzî'nin Kaffâl'den aktardığı açıklama şudur: Allah, insanların içkiye alıştığını ve bir defada yasaklansa bunun onlara ağır geleceğini biliyordu; bu yüzden yasağı yumuşak bir sırayla getirdi. Adımların yönü de hep aynıdır: Bakara 219 günahının faydasından büyük olduğunu bildirir, Nisâ 43 sarhoşken namazı yasaklar, Mâide 90-91 kesin olarak haram kılar. İbn Kesîr'e göre Bakara 219 kesin yasağa zemin hazırlayan ayettir. İbn Abbas da önceki iki ayeti Mâide'deki ayetin neshettiğini, yani hükmünü kaldırdığını söyler.\n\n“Önce serbestti” ifadesinde ise âlimler birleşmez: İbn Kesîr yasaktan önce içkinin mubah olduğunu söyler, Cessâs ve Râzî Bakara 219'u zaten haramlığın delili sayar, Taberî'ye göre Nahl 67 içkiden hiç söz etmez.`,
      hadisler: ['nesh-ibn-abbas-ebu-davud-3672'],
      atiflar: [atif('tefsir', 'razi-2-219-dort-ayet-ve-hikmet'), atif('tefsir', 'ibn-kesir-2-219-hazirlayici-ayet'), atif('tefsir', 'ibn-kesir-16-67-mubahlik-sonra-tahrim'), atif('tefsir', 'cessas-2-219-tek-basina-yeterli'), atif('tefsir', 'razi-2-219-tahrime-delalet'), atif('tefsir', 'taberi-16-67-diger-gorusler-ve-tercih')],
    },
    {
      itiraz: 'Ayette “haram kılındı” denmiyor, yalnızca “ondan kaçının” deniyor. O hâlde içki gerçekten haram mı?',
      cevap:
        'Evet, haramdır; müfessirlere göre bu ifade daha hafif değil, daha güçlüdür. Kurtubî\'ye göre ölü hayvan, kan ve domuz etinin haramlığı haber kipiyle, içkininki ise yasaklama ve alıkoyma kipiyle gelmiştir; bu, haram kılmanın en güçlü ve en pekiştirilmiş şeklidir. Cessâs üç ifadeyi ayrı ayrı delil sayar: “şeytan işi pislik” nitelemesi ancak yasak olan için kullanılır, “ondan kaçının” kaçınmayı zorunlu kılan bir emirdir, “artık vazgeçtiniz mi?” ise “vazgeçin” demektir. Buna, üzümden yapılan içkinin azının da çoğunun da haram olduğu konusundaki icmâ eklenir.',
      atiflar: [atif('tefsir', 'kurtubi-5-90-ictinab-emri'), atif('tefsir', 'cessas-5-90-uc-lafiz'), atif('fikih', 'ibn-munzir-hamr-icma')],
    },
  ],
  bolumler: [
    {
      baslik: "Nahl 67 bu sıranın ilk adımı mı?",
      katman: 'derin',
      metin:
        `Nahl 67'nin sıradaki yeri tartışmalıdır. Onu başa koyan dört adımlı anlatım Râzî'de “dediler ki” kaydıyla ve senetsiz geçer; Elmalılı da Bakara 219 tefsirinde aynı dört ayetli sırayı verir. Buna karşılık taradığımız sayfalarda Taberî, İbn Kesîr ve Kurtubî sıralamayı Bakara 219 ile başlatır. Şa'bî'den nakledilen “içki hakkında dört ayet indi” sözü ise farklı bir sıra verir: Bakara 219, sonra Nahl 67, sonra Mâide'nin iki ayeti.\n\nAyetteki “seker” kelimesinin anlamı da tartışılmıştır. Kurtubî'nin aktardığına göre çoğunluk onu sarhoş edici içki olarak anlar; İbn Kesîr de ayetin, içkinin yasaklanmadan önce mubah olduğunu gösterdiğini söyler. Taberî ise “seker”in hurma ve üzümden elde edilen helal içecekler olduğu görüşünü tercih eder; ona göre ayet içkiden söz etmez ve neshedilmiş de değildir. Bu yüzden Nahl 67'yi yasağın “ilk adımı” saymak herkesin paylaştığı bir görüş değildir.`,
      atiflar: [atif('tefsir', 'razi-2-219-dort-ayet-ve-hikmet'), elmalili('a1'), atif('tefsir', 'taberi-2-219-sabi-dort-ayet'), atif('tefsir', 'kurtubi-16-67-cumhur-ve-nesih'), atif('tefsir', 'ibn-kesir-16-67-mubahlik-sonra-tahrim'), atif('tefsir', 'taberi-16-67-diger-gorusler-ve-tercih')],
    },
    {
      baslik: 'Nisâ 43 neshedildi mi?',
      katman: 'derin',
      metin:
        `Mücâhid ve Katâde, Nisâ 43'teki hükmün içkinin haram kılınmasıyla neshedildiğini söyler. Kurtubî başka görüşleri de aktarır: İbn Abbas'a göre ayet Mâide 6 ile neshedilmiştir; Dahhâk ise ayetteki sarhoşluğu uyku sersemliği olarak yorumlar ve bu yoruma göre nesih yoktur.`,
      atiflar: [atif('tefsir', 'taberi-4-43-yasak-ve-nesih'), atif('tefsir', 'kurtubi-4-43-nesih-ihtilafi')],
    },
    {
      baslik: 'Hüküm diğer içeceklere kıyasla mı taşınır?',
      katman: 'derin',
      metin:
        `Nevevî, ayetin bildirdiği gerekçenin bütün sarhoş edicilerde bulunduğunu, bu yüzden hükmün hepsine yürütülmesi gerektiğini söyler. Hanefî kaynağı el-Hidâye bu genellemeye karşı çıkar: hamrın haramlığı bir illete (gerekçeye) bağlanmaz, dolayısıyla hüküm diğerlerine geçmez. İbn Kayyim ise “Her sarhoş edici hamrdır” hadisi varken kıyasa gerek olmadığını savunur.`,
      atiflar: [atif('fikih', 'nevevi-iskar-illeti-kiyas'), atif('fikih', 'hidaye-hukum-tasinmaz'), atif('fikih', 'ibn-kayyim-nas-yeter')],
    },
  ],
  tefsirler: [
    {
      mufessir: 'Taberî (ö. h. 310) · Câmiu\'l-beyân',
      ozet:
        'Bakara 219\'un içki ve kumar yasağından önce indiğine dair haberlerin birbirini destekleyecek kadar çok olduğunu söyler; ona göre ayetteki “günah”, yasaktan sonraki günah değil, içkinin yol açtığı kötülüklerdir. Nisâ 43\'ü, içki haram kılınmadan önce sarhoşken namaza yaklaşmaya getirilen bir yasak olarak yorumlar. Mâide 90\'da Allah\'ın bu şeylere “rics” adını verdiğini ve onlardan kaçınmayı emrettiğini, bunun her yükümlüye farz olduğunu belirtir. Nahl 67\'deki “seker”i ise helal içecekler olarak anlar.',
      atiflar: [atif('tefsir', 'taberi-2-219-yasaktan-once'), atif('tefsir', 'taberi-4-43-yasak-ve-nesih'), atif('tefsir', 'taberi-5-90-rics-ve-ictinab'), atif('tefsir', 'taberi-16-67-diger-gorusler-ve-tercih')],
    },
    {
      mufessir: 'İbn Kesîr (ö. h. 774) · Tefsîru\'l-Kur\'âni\'l-azîm',
      ozet:
        'Bakara 219\'u kesin yasağa zemin hazırlayan, hükmü açıkça söylemeyip ima eden ayet olarak görür; haramlığın açık ifadesinin Mâide sûresinde indiğini söyler. Hz. Ömer\'in duası rivayetini aktarır ve senedi hakkındaki farklı değerlendirmeleri de kaydeder. Mâide 90-91\'de “umulur ki kurtuluşa erersiniz” sözünü özendirme, ardından gelen ayeti ise tehdit ve sakındırma olarak açıklar.',
      atiflar: [atif('tefsir', 'ibn-kesir-2-219-hazirlayici-ayet'), atif('tefsir', 'ibn-kesir-2-219-omer-duasi'), atif('tefsir', 'ibn-kesir-5-90-rics-tergib-terhib')],
    },
    {
      mufessir: 'Kurtubî (ö. h. 671) · el-Câmi\' li-ahkâmi\'l-Kur\'ân',
      ozet:
        'Yasağın üç adımını sırasıyla anlatır: Bakara 219 inince bazıları “içinde büyük günah olan şeye ihtiyacımız yok” diyerek içkiyi bırakmış, bazıları bırakmamıştır; Nisâ 43 inince bazıları “bizi namazdan alıkoyan şeye ihtiyacımız yok” deyip bırakmış, bazıları namaz vakitleri dışında içmiştir; sonunda Mâide\'deki ayet inmiş ve içki haram olmuştur. Bakara 219\'un içkiyi haram kılıp kılmadığı tartışmasını da aktarır ve müfessirlerin çoğunun “haramlık Mâide ayetinden bilinir” görüşünde olduğunu belirtir.',
      atiflar: [atif('tefsir', 'kurtubi-5-90-tedric'), atif('tefsir', 'kurtubi-2-219-haram-kildi-mi')],
    },
    {
      mufessir: 'Cessâs (ö. h. 370) · Ahkâmü\'l-Kur\'ân',
      ozet:
        'Hanefî bir âlim olan Cessâs çoğunluktan ayrılır: Bakara 219\'un tek başına içkinin haramlığını gerektirdiğini, başka ayet gelmeseydi bile yeteceğini savunur; çünkü ayet içkide büyük günah olduğunu bildirmiştir ve günah, A\'râf 33\'te haram kılınmıştır. Mâide 90-91\'i ise yoruma yer bırakmayan ayetler olarak niteler.',
      atiflar: [atif('tefsir', 'cessas-2-219-tek-basina-yeterli'), atif('tefsir', 'cessas-5-90-uc-lafiz')],
    },
    {
      mufessir: 'Fahreddin er-Râzî (ö. h. 606) · Mefâtîhu\'l-gayb',
      ozet:
        'Dört ayetli sıralamayı “dediler ki” diyerek aktarır: Mekke\'de Nahl 67, ardından Bakara 219, Nisâ 43 ve Mâide\'deki ayetler. Kaffâl\'den, yasağın bu sırayla gelmesinin hikmetini nakleder: insanlar içkiye alışkındı, bir defada yasaklansaydı bu onlara ağır gelirdi. Kendi görüşü ise Bakara 219\'un içkinin haramlığına delalet ettiğidir.',
      atiflar: [atif('tefsir', 'razi-2-219-dort-ayet-ve-hikmet'), atif('tefsir', 'razi-2-219-tahrime-delalet')],
    },
    {
      mufessir: 'Elmalılı Muhammed Hamdi Yazır (ö. 1942) · Hak Dini Kur\'an Dili',
      ozet:
        'Türkçe yazılmış bu tefsir, yasağın adım adım geldiğini ve bu konuda derece derece dört ayet indiğini söyler. Önce Mekke\'de Nahl 67 inmiştir; o sırada Müslümanlar da içer, Hz. Peygamber bir şey demezdi. Elmalılı\'ya göre ilk yasaklama Bakara 219 ile başlamıştır; yasak anlamı açık olmakla birlikte caiz görme ihtimali de büsbütün kalkmamıştır. Nisâ 43\'ten sonra içenler çok azalmış, Mâide\'deki ayetlerle içkinin haramlığı son derece pekiştirilmiştir. Nahl 67 için, içkinin “güzel rızık”tan ayrı anılmasının onun güzel bir şey olmadığını sezdirdiğini belirtir. Mâide 90\'da haramlığın birkaç yönden pekiştirildiğini sayar: içkinin dikili taşlar ve fal oklarıyla birlikte anılması, “rics” diye adlandırılması, kaçınmanın emredilmesi ve kurtuluş ümidinin buna bağlanması. Dikkat: Mâide 90 tefsirinde bu ayeti “üçüncü ve son” ayet sayar; birinci olarak Nisâ\'daki, ikinci olarak Bakara\'daki ayeti anar. Bu ifade, Bakara 219 tefsirindeki dört ayetli sıralamayla örtüşmez.',
      atiflar: [elmalili('a1'), elmalili('a2'), elmalili('a4'), elmalili('d1'), elmalili('a3')],
    },
  ],
  gorusAyriligi: {
    metin:
      'Dört mezhep, üzümden yapılan sarhoş edici içkinin azının da çoğunun da haram olduğunda ve her içeceğin sarhoş eden miktarının haram olduğunda birleşir. Ayrılık, üzüm dışındaki içeceklerin sarhoş etmeyen az miktarındadır. İbn Rüşd\'ün aktardığına göre Hicaz fakihlerinin ve hadisçilerin çoğu bunların azını da haram sayar; aralarında Ebû Hanîfe\'nin de bulunduğu Iraklı âlimler ise bu içeceklerde haram olanın içeceğin kendisi değil, sarhoşluk olduğunu söylemiştir. İbn Kudâme de üzerinde icmâ edilenin kabarıp köpüğünü atan üzüm suyu olduğunu, diğer içeceklerde görüş ayrılığı bulunduğunu belirtir. Hanefî mezhebinin kendi kaynakları bu genel aktarımdan daha ayrıntılıdır.',
    atiflar: [atif('fikih', 'ibn-rusd-ittifak-ve-ihtilaf'), atif('fikih', 'ibn-kudame-hamr-icma')],
  },
  mezhepler: [
    {
      mezhep: 'hanefi',
      gorus:
        'Hamr, kaynayıp keskinleşen ve köpüğünü atan çiğ üzüm suyudur; azı da çoğu da haramdır. el-Hidâye bunun yanında üç içeceği daha haram sayar: üçte ikisinden azı gidinceye kadar pişirilen üzüm suyu, hurma şırası ve keskinleşen kuru üzüm şırası. Üçte ikisi gidinceye kadar pişirilen üzüm suyu (müselles) ise Ebû Hanîfe ve Ebû Yûsuf\'a göre, eğlence amacı taşımadıkça ve sarhoş edecek kadar içilmedikçe helaldir; İmam Muhammed\'den farklı rivayetler gelmiştir. İbn Âbidîn\'in aktardığına göre mezhepte fetva, bal, incir ve benzerlerinden yapılan içeceklerin azını da çoğunu da haram sayan İmam Muhammed\'in görüşüne göredir.',
      atiflar: [atif('fikih', 'hidaye-haram-dort-icecek'), atif('fikih', 'hidaye-muselles-ihtilafi'), atif('fikih', 'ibn-abidin-fetva-imam-muhammed')],
    },
    {
      mezhep: 'maliki',
      gorus:
        'Mâlik\'e göre içeceklerden hangisi sarhoş ederse o hamrdır; buğdaydan, arpadan veya başka bir şeyden yapılmış olması fark etmez. İbn Abdülber\'in ifadesiyle çoğu sarhoş eden her içeceğin azı da haramdır.',
      atiflar: [atif('fikih', 'mudevvene-sarhos-eden-hamrdir'), atif('fikih', 'ibn-abdilber-kafi-azi-da-haram')],
    },
    {
      mezhep: 'safii',
      gorus:
        'Çoğu sarhoş eden her içeceğin azı da haramdır ve içene had uygulanır. Nevevî\'ye göre diğer sarhoş edici içecekler haramlıkta ve had cezasında üzüm hamrı gibidir. Mezhep âlimlerinin çoğu ise bu içeceklere “hamr” adının verilmeyeceği görüşündedir.',
      atiflar: [atif('fikih', 'minhac-cogu-sarhos-edenin-azi'), atif('fikih', 'ravza-diger-sarhos-ediciler')],
    },
    {
      mezhep: 'hanbeli',
      gorus: 'İbn Kudâme\'ye göre her sarhoş edici haramdır, azı da çoğu da; hamrdır ve haramlıkta, had cezasında hükmü üzüm suyunun hükmüdür.',
      atiflar: [atif('fikih', 'ibn-kudame-her-sarhos-edici')],
    },
  ],
};

// ---------------------------------------------------------------- ÇIKTI
const NOT = '# Bu içerik İNCELEMEDEDİR. Kaynaklarıyla karşılaştırılıp onaylanmadan "durum: onayli" yapılmamalıdır.\n';
dosyalariYaz(KOK, {
  // Eser künyeleri ortaktır: var olan dosyanın üzerine yazılmaz.
  ...Object.fromEntries(
    Object.entries(kaynaklar)
      .filter(([id]) => !existsSync(join(KOK, `src/content/kaynaklar/${id}.yaml`)))
      .map(([id, k]) => [`src/content/kaynaklar/${id}.yaml`, yaz(k, 0) + '\n'])
  ),
  'src/content/konular/icki-yasagi.md': `---\n${NOT}${yaz(konu, 0)}\n---\n`,
  ...Object.fromEntries(Object.entries(hadisler).map(([id, h]) => [`src/content/hadisler/${id}.yaml`, NOT + yaz(h, 0) + '\n'])),
});
