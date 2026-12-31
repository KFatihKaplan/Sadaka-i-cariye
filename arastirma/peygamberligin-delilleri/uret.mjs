// "HZ. MUHAMMED'İN PEYGAMBERLİĞİ AKILLA NASIL TEMELLENDİRİLİR?" KONUSUNU ÜRETEN BETİK
// Türkçe metin burada; alıntı, yer ve adres kaynaklar.json / hadisler.json dosyalarından gelir
// (onları ayikla.mjs indirilen sayfalardan keser). Var olan kaynak/hadis dosyası atlanır;
// bu betiğin kendi hadis dosyalarını yenilemek için --yenile ekleyin.
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { dosyalariYaz, temizle, yamlYaz as yaz } from '../../scripts/lib/icerik-yaz.mjs';

const BURASI = dirname(fileURLToPath(import.meta.url));
const KOK = join(BURASI, '..', '..');
const oku = (ad) => JSON.parse(readFileSync(join(BURASI, ad), 'utf8')).kayitlar;
const K = oku('kaynaklar.json'), H = oku('hadisler.json');
const bul = (id) => K.find((k) => k.id === id) ?? (() => { throw new Error('kayıt yok: ' + id); })();
const a = (...idler) => idler.map((id) => {
  const k = bul(id);
  return { kaynak: k.eser, yer: k.cilt_sayfa, url: k.url, alinti: temizle(k.ozgun_metin), ...(k.dil && { alintiDili: k.dil }) };
});

const kaynaklar = {
  'el-munkiz': { yazar: 'Gazzâlî', vefat: 'h. 505', eser: 'el-Münkız mine’d-dalâl', baski: 'nşr. Abdülhalîm Mahmûd, Dâru’l-Kütübi’l-Hadîse, Mısır', url: 'https://shamela.ws/book/9246', tur: 'kelam' },
  'mealimu-usulid-din': { yazar: 'Fahreddin er-Râzî', vefat: 'h. 606', eser: 'Meâlimü usûli’d-dîn', baski: 'thk. Tâhâ Abdürraûf Sa‘d, Dâru’l-Kitâbi’l-Arabî, Lübnan', url: 'https://shamela.ws/book/6372', tur: 'kelam' },
  'serhul-isfahaniyye': { yazar: 'İbn Teymiyye', vefat: 'h. 728', eser: 'Şerhu’l-Akīdeti’l-İsfahâniyye', baski: 'thk. Muhammed b. Riyâd el-Ahmed, el-Mektebetü’l-Asriyye, Beyrut, 1. baskı, 1425', url: 'https://shamela.ws/book/11248', tur: 'kelam' },
  'es-sifa': { yazar: 'Kādî İyâz', vefat: 'h. 544', eser: 'eş-Şifâ bi-ta‘rîfi hukūkı’l-Mustafâ', baski: 'Şümünnî hâşiyesiyle, Dâru’l-Kütübi’l-İlmiyye, Beyrut, 1399/1979', url: 'https://shamela.ws/book/1753', tur: 'siyer' },
  'watt-prophet-statesman': { yazar: 'W. Montgomery Watt', eser: 'Muhammad: Prophet and Statesman', baski: 'Oxford University Press, 1961 (Fordham Üniversitesi Internet Medieval Sourcebook’taki bölüm)', url: 'https://sourcebooks.web.fordham.edu/med/watt.asp', tur: 'siyer', dil: 'en' },
  'tesei-2018': { yazar: 'Tommaso Tesei', eser: '“The Romans Will Win!” Q 30:2–7 in Light of 7th c. Political Eschatology', baski: 'Der Islam 95/1 (2018), s. 1-29', url: 'https://doi.org/10.1515/islam-2018-0001', tur: 'tarih', dil: 'en' },
  'silverstein-2020': { yazar: 'Adam J. Silverstein', eser: 'Q 30:2–5 in Near Eastern Context', baski: 'Der Islam 97/1 (2020), s. 11-42', url: 'https://doi.org/10.1515/islam-2020-0002', tur: 'tarih', dil: 'en' },
  'vasiliev-byzantine': { yazar: 'A. A. Vasiliev', eser: 'A History of the Byzantine Empire', baski: 'çevrimiçi metin, ellopos.net', url: 'https://www.ellopos.net/Elpenor/vasilief/persian-wars-avars-slavs.asp', tur: 'tarih', dil: 'en' },
};

const BUH = { kaynak: 'buhari', sihhat: 'sahih', hukmuVeren: 'Buhârî’nin Sahîh’inde yer alır' };
const tanim = {
  'hirakl-ebu-sufyan-buhari-7': { ...BUH, not: 'Uzun hadisin yalnız doğrulukla ilgili bölümleri verildi. Ebû Süfyân konuşma sırasında Müslüman değildi; olayı sonradan anlattı.' },
  'hatice-teselli-buhari-3': { ...BUH, not: 'İlk vahiy hadisinin yalnız Hz. Hatice ile ilgili bölümü verildi.' },
  'safa-tepesi-buhari-4770': BUH,
  'ukbe-kabe-buhari-3856': BUH,
  'akabe-gunu-buhari-3231': BUH,
  'vefatta-biraktigi-buhari-2739': BUH,
  'zirh-rehin-buhari-2916': BUH,
  'beni-nadir-geliri-buhari-2904': BUH,
  'hasir-izi-buhari-4913': { ...BUH, not: 'Uzun hadisin yalnız hasırla ilgili bölümü verildi.' },
  'sukreden-kul-buhari-4837': { ...BUH, digerKaynaklar: ['Buhârî 1130, 4836 (Mugīre b. Şu‘be’den)'] },
  'gunes-tutulmasi-buhari-1060': BUH,
  'rum-ibn-abbas-tirmizi-3193': { kaynak: 'tirmizi', sihhat: 'hasen', hukmuVeren: 'Tirmizî: hasen-garîb (Beşşâr Avvâd neşrindeki ibare)', not: 'Bu rivayette süre beş yıldır; Tirmizî 3194’te altı yıl geçer.' },
  'rum-niyar-tirmizi-3194': { kaynak: 'tirmizi', sihhat: 'hasen-sahih', hukmuVeren: 'Tirmizî: hasen-sahih-garîb; “yalnız İbn Ebü’z-Zinâd’ın hadisi olarak biliyoruz” der' },
};
const hadisler = Object.fromEntries(Object.entries(tanim).map(([id, t]) => {
  const k = H.find((x) => x.id === id);
  if (!k) throw new Error('hadis yok: ' + id);
  return [id, { durum: 'incelemede', kaynak: t.kaynak, numara: k.numara, numaralandirma: k.numaralandirma, bolum: k.bolum, ravi: k.ravi, sihhat: t.sihhat, hukmuVeren: t.hukmuVeren, not: t.not, ...(t.digerKaynaklar && { digerKaynaklar: t.digerKaynaklar }), url: k.url, ceviriTuru: 'editor-meali', ceviri: k.turkce_aktarim, arapca: temizle(k.ozgun_metin) }];
}));

// ---------------------------------------------------------------- GÖRSEL
const HK = (id, ad) => ({ ad, url: H.find((h) => h.id === id).url });
const G = (id, ad) => ({ ad, url: bul(id).url });
const gorsel = {
  baslik: 'Delil, itiraz, cevap',
  aciklama: 'Bir delil seç. Önce delili oku, sonra itirazı, en son cevabı aç. Her kartın altında o delilin hangi açıklamayı zayıflattığı yazar.',
  aciklamalar: [
    { id: 'yalan', ad: 'Bilerek yalan söyledi' },
    { id: 'cikar', ad: 'Çıkar peşindeydi' },
    { id: 'yanilma', ad: 'İçtenlikle yanıldı' },
  ],
  olcu: { zayiflatir: 'Bunu zayıflatır', yetmez: 'Buna tek başına yetmez' },
  olcuNotu: 'Bu ölçü sayfayı hazırlayanın değerlendirmesidir; bir kaynaktan alınmamıştır.',
  kartlar: [
    { ad: 'Doğruluk ünü', delil: 'Peygamberlikten önce de aralarında yaşadı. Kureyş, “Senden doğruluktan başka bir şey görmedik” dedi. O sırada karşısında olan Ebû Süfyân da ona yalan yakıştıramadı.', itiraz: 'Dürüst bir insan da yanılabilir. Ya da sonradan değişebilir.', cevap: 'Doğru. Bu delil yanılmayı değil, bilerek yalanı zayıflatır: İnsanlara yalan söylemekten kaçınan birinin Allah adına yalan söylemesi beklenmez.', zayiflatir: ['yalan'], kaynaklar: [HK('safa-tepesi-buhari-4770', 'Buhârî 4770'), HK('hirakl-ebu-sufyan-buhari-7', 'Buhârî 7')] },
    { ad: 'Çektiği zorluklar', delil: 'Kâbe’nin yanında boğazı sıkıldı. Akabe gününü Uhud’dan daha ağır diye andı. Yine de vazgeçmedi ve ona eziyet edenlerin soyu için umut besledi.', itiraz: 'İnsanlar yanlış davalar için de acı çeker. Acı, davanın doğru olduğunu göstermez.', cevap: 'Evet, acı tek başına davayı doğrulamaz. Ama kişinin söylediğine inandığını gösterir; bile bile uydurduğu bir söz için böyle bir bedel ödemesi zor açıklanır.', zayiflatir: ['yalan', 'cikar'], kaynaklar: [HK('ukbe-kabe-buhari-3856', 'Buhârî 3856'), HK('akabe-gunu-buhari-3231', 'Buhârî 3231'), G('watt-samimi', 'Watt, Prophet and Statesman')] },
    { ad: 'Reddettiği teklifler', delil: 'Siyer kitaplarına göre Kureyş ona mal, liderlik ve krallık önerdi; karşılığında davasını bırakmasını istedi. Kabul etmedi.', itiraz: 'Bu sahne kopuk senetli bir rivayete dayanıyor. Ayrıca belki daha büyüğünü bekliyordu.', cevap: 'Senet gerçekten kopuk; ayrıntılarına kesin gözle bakılmaz. Ama Kur’an da onu vahiyden caydırmaya çalıştıklarını anlatır (İsrâ 73). Mekke’de zayıf ve yalnızken bunu geri çevirmek, çıkar hesabıyla kolay açıklanmaz.', zayiflatir: ['cikar'], kaynaklar: [G('ibn-hisam-utbe', 'İbn Hişâm, c. 1, s. 293'), G('tb-73', 'Taberî, c. 15, s. 15')] },
    { ad: 'Fetihten sonraki sade hayat', delil: 'Fetihler birbirini izlemişti, ama vefat ettiğinde geride para bırakmadı; zırhı arpa karşılığında rehindi.', itiraz: 'Ama gelirleri vardı. Nadîroğulları’nın malları ona ayrılmıştı.', cevap: 'Evet, vardı ve kaynaklar bunu saklamaz. Hz. Ömer’e göre ailesinin yıllık geçimini ayırır, gerisini savunmaya harcardı. Yoksulluğu imkânsızlıktan değil, seçimdendi.', zayiflatir: ['cikar'], kaynaklar: [HK('vefatta-biraktigi-buhari-2739', 'Buhârî 2739'), HK('zirh-rehin-buhari-2916', 'Buhârî 2916'), HK('beni-nadir-geliri-buhari-2904', 'Buhârî 2904')] },
    { ad: 'Geceleri ibadeti', delil: 'Evinde, geceleyin, ayakları çatlayıncaya kadar namaz kılardı. Bunu eşi Hz. Âişe anlatır.', itiraz: 'Başka dinlerin zahitleri de geceleri ibadet eder. Bu, dinlerinin doğru olduğunu göstermez.', cevap: 'Doğru; ibadet samimiyeti gösterir, tek başına peygamberliği değil. Buradaki incelik şu: İnsan uydurduğunu bildiği bir Tanrı sözü için, kimsenin görmediği saatte ayakta durmaz.', zayiflatir: ['yalan'], kaynaklar: [HK('sukreden-kul-buhari-4837', 'Buhârî 4837')] },
    { ad: 'Çıkarına çevirmediği an', delil: 'Oğlu İbrâhim’in öldüğü gün güneş tutuldu. Halk “onun için tutuldu” dedi. O ise “Güneş kimsenin ölümü için tutulmaz” diye düzeltti.', itiraz: 'Zeki biri, aşırı bir iddianın sonradan ters tepeceğini de hesaplamış olabilir.', cevap: 'Olabilir. Ama karşısında yalanlayan yoktu; söylenti kendiliğinden doğmuştu. Susması yeterdi, susmadı.', zayiflatir: ['yalan', 'cikar'], kaynaklar: [HK('gunes-tutulmasi-buhari-1060', 'Buhârî 1060')] },
    { ad: 'Rûm 2-4', delil: 'Rumlar Farslara yenilmişken Kur’an, birkaç yıl içinde yeneceklerini bildirdi. Bizans 622’de karşı saldırıya geçti, 627 sonunda Farsları bozguna uğrattı.', itiraz: 'İki taraflı bir savaşta tahmin tutabilir. Bir araştırmacı da ayetlerin zaferden sonra oluştuğunu savunur.', cevap: 'Söz genel değildir: tarafı da süreyi de söyler ve yanlış çıkabilirdi. Sonradan yazıldı görüşü, sûrenin Mekke’de indiği bilgisini reddetmeyi gerektirir. Yine de zaferin ve yenilginin tam yılı tartışmalıdır.', zayiflatir: ['yalan', 'yanilma'], kaynaklar: [HK('rum-niyar-tirmizi-3194', 'Tirmizî 3194'), G('vas-627', 'Vasiliev'), G('tesei-sonradan', 'Tesei 2018')] },
  ],
  sonuc: 'Hiçbir kart tek başına ispat değildir. Delilin gücü, hepsinin aynı kişide birleşmesinden gelir.',
};

// ---------------------------------------------------------------- KONU
const konu = {
  baslik: 'Hz. Muhammed’in peygamberliği akılla nasıl temellendirilir?',
  soru: 'Hz. Muhammed’in peygamberliği akılla nasıl temellendirilir?',
  bolum: 'kelam',
  durum: 'incelemede',
  sira: 17,
  kisaCevap: 'Âlimler iki yol izler: Kur’an başta olmak üzere mucizeler ve onun hayatı. Bu sayfa ikinci yolu anlatır. Çevresi onu dürüst bilirdi; ağır bedel ödedi, teklifleri geri çevirdi, güçlüyken sade yaşadı, geceleri ibadet etti. Bunlar “bilerek yalan söyledi” ve “çıkar peşindeydi” açıklamalarını iyice zayıflatır. “İçtenlikle yanıldı” itirazına ise tek başına yetmez; orada Kur’an’ın kendisi ve Rûm sûresindeki haber gibi deliller devreye girer. Sonuç tek delile değil, bütüne dayanır.',
  gorsel: { tur: 'ozel', bilesen: 'DelilKartlari', ad: 'Delil, itiraz ve cevap kartları', veri: gorsel },
  dayanaklar: ['akil', 'ayet', 'hadis', 'veri'],
  etiketler: ['peygamberlik', 'siyer', 'rûm sûresi', 'aklî delil', 'kelam'],
  terimler: ['nubuvvet', 'bid', 'teheccud'],
  ilgili: ['mucizeler', 'peygamberin-evlilikleri', 'kuranin-korunmasi'],
  ayetler: [
    {
      ref: '10:16', asama: 'Geçmişim ortada', ozet: 'Peygamber’in önceki hayatını, söylediğinin delili olarak gösterir.',
      aciklama: 'Kur’an’ın kendisi hayat deliline başvurur. Kureyş ondan başka bir Kur’an getirmesini ya da bunu değiştirmesini isteyince, onlara aralarında geçirdiği ömrü hatırlatması söylenir. İbn Kesîr bunu şöyle açıklar: Doğruluğumu ve güvenilirliğimi, aranızda büyüdüğüm günden beri biliyorsunuz; beni ayıplayacağınız bir şey bulamıyorsunuz.',
      aciklamaAtiflari: a('ik-10-16'),
    },
    {
      ref: '17:73-74', asama: 'Baskı ve yakınlık teklifi', ozet: 'Müşriklerin onu vahiyden caydırmaya çalıştığını ve Allah’ın onu sağlam tuttuğunu bildirir.',
      aciklama: 'Ayet, onu başka bir söz uydurmaya yöneltmek istediklerini ve bunu yapsaydı onu dost edineceklerini bildirir. Taberî, tam olarak ne istedikleri konusunda farklı rivayetler aktarır ve kesin bilgi olmadığını söyler. Dikkat çekici olan, metnin onu da uyarmasıdır: “Seni sağlam tutmasaydık” anlamında konuşur. Kendi kitabını yazan birinden beklenen dil bu değildir (bu son cümle bizim çıkarımımızdır).',
      aciklamaAtiflari: a('tb-73', 'tb-73-belirsiz'),
    },
    {
      ref: '30:2-5', asama: 'Gelecekten haber', ozet: 'Yenilen Rumların birkaç yıl içinde yeneceğini bildirir.',
      aciklama: '“Rûm”, Bizanslılardır. Taberî’nin esas aldığı okuyuşa göre anlam şudur: Farslar Rumları yendi; Rumlar da birkaç yıl içinde onları yenecek. “Birkaç yıl” diye anlaşılan bıd‘ kelimesi, İbn Kesîr’e göre Arapçada üç ile dokuz arasını gösterir. Müslümanlar bunu, vahyin doğruluğunu gösteren bir haber olarak okudu.',
      aciklamaAtiflari: a('tb-kiraat', 'tb-tercih', 'ik-bid'),
      inisOlayi: {
        metin: 'Rivayete göre Farslar o sırada Rumlara üstündü. Kureyş putperest saydığı Farsları, Müslümanlar kitap ehli olan Rumları tutuyordu. Ayet inince Hz. Ebû Bekir bunu Mekke’de yüksek sesle okudu ve müşriklerle bahse girdi. O zaman bahis yasaklanmamıştı.',
        not: 'Rivayetler ayrıntıda ayrılır: süre birinde beş, birinde altı yıldır. Ayetin Bedir günü indiğini söyleyen bir rivayet de vardır (Tirmizî 3192).',
        hadisler: ['rum-niyar-tirmizi-3194', 'rum-ibn-abbas-tirmizi-3193'],
        atiflar: [],
      },
    },
  ],
  adimlarBasligi: 'Delil: sonuca hangi adımlarla varılıyor?',
  hukumAdimlari: [
    { dayanak: 'akil', metin: 'Biri “Bana vahiy geliyor” diyorsa üç ihtimal vardır: Ya bilerek yalan söylüyordur, ya yanılıyordur, ya da doğru söylüyordur. İbn Teymiyye, doğru olmayan bir iddianın iki yoldan gelebileceğini yazar: ya bilerek yalan, ya da kişinin aldanması.', atiflar: a('it-iki-yol') },
    { dayanak: 'hadis', metin: 'Bilerek yalan ihtimali, tanıyanların şahitliğiyle zayıflar. Safâ tepesinde Kureyş ona “Senden doğruluktan başka bir şey görmedik” dedi. Bizans imparatoru Herakleios da, rivayete göre, tam bu noktadan akıl yürüttü.', hadisler: ['safa-tepesi-buhari-4770', 'hirakl-ebu-sufyan-buhari-7'], atiflar: a('it-hirakl') },
    { dayanak: 'akil', metin: 'Yalanın bir sebebi olur: mal, makam, rahat. Hayatı bu sebeplere uymaz. Güçsüzken ağır bedel ödedi, güçlendiğinde de sade yaşadı. Kādî İyâz, dünya önüne serilmişken ondan yüz çevirdiğini özellikle vurgular.', atiflar: a('iyaz-zuhd') },
    { dayanak: 'akil', metin: 'Yanılma ihtimali daha zordur, çünkü dürüst insan da yanılabilir. Burada kişinin hâline (dengeli mi, sözü tutarlı mı?) ve getirdiği söze bakılır. İbn Kesîr, Yûnus 16’yı açıklarken iki delili yan yana koyar: Kur’an’ın benzerini getirememeleri ve onun bilinen dürüstlüğü.', atiflar: a('ik-10-16', 'it-hatice') },
    { dayanak: 'akil', metin: 'Sonuç, bütün işaretlerin bir araya gelmesiyle oluşur. Gazzâlî, bir kişinin peygamber olup olmadığından kuşku duyan kimseye onun hâllerini tanımasını söyler: Bir hekimi hekimliğinden nasıl tanırsan, peygamberi de öyle tanırsın. Mucizeyi de tek başına değil, bu işaretlerden biri olarak görür.', atiflar: a('gz-ahval', 'gz-karine') },
  ],
  bolumler: [
    {
      baslik: 'Çektiği zorluklar',
      metin: 'Kâbe’nin yanında namaz kılarken boğazı sıkıldı; onu Hz. Ebû Bekir kurtardı. Hz. Âişe “Uhud’dan daha ağır bir gün yaşadın mı?” diye sorduğunda, yardım ararken geri çevrildiği Akabe gününü anlattı.\n\nBu olaylarda bir şey daha dikkat çeker: Öç alma imkânı sunulduğunda, onların soyundan iyi insanlar çıkmasını umduğunu söyledi. Öfkeyle ya da hırsla hareket eden birinin cevabı değildir bu.\n\nMüslüman olmayan tarihçi Montgomery Watt bile, başarı umudu görünmeyen Mekke yıllarındaki dayanıklılığı ancak derin bir inancın açıklayabileceğini yazar.',
      hadisler: ['ukbe-kabe-buhari-3856', 'akabe-gunu-buhari-3231'], atiflar: a('watt-samimi'),
    },
    {
      baslik: 'Reddettiği teklifler',
      metin: 'İbn Hişâm’ın aktardığına göre Kureyş’in ileri gelenlerinden Utbe b. Rebîa ona şunları önerdi: En zenginimiz yapalım, başımıza geçirelim, kral yapalım; hastaysan tedavi ettirelim. O cevap olarak Kur’an okudu. Başka bir görüşmede de mal, şeref ve krallık istemediğini söyledi.\n\nDürüst olalım: Bu iki anlatının senedi sağlam değildir. İlkini aktaran kişi “bana anlatıldı” der ama kimden duyduğunu söylemez; ikincisi “bir ilim ehli”nden, adı verilmeden gelir. Bu yüzden konuşmanın ayrıntılarını kesin bilgi gibi sunmuyoruz. Kur’an’ın verdiği çerçeve ise daha sağlamdır: Onu vahiyden caydırmaya çalıştılar ve o, bu iş için karşılık istemediğini söyledi (Sâd 86).',
      ayetler: ['38:86'], atiflar: a('ibn-hisam-utbe', 'ibn-hisam-utbe-senet', 'ibn-hisam-toplu', 'ibn-hisam-toplu-senet', 'ik-38-86'),
    },
    {
      baslik: 'Fetihten sonra: güç var, saray yok',
      metin: 'Bir insanın ne istediği, eline imkân geçince belli olur. Hz. Peygamber’in son yıllarında fetihler birbirini izledi. Vefat ettiğinde geriye bıraktıkları ise beyaz bir katır, silahı ve sadaka yaptığı bir araziydi. Zırhı, ailesinin arpası için rehindeydi.\n\nHiç geliri yoktu demek doğru olmaz. Nadîroğulları’ndan kalan mallar ona ayrılmıştı; ailesinin bir yıllık geçimini bundan karşılar, kalanını savunmaya harcardı. Yani darlık çaresizlikten değildi. Hz. Ömer, hasırın bedeninde bıraktığı izi görüp ağladığında aldığı cevap da bunu gösterir.',
      hadisler: ['vefatta-biraktigi-buhari-2739', 'zirh-rehin-buhari-2916', 'beni-nadir-geliri-buhari-2904', 'hasir-izi-buhari-4913'], atiflar: a('iyaz-zuhd'),
    },
    {
      baslik: 'Kimsenin görmediği saat',
      metin: 'Gösteriş kalabalık ister. Gece namazı ise evin içinde, uykunun en tatlı yerinde kılınır. Eşi Hz. Âişe onun ayakları çatlayıncaya kadar ayakta durduğunu anlatır. “Neden?” diye sorduğunda aldığı cevap kısadır: Şükreden bir kul olmak.\n\nKur’an ona gece kalkmasını ayrıca buyurur. Âlimlerin bir kısmı bunun, ümmetine değil yalnız ona farz olduğunu söyler. Bu görüşe göre başkalarına yüklemediğini kendisi taşımıştır.',
      ayetler: ['17:79'], hadisler: ['sukreden-kul-buhari-4837'], atiflar: a('ik-17-79'),
    },
    {
      baslik: 'Kendi lehine bir söylentiyi düzeltmesi',
      metin: 'Oğlu İbrâhim öldüğü gün güneş tutuldu. İnsanlar hemen bağ kurdu: “Güneş İbrâhim için tutuldu.” Sahte bir peygamberin arayıp bulamayacağı bir fırsattı. O ise güneşin ve ayın kimsenin ölümü için tutulmadığını söyledi.\n\nBenzer bir örnek, onu uyaran ayetleri de okumasıdır. Hz. Âişe, bir şey gizleyecek olsaydı Hz. Zeyneb’le ilgili ayeti gizlerdi, der.',
      hadisler: ['gunes-tutulmasi-buhari-1060', 'zeyneb-saklasaydi-buhari-7420'], atiflar: [],
    },
    {
      baslik: 'Rûm âyetleri: tarihler ne diyor?', katman: 'derin',
      metin: 'Bizans tarihçisi Vasiliev’in verdiği sıra şöyledir: Farslar 614’te Kudüs’ü kuşatıp aldı. İskenderiye büyük ihtimalle 618 veya 619’da düştü. Herakleios 622 baharında karşı sefere çıktı. 627’nin sonunda Farsları Ninova yakınında bozguna uğrattı.\n\nHaberin dokuz yıla sığıp sığmadığı, hangi yenilgiyle hangi zaferin sayıldığına bağlıdır. 614’ten 622’ye sekiz yıl vardır; 619’dan 627’ye de sekiz. Ama 614’ten 627’ye on üç yıl eder. Müslüman âlimler de burada birleşmez: Bir kısmı zaferin Bedir gününe, bir kısmı Hudeybiye yılına rastladığını söyler. (Yıl farkları bizim hesabımızdır.)\n\nBu yüzden “ayet şu yılı bildirdi, tam o yıl oldu” demek yerine şunu söylemek daha doğrudur: Haber, yenilen tarafın kısa sürede toparlanıp üstün geleceğini söyledi ve bu gerçekleşti.',
      atiflar: a('vas-614', 'vas-misir', 'vas-622', 'vas-627', 'ik-bedir', 'ik-hudeybiye'),
    },
    {
      baslik: '“Güneşi sağ elime verseler” sözü', katman: 'derin',
      metin: 'Bu konuda en çok anılan söz budur: “Güneşi sağ elime, ayı sol elime koysalar bu işi bırakmam.” İbn Hişâm’da yer alır. Ama hadis âlimi Elbânî, senedini zayıf ve mu‘dal, yani kopuk sayar.\n\nElbânî, aynı anlamda başka bir sözün hasen (güvenilir sayılan) bir senetle geldiğini de belirtir: Güneşten bir ateş parçası getirseniz bile bunu bırakmaya gücüm yetmez. Bu yüzden ünlü sözü delil olarak kullanmadık.',
      atiflar: a('ibn-hisam-gunes', 'elbani-gunes'),
    },
    {
      baslik: 'Mucize delili nerede duruyor?', katman: 'derin',
      metin: 'Râzî önce mucize yolunu anlatır, Kur’an’ın benzerinin getirilemeyişini başa koyar. Sonra ikinci bir yol açar: Peygamberlik, insanları inançta ve davranışta olgunlaştırmaktır; onun getirdikleri tam da budur, öyleyse peygamberdir. Bu ikinci yolu daha üstün bulduğunu açıkça yazar.\n\nBu sayfa mucizeleri ayrıntısıyla ele almaz; onlar ayrı bir sayfanın konusudur.',
      atiflar: a('rz-mucize', 'rz-nubuvvet', 'rz-ustun'),
    },
  ],
  hikmetler: [
    { baslik: 'Zorluk ve rahatlık bir arada', metin: 'İbn Teymiyye, Allah’ın peygamberleri ve müminleri hem sevinçle hem sıkıntıyla sınadığını, böylece şükür ve sabır derecelerine ulaştıklarını söyler. Hayatında iki dönemin de bulunması, darda kalana da genişlikte olana da örnek olmasını sağlar.', atiflar: a('it-sinama') },
    { baslik: 'Örnek alınabilir bir hayat', metin: 'Hasır, rehindeki zırh ve gece namazı aynı şeyi öğretir: Değer, sahip olunanla ölçülmez. Hz. Ömer’e verilen cevap bunu bir cümlede toplar: Dünya onların, ahiret bizim olsun.', atiflar: a('iyaz-zuhd') },
  ],
  itirazlar: [
    {
      itiraz: '“Samimi olması haklı olduğunu göstermez. İçtenlikle inanan ama yanılan nice insan var. Belki de yaşadığını vahiy sandı.”',
      cevap: 'En güçlü itiraz budur ve hafife alınmamalı. Watt da onu samimi bulur, ama “bazı konularda yanıldıysa bile bu bilerek yalan değildi” diyerek kapıyı açık bırakır. Zorluk, sade hayat ve ibadet gerçekten samimiyeti gösterir; yanılmayı tek başına dışlamaz.\n\nKaynaklar bu soruyu saklamaz. İlk vahiyden sonra kendisi de “Kendim için korktum” demişti. İbn Teymiyye’ye göre korktuğu yalan söylemek değil, başına kötü bir hâl gelmiş olmasıydı; Hz. Hatice onu, ahlakını tek tek sayarak yatıştırdı.\n\nYanılma ihtimaline karşı bakılacak yer, kişinin iç dünyası değil, getirdiği şeydir: benzeri getirilemeyen Kur’an, gerçekleşen Rûm haberi, insanlarda yaptığı değişim. Râzî de bu son yolu izler.\n\nCevabın sınırı: Bu, matematikteki gibi zorlayıcı bir ispat değildir. Parçaları tartıp bütünü en iyi neyin açıkladığını sormaktır. Allah’ın varlığını ya da vahiy göndermesini baştan imkânsız gören biri için önce o konu konuşulmalıdır.',
      hadisler: ['hatice-teselli-buhari-3'], atiflar: a('watt-yanilma', 'it-hatice', 'rz-tarik'),
    },
    {
      itiraz: '“Bütün bu bilgiler Müslümanların kitaplarından geliyor. Elbette onu iyi anlatacaklar.”',
      cevap: 'Haklı bir uyarı. Anlatanlar tarafsız değildi ve rivayetlerin hepsi aynı sağlamlıkta değil. Bu sayfada zayıf olanları bu yüzden işaretledik; Ebû Süfyân’ın sözü bile bize Müslüman râvilerle ulaşır.\n\nYine de iki nokta önemlidir. Birincisi, Kur’an onun hayatına ilk muhataplarının önünde atıf yapar. “Aranızda bir ömür yaşadım” sözü, onu tanıyan ve karşı çıkan insanlara söylenmiştir; yanlış olsaydı en kolay onlar çürütürdü. İkincisi, kaynaklar işine gelmeyecek şeyleri de aktarır: korkusunu, geri çevrilmesini, ayetlerle uyarılmasını, gelirlerini.\n\nCevabın sınırı: Bu, tek tek her rivayeti doğrulamaz. Genel tabloya duyulan güveni artırır.',
      atiflar: a('ik-10-16', 'tb-73'),
    },
    {
      itiraz: '“Rûm haberi yarı yarıya bir tahmindi. Belki de zaferden sonra yazıldı.”',
      cevap: 'Tahmin olsaydı da riskliydi. Haber hangi tarafın kazanacağını ve süreyi söyler; Bizans o yıllarda Suriye, Filistin ve Mısır’ı kaybetmişti. Yanlış çıkması, karşı çıkanlar için hazır bir koz olurdu.\n\nTesei ikinci ihtimali savunur: Aynı savaş hakkında başka metinlerde de olaydan sonra yazılmış “kehanetler” vardır, ona göre bu da onlardandır. Ama kendisi, geleneksel tarihlemenin de Batı’da yaygın kronolojinin de sûreyi hicretten önceye koyduğunu ve bu tarih kabul edilirse sonucun doğru bilindiğini yazar: ya ilhamla ya şansla. Silverstein ise bu ayetler üzerine bütün yorumların zorunlu olarak temkinli olması gerektiğini söyler.\n\nCevabın sınırı: Ayetin iniş yılını gösteren o günden kalma tarihli bir belge gösteremiyoruz; bilgi rivayete dayanır. Zaferin yılı da tartışmalıdır. Bu delil bütünün bir parçasıdır, tek dayanağı değil.',
      atiflar: a('tesei-sonradan', 'tesei-tahmin', 'silverstein-temkin', 'vas-misir'),
    },
    {
      itiraz: '“Sonunda devlet başkanı oldu, ganimetten pay aldı, çok eşi vardı. Çıkarı yok denebilir mi?”',
      cevap: 'Güç sahibi olduğu doğrudur; bunu inkâr etmek gerekmez. Soru, bu gücü ne için kullandığıdır. Geride servet bırakmadı, evinde günlerce ocak yanmadığı olurdu ve hanımlarına “dünya hayatını istiyorsanız ayrılabilirsiniz” denildi.\n\nAyrıca güç sonradan geldi. Mekke’deki yıllarda ortada kazanç değil, bedel vardı. Evliliklerin hikâyesi ayrı bir sorudur; onu “Neden dokuz eşi vardı?” sayfasında anlattık.\n\nCevabın sınırı: Niyeti dışarıdan kesin olarak göremeyiz. Ama davranışlar, çıkar arayan birinden beklenenle uyuşmuyor.',
      hadisler: ['ay-boyu-ates-yanmazdi-buhari-6458', 'tahyir-buhari-4785'], atiflar: [],
    },
  ],
  tefsirler: [
    { mufessir: 'Taberî (Rûm 2-5)', ozet: 'Şehirlerdeki kıraat âlimlerinin geneli “Rumlar yenildi” diye okur ve Taberî bunu esas alır. Başka bir okuyuşta “Rumlar yendi” denir. Taberî’ye göre böyle okuyan, devamını da “yenilecekler” diye okumalıdır; o zaman anlam, Müslümanların ileride Rumları yeneceği olur.', atiflar: a('tb-kiraat', 'tb-diger-kiraat') },
    { mufessir: 'İbn Kesîr (Rûm 2-5)', ozet: 'Zaferin Bedir gününe mi, Hudeybiye yılına mı rastladığı konusundaki iki görüşü de verir ve bunu büyük bir sorun saymaz. Müminlerin sevincini, Rumların kitap ehli olarak onlara Mecûsîlerden daha yakın olmasıyla açıklar.', atiflar: a('ik-bedir', 'ik-hudeybiye', 'ik-sevinc') },
    { mufessir: 'Taberî (İsrâ 73-74)', ozet: 'Bir rivayete göre Kureyş onu bir gece sabaha kadar överek yumuşatmaya çalıştı; başka rivayetlere göre putlara dokunması ya da Sakīf kabilesine süre tanıması istendi. Rivayetler, onun az kalsın yaklaşacağını ama Allah’ın koruduğunu söyler. Taberî hangisinin kastedildiğine dair kesin bir bilgi olmadığını belirtir.', atiflar: a('tb-73-rivayet', 'tb-73-belirsiz') },
  ],
  gorusler: [
    { sahip: 'Gazzâlî (ö. 505/1111)', gorus: 'Kesin bilgi, kişinin hâllerini tanımakla olur. Asânın yılana dönüşmesine tek başına bakan biri bunu sihir sanabilir. Olağanüstü olaylar, sayısız işaretten yalnız biri olmalıdır.', atiflar: a('gz-ahval', 'gz-asa') },
    { sahip: 'Fahreddin er-Râzî (ö. 606/1210)', gorus: 'İki yol vardır: mucizeden peygamberliğe gitmek ve getirdiği şeyin peygamber işi olduğunu göstermek. İkincisini daha üstün bulur.', atiflar: a('rz-tarik', 'rz-ustun') },
    { sahip: 'İbn Teymiyye (ö. 728/1328)', gorus: 'Doğru söyleyenle yalancı, sayısız işaretle ayrılır. Hz. Hatice’nin ve Herakleios’un akıl yürütmesini bu yolun örnekleri sayar.', atiflar: a('it-iki-yol', 'it-hatice', 'it-hirakl') },
    { sahip: 'W. Montgomery Watt (1961)', gorus: 'Onu bilerek aldatan biri saymanın, İslam’ın gelişmesini anlaşılmaz kıldığını yazar. Samimi olduğunu savunur, ama yanılmış olabileceğini dışarıda bırakmaz. Yani peygamberliğini kanıtlamış saymaz.', atiflar: a('watt-samimi', 'watt-yanilma') },
    { sahip: 'Tommaso Tesei (2018)', gorus: 'Rûm 2-7’yi, aynı savaşı anlatan yedinci yüzyıl metinleriyle karşılaştırır ve olaydan sonra oluştuğunu savunur. “Rumlar yenildi” okuyuşunu ise özgün okuyuş kabul eder. Geleneksel anlatıdan ayrılan, tartışmalı bir görüştür.', atiflar: a('tesei-sonradan', 'tesei-okuyus') },
  ],
};

const kelime = konu.kisaCevap.split(/\s+/).length;
console.log('Özet kelime sayısı:', kelime);
if (kelime > 80) throw new Error(`Özet ${kelime} kelime`);

const NOT = '# İNCELEMEDE: Kaynaklarıyla karşılaştırılıp onaylanmadan "durum: onayli" yapılmamalıdır.\n';
const yenile = process.argv.includes('--yenile');
const atla = (y, zorla) => { const v = existsSync(join(KOK, y)); if (v && !zorla) console.log('atlandı (var):', y); return !v || zorla; };
dosyalariYaz(KOK, Object.fromEntries([
  ...Object.entries(kaynaklar).map(([id, k]) => [`src/content/kaynaklar/${id}.yaml`, yaz(k, 0) + '\n']).filter(([y]) => atla(y, false)),
  ...Object.entries(hadisler).map(([id, h]) => [`src/content/hadisler/${id}.yaml`, NOT + yaz(h, 0) + '\n']).filter(([y]) => atla(y, yenile)),
  ['src/content/konular/peygamberligin-delilleri.md', `---\n${NOT}${yaz(konu)}\n---\n`],
]));
