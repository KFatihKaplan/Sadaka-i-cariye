// MEZHEPLER KONUSUNU ÜRETEN BETİK
// Türkçe metinler burada yazılıdır. Arapça alıntılar, yer ve adresler alintilar.json'dan gelir
// (ayikla.mjs onları indirilen sayfalardan kopyalar). DİKKAT: konu dosyasının ÜZERİNE YAZAR.
// Çalıştırmak için: node arastirma/mezhepler/uret.mjs --yaz

import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { dosyalariYaz, temizle, yamlYaz as yaz } from '../../scripts/lib/icerik-yaz.mjs';

const BURASI = dirname(fileURLToPath(import.meta.url));
const KOK = join(BURASI, '..', '..');
const { kayitlar } = JSON.parse(readFileSync(join(BURASI, 'alintilar.json'), 'utf8'));
const bul = (id) => {
  const k = kayitlar.find((x) => x.id === id);
  if (!k) throw new Error(`Alıntı yok: ${id}`);
  return k;
};
const atif = (id) => {
  const k = bul(id);
  return { kaynak: k.eser, yer: k.yer, url: k.url, alinti: temizle(k.ozgun_metin) };
};
const a = (...idler) => idler.map(atif);

// ---------------------------------------------------------------- YENİ KAYNAKLAR
const kaynaklar = {
  'el-umm': { yazar: 'Şâfiî', vefat: 'h. 204', eser: 'el-Ümm', baski: 'Dârü\'l-Fikr, Beyrut, 2. baskı, 1403/1983, 8 cilt', url: 'https://shamela.ws/book/1655', tur: 'fikih' },
  'er-risale': { yazar: 'Şâfiî', vefat: 'h. 204', eser: 'er-Risâle', baski: 'thk. Ahmed Muhammed Şâkir, Mustafa el-Bâbî el-Halebî, Mısır, 1. baskı, 1357/1938', url: 'https://shamela.ws/book/8180', tur: 'usul' },
  'el-insaf-dihlevi': { yazar: 'Şah Veliyyullah ed-Dihlevî', vefat: 'h. 1176', eser: 'el-İnsâf fî beyâni esbâbi\'l-ihtilâf', baski: 'thk. Abdülfettâh Ebû Gudde, Dârü\'n-Nefâis, Beyrut, 2. baskı, 1404', url: 'https://shamela.ws/book/422', tur: 'usul' },
  'el-intika': { yazar: 'İbn Abdülber', vefat: 'h. 463', eser: 'el-İntikâ fî fezâili\'s-selâseti\'l-eimmeti\'l-fukahâ', baski: 'Mektebetü\'l-Kudsî, Kahire, 1350 (tıpkıbasım: Dârü\'l-Kütübi\'l-İlmiyye, Beyrut)', url: 'https://shamela.ws/book/6733', tur: 'tarih' },
  'camiu-beyanil-ilm': { yazar: 'İbn Abdülber', vefat: 'h. 463', eser: 'Câmiu beyâni\'l-ilm ve fazlih', baski: 'thk. Ebü\'l-Eşbâl ez-Züheyrî, Dâru İbni\'l-Cevzî, 1. baskı, 1414/1994, 2 cilt', url: 'https://shamela.ws/book/22367', tur: 'usul' },
  'mecmuul-fetava': { yazar: 'İbn Teymiyye', vefat: 'h. 728', eser: 'Mecmûu\'l-fetâvâ (c. 20: Ref\'u\'l-melâm ani\'l-eimmeti\'l-a\'lâm)', baski: 'der. Abdurrahman b. Muhammed b. Kâsım, Kral Fehd Mushaf Matbaası, Medine, 1425/2004', url: 'https://shamela.ws/book/7289', tur: 'fikih' },
  'silsile-daife': { yazar: 'Muhammed Nâsırüddin el-Elbânî', vefat: 'h. 1420', eser: 'Silsiletü\'l-ehâdîsi\'d-daîfe ve\'l-mevdûa', baski: 'Mektebetü\'l-Maârif, Riyad', url: 'https://shamela.ws/book/12762', tur: 'hadis' },
  'el-makasidul-hasene': { yazar: 'Sehâvî', vefat: 'h. 902', eser: 'el-Makâsıdü\'l-hasene', baski: 'thk. Muhammed Osman el-Huşt, Dârü\'l-Kitâbi\'l-Arabî', url: 'https://shamela.ws/book/23177', tur: 'hadis' },
};

// ---------------------------------------------------------------- HADİSLER
const hadis = (alinti, alan) => ({ durum: 'incelemede', ...alan, url: bul(alinti).url, ceviriTuru: 'editor-meali', arapca: temizle(bul(alinti).ozgun_metin) });
const BUHARI_NO = 'Sultâniyye baskısı (Muhammed Fuâd Abdülbâkî numaraları)';
const hadisler = {
  'beni-kurayza-ikindi-buhari-946': hadis('buhari-946', {
    kaynak: 'buhari', numara: '946', numaralandirma: BUHARI_NO, bolum: 'Korku namazı', ravi: 'Abdullah b. Ömer',
    sihhat: 'sahih', hukmuVeren: "Buhârî'nin Sahîh'inde yer alır",
    digerKaynaklar: ['Buhârî 4119', 'Müslim 1770 (c. 3, s. 1391)'],
    not: 'Müslim\'in rivayetinde “ikindi” yerine “öğle” geçer; olayın anlatımı aynıdır.',
    ceviri: 'Hz. Peygamber, Ahzâb\'dan (Hendek savaşından) dönünce bize şöyle dedi: “Hiç kimse ikindiyi Benî Kurayza yurdundan başka yerde kılmasın.” Bir kısmı yoldayken ikindi vakti girdi. Bazıları “Oraya varmadan kılmayız” dedi. Bazıları da “Hayır, kılarız; bizden istenen bu değildi” dedi. Durum Hz. Peygamber\'e anlatılınca onların hiçbirini azarlamadı.',
  }),
  'ictihad-iki-ecir-buhari-7352': hadis('buhari-7352', {
    kaynak: 'buhari', numara: '7352', numaralandirma: BUHARI_NO, bolum: 'Kitap ve Sünnete sarılmak', ravi: 'Amr b. el-Âs',
    sihhat: 'sahih', hukmuVeren: "Buhârî'nin Sahîh'inde yer alır",
    digerKaynaklar: ['Müslim 1716 (c. 3, s. 1342)'],
    not: 'Hadis hâkim (hüküm veren kişi) hakkındadır. Müslim baskısının dipnotunda, bunun hüküm vermeye ehil âlim hakkında olduğunda icmâ bulunduğu, ehil olmayanın ise isabet etse bile günahkâr olacağı aktarılır.',
    ceviri: 'Hâkim hüküm verirken bütün gücüyle doğruyu arar (ictihad eder) ve isabet ederse ona iki ecir vardır. Hüküm verirken ictihad eder ve yanılırsa ona bir ecir vardır.',
  }),
  'percem-meshi-muslim-274': hadis('muslim-274', {
    kaynak: 'muslim', numara: '274', numaralandirma: 'Muhammed Fuâd Abdülbâkî', bolum: 'Temizlik; perçem ve sarık üzerine mesh', ravi: 'Mugîre b. Şu\'be',
    sihhat: 'sahih', hukmuVeren: "Müslim'in Sahîh'inde yer alır",
    ceviri: 'Hz. Peygamber abdest aldı; perçemini (başının ön kısmını), sarığını ve mestlerini meshetti.',
  }),
  'ayak-durtme-buhari-382': hadis('buhari-382', {
    kaynak: 'buhari', numara: '382', numaralandirma: BUHARI_NO, bolum: 'Namaz; döşek üzerinde namaz', ravi: 'Hz. Âişe',
    sihhat: 'sahih', hukmuVeren: "Buhârî'nin Sahîh'inde yer alır",
    ceviri: 'Resûlullah\'ın önünde uyurdum, ayaklarım onun kıblesi yönünde olurdu. Secdeye varınca bana dokunurdu, ayaklarımı çekerdim; kalkınca yeniden uzatırdım. O günlerde evlerde kandil yoktu.',
  }),
};

// ---------------------------------------------------------------- GÖRSEL
const ESER_ADI = {
  'el-hidaye': 'el-Hidâye', 'el-umm': 'el-Ümm', 'el-mudevvene': 'el-Müdevvene', 'el-mugni': 'el-Muğnî', 'el-kafi': 'el-Kâfî',
  cessas: "Cessâs, Ahkâmü'l-Kur'ân", 'bidayetul-muctehid': "Bidâyetü'l-müctehid", 'er-risale': 'er-Risâle',
};
const g = (...idler) => idler.map((id) => { const k = bul(id); return { ad: `${ESER_ADI[k.eser]}, ${k.yer}`, url: k.url }; });
const gorselVeri = {
  baslik: 'Aynı ayet, farklı usul: bir hükmün dalları',
  uyari: 'Bu ağaç mezheplerin nasıl düşündüğünü gösterir; fetva değildir. Mezheplerin içinde de farklı görüşler vardır.',
  mezhepler: [{ id: 'hanefi', ad: 'Hanefî' }, { id: 'maliki', ad: 'Mâlikî' }, { id: 'safii', ad: 'Şâfiî' }, { id: 'hanbeli', ad: 'Hanbelî' }],
  meseleler: [
    {
      id: 'mesh', ad: 'Baş meshi', ayet: 'Mâide 6', ayetHedef: '#ayet-5-6',
      delil: 'Abdest ayeti başın meshedilmesini (ıslak elle silinmesini) emreder.',
      ortak: 'Başın meshedilmesinin farz olduğunda âlimler birleşir.',
      soru: 'Peki ayet başın ne kadarını kastediyor?',
      dallar: [
        { okuma: 'Ayet başın bütününü anlatır.', usul: 'Mâlikî okuyuşta “bâ” harfi anlamı pekiştirir. İbn Kudâme\'ye göre ise bitiştirme bildirir; Hz. Peygamber\'in başının tamamını meshetmesi de ayeti açıklar.', sonuc: 'Başın tamamı meshedilir.', mezhepler: ['maliki', 'hanbeli'], not: 'Hanbelî mezhebinde Ahmed b. Hanbel\'den öne çıkan görüş erkek için böyledir; kadının başının önünü meshetmesi yeter.', kaynaklar: g('mudevvene-mesh', 'mugni-mesh-rivayet', 'bidaye-mesh-ba') },
        { okuma: 'Başının bir kısmını mesheden de “başını meshetmiş” olur.', usul: 'Sözün en açık anlamı alınır; sünnet de tamamının şart olmadığını gösterir.', sonuc: 'Az bir miktar bile yeter.', mezhepler: ['safii'], kaynaklar: g('umm-mesh') },
        { okuma: 'Ayet miktarı kapalı (mücmel) bırakmıştır.', usul: 'Kapalı sözü hadis açıklar: Hz. Peygamber perçemini meshetmiştir.', sonuc: 'Perçem kadarı, yani başın dörtte biri meshedilir.', mezhepler: ['hanefi'], kaynaklar: g('hidaye-mesh') },
      ],
    },
    {
      id: 'dokunma', ad: 'Eşe dokunmak', ayet: 'Mâide 6', ayetHedef: '#ayet-5-6',
      delil: 'Ayet, su bulunamadığında teyemmümü gerektiren hâller arasında kadınlara dokunmayı (lems) da anar.',
      ortak: 'Arapçada bu kelime hem elle dokunma hem de cinsel birleşme için kullanılır.',
      soru: 'Peki burada hangisi kastediliyor?',
      dallar: [
        { okuma: 'Kelime burada cinsel birleşmenin kapalı anlatımıdır.', usul: 'Ayetteki kalıp iki kişinin karşılıklı fiilini anlatır; sahâbeden Hz. Ali ve İbn Abbas da böyle anlamıştır.', sonuc: 'Yalnızca dokunmak abdesti bozmaz.', mezhepler: ['hanefi'], kaynaklar: g('cessas-lems-ihtilaf', 'cessas-lems-kiraat', 'bidaye-lems-hanefi') },
        { okuma: 'Kelime tenin tene değmesidir.', usul: 'Ayette tuvaletten gelmenin yanında ve cünüplükten ayrı anılmıştır; öyleyse abdesti gerektiren bir dokunmadır.', sonuc: 'Arada engel yoksa, istek olsun olmasın abdest gerekir.', mezhepler: ['safii'], kaynaklar: g('umm-lems-delil', 'umm-lems-hukum') },
        { okuma: 'Kelime dokunmadır, ama her dokunma değil.', usul: 'Hz. Peygamber namazda eşine dokunmuş, namazına devam etmiştir; bu hadis ayetin kapsamını daraltır.', sonuc: 'Haz veya istekle dokunmak abdesti bozar, sıradan dokunuş bozmaz.', mezhepler: ['maliki', 'hanbeli'], kaynaklar: g('mudevvene-lems', 'mugni-lems-meshur', 'bidaye-lems-lezzet') },
      ],
    },
    {
      id: 'kuru', ad: 'Boşanma sonrası bekleme', ayet: 'Bakara 228', ayetHedef: '#ayet-2-228',
      delil: 'Boşanan kadın, yeniden evlenmeden önce “üç kurû” bekler (iddet).',
      ortak: 'Arapçada “kur” kelimesi hem âdet dönemi hem de iki âdet arasındaki temizlik için kullanılır.',
      soru: 'Peki sayılacak olan hangisi?',
      dallar: [
        { okuma: 'Kur, temizlik dönemidir.', usul: 'Hz. Âişe, Zeyd b. Sâbit ve İbn Ömer böyle anlamıştır. Hadis de boşamanın temizlik döneminde yapılmasını ister; bekleme buna bitişik başlamalıdır.', sonuc: 'Üç temizlik sayılır; üçüncü âdetin başlamasıyla bekleme biter.', mezhepler: ['maliki', 'safii'], kaynaklar: g('risale-kuru-sahabe', 'kafi-kuru', 'bidaye-kuru-hadis', 'bidaye-kuru-fark') },
        { okuma: 'Kur, âdet dönemidir.', usul: '“Üç” tam sayı ister; beklemenin amacı olan gebelik olmadığının anlaşılması da âdetle bilinir.', sonuc: 'Üç âdet sayılır; üçüncü âdet tamamlanmadan bekleme bitmez.', mezhepler: ['hanefi', 'hanbeli'], not: 'Ahmed b. Hanbel\'den iki görüş de nakledilir; İbn Kudâme, “Kâdî” diye andığı âlimin bunu sahih rivayet saydığını aktarır.', kaynaklar: g('hidaye-kuru', 'mugni-kuru', 'bidaye-kuru-fark') },
      ],
    },
  ],
};

// ---------------------------------------------------------------- KONU
const konu = {
  baslik: 'Mezhepler neden çıktı?',
  soru: 'Kur\'an bir, Peygamber bir; mezhepler neden çıktı?',
  bolum: 'sorular',
  durum: 'incelemede',
  sira: 7,
  kisaCevap:
    'Dört Sünnî fıkıh mezhebi ayrı din değil, aynı Kur\'an\'ı ve aynı sünneti anlamanın dört yoludur. Farklı anlama daha Hz. Peygamber hayattayken başladı: Sahâbe onun bir sözünü iki türlü anladı, o iki tarafı da azarlamadı. Sonra sahâbe şehirlere dağıldı, her şehirde bir ilim geleneği doğdu. Âlimler çok anlamlı kelimeleri ve kendilerine ulaşan hadisleri farklı kurallarla (usul) değerlendirdi. Bu yüzden abdestte başı meshetmenin farz olduğunda birleşir, ne kadarının yeteceğinde ayrılırlar.',
  gorsel: { tur: 'ozel', bilesen: 'MezhepAgaci', ad: 'Dallanan delil ağacı', veri: gorselVeri },
  dayanaklar: ['ayet', 'hadis', 'akil'],
  etiketler: ['mezhep', 'usul', 'ictihad', 'ihtilaf', 'abdest'],
  ilgili: ['teyemmum', 'hadis-cesitleri', 'icki-yasagi'],
  terimler: ['mezhep', 'usul-i-fikih', 'ictihad', 'mucmel', 'musterek-lafiz', 'mursel', 'kiyas'],
  ayetler: [
    {
      ref: '5:6',
      asama: 'Örnek 1 ve 2',
      ozet: 'Abdesti emreder; “başınızı” ve “dokunma” ifadeleri iki ayrı görüş ayrılığının kaynağıdır.',
      aciklama:
        'Tek ayetten iki farklı tartışma çıkmıştır. Birincisi başın ne kadarının meshedileceğidir: İbn Rüşd\'e göre sebep, ayetteki “bâ” harfinin Arapçada birden çok işlev görmesidir. İkincisi “dokunma” (lems) kelimesidir: Araplar onu bazen elle dokunma, bazen de cinsel birleşmenin kapalı anlatımı olarak kullanır. Yukarıdaki ağaçta her iki kelimenin hangi sonuçlara götürdüğünü izleyebilirsin.',
      aciklamaAtiflari: a('bidaye-mesh-sebep', 'bidaye-lems-sebep'),
    },
    {
      ref: '2:228',
      asama: 'Örnek 3',
      ozet: 'Boşanan kadının “üç kurû” beklemesini emreder; “kur” iki zıt anlama gelir.',
      aciklama:
        'İbn Rüşd, “kur” kelimesinin Arapçada hem kanama hem temizlik dönemi için aynı ölçüde kullanıldığını söyler. Ayrılık mezheplerle başlamamıştır; Şâfiî bunu sahâbe arasındaki ihtilafa örnek verir: Hz. Âişe, Zeyd b. Sâbit ve İbn Ömer “temizlik”, sahâbeden başka bir grup “âdet” demiştir. Fark uygulamada görülür: birinci görüşte bekleme üçüncü âdetin başlamasıyla, ikincisinde üçüncü âdetin tamamlanmasıyla biter.',
      aciklamaAtiflari: a('bidaye-kuru-sebep', 'risale-kuru-sahabe', 'bidaye-kuru-hadis', 'bidaye-kuru-fark'),
    },
    {
      ref: '3:105',
      asama: 'Ölçü',
      ozet: 'Açık deliller geldikten sonra ayrılığa düşenleri kınar.',
      aciklama:
        'Şâfiî bu ayette yasaklanan ayrılığın ölçüsünü bulur: kınanan, açık delil geldikten sonraki ayrılıktır. Yoruma açık yerde âlimin ictihad etmesi, yani delile bakarak bütün gücüyle doğruyu araması bundan farklıdır.',
      aciklamaAtiflari: a('risale-ayet-delili'),
    },
  ],
  adimlarBasligi: 'Delil: farklı anlayışa yer olduğu nereden biliniyor?',
  hukumAdimlari: [
    { dayanak: 'hadis', metin: 'Daha Hz. Peygamber hayattayken aynı söz iki türlü anlaşıldı. “İkindiyi Benî Kurayza\'da kılın” sözünü bir grup kelimesi kelimesine uyguladı, bir grup “Bizden istenen bu değildi” deyip vakit girince yolda kıldı. Hz. Peygamber iki tarafı da azarlamadı.', hadisler: ['beni-kurayza-ikindi-buhari-946'], atiflar: [] },
    { dayanak: 'hadis', metin: 'Doğruyu bulmak için gereken çabayı gösteren ehil kişi yanılsa bile ecir alır. Hadis hâkim hakkındadır; Şâfiî onu ictihadın geneli için delil getirir.', hadisler: ['ictihad-iki-ecir-buhari-7352'], atiflar: a('risale-amr') },
    { dayanak: 'ayet', metin: 'Bazı ayetlerin sözü birden çok anlama elverir. Bakara 228\'deki “kur” ve Mâide 6\'daki “dokunma” kelimeleri böyledir. İbn Rüşd, ihtilafın altı ana sebebinden biri olarak kelimelerin birden çok anlam taşımasını sayar ve “kur”u örnek verir.', atiflar: a('bidaye-istirak') },
    { dayanak: 'akil', metin: 'Şâfiî buradan iki tür ihtilaf çıkarır. Allah\'ın kitabında veya Peygamberinin dilinde açıkça belirtilmiş konuda, bunu bilen için ihtilaf helal değildir. Yoruma açık olan veya kıyasla ulaşılan konuda ise farklı sonuca varmak, birincisi gibi yasak değildir.', atiflar: a('risale-iki-ihtilaf') },
  ],
  bolumler: [
    {
      baslik: 'Aynı delil neden farklı sonuca götürür?',
      katman: 'aciklama',
      metin:
        'Usul, delilden hükme giderken izlenen kurallar bütünüdür. İki âlim aynı ayeti okur; ama “Kelimenin ilk anlamı mı, mecazı mı?”, “Hadis ayeti daraltır mı?”, “İki delil çatışırsa hangisi öne alınır?” sorularına farklı cevap verince yolları ayrılır.\n\nİkinci sebep hadislerdir. İbn Teymiyye, ümmetin kabul ettiği imamlardan hiçbirinin Hz. Peygamber\'in sünnetine bile bile karşı gelmediğini vurgular. Bir imamın sahih bir hadise uymayan görüşü varsa mazeretini üç başlıkta toplar: hadisin Hz. Peygamber\'e ait olduğuna kanaat getirmemiştir, hadisin o meseleyi kastettiğini düşünmemiştir ya da hükmün kaldırıldığına (neshe) inanmıştır. En sık görülen durum ise hadisin ona hiç ulaşmamış olmasıdır.',
      atiflar: a('bidaye-alti-sebep', 'bidaye-tearuz', 'fetava-kasten-degil', 'fetava-ulasmadi'),
    },
    {
      baslik: 'Şehirlerden mezheplere',
      katman: 'aciklama',
      metin:
        'Şah Veliyyullah ed-Dihlevî süreci şöyle anlatır: Hz. Peygamber\'den sonra sahâbe ülkelere dağıldı ve her biri bulunduğu yerde örnek alınan kişi oldu. Yeni olaylar çıktı, sorular arttı; herkes ezberinde olanla veya ondan çıkardığıyla cevap verdi. Sonraki kuşakta her şehrin bir imamı vardı: Medine\'de Saîd b. Müseyyeb, Mekke\'de Atâ, Kûfe\'de İbrâhim en-Nehaî, Basra\'da Hasan-ı Basrî gibi.\n\nHer âlim önce kendi şehrinin ve hocalarının birikimine güveniyordu. Mâlik Medinelilerin birikimine, Ebû Hanîfe Kûfe\'de İbrâhim en-Nehaî\'nin çizgisine yaslandı. Öğrencileri bu görüşleri yazdı, açıkladı ve başka bölgelere taşıdı; “Ebû Hanîfe\'nin mezhebi” adı da böyle yerleşti.\n\nYani mezhepler bir günde kurulmadı, ilim halkalarından zamanla doğdu. Dihlevî\'ye göre ilk iki yüzyılda insanlar tek bir mezhebe bağlanmakta birleşmiş değildi; belirli müctehidlere bağlanma ikinci yüzyıldan sonra belirginleşti.',
      atiflar: a('insaf-dagildilar', 'insaf-sehir-imamlari', 'insaf-belde-tercihi', 'insaf-malik-medine', 'insaf-ebu-hanife-ibrahim', 'insaf-mezhep-adi', 'insaf-ilk-iki-asir', 'insaf-ikiyuzden-sonra'),
    },
    {
      baslik: 'Yayılmada yalnız ilim mi rol oynadı?',
      katman: 'derin',
      metin:
        'Hayır. Görüşlerin nasıl doğduğu ile nasıl yayıldığı ayrı sorulardır. Dihlevî, Ebû Hanîfe\'nin öğrencisi Ebû Yûsuf\'un Hârûnürreşîd döneminde başkadı olmasının, bu mezhebin Irak, Horasan ve Mâverâünnehir\'de görünür olmasına ve yargıda uygulanmasına sebep olduğunu açıkça yazar. Hocanın öğrencisi, yazılan kitaplar ve devletin tercihi yayılmayı etkilemiştir.',
      atiflar: a('insaf-ebu-yusuf-kadi'),
    },
    {
      baslik: '“Ümmetimin ihtilafı rahmettir” hadis midir?',
      katman: 'derin',
      metin:
        'Bu söz çok bilinir, ama Hz. Peygamber\'e ait olduğu gösterilememiştir. Elbânî “aslı yoktur” der ve Sübkî\'nin “Hadisçilerce bilinmez; sahih, zayıf hatta uydurma bir senedine bile rastlamadım” sözünü aktarır. Sehâvî, birçok imamın sözü asılsız saydığını yazar; Hattâbî\'nin ise bir aslı olduğunu sezdirdiğini, fakat kaynağı konusunda doyurucu bir şey söylemediğini ekler.\n\n“Farklılık bir genişliktir” düşüncesi ise bir âlim görüşü olarak vardır: İbn Abdülber bunu Kâsım b. Muhammed ve Ömer b. Abdülazîz\'den aktarır, ama fakihlerin çoğunun bu yaklaşımı benimsemediğini de söyler. Mâlik ve Leys b. Sa\'d, sahâbe ihtilafı için “Genişlik değil; biri hata, biri doğrudur” demiştir.',
      atiflar: a('daife-57', 'daife-subki', 'makasid-39', 'cami-iki-gorus', 'cami-kimden', 'cami-cogunluk', 'cami-malik-tevsia'),
    },
    {
      baslik: 'Eşe dokunma meselesinde hadisin rolü',
      katman: 'derin',
      metin:
        'Aynı hadis farklı tartılabilir. Hz. Peygamber\'in eşlerinden birini öpüp yeniden abdest almadan namaza çıktığını anlatan bir rivayet vardır. İbn Rüşd, bu rivayeti Hicazlıların zayıf, Kûfelilerin sahih saydığını aktarır; yani sonuç yalnızca ayetin yorumuna değil, hadisin değerlendirilmesine de bağlıdır.\n\nBuhârî\'nin aktardığı, Hz. Peygamber\'in namazda Hz. Âişe\'nin ayağına dokunduğunu bildiren hadisi ise İbn Kudâme, istek olmadan dokunmanın abdesti bozmadığına delil sayar.\n\nİbn Rüşd\'ün kendi tercihi ise şudur: kelimenin burada cinsel birleşme anlamı daha açıktır.',
      hadisler: ['ayak-durtme-buhari-382'],
      atiflar: a('bidaye-lems-kabul', 'mugni-lems-ayak', 'bidaye-lems-tercih'),
    },
    {
      baslik: 'Baş meshinde perçem hadisi',
      katman: 'derin',
      metin:
        'Hanefîlerin “perçem kadar” ölçüsü Mugîre b. Şu\'be\'nin rivayetine dayanır. Aynı hadisi okuyan İbn Kudâme, onun sarığın üzerine meshetmenin caiz olduğunu gösterdiğini söyler; “bâ” harfinin “bir kısmı” anlamına geldiği iddiasını da dil bakımından reddeder. İbn Rüşd ise harfin bu anlamını inkâr etmenin yersiz olduğunu savunur. Görüldüğü gibi dilciler bile tek ses değildir.',
      hadisler: ['percem-meshi-muslim-274'],
      atiflar: a('hidaye-mesh', 'mugni-mesh-red', 'mugni-mesh-sarik', 'bidaye-mesh-inkar'),
    },
    {
      baslik: 'Mâlik\'e teklifi hangi halife yaptı?',
      katman: 'derin',
      metin:
        'Yukarıda anlatılan Muvatta\' teklifi farklı yollardan aktarılır. İbn Abdülber, Halife Mansûr\'un teklifini tarihçi Vâkıdî\'nin aktardığı bir rivayetle nakleder ve benzer bir ikinci rivayeti de ekler. Dihlevî ise aynı olayın Hârûnürreşîd ile yaşandığının da anlatıldığını yazar.',
      atiflar: a('intika-mansur', 'intika-ikinci', 'insaf-harun'),
    },
    {
      baslik: 'Bu sayfa hangi mezheplerden söz ediyor?',
      katman: 'derin',
      metin:
        '“Mezhep” kelimesi hem ibadet ve hukuk (fıkıh) hem de inanç konularındaki ekoller için kullanılır. Bu sayfa yalnızca dört Sünnî fıkıh mezhebini ele alır. İnanç ekolleri, Şiî fıkhı ve bugün bağlısı kalmamış fıkıh ekolleri ayrı konulardır; burada anlatılmamaları önemsiz olduklarını göstermez.',
      atiflar: [],
    },
  ],
  hikmetler: [
    {
      baslik: 'Farklı düşünüp aynı safta durmak',
      metin:
        'Görüşleri ayrıydı, safları birdi. Dihlevî; Ebû Hanîfe\'nin, öğrencilerinin, Şâfiî\'nin ve başkalarının, namazda besmele okumayan Medine imamlarının arkasında namaz kıldığını anlatır.\n\nAhmed b. Hanbel, kan çıkınca abdest almayı gerekli görürdü. Ona, abdest almayan böyle bir imamın arkasında namaz kılıp kılmayacağı soruldu. Cevabı şu oldu: “Mâlik\'in ve Saîd b. Müseyyeb\'in arkasında nasıl kılmam?”',
      atiflar: a('insaf-arkasinda-namaz', 'insaf-ahmed-namaz'),
    },
    {
      baslik: 'İnsanları tek kalıba zorlamamak',
      metin:
        'İbn Abdülber\'in Vâkıdî yoluyla aktardığına göre Halife Mansûr, Mâlik\'e kitabı Muvatta\'ı çoğaltıp her şehre göndermeyi ve herkese yalnız onu uygulatmayı teklif etti. Mâlik kabul etmedi: İnsanlara önceden farklı sözler ve hadisler ulaşmıştı, her topluluk kendine ulaşanla amel ediyordu; onları bundan çevirmek ağır olurdu. “İnsanları kendi hâllerine bırak” dedi.',
      atiflar: a('intika-mansur'),
    },
  ],
  itirazlar: [
    {
      itiraz: 'Kur\'an “ayrılığa düşmeyin” diyor. Aynı dinde dört mezhep olması tam da bu yasaklanan bölünme değil mi?',
      cevap:
        'Hayır; ayetin kınadığı ayrılık başkadır. Şâfiî\'ye göre kınanan, açık delil geldikten sonra ayrılmaktır; yoruma açık konuda ictihad bunun dışındadır. Kurtubî de Âl-i İmrân 103\'te ayrıntılardaki (fürû) ihtilafın haram olduğuna delil bulunmadığını söyler; ona göre asıl ayrılık, birlikteliği ve uzlaşmayı imkânsız kılandır.\n\nMezhep taassubu ise âlimlerin de eleştirdiği bir şeydir: İzzeddin b. Abdüsselâm, delillerden uzak düşse bile imamını “gönderilmiş bir peygambermiş gibi” izleyenleri açıkça kınar.',
      atiflar: a('risale-ayet-delili', 'kurtubi-furu', 'insaf-izz-taassup'),
    },
    {
      itiraz: 'Elimizde Kur\'an ve hadis var. Bir imama uymak, onun sözünü Peygamber\'in sözünün önüne geçirmek değil mi?',
      cevap:
        'Hayır. Şâfiî, kendi sözünün Peygamber\'in sözünün önüne geçmesine kapıyı kapatmıştır; ondan “Hadis sahihse benim sözümü duvara çalın” sözü nakledilir. Uzman olmayan biri için bir mezhebe uymak, imamı Peygamber\'in yerine koymak değil, onun delili anlama emeğine güvenmektir. Dihlevî, dört mezhebi taklit etmenin caizliğinde ümmetin, en azından görüşüne itibar edilenlerin birleştiğini söyler.\n\nBu itirazı büyük âlim İbn Hazm da dile getirmiştir: ona göre delilsiz olarak Hz. Peygamber\'den başkasının sözünü almak haramdır. Dihlevî\'nin cevabı şudur: bu söz, en azından bir meselede ictihad edebilen veya Hz. Peygamber\'in emrini açıkça görüp hükmünün kaldırılmadığını bilen kişi için geçerlidir. İbn Hazm\'ın itirazı, bu konuda herkesin aynı düşünmediğini de gösterir.',
      atiflar: a('ilam-safii-duvar', 'insaf-taklit-cevazi', 'insaf-ibn-hazm', 'insaf-ibn-hazm-cevap'),
    },
    {
      itiraz: 'Bir mezhebe göre abdestim bozuluyor, diğerine göre bozulmuyor. İkisi birden nasıl doğru olabilir?',
      cevap:
        'Mâlik\'in cevabı nettir: “Hak ancak birdir; birbirine zıt iki söz nasıl ikisi de doğru olur?” Hadis de isabet edenle yanılanı ayırır, ama samimi ve ehil çabayı ecirsiz bırakmaz. Yani farklılığı hoş görmek “Gerçek yok” demek değil, “Gerçeği ararken yanılabiliriz” demektir.\n\nBaşka bir yaklaşım da vardır: İbn Abdülber, âlimlerin ihtilafını geniş bir rahmet sayan, bu yüzden hatası belli olmadıkça görüşlerden birini almayı caiz görenleri aktarır; fakihlerin çoğunun bunu kabul etmediğini de ekler.\n\nUzman olmayan biri hangi görüşün isabetli olduğunu kesin olarak bilemeyebilir; bu belirsizlik gerçektir.',
      hadisler: ['ictihad-iki-ecir-buhari-7352'],
      atiflar: a('cami-hak-bir', 'cami-iki-gorus', 'cami-kimden', 'cami-cogunluk'),
    },
  ],
  gorusAyriligi: {
    metin: 'Aşağıda her mezhebin delilleri hangi sırayla okuduğuna dair kısa bir özet ve ağaçtaki üç meselede vardığı sonuç yer alır. Usul özetleri genel çizgiyi gösterir. Dihlevî, sonraki usul kitaplarında imamlara dayandırılan ilkelerin çoğunun, imamların kendi ifadesi değil, görüşlerinden sonradan çıkarılmış kurallar olduğu uyarısını yapar.',
    atiflar: a('insaf-muharrec-usul'),
  },
  mezhepler: [
    { mezhep: 'hanefi', gorus: 'Ebû Hanîfe\'den nakledilen sıra şöyledir: önce Allah\'ın kitabı, sonra Resûlullah\'ın sünneti, sonra sahâbe sözleri; bunların arasından seçer ama dışına çıkmaz. Üç meselede: başın dörtte biri meshedilir; yalnızca dokunmak abdesti bozmaz; kur âdet dönemidir.', atiflar: a('intika-ebu-hanife-usul', 'hidaye-mesh', 'cessas-lems-ihtilaf', 'bidaye-lems-hanefi', 'hidaye-kuru') },
    { mezhep: 'maliki', gorus: 'Mâlik, Medine halkının birleştiği görüşe bağlılığıyla tanınır. Üç meselede: başın tamamı meshedilir (mezhepte bir kısmını yeterli görenler de vardır); haz için dokunmak abdesti bozar; kur temizlik dönemidir.', atiflar: a('insaf-malik-medine', 'mudevvene-mesh', 'kafi-mesh', 'mudevvene-lems', 'kafi-kuru') },
    { mezhep: 'safii', gorus: 'Şâfiî, çelişir görünen delilleri uzlaştırmanın kurallarını yazıya döktü; Dihlevî bunu fıkıh usulünün ilk yazılışı sayar. Senedinde kopukluk olan (mürsel) hadisi ancak belirli şartlarla kabul etti. Üç meselede: başın az bir kısmını meshetmek yeter; tene dokunmak, istek olsun olmasın abdesti gerektirir; kur temizlik dönemidir.', atiflar: a('insaf-safii-usul', 'insaf-safii-mursel', 'umm-mesh', 'umm-lems-hukum', 'risale-kuru-sahabe', 'bidaye-kuru-kimler') },
    { mezhep: 'hanbeli', gorus: 'İbn Kayyim, Ahmed b. Hanbel\'in fetvalarını beş temele dayandırır. İlki ayet ve hadis metnidir; ardından karşı çıkanı bilinmeyen sahâbe fetvası gelir. Kıyasa ise yalnız başka delil bulamayınca, zorunluluktan başvurur. Üç meselede: erkek başının tamamını mesheder, kadının başının önünü meshetmesi yeter; istekle dokunmak abdesti bozar; kur âdet dönemidir. Üçünde de Ahmed\'den başka rivayetler vardır.', atiflar: a('ilam-ahmed-nas', 'ilam-ahmed-sahabe', 'ilam-ahmed-kiyas', 'mugni-mesh-rivayet', 'mugni-lems-meshur', 'mugni-kuru') },
  ],
};

// ---------------------------------------------------------------- ÇIKTI
const NOT = '# Bu içerik İNCELEMEDEDİR. Kaynaklarıyla karşılaştırılıp onaylanmadan "durum: onayli" yapılmamalıdır.\n';
const kelime = konu.kisaCevap.split(/\s+/).length;
if (kelime > 80) throw new Error(`Özet ${kelime} kelime`);
console.log('Özet:', kelime, 'kelime');
const yoksa = (klasor, liste, not = '') =>
  Object.fromEntries(Object.entries(liste).map(([id, d]) => [`src/content/${klasor}/${id}.yaml`, not + yaz(d, 0) + '\n']).filter(([y]) => (klasor === 'hadisler' && process.argv.includes('--yenile')) || !existsSync(join(KOK, y))));
dosyalariYaz(KOK, {
  ...yoksa('kaynaklar', kaynaklar),
  ...yoksa('hadisler', hadisler, NOT),
  'src/content/konular/mezhepler.md': `---\n${NOT}${yaz(konu, 0)}\n---\n`,
});
