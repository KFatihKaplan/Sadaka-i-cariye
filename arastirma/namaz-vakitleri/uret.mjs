// "Namaz vakitleri" konusunu üreten betik. Türkçe metin burada; alıntı, yer ve adresler araştırma JSON'larından gelir.
// DİKKAT: konu dosyasının ve bu konunun hadislerinin ÜZERİNE YAZAR.   node arastirma/namaz-vakitleri/uret.mjs --yaz
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { dosyalariYaz, temizle, yamlYaz as yaz } from '../../scripts/lib/icerik-yaz.mjs';
import { S, tablo } from './hesap-denetimi.mjs';

const BURASI = dirname(fileURLToPath(import.meta.url));
const KOK = join(BURASI, '..', '..');
const oku = (y) => JSON.parse(readFileSync(join(BURASI, y), 'utf8')).kayitlar;
const A = [...oku('alintilar.json'), ...oku('../namaz/alintilar.json')];
const bul = (id) => A.find((k) => k.id === id) ?? (() => { throw new Error('Kayıt yok: ' + id); })();
const a = (id) => { const k = bul(id); return { kaynak: k.eser, yer: k.yer, url: k.url, alinti: temizle(k.ozgun_metin), ...(k.dil && k.dil !== 'ar' ? { alintiDili: k.dil } : {}) }; };
const p = (...x) => x.join('\n\n');

// ---------- Kaynaklar (yalnız yeni olanlar yazılır)
const DIB = 'T.C. Diyanet İşleri Başkanlığı', DIYK = 'Din İşleri Yüksek Kurulu (Diyanet)';
const K = (yazar, eser, url, tur, ek = {}) => ({ yazar, eser, ...ek, url, tur, dil: 'tr' });
const kaynaklar = {
  'diyanet-imsak-2013': K(DIB, 'İmsak vakti hakkında basın açıklaması (17 Temmuz 2013)', bul('dib-17-18').url, 'rapor'),
  'diyk-ikindi-vakti': K(DIYK, 'Fetva: İkindi namazının vakti ne zaman başlar ve ne zaman sona erer? (12 Temmuz 2017)', bul('diyk-ikindi').url, 'fikih'),
  'diyk-45-enlem': K(DIYK, '45. Enlemin Ötesinde Namaz Vakitleri (karar, 10-11 Haziran 2009)', bul('diyk-45-62').url, 'fikih'),
  'diyk-takvim-calismalari': K(DIYK, 'Namaz Vakitleri - Takvim Çalışmaları (2020-2025 faaliyetleri)', bul('diyk-takvim').url, 'rapor'),
  'diyk-aksam-temkin': K(DIYK, 'Fetva: Akşam ezanının yanlışlıkla bir iki dakika erken okunması', bul('diyk-temkin').url, 'fikih'),
  'diyanet-vakit-hesaplama': K(DIB, 'Vakit Hesaplama sitesi', 'https://vakithesaplama.diyanet.gov.tr/', 'diger'),
  'diyanet-namaz-vakitleri': K(DIB, 'Namaz Vakitleri (il ve ilçe takvimleri)', 'https://namazvakitleri.diyanet.gov.tr/', 'diger'),
  'sorularla-temkin': K('Sorularla İslamiyet (web sitesi)', 'Takvimlerde namaz vakitleri için uygulanan temkin vakti', bul('si-temkin').url, 'diger'),
  'adhan-js': { yazar: 'Batoul Apps', eser: 'Adhan JS (açık kaynak vakit hesaplama kitaplığı)', baski: 'sürüm 4.4.4', url: bul('adhan-turkey').url, tur: 'diger', dil: 'en' },
};

// ---------- Hadisler
const had = (id, h) => { const k = bul(id); return { durum: 'incelemede', kaynak: k.eser, ...h, digerKaynaklar: h.digerKaynaklar ?? [], url: k.url, ceviriTuru: 'editor-meali', arapca: temizle(k.ozgun_metin) }; };
const hadisler = {
  'cibril-imamlik-tirmizi-149': had('hadis-tirmizi-149', {
    numara: '149', numaralandirma: 'Ahmed Muhammed Şâkir baskısı (sunnah.com ile aynı)', bolum: 'Namaz vakitleri babı', ravi: 'Abdullah b. Abbas',
    sihhat: 'hasen', hukmuVeren: 'Tirmizî (“hasen”, Sünen, 150 numaralı hadisin ardından); Şuayb el-Arnaût, Ebû Dâvûd 393 tahkikinde: “isnadı hasendir”',
    digerKaynaklar: ['Ebû Dâvûd, Salât, 393', 'Ahmed b. Hanbel, Müsned, 3081 (Arnaût\'un tahricine göre)'],
    not: 'Tirmizî aynı yerde Buhârî\'nin “vakitler konusunda en sahih rivayet Câbir hadisidir” sözünü aktarır. Câbir rivayeti de Cibrîl\'in imamlığını anlatır (Tirmizî, 150).',
    ceviri: 'Cibrîl bana Kâbe\'nin yanında iki kez imamlık yaptı. İlkinde öğleyi gölge ayakkabı bağı kadarken, ikindiyi her şeyin gölgesi kendi boyu kadarken, akşamı güneş batıp oruçlu orucunu açtığında, yatsıyı şafak kaybolunca, sabahı da tan yeri ağarıp oruçluya yemek yasaklanınca kıldırdı. İkincisinde öğleyi her şeyin gölgesi bir misli olduğunda, dünkü ikindinin vaktinde; ikindiyi gölge iki misli olduğunda, akşamı ilk vaktinde, yatsıyı gecenin üçte biri geçince, sabahı da ortalık aydınlanınca kıldırdı. Sonra bana dönüp dedi ki: Ey Muhammed! Bu, senden önceki peygamberlerin vaktidir. Vakit, bu iki vaktin arasıdır.' }),
  'vakti-soran-kisi-muslim-614': had('hadis-muslim-614', {
    numara: '614', numaralandirma: 'M. Fuâd Abdülbâkî numarası (kitap içi 178)', bolum: 'Beş vakit namazın vakitleri babı', ravi: 'Ebû Mûsâ el-Eş\'arî',
    sihhat: 'sahih', hukmuVeren: 'Müslim\'in Sahîh\'inde yer alır', digerKaynaklar: ['Müslim, Mesâcid, 613 (Büreyde rivayeti)'],
    ceviri: 'Bir adam gelip ona namaz vakitlerini sordu; Hz. Peygamber hemen cevap vermedi. Sabahı tan yeri yarıldığında kıldırdı; insanlar neredeyse birbirini tanıyamıyordu. Öğleyi güneş tepeden kayınca kıldırdı; öyle ki biri “gün yarı oldu” diyordu, o ise onlardan iyi biliyordu. İkindiyi güneş yüksekteyken, akşamı güneş batınca, yatsıyı şafak kaybolunca kıldırdı. Ertesi gün sabahı geciktirdi; bitirdiğinde biri “güneş doğdu ya da doğmak üzere” diyordu. Öğleyi dünkü ikindi vaktine yakın bir zamana, ikindiyi bitirdiğinde “güneş kızardı” denecek zamana, akşamı şafağın kaybolmasına yakın zamana, yatsıyı gecenin ilk üçte birine kadar geciktirdi. Sabah olunca soran kişiyi çağırdı ve “Vakit, bu ikisinin arasıdır” buyurdu.' }),
  'vakti-takdir-edin-muslim-2937': had('hadis-muslim-2937', {
    numara: '2937', numaralandirma: 'M. Fuâd Abdülbâkî numarası (kitap içi 110)', bolum: 'Deccâl\'in anılması babı', ravi: 'Nevvâs b. Sem\'ân',
    sihhat: 'sahih', hukmuVeren: 'Müslim\'in Sahîh\'inde yer alır', not: 'Uzun bir hadisin vakitlerle ilgili bölümüdür. Hadis Deccâl hakkındadır; fıkıh âlimleri vaktin oluşmadığı yerler için buradaki “takdir edin” sözüne dayanır.',
    ceviri: '“Yeryüzünde ne kadar kalacak?” dedik. “Kırk gün; bir günü yıl gibi, bir günü ay gibi, bir günü hafta gibi, öteki günleri sizin günleriniz gibi” buyurdu. “Yıl gibi olan o günde bize bir günlük namaz yeter mi?” dedik. “Hayır, onun için ölçü takdir edin” buyurdu.' }),
  'ogleyi-serinlige-birakin-buhari-535': had('hadis-buhari-535', {
    numara: '535', numaralandirma: 'Buhârî, Sultâniyye baskısı (standart numara)', bolum: 'Şiddetli sıcakta öğleyi serinliğe bırakma babı', ravi: 'Ebû Zer el-Gıfârî',
    sihhat: 'sahih', hukmuVeren: 'Buhârî\'nin Sahîh\'inde yer alır',
    ceviri: 'Hz. Peygamber\'in müezzini öğle ezanını okuyacaktı. Ona “Serinliğe bırak, serinliğe bırak” ya da “Bekle, bekle” buyurdu ve şöyle dedi: “Sıcağın şiddeti cehennemin kaynamasındandır; sıcak bastırınca namazı serinliğe bırakın.” Tepeciklerin gölgesini görünceye kadar bekledik.' }),
};

// ---------- Görsel verisi
const HID40 = { ad: 'el-Hidâye, c. 1, s. 40', url: bul('hidaye-ikindi').url };
const VERI = {
  aciklama: 'Namaz vakitleri saatle değil, güneşin gökteki yeriyle başlar. Bu yüzden her şehirde ve her gün biraz değişir. Şehrini seç, bugünün vakitlerini gör.',
  vakitler: [
    { kimlik: 'imsak', ad: 'İmsak', tanim: 'Doğu ufkunda enine yayılan ilk beyaz aydınlık (fecr-i sâdık). Yatsı vakti çıkar, sabah namazının vakti girer ve oruç başlar.', kaynak: HID40 },
    { kimlik: 'gunes', ad: 'Güneş', tanim: 'Güneş doğar ve sabah namazının vakti biter. Bu bir namaz vakti değildir; güneş doğarken namaz kılınmaz.', kaynak: { ad: 'el-Hidâye, c. 1, s. 40 ve 42', url: bul('hidaye-mekruh').url } },
    { kimlik: 'ogle', ad: 'Öğle', tanim: 'Güneş en tepe noktasına varıp batıya kaymaya başlar (zevâl).', kaynak: HID40 },
    { kimlik: 'ikindi', ad: 'İkindi', tanim: 'Bir şeyin gölgesi, zevâl anındaki kısa gölge hariç, kendi boyu kadar olur. Ebû Hanîfe\'ye göre iki katı olur.', kaynak: HID40 },
    { kimlik: 'aksam', ad: 'Akşam', tanim: 'Güneş tamamen batar. Vakit, batı ufkundaki aydınlık kayboluncaya kadar sürer.', kaynak: HID40 },
    { kimlik: 'yatsi', ad: 'Yatsı', tanim: 'Batı ufkundaki akşam aydınlığı (şafak) kaybolur. Vakit, tan yeri ağarıncaya kadar sürer.', kaynak: { ad: 'el-Hidâye, c. 1, s. 41', url: bul('hidaye-yatsi').url } },
  ],
  hesap: {
    fecrAcisi: 18,
    yatsiAcisi: 17,
    ufukAcisi: null,
    ikindiGolgeKati: 1,
    temkinDakika: { imsak: 0, gunes: -7, ogle: 5, ikindi: 4, aksam: 7, yatsi: 0 },
    not: 'İmsak ve yatsı açıları Diyanet\'in kendi açıklamasındandır. İkindide Diyanet takvimi, Ebû Yûsuf ile İmam Muhammed\'in görüşünü (gölge bir misli) esas alır; Ebû Hanîfe\'ye göre ikindi, gölge iki misli olunca girer. Temkin dakikalarını tek tek yazan resmî bir belge bulamadık: bu sayılar açık kaynaklı Adhan kitaplığındandır ve dört şehrin 2027 Diyanet takvimiyle karşılaştırılarak sınanmıştır. 45. enlemin ötesinde Diyanet yatsı ve imsak için ayrı bir takdir yöntemi uygular; bu ölçüler orada geçmez.',
    kaynak: { ad: 'Diyanet, basın açıklaması, 17.07.2013, 7. madde', url: bul('dib-17-18').url },
  },
  resmiAdres: 'https://namazvakitleri.diyanet.gov.tr/',
  karsilastirma: Object.entries(S).flatMap(([k, [ad, , , no]]) => tablo(k).filter((t) => ['2027-01-15', '2027-06-21'].includes(t.tarih)).map((t) => ({ sehir: ad, tarih: t.tarih, vakitler: t.vakitler, kaynakUrl: `https://namazvakitleri.diyanet.gov.tr/tr-TR/${no}` }))),
};
const tablolar = { kaynak: 'diyanet-namaz-vakitleri', yer: 'İstanbul, Ankara, Erzurum ve İzmir, 2027 yıllık tabloları', url: 'https://namazvakitleri.diyanet.gov.tr/tr-TR/9541' };

const konu = {
  baslik: 'Namaz vakitleri', soru: 'Namaz vakitleri neye göre belirlenir?', bolum: 'ibadet', sira: 1, durum: 'incelemede',
  kisaCevap: 'Güneşe göre. Tan yeri ağarınca sabah, güneş tepe noktasını geçince öğle, gölgeler uzayınca ikindi, güneş batınca akşam, ufuktaki son aydınlık kaybolunca yatsı girer. Kur\'an bu vakitlere işaret eder; Hz. Peygamber başlangıç ve bitişlerini iki gün üst üste kılarak göstermiştir. Takvimdeki saatler, bu gök olaylarının bulunduğun yer için hesaplanmış hâlidir. Bu yüzden ezan her şehirde başka saatte okunur ve her gün biraz kayar.',
  gorsel: { tur: 'ozel', bilesen: 'NamazVakitleri', yer: 'ust', ad: 'Şehrine göre namaz vakitleri', veri: VERI },
  dayanaklar: ['ayet', 'hadis', 'veri'],
  ayetler: [
    { ref: '4:103', ozet: 'Namaz, vakti belirlenmiş bir farzdır.', aciklama: 'Ayet namazın vakte bağlı olduğunu bildirir. Taberî bunu şöyle açıklar: Allah namazın eda edileceği vakti belirlemiş ve müminlere açıklamıştır.', aciklamaAtiflari: [a('taberi-4-103')] },
    { ref: '17:78', ozet: 'Güneşin kaymasından gecenin karanlığına kadar olan vakitler ve sabah.', aciklama: 'İbn Kesîr, ayetin beş vakti de içine aldığını söyler: Güneşin kaymasından gecenin karanlığına kadar öğle, ikindi, akşam ve yatsı; “fecir” ile de sabah namazı anlaşılır.', aciklamaAtiflari: [a('ibn-kesir-17-78')] },
    { ref: '11:114', ozet: 'Gündüzün iki ucu ve gecenin gündüze yakın saatleri.', aciklama: 'Kurtubî, buradaki namazla farz namazların kastedildiğinde müfessirlerin ayrılmadığını belirtir. Mücâhid\'e göre bir uç sabah, öteki uç öğle ile ikindidir. Gecenin yakın saatlerini ise akşam ve yatsı diye açıklamıştır.', aciklamaAtiflari: [a('kurtubi-11-114-farz'), a('kurtubi-11-114-taraf'), a('ibn-kesir-11-114-zulef')] },
    { ref: '30:17-18', ozet: 'Akşam, sabah, ikindi ve öğle anılır.', aciklama: 'İbn Abbas\'a “Beş vakit Kur\'an\'da nerede?” diye sorulmuş, o da bu ayetleri okumuştur: akşama girerken akşam ile yatsı, sabaha ererken sabah, günün sonunda ikindi, öğleye varınca öğle.', aciklamaAtiflari: [a('kurtubi-30-17')] },
  ],
  adimlarBasligi: 'Delil: vakitler nereden biliniyor?',
  hukumAdimlari: [
    { metin: 'Kur\'an namazın vakitli bir farz olduğunu bildirir ve vakitlere güneşle, geceyle, tan yeriyle işaret eder. Hanefî fakihi Kâsânî\'nin ifadesiyle ayetler vakitlerin esasını verir; başlangıç ve bitiş sınırları ise hadislerle bilinir.', dayanak: 'ayet', atiflar: [a('bedai-ayet-asil')] },
    { metin: 'Hz. Peygamber\'e vakitleri soran birine cevap sözle değil, uygulamayla verildi: Bir gün bütün namazlar ilk vaktinde, ertesi gün son vaktine yakın kılındı. Sonra “Vakit, bu ikisinin arasıdır” buyruldu.', dayanak: 'hadis', hadisler: ['vakti-soran-kisi-muslim-614'], atiflar: [] },
    { metin: 'Cibrîl\'in imamlığını anlatan hadis aynı ölçüleri bir bir sayar: zevâl, gölgenin boyu, gün batımı, şafağın kaybolması, fecrin ağarması. el-Hidâye\'de sabah ve öğle vaktinin başlangıcı bu hadise dayandırılır.', dayanak: 'hadis', hadisler: ['cibril-imamlik-tirmizi-149'], atiflar: [a('hidaye-fecr-cibril'), a('hidaye-ogle')] },
    { metin: 'Müslim\'deki bir başka hadis vakitlerin sonunu da söyler: Her vakit bir gök olayıyla biter. Yatsı için burada gecenin yarısı anılır; Hanefî mezhebinde yatsı vakti tan yeri ağarıncaya kadar sürer.', dayanak: 'hadis', hadisler: ['namaz-vakitleri-muslim-612'], atiflar: [a('hidaye-yatsi')] },
    { metin: 'Bu gök olaylarının saati hesapla bulunur. Diyanet, yerleşim yerinin enlem ve boylamına göre güneşin konumunu hesaplar ve fıkıh ölçüleriyle birleştirir.', dayanak: 'veri', atiflar: [a('diyk-takvim')] },
  ],
  bolumler: [
    { baslik: 'Beş vakit, beş gök olayı', metin: p(
      '**Sabah.** Gecenin sonunda ufukta önce dikine uzayan, sonra kaybolan bir ışık belirir. Buna fecr-i kâzib (yalancı tan) denir ve namazla ilgisi yoktur. Ardından ufuk boyunca yayılan ve giderek artan aydınlık gelir: fecr-i sâdık. Sabah vakti onunla başlar, güneş doğunca biter. Takvimdeki “imsak” budur.',
      '**Öğle.** Güneş gökte en yüksek noktasına çıkar ve batıya kaymaya başlar. Bu ana zevâl denir. Öğle bu kaymayla girer.',
      '**İkindi.** Yere bir çubuk dik. Öğle vaktinde de kısa bir gölgesi vardır; buna fey-i zevâl denir. Gölge bu payın üstüne çubuğun boyu kadar daha uzayınca, Hanefî imamlarından Ebû Yûsuf ile Muhammed\'e göre ikindi girer. Ebû Hanîfe iki boy uzamasını arar.',
      '**Akşam.** Güneş batınca girer, batı ufkundaki aydınlık (şafak) kayboluncaya kadar sürer. Hanefî mezhebinde akşamı geciktirmeden kılmak daha iyidir.',
      '**Yatsı.** Şafak kaybolunca girer, tan yeri ağarıncaya kadar sürer. el-Hidâye gece yarısına kadar geciktirmeyi mübah, daha sonraya bırakmayı mekruh sayar.').replace(/\*\*/g, ''),
      hadisler: [], atiflar: [a('bedai-iki-fecr'), a('hidaye-ogle'), a('hidaye-ikindi'), a('hidaye-ikindi-son'), a('hidaye-aksam'), a('hidaye-aksam-acele'), a('hidaye-yatsi'), a('hidaye-yatsi-ertele')] },
    { baslik: 'Takvimdeki saat nasıl çıkıyor?', metin: p(
      'Tan yerinin ağarması ve şafağın kaybolması, güneşin ufkun ne kadar altında olduğuna bağlıdır. Bu bir açıyla ölçülür. Diyanet takviminde imsak, güneş ufkun 18 derece altındayken; yatsı 17 derece altına indiğinde başlar.',
      'İkindide Diyanet, gölgenin bir misli olduğu anı alır. Buna asr-ı evvel denir.',
      'Bir de temkin vardır: hesapla bulunan saate eklenen ya da çıkarılan birkaç dakikalık pay. Diyanet bunu, aynı takvimi kullanan yerlerin yükseklik ve mesafe farkıyla açıklar. İmsakta temkin 1982\'de kaldırılmıştır.'),
      atiflar: [a('dib-17-18'), a('diyk-ikindi'), a('vh-temkin'), a('diyk-temkin'), a('dib-1949-19')] },
    { baslik: 'Neden şehirden şehre ve günden güne değişir?', metin: p(
      'Güneş doğudaki şehrin tepesinden daha önce geçer. Diyanet\'in örneğiyle, Adana\'da öğle girdikten yaklaşık 31 dakika sonra Tekirdağ\'da girer ve bu fark yıl boyunca aynıdır.',
      'Öteki vakitlerde fark mevsime göre de değişir; çünkü yazın gündüz uzar, kışın kısalır ve bu, kuzeye gittikçe daha belirgindir. İstanbul\'da akşam vakti 2027\'nin 15 Ocak\'ında 18.06, 21 Haziran\'ında 20.47\'dir.'),
      atiflar: [a('vh-kiyas'), tablolar] },
    { baslik: 'Sabah ezanı neden imsaktan sonra okunuyor?', metin: 'Takvimde imsak girdiğinde sabah namazının vakti de girmiştir. Türkiye\'de sabah ezanı Ramazan\'da tam bu anda, öteki aylarda ise güneşin doğmasına yaklaşık bir saat kala okunur. Diyanet bunu, sabahı ortalık biraz aydınlanınca kılmanın müstehap sayılmasıyla açıklar. Oruç tutan ezanı değil imsak saatini esas alır.', atiflar: [a('vh-sabah-ezani')] },
    { baslik: 'Hangi anlarda namaz kılınmaz?', metin: 'Hanefî mezhebinde üç anda namaz kılınmaz: güneş doğarken, tam tepedeyken ve batarken. Bir istisna vardır: O günün ikindisini kılmamış olan, güneş batarken de olsa kılar. Yine de ikindiyi, güneşin rengi değişip gözü almaz hâle gelinceye kadar bekletmek mekruhtur.', atiflar: [a('hidaye-mekruh'), a('hidaye-mekruh-istisna'), a('hidaye-ikindi-kerahet')] },
    { baslik: 'İkindi: Ebû Hanîfe ile iki öğrencisi', katman: 'derin', metin: p(
      'Ebû Yûsuf ve Muhammed, Cibrîl\'in ilk gün ikindiyi gölge bir misli olunca kıldırmasına dayanır. Ebû Hanîfe\'den gelen bir rivayet de böyledir.',
      'Ebû Hanîfe\'nin yaygın görüşü iki mislidir. Dayanağı, öğleyi serinliğe bırakmayı öğütleyen hadistir: Kâsânî\'ye göre sıcak bölgelerde serinlik ancak gölge iki misli olunca başlar.',
      'Mezhep içinde hangi görüşle fetva verileceği de tartışılmıştır. ed-Dürrü\'l-muhtâr, bir misli için “bugün insanların uygulaması böyledir ve fetva buna göredir” sözünü aktarır. İbn Âbidîn buna katılmaz; mezhebin esas rivayetinin iki misli olduğunu, sahih olanın da bu olduğunu söyler.',
      'İki görüşü birden gözetmek isteyen için İbn Âbidîn bir ihtiyat yolu aktarır: Öğleyi gölge bir misli olmadan, ikindiyi iki misli olduktan sonra kılmak. Diyanet takvimine göre ikindi kılanın namazı ise iki imamın görüşüne göre vaktindedir.'),
      hadisler: ['ogleyi-serinlige-birakin-buhari-535'], atiflar: [a('bedai-ikindi-iki-imam'), a('hidaye-ikindi'), a('bedai-ibrad'), a('durr-fetva'), a('ibn-abidin-zahir'), a('ibn-abidin-feyz-itiraz'), a('ibn-abidin-ihtiyat'), a('diyk-ikindi')] },
    { baslik: 'Yatsı: şafak kızıllık mı, beyazlık mı?', katman: 'derin', metin: 'Güneş battıktan sonra ufukta önce kızıllık, sonra beyazlık kalır. Ebû Hanîfe\'ye göre şafak beyazlıktır; yatsı o da kaybolunca girer. İki öğrencisine göre şafak kızıllıktır ve yatsı daha erken girer. İbn Âbidîn, kızıl ile beyaz şafak arasında üç derece fark bulunduğunu söyleyen bir gök bilgininin sözünü aktarır.', atiflar: [a('hidaye-safak'), a('bedai-safak'), a('ibn-abidin-uc-derece')] },
    { baslik: 'Hadisin sağlamlığı ve bir ayrıntı', katman: 'derin', metin: p(
      'Cibrîl\'in imamlığını anlatan İbn Abbas rivayetine Tirmizî “hasen” der. Buhârî\'nin bu konuda en sahih bulduğu rivayet ise Câbir\'inkidir. Şuayb el-Arnaût, Ebû Dâvûd\'daki isnadı hasen sayar.',
      'Hadiste ikinci gün öğlenin, dünkü ikindi vaktinde kılındığı söylenir. Kâsânî, Ebû Hanîfe\'nin görüşünü savunurken hadisin bu ayrıntısını mensuh (hükmü kaldırılmış) sayar: öğle ile ikindi vaktinin ayrı olduğunda icmâ vardır.'),
      atiflar: [a('hadis-tirmizi-hukum'), { kaynak: 'ebu-davud', yer: '393, Arnaût tahkiki, c. 1, s. 293', url: 'https://shamela.ws/book/117359/422', alinti: arnaut() }, a('bedai-nesih')] },
    { baslik: 'Temkin dakikaları ve sitemizdeki hesap', katman: 'derin', metin: p(
      'Diyanet\'in temkin dakikalarını tek tek yazan resmî bir belgesini bulamadık. İkinci elden bir metin, Din İşleri Yüksek Kurulu\'nun 21 Ocak 1981 kararıyla güneşin doğuşu ve batışı dışındaki temkinlerin dört dakikaya indirildiğini, imsakta ise kaldırıldığını yazar. Kararın kendisini göremedik.',
      'Açık kaynaklı Adhan kitaplığı Türkiye için şu payları kullanır: güneş 7 dakika erken; öğle 5, ikindi 4, akşam 7 dakika geç. Bu sayıları İstanbul, Ankara, Erzurum ve İzmir\'in 2027 takvimlerinin bütün günleriyle karşılaştırdık. Fark, dakikaya yuvarlamadan doğan pay kadardı. Öğle için bulduğumuz 5 dakika, yukarıdaki “dört dakika” bilgisiyle tam örtüşmez.',
      'Yine de esas olan resmî takvimdir; bu sayfadaki saatler onu anlamana yardım eder, yerine geçmez.'),
      atiflar: [a('si-temkin'), a('adhan-turkey'), tablolar] },
  ],
  hikmetler: [
    { baslik: 'Günün her dönümünde bir durak', metin: 'Fahreddin er-Râzî, vakitleri güneşin yolculuğuyla birlikte okur. Sabah, karanlığın gidip ışığın gelmesine ve uykudan uyanmaya şükürdür. Güneşin batışı insanın ölümünü, son aydınlığın silinmesi izinin kaybolmasını hatırlatır. Râzî sözünü şöyle bağlar: İşlerinin sırrını en iyi Allah bilir.', atiflar: [a('razi-4-103-hikmet'), a('razi-4-103-hikmet-son'), a('razi-4-103-sir')] },
    { baslik: 'Işıkta, alacada, karanlıkta', metin: 'Kâsânî\'nin dikkat çektiği bir düzen var: İki namaz gün ışığında (öğle, ikindi), ikisi güneşin izi ufuktayken (akşam, sabah), yatsı ile vitir de karanlıkta kılınır. Böylece günün her hâli bir namaza denk gelir.', atiflar: [a('bedai-fikhi-vecih')] },
    { baslik: 'Herkesin görebildiği bir saat', metin: 'Ölçüler gölge, gün batımı ve tan yeridir. Hadislerde vakitler hep gözle görülen bu işaretlerle anlatılır. Buradan şunu çıkarabiliriz: Saati ve aleti olmayan da vaktini gökten okuyabilir.', hadisler: ['namaz-vakitleri-muslim-612'], atiflar: [] },
  ],
  itirazlar: [
    { itiraz: '“Kur\'an\'da ‘beş vakit’ diye bir ifade yok. Vakitleri sonradan insanlar belirlemiş.”', cevap: p(
      'Doğru: Kur\'an “beş” sayısını vermez ve vakitleri saat saat tarif etmez. Ama onlara işaret eder; İbn Abbas beş vakti Rûm 17-18\'de, İbn Kesîr İsrâ 78\'de bulur. Diyanet de ayetlerin bunu özet (mücmel) bildirdiğini, ayrıntıyı Hz. Peygamber\'in açıkladığını yazar.',
      'Ayrıntı da sonradan üretilmiş değildir. İbn Kesîr, vakitlerin ayrıntısının Hz. Peygamber\'in söz ve uygulamasından, nesilden nesile aralıksız (tevâtürle) geldiğini söyler. Her gün beş kez, herkesin gözü önünde yapılan bir işten söz ediyoruz.',
      'Ayet yorumunda ise birlik yoktur. İbn Abbas\'tan gelen başka bir rivayete göre Rûm 17-18 dört namaza işaret eder; İsrâ 78\'deki kelimeyi “güneşin batması” diye anlayanlar da olmuştur. Yani beş vakit tek bir ayetin lafzına değil, ayetler ile sünnetin bütününe dayanır.'),
      atiflar: [a('kurtubi-30-17'), a('ibn-kesir-17-78'), a('diyk-45-mucmel'), a('ibn-kesir-sunnet-tevatur'), a('kurtubi-30-17-dort'), a('kurtubi-17-78-duluk')] },
    { itiraz: '“Hadislerde göğe bakılıyor. Masa başında hesapla vakit olur mu?”', cevap: p(
      'Hesap yeni bir ölçü koymaz; aynı gök olayının ne zaman olacağını söyler. Hanefî fakihi İbn Âbidîn (ö. h. 1252) açıkça yazar: Namaz vakitlerinde güvenilir âlimlerin vakit kitaplarına ve usturlap gibi aletlere dayanmak gerekir. Bunlar kesin bilgi vermese de güçlü bir kanaat verir, bu da yeterlidir. Diyanet de vakit hesabının hicrî üçüncü yüzyıldan beri yapıldığını belirtir.',
      'Hesap gözlemle de sınanmıştır. Diyanet\'in Ankara Üniversitesi ile yaptığı ölçümlerde takvimdeki imsak ile tan beyazlığının başlaması arasında ortalama bir dakikadan az fark (−0,8; sapma payı 3,5 dakika) çıkmıştır. Bu bilgi 2013 tarihlidir; aynı metinde çıplak gözle gözlemin süreceği de yazılıdır.'),
      atiflar: [a('ibn-abidin-hesap'), a('dib-hesap-eski'), a('dib-gozlem')] },
    { itiraz: '“Takvimler birbirini tutmuyor. Birinde imsak 20 dakika önce. Demek ki kimse bilmiyor.”', cevap: p(
      'Ayrılık vaktin kendisinde değil, onu hesaplamak için seçilen ölçüde: Herkes fecr-i sâdığı arıyor. Diyanet\'in anlattığına göre âlimlerin çoğu imsak için 18 dereceyi, bazıları daha ihtiyatlı davranıp 19 dereceyi almıştır. Diyanet de 1982\'ye kadar 19 dereceyi ve temkini kullanıyordu; o yıl 18 dereceye geçip imsaktaki temkini kaldırdı.',
      'Bazı takvimler eski ölçüyü sürdürür ve bu değişikliği yanlış bulur. Bu, uzmanların gerçekten ayrıldığı bir yerdir. Pratik sonuç basittir: Güvendiğin tek bir takvimi seç ve her vakitte ona uy.'),
      atiflar: [a('dib-19-18'), a('dib-1949-19'), a('dib-20dk')] },
    { itiraz: '“Kuzey ülkelerinde yazın güneş batmıyor ya da gece hiç kararmıyor. Vakit güneşe bağlıysa orada namaz ne olacak?”', cevap: p(
      'Bu soru daha Hz. Peygamber zamanında sorulmuş sayılır. Deccâl\'den söz eden hadiste “bir yıl gibi süren gün” anılınca sahâbe “O günde bir günlük namaz yeter mi?” demiş, “Hayır, ölçüp takdir edin” cevabını almıştır.',
      'Hanefî kitapları, yatsı vaktinin oluşmadığı Bulgar ülkesini örnek verip konuyu tartışır. Bir görüşe göre orada yaşayan yatsıyla yükümlüdür ve vakit takdir edilir; öteki görüşe göre vakit oluşmadığı için yükümlü değildir. İbn Âbidîn ikisinin de mezhepte sahih sayıldığını, ilkinin ek desteği bulunduğunu belirtir.',
      'Bugün fetva kurulları takdirde birleşir; nasıl takdir edileceğinde ise tek bir yöntem yoktur. Diyanet 45. enlemin ötesi için ayrı bir hesap kullanır, 62. enlemin ötesinde 62. enlemin vakitlerini uygular. Başka yöntemlere uyanların ibadetini de yanlış saymaz.'),
      hadisler: ['vakti-takdir-edin-muslim-2937'], atiflar: [a('durr-bulgar'), a('durr-bulgar-hayir'), a('ibn-abidin-iki-kavil'), a('diyk-45-takdir'), a('diyk-45-62'), a('diyk-45-farkli')] },
  ],
  gorusAyriligi: { metin: 'Günde beş vakit namazın farz olduğunda ayrılık yoktur. Hanefî mezhebi içinde iki sınır tartışılır: ikindinin başı (gölge bir misli mi, iki misli mi) ve yatsının başı (kızıllık mı, beyazlık mı kaybolunca). Öteki mezheplerde bazı ayrıntılar farklıdır.', atiflar: [a('mugni-icma'), a('hidaye-ikindi'), a('hidaye-safak')] },
  terimler: ['imsak', 'fecr-i-sadik', 'fecr-i-kazib', 'zeval', 'fey-i-zeval', 'asr-i-evvel', 'asr-i-sani', 'safak', 'temkin', 'takdir', 'mucmel'],
  ilgili: ['namaz', 'ramazan-neden-geri-gider', 'namaz-nasil-kilinir'],
  etiketler: ['namaz', 'vakit', 'ezan', 'ibadet'],
};
function arnaut() {
  const h = readFileSync(join(BURASI, 'indirilen/shamela-117359-422.html'), 'utf8').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ');
  const i = h.indexOf('إسناده حسن، عبد الرحمن بن الحارث'); return h.slice(i, h.indexOf('ثقات.', i) + 5);
}
// ---------- Çıktı
const NOT = '# Bu içerik İNCELEMEDEDİR. Kaynaklarıyla karşılaştırılıp onaylanmadan "durum: onayli" yapılmamalıdır.\n';
console.log('Özet sözcük:', konu.kisaCevap.split(/\s+/).length);
dosyalariYaz(KOK, {
  ...Object.fromEntries(Object.entries(kaynaklar).filter(([id]) => !existsSync(join(KOK, `src/content/kaynaklar/${id}.yaml`))).map(([id, k]) => [`src/content/kaynaklar/${id}.yaml`, yaz(k) + '\n'])),
  'src/content/konular/namaz-vakitleri.md': `---\n${NOT}${yaz(konu)}\n---\n`,
  ...Object.fromEntries(Object.entries(hadisler).map(([id, h]) => [`src/content/hadisler/${id}.yaml`, NOT + yaz(h) + '\n'])),
});
