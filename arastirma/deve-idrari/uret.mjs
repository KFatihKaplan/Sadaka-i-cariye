// DEVE İDRARI KONUSUNU ÜRETEN BETİK
// Türkçe metin buradadır; Arapça/İngilizce alıntı, yer ve adres hadisler.json, fikih.json ve saglik.json'dan gelir
// (onları ayikla.mjs, indirilen sayfalardan üretir). Var olan kaynak ve hadis dosyalarının üzerine yazmaz.
// Çalıştırmak için: node arastirma/deve-idrari/uret.mjs --yaz

import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { dosyalariYaz, temizle, yamlYaz as yaz } from '../../scripts/lib/icerik-yaz.mjs';

const BURASI = dirname(fileURLToPath(import.meta.url));
const KOK = join(BURASI, '..', '..');
const oku = (ad) => JSON.parse(readFileSync(join(BURASI, ad), 'utf8')).kayitlar;
const kayitlar = { hadis: oku('hadisler.json'), fikih: oku('fikih.json'), saglik: oku('saglik.json') };
const bul = (tur, id) => {
  const k = kayitlar[tur].find((x) => x.id === id);
  if (!k) throw new Error(`Araştırma kaydı yok: ${tur}/${id}`);
  return k;
};
const f = (id) => { const k = bul('fikih', id); return { kaynak: k.eser, yer: k.cilt_sayfa, url: k.url, alinti: temizle(k.ozgun_metin) }; };
const s = (id) => { const k = bul('saglik', id); return { kaynak: k.eser, yer: k.cilt_sayfa, url: k.url, alinti: k.ozgun_metin, alintiDili: 'en' }; };
const r = (id) => { const k = bul('hadis', id); return { kaynak: k.eser, yer: `no: ${k.numara} (${k.cilt_sayfa})`, url: k.url, alinti: temizle(k.ozgun_metin) }; };

// ---------------------------------------------------------------- KAYNAKLAR (yalnız yeni olanlar yazılır)
const kaynaklar = {
  'el-mecmu': { yazar: 'en-Nevevî', vefat: 'h. 676', eser: "el-Mecmû' şerhu'l-Mühezzeb", baski: "İdâretü't-Tıbâati'l-Münîriyye, Kahire, 1344-1347, 9 cilt (Nevevî'nin yazdığı bölüm)", url: 'https://shamela.ws/book/2186', tur: 'fikih' },
  'zadul-mead': { yazar: 'İbn Kayyim el-Cevziyye', vefat: 'h. 751', eser: "Zâdü'l-meâd fî hedyi hayri'l-ibâd", baski: "thk. Şuayb el-Arnaût – Abdülkâdir el-Arnaût, Müessesetü'r-Risâle, Beyrut, 1417/1996", url: 'https://shamela.ws/book/21713', tur: 'siyer' },
  'mukaddime-ibn-haldun': { yazar: 'İbn Haldûn', vefat: 'h. 808', eser: "Mukaddime (Târîhu İbn Haldûn'un 1. cildi)", baski: "haz. Halîl Şehâde – Süheyl Zekkâr, Dârü'l-Fikr, Beyrut, 1. baskı, 1401/1981", url: 'https://shamela.ws/book/12320', tur: 'tarih' },
  'dso-mers-bilgi-notu': { yazar: 'Dünya Sağlık Örgütü (WHO)', eser: 'Middle East respiratory syndrome (MERS) – bilgi notu', baski: '24 Aralık 2026 sürümü', url: bul('saglik', 'dso-risk-grubu').url, tur: 'rapor', dil: 'en' },
  'dso-mers-salgin-haberi-2025': { yazar: 'Dünya Sağlık Örgütü (WHO)', eser: 'Disease Outbreak News: Middle East respiratory syndrome coronavirus – Global update', baski: '24 Aralık 2025', url: bul('saglik', 'dso-herkes-aralik-2025').url, tur: 'rapor', dil: 'en' },
  'emhj-deve-idrari-2023': { yazar: 'Al Zahrani A. ve diğerleri', eser: 'Use of camel urine is of no benefit to cancer patients: observational study and literature review', baski: 'Eastern Mediterranean Health Journal, 2023, 29(8), 657-663', url: bul('saglik', 'emhj-sonuc').url, tur: 'bilim', dil: 'en' },
  'farag-mers-idrar-2019': { yazar: 'Farag E. ve diğerleri', eser: 'Failure to detect MERS-CoV RNA in urine of naturally infected dromedary camels', baski: 'Zoonoses and Public Health, 2019, 66(5), 437-438', url: 'https://doi.org/10.1111/zph.12583', tur: 'bilim', dil: 'en' },
};

// ---------------------------------------------------------------- HADİSLER
const BUHARI = 'Yaygın Buhârî numarası (shamela.ws, Sultâniyye baskısı)';
const hadisTanimi = {
  'ureyneliler-buhari-233': {
    numaralandirma: BUHARI, sihhat: 'sahih', hukmuVeren: "Buhârî'nin Sahîh'inde yer alır",
    not: 'Olayı Enes b. Mâlik anlatır; son cümle râvi Ebû Kılâbe\'nin kendi değerlendirmesidir. “Ukl veya Ureyne” tereddüdü râviden gelir.',
    digerKaynaklar: ['Buhârî 1501, 3018, 5685, 5686, 5727', 'Müslim 1671'],
  },
  'ureyneliler-sut-istedi-buhari-3018': { numaralandirma: BUHARI, sihhat: 'sahih', hukmuVeren: "Buhârî'nin Sahîh'inde yer alır", not: 'Hadis uzundur; burada yalnız tedaviyle ilgili bölümü verilmiştir.' },
  'ureyneliler-yalniz-sut-buhari-5685': { numaralandirma: BUHARI, sihhat: 'sahih', hukmuVeren: "Buhârî'nin Sahîh'inde yer alır", not: 'Bu tarikte idrar geçmez. Hadis uzundur; burada yalnız tedaviyle ilgili bölümü verilmiştir.' },
  'ureyneliler-goz-kisas-muslim-1671': { numaralandirma: 'Fuâd Abdülbâkī numarası (1671); bu babın 14. rivayeti', sihhat: 'sahih', hukmuVeren: "Müslim'in Sahîh'inde yer alır", not: "Enes b. Mâlik'in açıklamasıdır." },
  'zerebe-ahmed-2677': {
    numaralandirma: 'Müessesetü’r-Risâle baskısı (Arnaût tahkiki)', sihhat: 'hasen',
    hukmuVeren: 'Şuayb el-Arnaût (Müsned tahkiki): hasen li-gayrihî, bu isnad zayıf; el-Elbânî ise zayıf saymıştır (ed-Daîfe 1406, Arnaût\'un naklinden)',
    not: 'Tartışmalı rivayettir. Senedinde zayıf sayılan İbn Lehîa vardır; Arnaût rivayeti Ureyneliler hadisinin desteklediğini söyler ve Elbânî\'nin bir râviyi başkasıyla karıştırdığını savunur.',
  },
};
const hadisler = Object.fromEntries(Object.entries(hadisTanimi).map(([id, t]) => {
  const k = bul('hadis', id);
  return [id, {
    durum: 'incelemede', kaynak: k.eser, numara: k.numara, numaralandirma: t.numaralandirma,
    ...(k.bolum && { bolum: k.bolum }), ravi: k.ravi, sihhat: t.sihhat, hukmuVeren: t.hukmuVeren,
    ...(t.not && { not: t.not }), ...(t.digerKaynaklar && { digerKaynaklar: t.digerKaynaklar }),
    url: k.url, ceviriTuru: 'editor-meali', ceviri: k.turkce_aktarim, arapca: temizle(k.ozgun_metin),
  }];
}));

// ---------------------------------------------------------------- GÖRSEL
const kay = (ad, a) => ({ ad, url: a.url });
const B233 = kay('Buhârî 233', r('ureyneliler-buhari-233'));
const DSO_HABER = kay('Dünya Sağlık Örgütü, 24 Aralık 2025', s('dso-herkes-aralik-2025'));
const DSO_NOT = kay('Dünya Sağlık Örgütü, MERS bilgi notu', s('dso-risk-grubu'));
const EMHJ = kay('Al Zahrani ve diğerleri, 2023', s('emhj-sonuc'));
const gorselVeri = {
  baslik: 'O gün ve bugün',
  aciklama: 'Medine\'deki olay kendi çağının tıbbıyla anlaşılır; bugünün hastası bugünün tıbbına gider.',
  uyari: {
    baslik: 'Bugün içilmemeli',
    metin: 'Dünya Sağlık Örgütü, MERS virüsü nedeniyle çiğ deve sütü ve deve idrarı içmekten kaçınılmasını istiyor.',
    kaynak: DSO_HABER,
  },
  kartlar: [
    {
      konu: 'Kim içti?',
      oGun: { metin: 'Medine\'nin havasına alışamayıp hastalanan küçük bir göçebe grup.', kaynaklar: [B233] },
      bugun: { metin: 'Bazı hastalar kanser gibi hastalıklar için deniyor; kimi asıl tedavisini erteliyor.', kaynaklar: [EMHJ] },
    },
    {
      konu: 'Neden akla geldi?',
      oGun: { metin: 'Çölde bilinen bir ilaçtı. İbn Haldûn bunu Arapların âdeti sayar.', kaynaklar: [kay("İbn Haldûn, Mukaddime", f('ibn-haldun-adet'))] },
      bugun: { metin: 'Bir çalışmada izlenen 20 hastanın hepsi bunun dinî bir tedavi olduğuna inanıyordu; öneri çoğunlukla çevreden gelmişti.', kaynaklar: [EMHJ] },
    },
    {
      konu: 'İşe yarıyor mu?',
      oGun: { metin: 'Hadise göre süt ve idrar içtiler, sağlıklarına kavuştular.', kaynaklar: [B233] },
      bugun: { metin: 'İzlenen 20 kanser hastasının hiçbirinde klinik yarar görülmedi.', kaynaklar: [EMHJ] },
    },
    {
      konu: 'Risk ne?',
      oGun: { metin: 'Fakihler temiz mi, necis mi diye tartıştı; virüs ve bakteri bilinmiyordu.', kaynaklar: [kay('İbn Rüşd, Bidâye (tartışma)', f('ibn-rusd-ihtilaf'))] },
      bugun: { metin: 'MERS\'in çiğ deve ürünleriyle bulaşması olası sayılıyor. 20 hastanın 2\'sinde bruselloz gelişti.', kaynaklar: [DSO_NOT, EMHJ] },
    },
    {
      konu: 'Başka çare var mı?',
      oGun: { metin: 'Nevevî\'nin koşulu: yerini tutacak temiz bir ilaç varsa caiz değildir.', kaynaklar: [kay("Nevevî, el-Mecmû'", f('nevevi-temizi-yoksa'))] },
      bugun: { metin: 'Hekime gidilebilir. MERS\'in ise ruhsatlı özel ilacı ve aşısı yok; korunmak bu yüzden önemli.', kaynaklar: [DSO_NOT] },
    },
  ],
};

// ---------------------------------------------------------------- KONU
const konu = {
  baslik: 'Deve idrarı meselesi nedir?',
  soru: 'Peygamberimiz deve idrarı içmeyi neden önerdi, bugün içilir mi?',
  bolum: 'sorular',
  durum: 'incelemede',
  sira: 9,
  kisaCevap:
    'Medine\'de hastalanan küçük bir göçebe grup Hz. Peygamber\'den süt istedi. O da onları develerin yanına gönderdi; süt ve idrar içmelerini söyledi. Sahih hadise göre iyileştiler. Deve idrarı o çağda bilinen bir ilaçtı. Hadis bir hasta grubunun tedavisini anlatır; herkese içme emri vermez. Bugün ise içilmemeli: Dünya Sağlık Örgütü, MERS virüsü nedeniyle deve idrarından kaçınılmasını istiyor; izlenen kanser hastalarında da yarar görülmedi.',
  gorsel: { tur: 'ozel', bilesen: 'OGunBugun', ad: '“O gün / bugün” kartları', veri: gorselVeri },
  dayanaklar: ['hadis', 'ayet', 'kiyas', 'veri'],
  etiketler: ['deve idrarı', 'tıbb-ı nebevî', 'tedavi', 'necis', 'mers'],
  ilgili: ['mezhepler', 'hadis-cesitleri', 'murted'],
  terimler: ['necis', 'tibb-i-nebevi', 'musle', 'kisas'],
  adimlarBasligi: 'Delil: kaynaklar ne söylüyor?',
  hukumAdimlari: [
    {
      dayanak: 'hadis',
      metin: 'Olay sahih hadiste anlatılır. Ukl ve Ureyne kabilelerinden bir grup Medine\'ye gelip Müslüman olduklarını söyler, sonra hastalanır. Hz. Peygamber onları develerin yanına gönderir; süt ve idrar içmelerini söyler. İyileşirler. Ardından çobanı öldürüp develeri kaçırırlar ve ağır biçimde cezalandırılırlar.',
      hadisler: ['ureyneliler-buhari-233'],
      atiflar: [f('ibn-hacer-hicri-alti')],
    },
    {
      dayanak: 'hadis',
      metin: 'Süt isteyen, hastaların kendisiydi. “Biz sütle geçinen insanlardık, ekin insanı değildik” dediler. Hz. Peygamber de onları develerin yanına gönderdi. Rivayetlerin birinde yalnız süt geçer, diğerlerinde süt ve idrar birlikte anılır.',
      hadisler: ['ureyneliler-sut-istedi-buhari-3018', 'ureyneliler-yalniz-sut-buhari-5685'],
      atiflar: [r('col-insani-buhari-5727')],
    },
    {
      dayanak: 'kiyas',
      metin: 'Mâlikî ve Hanbelîler bu hadisten deve idrarının temiz olduğu sonucunu çıkarır, eti yenen diğer hayvanları da ona kıyas eder. İbn Kudâme şöyle düşünür: necis (dinen kirli) olsaydı içilmesine izin verilmezdi; zorunluluktan izin verilseydi bile namazdan önce yıkamaları söylenirdi.',
      atiflar: [f('ibn-hacer-taharet-gorusleri'), f('ibn-kudame-delil')],
    },
    {
      dayanak: 'ayet',
      metin: 'Ebû Hanîfe, Ebû Yûsuf ve Şâfiîler ise idrarın necis olduğunu söyler. Dayandıkları delillerden biri, pis şeylerin haram kılındığını bildiren A\'râf 157\'dir. Onlara göre hadisteki izin, temizlik hükmü değil, tedavi iznidir.',
      atiflar: [f('kasani-ihtilaf'), f('nevevi-necis')],
    },
    {
      dayanak: 'kiyas',
      metin: 'Tedavide kullanmaya koşul koyan fakihler vardır. Ebû Hanîfe\'ye göre bu olay o kişilere özgüdür; şifası kesin olmayan bir haramla tedavi olunmaz. Nevevî\'nin aktardığı Şâfiî görüşünde ise iki koşul vardır: yerini tutacak temiz bir ilaç bulunmayacak ve bunu tıbbı bilen biri söyleyecek.',
      atiflar: [f('kasani-ebu-hanife-tedavi'), f('nevevi-temizi-yoksa'), f('nevevi-hekim-sarti')],
    },
    {
      dayanak: 'veri',
      metin: 'Bugünkü tıbbın sözü nettir. Dünya Sağlık Örgütü insanlardan deve idrarı içmekten kaçınmalarını ister. İzlenen 20 kanser hastasının hiçbirinde de klinik yarar görülmemiştir.',
      atiflar: [s('dso-herkes-aralik-2025'), s('emhj-sonuc')],
    },
  ],
  bolumler: [
    {
      baslik: 'O günün tıbbında deve idrarı',
      metin:
        'Deve idrarı o çağda bilinen bir ilaçtı. Tâbiîn âlimi Zührî, Müslümanların onunla tedavi olduğunu ve bunda sakınca görmediğini söyler. İbnü\'l-Münzir de deve idrarının öteden beri ilaçlarda kullanıldığını belirtir.\n\nHekimler de onu tanıyordu. İbn Kayyim\'in naklettiğine göre İbn Sînâ, deve sütünü karında sıvı toplanmasına (istiskā) karşı yararlı bulur; Arap diyarında zorunluluktan bu sütle yaşayan bir topluluğun iyileştiğini anlatır. İdrarların en yararlısının da çöl devesininki olduğunu söyler. Bunlar kendi çağının tıp bilgisidir; bugünkü anlamda denenmiş, güvenliği ölçülmüş ilaçlar değildir.',
      atiflar: [r('zuhri-buhari-5781'), f('ibnul-munzir-ilac-adeti'), f('ibn-sina-kanun')],
    },
    {
      baslik: 'Bugün: neden içilmemeli?',
      metin:
        'MERS, 2012\'de tanımlanan ve develerden insana geçebilen bir virüsün yol açtığı solunum hastalığıdır. Dünya Sağlık Örgütü\'ne bildirilen vakaların yaklaşık %37\'si ölmüştür. Ruhsatlı bir aşısı ya da özel ilacı henüz yoktur.\n\nÖrgütün Aralık 2025 duyurusu açıktır: insanlar çiğ deve sütü ve deve idrarı içmekten kaçınmalıdır. Aralık 2026 tarihli bilgi notu aynı uyarıyı özellikle ağır hastalık riski yüksek olanlar için yapar: yaşlılar, bağışıklığı zayıf olanlar ve kanser, şeker, böbrek ya da akciğer hastaları.\n\nHastaysan ya da bir yakının hastaysa, deve idrarı için tedaviyi erteleme; hekimine danış.',
      atiflar: [s('dso-tedavi-yok-olum'), s('dso-herkes-aralik-2025'), s('dso-risk-grubu')],
    },
    {
      baslik: 'Hastalıkları neydi?',
      katman: 'derin',
      metin:
        'Kesin bilinmiyor. İbn Hacer rivayetleri birleştirir: önce açlıktan bitkin ve çok zayıftılar; toparlandıktan sonra şikâyet ettikleri ise Medine hummasıydı. İbn Kayyim hastalığın istiskā olduğunu savunur. Bugünden geriye dönüp kesin teşhis koymak mümkün görünmüyor. İyileşmenin ne kadarının sütten ve beslenmeden, ne kadarının başka bir şeyden geldiği de bilinmiyor.',
      atiflar: [f('ibn-hacer-aclik-ve-humma'), f('ibn-kayyim-istiska')],
    },
    {
      baslik: '“Deve idrarında şifa vardır” rivayeti',
      katman: 'derin',
      metin:
        'İbn Abbas\'tan gelen ayrı bir rivayet, midesi bozulanlar için deve idrarı ve sütünde şifa bulunduğunu söyler. Bu rivayetin derecesi tartışmalıdır: Arnaût bu senedi zayıf bulur ama Ureyneliler hadisinin desteğiyle hasen li-gayrihî (başka rivayetle güçlenen) sayar; Elbânî ise zayıf kabul eder. Hasen sayılsa bile belirli bir mide rahatsızlığından söz eder, her derde deva olduğunu söylemez.',
      hadisler: ['zerebe-ahmed-2677'],
      atiflar: [],
    },
    {
      baslik: 'Peygamberimizin tıp tavsiyeleri vahiy midir?',
      katman: 'derin',
      metin:
        'Âlimler burada ayrılır. İbn Haldûn\'a göre rivayetlerdeki tıp vahiyden değildir; Arapların alışılmış uygulamasıdır. Hz. Peygamber tıp öğretmek için değil, dini öğretmek için gönderilmiştir. İbn Kayyim ise tam tersini söyler: Peygamber\'in tıbbı kesindir ve vahiyden kaynaklanır.\n\nİkinci görüş bile kendiliğinden “herkes içsin” sonucunu vermez. Nitekim Ebû Hanîfe, Hz. Peygamber\'in o kişilerin şifasını vahiyle bildiğini kabul eder ve tam da bu yüzden aynı şeyin başkaları için söylenemeyeceği sonucuna varır. Bu tavsiyeyi vahye dayandıranlar iyileşmeyi o kişilere ve o hastalığa özgü bir bilgiyle açıklayabilir; bunu bugün tarihî verilerle sınamak mümkün değildir.',
      atiflar: [f('ibn-haldun-adet'), f('ibn-kayyim-vahiy'), f('ibn-abidin-tedavi')],
    },
    {
      baslik: 'Araştırmalar ne gösteriyor, neyi göstermiyor?',
      katman: 'derin',
      metin:
        'Laboratuvarda hücreler ve hayvanlar üzerinde olumlu sonuç bildiren çalışmalar var. Ancak Riyad\'daki kanser hekimleri bunların tedavide kullanmak için yeterli kanıt olmadığını yazıyor. Kendi izledikleri 20 hastanın hiçbirinde klinik yarar görülmedi, ikisinde bruselloz (hayvandan bulaşan bir bakteri hastalığı) gelişti. Hastalar idrarı sütle karıştırarak içiyordu; bu yüzden enfeksiyonun hangisinden geldiği ayırt edilemez. Çalışma da küçüktür ve karşılaştırma grubu yoktur.\n\nMERS konusunda ayrıntı şudur: 2019\'da yayımlanan bir araştırma mektubu, doğal yolla enfekte develerin idrarında virüsün genetik izini bulamadığını bildirdi. Dünya Sağlık Örgütü de idrarla dolaylı bulaşmayı kesin değil, olası bir yol diye anlatır. Uyarı kanıtlanmış bir bulaşmaya değil, ağır bir hastalığa karşı ihtiyata dayanır. Örgüt, hafif vakalar gözden kaçabildiği için MERS\'te gerçek ölüm oranının bildirilen %37\'den düşük olabileceğini de belirtir.',
      atiflar: [s('emhj-laboratuvar'), s('emhj-sonuc'), s('farag-idrarda-bulunmadi'), s('dso-bulasma'), s('dso-tedavi-yok-olum')],
    },
    {
      baslik: 'Olayın sonundaki ağır ceza',
      katman: 'derin',
      metin:
        'Âlimlerin bir kısmı cezayı kısas (suçun dengiyle karşılık) sayar: Müslim\'in rivayetine göre onlar da çobanların gözlerine mil çekmişti. Bir kısmı ise olayın ceza ayetlerinden önce yaşandığını, müsle (bedene işkence edip organ kesme) yasağıyla bu uygulamanın kalktığını söyler. Kādî İyâz iki görüşü de aktarır. Yol kesip can alanların cezasını bildiren Mâide 33\'ün bu olay üzerine indiğini söyleyenler de vardır.',
      ayetler: ['5:33'],
      hadisler: ['ureyneliler-goz-kisas-muslim-1671'],
      atiflar: [f('nevevi-ceza-ihtilaf'), f('ibn-hacer-ceza-kisas'), f('ibn-hacer-ceza-nesih')],
    },
  ],
  hikmetler: [
    {
      baslik: 'Hastaya alıştığı şeyle yardım etmek',
      metin: 'İbn Hacer bu olaydan “her beden alışık olduğu şeyle tedavi edilir” dersini çıkarır. Gelenler çöl insanıydı; şehir havası onlara ağır gelmişti. Açık havaya, develerin yanına ve bildikleri gıdaya gönderildiler.',
      atiflar: [f('ibn-hacer-alisilan-tedavi')],
    },
    {
      baslik: 'Çare aramak ve bilene sormak',
      metin: 'Aynı olaydan tedavi olmanın meşru olduğu sonucu da çıkarılır. Nevevî\'nin aktardığı görüşte ise alışılmadık bir ilaca ancak bilgiyle başvurulur: ya kişi tıbbı bilmeli ya da güvenilir bir hekim söylemelidir. Bugün bu ölçü bizi hekime ve güncel tıp bilgisine götürür; bu son cümle sitenin yorumudur.',
      atiflar: [f('ibn-hacer-alisilan-tedavi'), f('nevevi-hekim-sarti')],
    },
  ],
  itirazlar: [
    {
      itiraz: 'Bir peygamber hastalara nasıl idrar içirir? Allah\'tan haber alan biri, bunun zararlı olabileceğini bilmez miydi?',
      cevap:
        'Hastalar süt istedi, develerin yanına gönderildi ve hadise göre iyileşti. Develer o insanların hayatıydı; deve idrarı da o çağın bilinen ilacıydı. İbn Kayyim\'in nakline göre hekim İbn Sînâ da ondan yararlı diye söz eder. Olay, o günün imkânıyla hastaya yardım etmektir.\n\nİbn Haldûn bunu şöyle açıklar: Hz. Peygamber tıp öğretmek için değil, dini öğretmek için gönderilmiştir; rivayetlerdeki tıp vahiy değil, Arapların alışılmış uygulamasıdır. İbn Kayyim ise bu tavsiyeleri vahye dayandırır. Ebû Hanîfe\'ye göre Hz. Peygamber o kişilerin şifasını vahiyle bilmişti; aynı şey başkaları için söylenemez.\n\nİdrarın anıldığı rivayetler sahihtir; olayı “yalnız süttü” diye geçiştirmeyiz.',
      hadisler: [],
      atiflar: [f('ibn-sina-kanun'), f('ibn-haldun-adet'), f('ibn-kayyim-vahiy'), f('ibn-abidin-tedavi')],
    },
    {
      itiraz: 'Hadis sahihse deve idrarı içmek sünnettir. Dünya Sağlık Örgütü\'nün sözü hadisin önüne geçirilemez.',
      cevap:
        'Hadis sahihtir; ama herkese “için” demez, bir hasta grubunun tedavisini anlatır. Ebû Hanîfe olayı o kişilere özgü sayar. Tedaviyi caiz görenlerden Nevevî iki koşul aktarır: temiz bir seçenek bulunmayacak ve tıbbı bilen biri gerekli görecek. Bugün Dünya Sağlık Örgütü kaçınmayı istiyor. Öyleyse içmemek hadisi reddetmek değil, fakihlerin andığı koşulları ciddiye almaktır.\n\nİbnü\'l-Münzir “o kişilere özeldi” görüşünü kabul etmez, idrarı temiz sayan mezhepler de vardır; fakat bir şeyin temiz sayılması, sağlığa yararlı ya da zararsız olduğunu göstermez.',
      atiflar: [f('kasani-ebu-hanife-tedavi'), f('nevevi-temizi-yoksa'), f('nevevi-hekim-sarti'), f('ibnul-munzir-ilac-adeti'), s('dso-herkes-aralik-2025')],
    },
  ],
  gorusAyriligi: {
    metin: 'İki ayrı soru vardır: deve idrarı temiz midir ve tedavi için içilebilir mi? İbn Rüşd ayrılığın iki kaynağını sayar: Ureyneliler hadisi gibi metinlerin nasıl anlaşıldığı ve hayvan idrarının insanınkine kıyas edilip edilmeyeceği. Aşağıdaki görüşler klasik kaynaklardandır; bugünkü sağlık risklerini bilerek verilmiş hükümler değildir. Sayfadaki sağlık uyarısı da fetva değil, sağlık bilgisidir.',
    atiflar: [f('ibn-rusd-ihtilaf')],
  },
  mezhepler: [
    {
      mezhep: 'hanefi',
      gorus: 'Ebû Hanîfe ve Ebû Yûsuf\'a göre necistir, İmam Muhammed\'e göre temizdir. Tedavide de ayrılırlar: Ebû Hanîfe izin vermez, Ebû Yûsuf bu hadise dayanarak tedavi için izin verir, Muhammed ise mutlak olarak caiz görür. Kâsânî ayrıca Katâde\'nin yalnız sütü zikrettiğini söyler; oysa Buhârî\'deki Katâde rivayetinde süt ve idrar birlikte geçer.',
      atiflar: [f('kasani-ihtilaf'), f('ibn-abidin-tedavi'), f('kasani-katade'), r('katade-buhari-5686')],
    },
    { mezhep: 'maliki', gorus: 'Deve, koyun ve sığır gibi eti yenen hayvanların idrarında sakınca görülmez; temizdir.', atiflar: [f('muderris-maliki')] },
    { mezhep: 'safii', gorus: 'Mezhepte meşhur olan görüşe göre necistir. Tedavi için kullanılması, yerini tutacak temiz bir şey bulunmadığında ve tıp bilgisiyle caizdir. Mezhep içinden İbn Huzeyme ve İbnü\'l-Münzir gibi bazı âlimler ise temiz olduğunu benimsemiştir.', atiflar: [f('nevevi-necis'), f('nevevi-temizi-yoksa'), f('nevevi-hekim-sarti'), f('ibn-hacer-taharet-gorusleri')] },
    { mezhep: 'hanbeli', gorus: 'İbn Kudâme\'ye göre eti yenen hayvanın idrarı temizdir ve en önemli delillerden biri bu hadistir. Ahmed b. Hanbel\'den necis olduğuna dair bir görüş de nakledilir.', atiflar: [f('ibn-kudame-tahir'), f('ibn-kudame-ahmed-necis'), f('ibn-kudame-delil')] },
  ],
};

// ---------------------------------------------------------------- ÇIKTI
const kelime = konu.kisaCevap.split(/\s+/).length;
if (kelime > 80) throw new Error(`kisaCevap ${kelime} kelime`);
const NOT = '# Bu içerik İNCELEMEDEDİR. Kaynaklarıyla karşılaştırılıp onaylanmadan "durum: onayli" yapılmamalıdır.\n';
// Bu betiğin ürettiği dosyalar yenilenir (--yenile), başkasınınkine dokunulmaz.
const yeni = (yol) => process.argv.includes('--yenile') || !existsSync(join(KOK, yol));
dosyalariYaz(KOK, Object.fromEntries([
  ...Object.entries(kaynaklar).map(([id, k]) => [`src/content/kaynaklar/${id}.yaml`, yaz(k, 0) + '\n']),
  ...Object.entries(hadisler).map(([id, h]) => [`src/content/hadisler/${id}.yaml`, NOT + yaz(h, 0) + '\n']),
  ['src/content/konular/deve-idrari.md', `---\n${NOT}${yaz(konu, 0)}\n---\n`],
].filter(([yol]) => yol.endsWith('deve-idrari.md') || yeni(yol))));
