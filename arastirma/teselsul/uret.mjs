// TESELSÜL KONUSUNU ÜRETEN BETİK
// Türkçe metinler burada yazılıdır; alıntı, yer ve adresler alintilar.json ve hadisler.json'dan (ayikla.mjs) gelir.
// DİKKAT: konu dosyasının ÜZERİNE YAZAR. Çalıştırmak için: node arastirma/teselsul/uret.mjs --yaz
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { dosyalariYaz, temizle, yamlYaz as yaz } from '../../scripts/lib/icerik-yaz.mjs';

const BURASI = dirname(fileURLToPath(import.meta.url));
const KOK = join(BURASI, '..', '..');
const oku = (d) => JSON.parse(readFileSync(join(BURASI, d), 'utf8')).kayitlar;
const kayitlar = oku('alintilar.json');
const hadisKayitlari = oku('hadisler.json');
const a = (...idler) => idler.map((id) => {
  const k = kayitlar.find((x) => x.id === id);
  if (!k) throw new Error(`Alıntı yok: ${id}`);
  return { kaynak: k.eser, yer: k.yer, url: k.url, alinti: temizle(k.ozgun_metin).replace(/\s*«[٠-٩]+»/g, ''), ...(k.dil === 'en' ? { alintiDili: 'en' } : {}) };
});
const p = (...paragraflar) => paragraflar.join('\n\n');

const kaynaklar = {
  'serhul-makasid': { yazar: 'Sa‘düddîn et-Teftâzânî', vefat: 'h. 793', eser: "Şerhu'l-Makāsıd", baski: "Dârü'l-Maârifi'n-Nu'mâniyye, Pakistan, 1401/1981 (dijital metin: OpenITI)", url: 'https://github.com/OpenITI/0800AH/tree/master/data/0792IbnCumarTaftazani/0792IbnCumarTaftazani.SharhMaqasid', tur: 'kelam' },
  'dusturul-ulema': { yazar: 'Abdünnebî el-Ahmednagarî', vefat: 'h. 12. yüzyıl', eser: "Destûru'l-ulemâ (Câmiu'l-ulûm fî ıstılâhâti'l-fünûn)", baski: "Dârü'l-Kütübi'l-İlmiyye, Beyrut, 1. baskı, 1421/2000", url: 'https://shamela.ws/book/7038', tur: 'diger' },
  'sep-kozmolojik': { yazar: 'Bruce Reichenbach', eser: 'Cosmological Argument', baski: 'Stanford Encyclopedia of Philosophy, 1 Temmuz 2026 düzeltmesi', url: 'https://plato.stanford.edu/entries/cosmological-argument/', tur: 'diger', dil: 'en' },
  'sep-sonsuz-gerileme': { yazar: 'Ross Cameron', eser: 'Infinite Regress Arguments', baski: 'Stanford Encyclopedia of Philosophy, 26 Ekim 2026 düzeltmesi', url: 'https://plato.stanford.edu/entries/infinite-regress/', tur: 'diger', dil: 'en' },
};

// ---------------------------------------------------------------- HADİSLER
const hadisMetni = {
  'rabbini-kim-yaratti-buhari-3276': {
    numara: '3276', ravi: 'Ebû Hüreyre',
    ceviri: 'Şeytan birinize gelir ve “Şunu kim yarattı, bunu kim yarattı?” der. Sonunda “Peki Rabbini kim yarattı?” diye sorar. İş buraya varınca o kişi Allah\'a sığınsın ve orada dursun.',
    digerKaynaklar: ['Müslim 134'],
  },
  'tur-suresi-cubeyr-buhari-4854': {
    numara: '4854', ravi: 'Cübeyr b. Mut‘im',
    ceviri: 'Peygamber\'i akşam namazında Tûr sûresini okurken işittim. 35-37. ayetlere gelince kalbim neredeyse uçacaktı.',
    not: 'Hadisi aktaran Süfyân b. Uyeyne, “kalbim neredeyse uçacaktı” kısmını Zührî\'den kendisinin işitmediğini, başkalarının ona aktardığını aynı yerde belirtir. Türkçede ayetlerin sözü yerine numaraları yazılmıştır.',
    digerKaynaklar: [],
  },
  'allah-vardi-buhari-3191': {
    numara: '3191', ravi: 'İmrân b. Husayn',
    ceviri: 'Allah vardı ve O\'ndan başka hiçbir şey yoktu. Arşı su üzerindeydi. Zikir\'de (Levh-i Mahfûz\'da) her şeyi yazdı, gökleri ve yeri yarattı.',
    not: 'Yemenlilerin “Sana bu işi sormaya geldik” demesine verilen cevaptır. Uzun rivayetin yalnız bu kısmı alınmıştır.',
    digerKaynaklar: [],
  },
};
const HNOT = '# Bu içerik İNCELEMEDEDİR. Kaynaklarıyla karşılaştırılıp onaylanmadan "durum: onayli" yapılmamalıdır.\n';
const hadisDosyalari = hadisKayitlari.map((h) => {
  const { numara, ravi, ceviri, not, digerKaynaklar } = hadisMetni[h.id];
  return [`src/content/hadisler/${h.id}.yaml`, HNOT + yaz({
    durum: 'incelemede', kaynak: 'buhari', numara, numaralandirma: 'Sultâniyye baskısının Shamela nüshasındaki numara', bolum: h.bolum, ravi,
    sihhat: 'sahih', hukmuVeren: "Buhârî'nin Sahîh'inde yer alır", ...(not ? { not } : {}), digerKaynaklar, url: h.url, ceviriTuru: 'editor-meali', ceviri, arapca: temizle(h.ozgun_metin),
  }) + '\n'];
});

// ---------------------------------------------------------------- GÖRSEL
const veri = {
  baslik: 'İlk taş olmadan zincir devrilir mi?',
  aciklama: 'Her taş ancak bir önceki ona çarparsa devrilir; kendi başına hiçbirinin devrilme gücü yok. Zincirin solunda ne var? Önce geriye doğru git, sonra ilk taşı ekle ve farkı gör.',
  tas: 8,
  etiketler: { ilk: 'İlk', son: 'Bugün', onceki: 'öncesi…' },
  iletiler: {
    yok: 'İlk taş yok. En baştakinin önünde hep bir taş daha var; her taş öncekini bekliyor ve hiçbiri devrilmiyor.',
    geri: '{n} taş geri gittin. Bunun da önünde bir taş var, o da bekliyor. Geriye gitmek bekleyişi bitirmedi.',
    eklendi: 'İlk taş eklendi: Devrilmek için öncekine muhtaç değil. Hareket ondan başlayıp sırayla geçiyor.',
    adim: 'İlk taş eklendi. Taşları “Sıradaki taş” düğmesiyle tek tek devir.',
    suruyor: '{n}. taş devrildi; sıradaki onu bekliyordu.',
    bitti: 'Hepsi devrildi. Her taş hareketi bir öncekinden aldı, ama hareketin kaynağı ilk taştı.',
  },
  karsilastirma: [
    { baslik: 'İlk taş yoksa', metin: 'Her taş “Önce o devrilsin” der. Zinciri uzatmak bu bekleyişi bitirmez, yalnız bir taş geriye atar. Teselsülü reddeden delil bunu söyler.' },
    { baslik: 'İlk taş varsa', metin: 'Hareketi başkasından almayan bir başlangıç vardır. Diğer taşlar sırayla ondan alır ve son taş da devrilir.' },
  ],
  notlar: [
    'Bu bir benzetmedir, ispat değildir. İtiraz eden şöyle der: “Taşlar ezelden beri devriliyorsa her birinin önünde devrilmiş bir taş vardır; ilk taşa gerek kalmaz.” Bu itiraz aşağıda ele alınıyor.',
    'Domino zaman içinde devrilir. Delilin asıl konusu ise zaman sırası değil, muhtaçlıktır: Varlığını hep başkasından alanlar, kendiliğinden var olan biri olmadan var olabilir mi?',
    'İlk taş Allah\'ı resmetmez; yalnız “başkasına muhtaç olmayan başlangıç” fikrini gösterir. Râzî\'ye göre zinciri var eden, zincirdekilerin türünden bir halka değil, onların dışında ve varlığı zorunlu olandır.',
  ],
  kaynaklar: [
    { ad: 'Gazzâlî, el-İktisâd, s. 30', url: 'https://shamela.ws/book/9217/22' },
    { ad: 'Râzî, Meâlimü usûli’d-dîn, s. 44', url: 'https://shamela.ws/book/6372/22' },
    { ad: 'Cameron, Infinite Regress Arguments (Stanford)', url: 'https://plato.stanford.edu/entries/infinite-regress/' },
  ],
};

// ---------------------------------------------------------------- KONU
const konu = {
  baslik: 'Teselsül nedir?',
  soru: 'Teselsül nedir? Sebepler zinciri sonsuza kadar geriye gidebilir mi?',
  bolum: 'kelam',
  durum: 'incelemede',
  sira: 19,
  kisaCevap: 'Teselsül, sebeplerin geriye doğru hiç bitmeden uzayıp gitmesidir. Kelam âlimleri bunu imkânsız görür: Zincirdeki herkes varlığını bir öncekinden alıyorsa, ortada varlığı kendinden olan biri yok demektir. Öyleyse zincir, sebebe muhtaç olmayan ezelî bir varlıkta durur. “Allah\'ı kim yarattı?” sorusu da burada düşer. Delil güçlüdür ama tartışmasız değildir; “Her halka açıklandıysa zincir de açıklanmıştır” itirazını Teftâzânî de ciddiye alır.',
  gorsel: { tur: 'ozel', bilesen: 'Domino', ad: 'İlk taşı bekleyen domino', veri },
  dayanaklar: ['akil', 'ayet', 'hadis'],
  ayetler: [
    {
      ref: '52:35-36',
      asama: 'İki çıkmaz soru',
      ozet: 'Yaratıcısız mı var oldular, yoksa kendilerini mi yarattılar?',
      aciklama: p(
        'İbn Kesîr iki soruyu şöyle açar: Var eden olmadan mı var oldular, yoksa kendi kendilerini mi var ettiler? Ne o ne bu; onları Allah yarattı. Ayet uzun bir felsefe kurmaz, düşünen insanı iki çıkmazla yüz yüze bırakır.',
        '“Teselsül” kelimesi ayette geçmez; sonsuz zincir ihtimalini sonradan kelamcılar ekleyip tartışmıştır. Ayetin başındaki ifade için tefsirlerde başka anlamlar da vardır: “ana babasız” ve “boşuna, amaçsız”.',
      ),
      aciklamaAtiflari: a('ibnkesir-tur', 'kurtubi-tur', 'kurtubi-tur2', 'kurtubi-tur3'),
      inisOlayi: undefined,
    },
    {
      ref: '57:3',
      asama: 'Zincirin durduğu yer',
      ozet: 'Allah “el-Evvel”dir: O\'ndan önce hiçbir şey yoktur.',
      aciklama: 'Kurtubî, bu isimlerin anlamında farklı görüşler bulunduğunu, ama Hz. Peygamber\'in açıklamasının başka söze ihtiyaç bırakmadığını söyler. Müslim\'de geçen duaya göre “Evvel”, O\'ndan önce hiçbir şey olmaması demektir. Gazzâlî\'nin “kadîm” tanımı da budur: Varlığından önce yokluk bulunmayan.',
      aciklamaAtiflari: a('kurtubi-evvel', 'iktisad-kadim'),
    },
  ],
  adimlarBasligi: 'Delil: zincirden ilk sebebe nasıl varılır?',
  hukumAdimlari: [
    { metin: 'Yokken var olan şeyin bir sebebi vardır. Gazzâlî buna “hâdis” der. Yok olan bir şey, varlığını yokluğuna üstün getiren bir etken bulunmadıkça yok kalmaya devam eder. Dikkat: Cümle “Her şeyin sebebi vardır” değil, “Sonradan var olan her şeyin sebebi vardır” cümlesidir.', dayanak: 'akil', atiflar: a('iktisad-hadis', 'iktisad-muraccih') },
    { metin: 'Âlem sonradan var olmuştur; öyleyse onun da bir sebebi vardır. Bu öncül kendiliğinden belli değildir; Gazzâlî onu ayrıca ispatlamaya girişir.', dayanak: 'akil', atiflar: a('iktisad-kiyas') },
    { metin: 'Bu sebep de sonradan olsaydı o da başka bir sebebe muhtaç olurdu. Önümüzde iki yol kalır: Zincir ya sonsuza gider ya da öncesinde yokluk bulunmayan bir varlıkta durur. Gazzâlî birincinin imkânsız olduğunu söyler ve duran yere “âlemin yapıcısı” der.', dayanak: 'akil', atiflar: a('iktisad-teselsul') },
    { metin: 'Zincir neden sonsuza gidemez? Râzî zincirin toplamına bakar: Her halkası muhtaç olan bir toplam da muhtaçtır. Onu var eden ne kendisi ne de içindeki bir halka olabilir; çünkü o halka o zaman kendini de var etmiş olurdu. Geriye, bu muhtaçların dışında, varlığı zorunlu olan (vâcibü\'l-vücûd) kalır.', dayanak: 'akil', atiflar: a('razi-toplam', 'razi-harici') },
  ],
  bolumler: [
    {
      baslik: 'Önce bir şeker torbası düşün',
      katman: 'aciklama',
      metin: p(
        'Terim kitabı tanımı kısadır: Teselsül, birlikte var olan sonsuz şeylerin bir sıra içinde dizilmesidir. Kelime “silsile” (zincir) ile aynı köktendir. Zincir dönüp başa bağlanırsa, yani A B\'yi, B de A\'yı var ediyorsa buna teselsül değil “devir” denir.',
        'Çağdaş felsefede bunu anlatan güzel bir benzetme var. Komşundan şeker istedin; onda yokmuş, o da kendi komşusundan ödünç alıp sana verdi. O komşu da bir başkasından almış. Zincir bir yerde bitiyorsa şekerin kimden geldiği bellidir. Ama hiç bitmiyorsa, herkes yalnız ödünç alıp aktarmıştır; elindeki şeker kimseden çıkmamış gibidir. Kelamcının sorusu şu: Varlık da böyle ödünç alınıyorsa, onu ödünç almadan veren kim?',
      ),
      atiflar: a('tanim', 'taftazani-tanim', 'ger-borc'),
    },
    {
      baslik: 'Hadiste bu soru',
      katman: 'aciklama',
      metin: p(
        '“Rabbini kim yarattı?” sorusu yeni değildir; Hz. Peygamber insanın aklına bunun geleceğini haber vermiş ve “Orada dursun” demiştir. İbn Teymiyye, hadiste kastedilenin tam olarak yapanların zinciri, yani failin de faili olması fikri olduğunu söyler.',
        'Tûr sûresindeki sorunun bir insanı nasıl sarstığını da Cübeyr b. Mut‘im anlatır. İbn Kesîr\'e göre o sırada henüz Müslüman değildi ve bu ayeti işitmesi, sonradan İslam\'a girmesinin sebeplerinden biri oldu.',
      ),
      hadisler: ['rabbini-kim-yaratti-buhari-3276', 'tur-suresi-cubeyr-buhari-4854'],
      atiflar: a('teymiyye-hadis', 'ibnkesir-cubeyr'),
    },
    {
      baslik: 'Hikmet: “Orada dur” demek, düşünme demek mi?',
      katman: 'aciklama',
      metin: p(
        'Bu, delilden ayrı bir sorudur. Delil “Zincir neden durmalı?” der; burada ise “Hadisteki öğüt bana ne kazandırır?” diye soruyoruz.',
        'Nevevî\'nin aktardığına göre Mâzerî akla gelenleri ikiye ayırır. Bir dayanağı olmadan gelip geçen vesvese, üstünde durmadan savılır. Gerçek bir şüpheden doğup yerleşen soru ise ancak delille ve düşünerek giderilir. Yani hadis, soru soranı susturmaz; sonu gelmeyen bir kuruntunun içinde dönüp durmaktan korur.',
        'Aklına bu soru geldiyse bundan utanman gerekmez. Bu sayfa, sorunun ikinci türden olduğu durumlar için yazıldı.',
      ),
      atiflar: a('mazeri'),
    },
    {
      baslik: 'Bu delil nereye kadar götürür?',
      katman: 'aciklama',
      metin: p(
        'Delil tek başına “sebebi olmayan bir varlık vardır” sonucuna ulaştırır. Bu varlığın bir olduğu, bildiği, dilediği ve peygamber gönderdiği başka delillerin konusudur. Gazzâlî\'nin Tehâfüt\'te aktardığına göre filozoflar da bu ayrımı yapar: Sebebi olmayan bir varlığın bulunduğunda anlaşma vardır; ihtilaf onun nasıl olduğundadır.',
        'Çağdaş felsefe de aynı yere işaret eder: Delil sağlam olsa bile, ulaştığı varlığın dinin anlattığı Allah olduğunu göstermek ayrı bir iştir.',
      ),
      atiflar: a('tehafut-sifat', 'sep-hangi-tanri'),
    },
    {
      baslik: 'İki ayrı teselsül',
      katman: 'derin',
      metin: p(
        'Tartışmaların çoğu iki şeyin karışmasından çıkar. Birincisi yapanların zinciridir: Failin faili, onun da faili. İbn Teymiyye bunun imkânsızlığında akıl sahiplerinin birleştiğini söyler. (Bugünün felsefesinde ise bu zinciri mümkün görenler vardır; yani “herkes birleşti” sözü günümüz için geçerli değildir.)',
        'İkincisi olayların zinciridir: Bugünden önce dün, ondan önce evvelsi gün. Geçmişteki olayların bir başlangıcı olmak zorunda mı? İbn Teymiyye burada iki meşhur görüş bulunduğunu belirtir; hadis ehlinin önderlerinin bunu mümkün gördüğünü, birçok kelamcının ise reddettiğini söyler. Gazzâlî reddedenlerdendir: Sonsuz sayıda olay geçip bitmişse, bitmeyen bitmiş olur.',
        'Bu tartışmada bir hadis de konuşulur: “Allah vardı ve O\'ndan başka hiçbir şey yoktu.” Buhârî\'nin başka bir rivayetinde söz “O\'ndan önce hiçbir şey yoktu” şeklindedir. İbn Hacer ilk lafzın, başlangıçsız olaylar bulunduğu görüşüne açık bir cevap olduğunu söyler; bu görüşü İbn Teymiyye\'ye nispet edilen, yadırganmış meselelerden sayar ve onun ikinci lafzı tercih ettiğini aktarır.',
      ),
      hadisler: ['allah-vardi-buhari-3191'],
      atiflar: a('teymiyye-iki', 'iktisad-gecmis', 'ibnhacer-tevhid', 'ibnhacer-hudus', 'ger-bliss'),
    },
    {
      baslik: 'Eşleştirme delili (burhân-ı tatbîk) ve eleştirisi',
      katman: 'derin',
      metin: p(
        'Teftâzânî, sonlu olduğu ileri sürülen her konuda bu delile dayanıldığını söyler. Sonsuz zinciri al, ucundan bir halka eksilt, ikisini yan yana eşleştir. Her halkaya bir karşılık bulunursa parça bütüne eşit olur ki bu imkânsız sayılır. Bulunmazsa kısa zincir biter; ondan yalnız bir halka uzun olan da biter.',
        'Ardından itirazı kendisi yazar: Birebir eşleşme, eşitlikten olabileceği gibi sonsuzluktan da olabilir. Bugünkü matematik de böyle düşünür; sonsuz bir kümenin kendi parçasıyla eşleşebilmesi çelişki değil, sonsuzluğun özelliği sayılır. (1, 2, 3… sayılarını 2, 4, 6… ile teker teker eşleştirebilirsin.)',
        'Teftâzânî\'nin vardığı yer açık sözlüdür: Aklın toptan “Ya eşleşir ya eşleşmez” demesi yetiyorsa delil sayılara da uygulanır; yetmiyorsa sıralı varlıklarda bile tamamlanmaz. Terim sözlüğü yazarı Ahmednagarî de benzer bir delil için aynı türden bir itiraz kaydeder. Bu yüzden bu sayfadaki delil, sonsuzluğun tuhaflığına değil muhtaçlığa dayanıyor.',
      ),
      atiflar: a('taftazani-tatbik', 'taftazani-sonsuz', 'taftazani-hak', 'sep-cantor', 'tatbik-elestiri-dustur'),
    },
    {
      baslik: 'Kuantum olayları sebepsiz mi?',
      katman: 'derin',
      metin: p(
        'Atom altı dünyada bazı olayların ne zaman olacağı yalnız olasılıkla bilinebiliyor. Kimi felsefeciler bundan, “Sonradan olan her şeyin sebebi vardır” öncülünün en azından zayıfladığı sonucunu çıkarır.',
        'Delili savunan Craig ise bu olayların şartsız olmadığını söyler: Sonucu kesin belirlemeseler de gerekli şartlar yine vardır. Bu, “hiçlikten sebepsiz çıkma” ile aynı şey değildir. Karşı taraf da haklı bir soru sorar: Yalnız gerekli olan şartlara “sebep” demek yeterli mi? Tartışma sürüyor.',
      ),
      atiflar: a('sep-kuantum-itiraz', 'sep-kuantum'),
    },
  ],
  itirazlar: [
    {
      itiraz: 'Her şeyin bir sebebi varsa Allah\'ın da sebebi olmalı. Yoksa kuralı işine geldiği yerde bozmuş olursun.',
      cevap: p(
        'Bu itiraz “Her şeyin sebebi vardır” cümlesine karşı haklıdır; ama delil bu cümleyi kurmaz. Gazzâlî\'nin öncülü şudur: Yokken var olanın sebebi vardır. Öncesinde yokluk bulunmayan için “Onu kim var etti?” sorusu, “Bekârın eşi kim?” sorusu gibi boşa düşer.',
        'Cevabın sınırı: Bu, Allah\'ın var olduğunu ispatlamaz; yalnız delilin kendisiyle çelişmediğini gösterir. “Sebebe muhtaç olmayan neden evrenin kendisi değil?” sorusu ise üçüncü itirazdır.',
      ),
      atiflar: a('iktisad-hadis', 'iktisad-kadim'),
    },
    {
      itiraz: 'En güçlü itiraz: Her halkanın sebebini gösterdiysem geriye açıklanacak ne kaldı? “Bütün zincir”, zihnimin topladığı bir şeydir. Yirmi parçacığın her birinin sebebini söyledikten sonra bir de yirmisinin birden sebebini sormak anlamsızdır. (David Hume\'un itirazı)',
      cevap: p(
        'Bu itiraz kelam geleneğinde Hume\'dan yüzyıllar önce yazılmıştır. Teftâzânî, on adamın toplamının, adamların kendi sebepleri dışında bir sebebe muhtaç olmadığını hatırlatır ve bu itirazı orada cevapsız bırakır. Gazzâlî de filozoflara, parçalar için doğru olanın bütün için doğru olmak zorunda olmadığını söyler.',
        'Verilebilecek cevap şudur: “Bu neden var?” ile “Neden hiç yok değil de muhtaç varlıklar var?” iki ayrı sorudur. William Rowe\'un dediği gibi ilkini cevaplamak ikinciyi cevaplamaz. Şeker örneğinde de her komşu torbayı kimden aldığını söyler, ama şekerin nereden çıktığı yine açıklanmamış olur. Parça-bütün geçişi de her zaman hata değildir: Küçük tuğlalardan büyük duvar çıkar, ama tuğladan yapılan duvar yine tuğladır. Muhtaçlık ikinci türe benzer.',
        'Cevabın sınırı: “İkinci soruyu sormak zorunda değilim” diyen birini bu cevap mantıkla köşeye sıkıştırmaz. Thomas Oberle gibi çağdaş felsefeciler Hume\'un yanındadır. Ricki Bliss ise ortayı bulur: Tek tek şeyleri soruyorsan sonsuz zincir yeterlidir, neden bir şeylerin var olduğunu soruyorsan yetersizdir.',
      ),
      atiflar: a('hume-yirmi', 'taftazani-on', 'tehafut-toplam', 'sep-rowe', 'sep-terkip', 'sep-oberle', 'ger-bliss'),
    },
    {
      itiraz: 'Zincir bir yerde duracaksa neden evrende durmasın? Evren vardır, o kadar. Onun öylece var olmasını kabul etmek, Allah\'ın öylece var olmasını kabul etmekten neden daha zor olsun?',
      cevap: p(
        'Dikkat edersen bu itiraz sonsuz zinciri savunmaz; bir ilk varlık bulunduğunu kabul edip onun ne olduğunu tartışır. Gazzâlî\'nin aktardığı filozoflar da bunu söyler: Âlem kendi başına varsa, sebepsiz ilk varlık yine bulunmuş olur.',
        'Kelamcının cevabı, evrenin bu yere uygun olmadığıdır. Değişen, parçalardan oluşan, başka türlü de olabilecek bir şey varlığını kendinden alıyor görünmez. Gazzâlî bunu âlemin sonradan oluşuyla, Râzî “mümkün” oluşuyla temellendirir.',
        'Cevabın sınırı: Evrenin gerçekten sonradan ya da “başka türlü de olabilir” olduğu ayrıca gösterilmelidir; tartışmanın düğümü buradadır. Hume, maddenin bilmediğimiz bir zorunluluk taşıyabileceğini söyler; Russell evrenin açıklama istemediğini düşünür.',
      ),
      atiflar: a('tehafut-ilk', 'iktisad-kiyas', 'razi-harici', 'hume-evren', 'sep-russell', 'sep-kaba-olgu'),
    },
    {
      itiraz: 'Domino benzetmesi yanıltıyor. Zincir ezelden beri sürüyorsa “ilk taşı beklemek” diye bir şey yoktur; her taşın önünde zaten devrilmiş bir taş vardır. İlk yılı olmayan bir geçmiş neden mümkün olmasın?',
      cevap: p(
        'Zaman içindeki sıra için bu ciddi bir itirazdır ve Müslüman âlimler de bu noktada ayrılmıştır (Derin bölümünde “İki ayrı teselsül”). Gazzâlî bir adım daha atar: Başlangıçsız olaylar zincirini kabul eden, sonsuz sebepler zincirini de artık reddedemez.',
        'Delilin bundan daha az etkilenen biçimi zamana değil muhtaçlığa bakar. Zincir ezelî olsa bile, her halkası varlığını ödünç alıyorsa ödünç almayan bir kaynağa ihtiyaç sürer. Yani soru “Ne zaman başladı?” değil, “Neye dayanıyor?” sorusudur.',
        'Cevabın sınırı: Bu biçim de bir önceki itirazla, yani “Her halka açıklandıysa iş bitmiştir” diyenlerle hesaplaşmak zorundadır.',
      ),
      atiflar: a('sep-gecmis', 'teymiyye-iki', 'tehafut-sonuc', 'razi-toplam'),
    },
  ],
  tefsirler: [
    { mufessir: 'Fahreddin er-Râzî (ö. h. 606) · Mefâtîhu\'l-gayb', ozet: 'Tûr 35\'teki “bir şey olmadan” ifadesi için aktarılan anlamları sıralar: yaratıcısız, boşuna, ana babasız. Kendisi, topraktan ya da sudan yaratılmamış olmak gibi başka ihtimaller de ekler.', atiflar: a('razi-tur') },
    { mufessir: 'Kurtubî (ö. h. 671) · el-Câmi\' li-ahkâmi\'l-Kur\'ân', ozet: 'İbn Abbas\'tan “Onları yaratan ve ölçüp biçen bir Rab olmadan mı?” açıklamasını aktarır. İbn Atâ\'nın ve İbn Keysân\'ın farklı yorumlarını da verir.', atiflar: a('kurtubi-tur', 'kurtubi-tur3') },
    { mufessir: 'İbn Kesîr (ö. h. 774) · Tefsîru\'l-Kur\'âni\'l-azîm', ozet: 'Bu bölümün Allah\'ın Rab oluşunu ve yalnız O\'na kulluk edilmesi gerektiğini ispatladığını söyler; Cübeyr b. Mut‘im\'in hatırasını burada aktarır.', atiflar: a('ibnkesir-tur', 'ibnkesir-cubeyr') },
  ],
  gorusler: [
    { sahip: 'Gazzâlî (ö. h. 505)', gorus: 'el-İktisâd\'da delili âlemin sonradan oluşu üzerine kurar. Tehâfüt\'te ise, âlemi ezelî sayan filozofların sonsuz sebepler zincirini reddetme hakkı kalmadığını savunur. Hedefi delilin kendisi değil, filozofların tutarlılığıdır.', atiflar: a('iktisad-teselsul', 'tehafut-itiraz', 'tehafut-sonuc') },
    { sahip: 'Fahreddin er-Râzî (ö. h. 606)', gorus: 'Yolu imkândan geçer: Muhtaçların toplamı da muhtaçtır; onu var eden, bu toplamın dışında ve varlığı zorunlu olmalıdır.', atiflar: a('razi-toplam', 'razi-harici') },
    { sahip: 'İbn Teymiyye (ö. h. 728)', gorus: 'Yapanların sonsuz zincirini aklen açıkça bâtıl görür. Olayların art arda sonsuzca sürmesini ise ayrı tutar ve bunda görüş ayrılığı bulunduğunu söyler.', atiflar: a('teymiyye-iki', 'teymiyye-hadis') },
    { sahip: 'Teftâzânî (ö. h. 793)', gorus: 'Teselsülün bâtıl olduğunu söyler, delilleri sıralar ve onlara yöneltilen itirazları da yazar. Birinci delildeki “toplam da muhtaçtır” adımını ve eşleştirme delilini tartışmaya açık bırakır.', atiflar: a('taftazani-toplam', 'taftazani-on', 'taftazani-hak') },
    { sahip: 'David Hume (ö. 1776)', gorus: 'Diyaloglar\'ında delili Demea\'ya söyletir, Cleanthes\'e çürüttürür: Ezelî bir zincirin ilk sebebini sormak anlamsızdır, parçaları açıklamak bütünü açıklar, zorunlu varlık evrenin kendisi de olabilir.', atiflar: a('hume-yirmi', 'hume-ezeli', 'hume-evren') },
    { sahip: 'Bugünün felsefesi', gorus: 'Stanford Felsefe Ansiklopedisi, kelam geleneğinin bu delile katkısını anar ve lehte de aleyhte de her adımın ciddi biçimde tartışmalı olduğunu belirterek bitirir. “Delil çürütüldü” demek de “Herkesi ikna eder” demek de doğru olmaz.', atiflar: a('sep-kelam', 'sep-tartismali') },
  ],
  terimler: ['teselsul', 'devir', 'hadis-kelam', 'kadim', 'mumkin', 'vacibul-vucud', 'burhan-i-tatbik'],
  ilgili: ['duzen-ve-kaos', 'peygamberligin-delilleri', 'mucizeler'],
  etiketler: ['kelam', 'teselsül', 'ilk sebep', 'allah\'ın varlığı', 'felsefe'],
};
for (const ay of konu.ayetler) if (!ay.inisOlayi) delete ay.inisOlayi;

const kelime = konu.kisaCevap.split(/\s+/).length;
console.log('Özet', kelime, 'kelime');
if (kelime > 80) throw new Error(`Özet ${kelime} kelime`);
const yoksa = (liste) => Object.fromEntries(liste.filter(([yol]) => !existsSync(join(KOK, yol)) || process.argv.includes('--kendi')));
dosyalariYaz(KOK, {
  ...yoksa(Object.entries(kaynaklar).map(([id, k]) => [`src/content/kaynaklar/${id}.yaml`, yaz(k) + '\n'])),
  ...yoksa(hadisDosyalari),
  'src/content/konular/teselsul.md': `---\n${HNOT}${yaz(konu)}\n---\n`,
});
