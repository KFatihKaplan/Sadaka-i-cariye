// RAMAZAN NEDEN GERİ GİDER? konusunu üreten betik. Türkçe metin burada; alıntı, yer ve adres
// alintilar.json / hadisler.json / tarihler.json dosyalarından gelir (onları topla.mjs üretir).
// DİKKAT: konu ve hadis dosyalarının ÜZERİNE YAZAR. Çalıştırmak için: node arastirma/ramazan-neden-geri-gider/uret.mjs --yaz
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { dosyalariYaz, temizle, yamlYaz as yaz } from '../../scripts/lib/icerik-yaz.mjs';

const BURASI = dirname(fileURLToPath(import.meta.url));
const KOK = join(BURASI, '..', '..');
const oku = (ad) => JSON.parse(readFileSync(join(BURASI, ad), 'utf8'));
const alintilar = oku('alintilar.json').kayitlar;
const tarihler = oku('tarihler.json');
const bul = (id) => alintilar.find((k) => k.id === id) ?? (() => { throw new Error(`Kayıt yok: ${id}`); })();
const atif = (id) => {
  const k = bul(id);
  return { kaynak: k.eser, yer: k.yer, url: k.url, alinti: temizle(k.ozgun_metin), ...(k.dil && { alintiDili: k.dil }) };
};
const kisa = (ad, id) => ({ ad, url: bul(id).url });

const kaynaklar = {
  'doggett-takvimler': { yazar: 'L. E. Doggett', eser: 'Calendars (Explanatory Supplement to the Astronomical Almanac, ed. P. K. Seidelmann)', baski: 'University Science Books, Sausalito; NASA Goddard Uzay Uçuş Merkezi sitesindeki izinli kopya', url: 'https://eclipse.gsfc.nasa.gov/SEhelp/calendars.html', tur: 'bilim', dil: 'en' },
  'usno-islam-takvimi': { yazar: 'ABD Deniz Gözlemevi (USNO)', eser: 'The Islamic Calendar', url: 'https://aa.usno.navy.mil/faq/islamic', tur: 'bilim', dil: 'en' },
  'diyanet-vakit-hesaplama': { yazar: 'Diyanet İşleri Başkanlığı', eser: 'Vakit Hesaplama sitesi (dinî günler listeleri ve sıkça sorulanlar)', url: 'https://vakithesaplama.diyanet.gov.tr/', tur: 'diger', dil: 'tr' },
};

const HADIS = {
  'hilali-gorunce-buhari-1909': {
    ravi: 'Ebû Hüreyre',
    ceviri: 'Onu (hilali) görünce oruç tutun, onu görünce bayram edin. Size kapalı kalırsa Şaban\'ın sayısını otuza tamamlayın.',
  },
  'ay-yirmi-dokuz-buhari-1907': {
    ravi: 'Abdullah b. Ömer',
    ceviri: 'Ay yirmi dokuz gecedir. Hilali görmedikçe oruca başlamayın. Hava kapalı olursa sayıyı otuza tamamlayın.',
  },
  'ummi-ummet-ay-buhari-1913': {
    ravi: 'Abdullah b. Ömer',
    ceviri: 'Biz ümmî bir topluluğuz; yazı yazmayız, hesap yapmayız. Ay şöyledir ve şöyledir: yani bazen yirmi dokuz, bazen otuz gündür.',
    not: '“Yani bazen yirmi dokuz, bazen otuz” açıklaması ravilerden birine aittir. “Hesap yapmayız” sözünün takvim hesabına etkisi âlimler arasında tartışılmıştır.',
  },
  'zaman-dondu-buhari-4406': {
    ravi: 'Ebû Bekre',
    ceviri: 'Zaman, Allah\'ın gökleri ve yeri yarattığı günkü düzenine döndü. Yıl on iki aydır. Bunların dördü haram aydır: üçü art arda gelir, Zilkade, Zilhicce ve Muharrem; biri de Cemâziyelâhir ile Şaban arasındaki Mudar\'ın Receb\'idir.',
    not: 'Vedâ hutbesindendir. Rivayet devam eder; burada yalnız takvimle ilgili bölümü verilmiştir. Arapça metinde yalnız “Cumâdâ” geçer.',
  },
};
const hadisler = Object.fromEntries(oku('hadisler.json').kayitlar.map((k) => {
  const t = HADIS[k.id];
  return [k.id, {
    durum: 'incelemede', kaynak: 'buhari', numara: k.numara,
    numaralandirma: 'Sultâniyye baskısının shamela.ws nüshasındaki hadis numarası',
    bolum: k.bolum, ravi: t.ravi, sihhat: 'sahih', hukmuVeren: "Buhârî'nin Sahîh'inde yer alır",
    ...(t.not && { not: t.not }), url: k.url, ceviriTuru: 'editor-meali', ceviri: t.ceviri, arapca: temizle(k.ozgun_metin),
  }];
}));

const konu = {
  baslik: 'Ramazan neden geri gider?',
  soru: 'Ramazan neden her yıl yaklaşık on bir gün erken gelir?',
  bolum: 'ibadet',
  durum: 'incelemede',
  sira: 2,
  kisaCevap:
    'Çünkü Ramazan güneşe değil aya bağlıdır. On iki ay yaklaşık 354 gün, mevsimlerin yılı ise 365 gün sürer; aradaki on bir gün Ramazan\'ı her yıl öne çeker. Bu bir takvim hatası değil: Kur\'an hilalleri vakit ölçüsü sayar, yılı on iki ay olarak bildirir ve bu düzenle oynamayı reddeder. Sonuç güzeldir: Ramazan yaklaşık otuz üç yılda bütün mevsimleri dolaşır.',
  gorsel: {
    tur: 'ozel', bilesen: 'RamazanKaymasi', yer: 'ozet', ad: 'Ramazan\'ın mevsimlerdeki yolculuğu',
    veri: {
      aciklama: 'Güneş yılı ile ay yılı arasındaki fark her yıl birikir. Ramazan\'ın ilk gününün yıllar içinde nasıl öne geldiğini buradan izleyebilirsin.',
      gunesYili: { gun: 365.24, kaynak: kisa('Doggett, Calendars, böl. 1.1', 'nasa-gunes-yili') },
      ayYili: { gun: 354.37, kaynak: kisa('Doggett, Calendars, böl. 1.1', 'nasa-ay-yili') },
      fark: { gun: 11, metin: 'On iki kamerî ay, güneş yılından ortalama on bir gün kısadır; Ramazan her yıl aşağı yukarı bu kadar erken gelir.' },
      devir: { yil: 33, metin: 'Ramazan yaklaşık otuz üç yılda bütün mevsimleri dolaşıp aynı günlere döner.', kaynak: kisa('Doggett, Calendars, böl. 4', 'nasa-otuz-uc') },
      baslangiclar: tarihler.map(({ hicri, tarih, kaynakUrl }) => ({ hicri, tarih, kaynakUrl })),
    },
  },
  dayanaklar: ['ayet', 'hadis', 'veri'],
  ayetler: [
    {
      ref: '2:185', asama: 'Oruç bir aya bağlı', ozet: 'Oruç, Ramazan ayına yetişmeye bağlanır.',
      aciklama: 'Ayet orucu bir mevsime ya da sabit bir tarihe değil, bir aya bağlar. İbn Kesîr bunu Ramazan hilaline yetişmek diye açıklar: O sırada yolcu olmayan ve sağlığı yerinde olan kişi orucunu tutar.',
      aciklamaAtiflari: [atif('ibn-kesir-2-185')],
    },
    {
      ref: '2:189', asama: 'Takvim gökte', ozet: 'Hilaller insanlar için vakit ölçüsüdür.',
      aciklama: 'Hz. Peygamber\'e hilalin neden incelip kalınlaştığı sorulmuştu. Cevap, işin insana bakan yönünü gösterdi: Hilal bir takvimdir. Taberî\'nin Katâde\'den aktardığına göre oruç, bayram, hac, iddet (boşanan ya da dul kalan kadının bekleme süresi) ve borç vadesi onunla bilinir.',
      aciklamaAtiflari: [atif('taberi-soru'), atif('taberi-hilal')],
    },
    {
      ref: '10:5', asama: 'Ay yılları da sayar', ozet: 'Ayın konakları yılların sayısını bildirir.',
      aciklama: 'İbn Kesîr bu ayetten kısa bir iş bölümü çıkarır: Günler güneşle, aylar ve yıllar ayın seyriyle bilinir.',
      aciklamaAtiflari: [atif('ibn-kesir-gunes-ay')],
    },
    {
      ref: '9:36-37', asama: 'Düzenle oynamak yok', ozet: 'Yıl on iki aydır; aylarla oynamak reddedilir.',
      aciklama: 'İslam\'dan önce Araplar “nesî” yapardı, yani ayların yerini değiştirirdi. Hanefî âlim Cessâs\'a göre bu yüzden hac kendi vaktinin dışına düşüyordu. Fahreddin er-Râzî, on bir günlük farkın biriktirilip bazı yılların on üç aya çıkarıldığını, ayetin bunu reddettiğini anlatır.',
      aciklamaAtiflari: [atif('cessas-nesi'), atif('razi-on-uc-ay')],
    },
  ],
  adimlarBasligi: 'Delil: Ramazan neden ay takvimine bağlı?',
  hukumAdimlari: [
    { dayanak: 'ayet', metin: 'Oruç Ramazan ayına (Bakara 185), aylar da hilale (Bakara 189) bağlanmıştır.', atiflar: [atif('taberi-hilal')] },
    { dayanak: 'hadis', metin: 'Hz. Peygamber oruca başlamayı da bayramı da hilale bağlar. Hava kapalıysa ay otuza tamamlanır.', hadisler: ['hilali-gorunce-buhari-1909'] },
    { dayanak: 'ayet', metin: 'Yıl on iki aydır (Tevbe 36). Cessâs bu ayların 29 ya da 30 gün süren kamerî aylar olduğunu ve ayetin yıla on üçüncü ay eklemeyi geçersiz kıldığını söyler.', atiflar: [atif('cessas-on-iki-ay'), atif('cessas-kebise-iptal')] },
    { dayanak: 'hadis', metin: 'Hz. Peygamber Vedâ hutbesinde bunu ilan etti: Zaman ilk düzenine dönmüştür ve yıl on iki aydır.', hadisler: ['zaman-dondu-buhari-4406'], atiflar: [atif('ibn-kesir-istidare')] },
    { dayanak: 'veri', metin: 'On iki kamerî ay, güneş yılından ortalama on bir gün kısadır. Araya ay eklenmeyince hicrî yıl, dolayısıyla Ramazan, her yıl bu kadar öne gelir.', atiflar: [atif('usno-on-bir')] },
  ],
  bolumler: [
    {
      baslik: 'On bir gün nereden çıkıyor?', katman: 'aciklama',
      metin:
        'Mevsimlerin tamamlanması yaklaşık 365,24 gün sürer. Ayın hilalden hilale on iki kez dönmesi ise yaklaşık 354,37 gün. Aradaki fark on bir güne yakındır.\n\n' +
        'Bu farkı Müslüman âlimler de biliyordu. Cessâs (ö. h. 370) onu “yaklaşık on bir gün” diye yazar. Râzî sonucu da söyler: Bu fark yüzünden kamerî aylar mevsimden mevsime geçer.\n\n' +
        'Diyanet\'in takviminde bunu gözünle görebilirsin. Ramazan 2026\'da 19 Şubat\'ta başladı, 2027\'de 8 Şubat\'ta, 2028\'de 28 Ocak\'ta başlıyor. Kayma bazı yıllar 10, bazı yıllar 12 gün olur; çünkü aylar 29 ya da 30 gün çeker, miladî takvimde de artık yıl vardır.',
      hadisler: ['ay-yirmi-dokuz-buhari-1907'],
      atiflar: [
        atif('nasa-gunes-yili-sayi'), atif('nasa-ay-yili'), atif('cessas-on-bir-gun'), atif('razi-fasildan-fasila'),
        ...['2026-02-19', '2027-02-08', '2028-01-28'].map((t) => {
          const k = tarihler.find((x) => x.tarih === t);
          return { kaynak: 'diyanet-vakit-hesaplama', yer: `${t.slice(0, 4)} yılı dinî günler listesi, 1 Ramazan ${k.hicri}`, url: k.kaynakUrl };
        }),
      ],
    },
    {
      baslik: '2030\'da iki Ramazan', katman: 'aciklama',
      metin:
        'Ramazan hep öne geldiği için bazen aynı miladî yıla iki kez sığar. Diyanet\'in listesine göre 2030\'da ilk Ramazan 5 Ocak\'ta, ikincisi 26 Aralık\'ta başlayacak.\n\n' +
        'Bugün kış günlerinde tutulan oruç zamanla sonbahara, sonra yaza ve bahara geçer. Tam bir tur yaklaşık otuz üç yıl sürer.',
      atiflar: [
        { kaynak: 'diyanet-vakit-hesaplama', yer: '2030 yılı dinî günler listesi, 1 Ramazan 1451 ve 1 Ramazan 1452', url: tarihler.find((x) => x.hicri === 1451).kaynakUrl },
        atif('nasa-otuz-uc'),
      ],
    },
    {
      baslik: 'Ashâb-ı Kehf\'in 300 ve 309 yılı', katman: 'derin',
      metin:
        'Kehf suresi mağarada uyuyan gençlerin orada üç yüz yıl kaldığını, buna dokuz daha eklendiğini bildirir. İbn Kesîr bunu iki takvimle açıklar: 309 ay yılı, 300 güneş yılı eder; her yüz yılda fark üç yıldır.\n\n' +
        'Bu bir müfessir yorumudur. İbn Kesîr, Katâde\'nin bu sözü Ehl-i kitabın iddiasının aktarımı saydığını da nakleder ve ona katılmaz.',
      ayetler: ['18:25'],
      atiflar: [atif('ibn-kesir-uc-yuz-dokuz'), atif('ibn-kesir-katade-itiraz')],
    },
    {
      baslik: 'Ramazan\'ın ilk günü nasıl belirlenir?', katman: 'derin',
      metin:
        'Hanefî fıkıh kitabı el-Hidâye\'ye göre Şaban\'ın yirmi dokuzuncu günü hilale bakılır. Görülürse ertesi gün oruç başlar, hava kapalıysa Şaban otuza tamamlanır.\n\n' +
        'Mezhepte asıl kabul edilen görüşe göre hilalin bir yerde görülmesi yeterlidir; doğuş yerlerinin farklı olması dikkate alınmaz. Diyanet de takvimini, hilalin dünyanın herhangi bir yerinde görülebilir olmasına göre hesaplayarak hazırlar.\n\n' +
        'Hesaba dayanmak ise tartışılmıştır. Hanefî mezhebinin klasik metninde, oruç için hesapçıların sözüne itibar edilmeyeceği yazar. İbn Âbidîn\'in aktardığı Remlî fetvasında bunun dayanağı aşağıdaki “hesap yapmayız” hadisidir. İbn Âbidîn karşı görüşü de anar: Şâfiî âlim Sübkî, hesap kesin olduğu için ona dayanmaya meyletmiş, kendi mezhebinden sonraki âlimler bunu reddetmiştir. Diyanet\'in bugünkü uygulaması, görmeyi ölçü alıp nerede görülebileceğini hesapla belirlemektir.',
      hadisler: ['ummi-ummet-ay-buhari-1913'],
      atiflar: [atif('hidaye-hilal'), atif('ibn-abidin-metali'), atif('ibn-abidin-hesap'), atif('ibn-abidin-hadis'), atif('ibn-abidin-subki'), atif('ibn-abidin-subki-red'), atif('diyanet-gorulebilirlik')],
    },
  ],
  hikmetBasligi: 'Hikmet: Oruç neden mevsim mevsim dolaşır?',
  hikmetler: [
    {
      baslik: 'Her mevsimin orucu',
      metin: 'Cessâs, ayların böyle kurulmasında insanların ibadet hayatı için bir fayda olduğunu söyler: Oruç bazen bahara, bazen yaza, bazen güze, bazen kışa denk gelir; hac da öyle. Allah bundaki faydayı bildiği için böyle dilemiştir.',
      atiflar: [atif('cessas-mevsimler')],
    },
    {
      baslik: 'Herkesin görebildiği takvim',
      metin: 'Kurtubî, Arapçada ay anlamına gelen “şehr” kelimesini “açıkça ortada olmak”la açıklar: Ay, bilmek isteyen hiç kimseye gizli kalmaz. Hilali görmek için kitaba ya da alete ihtiyaç yoktur; başını kaldırman yeter.',
      atiflar: [atif('kurtubi-ay-herkese-acik')],
    },
  ],
  itirazlar: [
    {
      itiraz: 'Ay takvimi ilkel bir takvim. Mevsimlere bile uymuyor; ekim, hasat, okul, ticaret onunla planlanamaz. Güneş takvimi varken neden buna bağlı kalınsın?',
      cevap:
        'İtirazın doğru bir yanı var: Mevsime bağlı işler için güneş takvimi daha elverişlidir. Bunu Râzî de açıkça yazar; ibadeti ay yılına bağlamak dünya işlerini zorlaştırabilir, güneş yılına bağlamak kolaylaştırır. Cahiliye Araplarını nesîye götüren de ticaretti.\n\n' +
        'Ama mevsime uymamak hata değil, tercihtir. Astronomi kaynakları ay takvimini başlı başına bir takvim türü sayar: Güneş takvimi mevsimi, ay takvimi ayın evrelerini izler. Hassaslığı da küçümsenecek gibi değildir. Tarihçilerin kullandığı otuz yıllık hicrî çizelgede ortalama ay, gerçek ay döngüsünden yalnız 2,9 saniye kısadır.\n\n' +
        'İslam güneşi de dışlamaz: İbn Kesîr\'in dediği gibi günler güneşle, aylar ayla bilinir. İşini miladî takvimle planlaman ile orucunu hilale göre tutman çelişmez.',
      atiflar: [atif('razi-dunya-maslahati'), atif('razi-ticaret'), atif('nasa-kayma'), atif('nasa-iki-saniye'), atif('ibn-kesir-gunes-ay')],
    },
    {
      itiraz: '“Ramazan” kavurucu sıcak demekmiş. Demek ki aslında bir yaz ayıydı; sonradan kaymış olmalı.',
      cevap:
        'Kelimenin sıcakla ilgisi kaynaklarda gerçekten geçer. Kurtubî\'nin aktardığına göre Araplar aylara o sırada rastladıkları zamana göre ad verdiler; bu ay da sıcak günlere denk gelmişti. Başka açıklamalar da vardır: Örneğin günahları yaktığı için bu adı aldığı söylenir.\n\n' +
        'Ama ad, ayın hep yazda kaldığını göstermez. İbn Kesîr benzer bir durumu “donma” ile ilişkilendirilen Cemâziye ayı için açıklar: Araplarda aylar hilale bağlıydı ve dönmeleri kaçınılmazdı; ad, ilk konduğu günlerin havasını yansıtıyor olmalı.',
      atiflar: [atif('kurtubi-ramazan-adi'), atif('kurtubi-ramazan-gunahlari-yakar'), atif('ibn-kesir-ay-adlari')],
    },
    {
      itiraz: 'Madem ayın hareketi saniyesine kadar hesaplanıyor, ülkeler neden Ramazan\'a hâlâ farklı günlerde başlıyor?',
      cevap:
        'Çünkü ayrılık hesapta değil, ölçüdedir. Diyanet\'in açıklamasına göre Türkiye hilalin dünyanın herhangi bir yerinde görülebilmesini esas alır; bazı ülkeler ise kendi topraklarında görülebilmesine bakar. Bu bir içtihat, yani âlimlerin delilden hüküm çıkarma farkıdır.\n\n' +
        'Diyanet bu farkın ibadetin geçerliliğine zarar vermediğini belirtir. İki gün arasında kalırsan bu, birinin orucunun boşa gittiği anlamına gelmez.',
      atiflar: [atif('diyanet-gorulebilirlik'), atif('diyanet-metali'), atif('diyanet-ulkeler')],
    },
  ],
  tefsirler: [
    {
      mufessir: 'Cessâs (ö. h. 370) · Ahkâmü\'l-Kur\'ân',
      ozet: 'Hanefî âlim, güneş ve ay yıllarını karşılaştırır, farkı yaklaşık on bir gün diye verir. Şer\'î hükümlerde kamerî ayların esas olduğunu, ayetin on üç aylı yılı geçersiz kıldığını söyler. Orucun bütün mevsimleri dolaşmasını da bu düzenin faydasına bağlar.',
      atiflar: [atif('cessas-on-bir-gun'), atif('cessas-kebise-iptal'), atif('cessas-mevsimler')],
    },
    {
      mufessir: 'Fahreddin er-Râzî (ö. h. 606) · Mefâtîhu\'l-gayb',
      ozet: 'Araplarda yılın on iki kamerî ay olduğunu Tevbe 36, Yûnus 5 ve Bakara 189 ile temellendirir. Haccın bazen kışa bazen yaza gelmesinin ticarete zor geldiğini, bu yüzden fark günlerinin biriktirilip araya ay eklendiğini anlatır.',
      atiflar: [atif('razi-kamer-yili'), atif('razi-fasildan-fasila'), atif('razi-on-uc-ay')],
    },
    {
      mufessir: 'Kurtubî (ö. h. 671) · el-Câmi\' li-ahkâmi\'l-Kur\'ân',
      ozet: 'Tevbe 36\'nın, ibadetleri ve öteki hükümleri Arapların bildiği ay ve yıllara bağlamayı gerektirdiğini söyler.',
      atiflar: [atif('kurtubi-aylar')],
    },
  ],
  gorusAyriligi: {
    metin:
      'Nesî tam olarak neydi? Taberî\'nin İbn Abbas\'tan aktardığı rivayette mesele, savaşın yasak olduğu Muharrem\'in dokunulmazlığını bir yıl kaldırıp bir yıl tanımaktır; Kurtubî de bu dokunulmazlığın Safer\'e kaydırıldığını anlatır. Râzî ise araya ay ekleyip yılı güneşe uydurmayı öne çıkarır. Ramazan\'ın kayması iki açıklamada da aynı ilkeye dayanır: Yıl on iki kamerî aydır.',
    atiflar: [atif('taberi-nesi-ibn-abbas'), atif('kurtubi-nesi-geciktirme'), atif('razi-on-uc-ay')],
  },
  terimler: ['kameri-ay', 'gunes-yili', 'hicri-takvim', 'hilal', 'nesi', 'kebise', 'ruyet-i-hilal', 'ihtilaf-i-metali', 'haram-aylar'],
  ilgili: ['namaz-vakitleri', 'oruc', 'kandiller-ve-ozel-gunler'],
  etiketler: ['ramazan', 'oruç', 'takvim', 'hilal', 'hicrî yıl'],
};

const kelime = konu.kisaCevap.split(/\s+/).length;
if (kelime > 80) throw new Error(`Özet ${kelime} kelime`);
console.log(`Özet: ${kelime} kelime`);
const NOT = '# Bu içerik İNCELEMEDEDİR. Kaynaklarıyla karşılaştırılıp onaylanmadan "durum: onayli" yapılmamalıdır.\n';
dosyalariYaz(KOK, {
  ...Object.fromEntries(Object.entries(kaynaklar).filter(([id]) => !existsSync(join(KOK, `src/content/kaynaklar/${id}.yaml`))).map(([id, k]) => [`src/content/kaynaklar/${id}.yaml`, yaz(k, 0) + '\n'])),
  'src/content/konular/ramazan-neden-geri-gider.md': `---\n${NOT}${yaz(konu, 0)}\n---\n`,
  ...Object.fromEntries(Object.entries(hadisler).map(([id, h]) => [`src/content/hadisler/${id}.yaml`, NOT + yaz(h, 0) + '\n'])),
});
