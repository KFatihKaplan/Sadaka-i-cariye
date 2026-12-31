// ZİNA KONUSUNU ÜRETEN BETİK (bir kerelik)
// Türkçe metinler burada yazılıdır; Arapça/İngilizce alıntılar, yer ve adresler aynı klasördeki JSON'lardan gelir (kaydet.mjs üretir).
// DİKKAT: konu dosyasının ÜZERİNE YAZAR. Çalıştırmak için: node arastirma/zina/uret.mjs --yaz
// Var olan kaynak dosyalarına dokunmaz; bu konunun kendi hadis dosyalarını yeniden yazar.
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { dosyalariYaz, temizle, yamlYaz as yaz } from '../../scripts/lib/icerik-yaz.mjs';

const BURASI = dirname(fileURLToPath(import.meta.url));
const KOK = join(BURASI, '..', '..');
const oku = (ad) => JSON.parse(readFileSync(join(BURASI, ad), 'utf8')).kayitlar;
const kayitlar = [...oku('tefsirler.json'), ...oku('fikih.json')];
const hadisKayitlari = oku('hadisler.json');
const veriler = oku('veri.json');
const bul = (liste, id) => liste.find((k) => k.id === id) ?? (() => { throw new Error(`Kayıt yok: ${id}`); })();
const atif = (id) => { const k = bul(kayitlar, id); return { kaynak: k.eser, yer: k.cilt_sayfa, url: k.url, alinti: temizle(k.ozgun_metin) }; };
const veriAtif = (id) => { const k = bul(veriler, id); return { kaynak: k.eser, yer: k.cilt_sayfa, url: k.url, alinti: k.ozgun_metin, alintiDili: 'en' }; };
const adres = (id) => (kayitlar.find((k) => k.id === id) ?? bul(hadisKayitlari, id)).url;

// ---------------------------------------------------------------- KAYNAKLAR (yalnız yeni olanlar yazılır)
const kaynaklar = {
  'ed-da-ved-deva': { yazar: 'İbn Kayyim el-Cevziyye', vefat: 'h. 751', eser: "ed-Dâ' ve'd-devâ' (el-Cevâbü'l-kâfî)", baski: "Dârü'l-Ma'rife, Mağrib, 1. baskı, 1418/1997", url: 'https://shamela.ws/book/158', tur: 'diger' },
  'dso-cybe-bilgi-notu': { yazar: 'Dünya Sağlık Örgütü (WHO)', eser: 'Sexually transmitted infections (STIs) – bilgi notu', url: 'https://www.who.int/news-room/fact-sheets/detail/sexually-transmitted-infections-(stis)', tur: 'rapor', dil: 'en' },
  'whisman-2016': { yazar: 'Mark A. Whisman', eser: 'Discovery of a Partner Affair and Major Depressive Episode in a Probability Sample of Married or Cohabiting Adults', baski: 'Family Process 55/4, 2016', url: 'https://doi.org/10.1111/famp.12185', tur: 'bilim', dil: 'en' },
  'smith-wolfinger-2024': { yazar: 'J. Smith – N. H. Wolfinger', eser: 'Re-Examining the Link Between Premarital Sex and Divorce', baski: 'Journal of Family Issues 45/3, 2024', url: 'https://doi.org/10.1177/0192513x231155673', tur: 'bilim', dil: 'en' },
};

// ---------------------------------------------------------------- HADİSLER
const MUSLIM = "Müslim'in Sahîh'inde yer alır", BUHARI = "Buhârî'nin Sahîh'inde yer alır";
const AB = 'Muhammed Fuâd Abdülbâkī numarası', BN = 'Sultâniyye baskısının Shamela nüshasındaki numara';
const hadisTanimi = {
  'zinanin-payi-muslim-2657': {
    hukmuVeren: MUSLIM, numaralandirma: AB,
    ceviri: 'Âdemoğluna zinadan payı yazılmıştır; ona mutlaka ulaşır. Gözlerin zinası bakmak, kulakların zinası dinlemek, dilin zinası konuşmak, elin zinası tutmak, ayağın zinası yürümektir. Kalp arzular ve ister; ferc (cinsel organ) ise bunu ya doğrular ya da yalanlar.',
    not: "Nevevî buradaki “zina”nın göz, kulak, dil, el, ayak ve kalp için mecaz olduğunu söyler. Hadis organları sayar; bunların mutlaka bu sırayla yaşandığını söylemez.",
    digerKaynaklar: ['Buhârî 6243 (daha kısa metinle)'],
  },
  'genc-izin-ahmed-22211': {
    hukmuVeren: 'Şuayb el-Arnaût ve arkadaşları (Müsned tahkiki): isnadı sahih, râvileri Sahîh râvileridir', numaralandirma: 'er-Risâle baskısı',
    ceviri: 'Genç bir delikanlı Hz. Peygamber\'e gelip “Ey Allah\'ın Resûlü, bana zina için izin ver” dedi. Oradakiler ona dönüp azarladılar, “Sus, sus!” dediler. Hz. Peygamber “Yaklaş” dedi; genç yanına gelip oturdu. “Bunu annen için ister misin?” diye sordu. Genç “Hayır, vallahi” dedi. “İnsanlar da anneleri için istemez” buyurdu. Aynı soruyu kızı, kız kardeşi, halası ve teyzesi için de sordu; genç her seferinde “hayır” dedi. Sonra elini onun üzerine koyup “Allah\'ım, günahını bağışla, kalbini temizle, iffetini koru” diye dua etti. O genç bundan sonra böyle bir şeye yönelmedi.',
    not: 'Kız, kız kardeş, hala ve teyze için tekrarlanan sorular çeviride kısaltılmıştır; Arapça metin tamdır.',
  },
  'en-buyuk-gunah-buhari-4761': {
    hukmuVeren: BUHARI, numaralandirma: BN,
    ceviri: 'Resûlullah\'a “Allah katında en büyük günah hangisidir?” diye sordum (veya soruldu). “Seni yarattığı hâlde Allah\'a denk koşman” buyurdu. “Sonra hangisi?” dedim. “Seninle birlikte yiyecek korkusuyla çocuğunu öldürmen” buyurdu. “Sonra hangisi?” dedim. “Komşunun eşiyle zina etmen” buyurdu. Furkān 68. ayet de Resûlullah\'ın bu sözünü doğrulamak üzere indi.',
    not: 'Son cümle İbn Mes‘ûd\'un sözüdür; ayetin inişi hakkında Vâhidî başka bir olay da nakleder.',
    digerKaynaklar: ['Buhârî 4477'],
  },
  'gencler-evlilik-buhari-5066': {
    hukmuVeren: BUHARI, numaralandirma: BN,
    ceviri: 'Biz Hz. Peygamber\'in yanında, hiçbir şeyi olmayan gençlerdik. Bize şöyle buyurdu: “Ey gençler! Evliliğin yükünü kaldırabilen evlensin; çünkü bu, gözü daha iyi sakındırır, iffeti daha iyi korur. Gücü yetmeyen oruç tutsun; oruç onun için bir kalkandır.”',
    not: '“Kalkan” diye aktarılan “vicâ” kelimesi, arzuyu kesen şeydir; Nevevî\'ye göre oruç gencin arzusunu savar (Şerhu Müslim, c. 9, s. 173).',
  },
  'bas-basa-buhari-5233': {
    hukmuVeren: BUHARI, numaralandirma: BN,
    ceviri: 'Bir erkek, yanında mahremi (evlenmesi haram olan yakını) bulunmayan bir kadınla baş başa kalmasın. Bunun üzerine bir adam kalkıp “Ey Allah\'ın Resûlü, eşim hac için yola çıktı, ben de falan sefere yazıldım” dedi. Hz. Peygamber “Dön, eşinle birlikte hac yap” buyurdu.',
  },
  'maiz-don-tevbe-et-muslim-1695': {
    hukmuVeren: MUSLIM, numaralandirma: AB,
    ceviri: 'Mâiz b. Mâlik Hz. Peygamber\'e gelip “Ey Allah\'ın Resûlü, beni temizle” dedi. Hz. Peygamber “Yazık sana! Dön, Allah\'tan bağışlanma dile ve O\'na tövbe et” buyurdu. Mâiz uzaklaşmadan geri döndü…',
    not: 'Hadis uzundur; burada yalnız baş tarafı verilmiştir. Devamında Mâiz ısrarla geri gelir, dördüncüde suçunu söyler, aklının yerinde olup olmadığı ve sarhoş olup olmadığı araştırılır; sonunda ceza uygulanır.',
  },
  'icinden-gecen-buhari-5269': {
    hukmuVeren: BUHARI, numaralandirma: BN,
    ceviri: 'Allah, ümmetimin içinden geçirdiklerini, onu yapmadıkça veya söylemedikçe bağışlamıştır.',
  },
};
const hadisler = Object.fromEntries(Object.entries(hadisTanimi).map(([id, t]) => {
  const k = bul(hadisKayitlari, id);
  return [id, { durum: 'incelemede', kaynak: k.eser, numara: k.cilt_sayfa, numaralandirma: t.numaralandirma, bolum: k.bolum, ravi: k.ravi, sihhat: 'sahih', hukmuVeren: t.hukmuVeren, ...(t.not && { not: t.not }), ...(t.digerKaynaklar && { digerKaynaklar: t.digerKaynaklar }), url: k.url, ceviriTuru: 'editor-meali', ceviri: t.ceviri, arapca: temizle(k.ozgun_metin) }];
}));

// ---------------------------------------------------------------- KONU
const konu = {
  baslik: 'Zina neden haram?',
  soru: 'Zina neden haram, ondan uzak durmak bizi nasıl korur?',
  bolum: 'sorular',
  durum: 'incelemede',
  sira: 3,
  kisaCevap:
    'Çünkü Kur\'an onu açıkça yasaklar, “çirkin iş, kötü yol” diye niteler; âlimler haramlığında birleşir. İsrâ 32 “yapmayın” demekle kalmaz, “yaklaşmayın” der: insanı daha yolun başındayken korur. Âlimlere göre bu yasak çocuğu, nesebi ve aile düzenini korur. Hz. Peygamber, zina için izin isteyen genci yanına oturttu, onunla konuştu ve ona dua etti. Yanlışa düşenin önünde de tövbe kapısı açıktır.',
  gorsel: {
    tur: 'ozel',
    bilesen: 'YaklasmaSemasi',
    ad: 'Adım adım yaklaşma şeması',
    veri: {
      baslik: '“Yaklaşmayın” ne demek? Yedi adım, her adımda bir dönüş yolu',
      sinir: 'Sınır',
      adimlar: [
        { ad: 'Bakış', ne: 'Zincirin ilk halkası: bakış, akla bir düşünce düşürür.', donus: 'İstemeden gözün takıldıysa hemen çevir.', kaynak: { ad: 'Nûr 30 · İbn Kesîr 6/41', url: adres('ibn-kesir-24-30') } },
        { ad: 'Akla düşme', ne: 'Düşünce kendiliğinden gelir; döndükçe kuruntuya dönüşür.', donus: 'Aklına geleni büyütmeyen, nefsinin dizginini elinde tutar.', kaynak: { ad: 'İbn Kayyim, ed-Dâ’, s. 154', url: adres('ibn-kayyim-hatira') } },
        { ad: 'Kurma', ne: 'Düşünce üzerinde durulan bir hayale dönüşür.', donus: 'İçinden geçen, söze ve işe dökülmedikçe bağışlanmıştır. Burada bırakabilirsin.', kaynak: { ad: 'Buhârî 5269', url: adres('icinden-gecen-buhari-5269') } },
        { ad: 'İstek', ne: 'Hayal arzuyu uyandırır.', donus: 'Hadisin gösterdiği yol: gücü yeten için evlilik, yetmeyen için oruç.', kaynak: { ad: 'Buhârî 5066', url: adres('gencler-evlilik-buhari-5066') } },
        { ad: 'Yönelme', ne: 'Arzu iradeye dönüşür; fırsat aranır.', donus: 'Fırsatı baştan kapat: baş başa kalma.', kaynak: { ad: 'Buhârî 5233', url: adres('bas-basa-buhari-5233') } },
        { ad: 'Kesin karar', ne: 'Bir engel çıkmazsa ardından fiil gelir.', donus: 'Hâlâ geç değil: hadise göre son adım bütün öncekileri “yalanlayabilir”.', kaynak: { ad: 'Müslim 2657', url: adres('zinanin-payi-muslim-2657') } },
        { ad: 'Zina', ne: 'Sınır aşılmıştır; bu, büyük günahtır.', donus: 'Kapı yine kapanmaz: pişmanlık ve tövbe çağrısı burada da geçerlidir.', kaynak: { ad: 'Müslim 1695 · Furkān 68-70', url: adres('maiz-don-tevbe-et-muslim-1695') }, sinirOtesi: true },
      ],
      karsilastirma: {
        yapma: { etiket: '“Yapmayın” deseydi', aciklama: 'Uyarı yalnız son adımı kapsardı; önceki altı adım için bir şey söylemezdi.' },
        yaklasma: { etiket: '“Yaklaşmayın” deyince', aciklama: 'Uyarı yolun tamamına yayılır: İbn Kesîr\'e göre zinanın sebeplerinden ve ona götüren şeylerden de uzak durmak istenir.' },
      },
      not: 'Halkaların sırası İbn Kayyim\'in anlatımındandır. Dönüş yollarını adımlarla biz eşleştirdik. Adımların günah derecesi aynı değildir.',
      kaynaklar: [
        { ad: 'İbn Kayyim, ed-Dâ’ ve’d-devâ’, s. 153', url: adres('ibn-kayyim-zincir') },
        { ad: 'İbn Kesîr, Tefsîr, c. 5, s. 72', url: adres('ibn-kesir-17-32') },
      ],
    },
  },
  dayanaklar: ['ayet', 'hadis', 'icma'],
  etiketler: ['zina', 'iffet', 'aile', 'haram', 'tövbe'],
  terimler: ['zina', 'hatra', 'mahrem', 'nesep', 'had'],
  ilgili: ['cok-eslilik', 'icki-yasagi', 'oruc'],
  ayetler: [
    {
      ref: '17:32',
      asama: 'Temel ayet',
      ozet: 'Zinaya yaklaşmayı yasaklar; onu çirkin bir iş ve kötü bir yol olarak niteler.',
      aciklama:
        'Yasağın en bilinen ayeti budur. Kurtubî, âlimlerin “yaklaşmayın” sözünü “zina etmeyin” demekten daha güçlü bulduğunu aktarır; Râzî de aynı tespiti Kaffâl\'den nakleder. İbn Kesîr yaklaşmayı, zinanın sebeplerine ve ona götüren şeylere bulaşmak diye açıklar. Ayet gerekçesini de söyler: zinanın çirkin bir iş ve kötü bir yol olması. Taberî “kötü yol” ifadesini, bunun Allah\'a isyan edenlerin yolu olmasıyla açıklar.',
      aciklamaAtiflari: [atif('kurtubi-17-32'), atif('razi-kaffal-17-32'), atif('ibn-kesir-17-32'), atif('taberi-17-32')],
    },
    {
      ref: '24:30-31',
      asama: 'İlk adım: bakış',
      ozet: 'Erkeklere ve kadınlara ayrı ayrı, gözlerini sakınmalarını ve iffetlerini korumalarını emreder.',
      aciklama:
        'Sorumluluk tek tarafa yüklenmez: aynı emir önce erkeklere, sonra kadınlara verilir. İbn Kesîr bunu haram olana bakmamak diye açıklar ve ekler: göz istemeden takılırsa hemen çevrilmelidir. Yani mesele, gözün bir an takılması değil, bakışı sürdürmektir.',
      aciklamaAtiflari: [atif('ibn-kesir-24-30')],
    },
    {
      ref: '25:68-70',
      asama: 'Ağırlığı ve dönüş kapısı',
      ozet: 'Zinayı şirk ve cinayetle birlikte anar; ardından tövbe edeni istisna eder.',
      aciklama:
        'Zina burada en ağır günahların yanında sayılır. Söz orada bitmez: tövbe eden, inanan ve iyi işler yapan bu tehdidin dışında tutulur. “Benden geçti” diyen birine de kapı açıktır.',
      aciklamaAtiflari: [atif('ibn-kayyim-25-68')],
      inisOlayi: {
        metin:
          'İki ayrı rivayet vardır. Vâhidî\'nin İbn Abbas\'tan naklettiğine göre, geçmişte çok cana kıymış ve çok zina etmiş bazı müşrikler Hz. Peygamber\'e gelip yaptıklarının bir telafisi olup olmadığını sormuş, ayetler bunun üzerine inmiştir. İbn Mes‘ûd ise 68. ayetin, Hz. Peygamber\'in en büyük günahlar hakkındaki sözünü doğrulamak üzere indiğini söyler.',
        not: 'İsrâ 32 için ise Vâhidî\'nin Esbâbü\'n-nüzûl\'ünde bir iniş olayı kaydı bulamadık.',
        hadisler: ['en-buyuk-gunah-buhari-4761'],
        atiflar: [atif('vahidi-25-68')],
      },
    },
  ],
  hukumAdimlari: [
    { dayanak: 'ayet', metin: 'Kur\'an yasağı doğrudan koyar: İsrâ 32\'de zinaya yaklaşmak yasaklanır, Furkān 68\'de zina en ağır günahlarla birlikte anılır. İbn Kudâme haramlığa ve bunun büyük günahlardan oluşuna bu iki ayeti delil getirir.', atiflar: [atif('mugni-haram')] },
    { dayanak: 'hadis', metin: 'Hz. Peygamber en büyük günahları sayarken komşunun eşiyle zinayı da anar (bu hadis yukarıda, Furkān ayetlerinin altındadır). Bir başka hadiste zina sözü bakışa, dinlemeye, konuşmaya, dokunmaya ve yürümeye kadar genişletilir; Nevevî bunların “mecazî” zina olduğunu, gerçek zinanın yalnız son fiil olduğunu açıklar.', hadisler: ['zinanin-payi-muslim-2657'], atiflar: [atif('nevevi-mecazi-zina')] },
    { dayanak: 'icma', metin: 'Hüküm tartışmalı değildir. Kurtubî, zinanın büyük günahlardan olduğunda ve çirkinliğinde görüş ayrılığı bulunmadığını yazar.', atiflar: [atif('kurtubi-17-32')] },
    { dayanak: 'hadis', metin: '“Yaklaşmama” ilkesinin somut bir örneği: aralarında mahremlik bulunmayan bir erkekle bir kadının baş başa kalması ayrıca yasaklanır.', hadisler: ['bas-basa-buhari-5233'], atiflar: [] },
  ],
  bolumler: [
    {
      baslik: 'Zina etmek isteyen gence verilen cevap',
      metin:
        'Bir genç Hz. Peygamber\'e gelip açıkça izin ister. Çevredekiler kızar; o ise genci yanına çağırır, oturtur ve bir soru sorar: “Bunu annen için ister misin?”\n\nHz. Peygamber\'in sözlerinde ne bağırma var ne utandırma. Genç, karşısındaki kişinin de birinin kızı, kardeşi, annesi olduğunu düşünmeye davet edilir. Sonra Hz. Peygamber elini onun üzerine koyup dua eder. Bu konuyu konuşurken örnek alınacak dil budur.',
      hadisler: ['genc-izin-ahmed-22211'],
    },
    {
      katman: 'derin', baslik: 'İçinden geçen de günah mı?',
      metin:
        'Hayır, akla gelen her düşünce günah sayılmaz. Bir hadiste, yapılmadıkça veya söylenmedikçe insanın içinden geçirdiklerinin bağışlandığı bildirilir. Nevevî kalbin düşünmesini mecazî zina arasında sayar; ama bunu gerçek zinadan açıkça ayırır. Görseldeki adımları da herkes aynı sırayla yaşamaz.\n\nİbn Kayyim\'in tavsiyesi de pratik bir tavsiyedir: insan dört kapıda kendi kapıcısı olsun; bakışlar, akla gelenler, sözler ve adımlar. Ona göre gözü sakınmaya sabretmek, sonrasının acısına sabretmekten kolaydır.',
      hadisler: ['icinden-gecen-buhari-5269'], atiflar: [atif('ibn-kayyim-dort-kapi'), atif('ibn-kayyim-zincir'), atif('ibn-kayyim-hatira')],
    },
    {
      katman: 'derin', baslik: 'Zorlanan kişi suçlu değildir',
      metin: 'Tecavüze uğrayan kişi zina etmiş olmaz. İbn Kudâme, zorlanan kadına ceza verilmeyeceğini söyler, bunda bir muhalif bilmediğini ekler ve zorlandığı şeyden kişinin sorumlu tutulmadığını bildiren hadisi delil getirir. Başına böyle bir şey gelen hiç kimse bu sayfadaki uyarıların muhatabı değildir.',
      atiflar: [atif('mugni-mukrehe')],
    },
    {
      katman: 'derin', baslik: 'Araştırmalar ve hikmetler ne kadarını gösterir?',
      metin:
        'Yukarıdaki iki ABD araştırması iki şeyin birlikte görüldüğünü gösterir; tek başına sebep-sonuç ispatlamaz. Evlilik öncesi ilişki ile boşanma arasındaki bağı bulan yazarlar, nedenini bilmediklerini açıkça söyler. Dünya Sağlık Örgütü\'nün günlük enfeksiyon sayısı da yalnız zinayı değil, bütün cinsel ilişkileri kapsar.\n\nHikmet olarak saydığımız zararlar her olayda ortaya çıkmaz. Kur\'an\'ı bağlayıcı görmeyen biri için bu gerekçeler ihtiyatlı olmayı destekler, ama evli olmayan iki kişinin her ilişkisinin yanlış olduğunu tek başına ispatlamaz. Râzî de bu ayeti açıklarken bir şeyin kötülüğünün akılla bilinip bilinemeyeceğinin âlimler arasında tartışıldığını hatırlatır.',
      atiflar: [veriAtif('whisman'), veriAtif('smith'), veriAtif('who-gunluk'), atif('razi-17-32-husn-kubuh')],
    },
    {
      katman: 'derin', baslik: 'Klasik fıkıhta ceza: ispat şartı ve tartışma',
      metin:
        'İbn Rüşd\'ün aktardığına göre bekârın cezasının Nûr 2\'deki yüz değnek olduğunda icmâ vardır. Evlenmiş kişinin cezasını âlimler recm (taşlanarak ölüm) olarak belirlemiştir; dayanakları Kur\'an metni değil hadislerdir. İbn Rüşd bir grubun buna karşı çıkıp herkes için değnek cezasını savunduğunu da kaydeder; İbn Kudâme bu grubun Hâricîler olduğunu söyler.\n\nİspat için, fiili açıkça görmüş dört âdil şahit istenir. İbn Rüşd, dinin bu cezanın ispatını diğer had cezalarından daha sıkı tutmak istediğinin görüldüğünü belirtir. Cezayı uygulama yetkisi de kural olarak kişilere değil, devlet yönetimine aittir. Dolayısıyla “namus” adına kişilerin işlediği şiddetin bu hükümde yeri yoktur.',
      atiflar: [atif('ibn-rusd-bekar'), atif('ibn-rusd-recm'), atif('mugni-recm-harici'), atif('ibn-rusd-dort-sahit'), atif('mugni-imam')],
    },
  ],
  hikmetler: [
    { baslik: 'Çocuğu ve nesebi korur', metin: 'Râzî\'nin saydığı zararların ilki budur: nesep karışır, baba çocuğun kendisinden olduğunu bilemez, onu büyütme sorumluluğunu üstlenmez ve çocuk sahipsiz kalır. Kurtubî de neseplerin ve mirasın karışmasını anar.', atiflar: [atif('razi-17-32-mefsedetler'), atif('kurtubi-17-32-nesep')] },
    { baslik: 'Birlikteliği sorumluluğa bağlar', metin: 'Râzî\'ye göre eşlik yalnız arzunun giderilmesi değildir; bir evi birlikte kurmaktır. Meşru bir bağ olmayınca kimin kime karşı hakkı olduğu belirsizleşir, bu da kavgaya kapı açar.', atiflar: [atif('razi-17-32-mefsedetler')] },
    { baslik: 'Güveni ve gönlü korur', metin: 'Evlilikte aldatmanın yarası araştırmalarda da görülür. ABD\'de evlilik doyumu düşük 227 kişiyle yapılan bir çalışmada, eşinin ilişkisini öğrenenlerde son bir yılda majör depresyon dönemi daha sıktı. Bir başka ABD araştırması, evlilik öncesi cinsel ilişki ile boşanma arasında güçlü bir bağ buldu.', atiflar: [veriAtif('whisman'), veriAtif('smith')] },
    { baslik: 'Bedeni korur', metin: 'Dünya Sağlık Örgütü\'ne göre dünyada her gün 15-49 yaş arasında, bütün cinsel ilişkiler hesaba katıldığında, bir milyondan fazla tedavi edilebilir cinsel yolla bulaşan enfeksiyon kapılıyor ve çoğu belirti vermiyor. Enfeksiyonsuz iki kişinin yalnız birbirine bağlı kalmasının bu yolu büyük ölçüde kapatacağını anlamak zor değil.', atiflar: [veriAtif('who-gunluk')] },
    { baslik: 'Kararı kolay yerde verdirir', metin: '“Yaklaşmayın” sözü, iradeyi en zor anda sınamak yerine yolu baştan değiştirmeyi öğretir. İbn Kayyim\'in anlatımında her halka bir sonrakini güçlendirir; ilk halkada durmak son halkada durmaktan kolaydır. Hz. Peygamber de gençlere yalnız yasak değil, yol gösterir: evlilik veya oruç.', hadisler: ['gencler-evlilik-buhari-5066'], atiflar: [atif('ibn-kayyim-zincir')] },
  ],
  itirazlar: [
    {
      itiraz: 'İki yetişkin bunu isteyerek yapıyor. Korunma yöntemleri var, babalık testi var. Kimseye zarar vermiyorlarsa bu neden yasak olsun?',
      cevap:
        'İki kişinin rızası, etkilenen herkesin rızası değildir. Aldatılan eş ve doğabilecek çocuk o karara katılmamıştır. Râzî\'nin ilk sıraya koyduğu zarar da tam budur: babası belirsiz kalan ve sahipsiz büyüyen çocuk.\n\nKorunma da tam değildir. Dünya Sağlık Örgütü prezervatifin çok etkili olduğunu, fakat frengi ve genital uçuk gibi enfeksiyonlara karşı tam koruma sağlamadığını belirtir.\n\nİtirazın haklı bir yanı var: rıza, korunma ve babalık testi bazı zararları gerçekten azaltır. Ama hüküm bu zararların listesine değil, ayete ve hadise dayanır; bir zarar önlendi diye hüküm düşmez. Kur\'an\'ı bağlayıcı görmeyen biri için ise bu gerekçeler ispat değil, ihtiyatlı olmak için ciddi sebeplerdir.',
      atiflar: [atif('razi-17-32-mefsedetler'), veriAtif('who-korunma')],
    },
    {
      itiraz: 'Bu günah için değnek ve taşlama cezasından söz ediliyor. Bu, merhametli bir dinle nasıl bağdaşır?',
      cevap:
        'Hz. Peygamber\'in ilk tavrı cezalandırmak değil, tövbeye yönlendirmektir. “Beni temizle” diyerek gelen Mâiz\'e, ne yaptığını sormadan “Dön, bağışlanma dile ve tövbe et” der ve bunu tekrarlar.\n\nBu cezalar klasik fıkıhta vardır; aynı fıkıh ispat için fiili gözüyle görmüş dört âdil şahit ister. Mahremde kalan bir ilişki için bu şartın gerçekleşmesi çok zordur. İbn Rüşd de dinin bu cezanın ispatını diğer had cezalarından daha sıkı tutmak istediğinin görüldüğünü söyler. Uygulama yetkisi de kural olarak kişilere değil, devlet yönetimine aittir.\n\nMâiz hadisinin devamında, ısrarlı itiraf üzerine ceza uygulanır; bu yüzden açıklamamız itirazı bütünüyle kaldırmaz, cezanın dayanağı ve tartışması Derin bölümündedir.',
      hadisler: ['maiz-don-tevbe-et-muslim-1695'], atiflar: [atif('ibn-rusd-dort-sahit'), atif('mugni-imam')],
    },
  ],
  tefsirler: [
    { mufessir: 'Taberî (ö. h. 310) · Câmiu\'l-beyân', ozet: 'Ayeti Allah\'ın kesin hükmü olarak okur: insanlara zinaya yaklaşmamaları emredilmiştir. “Kötü yol” ifadesini, bunun Allah\'a isyan edenlerin yolu olması ve sahibini ateşe götürmesiyle açıklar.', atiflar: [atif('taberi-17-32')] },
    { mufessir: 'Kurtubî (ö. h. 671) · el-Câmi\' li-ahkâmi\'l-Kur\'ân', ozet: '“Yaklaşmayın” ifadesinin daha güçlü bir yasak olduğunu âlimlerden nakleder. Zinayı büyük günahlardan sayar; komşunun eşiyle olanının daha da ağır olduğunu vurgular ve nesep ile mirasın karışmasına dikkat çeker.', atiflar: [atif('kurtubi-17-32'), atif('kurtubi-17-32-nesep')] },
    { mufessir: 'Fahreddin er-Râzî (ö. h. 606) · Mefâtîhu\'l-gayb', ozet: 'Zinanın zararlarını altı maddede sayar; nesebin karışması, çatışma ve aile düzeninin kurulamaması bunlardandır. Bazı maddeleri kendi çağının kadın anlayışını yansıtır; biz burada kadın-erkek herkes için anlamlı olanları özetledik. Râzî ayrıca bu ayetin, iyi ve kötünün akılla bilinip bilinemeyeceği tartışmasında delil olarak kullanıldığını anlatır.', atiflar: [atif('razi-17-32-mefsedetler'), atif('razi-17-32-husn-kubuh')] },
    { mufessir: 'İbn Kesîr (ö. h. 774) · Tefsîru\'l-Kur\'âni\'l-azîm', ozet: 'Yasağın hem zinayı hem ona yaklaşmayı, yani sebeplerini ve ona çağıran şeyleri kapsadığını söyler. Ayetin altında, zina için izin isteyen gencin hadisini de nakleder.', atiflar: [atif('ibn-kesir-17-32')] },
  ],
  gorusAyriligi: {
    metin: 'Zinanın haramlığında ayrılık yoktur. İbn Rüşd zinayı; nikâh, nikâh şüphesi ve mülk-i yemin (klasik hukuktaki cariyelik) dışında gerçekleşen her cinsel ilişki diye tanımlar ve bunda genel olarak ittifak bulunduğunu söyler. Ayrılık ayrıntılardadır. Örneğin bekâr için değnek cezasına bir yıl sürgün eklenip eklenmeyeceği tartışılmıştır.',
    atiflar: [atif('ibn-rusd-tanim')],
  },
  mezhepler: [
    { mezhep: 'hanefi', gorus: 'İbn Rüşd\'ün aktardığına göre Ebû Hanîfe ve arkadaşları, değnek cezasına ek olarak sürgünü kabul etmez.', atiflar: [atif('ibn-rusd-bekar')] },
    { mezhep: 'maliki', gorus: 'Erkek sürgün edilir, kadın edilmez.', atiflar: [atif('ibn-rusd-bekar')] },
    { mezhep: 'safii', gorus: 'Kadın olsun erkek olsun, değnekle birlikte sürgün de gerekir.', atiflar: [atif('ibn-rusd-bekar')] },
    { mezhep: 'hanbeli', gorus: 'İbn Kudâme\'nin şerh ettiği metne göre bekâra yüz değnek vurulur ve bir yıl sürgün edilir.', atiflar: [atif('mugni-surgun')] },
  ],
};

// ---------------------------------------------------------------- ÇIKTI
const NOT = '# Bu içerik İNCELEMEDEDİR. Kaynaklarıyla karşılaştırılıp onaylanmadan "durum: onayli" yapılmamalıdır.\n';
const kelime = konu.kisaCevap.split(/\s+/).length;
if (kelime > 80) throw new Error(`Özet ${kelime} kelime`);
const yeni = (yol) => !existsSync(join(KOK, yol));
dosyalariYaz(KOK, {
  ...Object.fromEntries(Object.entries(kaynaklar).map(([id, k]) => [`src/content/kaynaklar/${id}.yaml`, yaz(k, 0) + '\n']).filter(([yol]) => yeni(yol))),
  ...Object.fromEntries(Object.entries(hadisler).map(([id, h]) => [`src/content/hadisler/${id}.yaml`, NOT + yaz(h, 0) + '\n'])),
  'src/content/konular/zina.md': `---\n${NOT}${yaz(konu, 0)}\n---\n`,
});
