// ÇOK EŞLİLİK KONUSUNU ÜRETEN BETİK
// Türkçe metin burada yazılıdır; alıntı, yer ve adres kaynaklar.json'dan gelir (üreten: ayikla.mjs).
// Çalıştırmak için: node arastirma/cok-eslilik/uret.mjs --yaz  (yalnız kendi konu dosyasını yeniden yazar)
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { dosyalariYaz, temizle, yamlYaz as yaz } from '../../scripts/lib/icerik-yaz.mjs';

const BURASI = dirname(fileURLToPath(import.meta.url));
const KOK = join(BURASI, '..', '..');
const { kayitlar } = JSON.parse(readFileSync(join(BURASI, 'kaynaklar.json'), 'utf8'));
const bul = (id) => kayitlar.find((k) => k.id === id) ?? (() => { throw new Error('Kayıt yok: ' + id); })();
const a = (...idler) => idler.map((id) => {
  const k = bul(id);
  return { kaynak: k.eser, yer: k.cilt_sayfa, url: k.url, alinti: temizle(k.ozgun_metin), ...(k.dil && { alintiDili: k.dil }) };
});
// Paragraf ayrımı YAML katlamasında kaybolmasın diye çok paragraflı metin ayrıca işlenir (aşağıda PARA).
const P = (...p) => p.join(' ¶ ');

const kaynaklar = {
  'meratibul-icma': { yazar: 'İbn Hazm', vefat: 'h. 456', eser: "Merâtibü'l-icmâ'", baski: "Dârü'l-Kütübi'l-İlmiyye, Beyrut (baskı yılı kaynakta yok)", url: 'https://shamela.ws/book/12446', tur: 'fikih' },
  'bedaius-sanai': { yazar: 'Kâsânî', vefat: 'h. 587', eser: "Bedâi'u's-sanâi' fî tertîbi'ş-şerâi'", baski: '1. baskı, 1327-1328, 7 cilt', url: 'https://shamela.ws/book/8183', tur: 'fikih' },
  'kessaful-kina': { yazar: 'Buhûtî', eser: "Keşşâfü'l-kınâ' an metni'l-İknâ'", baski: "nşr. Hilâl Mısaylihî Mustafa Hilâl, Mektebetü'n-Nasri'l-Hadîse, Riyad", url: 'https://shamela.ws/book/21642', tur: 'fikih' },
  'tefsirul-menar': { yazar: 'Muhammed Reşîd Rızâ (Muhammed Abduh’un dersleriyle)', vefat: 'h. 1354', eser: "Tefsîrü'l-Menâr", baski: "el-Hey'etü'l-Mısriyyetü'l-Âmme li'l-Kitâb, 1990, 12 cilt", url: 'https://shamela.ws/book/12304', tur: 'tefsir' },
  'pew-cok-eslilik-2020': { yazar: 'Pew Research Center', eser: 'Polygamy is rare around the world and mostly confined to a few regions', baski: '7 Aralık 2020', url: bul('pew-oran').url, tur: 'rapor', dil: 'en' },
  'henrich-tek-eslilik-2012': { yazar: 'Joseph Henrich, Robert Boyd, Peter J. Richerson', eser: 'The puzzle of monogamous marriage', baski: 'Philosophical Transactions of the Royal Society B 367 (1589), 2012, s. 657-669', url: 'https://doi.org/10.1098/rstb.2011.0290', tur: 'bilim', dil: 'en' },
  'starkweather-hames-2012': { yazar: 'Kathrine E. Starkweather, Raymond Hames', eser: 'A Survey of Non-Classical Polyandry', baski: 'Human Nature 23 (2), 2012, s. 149-172', url: bul('starkweather').url, tur: 'bilim', dil: 'en' },
  'fikih-akademisi-karar-194': { yazar: 'Uluslararası İslam Fıkıh Akademisi (İİT)', eser: '194 (9/20) sayılı karar: karine ve emarelerle ispat', baski: '20. dönem, Vehrân, 13-18 Eylül 2012', url: bul('iifa-dna').url, tur: 'fikih', dil: 'en' },
  'islamonline-dna-karari': { yazar: 'IslamOnline', eser: "Establishing Paternity Through DNA (Mekke'deki fıkıh meclisinin 16. dönem DNA kararının İngilizce aktarımı)", url: bul('rabita-dna').url, tur: 'diger', dil: 'en' },
  'turk-medeni-kanunu': { yazar: 'Türkiye Büyük Millet Meclisi', eser: '4721 sayılı Türk Medenî Kanunu', baski: 'metin bir hukuk sitesinden okundu; resmî metin mevzuat.gov.tr', url: bul('tmk-145').url, tur: 'diger', dil: 'tr' },
  'turk-ceza-kanunu': { yazar: 'Türkiye Büyük Millet Meclisi', eser: '5237 sayılı Türk Ceza Kanunu', baski: 'metin bir hukuk sitesinden okundu; resmî metin mevzuat.gov.tr', url: bul('tck-230').url, tur: 'diger', dil: 'tr' },
  'diyk-nikah-sartlari': { yazar: 'Diyanet İşleri Başkanlığı Din İşleri Yüksek Kurulu', eser: 'Nikâh akdi esnasında ileri sürülen şartlar bağlayıcı mıdır?', baski: '43 No.lu karar, 21 Ekim 2026', url: bul('diyk-sart').url, tur: 'fikih', dil: 'tr' },
};

const hadis = (kayit, t) => ({ durum: 'incelemede', ...t, url: bul(kayit).url, ceviriTuru: 'editor-meali', ceviri: t.ceviri, arapca: temizle(bul(kayit).ozgun_metin) });
const hadisler = {
  'nisa-3-yetim-kizlar-buhari-4574': hadis('buhari-4574', {
    kaynak: 'buhari', numara: '4574', numaralandirma: 'Yaygın (Fethu’l-Bârî) numarası; metin Sultâniyye baskısından', ravi: 'Urve b. Zübeyr, Hz. Âişe’den', sihhat: 'sahih', hukmuVeren: "Buhârî'nin Sahîh'inde yer alır",
    not: 'Hadisin ilk bölümüdür; devamında Nisâ 127 anlatılır.',
    ceviri: 'Urve, Hz. Âişe’ye Nisâ 3’ün başındaki “yetimler hakkında adaletsizlikten korkarsanız” sözünü sordu. O şöyle dedi: “Yeğenim! Bu, velisinin himayesinde olan ve malında ona ortak bulunan yetim kızdır. Velisi onun malını ve güzelliğini beğenir, mehrinde âdil davranmadan, yani başkasının vereceği kadarını vermeden onunla evlenmek ister. İşte böyle yapanlara, mehirde âdil davranıp o kızlara emsallerinin en yükseğini vermedikçe onlarla evlenmek yasaklandı; onların dışında kendilerine helal olan kadınlarla evlenmeleri söylendi.”',
  }),
  'cahiliye-nikahlari-buhari-5127': hadis('buhari-5127', {
    kaynak: 'buhari', numara: '5127', numaralandirma: 'Yaygın (Fethu’l-Bârî) numarası; metin Sultâniyye baskısından (c. 7, s. 15-16)', ravi: 'Hz. Âişe (Urve b. Zübeyr yoluyla)', sihhat: 'sahih', hukmuVeren: "Buhârî'nin Sahîh'inde yer alır",
    not: 'Hz. Âişe’nin anlatımıdır (mevkuf). Türkçesi, mahrem ayrıntılar kısaltılarak anlamca aktarılmıştır.',
    ceviri: 'Câhiliye döneminde nikâh dört türlüydü. Biri bugün insanların yaptığı nikâhtır: erkek, kızı velisinden ister, mehrini verir ve evlenir. İkincisinde koca, soylu bir çocuk olsun diye karısını başka bir erkeğe gönderirdi. Üçüncüsünde ondan az sayıda erkek aynı kadınla birlikte olurdu; kadın doğurunca hepsini çağırır, dilediğinin adını vererek “Bu senin oğlundur” derdi ve o kişi bunu reddedemezdi. Dördüncüsü, kapılarına bayrak asan ve gelen kimseyi geri çevirmeyen kadınlardı; çocuk doğunca iz ve benzerlikten anlayan kişiler çağrılır, çocuk kime benzetilirse ona bağlanırdı. Muhammed (s.a.v.) hak ile gönderilince, bugünkü nikâh dışında câhiliye nikâhlarının hepsini kaldırdı.',
  }),
  'fatima-uzerine-evlilik-buhari-5230': hadis('buhari-5230', {
    kaynak: 'buhari', numara: '5230', numaralandirma: 'Yaygın (Fethu’l-Bârî) numarası; metin Sultâniyye baskısından', bolum: 'Nikâh, “Erkeğin kıskançlık ve hakkaniyet konusunda kızını koruması” bâbı', ravi: 'Misver b. Mahreme', sihhat: 'sahih', hukmuVeren: "Buhârî'nin Sahîh'inde yer alır",
    not: 'Buhârî 3110’daki rivayette Hz. Peygamber “Ben helali haram kılmıyorum, haramı da helal kılmıyorum; fakat Allah’a yemin olsun ki Resûlullah’ın kızı ile Allah düşmanının kızı bir araya gelmez” der. Bu yüzden hadis çok eşliliği yasaklayan genel bir hüküm sayılmaz.',
    digerKaynaklar: ['Buhârî 3110'],
    ceviri: 'Resûlullah’ı (s.a.v.) minberde şöyle derken işittim: “Hişâm b. Mugîre oğulları, kızlarını Ali b. Ebî Tâlib’le evlendirmek için benden izin istediler. İzin vermiyorum, yine izin vermiyorum, yine izin vermiyorum! Ancak Ebû Tâlib’in oğlu kızımı boşayıp onların kızıyla evlenmek isterse o başka. Fâtıma benden bir parçadır; onu tedirgin eden beni tedirgin eder, onu inciten beni incitir.”',
  }),
  'sekiz-es-dordunu-sec-ebu-davud-2241': hadis('ebu-davud-2241', {
    kaynak: 'ebu-davud', numara: '2241', numaralandirma: 'Yaygın numara; metin Arnaût tahkikinden', ravi: 'Kays b. Hâris (bazı rivayetlerde Hâris b. Kays)', sihhat: 'hasen', hukmuVeren: 'Şuayb el-Arnaût: hasen; İbn Kesîr: isnadı hasen',
    not: 'İbn Abdülber bu konudaki rivayetlerin hepsinin senedinde kusur bulunduğunu, fakat aksini bildiren bir rivayet olmadığını ve genel ilkelerin bunları desteklediğini söyler (Arnaût’un dipnotunda aktarılır).',
    digerKaynaklar: ['İbn Mâce 1952', 'Gaylân b. Seleme rivayeti: Tirmizî 1128, İbn Mâce 1953'],
    ceviri: 'Müslüman olduğumda sekiz eşim vardı. Bunu Peygamber’e (s.a.v.) söyledim. “Onlardan dördünü seç” buyurdu.',
  }),
  'iki-es-bir-yana-egilen-ebu-davud-2133': hadis('ebu-davud-2133', {
    kaynak: 'ebu-davud', numara: '2133', numaralandirma: 'Yaygın numara; metin Arnaût tahkikinden', ravi: 'Ebû Hüreyre', sihhat: 'sahih', hukmuVeren: 'Şuayb el-Arnaût: isnadı sahih; el-Elbânî (İbn Mâce 1969): sahih',
    not: 'Tirmizî, bu sözü Hz. Peygamber’e ulaştıran tek râvinin Hemmâm olduğunu, onun da güvenilir bir hâfız olduğunu belirtir.',
    digerKaynaklar: ['Tirmizî 1141', 'İbn Mâce 1969'],
    ceviri: 'Kimin iki eşi olur da birine meylederse, kıyamet günü bir yanı eğik gelir.',
  }),
  'kalp-bolusumu-ebu-davud-2134': hadis('ebu-davud-2134', {
    kaynak: 'ebu-davud', numara: '2134', numaralandirma: 'Yaygın numara; metin Arnaût tahkikinden', ravi: 'Hz. Âişe', sihhat: 'sahih', hukmuVeren: 'İbn Kesîr ve Şuayb el-Arnaût: isnadı sahih',
    not: 'Senedi tartışmalıdır: Tirmizî, sahâbî adı anılmadan gelen (mürsel) rivayeti daha sahih bulur; Arnaût da birçok hadis imamının bunu tercih ettiğini belirtir.',
    digerKaynaklar: ['Tirmizî 1140', 'İbn Mâce 1971'],
    ceviri: 'Resûlullah (s.a.v.) eşleri arasında günlerini paylaştırır, âdil davranır ve şöyle derdi: “Allah’ım! Bu, benim elimde olandaki paylaştırmamdır. Senin elinde olup benim elimde olmayandan dolayı beni kınama.” Ebû Dâvûd der ki: Kalbi kastediyor.',
  }),
};

const konu = {
  baslik: 'Erkek dört kadınla evlenebilirken kadın neden evlenemez?',
  soru: 'Erkek dört kadınla evlenebilirken kadın neden birden çok erkekle evlenemez?',
  bolum: 'sorular',
  durum: 'incelemede',
  sira: 6,
  kisaCevap: 'Kur’an çok eşliliği başlatmadı, sınırladı. Nisâ 3, câhiliye Araplarında üst sınırı olmayan eş sayısını dörde indirdi, adaleti şart koştu ve haksızlıktan korkana tek eşi gösterdi. Bu bir emir değil, şartlı bir izindir. Evli kadının ikinci bir kocayla evlenememesi ise Nisâ 24’e ve âlimlerin görüş birliğine dayanır. Âlimlerin andığı başlıca hikmet, soyların karışmamasıdır. DNA testi babayı sonradan bulur; hüküm ise teste değil ayete dayanır.',
  gorsel: {
    tur: 'ozel', bilesen: 'OncesiSonrasi', ad: 'Öncesi / sonrası',
    veri: {
      baslik: 'Nisâ 3 neyi değiştirdi?',
      aciklama: 'Sınırsız sayı dörde indi; adaletsizlikten korkana tek eş gösterildi. Ortadaki halka kocayı, çevresindeki kareler aynı anda süren evlilikleri gösterir.',
      durumlar: [
        { id: 'oncesi', etiket: 'Öncesi', sayi: 10, acikUc: true, baslik: 'Üst sınır yok', metin: 'Rivayetlerde sekiz ve on eşli kişilerden söz edilir. Buradaki 10 kare yalnız bir örnektir; sınır değildir.' },
        { id: 'sonrasi', etiket: 'Nisâ 3 sonrası', sayi: 4, acikUc: false, baslik: 'En çok dört, adalet şartıyla', metin: 'Dört bir hedef değil, tavandır. Fazlası olanlara “dördünü seç” dendi.' },
        { id: 'korku', etiket: 'Adaletsizlik korkusu varsa', sayi: 1, acikUc: false, baslik: 'Tek eş', metin: 'Ayet, eşler arasında âdil davranamamaktan korkana tek eşi gösterir.' },
      ],
      satirlar: [
        { konu: 'Eş sayısı', oncesi: 'Belirlenmiş bir üst sınır yoktu.', sonrasi: 'En çok dört.' },
        { konu: 'Şart', oncesi: 'Sayıya bağlı bir adalet şartı aranmazdı.', sonrasi: 'Geceleme, yiyecek, giyecek ve barınmada adalet gerekir; korkusu olan tek eşle yetinir.' },
        { konu: 'Yetim kızlar', oncesi: 'Velisi, hakkı olan mehri vermeden onunla evlenebiliyordu.', sonrasi: 'Hakkını tam vermeyen veliye bu evlilik yasaklandı.' },
        { konu: 'Çocuğun babası', oncesi: 'Bazı birleşmelerde babayı annenin seçimi veya benzetme belirlerdi.', sonrasi: 'Bu türler kaldırıldı; velisinden isteme ve mehirle yapılan nikâh kaldı.' },
      ],
      kaynaklar: [
        { ad: 'Kurtubî, 5/12', url: bul('kurtubi-sinirsiz').url },
        { ad: 'Taberî, 6/361-363', url: bul('taberi-katade').url },
        { ad: 'Menâr, 4/292', url: bul('menar-cahiliye').url },
        { ad: 'Ebû Dâvûd 2241', url: bul('ebu-davud-2241').url },
        { ad: 'Tirmizî 1128', url: bul('tirmizi-1128').url },
        { ad: 'Kâsânî, 2/332', url: bul('kasani-adalet').url },
        { ad: 'Buhârî 4574', url: bul('buhari-4574').url },
        { ad: 'Buhârî 5127', url: bul('buhari-5127').url },
      ],
    },
  },
  dayanaklar: ['ayet', 'hadis', 'icma'],
  etiketler: ['evlilik', 'çok eşlilik', 'adalet', 'nesep', 'kadın'],
  terimler: ['nesep', 'iddet', 'cahiliye', 'icma', 'mehir'],
  ilgili: ['peygamberin-evlilikleri', 'miras', 'zina'],
  ayetler: [
    {
      ref: '4:3', asama: 'Sınır ve şart', ozet: 'Eş sayısını dörtle sınırlar; adaletsizlikten korkana tek eşi gösterir.',
      aciklama: 'Ayet söze çok eşlilikle değil, yetim hakkıyla başlar. Ardından izin gelir: iki, üç, dört. Hemen arkasından fren: âdil davranamamaktan korkarsanız bir tane. İbn Kesîr, dörtten fazlası caiz olsaydı bu izin cümlesinde anılacağını söyler. Dahhâk ve Hasan-ı Basrî’ye göre ayet, erkeğin dilediği kadar kadınla evlenebildiği eski uygulamayı kaldırıp dörtle sınırlamıştır. Cessâs ayeti basamak basamak okur: dörtte korkan üçe, üçte korkan ikiye, ikide korkan bire iner.',
      aciklamaAtiflari: a('ibn-kesir-sinir', 'kurtubi-sinirsiz', 'cessas-basamak'),
      inisOlayi: {
        metin: 'Hz. Âişe’ye göre ayet, velilerin himayelerindeki yetim kızlarla, malına ve güzelliğine göz dikip hakkı olan mehri vermeden evlenmesi üzerine inmiştir. Taberî’nin aktardığı bir başka rivayette, on ya da daha çok kadınla evlenen kimselerin parası bitince yetim malına el uzattığı anlatılır. Saîd b. Cübeyr, Süddî ve Katâde ise şöyle açıklar: yetimin hakkından korktuğunuz gibi, kadınların hakkını çiğnemekten de korkun.',
        not: 'Üç açıklama da aynı yere çıkar: ayetin derdi, güçsüzün hakkını korumaktır. Taberî bunlardan sonuncusunu tercih eder.',
        hadisler: ['nisa-3-yetim-kizlar-buhari-4574'], atiflar: a('taberi-kureys', 'taberi-tercih'),
      },
    },
    {
      ref: '4:129', asama: 'Kalbin payı', ozet: 'Eşler arasında tam eşitliğin güç yetmez bir iş olduğunu söyler, birini askıda bırakmayı yasaklar.',
      aciklama: 'İki ayet yan yana okununca bir soru doğar: Nisâ 3 adalet istiyor, Nisâ 129 “güç yetiremezsiniz” diyor. Kurtubî ve İbn Kesîr burada güç yetmeyenin sevgi ve gönül meyli olduğunu belirtir. Mücâhid’in sözü bunu tamamlar: geceleri ve harcamaları eşit paylaştırın, çünkü bu elinizdedir. Ayet böylece hem insanın sınırını kabul eder hem de bu sınırı bahane etmeyi yasaklar.',
      aciklamaAtiflari: a('kurtubi-4-129', 'ibn-kesir-4-129', 'kurtubi-mucahid'),
    },
    {
      ref: '4:24', asama: 'Kadının tarafı', ozet: 'Evli kadınları, kendileriyle evlenilmesi haram olanlar arasında sayar.',
      aciklama: 'Kadının aynı anda ikinci bir kocasının olamayacağının Kur’an’daki dayanağı burasıdır. İbn Kesîr ayetteki kelimeyi “evli kadınlar” diye açıklar. Ayetin devamındaki istisna savaş esirleriyle ilgilidir; bunu Derin bölümünde ayrıca ele aldık.',
      aciklamaAtiflari: a('ibn-kesir-4-24'),
    },
  ],
  adimlarBasligi: 'Delil: iki hükme nasıl varıldı?',
  hukumAdimlari: [
    { dayanak: 'ayet', metin: 'Erkek için izin Nisâ 3’ten gelir ve aynı cümlede sınırlanır. Elmalılı, çok eşliliğin aslında yalnız bir müsaade olduğunu, haksızlık korkusu varsa mekruh sayıldığını söyler.', atiflar: a('elmalili-ibaha') },
    { dayanak: 'hadis', metin: 'Sınır kâğıt üzerinde kalmadı, uygulandı: Müslüman olduğunda sekiz eşi olan bir sahâbîye Hz. Peygamber dördünü seçmesini söyledi. On eşi olan Gaylân b. Seleme hakkındaki rivayet de aynı yöndedir. İbn Abdülber, bunun aksini bildiren hiçbir rivayet bulunmadığını ve genel ilkelerin bu sınırı desteklediğini söyler. Rivayetlerin senetleri hakkındaki değerlendirmeler Derin bölümündedir.', hadisler: ['sekiz-es-dordunu-sec-ebu-davud-2241'], atiflar: a('tirmizi-1128', 'ibn-abdilber-senet') },
    { dayanak: 'icma', metin: 'Dörtten fazlasının helal olmadığında ve eşler arasında günleri âdil paylaştırmanın vacip olduğunda görüş birliği aktarılır. Hz. Peygamber’in durumu ona özel sayılır ve ayrı bir sorunun konusudur.', atiflar: a('icma-dort', 'icma-adalet', 'mugni-dort') },
    { dayanak: 'ayet', metin: 'Kadın için hüküm Nisâ 24’e dayanır: evli bir kadınla evlenmek haramdır.', atiflar: a('ibn-kesir-4-24') },
    { dayanak: 'icma', metin: 'İbn Hazm, geçerli bir nikâhla evli olan kadının, bu evlilik sona ermeden başka biriyle evlenmesinin haram olduğunda âlimlerin birleştiğini aktarır.', atiflar: a('icma-kadin') },
  ],
  hikmetler: [
    { baslik: 'Soyun belli olması', metin: P('İbn Kayyim bu soruyu yüzyıllar önce ele alır. Cevabında, kadın iki ya da daha çok kocayla evli olsaydı soyların kaybolacağını ve kocalar arasında kavga çıkacağını söyler. İbn Kudâme de boşanan kadının beklediği sürenin (iddet) soyların karışmaması için konduğunu belirtir.', 'Soy yalnız bir merak konusu değildir: Nisâ 11’de miras payları, Nisâ 23’te evlenme yasakları kan bağı üzerinden sayılır. Babalık belirsizleşince bunlar da belirsizleşir.'), atiflar: a('ibn-kayyim-hikmet', 'mugni-iddet-nesep') },
    { baslik: 'Sınırın kendisi', metin: 'Hanefî âlim Kâsânî’ye göre iznin bir sayıyla sınırlanmasının sebebi, sayı arttıkça haksızlığın da kaçınılmaz olmasıdır. Yani dört sayısı, teşvik için değil haksızlığı durdurmak için konmuş bir tavandır.', atiflar: a('kasani-sinir') },
    { baslik: 'Sahipsiz kalanı korumak', metin: 'Elmalılı, izin verilmesindeki bir faydayı kadınların sefalete düşmesine meydan vermemek diye anlatır. Menâr tefsiri de savaşların çok sayıda erkeği alıp götürdüğü toplumları örnek verir. Bunlar istisnai hâllere bakan açıklamalardır; her çok eşli evliliği haklı çıkarmaz.', atiflar: a('elmalili-himaye', 'menar-savas') },
  ],
  itirazlar: [
    {
      itiraz: 'Gerekçe soyun karışmasıysa bugün DNA testi var. Babanın kim olduğu kolayca öğrenilir. O hâlde yasağın sebebi ortadan kalkmadı mı?',
      cevap: P('Yasağın sebebi ortadan kalkmadı; çünkü hüküm bu gerekçeyle değil, ayetle kondu. Soyun korunması, âlimlerin gösterdiği hikmettir. Fıkıhta bunun açık bir örneği var: İbn Kudâme, rahimde çocuk olmadığı bilindiği hâlde de iddetin gerekebileceğini söyler. Demek ki soy bilgisi tamamlanınca hüküm kendiliğinden düşmez.', 'Test, babanın kim olduğunu söyler; kimin babalık edeceğini, çocuğun hangi evde büyüyeceğini söylemez. Test sonradan gelir, evlilik ise ilişkiyi baştan kurar.', 'DNA testinin gücünü teslim etmek gerekir: Uluslararası İslam Fıkıh Akademisi 2012’deki kararında onu, babalığı belirlemede neredeyse hiç yanılmayan bir yöntem diye anar. Buna rağmen Mekke’de toplanan fıkıh meclisinin, evlilik içinde doğan çocuğun soyunun DNA ile reddedilmesini caiz görmediği aktarılır. Yani bu kararda test tanınır, ama evlilik içinde kurulan soy bağını bozmak için kullanılmaz.', 'Cevabın sınırı: vahyi delil kabul etmeyen biriyle konuşma soydan değil, “hüküm nereden gelir?” sorusundan başlamalıdır.'),
      atiflar: a('iifa-dna', 'mugni-iddet-rahim-bos', 'rabita-dna'),
    },
    {
      itiraz: 'Bu açık bir eşitsizlik. Kadın da kıskanır, onun da kalbi kırılır. Neden yalnız erkeğe izin var?',
      cevap: P('Nisâ 3 erkeğe sınırsız bir ayrıcalık vermez; var olan sınırsızlığı keser ve sorumluluk yükler. Eşlerin her birine geceleme, yiyecek, giyecek ve barınmada eşit davranmak zorunludur. Bunu yapamamaktan korkana tek eş gösterilir. Şâfiî ve Hanbelî kitaplarında, ihtiyaç yoksa tek eşle yetinmek daha iyi (müstehap) görülür.', 'Kadının elinde bir yol da vardır: Hanbelîlere göre nikâhta “üzerime evlenmeyeceksin” diye şart koşabilir; koca uymazsa nikâhı bozabilir. Mâlik, Ebû Hanîfe ve Şâfiî ise bu şartı bağlayıcı saymaz.', 'Kadının kırgınlığı gerçektir ve hafife alınmaz. Hz. Peygamber, kızı Fâtıma’nın üzerine evlenilmek istendiğinde “onu inciten beni incitir” demiştir. Bu söz genel bir yasak değildir; başka bir rivayette olayın özel yönü de belirtilir.', 'Cevabın sınırı: iki tarafın kuralı aynı değildir ve bunlar farkı daraltır, ortadan kaldırmaz; mümin burada Allah’ın hikmetine güvenir, ama bu güven bir erkeğin haksızlığını örtmek için kullanılamaz.'),
      hadisler: ['fatima-uzerine-evlilik-buhari-5230'],
      atiflar: a('kasani-adalet', 'ravza-mustehap', 'kessaf-mustehap', 'mugni-sart', 'mugni-sart-karsi', 'buhari-3110'),
    },
    {
      itiraz: 'Nisâ 129 “adaleti sağlayamazsınız” diyor. Öyleyse Kur’an çok eşliliği aslında yasaklamış olmaz mı?',
      cevap: P('Hayır, tefsirlerdeki yaygın okuma iki ayeti birbirini tamamlar biçimde anlar: güç yetmeyen kısım sevgidir, istenen kısım ise paylaştırma ve geçimdir. Ayetin devamı da birden çok eşin bulunduğu bir evde nasıl davranılacağını anlatır.', 'İtirazın yakaladığı bir gerçek de var: izin geniş değildir. Muhammed Abduh iki ayeti birlikte okuyunca iznin son derece dar olduğunu, neredeyse bir zaruret gibi durduğunu söyler ve adaletsizlik korkusu varken çok eşliliğin kesinlikle haram olduğunu belirtir. Elmalılı da âdil davranamayacağını bilerek evlenenin günahkâr olacağını, fakat nikâhının geçersiz sayılmayacağını yazar.'),
      hadisler: ['kalp-bolusumu-ebu-davud-2134'],
      atiflar: a('kurtubi-4-129', 'menar-dar', 'menar-haram', 'elmalili-asim'),
    },
  ],
  bolumler: [
    { baslik: 'Değişen yalnız sayı değildi', metin: 'Hz. Âişe, câhiliye döneminde birkaç erkeğin aynı kadınla birlikte olduğu türleri anlatır. Çocuğun babasını bazen annenin seçimi, bazen de benzetme yapan kişiler belirlerdi. İslam bunların hepsini kaldırdı; geriye velisinden isteme ve mehirle yapılan nikâh kaldı. Böylece eş sayısıyla birlikte babalığın nasıl belirlendiği de değişti.', hadisler: ['cahiliye-nikahlari-buhari-5127'] },
    { baslik: 'Tavsiye mi, izin mi?', metin: P('Çok eşlilik İslam’da bir ibadet ya da övünç değildir. Şâfiî âlim Nevevî, açık bir ihtiyaç yokken tek eşle yetinmenin daha iyi olduğunu yazar; Hanbelî âlim Buhûtî de aynı yöndedir ve gerekçesi çarpıcıdır: fazlası, insanı harama düşme tehlikesiyle karşı karşıya bırakır.', 'Hz. Peygamber’in uyarısı da serttir: eşlerinden birine meyledip ötekini ihmal eden, kıyamet günü bir yanı eğik gelecektir.'), hadisler: ['iki-es-bir-yana-egilen-ebu-davud-2133'], atiflar: a('ravza-mustehap', 'kessaf-mustehap', 'menar-ruhsat') },
    { baslik: 'Bugün ne durumda?', metin: P('Pew’un 2020’de yayımladığı değerlendirmeye göre dünya nüfusunun yalnız yaklaşık yüzde 2’si çok eşli hanelerde yaşıyor. Afganistan, Pakistan, Bangladeş, İran ve Mısır’da birden çok eşle yaşayan Müslüman erkeklerin oranı yüzde 1’in altında. En yaygın olduğu yer Batı ve Orta Afrika; orada başka dinlerden insanlar arasında da görülüyor.', 'Türkiye’de ise medenî kanuna göre evliyken yapılan ikinci evlilik mutlak butlanla batıldır; evliyken başkasıyla evlenme işlemi yaptırmak da suçtur. Dinî iznin varlığı bu hukuku ortadan kaldırmaz.'), atiflar: a('pew-oran', 'pew-ulkeler', 'tmk-145', 'tck-230') },
    { baslik: 'Dörde indirme rivayetlerinin senedi', katman: 'derin', metin: 'Sekiz eşi olan sahâbînin rivayetini Şuayb el-Arnaût hasen sayar, İbn Kesîr de isnadını hasen bulur. Gaylân b. Seleme rivayetinin Tirmizî’deki senedini Buhârî hatalı bulur; İbn Kesîr ise diğer rivayetlerin onu desteklediğini savunur. İbn Abdülber bu konudaki rivayetlerin hepsinin senedinde kusur görür, ama aksini söyleyen bir rivayet bulunmadığını ve genel ilkelerin bunları desteklediğini ekler. Sınırın öteki dayanakları ayet ve âlimlerin görüş birliğidir.', atiflar: a('tirmizi-1128', 'ibn-kesir-gaylan', 'ibn-abdilber-senet', 'icma-dort') },
    { baslik: 'Hikmet açıklamaları üzerine notlar', katman: 'derin', metin: P('Açtığımız klasik metinler hikmet olarak mirası değil soyu anar; miras bağlantısını biz ayetlerden kurduk. DNA testinden sonra “soy asla bilinemez” savunması da artık geçerli değildir; hikmeti anlatırken buna dayanmayız.', 'Eski âlimlerin bazı açıklamalarını bugün aynen savunamayız. İbn Kayyim erkekle kadın arasındaki farkı kadının “soğuk mizacı” ve evde kapalı yaşamasıyla da açıklar; bu, çağının tıp anlayışı ve âdetidir, ayetin sözü değildir.'), atiflar: a('ibn-kayyim-hikmet', 'iifa-dna', 'ibn-kayyim-mizac') },
    { baslik: 'Tarihte çok kocalılık var mı?', katman: 'derin', metin: 'Az görülmüştür ama hiç yok değildir: 2012 tarihli bir tarama, bilinen Himalaya ve Markiz örneklerinin dışında buna izin veren 53 toplum saymıştır. “Hiçbir toplumda olmamıştır” demek doğru olmaz.', atiflar: a('starkweather') },
    { baslik: 'Sosyal bilim ne diyor?', katman: 'derin', metin: P('Bulgular iki yönlüdür. Bir yandan, kayıtlı toplumların yaklaşık yüzde 85’i erkeğin birden çok kadınla evlenmesine izin vermiştir ve araştırmacılar çok kocalı erkeklerin babalık belirsizliği yaşadığını yazar.', 'Öte yandan aynı çalışma, tek eşliliğin kural olmasının suç oranlarını ve aile içi çatışmayı azalttığını savunur. Bu, çok eşliliğin toplumsal bedelinin ciddiye alınması gerektiğini gösterir. Abduh da kendi döneminde benzer bir sonuca varmış, âlimleri bu meseleyi yeniden düşünmeye çağırmıştı.'), atiflar: a('henrich-yuzde85', 'henrich-babalik', 'henrich-ozet') },
    { baslik: 'Ayetlerdeki cariye ve esir ifadeleri', katman: 'derin', metin: P('Nisâ 3’te “bir tane” dedikten sonra cariyelere de değinilir; Nisâ 24’teki istisnayı İbn Kesîr savaş esiri kadınlarla açıklar. Klasik fıkıh bu durumda esaret öncesi evliliğin sona erdiğini kabul etmiştir. Bu hükümler köleliğin yaşayan bir kurum olduğu bir dünyaya aittir.', 'Bu ağır konu birkaç cümleyle geçiştirilemez ve bu sayfanın sorusu değildir. Burada anmamızın sebebi, ayetleri eksik aktarmış olmamaktır.'), atiflar: a('kurtubi-cariye', 'ibn-kesir-4-24-esir') },
  ],
  tefsirler: [
    { mufessir: "Taberî (ö. h. 310) · Câmiu'l-beyân", ozet: 'Ayet hakkındaki açıklamaları sıralar ve şunu tercih eder: yetimlere haksızlıktan korktuğunuz gibi kadınlara haksızlıktan da korkun; birden dörde kadar, ancak haksızlık etmeyeceğinizden emin olduğunuz kadarıyla evlenin. Katâde’den, câhiliyede erkeğin on ya da daha az kadınla evlendiğini, ayetin bunu dörde indirdiğini aktarır.', atiflar: a('taberi-tercih', 'taberi-katade') },
    { mufessir: "Kurtubî (ö. h. 671) · el-Câmi' li-ahkâmi'l-Kur'ân", ozet: 'Adalet korkusunda tek eşin gösterilmesini, paylaştırma ve iyi geçimin vacip olduğuna delil sayar. Yetimler hakkındaki korkunun iznin şartı olmadığını da belirtir: yetimlere haksızlıktan korkmayan kimse de dörde kadar evlenebilir.', atiflar: a('kurtubi-adalet', 'kurtubi-korku-genel') },
    { mufessir: "İbn Kesîr (ö. h. 774) · Tefsîru'l-Kur'âni'l-azîm", ozet: 'Âdil davranamamaktan korkanın tek eşle yetinmesi gerektiğini söyler. Ayetin son sözünü, çoğunluk gibi, “haksızlık etmemeniz için en uygun olan budur” diye anlar. Bazı Şiî gruplara nispet edilen, dokuza kadar ya da sınırsız evliliğe izin veren görüşü anar ve görüş birliğine aykırı sayar.', atiflar: a('ibn-kesir-tek', 'ibn-kesir-la-teulu', 'ibn-kesir-icma') },
    { mufessir: "Elmalılı Muhammed Hamdi Yazır (ö. 1942) · Hak Dini Kur'an Dili", ozet: 'Çok eşliliği yalnız bir müsaade olarak niteler, haksızlık korkusunda mekruh sayar. Bir kayıt da düşer: ayet bazı hâllerde bunun mendup, hatta vacip olabileceğini sezdirir. Nisâ 129’u açıklarken Nisâ 3’ün tek eşe teşvik ettiğini söyler. İzni de büsbütün reddetmez: zinadan korunma ve kadınların sahipsiz kalmaması gibi sebepler sayar.', atiflar: a('elmalili-ibaha', 'elmalili-tek-es', 'elmalili-himaye') },
    { mufessir: "Muhammed Abduh ve Reşîd Rızâ · Tefsîrü'l-Menâr", ozet: 'Abduh, adaletsizlik korkusunda çok eşliliği kesin haram görür; ancak böyle kıyılan nikâhın geçersiz olmayacağını da ekler. Reşîd Rızâ, evlilikte aslolanın bir erkeğe bir kadın olduğunu, çok eşliliğin zorunlu hâller için verilmiş bir ruhsat olduğunu yazar.', atiflar: a('menar-haram', 'menar-butlan', 'menar-asil') },
  ],
  gorusAyriligi: { metin: 'Dört mezhep, sınırın dört olduğunda ve paylaştırmada adaletin gerektiğinde birleşir. Ayrıldıkları yerlerden biri, kadının nikâhta “üzerime evlenmeyeceksin” şartını koşmasının kocayı bağlayıp bağlamadığıdır. Diyanet’in Din İşleri Yüksek Kurulu da 2026’daki kararında, nikâhın amacına ve dinin emirlerine aykırı olmayan şartlara uyulmasını esas kabul eder; kararın okuduğumuz metninde ikinci evlilik örneği geçmez.', atiflar: a('bidaye-dort', 'diyk-sart') },
  mezhepler: [
    { mezhep: 'hanefi', gorus: 'Kâsânî’ye göre koca, eşleri arasında geceleme, yiyecek, içecek, giyecek ve barınmada eşit davranmak zorundadır; adaletsizlik korkusunda ayet tek eşe çağırır. “Üzerime evlenmeyeceksin” şartı bağlayıcı sayılmaz.', atiflar: a('kasani-adalet', 'kasani-tek', 'mugni-sart-karsi') },
    { mezhep: 'maliki', gorus: 'İbn Rüşd’ün aktardığına göre Mâlik bu şartı kendi başına bağlayıcı saymaz; koca bunu bir boşama veya köle azadı yeminine bağlamışsa hüküm değişir.', atiflar: a('bidaye-sart') },
    { mezhep: 'safii', gorus: 'Nevevî, açık bir ihtiyaç olmadıkça birden fazla kadınla evlenmemeyi müstehap görür. Şâfiî’ye göre “üzerime evlenmeyeceksin” şartı kocayı bağlamaz.', atiflar: a('ravza-mustehap', 'mugni-sart-karsi') },
    { mezhep: 'hanbeli', gorus: 'Tek eş iffetini korumaya yetiyorsa onunla yetinmek müstehaptır. Kadının koştuğu “üzerime evlenmeyeceksin” şartı bağlayıcıdır; koca uymazsa kadın nikâhı feshedebilir.', atiflar: a('kessaf-mustehap', 'mugni-sart') },
  ],
};

// Katlamalı YAML (>-) tek boş satırı tek satır sonuna çevirir; paragraf için iki boş satır gerekir.
const NOT = '# Bu içerik İNCELEMEDEDİR. Kaynaklarıyla karşılaştırılıp onaylanmadan "durum: onayli" yapılmamalıdır.\n';
const PARA = (yaml) => yaml.split('\n').map((s) => {
  const g = /^\s*/.exec(s)[0];
  return s.includes(' ¶ ') || s.trim().startsWith('¶') || s.trim().endsWith('¶') ? s.split(/\s*¶\s*/).map((p) => (p.trim() ? g + p.trim() : '')).join('\n\n\n') : s;
}).join('\n');
const dosyalar = { 'src/content/konular/cok-eslilik.md': `---\n${NOT}${PARA(yaz(konu))}\n---\n` };
for (const [id, k] of Object.entries(kaynaklar)) { const y = `src/content/kaynaklar/${id}.yaml`; if (!existsSync(join(KOK, y))) dosyalar[y] = yaz(k) + '\n'; }
const BENIM = process.argv.includes('--hadis-yenile') ? ['cahiliye-nikahlari-buhari-5127', 'fatima-uzerine-evlilik-buhari-5230', 'iki-es-bir-yana-egilen-ebu-davud-2133', 'kalp-bolusumu-ebu-davud-2134'] : [];
for (const [id, h] of Object.entries(hadisler)) { const y = `src/content/hadisler/${id}.yaml`; if (BENIM.includes(id) || !existsSync(join(KOK, y))) dosyalar[y] = NOT + yaz(h) + '\n'; }
console.log('Özet kelime:', konu.kisaCevap.split(/\s+/).length);
dosyalariYaz(KOK, dosyalar);
