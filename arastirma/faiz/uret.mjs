// FAİZ KONUSUNU ÜRETEN BETİK
// Türkçe metin burada yazılıdır; alıntı, yer ve adres topla.mjs'in ürettiği JSON dosyalarından gelir.
// DİKKAT: konu ve hadis dosyasının üzerine yazar. Çalıştırmak için: node arastirma/faiz/uret.mjs --yaz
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
  elmalili: oku('tefsirler.json').elmalili_tefsir,
  fikih: oku('fikih.json').kayitlar,
  cagdas: oku('cagdas.json').kayitlar,
};
const bul = (tur, id) => {
  const k = arastirma[tur].find((x) => x.id === id);
  if (!k) throw new Error(`Araştırma kaydı yok: ${tur}/${id}`);
  return k;
};
const cilt = (yer) => yer.split('; ').map((y) => (/^\d+\/\d+$/.test(y) ? `c. ${y.replace('/', ', s. ')}` : y)).join('; ');
const t = (id) => { const k = bul('tefsir', id); return { kaynak: k.eser, yer: cilt(k.cilt_sayfa), url: ilkAdres(k.url), alinti: temizle(k.ozgun_metin) }; };
const f = (id) => { const k = bul('fikih', id); return { kaynak: k.eser, yer: cilt(k.cilt_sayfa), url: ilkAdres(k.url), alinti: temizle(k.ozgun_metin) }; };
const e = (id) => { const k = bul('elmalili', id); return { kaynak: 'elmalili', yer: k.cilt_sayfa, url: k.url, alinti: k.ozgun_metin, alintiDili: 'tr' }; };
const c = (id) => { const k = bul('cagdas', id); return { kaynak: k.eser, yer: k.cilt_sayfa, url: k.url, alinti: k.ozgun_metin, alintiDili: k.dil }; };

// ---------------------------------------------------------------- KAYNAKLAR (yalnız yeni olanlar yazılır)
const kaynaklar = {
  iifa: { yazar: 'Uluslararası İslam Fıkıh Akademisi (IIFA)', eser: 'Kararlar', url: 'https://iifa-aifi.org/en/', tur: 'fikih', dil: 'en' },
  'darul-ifta-misir': { yazar: 'Mısır Dârü’l-İftâsı', eser: 'Fetvalar', url: 'https://www.dar-alifta.org/', tur: 'fikih', dil: 'ar' },
  'el-gamal-islamic-finance': { yazar: 'Mahmoud A. El-Gamal', eser: 'Islamic Finance: Law, Economics, and Practice', baski: 'Cambridge University Press; yayınevinin açık giriş bölümü', url: 'https://assets.cambridge.org/97805218/64145/excerpt/9780521864145_excerpt.pdf', tur: 'diger', dil: 'en' },
  'mian-straub-sufi-saving-glut': { yazar: 'Atif R. Mian, Ludwig Straub, Amir Sufi', eser: 'The Saving Glut of the Rich', baski: 'NBER Working Paper 26941, Nisan 2020, gözden geçirme Temmuz 2025', url: 'https://www.nber.org/papers/w26941', tur: 'rapor', dil: 'en' },
  'mian-straub-sufi-indebted-demand': { yazar: 'Atif Mian, Ludwig Straub, Amir Sufi', eser: 'Indebted Demand', baski: 'The Quarterly Journal of Economics, c. 136, sayı 4, 2021, s. 2243-2307', url: 'https://econpapers.repec.org/RePEc:oup:qjecon:v:136:y:2021:i:4:p:2243-2307.', tur: 'bilim', dil: 'en' },
  'varelci-enflasyon-farki': { yazar: 'Muhammet Varelci', eser: 'İslâm Hukuku Akit Teorisi Bağlamında Enflasyon Farkının Ödenmesine Dair Görüşler', baski: 'İslam Hukuku Araştırmaları Dergisi, sayı 41, 2023, s. 217-241', url: 'https://dergipark.org.tr/tr/pub/ihad/article/1271031', tur: 'bilim', dil: 'tr' },
};

// ---------------------------------------------------------------- HADİSLER
const hadisNotu = {
  'riba-yiyene-lanet-muslim-1598': 'Lanet; borç vereni, alanı, sözleşmeyi yazanı ve şahitleri kapsar. Zor durumda kalanın hâli ayrı bir fıkıh konusudur; bu sayfada hükmü verilmemiştir.',
  'bilal-hurma-muslim-1594': 'İbn Kudâme bu hadisin Buhârî ve Müslim’de ortak olduğunu söyler (el-Muğnî 4/4).',
  'cahiliye-ribasi-kaldirildi-muslim-1218': 'Hadis çok uzundur; burada yalnız hutbenin ilgili bölümü verilmiştir. Çevirideki “[…]” kan davalarıyla ilgili cümledir.',
};
const hadisler = Object.fromEntries(arastirma.hadis.map((k) => [k.id, {
  durum: 'incelemede', kaynak: 'muslim', numara: k.numara, numaralandirma: k.numaralandirma, bolum: k.bolum, ravi: k.ravi,
  sihhat: k.sihhat, hukmuVeren: k.hukmu_veren, ...(hadisNotu[k.id] && { not: hadisNotu[k.id] }),
  url: ilkAdres(k.url), ceviriTuru: 'editor-meali', ceviri: k.turkce_aktarim, arapca: temizle(k.ozgun_metin),
}]));

// ---------------------------------------------------------------- KONU
const konu = {
  baslik: 'Faiz neden haram?',
  soru: 'Faiz neden haram kılındı?',
  bolum: 'sorular',
  durum: 'incelemede',
  sira: 2,
  kisaCevap:
    'Kur\'an ticareti helal, ribayı, yani vade karşılığı borca eklenen fazlalığı haram kılar. Ölçüsü iki yönlüdür: ne zulmet ne zulme uğra. Alacaklı anaparasını alır, darda kalana süre tanınır. Hz. Peygamber yasağı uygulamaya kendi amcasının alacağından başladı. Borçta baştan şart koşulan fazlalığın haram olduğunda icmâ vardır. Âlimlerin anlattığı hikmet: zayıfın sıkıntısı kazanca dönmesin, karşılıksız borç verme iyiliği yaşasın, para emek ve ticaretle çoğalsın.',
  gorsel: {
    tur: 'ozel',
    bilesen: 'BorcSimulasyonu',
    ad: 'Kaydıraçlı borç simülasyonu',
    veri: {
      baslik: 'Aynı borç, iki yol',
      aciklama: 'Kaydıraçları oynat: anaparaya her yıl fazlalık eklenirse borç nereye gider, eklenmezse nerede kalır?',
      birim: 'lira',
      faizliAd: 'Faizli borç',
      faizsizAd: 'Faizsiz borç',
      sinirlar: { anapara: [100, 100000, 100], oran: [0, 100, 1], sure: [1, 20, 1], odeme: [0, 100, 1] },
      senaryolar: [
        { ad: 'Hiç ödeyemezse', anapara: 10000, oran: 30, sure: 10, odeme: 0, not: 'Ödenmeyen fazlalık borca katılır; ertesi yıl onun da fazlası işler.' },
        { ad: 'Yalnız faizi ödeyebilirse', anapara: 10000, oran: 30, sure: 10, odeme: 30, not: 'Her yıl öder ama anapara hiç azalmaz.' },
        { ad: 'Faizsiz borç', anapara: 10000, oran: 0, sure: 10, odeme: 10, not: 'Her ödeme borcu gerçekten azaltır.' },
        { ad: 'Cahiliye örneği: 100, 200, 400', anapara: 100, oran: 100, sure: 2, odeme: 0, not: 'Taberî’nin aktardığı örnek: ödeyemeyenin borcu her yıl ikiye katlanır.' },
      ],
      notlar: [
        'Bu bir hesap modelidir. Oranlar örnektir; bir bankanın veya ülkenin oranı değildir.',
        'Varsayım: fazlalık yılda bir eklenir, ödenmeyen kısım borca katılır (bileşik hesap). Paranın değer kaybı (enflasyon) hesaba katılmaz; bu itiraz aşağıda ayrıca ele alınır.',
      ],
      kaynaklar: [
        { ad: 'Cahiliye örneği: Taberî, Câmiu’l-beyân, c. 6, s. 50-51', url: 'https://shamela.ws/book/7798/3888' },
      ],
    },
  },
  dayanaklar: ['ayet', 'hadis', 'icma', 'kiyas'],
  etiketler: ['faiz', 'riba', 'borç', 'ticaret', 'haram'],
  terimler: ['riba', 'nesie-ribasi', 'fazlalik-ribasi', 'karz-i-hasen', 'illet', 'bilesik-faiz'],
  ilgili: ['icki-yasagi', 'miras', 'mezhepler'],
  ayetler: [
    {
      ref: '3:130',
      asama: 'İlk yasak',
      ozet: 'Ribayı kat kat yemeyi yasaklar.',
      aciklama:
        'O günün uygulaması şöyle anlatılır: Vade gelir, alacaklı “Öder misin, artırır mısın?” diye sorar; ödeyemeyenin 100 birimlik borcu ertesi yıl 200, sonraki yıl 400 olurdu. Elmalılı, önce bu ayetin, sonra Bakara\'daki ayetlerin indiğini belirtir. Kurtubî\'ye göre “kat kat” sözü bu tekrarlanan katlamayı anlatır ve yapılanın çirkinliğini göstermek için anılmıştır.',
      aciklamaAtiflari: [t('taberi-yuz-ikiyuz-dortyuz'), e('elm-inis-sirasi'), t('kurtubi-kat-kat')],
    },
    {
      ref: '2:275-276',
      asama: 'Kesin hüküm',
      ozet: 'Alışverişi helal, ribayı haram kılar.',
      aciklama:
        'Ribayı savunanlar onu alışverişe benzetiyordu: fiyatı baştan yüksek tutmakla vade dolunca borcu artırmak arasında fark görmüyorlardı. Ayet bu eşitlemeyi reddeder. Taberî farkı şöyle açıklar: helal olan, alım satımdaki kârdır; haram olan, vadeyi uzatmanın karşılığında alınan fazlalıktır. Ardından gelen ayet, ribanın eksiltileceğini, sadakanın artırılacağını bildirir. Kurtubî, bu eksiltmeyi dünyada bereketin gitmesi diye açıklar; ahiretle ilgili olduğu görüşünü de aktarır.',
      aciklamaAtiflari: [t('taberi-vadeyi-uzat'), t('taberi-ticaret-kari'), t('kurtubi-mahk')],
    },
    {
      ref: '2:278-280',
      asama: 'Kapanış',
      ozet: 'Kalan ribayı bırakmayı emreder; anaparayı korur, darda kalana süre ister.',
      aciklama:
        'Geçmişten kalan riba alacakları da silinir; alacaklının hakkı yalnız anaparasıdır. İbn Kesîr ölçüyü iki yönlü okur: fazlasını alarak zulmetmezsiniz, anaparanız eksiltilerek zulme de uğramazsınız. Yani ayet borcu değil, borcun üstüne eklenen fazlalığı siler. Borçlu dardaysa, Kurtubî\'nin belirttiği gibi, çözüm borcu artırmak değil, eli genişleyene kadar beklemektir.',
      aciklamaAtiflari: [t('taberi-kalani-birakin'), t('ibn-kesir-anapara'), t('kurtubi-beyi-riba-gibi')],
      inisOlayi: {
        metin:
          'Sakîf kabilesinden Amr b. Umeyr oğulları, Mekke\'nin fethinden sonra Mugīre oğullarından cahiliye döneminden kalan riba alacaklarını istedi. Mugīre oğulları “İslam\'da riba ödemeyiz” dedi. Mekke valisi Attâb b. Esîd durumu Hz. Peygamber\'e yazdı ve ayetlerin bunun üzerine indiği rivayet edildi.',
        not: 'Taberî bu olayı İbn Cüreyc\'in sözü olarak verir, sahabi adı geçmez. İbn Kesîr aynı olayı Zeyd b. Eslem, Mukâtil b. Hayyân ve Süddî\'den de nakleder. Sıhhat hükmü veren bir kaynağa ulaşamadık.',
        atiflar: [t('taberi-sakif'), t('ibn-kesir-sakif')],
      },
    },
  ],
  hukumAdimlari: [
    {
      dayanak: 'ayet',
      metin:
        'Yasak açık ve doğrudandır: Bakara 275 haram kılındığını bildirir, 278 kalan ribayı bırakmayı emreder, 279 vazgeçmeyene savaş ilanından söz eder. Kurtubî bu ayetin ribanın büyük günahlardan olduğunu gösterdiğini ve bunda görüş ayrılığı bulunmadığını söyler.',
      atiflar: [t('kurtubi-buyuk-gunah')],
    },
    {
      dayanak: 'ayet',
      metin:
        'Ayetin ilk hedefi, vade karşılığı alınan fazlalıktır. Cessâs bunu “şart koşulan fazlalıkla verilen vadeli borç” diye tanımlar: fazlalık, vadenin bedeliydi ve Allah vade için bedel almayı yasakladı. Râzî\'nin tarifi bugünküne daha da yakındır: borç verenler her ay belli bir miktar alır, anapara olduğu gibi kalırdı.',
      atiflar: [t('cessas-vade-bedeli'), t('razi-nesie-ribasi')],
    },
    {
      dayanak: 'hadis',
      metin: 'Hz. Peygamber Vedâ hutbesinde cahiliye ribasını kaldırdığını ilan etti ve işe kendi ailesinden, amcası Abbas\'ın alacağından başladı.',
      hadisler: ['cahiliye-ribasi-kaldirildi-muslim-1218'],
      atiflar: [],
    },
    {
      dayanak: 'hadis',
      metin: 'Sorumluluk yalnız alana ait değildir: ribayı yiyen, yediren, yazan ve şahitlik eden birlikte anılır.',
      hadisler: ['riba-yiyene-lanet-muslim-1598'],
      atiflar: [],
    },
    {
      dayanak: 'icma',
      metin:
        'Baştan şart koşulan fazlalık: İbnü\'l-Münzir, borç verirken fazlalık veya hediye şart koşulursa alınan fazlanın riba olduğunda icmâ bulunduğunu nakleder. Şart koşulmadan borçlunun gönüllü olarak daha iyisini vermesi ise ayrı tutulur; İbn Kudâme, Hz. Peygamber\'in ödünç aldığı devenin yerine daha iyisini verdiğini hatırlatır.',
      atiflar: [f('mugni-sartli-fazlalik'), f('ibn-munzir-icma'), f('mugni-gonullu')],
    },
    {
      dayanak: 'hadis',
      metin:
        'Hadis, yasağı bazı takaslara da genişletir: altın, gümüş, buğday, arpa, hurma ve tuz kendi cinsiyle ancak eşit ve peşin değiştirilir. Bilâl\'in iki ölçek kalitesiz hurmayı bir ölçek iyi hurmayla değişmesi de “ribanın ta kendisi” sayılmıştır.',
      hadisler: ['alti-mal-muslim-1587', 'bilal-hurma-muslim-1594'],
      atiflar: [],
    },
    {
      dayanak: 'kiyas',
      metin:
        'Borçta şart koşulan fazlalığın haramlığı kıyasa bağlı değildir. Uluslararası İslam Fıkıh Akademisi 1985\'te, vadesi gelen borca eklenen fazlalığı da baştan kararlaştırılan faizi de riba saymıştır. Kıyas, takas yasağının bu altı malın dışında hangi mallara uzanacağını belirler; mezhepler burada ayrılır, ayrıntısı Derin katmanındadır.',
      atiflar: [c('iifa-10')],
    },
  ],
  hikmetler: [
    {
      baslik: 'Zayıfın sıkıntısı kazanca dönmesin',
      metin:
        'Râzî, ribanın haram kılınma sebepleri arasında şunu anar: çoğunlukla borç veren zengin, borç alan fakirdir; ribaya izin vermek, zengine zayıftan fazladan mal alma imkânı tanımaktır. Elmalılı aynı döngüyü toplum ölçeğinde görür: riba sürdükçe servetler belli ellerde toplanmaktan kurtulmaz, fakirlik azalmaz.\n\nRiskin kimde kaldığını da Elmalılı gösterir: borçlu kazanabilirse faizciye verir, kazanamazsa mahvolur. Risk borçlunun üstündedir.',
      atiflar: [t('razi-zengin-fakir'), e('elm-servet-inhisar'), e('elm-kazanamazsa')],
    },
    {
      baslik: 'Bugünün verisi ne diyor?',
      metin:
        'Mian, Straub ve Sufi, ABD vergi kayıtlarını izleyerek 1980\'lerden beri en zengin %1\'in tasarrufunun hızla arttığını ve bu birikimin 2008 öncesinde orta sınıfın artan borçlanmasının büyük bölümünü finanse ettiğini gösterir. Aynı yazarların modeline göre büyük borç yükleri toplam talebi düşürür ve ekonomiyi bir “borç tuzağına” sokabilir.\n\nBu bulgular “zengin borç verir, geri kalan borçlanır” örüntüsünü destekler. Râzî de yüzyıllar önce borç verenin çoğunlukla zengin, borç alanın fakir olduğunu yazmıştı.',
      atiflar: [c('nber-saving-glut'), c('qje-indebted-demand'), t('razi-zengin-fakir')],
    },
    {
      baslik: 'İyilik kapısı açık kalsın',
      metin:
        'Ca\'fer es-Sâdık\'a nispet edilen söz kısadır: Allah ribayı, insanlar birbirine borç versin diye haram kıldı. Râzî de ribaya izin verilseydi yardımlaşmanın ve karşılıksız borcun kesileceğini söyler.',
      atiflar: [t('kurtubi-hikmet'), t('razi-iyilik')],
    },
    {
      baslik: 'Para, emek ve ticaretle çoğalsın',
      metin:
        'Râzî\'nin aktardığı bir görüşe göre riba, para sahibini ticaret, zanaat ve üretimin zahmetinden uzaklaştırır; oysa dünyanın düzeni bunlarla yürür. İbn Rüşd ise amacı adalette bulur: ribadaki büyük aldanmayı önlemek ve alışverişte denkliğe yaklaşmak.',
      atiflar: [t('razi-calisma'), f('bidaye-adalet')],
    },
  ],
  itirazlar: [
    {
      itiraz:
        'Paramı sana bir yıl verirsem o yıl onunla kazanabileceğimden vazgeçerim, geri alamama riskini de taşırım. Evimin kirasını alabiliyorsam paramın kirasını neden alamayayım? Üstelik iki taraf da razı. İktisatçılar da böyle yasakları çoğu kez verimsiz bulur.',
      cevap:
        'Fark garantidedir. Râzî bu itirazı yaklaşık sekiz yüz yıl önce çok benzer biçimde kurar ve cevaplar: borç verenin kaçırdığı kazanç bir ihtimaldir, olabilir de olmayabilir de; borçludan alınan fazlalık ise kesindir. Elmalılı da benzerini söyler: alınan elle tutulur, karşılığı sayılan şey ise “şöyle olabilirdi” denen bir hayaldir.\n\nYani paranın kazanması değil, kazancın yalnız bir tarafa garanti edilmesi yasaklanır. Kazanca ortak olmak isteyen zarar ihtimaline de ortak olur. Rıza da tek başına yetmez; dara düşen, istemediği şarta da razı olur. Kira ise farklıdır: kiradaki ev sahibinin malı olarak kalır, hasarını da o yüklenir; borç verilen para borçlunun malı olur ve kaybı ona yazılır [KAYNAK GEREKLİ].\n\nİktisat içinde de tek ses yoktur: El-Gamal, Glaeser ve Scheinkman\'ın eski faiz yasaklarını yoksul toplumlarda bir tür sosyal sigorta olarak açıkladığını aktarır. İnanan için son dayanak nastır; Râzî\'nin dediği gibi, gerekçesini tam bilmesek de hüküm sabittir. Cevabın sınırı: vazgeçilen fırsat gerçek bir maliyettir; bu cevap beklemenin hiçbir iktisadi değeri olmadığını söylemez.',
      atiflar: [c('gamal-iktisat-itirazi'), t('razi-itiraz-firsat'), e('elm-hayal-hakikat'), c('gamal-fakir-toplum'), t('razi-nass-yeter')],
    },
    {
      itiraz: 'Enflasyon varken verdiğim parayı aynı rakamla geri almak beni zarara sokar. Bu durumda zulme uğrayan alacaklı olmuyor mu? Ayet bunu da yasaklamıyor mu?',
      cevap:
        'Ayet alacaklıyı da korur: İbn Kesîr\'in açıklamasıyla, anaparası eksiltilerek zulme uğratılmaz. Enflasyona karşı bir yol da vardır: Uluslararası İslam Fıkıh Akademisi\'ne göre enflasyon bekleniyorsa borç baştan altın, gümüş veya daha istikrarlı bir para cinsinden verilebilir. Böylece alacaklı, faize başvurmadan korunur.\n\nPara borcu verildikten sonra ise akademiye göre aynı para cinsinden ve aynı miktarda ödenir; fiyat endeksine bağlanamaz. Varelci\'nin taramasına göre mezheplerdeki temel görüş de enflasyon farkını kabul etmez; borç kurulduktan sonra ortaya çıkan enflasyon için farkın istenebileceğini söyleyen görüşler de vardır. İtiraz gerçek bir soruna işaret eder; âlimler sonradan çıkan enflasyonun çözümünde ayrılır.',
      atiflar: [t('ibn-kesir-anapara'), c('iifa-115-onlem'), c('iifa-115-misli'), c('varelci-enflasyon')],
    },
    {
      itiraz: 'Kur\'an “kat kat” ribayı yasaklıyor. Makul oranlı, kanunla sınırlanmış banka faizi tefecilik değil ki.',
      cevap:
        'Bakara 279 oran sormaz; alacaklıya yalnız anaparasını bırakır. Cessâs açıkça söyler: riba kat kat olsa da olmasa da yasaktır; Âl-i İmrân 130\'daki “kat kat” kaydı, kat kat olmayanı helal kılmaz. Kurtubî\'ye göre bu söz, o gün yapılanın çirkinliğini göstermek için anılmıştır. Elmalılı da oranın azalıp çoğalmasının işin mahiyetini değiştirmediğini belirtir.\n\nBanka mevduatını borç değil yatırım vekâleti sayan fetvalar da çıkmıştır; bunları ve gördükleri tepkiyi Derin katmanında bulabilirsin.',
      atiflar: [t('ibn-kesir-anapara'), t('cessas-kat-kat'), t('kurtubi-kat-kat'), e('elm-bugunku-faiz')],
    },
    {
      itiraz: 'Peşin fiyatı 100, vadelisi 130 olan mal satmak serbestse bunun %30 faizden farkı ne? İsim değişince hüküm mü değişiyor?',
      cevap:
        'Değişen isim değil, yapıdır. Satışta ortada bir mal vardır, kâr onun karşılığıdır; Elmalılı\'nın ifadesiyle borçta alınan fazla ise açıktan, karşılıksız bir ziyadedir. Bakara 275 de ribayı alışverişe benzetenlerin bu eşitlemesini reddeder. Vade gelip ödenemediğinde fiyatı yeniden artırmak ise ribaya döner.\n\nİtirazın haklı bir yanı var: mal yalnız kâğıt üstündeyse ad değişikliği bir şeyi kurtarmaz. İbn Kesîr\'in aktardığı ilke açıktır: itibar akdin görünüşüne değil, anlamınadır. Belirli bir finansman ürününün hangi tarafa düştüğü ise ayrıntısına bakılarak bir bilene sorulmalıdır. Vadeli satışta baştan konan fiyat farkının hükmü için ayrı bir fıkıh kaynağı henüz eklenmedi [KAYNAK GEREKLİ].',
      atiflar: [e('elm-ticaret-farki'), t('taberi-vadeyi-uzat'), t('ibn-kesir-mana-suret')],
    },
    {
      itiraz: 'Krediyle iş kurup kazanan çok insan var. Faiz herkesi fakirleştirmiyor; ekonomi araştırmaları da faizin haram olması gerektiğini kanıtlamaz.',
      cevap:
        'Yasağın delili istatistik değil, Kur\'an\'ın açık hükmüdür. Hikmet ise genel gidişe bakar: Râzî “çoğunlukla” borç veren zengin, borç alan fakirdir der. Elmalılı kazananı da görür, ama riskin kimde kaldığını gösterir: borçlu kazanabilirse faizciye verir, kazanamazsa mahvolur. Kazananların bulunması, riskin borçluda olduğu gerçeğini değiştirmez.\n\nCevabın sınırı: yukarıdaki iktisat araştırması tek ülkeye ve borcun geneline dairdir; hikmeti düşündürür, faiz yasağını kanıtlamaz ve her borçlunun fakirleştiğini söylemez.',
      atiflar: [t('kurtubi-buyuk-gunah'), t('razi-zengin-fakir'), e('elm-kazanamazsa'), c('nber-saving-glut')],
    },
  ],
  bolumler: [
    {
      baslik: 'Riba ile faiz aynı şey mi?',
      katman: 'derin',
      metin:
        '“Riba” sözlükte artma, fazlalaşma demektir. Kurtubî\'ye göre fıkıhtaki kullanımı iki şeyi anlatır: vade karşılığı fazlalık (nesîe ribası) ve aynı cinsten malların fazlalıklı değişimi (fazlalık ribası). Elmalılı, Arapların bildiği ribanın kendi zamanında paranın faizi denen fazlalık olduğunu, bugünkü faiz işlemlerinin de mahiyetçe ondan farklı olmadığını yazar.\n\nDemek ki riba günlük dildeki faizden daha geniştir: peşin yapılan eşit olmayan bir altın takası da ribadır, ama kimse ona faiz demez. İbn Abbas\'ın önceleri yalnız vadeli ribayı haram saydığı, sonra bu görüşünden döndüğü rivayet edilir; İbn Rüşd bu görüşü genel kabulün istisnası olarak kaydeder.',
      atiflar: [t('kurtubi-ribanin-anlami'), e('elm-bugunku-faiz'), t('razi-ibn-abbas'), f('bidaye-ibn-abbas')],
    },
    {
      baslik: 'Ne zaman yasaklandı?',
      katman: 'derin',
      metin:
        'Elmalılı riba hükümlerinin peygamberliğin son yıllarında, Mekke\'nin fethi sıralarında indiğini ve uygulamasının Vedâ haccında ilan edildiğini söyler. İbn Abbas da riba ayetini en son inen ayet olarak anar; İbn Kesîr bu sözü Buhârî\'den nakleder.',
      atiflar: [e('elm-inis-zamani'), t('ibn-kesir-son-inenler')],
    },
  ],
  tefsirler: [
    {
      mufessir: 'Taberî (ö. h. 310) · Câmiu\'l-beyân',
      ozet: 'Haram kılınanı net tarif eder: alacaklının, borçluya süreyi uzatmasına karşılık aldığı fazlalık. Ticaret kârı bunun dışındadır. Bakara 276\'yı ribanın eksiltilip giderilmesi, sadaka ecrinin ise kat kat artırılması olarak açıklar.',
      atiflar: [t('taberi-ticaret-kari'), t('taberi-mahk')],
    },
    {
      mufessir: 'Fahreddin er-Râzî (ö. h. 606) · Mefâtîhu\'l-gayb',
      ozet: 'Hikmet tartışmasını derli toplu veren müfessirlerdendir. Beş gerekçe sıralar: karşılıksız mal almak, insanları üretimden alıkoymak, karşılıksız borcu bitirmek, zengine fakirin malını açmak ve son olarak nassın kendisi. Sonuncusuyla şunu hatırlatır: hikmet bilinmese de hüküm nasla sabittir.',
      atiflar: [t('razi-karsiliksiz-mal'), t('razi-calisma'), t('razi-iyilik'), t('razi-zengin-fakir'), t('razi-nass-yeter')],
    },
    {
      mufessir: 'Kurtubî (ö. h. 671) · el-Câmi\' li-ahkâmi\'l-Kur\'ân',
      ozet: 'Ribanın çoğunun, cahiliyedeki “Öder misin, artırır mısın?” uygulaması olduğunu belirtir ve bunun ümmetin ittifakıyla haram olduğunu söyler. Bakara 279\'daki zulme uğramama ifadesini, anaparadan bir şeyin alıkonulmaması olarak açıklar.',
      atiflar: [t('kurtubi-ribanin-anlami'), t('kurtubi-zulum')],
    },
    {
      mufessir: 'Elmalılı Muhammed Hamdi Yazır (ö. 1942) · Hak Dini Kur\'an Dili',
      ozet: 'Konuyu modern toplumla birlikte düşünür. Cahiliyede vade yenilendikçe borcun büyüyüp aslının bir veya birkaç katına ulaştığını, faizcinin hep bir muhtaç gözettiğini, alınan fazlanın muhtacın emeğini karşılıksız aldığını yazar. Ribanın kalkmasını toplumun ahlaken olgunlaşmasına bağlar.',
      atiflar: [e('elm-cahiliye-borcu'), e('elm-faizci'), e('elm-inis-sirasi')],
    },
  ],
  gorusAyriligi: {
    metin:
      'Mezhepler borçta şart koşulan fazlalığın haram olduğunda birleşir. Ayrıldıkları yer, hadiste sayılan altı malın ortak özelliği (illet), yani takas ribasının hangi mallara uzanacağıdır. Zâhirîler ise kıyası kabul etmedikleri için yasağı bu altı malla sınırlı tutar.',
    atiflar: [f('mugni-sartli-fazlalik'), f('bidaye-zahiri')],
  },
  mezhepler: [
    { mezhep: 'hanefi', gorus: 'İllet, cins birliğiyle birlikte ölçülen veya tartılan mal olmaktır. Yiyecek olması şart değildir.', atiflar: [f('hidaye-illet')] },
    { mezhep: 'maliki', gorus: 'Yiyeceklerde illet, saklanabilir temel gıda olmak; altın ve gümüşte ise eşyanın değer ölçüsü olmaktır.', atiflar: [f('bidaye-maliki-illet')] },
    { mezhep: 'safii', gorus: 'Yiyeceklerde illet aynı cinsten yenilir olmaktır. Altın ve gümüş de kendi cinsiyle eşit ve peşin değiştirilir.', atiflar: [f('bidaye-safii-illet'), f('minhac-yiyecek')] },
    { mezhep: 'hanbeli', gorus: 'Ahmed b. Hanbel\'den üç rivayet gelir. En meşhuruna göre altın ve gümüşte illet aynı cinsten tartılan, diğer dört malda aynı cinsten ölçülen mal olmaktır.', atiflar: [f('mugni-illet')] },
  ],
  gorusler: [
    {
      sahip: 'Uluslararası İslam Fıkıh Akademisi (1985)',
      gorus: 'Vadesi gelen borca eklenen fazlalık da borcun başında kararlaştırılan faiz de ribadır ve haramdır.',
      atiflar: [c('iifa-10')],
    },
    {
      sahip: 'Muhammed Seyyid Tantâvî, Mısır Dârü\'l-İftâsı (1992) ve Ezher\'e bağlı enstitünün fetvası (2002)',
      gorus:
        'Tantâvî\'nin fetvası, kişi bankayı parasını meşru yollarla işletmesi için vekil kılma niyetiyle hareket ediyorsa verilen kârı helal görür. 2002 fetvası da getirisi önceden belirlenen mevduatı yatırım vekâleti sayarak caiz bulur. Dikkat: bu fetvalar “riba helaldir” demez, mevduatı borç değil vekâlet sayar. El-Gamal, fakihlerin çoğunun 2002 fetvasına şiddetle karşı çıktığını yazar.',
      atiflar: [c('tantavi-1992'), c('gamal-fetva')],
    },
  ],
};

const NOT = '# Bu içerik İNCELEMEDEDİR. Kaynaklarıyla karşılaştırılıp onaylanmadan "durum: onayli" yapılmamalıdır.\n';
// Paragraf aralarının (boş satır) korunması gereken uzun metinler tek satırlık JSON dizgesi olarak yazılır.
const isaretler = [];
const koru = (x) => {
  if (typeof x === 'string' && x.includes('\n\n')) { isaretler.push(x); return `@@${isaretler.length - 1}@@`; }
  if (Array.isArray(x)) return x.map(koru);
  if (x && typeof x === 'object') return Object.fromEntries(Object.entries(x).map(([k, v]) => [k, koru(v)]));
  return x;
};
const konuYaml = yaz(koru(konu), 0).replace(/"@@(\d+)@@"/g, (_, i) => JSON.stringify(isaretler[+i]));

const yeniKaynak = Object.entries(kaynaklar).filter(([id]) => !existsSync(join(KOK, `src/content/kaynaklar/${id}.yaml`)));
dosyalariYaz(KOK, {
  ...Object.fromEntries(yeniKaynak.map(([id, k]) => [`src/content/kaynaklar/${id}.yaml`, yaz(k, 0) + '\n'])),
  ...Object.fromEntries(Object.entries(hadisler).map(([id, h]) => [`src/content/hadisler/${id}.yaml`, NOT + yaz(h, 0) + '\n'])),
  'src/content/konular/faiz.md': `---\n${NOT}${konuYaml}\n---\n`,
});
