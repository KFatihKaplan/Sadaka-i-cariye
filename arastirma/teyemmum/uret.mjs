// TEYEMMÜM KONUSUNU ÜRETEN BETİK. Türkçe metin burada; Arapça alıntı, yer ve adres alintilar.json / hadisler.json'dan gelir.
// DİKKAT: konu dosyasının ÜZERİNE YAZAR. Çalıştırmak için: node arastirma/teyemmum/uret.mjs --yaz
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { dosyalariYaz, temizle, yamlYaz as yaz } from '../../scripts/lib/icerik-yaz.mjs';

const BURASI = dirname(fileURLToPath(import.meta.url));
const KOK = join(BURASI, '..', '..');
const oku = (ad) => JSON.parse(readFileSync(join(BURASI, ad), 'utf8')).kayitlar;
const alintilar = oku('alintilar.json');
const hadisKayitlari = oku('hadisler.json');
const bul = (id) => { const k = alintilar.find((x) => x.id === id); if (!k) throw new Error('Alıntı yok: ' + id); return k; };
const atif = (id) => { const k = bul(id); return { kaynak: k.eser, yer: k.yer, url: k.url, alinti: temizle(k.ozgun_metin) }; };
const at = (...idler) => idler.map(atif);
// Görselin altındaki kısa kaynak bağlantısı
const ESER = { 'el-hidaye': 'Mergînânî, el-Hidâye', 'minhacut-talibin': 'Nevevî, Minhâcü’t-tâlibîn', 'serhu-sahihi-muslim': 'Nevevî, Şerhu Müslim', 'el-kafi': 'İbn Abdilber, el-Kâfî', 'el-mugni': 'İbn Kudâme, el-Muğnî', 'el-icma': 'İbnü’l-Münzir, el-İcmâ‘' };
const link = (id) => { const k = bul(id); return { ad: `${ESER[k.eser]}, ${k.yer}`, url: k.url }; };

// ---------------------------------------------------------------- HADİSLER
const BUHARI = { kaynak: 'buhari', sihhat: 'sahih', hukmuVeren: "Buhârî'nin Sahîh'inde yer alır", numaralandirma: 'Sultâniyye baskısının Shamela nüshasındaki numara' };
const EBU_DAVUD = { kaynak: 'ebu-davud', numaralandirma: 'Yaygın numara; metin Arnaût tahkikinden' };
const hadisTanimi = {
  'gerdanlik-teyemmum-buhari-334': { ...BUHARI, numara: '334', digerKaynaklar: ['Müslim 367'],
    ceviri: "Resûlullah'la bir yolculuğa çıkmıştık. Beydâ'ya —ya da Zâtülceyş'e— vardığımızda gerdanlığım koptu. Resûlullah onu aratmak için orada durdu, insanlar da onunla kaldı. Ne su başındaydılar ne de yanlarında su vardı. İnsanlar Ebû Bekir'e gelip “Âişe'nin yaptığını görüyor musun?” dediler, “Resûlullah'ı da herkesi de susuz bir yerde alıkoydu!” Ebû Bekir geldi; Resûlullah başını dizime koymuş uyuyordu. “Resûlullah'ı ve insanları susuz yerde alıkoydun” diye beni azarladı, epeyce söylendi, eliyle böğrümü dürttü. Resûlullah'ın başı dizimde olduğu için kımıldayamadım. Resûlullah sabah kalktığında su yoktu. Allah teyemmüm ayetini indirdi, teyemmüm ettiler. Üseyd b. Hudayr “Ey Ebû Bekir ailesi, bu sizin ilk bereketiniz değil!” dedi. Sonra bindiğim deveyi kaldırdık; gerdanlık altındaydı." },
  'odunc-gerdanlik-buhari-336': { ...BUHARI, numara: '336', digerKaynaklar: ['Buhârî 4583', 'Müslim 367'],
    ceviri: "Hz. Âişe, (ablası) Esmâ'dan ödünç bir gerdanlık almış, gerdanlık kaybolmuştu. Resûlullah bir adam gönderdi, adam onu buldu. Yanlarında su yokken namaz vakti girdi ve (abdestsiz) kıldılar. Bunu Resûlullah'a dert yandılar; Allah da teyemmüm ayetini indirdi. Üseyd b. Hudayr Âişe'ye şöyle dedi: “Allah seni hayırla mükâfatlandırsın! Hoşuna gitmeyen bir şey başına geldiyse Allah mutlaka onda senin için de Müslümanlar için de bir hayır yarattı.”",
    not: 'Parantez içindeki “abdestsiz” kaydı Buhârî 4583 ve Müslim 367 rivayetlerinden gelir.' },
  'teyemmum-ayeti-buhari-4608': { ...BUHARI, numara: '4608',
    ceviri: "Medine'ye girmek üzereyken Beydâ'da gerdanlığım düştü. Peygamber devesini çöktürüp indi, başını kucağıma koyup uyudu. Ebû Bekir gelip bana sertçe vurdu, “Bir gerdanlık yüzünden insanları alıkoydun!” dedi. Resûlullah uyanmasın diye canım yandığı hâlde hiç kıpırdayamadım. Sonra Peygamber uyandı, sabah namazı vakti girmişti. Su arandı, bulunamadı. Bunun üzerine, namaza kalkıldığında ne yapılacağını bildiren ayet (Mâide 6) indi. Üseyd b. Hudayr “Ey Ebû Bekir ailesi, Allah sizinle insanlara bereket verdi; siz onlar için ancak bereketsiniz” dedi.",
    not: 'Arapça metinde ayetin baş tarafı okunur; bu söz Mâide 6. ayetin başıdır. Çeviride ayet yalnız anlamıyla anılmıştır.' },
  'ammar-teyemmum-buhari-338': { ...BUHARI, numara: '338', digerKaynaklar: ['Müslim 368'],
    ceviri: "Bir adam Ömer b. Hattâb'a gelip “Cünüp oldum, su bulamadım” dedi. Ammâr b. Yâsir, Ömer'e şöyle dedi: “Hatırlamıyor musun, seninle bir yolculuktaydık (ve ikimiz de cünüp olmuştuk). Sen namaz kılmadın; ben ise toprakta yuvarlanıp kıldım. Bunu Peygamber'e anlattığımda ‘Şöyle yapman yeterdi’ buyurdu.” Peygamber iki avucunu yere vurdu, avuçlarına üfledi, sonra onlarla yüzünü ve ellerini mesh etti.",
    not: 'Parantez içindeki kısım, aynı olayın diğer rivayetlerindeki anlatıma dayanır (Buhârî 340).' },
  'yeryuzu-temizleyici-buhari-335': { ...BUHARI, numara: '335', digerKaynaklar: ['Müslim 521'],
    ceviri: "Benden önce hiç kimseye verilmeyen beş şey bana verildi: Bir aylık yoldan düşmanın kalbine salınan korkuyla desteklendim. Yeryüzü bana mescit ve temizleyici kılındı; ümmetimden kime namaz vakti nerede erişirse orada kılsın. Ganimetler bana helal kılındı, benden önce kimseye helal değildi. Bana şefaat verildi. Peygamberler yalnız kendi kavimlerine gönderilirdi, ben bütün insanlara gönderildim." },
  'topraga-yonel-buhari-348': { ...BUHARI, numara: '348', digerKaynaklar: ['Buhârî 344', 'Müslim 682'],
    ceviri: "Resûlullah topluluktan ayrı duran, onlarla namaz kılmayan bir adam gördü. “Seni toplulukla namaz kılmaktan ne alıkoydu?” diye sordu. Adam “Ey Allah'ın elçisi, cünüp oldum, su da yok” dedi. Resûlullah “Temiz toprağa yönel, o sana yeter” buyurdu." },
  'temiz-toprak-ebu-davud-332': { ...EBU_DAVUD, numara: '332', sihhat: 'sahih',
    hukmuVeren: 'Tirmizî: hasen sahih; Şuayb el-Arnaût: sahih li-gayrihî (destekleriyle sahih)', digerKaynaklar: ['Tirmizî 124', 'Ahmed b. Hanbel, Müsned 21371'],
    ceviri: 'Temiz toprak, on yıl bile sürse Müslümanın abdest suyu yerindedir. Suyu bulduğunda ise onu tenine değdir; bu daha hayırlıdır.',
    not: "Hadisin yalnız son kısmı verilmiştir. Baş tarafında Ebû Zer, sudan uzakta günlerce cünüp kaldığını anlatır." },
  'soguk-gece-ebu-davud-334': { ...EBU_DAVUD, numara: '334', sihhat: 'sahih',
    hukmuVeren: 'Şuayb el-Arnaût: hadis sahih, isnadı hasen seviyesinde; İbn Hacer isnadını kuvvetli bulur (Arnaût’un aktarımı)',
    ceviri: "Zâtüsselâsil seferinde soğuk bir gecede ihtilam oldum. Yıkanırsam ölürüm diye korktum; teyemmüm edip arkadaşlarıma sabah namazını kıldırdım. Bunu Peygamber'e anlattılar. “Ey Amr, arkadaşlarına cünüp hâldeyken mi namaz kıldırdın?” dedi. Neden yıkanmadığımı anlattım ve Allah'ın, insanın kendi canına kıymasını yasaklayıp merhametini bildirdiği ayeti (Nisâ 29) hatırlattım. Resûlullah güldü ve bir şey demedi.",
    not: "Senedinde ihtilaf vardır; başka bir rivayette (Ebû Dâvûd 335) teyemmüm değil, abdest anılır. Arapça metindeki “اللة” yazımı kaynağın dizgi hatasıdır, düzeltilmemiştir." },
  'yarali-adam-ebu-davud-337': { ...EBU_DAVUD, numara: '337', sihhat: 'hasen',
    hukmuVeren: 'Şuayb el-Arnaût: hadis hasen; bu isnad kopuk (munkatı‘)', digerKaynaklar: ['İbn Mâce 572', 'Ahmed b. Hanbel, Müsned 3056'],
    ceviri: "Resûlullah zamanında bir adam yaralandı, sonra ihtilam oldu. Ona yıkanması söylendi; yıkandı ve öldü. Haber Resûlullah'a ulaşınca şöyle dedi: “Onu öldürdüler, Allah da onların canını alsın! Bilmemenin şifası sormak değil miydi?”",
    not: 'Teyemmümün açıkça geçtiği Câbir rivayeti (Ebû Dâvûd 336) zayıftır; burada o nedenle bu rivayet verilmiştir.' },
  'iki-vurus-ebu-davud-330': { ...EBU_DAVUD, numara: '330', sihhat: 'zayif',
    hukmuVeren: 'Şuayb el-Arnaût: isnadı zayıf (râvi Muhammed b. Sâbit el-Abdî)',
    ceviri: "Bir adam sokaklardan birinde Resûlullah'a rastlayıp selam verdi. Resûlullah tuvaletten yeni çıkmıştı, selamını almadı. Adam sokakta gözden kaybolmak üzereyken Resûlullah ellerini duvara vurup yüzünü mesh etti, sonra bir daha vurup kollarını mesh etti ve selamını aldı. “Selamını almama engel olan yalnızca temiz (abdestli) olmayışımdı” buyurdu.",
    not: 'İki vuruşu ve kolları yalnız bu zayıf râvi anar. Olayın yüz ve ellerin anıldığı kısa şekli Buhârî 337 ve Ebû Dâvûd 331’de geçer.' },
};
const hadisler = Object.fromEntries(Object.entries(hadisTanimi).map(([id, t]) => {
  const k = hadisKayitlari.find((x) => x.id === id);
  return [id, { durum: 'incelemede', kaynak: t.kaynak, numara: t.numara, numaralandirma: t.numaralandirma, ...(k.bab && { bolum: k.bab }), ravi: k.ravi, sihhat: t.sihhat, hukmuVeren: t.hukmuVeren, ...(t.not && { not: t.not }), ...(t.digerKaynaklar && { digerKaynaklar: t.digerKaynaklar }), url: k.url, ceviriTuru: 'editor-meali', ceviri: t.ceviri, arapca: temizle(k.ozgun_metin) }];
}));

// ---------------------------------------------------------------- GÖRSEL
const gorselVeri = {
  baslik: 'Teyemmüm adım adım',
  mezhepler: [{ id: 'hanefi', ad: 'Hanefî' }, { id: 'safii', ad: 'Şâfiî' }, { id: 'maliki', ad: 'Mâlikî' }, { id: 'hanbeli', ad: 'Hanbelî' }],
  adimlar: [
    { ad: 'Niyet', sema: 'yazi', ortak: 'Teyemmüm niyetle başlar: Bunu ibadet için yaptığını içinden geçirirsin. Dört mezhepte de niyet gerekir.', kaynak: link('mugni-niyet'),
      satirlar: [
        { mezhep: 'hanefi', deger: 'Farz', metin: 'Temizlenmeye ya da namaz kılabilmeye niyet yeter. Züfer niyeti farz saymaz.', kaynak: link('hidaye-niyet') },
        { mezhep: 'safii', deger: 'Gerekli', metin: 'Niyet “abdestsizliği kaldırmaya” değil, namazı kılabilir hâle gelmeye yapılır.', kaynak: link('minhac-niyet') },
        { mezhep: 'maliki', deger: 'Gerekli', metin: 'Niyetsiz geçerli olmaz. Gusül yerineyse bunu da niyetinde bulundurursun.', kaynak: link('kafi-niyet') },
        { mezhep: 'hanbeli', deger: 'Gerekli', metin: 'Niyet edilmeden geçerli olmaz.', kaynak: link('mugni-niyet') },
      ] },
    { ad: 'Elleri yere vurma', sema: 'zemin', zeminler: ['Tozlu toprak', 'Tozsuz taş'], farkli: true, ortak: 'İki elin içi temiz toprağa vurulur. Tozlu toprağın yeterli olduğunda görüş birliği vardır; ötesinde mezhepler ayrılır.', kaynak: link('icma-toprak'),
      satirlar: [
        { mezhep: 'hanefi', uygun: [true, true], metin: 'Toprak, kum, taş gibi yer cinsinden her şey olur; toz şart değildir. Ebû Yûsuf toprak ve kumla sınırlar.', kaynak: link('hidaye-cins') },
        { mezhep: 'safii', uygun: [true, false], metin: 'Temiz toprak ya da tozlu kum gerekir.', kaynak: link('minhac-toprak') },
        { mezhep: 'maliki', uygun: [true, true], metin: 'Yer yüzeyinden olan taş ve çakıl da olur. Kar hakkında Mâlik’ten farklı görüşler gelmiştir.', kaynak: link('kafi-tas') },
        { mezhep: 'hanbeli', uygun: [true, false], metin: 'Ele bulaşan tozu olan temiz toprak gerekir.', kaynak: link('mugni-toprak') },
      ] },
    { ad: 'Fazla tozu giderme', sema: 'yok', ortak: 'Ellere çok toprak yapıştıysa hafifçe silkelenir ya da üflenir. Amaç toprağa bulanmak değildir. Hz. Peygamber de avuçlarına üflemiştir (Buhârî 338).', kaynak: link('hidaye-silkele'), satirlar: [] },
    { ad: 'Yüzü mesh etme', sema: 'yok', ortak: 'Eller yüzün üzerinde gezdirilir. Teyemmümün yalnız yüzde ve ellerde olduğunda ümmet birleşmiştir; baş ve ayaklar mesh edilmez.', kaynak: link('nevevi-iki-uzuv'), satirlar: [] },
    { ad: 'İkinci vuruş', sema: 'vurus', farkli: true, ortak: 'Eller ve kollar için yere bir daha vurulur mu? Burada ölçü değişir.', kaynak: link('nevevi-dirsek'),
      satirlar: [
        { mezhep: 'hanefi', vurus: 2, metin: 'İki vuruş: ilki yüz, ikincisi kollar için.', kaynak: link('hidaye-iki-vurus') },
        { mezhep: 'safii', vurus: 2, metin: 'İki vuruş gerekir; Nevevî daha doğru görüşün bu olduğunu söyler.', kaynak: link('minhac-iki') },
        { mezhep: 'maliki', vurus: 2, metin: 'Tarif edilen şekil iki vuruştur; tek vuruşla yapan için de yeterlidir.', kaynak: link('kafi-tek') },
        { mezhep: 'hanbeli', vurus: 1, metin: 'Tek vuruş yüz ve ellere yeter; iki vuruş da caizdir.', kaynak: link('mugni-tek-vurus') },
      ] },
    { ad: 'Elleri ve kolları mesh etme', sema: 'uzunluk', olcek: ['Parmak ucu', 'Bilek', 'Dirsek'], farkli: true, ortak: 'Önce sağ, sonra sol mesh edilir. Nereye kadar? En çok konuşulan fark budur.', kaynak: link('kafi-sifat'),
      satirlar: [
        { mezhep: 'hanefi', kesin: 2, metin: 'Dirseklere kadar.', deger: 'Dirsek', kaynak: link('hidaye-iki-vurus') },
        { mezhep: 'safii', kesin: 2, metin: 'Dirseklerle birlikte.', deger: 'Dirsek', kaynak: link('minhac-dirsek') },
        { mezhep: 'maliki', kesin: 1, ihtilafli: true, metin: 'Tarif dirseğe kadardır. Bilekte bırakanın namazı için mezhep içinde üç görüş vardır: tekrar gerekmez, vakit içinde tekrarlar, her durumda tekrarlar.', deger: 'Dirsek; bilek ihtilaflı', kaynak: link('kafi-tek') },
        { mezhep: 'hanbeli', kesin: 1, metin: 'Bileklere kadar.', deger: 'Bilek', kaynak: link('mugni-bilek') },
      ] },
    { ad: 'Namaz ve sonrası', sema: 'yazi', farkli: true, ortak: 'Artık namaz kılınabilir. Namaza başlamadan su bulunursa teyemmüm biter. Vakit çıktıktan sonra su bulan, kıldığı namazı yeniden kılmaz.', kaynak: link('icma-su'),
      satirlar: [
        { mezhep: 'hanefi', deger: 'Dilediği kadar farz', metin: 'Bozulmadığı sürece farz ve nafile, istediği kadar kılar.', kaynak: link('hidaye-namaz') },
        { mezhep: 'safii', deger: 'Tek farz', metin: 'Her farz için yeniden teyemmüm eder; nafileyi dilediği kadar kılar.', kaynak: link('minhac-farz') },
        { mezhep: 'maliki', deger: 'Tek farz', metin: 'Vakit namazlarının her biri için yeniler. Kaçırılmış namazlarda farklı görüşler vardır.', kaynak: link('kafi-namaz') },
        { mezhep: 'hanbeli', deger: 'Vakit çıkana dek', metin: 'Vakitle sınırlıdır. Ahmed’den, bozulana ya da su bulunana dek sürdüğüne işaret eden söz de gelmiştir.', kaynak: link('mugni-vakit') },
      ] },
  ],
  not: 'Bu şema mezheplerin temel metinlerinden özetlenmiştir; ayrıntılı uygulama için bağlı olduğun mezhebin ilmihaline veya bir müftülüğe danış.',
};

// ---------------------------------------------------------------- KONU
const konu = {
  baslik: 'Teyemmüm nereden geliyor?',
  soru: 'Teyemmüm nereden geliyor, su yokken neden toprak?',
  bolum: 'sorular',
  durum: 'incelemede',
  sira: 10,
  kisaCevap: "Teyemmümün kaynağı Kur'an'dır: Nisâ 43 ve Mâide 6, su bulunamadığında temiz toprağa yönelip yüzü ve elleri mesh etmeyi (el gezdirmeyi) bildirir. Mâide 6 amacı da söyler: Allah kullarına darlık değil, temizlik ve nimet diler. Su yoksa namaz bırakılmaz, yolu değişir. Teyemmüm ayeti, Hz. Âişe'nin kaybolan gerdanlığı aranırken susuz kalınan bir yolculukta indi (Buhârî 334). Nasıl yapılacağını Hz. Peygamber uygulayarak öğretti; ümmet caiz olduğunda birleşti.",
  gorsel: { tur: 'ozel', bilesen: 'TeyemmumAdimlari', ad: 'Adım adım teyemmüm ve mezhep farkları', veri: gorselVeri },
  dayanaklar: ['ayet', 'hadis', 'icma', 'kiyas'],
  etiketler: ['teyemmüm', 'abdest', 'temizlik', 'ruhsat', 'namaz'],
  ilgili: ['namaz', 'mezhepler', 'oruc'],
  terimler: ['teyemmum', 'said', 'hades', 'ruhsat', 'mesh', 'icma', 'kiyas'],
  ayetler: [
    {
      ref: '4:43', asama: 'Nisâ sûresi', ozet: 'Su bulunamadığında temiz toprakla teyemmüm yolunu açar.',
      aciklama: "Ayet namaza hangi hâlde yaklaşılmayacağını anlatırken bir kapı açar: Hastaysan, yoldaysan ya da abdestin yoksa ve su bulamıyorsan temiz toprağa yönel, yüzünü ve ellerini mesh et. İbn Kesîr, ayetin sonundaki af ve bağışlama vurgusunu teyemmüme bağlar: Bu izin, Allah'ın kullarına tanıdığı bir genişliktir.",
      aciklamaAtiflari: at('kesir-kolaylik'),
      inisOlayi: {
        metin: "Hz. Âişe, ablası Esmâ'dan ödünç aldığı bir gerdanlığı yolda kaybeder. Onu aramaya gidenler suyun olmadığı bir yerde namaz vaktine yakalanır, abdestsiz kılar ve bunu Hz. Peygamber'e dert yanarlar. Ayet bunun üzerine iner. Buhârî bu anlatımın bir benzerini (4583) Nisâ 43'ün tefsirinde, daha ayrıntılı olanı ise Mâide 6'nın tefsirinde verir.",
        not: 'İki ayet de aynı izni verir. Bu olayda hangisinin indiğine dair görüşler Derin bölümündedir.',
        hadisler: ['odunc-gerdanlik-buhari-336'],
        atiflar: at('hacer-tek-olay'),
      },
    },
    {
      ref: '5:6', asama: 'Mâide sûresi', ozet: 'Abdesti, guslü ve teyemmümü bir arada anlatır; amacın zorluk olmadığını söyler.',
      aciklama: "Bu ayet abdestin uzuvlarını sayar, ardından aynı teyemmüm iznini tekrarlar. Bir de amacı bildirir: Allah kullarına darlık değil, temizlik ve nimetinin tamamlanmasını diler. Kurtubî “darlık” sözünü dinde sıkıntı diye açıklar; nimetin tamamlanmasına dair yorumlardan biri olarak da hastalıkta ve yolculukta teyemmüm iznini zikreder.",
      aciklamaAtiflari: at('kurtubi-darlik', 'kurtubi-nimet'),
      inisOlayi: {
        metin: "Aynı olayı Hz. Âişe'nin ağzından daha canlı okuyoruz: Kafile kopan gerdanlık için durur, su yoktur, insanlar söylenir, babası Ebû Bekir ona kızar. Sabah olur, su bulunamaz ve ayet iner. Gerdanlık da en sonunda, kaldırılan devenin altından çıkar. İkinci rivayet, inen ayetin baş tarafını anarak Mâide 6'yı gösterir.",
        hadisler: ['gerdanlik-teyemmum-buhari-334', 'teyemmum-ayeti-buhari-4608'],
      },
    },
  ],
  hukumAdimlari: [
    { metin: 'İki ayet su bulunamadığında temiz toprağa yönelmeyi, yüzü ve elleri mesh etmeyi emreder. Kurtubî, teyemmümün Kur’an’da bu iki ayetten başka yerde geçmediğini aktarır.', dayanak: 'ayet', atiflar: at('kurtubi-iki-ayet', 'mugni-delil') },
    { metin: 'Nasıl yapılacağını Hz. Peygamber gösterdi. Ammâr, gusül gerektiğinde bütün bedenini toprağa bulaması gerektiğini sanmıştı. Hz. Peygamber yüzü ve elleri mesh etmenin yeteceğini uygulayarak öğretti.', dayanak: 'hadis', hadisler: ['ammar-teyemmum-buhari-338'] },
    { metin: 'Teyemmüm yalnız abdestin değil, su yoksa guslün de yerini tutar. Hz. Peygamber cünüp olduğu için namazdan uzak duran bir adama toprağın ona yeteceğini söyledi.', dayanak: 'hadis', hadisler: ['topraga-yonel-buhari-348'] },
    { metin: 'Ümmet teyemmümün genel olarak caiz olduğunda ve yalnız yüz ile ellerde yapıldığında birleşmiştir.', dayanak: 'icma', atiflar: at('mugni-icma', 'nevevi-iki-uzuv') },
    { metin: 'Teyemmüm suyun geçici vekilidir. Namaza başlamadan su bulan abdest alır. Vakit çıktıktan sonra su bulan ise kıldığı namazı tekrarlamaz.', dayanak: 'icma', atiflar: at('icma-su', 'icma-iade') },
    { metin: 'Ayrıntılarda kıyas devreye girer: Çoğunluk, kolların dirseğe kadar mesh edilmesi görüşünü teyemmümü abdeste benzeterek güçlendirmiştir. Mezhep farklarının bir kısmı buradan doğar.', dayanak: 'kiyas', atiflar: at('rusd-kiyas') },
  ],
  bolumler: [
    { baslik: '“Teyemmüm” ne demek?', metin: 'Kelimenin sözlük anlamı “bir şeye yönelmek, onu kastetmek”tir. Fakihlerin dilinde ise yeryüzünden temiz bir şeyle yüzü ve elleri mesh etmeye, yani eli üzerlerinde gezdirmeye ad oldu. İsmin kendisi işin özünü söyler: Bu, bilerek ve niyetle yapılan bir yöneliştir.', atiflar: at('mugni-dil', 'mugni-tarif') },
    { baslik: 'Hangi durumlarda teyemmüm edilir?', metin: "İki ana durum var: Su yoktur ya da su vardır ama kullanamıyorsundur. Fıkıh kitapları ikincisine şu örnekleri verir: suyun hastalığı artırması ya da iyileşmeyi geciktirmesi, dondurucu soğuk, suyun ancak içmeye yetmesi, hastanın kendisine su verecek kimse bulamaması.\n\nAşağıdaki iki rivayet canın korunmasının ne kadar ciddiye alındığını gösterir. Hastaysan suyun sana zarar verip vermeyeceğini hekimine, hükmünü de bir din görevlisine sor; tahminle kendini zora sokma.",
      hadisler: ['soguk-gece-ebu-davud-334', 'yarali-adam-ebu-davud-337'], atiflar: at('hidaye-hasta', 'kafi-hasta', 'minhac-sebep', 'kafi-susuz') },
    { baslik: 'Yerleşim yerinde su bulunamazsa', katman: 'derin', metin: "Yolcu olmayan sağlıklı biri su bulamazsa ne yapar? Mâlik ve Şâfiî onun için de teyemmümü caiz görür. İbn Rüşd, Ebû Hanîfe'nin ise caiz görmediğini aktarır.",
      atiflar: at('rusd-hazir') },
    { baslik: 'Hangi ayet indi: Nisâ 43 mü, Mâide 6 mı?', katman: 'derin', metin: "Hz. Âişe çoğu rivayette yalnız “teyemmüm ayeti” der. Teyemmüm iki ayette geçtiği için âlimler hangisini kastettiğini tartışmıştır.\n\nMâide 6 diyenler: İbn Hacer'e göre Buhârî'nin görüşü budur ve delili, ayetin başını anan 4608 numaralı rivayettir. Nisâ 43 diyenler: Kurtubî, Mâide 6'ya “abdest ayeti” dendiğini hatırlatır. İbn Kesîr de Nisâ 43'ün daha önce indiğini savunur; çünkü o ayet içki kesin yasaklanmadan önce inmiştir, Mâide ise son inen sûrelerdendir. Ebû Bekir İbnü'l-Arabî işin içinden çıkamadığını açıkça söyler.\n\nHüküm bu tartışmadan etkilenmez; iki ayet de aynı izni verir.",
      atiflar: at('hacer-maide', 'hacer-kurtubi', 'kesir-once', 'hacer-ibn-arabi') },
    { baslik: 'Olayın zamanı ve başka iniş rivayetleri', katman: 'derin', metin: "Kesin bir tarih yok. İbn Abdilber'in aktardığı görüşe göre olay Benî Mustalik (Müreysî‘) gazvesinde yaşandı. İbn Hacer, bazı hocalarının yer adları uymadığı için bunu uzak gördüğünü söyler. Ayrıca bu gazveden sonra Müslüman olan Ebû Hüreyre'nin teyemmüm ayetinin inişinden söz ettiği rivayeti, olayın daha geç olduğuna işaret sayar.\n\nGerdanlığın bir rivayette Âişe'nin, diğerinde Esmâ'nın olması çelişki sayılmamıştır: Gerdanlık Esmâ'nındı, Âişe'nin üzerindeydi.\n\nKurtubî ayrıca Nisâ 43'ün, yaralıyken gusül gereken Abdurrahman b. Avf hakkında indiği görüşünü aktarır ve hükmün sonradan herkesi kapsadığını belirtir. Kurtubî bu sayfada bu görüş için bir sened vermez.",
      atiflar: at('hacer-gazve', 'hacer-uzak', 'hacer-sonra', 'hacer-emanet', 'kurtubi-avf') },
    { baslik: '“İki vuruş, dirseğe kadar” hadisleri ne kadar sağlam?', katman: 'derin', metin: "Ammâr'ın Buhârî ve Müslim'deki hadisi tek vuruşu, yüzü ve elleri anlatır. İki vuruşu ve dirsekleri anan hadislerin senetleri ise tartışmalıdır. İbn Kesîr “teyemmüm iki vuruştur” hadisini sahih saymaz; Buhârî ve başkalarının bunu Hz. Peygamber'in değil, İbn Ömer'in uygulaması olarak doğru bulduğunu aktarır. Ahmed b. Hanbel de aynı kanaattedir.\n\nBu, dirsek görüşünün dayanaksız olduğu anlamına gelmez. Savunanlar abdeste kıyasa, “el” kelimesinin Arapçada kolu da kapsayabilmesine ve sahâbe uygulamasına dayanır.",
      hadisler: ['iki-vurus-ebu-davud-330'], atiflar: at('kesir-zayif', 'kesir-ihtiyar', 'mugni-ibn-omer', 'rusd-ayrilik') },
  ],
  hikmetler: [
    { baslik: 'Zorluğu kaldırmak', metin: 'Mâide 6, hükmün arkasındaki niyeti kendisi bildirir: Allah darlık istemez. İbn Kesîr bunu “size kolaylaştırdı, zorlaştırmadı” diye açar; hastalıkta ve su yokken teyemmüm bir rahmettir.', atiflar: at('kesir-maide') },
    { baslik: 'Namazla bağı koparmamak', metin: 'Su olmayınca namaz ertelenmez, bırakılmaz; yolu değişir. Hz. Peygamber yeryüzünün kendisine hem mescit hem temizleyici kılındığını, namaz vakti kime nerede erişirse orada kılabileceğini söyler. Çölde, dağda, hastane yatağında bağ sürer.', hadisler: ['yeryuzu-temizleyici-buhari-335'] },
    { baslik: 'Aslını hatırlamak', metin: 'İbn Kayyim’e göre su ile toprak insanın iki mayasıdır; biri yokken öbürüne geçmek bu yüzden yerindedir. Yüzü toprağa değdirmekte Allah karşısında bir tevazu görür.', atiflar: at('kayyim-cevap', 'kayyim-tevazu') },
  ],
  itirazlar: [
    { itiraz: 'Su kiri giderir, toprak ise kirletir. Abdestin amacı temizlikse toprakla yüzünü sıvazlamak bunun tam tersi. Bu akla uygun değil; geriye boş bir ritüel kalıyor.',
      cevap: "Şunu düşün: Eli yüzü tertemiz biri de abdesti bozulunca abdest alır. Demek ki giderilen şey görünen kir değil, “hades” denen, namaza engel hükmî hâldir. Teyemmüm bunun yerini tutar. Gerçek kiri yıkamak ayrı bir iştir; teyemmümden hijyen beklenmez.\n\nTopraktan istenen bulanmak da değildir: Eller silkelenir, yalnız yüz ve eller mesh edilir. İbn Kayyim bir adım öteye gider: Toprak dışı bulaştırsa da içi temizler.\n\nKlasik âlimler bu soruyu açıkça sormuş ve cevaplamıştır. Râzî, teyemmümün görünen temizliğin zıddı olduğunu kabul eder ve şu sonuca varır: Abdest de teyemmüm de yalnızca kir temizliği değildir; ya saf kulluktur ya da hikmetini tam bilmediğimiz bir emirdir.\n\nCevabın sınırı: İbn Kayyim'in sözü bir âlimin hikmet yorumudur, hükmün delili değildir; neden tam olarak toprak ve bu iki uzuv seçildiği akılla ispatlanmaz, mümin emre güvendiği için uyar.",
      atiflar: at('razi-itiraz', 'razi-taabbud', 'kayyim-itiraz', 'kayyim-ic') },
    { itiraz: 'Bir gerdanlık kayboluyor, su bitiyor ve tam o sırada ayet iniyor. Bu, ayetlerin günlük ihtiyaca göre üretildiğini düşündürmez mi?',
      cevap: "Rivayetin kendisine bakınca iki şey öne çıkar. Birincisi, anlatım aileyi yücelten bir süsleme değildir: Halk Âişe'den şikâyet eder, babası onu azarlar. İkincisi, topluluk çaresiz kalır, bir rivayete göre abdestsiz namaz kılar ve dert yanar; Hz. Peygamber'in kendiliğinden bir çözüm sunduğu anlatılmaz.\n\nAyetin bir ihtiyaç anında inmesi, hükmü o ana hapsetmez. Klasik usulde iniş olayı hükmün sınırı değil, vesilesidir. Râzî bu kuralı “ölçü, sebebin özel oluşu değil sözün genel oluşudur” diye anar; Kurtubî de ayetin bir kişi hakkında inse bile herkesi kapsadığını söyler. Susuzluk ve hastalık her çağda vardır; izin de her çağa yöneliktir.\n\nCevabın sınırı: Zamanlama dikkat çekicidir; bu cevap Kur'an'ın ilahî kaynağını tek başına ispatlamaz, yalnızca “ihtiyaca göre üretildi” sonucunun buradan çıkmadığını gösterir; asıl soru peygamberliğin delilleri konusunda ele alınır.",
      atiflar: at('razi-umum', 'kurtubi-avf') },
    { itiraz: "Hz. Peygamber'in uygulaması ortadaysa mezhepler niye hâlâ ayrılıyor? Biri dirseğe, biri bileğe kadar diyor; ikisi birden doğru olamaz.",
      cevap: "Mezhepler özde ayrılmıyor: Teyemmümün caiz olduğunda ve yalnız yüz ile ellerde yapıldığında icmâ, yani görüş birliği vardır. Ayrılık, “el”in nereye kadar sayılacağı gibi ayrıntılardadır.\n\nİbn Rüşd bunun kaynağını gösterir: Ayet “eller” der ama nereye kadar olduğunu söylemez, Arapçada bu kelime kolu da kapsayabilir, hadisler de farklıdır. Yani ortada keyfî bir tercih değil, aynı metni okumanın farklı yolları var. İbn Rüşd'ün kendisi farzın yalnız eller olduğu görüşünü tercih eder; çoğunluk ise abdeste kıyasla dirseği seçmiştir.\n\nHer yolun ardında ciddi bir delil okuması var; biz burada hakemlik yapmıyoruz. Dirseğe kadar mesh eden, yüz ve elleri farz sayan görüşü de yerine getirmiş olur.",
      atiflar: at('mugni-icma', 'nevevi-iki-uzuv', 'rusd-vurus', 'rusd-tercih') },
  ],
  tefsirler: [
    { mufessir: 'İbn Kesîr (Nisâ 43, Mâide 6)', ozet: 'Teyemmümü Allah’ın affının ve genişliğinin bir parçası olarak okur. Bütün abdest uzuvlarının değil, yalnız yüz ve ellerin bedeli olduğunu; bunda icmâ bulunduğunu belirtir. İniş olayını Nisâ 43’ün altında anlatır, çünkü bu ayetin Mâide 6’dan önce indiği kanaatindedir.', atiflar: at('kesir-bedel', 'kesir-once') },
    { mufessir: 'Kurtubî (Nisâ 43)', ozet: 'Ayetin iki iniş rivayetini aktarır: yaralı Abdurrahman b. Avf ve Hz. Âişe’nin gerdanlığı. Hastalık, yolculuk ve su arama gibi şartları ayrıntısıyla tartışır.', atiflar: at('kurtubi-avf', 'kurtubi-iki-ayet') },
    { mufessir: 'Fahreddin er-Râzî (Mâide 6)', ozet: 'Teyemmümü, sebebi akılla bulunamayan bir temizlik sayar. Bundan şu sonucu çıkarır: Akıl yürüterek genişletilmez, metinde ne geldiyse onunla yetinilir. Bu yüzden Şâfiî’nin “yalnız toprakla” görüşünü savunur.', atiflar: at('razi-anlam') },
  ],
  gorusAyriligi: { metin: 'Dört mezhep teyemmümün meşruluğunda, yüz ve ellerle sınırlı oluşunda ve niyette buluşur. Üç noktada ayrılır: vuruş sayısı, mesh edilecek uzunluk ve kullanılacak yüzey. Yüzey tartışması “saîd” kelimesinden doğar: Arapçada hem saf toprak hem yeryüzünün bütün görünen kısmı için kullanılır. Şâfiî, Mâide 6’daki “min” (ondan) sözünden toprağın uzva bulaşması gerektiğini anlar. Kaynaklar bazen mezhep görüşünü farklı aktarır: İbn Kudâme Mâlik’i tek vuruşu benimseyenler arasında sayar, Nevevî ve İbn Rüşd ise iki vuruş diyenler arasında.', atiflar: at('rusd-toprak', 'rusd-min', 'nevevi-toprak', 'nevevi-dirsek') },
  mezhepler: [
    { mezhep: 'hanefi', gorus: 'İki vuruş: biri yüz, diğeri dirseklere kadar kollar için. Ebû Hanîfe ve Muhammed’e göre yer cinsinden her şey olur, Ebû Hanîfe’ye göre toz şart değildir. Ebû Yûsuf toprak ve kumla sınırlar. Niyet farzdır. Bir teyemmümle dilediği kadar farz kılınır.', atiflar: at('hidaye-iki-vurus', 'hidaye-silkele', 'hidaye-cins', 'hidaye-toz', 'hidaye-niyet', 'hidaye-namaz') },
    { mezhep: 'safii', gorus: 'Nevevî’nin daha doğru bulduğu görüşe göre iki vuruş vâciptir; kollar dirseklerle birlikte mesh edilir. Temiz toprak ya da tozlu kum gerekir. Niyet, namazı kılabilir hâle gelmeye yapılır. Her farz için teyemmüm yenilenir.', atiflar: at('minhac-dirsek', 'minhac-iki', 'minhac-hafif', 'minhac-toprak', 'minhac-niyet', 'minhac-farz') },
    { mezhep: 'maliki', gorus: 'Tarif edilen şekil iki vuruş ve dirseğe kadardır; tek vuruş da yeter. Yalnız bileğe kadar mesh edenin durumu mezhep içinde tartışmalıdır; İbn Abdilber namazın tekrarını tercih eder. İbn Rüşd, Mâlik’ten “farz olan ellerdir, dirsek müstehaptır” görüşünü de aktarır. Yeryüzünden olan taş ve çakıl da yeterlidir.', atiflar: at('kafi-sifat', 'kafi-tek', 'kafi-iade', 'rusd-malik', 'kafi-yer', 'kafi-tas', 'kafi-niyet', 'kafi-namaz') },
    { mezhep: 'hanbeli', gorus: 'Ahmed b. Hanbel’e göre sünnet olan tek vuruşla yüzü ve bileklere kadar elleri mesh etmektir; iki vuruş da caizdir. Tozu ele bulaşan temiz toprak gerekir. Teyemmüm vakitle sınırlıdır; Ahmed’den bunun kıyasen abdest gibi süreceğine dair söz de nakledilir.', atiflar: at('mugni-tek-vurus', 'mugni-kef', 'mugni-bilek', 'mugni-ufle', 'mugni-niyet', 'mugni-toprak', 'mugni-vakit', 'mugni-kiyas') },
  ],
  gorusler: [
    { sahip: 'Hz. Ömer ve İbn Mes‘ûd', gorus: 'Teyemmümün abdestin yerini tuttuğunu kabul eder, ama guslün yerini tuttuğunu benimsemezlerdi. Çoğunluk Ammâr ve İmrân hadislerine dayanarak bu görüşü almadı. Nevevî, ikisinin sonradan bu görüşten döndüğünün de söylendiğini aktarır.', atiflar: at('rusd-buyuk', 'rusd-cumhur', 'nevevi-cunup') },
    { sahip: 'Atâ, Evzâî, İshak ve hadis ehlinin geneli', gorus: 'Ahmed b. Hanbel gibi, tek vuruşla yüzü ve elleri mesh etmenin yeterli olduğunu söylerler.', atiflar: at('nevevi-tek') },
  ],
};

// ---------------------------------------------------------------- YAZIM
const BASLIK = '# Bu içerik İNCELEMEDEDİR. Kaynaklarıyla karşılaştırılıp onaylanmadan "durum: onayli" yapılmamalıdır.\n';
const dosyalar = { 'src/content/konular/teyemmum.md': `---\n${BASLIK}${yaz(konu)}\n---\n` };
const kendi = process.argv.includes('--hadis-yenile'); // yalnız bu konunun kendi hadislerini yeniden yazmak için
for (const [id, h] of Object.entries(hadisler)) {
  const yol = `src/content/hadisler/${id}.yaml`;
  if (kendi || !existsSync(join(KOK, yol))) dosyalar[yol] = BASLIK + yaz(h) + '\n';
}
for (const id of new Set(alintilar.map((k) => k.eser))) if (!existsSync(join(KOK, `src/content/kaynaklar/${id}.yaml`))) console.error('Eksik kaynak künyesi:', id);
console.log('Özet kelime sayısı:', konu.kisaCevap.split(/\s+/).length);
dosyalariYaz(KOK, dosyalar);
