// ZEKÂT KONUSUNU ÜRETEN BETİK. Türkçe metin burada; alıntı, yer ve adres alintilar.json / hadisler.json'dan gelir (topla.mjs üretir).
// DİKKAT: konu dosyasının ÜZERİNE YAZAR. Çalıştırmak için: node arastirma/zekat/uret.mjs --yaz
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { dosyalariYaz, temizle, yamlYaz as yaz } from '../../scripts/lib/icerik-yaz.mjs';

const BURASI = dirname(fileURLToPath(import.meta.url));
const KOK = join(BURASI, '..', '..');
const oku = (ad) => JSON.parse(readFileSync(join(BURASI, ad), 'utf8')).kayitlar;
const A = oku('alintilar.json'), H = oku('hadisler.json');
const bul = (l, id) => l.find((k) => k.id === id) ?? (() => { throw new Error('Kayıt yok: ' + id); })();
const at = (...idler) => idler.map((id) => { const k = bul(A, id); return { kaynak: k.eser, yer: k.cilt_sayfa, url: k.url, alinti: temizle(k.ozgun_metin), ...(k.dil === 'tr' && { alintiDili: 'tr' }) }; });
const ADLAR = { 'el-hidaye': 'el-Hidâye', 'bedaius-sanai': "Bedâi'u's-sanâi'", 'diyk-zekat-fetvalari': 'Din İşleri Yüksek Kurulu', 'diyk-zekat-sss': 'Din İşleri Yüksek Kurulu, Zekât kitapçığı' };
/** Görseldeki kısa kaynak: aynı kayıt sayfanın gövdesinde alıntısıyla da geçer. */
const kay = (id) => { const k = bul(A, id); return { ad: `${ADLAR[k.eser]}, ${k.cilt_sayfa}`, url: k.url }; };

const kaynaklar = {
  'diyk-zekat-fetvalari': { yazar: 'Din İşleri Yüksek Kurulu', eser: 'Zekât ve sadaka hakkındaki fetvalar', url: 'https://kurul.diyanet.gov.tr/tr/fetvalar/zekat-ve-sadaka/3ab3e3d9-e166-425c-957a-aeb000d961ee', tur: 'fikih', dil: 'tr' },
  'diyk-zekat-sss': { yazar: 'Din İşleri Yüksek Kurulu', eser: 'Zekât Sıkça Sorulanlar', baski: 'yayına hazırlayan M. Bülent Dadaş, Diyanet İşleri Başkanlığı, 2017 (PDF; sayfa numaraları bu PDF\'ye göre)', url: bul(A, 'kit-nisap').url, tur: 'fikih', dil: 'tr' },
  'hadislerle-islam': { yazar: 'Diyanet İşleri Başkanlığı', eser: 'Hadislerle İslâm, “Zekâta tabi mallar ve zekât nisabı” bölümü', baski: 'Diyanet\'in yayımladığı bölüm PDF\'si', url: bul(A, 'hi-esas').url, tur: 'diger', dil: 'tr' },
};

const BUH = "Buhârî'nin Sahîh'inde yer alır", SUL = 'Sultâniyye baskısı (Şâmile) numarası', ARN = 'Şuayb el-Arnaût neşri';
const hadisTanimi = {
  'muaz-zekat-buhari-1395': { ravi: 'Abdullah b. Abbas', sihhat: 'sahih', hukmuVeren: BUH, numaralandirma: SUL, ceviri: "Hz. Peygamber, Muâz'ı Yemen'e gönderdi ve şöyle dedi: “Onları, Allah'tan başka ilah olmadığına ve benim Allah'ın elçisi olduğuma şahitlik etmeye çağır. Buna uyarlarsa, Allah'ın onlara her gün ve gecede beş namazı farz kıldığını bildir. Buna da uyarlarsa, Allah'ın mallarında bir sadakayı (zekâtı) farz kıldığını bildir; bu, zenginlerinden alınır ve yoksullarına verilir.”" },
  'nisap-bes-ukiyye-buhari-1405': { ravi: 'Ebû Saîd el-Hudrî', sihhat: 'sahih', hukmuVeren: BUH, numaralandirma: SUL, digerKaynaklar: ['Buhârî 1447'], not: "Bir ukıyye kırk dirhemdir; beş ukıyye 200 dirhem eder (el-Hidâye, c. 1, s. 102).", ceviri: 'Beş ukıyyeden az gümüşte zekât yoktur. Beş deveden azında zekât yoktur. Beş veskten az üründe zekât yoktur.' },
  'ebu-bekir-zekat-mektubu-buhari-1454': { ravi: 'Enes b. Mâlik', sihhat: 'sahih', hukmuVeren: BUH, numaralandirma: SUL, not: 'Uzun bir mektuptur; deve ve koyun zekâtını anlatan orta bölümü burada kısaltılmıştır.', ceviri: "Hz. Ebû Bekir, Enes'i Bahreyn'e gönderirken ona şu yazıyı yazdı: “Rahmân ve Rahîm olan Allah'ın adıyla. Bu, Allah Resûlü'nün Müslümanlara farz kıldığı, Allah'ın da elçisine emrettiği zekât ölçüsüdür. Müslümanlardan kimden bu ölçüye göre istenirse versin; kimden bunun fazlası istenirse vermesin. […] Gümüşte onda birin dörtte biri vardır. Yalnız yüz doksan dirhem varsa bir şey gerekmez; sahibi kendisi isterse o başka.”" },
  'zekati-vermeyen-buhari-1403': { ravi: 'Ebû Hüreyre', sihhat: 'sahih', hukmuVeren: BUH, numaralandirma: SUL, ceviri: 'Allah kime mal verir de o malın zekâtını ödemezse, malı kıyamet günü karşısına başı tüysüz, iki benekli zehirli bir yılan suretinde çıkar ve boynuna dolanır. Sonra onu iki çenesinden yakalar ve der ki: “Ben senin malınım, ben senin hazinenim.”' },
  'sadaka-eksiltmez-muslim-2588': { ravi: 'Ebû Hüreyre', sihhat: 'sahih', hukmuVeren: "Müslim'in Sahîh'inde yer alır", numaralandirma: 'M. Fuâd Abdülbâkī numarası', ceviri: 'Sadaka hiçbir malı eksiltmez. Allah, affeden kulunun ancak şerefini artırır. Allah için alçak gönüllü olan kimseyi de Allah mutlaka yükseltir.' },
  'ticaret-mali-ebu-davud-1562': { ravi: 'Semüre b. Cündeb', sihhat: 'zayif', hukmuVeren: 'Şuayb el-Arnaût (Sünen tahkiki): isnadı zayıf', numaralandirma: ARN, not: "Arnaût, râvilerden birini zayıf, ikisini bilinmeyen sayar; İbn Abdülber'in isnadı hasen bulduğunu da aktarır. Aynı dipnotta Hz. Ömer'in ve İbn Ömer'in ticaret malından zekât alınacağına dair sözleri hasen ve sahih senetlerle verilir.", ceviri: 'Allah Resûlü, satmak için hazırladığımız mallardan zekât vermemizi emrederdi.' },
  'bilezik-zekati-ebu-davud-1563': { ravi: "Abdullah b. Amr b. Âs", sihhat: 'hasen', hukmuVeren: 'Şuayb el-Arnaût (Sünen tahkiki): isnadı hasen', numaralandirma: ARN, digerKaynaklar: ['Tirmizî 642', 'Ahmed b. Hanbel, Müsned 6667'], not: "Görüş ayrılığı vardır. Tirmizî, bu konuda Hz. Peygamber'den sahih bir şey gelmediğini söyler. Münzirî, Tirmizî'nin iki başka senedi kastetmiş olabileceğini, Ebû Dâvûd'un senedinde ise söz edilecek bir kusur bulunmadığını belirtir; İbnü'l-Kattân da bu senedi sahih saymıştır (Arnaût'un dipnotundan).", ceviri: "Bir kadın, yanında kızıyla Allah Resûlü'ne geldi. Kızının kolunda altından iki kalın bilezik vardı. Allah Resûlü ona “Bunun zekâtını veriyor musun?” diye sordu. Kadın “Hayır” dedi. “Allah'ın kıyamet günü sana bunların yerine ateşten iki bilezik takması hoşuna gider mi?” buyurdu. Bunun üzerine bilezikleri çıkarıp Hz. Peygamber'in önüne bıraktı; “Bunlar Allah ve Resûlü içindir” dedi." },
  'yirmi-dinar-havl-ebu-davud-1573': { ravi: 'Hz. Ali', sihhat: 'hasen', hukmuVeren: 'Şuayb el-Arnaût (Sünen tahkiki): isnadı hasen', numaralandirma: ARN, not: "Ebû Dâvûd, bazı râvilerin bu rivayeti Hz. Peygamber'in değil Hz. Ali'nin sözü olarak aktardığını belirtir. Dârekutnî iki rivayet yolunu da doğru sayar (Arnaût'un dipnotundan).", ceviri: 'İki yüz dirhemin olur ve üzerinden bir yıl geçerse onda beş dirhem zekât vardır. Yirmi dinarın oluncaya kadar altında sana bir şey gerekmez. Yirmi dinarın olur ve üzerinden bir yıl geçerse onda yarım dinar vardır. […] Üzerinden bir yıl geçmedikçe hiçbir malda zekât yoktur.' },
};
const hadisler = Object.fromEntries(Object.entries(hadisTanimi).map(([id, t]) => { const k = bul(H, id); return [id, { durum: 'incelemede', kaynak: k.eser, numara: k.numara, ...t, url: k.url, ceviriTuru: 'editor-meali', arapca: temizle(k.ozgun_metin) }]; }));

const konu = {
  baslik: 'Zekât hesabı',
  soru: 'Zekât kime düşer, ne kadar verilir?',
  bolum: 'ibadet', sira: 4, durum: 'incelemede',
  kisaCevap:
    "Zekât, malının içindeki yoksul payıdır; Kur'an onu namazla yan yana emreder. Temel ihtiyaçların ve borçların çıktıktan sonra elinde 24 ayar 80,18 gram altın değerinde para, altın, gümüş ya da ticaret malı varsa ve üzerinden bir kamerî yıl geçtiyse, kırkta birini (% 2,5) verirsin. Oturduğun ev, bindiğin araba, giydiğin elbise hesaba girmez. Hanefî mezhebine göre altın takılar girer. Zekât, başta yoksullar, ayette sayılan kimselere verilir.",
  gorsel: {
    tur: 'ozel', bilesen: 'ZekatHesabi', yer: 'ust', ad: 'Zekât hesaplayıcı',
    veri: {
      aciklama: 'Elindekileri ve borçlarını yaz; nisabın üstünde mi altında mı olduğunu ve vereceğin miktarı gör. Hesap Hanefî mezhebine ve Din İşleri Yüksek Kurulu\'nun nisap ölçüsüne göredir.',
      nisap: {
        altinGram: 80.18, gumusGram: 561, esas: 'altin',
        metin: 'Nisap, zekâtın başladığı zenginlik sınırıdır. Din İşleri Yüksek Kurulu para, ticaret malı, altın ve gümüş için 24 ayar 80,18 gram altının değerini esas alır.',
        kaynak: kay('para-kisa'),
      },
      oran: { pay: 1, payda: 40, metin: 'Kırkta bir, yani % 2,5: her 40 liranın 1 lirası.', kaynak: kay('bed-gumus-oran') },
      kalemler: [
        { kimlik: 'nakit', ad: 'Nakit ve banka', aciklama: 'Cebindeki, evdeki ve bankadaki paran; döviz de bugünkü karşılığıyla. Yıl içinde gelen maaştan elinde kalan da buraya girer.', kaynak: kay('maas') },
        { kimlik: 'altin', ad: 'Altın', aciklama: "Külçe, çeyrek, bilezik: Hanefî mezhebinde takı da dahildir. Gramını yaz, ayarını seç: hesap onu 24 ayar karşılığına çevirir (gram × ayar ÷ 24).", kaynak: kay('hid-taki') },
        { kimlik: 'gumus', ad: 'Gümüş', aciklama: 'Gümüş para, külçe, takı ve gümüş eşya. Altının ve paranın üstüne değeriyle eklenir.', kaynak: kay('hid-ekle') },
        { kimlik: 'ticaret-mali', ad: 'Ticaret malı', aciklama: 'Satmak için aldığın mal: dükkândaki stok, alıp satmak için tuttuğun ev ya da arsa. Bugünkü değerini, satınca kazanacağın kârı eklemeden yaz.', kaynak: kay('kit-ticaret') },
        { kimlik: 'alacak', ad: 'Alacaklar', aciklama: 'Borçlunun kabul ettiği, geri gelmesini beklediğin para. İnkâr edilen ya da umudunu kestiğin alacağı yazma.', kaynak: kay('kit-alacak') },
        { kimlik: 'borc', ad: 'Borçlar', aciklama: "Kişilere ve kurumlara olan borçlarından günü gelmiş olanlar ile bu zekât yılı içinde ödeyeceklerin. Uzun vadeli kredinin sonraki yıllara kalan taksitlerini Din İşleri Yüksek Kurulu düşürmez.", kaynak: kay('kit-borc') },
      ],
      haricler: { metin: 'Kullandığın temel ihtiyaçlar zekâta girmez, hesaba yazma.', maddeler: ['Oturduğun ev', 'Bindiğin araç', 'Giysiler', 'Ev eşyası', 'Okuduğun kitaplar', 'Mesleğinin alet ve makineleri'], kaynak: kay('hid-havaic') },
      sartlar: [
        { metin: 'Müslüman, akıllı ve ergenlik çağına girmiş biriyim.', kaynak: kay('hid-farz') },
        { metin: 'Bu mal bana ait ve temel ihtiyaçlarımdan fazla.', kaynak: kay('bed-havaic') },
        { metin: 'Yazdıklarım para, altın, gümüş, alacak ya da satmak için aldığım mal; yani artmaya elverişli.', kaynak: kay('bed-nami') },
        { metin: 'Nisaba ulaştığım günden bu yana bir kamerî yıl geçti ve bugün hâlâ nisabın üstündeyim.', kaynak: kay('kit-havl') },
      ],
      uyari: 'Bu bir hesap yardımcısıdır, fetva değildir. Şirket ortaklığı, tarım ürünü, hayvan ve karışık borç gibi durumlarda müftülüğe ya da 190 Diyanet Fetva Hattı\'na sor.',
    },
  },
  dayanaklar: ['ayet', 'hadis', 'icma'],
  ayetler: [
    { ref: '2:43', ozet: 'Namaz ve zekât yan yana emredilir.', aciklama: 'Zekâtın farz oluşunun ilk delili bu emirdir. Hanefî fıkhının temel kitapları el-Hidâye ve Bedâi, zekât bölümüne bu ayetle başlar.', aciklamaAtiflari: at('hid-farz') },
    { ref: '9:103', ozet: "Hz. Peygamber'e, mallardan sadaka alması emredilir.", aciklama: 'Ayet, alınan sadakanın vereni temizleyip arındırdığını da söyler. Kâsânî bu ayeti farz oluşun delilleri arasında sayar.', aciklamaAtiflari: at('bed-delil') },
    { ref: '70:24-25', ozet: 'Malda, isteyenin ve yoksun kalanın belirli bir hakkı vardır.', aciklama: 'Zekât bir lütuf gibi değil, yoksulun hakkı gibi anlatılır. Kâsânî, ayetteki “belirli hak” ifadesini zekât olarak açıklar.', aciklamaAtiflari: at('bed-delil') },
    { ref: '9:34', ozet: 'Altını ve gümüşü biriktirip Allah yolunda harcamayanlar uyarılır.', aciklama: 'Kâsânî, zekâtı ödenmeyen her malın bu ayetteki “biriktirilen hazine”ye girdiğini söyler. Zekâtı ödenen birikim bu uyarının dışındadır.', aciklamaAtiflari: at('bed-kenz') },
  ],
  hukumAdimlari: [
    { metin: "Kur'an zekâtı emreder: Bakara 43'te namazla birlikte, Tevbe 103'te alınmasını isteyerek.", dayanak: 'ayet', atiflar: at('bed-delil') },
    { metin: "Hz. Peygamber zekâtı İslam'ın beş esasından biri saydı ve Muâz'ı Yemen'e gönderirken amacını tek cümleyle özetledi: zenginden alınır, yoksula verilir.", dayanak: 'hadis', hadisler: ['bes-esas-buhari-8', 'muaz-zekat-buhari-1395'], atiflar: [] },
    { metin: 'Bütün ümmet zekâtın farz olduğunda birleşmiştir.', dayanak: 'icma', atiflar: at('bed-icma') },
    { metin: 'Sınırı ve oranı sünnet belirler: gümüşte 200 dirhem, altında 20 miskal; ikisinde de kırkta bir. İbnü\'l-Münzir bu ölçülerde icmâ bulunduğunu yazar; altında yalnız Hasan-ı Basrî\'nin farklı düşündüğünü not eder.', dayanak: 'hadis', hadisler: ['nisap-bes-ukiyye-buhari-1405', 'ebu-bekir-zekat-mektubu-buhari-1454', 'yirmi-dinar-havl-ebu-davud-1573'], atiflar: at('hid-gumus', 'hid-altin', 'bed-gumus-oran', 'icma-nisap') },
  ],
  bolumler: [
    {
      baslik: 'Nisap: sınır nerede başlar?',
      metin: "Zekât herkese değil, belli bir zenginliğe ulaşana düşer. Bu sınıra nisap denir. Hz. Peygamber'in koyduğu ölçü altında 20 miskal, gümüşte 200 dirhemdir. Diyanet'in hesabıyla 20 miskal altın 80,18 gram, 200 dirhem gümüş 561 gram eder.\n\nPeki elindeki para için hangisi geçerli? Din İşleri Yüksek Kurulu altını esas alır, çünkü gümüş çok değer kaybetmiştir. Paran, altının, gümüşün ve ticaret malın birlikte 24 ayar 80,18 gram altının değerine ulaşıyorsa nisabın üstündesin. Bunlar ayrı ayrı değil, toplanarak hesaplanır.",
      atiflar: at('kit-nisap', 'hi-gumus', 'para-kisa', 'hid-ekle'),
    },
    {
      baslik: 'Bir yıl geçmesi ne demek?',
      metin: 'Nisaba ulaştığın gün takvimin başlar. Üzerinden bir kamerî yıl, yani ayın hareketine göre on iki ay geçince bakarsın: hâlâ nisabın üstündeysen zekât düşer. Yılın ortasında paranın azalıp çoğalması, elinde hiç kalmadıkça, hesabı bozmaz; başı ve sonu önemlidir.\n\nYıl içinde gelen maaş, ikramiye ya da kazanç için ayrı takvim tutmazsın; eldeki malına eklenir ve birlikte hesaplanır. Ramazanı beklemek de gerekmez; kendi yılın dolunca verirsin, istersen dolmadan da verebilirsin.',
      hadisler: [],
      atiflar: at('hid-havl', 'icma-havl', 'hid-ikiuc', 'hid-mustefad', 'maas', 'kit-havl', 'kit-ramazan', 'hid-erken'),
    },
    {
      baslik: 'Neler hesaba girer, neler girmez?',
      metin: 'İki soru sor: Bu mal artmaya elverişli mi? Temel ihtiyacımdan fazla mı? Para, altın ve gümüş yaratılıştan değer taşıdığı için her durumda artıcı sayılır. Satmak için aldığın mal da öyledir.\n\nOturduğun ev, bindiğin araç, giysilerin, ev eşyan, kitapların ve mesleğinin aletleri girmez; bunlar hayatını sürdürmek içindir. Klasik kitaplarda bunlara havâic-i asliyye, yani temel ihtiyaçlar denir.\n\nBorcun da düşülür. Hz. Osman\'ın hutbesinde söylediği aktarılan yol şudur: malını borcunla karşılaştır, kalanın zekâtını ver. Alacağın ise, borçlu kabul ediyorsa senin malındır ve hesaba girer.',
      atiflar: at('bed-nami', 'bed-para', 'bed-havaic', 'hid-havaic', 'kit-havaic', 'hid-ticaret', 'icma-ticaret', 'kit-ticaret', 'hid-borc', 'bed-osman', 'kit-borc', 'hid-alacak', 'kit-alacak'),
    },
    {
      baslik: 'Kadının takısı da girer mi?',
      metin: "Hanefî mezhebine göre evet: altın ve gümüş, bilezik de olsa külçe de olsa nisaba ulaşınca zekâta tabidir. Dayanaklardan biri, Hz. Peygamber'in kızının kolunda altın bilezik gören kadına “Bunun zekâtını veriyor musun?” diye sormasıdır. Kâsânî'nin gerekçesi de açıktır: süs için ayrılan altın, sahibinin temel ihtiyacından fazlası olduğunu gösterir.\n\nBu yalnız altın ve gümüş içindir. Diğer maden ve taşlardan yapılmış takılar, ticaret için alınmadıkça girmez. Öteki mezheplerde takı konusunda hüküm farklıdır.",
      hadisler: ['bilezik-zekati-ebu-davud-1563'],
      atiflar: at('hid-taki', 'bed-taki', 'kit-taki', 'kit-taki-diger'),
    },
    {
      baslik: 'Kimlere verilir, kimlere verilmez?',
      metin: "Zekâtın yerini Kur'an kendisi belirler. Tevbe 60 sekiz sınıf sayar: yoksullar, düşkünler, zekât toplama görevlileri, kalpleri kazanılmak istenenler, kölelikten kurtulacaklar, borçlular, Allah yolunda olanlar ve yolda kalanlar. Hanefî mezhebine göre kalpleri kazanılmak istenenlerin payı, İslam güçlendikten sonra kalkmıştır. Zekâtını hepsine bölmen gerekmez, bir sınıfa verebilirsin; tek kişiye nisap kadar vermek de geçerlidir ama hoş görülmez. Ölçü şudur: temel ihtiyaçları dışında nisap miktarı malı olmayan kimse zekât alabilir.\n\nŞunlara verilmez: anne, baba, dede, nine; çocuklar ve torunlar; eş; nisap miktarı malı olan zengin; Müslüman olmayanlar (onlara zekât dışındaki sadakalar verilebilir). Kadının yoksul kocasına zekât vermesini Ebû Hanîfe geçerli saymaz, Ebû Yûsuf ile İmam Muhammed sayar. Bunların dışındaki yoksul akrabaya vermek ise akrabayı gözetmek demektir; Hanefî kaynaklar bunun için zekâtı başka şehre göndermeyi bile uygun görür.\n\nZekât yoksulun eline geçmeli, onun malı olmalıdır; buna temlik denir. Bu yüzden Hanefî mezhebinde cami yapımına ya da toplu yemeğe harcanan para zekât sayılmaz. Zekâtı hak sahibine ulaştıran güvenilir bir kuruma emanet edebilirsin. Verirken zekâta niyet etmen gerekir.",
      ayetler: ['9:60'],
      atiflar: at('hid-sekiz', 'hid-tek-sinif', 'kit-kime', 'hid-tek-kisi', 'hid-usul', 'hid-gayrimuslim', 'hid-akraba', 'hid-zengin', 'hid-cami', 'kit-temlik', 'kit-kurum', 'hid-niyet'),
    },
    {
      baslik: 'Para için altın mı, gümüş mü? Hanefî kaynaklar ve bugünkü uygulama',
      katman: 'derin',
      metin: "Ebû Hanîfe'den gelen bir rivayete göre ticaret malı, yoksul için hangisi daha yararlıysa onunla ölçülür. el-Hidâye bunu, malı nisaba ulaştıran ölçü diye açıklar. Mezhebin temel metni el-Asl'daki rivayete göre ise mal sahibi altın ile gümüş arasında seçim yapabilir. Ebû Yûsuf malın alındığı parayı, İmam Muhammed o yerde en çok kullanılan parayı esas alır.\n\nBugün gümüş nisabı altın nisabından çok daha düşük bir değere denk gelir. “Yoksula yararlı olan” ölçüsü gümüşü gösterir; o zaman daha çok kişi zekât verir. Din İşleri Yüksek Kurulu ise gümüş aşırı değer kaybettiği için artık yalnız altını ölçü alır. Bu sayfadaki hesap Kurul'un ölçüsüyledir; gümüş ölçüsünü geçen biri ihtiyatlı davranıp zekât vermek isterse klasik kaynaklarda dayanağı vardır.",
      atiflar: at('hid-enfa', 'bed-olcu', 'bed-ticaret', 'gumus', 'hi-esas'),
    },
    {
      baslik: '22 ayar altın kaç gramda nisaba ulaşır?',
      katman: 'derin',
      metin: "Klasik Hanefî yaklaşımda yarısından fazlası altın olan her alaşım altın sayılır ve ayarına bakılmadan toplam ağırlık 20 miskale ulaşınca zekât gerekir. Kurul bu görüşle hareket etmenin mümkün olduğunu söyler; kendi tercihi ise 2022'den beri açıkça 24 ayar değeridir: farklı ayardaki altınlar toplanır, değerleri 24 ayar 80,18 gramın değerine ulaşırsa zekât verilir.\n\nBasit hesapla 22 ayar altının 80,18 gram saf altına denk gelmesi için yaklaşık 87,5 gram olması gerekir. Diyanet'in 2017 tarihli kitapçığı daha ağırlık esaslı anlatır; bu sayfada yeni tarihli fetva esas alındı.",
      atiflar: at('altin-hanefi', 'altin-ayar', 'kit-ayar'),
    },
    {
      baslik: 'Borç konusundaki ayrıntı',
      katman: 'derin',
      metin: "Kâsânî'ye göre kişilerin isteyebileceği borç, günü gelmiş olsun olmasın, zekâtın hesabından düşülür. Mezhep içinde, ödemesi sonraya bırakılmış borcun düşülmeyeceğini söyleyenler de olmuştur. Bugün on, yirmi yıla yayılan krediler olduğu için Din İşleri Yüksek Kurulu yalnız o zekât yılında ödenmesi gereken borçların düşülmesini ister.",
      atiflar: at('bed-borc', 'kit-borc-vadeli', 'kit-borc'),
    },
    {
      baslik: 'Ticaret malının delili',
      katman: 'derin',
      metin: "Ticaret malından zekâtı doğrudan emreden rivayetin senedi zayıftır. Hüküm yalnız ona dayanmaz: İbnü'l-Münzir bu konuda icmâ bulunduğunu yazar, Kâsânî de âlimlerin genelinin görüşü olduğunu söyler. Zâhirîlerin karşı çıktığını ve hükmü yalnız metinde adı geçen mallarla sınırladığını da aktarır.",
      hadisler: ['ticaret-mali-ebu-davud-1562'],
      atiflar: at('icma-ticaret', 'bed-ticaret'),
    },
  ],
  hikmetler: [
    { baslik: 'Yoksulu ayağa kaldırır', metin: 'Kâsânî zekâtı zayıfa destek, darda kalana yetişme ve gücü olmayanı güçlendirme diye anlatır. Amaç yalnız karın doyurmak değil, insanın kendi ayakları üstünde durabilmesidir.', atiflar: at('bed-hikmet-zayif') },
    { baslik: 'Vereni cimrilikten arındırır', metin: "İnsanın mala düşkün olması tabiidir. Kâsânî'ye göre düzenli vermek nefsi cömertliğe alıştırır, ahlakı arındırır. Hz. Peygamber de sadakanın malı eksiltmediğini söyler.", hadisler: ['sadaka-eksiltmez-muslim-2588'], atiflar: at('bed-hikmet-nefs') },
    { baslik: 'Malın şükrüdür', metin: 'Beden nimetinin şükrü namaz ve oruçla, mal nimetinin şükrü zekâtla ödenir.', atiflar: at('bed-hikmet-sukur', 'bed-beden-sukru') },
    { baslik: 'Servetin dönmesini sağlar', metin: 'Din İşleri Yüksek Kurulu, toplumca üretilen değerin belli ellerde toplanmasını önlemeyi de zekâtın hikmetleri arasında sayar.', atiflar: at('hikmet-toplum') },
  ],
  itirazlar: [
    {
      itiraz: 'Zaten vergi veriyorum. Devlet o parayla yoksula da bakıyor; bir de zekât, aynı şeyi iki kez ödemek değil mi?',
      cevap: "İki ödeme birbirine benzer ama aynı yere gitmez. Vergi yola, orduya, maaşlara, yani senin de yararlandığın ortak hizmetlere harcanır. Zekâtın yeri ise Tevbe 60'ta sayılmıştır ve parayı yoksulun eline ulaştırmak esastır. Üstelik zekât bir ibadettir: niyetle verilir, kanun istediği için değil Allah için. Bu yüzden vergi zekâtın yerine geçmez. Haklı olduğun taraf da hesapta karşılığını bulur: vergi olarak ödediğin para artık elinde değildir ve onun zekâtı istenmez. Kalan malın nisabın altındaysa zekât da düşmez.",
      atiflar: at('kit-vergi', 'hid-niyet', 'hid-cami'),
    },
    {
      itiraz: 'Kırkta bir çok az; bununla yoksulluk mu biter? Ya da tersine: hiç kazanmadığım yıl bile birikimimden almak haksızlık değil mi?',
      cevap: "Oran bir taban, tavan değil: fazlasını vermek serbesttir ve güzeldir, ama kimse zorla fazlasını isteyemez. Hz. Ebû Bekir'in mektubu bunu açıkça yazar. Kırkta bir küçük görünse de yıllık gelirden değil, biriken servetin tamamından ve her yıl alınır. Çok görünüyorsa korunan tarafa bak: evin, araban, eşyan, işinin aletleri, bu yılki borcun ve nisabın altındaki birikimin hesaba girmez. Emek arttıkça oran da değişir: yağmurla sulanan üründe onda bir, masrafla sulananda yirmide bir alınır. Şunu da dürüstçe söyleyelim: sayının neden tam olarak kırkta bir olduğunu akılla ispatlayamayız. Kâsânî'nin dediği gibi, ibadetlerde miktarlar ancak vahiyle bilinir.",
      hadisler: ['ebu-bekir-zekat-mektubu-buhari-1454'],
      atiflar: at('kit-osur', 'bed-gumus-oran'),
    },
    {
      itiraz: "Kur'an'da ne kırkta bir var ne seksen gram altın. Bu sayılar sonradan mı konuldu?",
      cevap: "Sayılar gerçekten ayetlerde geçmez. Kur'an zekâtı emreder, kimlere verileceğini sayar ve Hz. Peygamber'e onu toplamasını söyler; ne kadar toplanacağını da o uygulamasıyla göstermiştir. Gümüşün nisabı ve kırkta bir oranı Buhârî'deki rivayetlerle gelir. Altının yirmi dinarı Buhârî'de değil, Ebû Dâvûd'da hasen sayılan bir rivayettedir; İbnü'l-Münzir bu ölçüde de âlimlerin birleştiğini aktarır. Gram karşılığı ise bugünkü hesaptır: eski ağırlık birimleri grama çevrilirken küçük farklar çıkabilir. Diyanet'in bir yayınında 80,18, bir başkasında yuvarlak 81 gram yazması bundandır.",
      hadisler: ['nisap-bes-ukiyye-buhari-1405'],
      atiflar: at('bed-altin', 'icma-nisap', 'kit-nisap', 'hi-81'),
    },
    {
      itiraz: 'Bileziğim artmıyor, kazanç da getirmiyor; takıyorum. Elbisemden zekât istenmiyorken ondan neden isteniyor?',
      cevap: "Bu itiraz ciddidir; Şâfiî'nin gerekçesi de budur: takı, giyilen elbise gibidir. Hanefîlerin cevabı, altının elbiseye benzemediğidir. Altın takılırken de değer saklar, istendiği an paraya döner; bu yüzden artmaya elverişli mal sayılır. Bilezik hadisi de bu yöndedir. Kâsânî'nin kendisi bile bazı hadis uzmanlarının bu konuda Hz. Peygamber'den sahih bir şey gelmediğini söylediğini, sahâbenin de farklı düşündüğünü aktarır. Yani burada kesin bir icmâ yok, delilli bir tercih var; bu sayfa Hanefî tercihini anlatıyor.",
      atiflar: at('hid-taki', 'bed-taki', 'bed-taki-karsi'),
    },
  ],
  mezhepler: [],
  terimler: ['zekat', 'nisap', 'havl', 'havaic-i asliyye', 'nami-mal', 'temlik', 'ziynet', 'ticaret-mali', 'miskal', 'dirhem', 'ukiyye', 'muellefe-i-kulub', 'osur', 'icma'].map((t) => t.replace(' ', '-')),
  ilgili: ['otuz-iki-farz', 'kandiller-ve-ozel-gunler', 'faiz'],
  etiketler: ['zekât', 'nisap', 'altın', 'sadaka', 'ibadet'],
};
const uyariHadis = { baslik: 'Verilmezse ne olur?', katman: 'derin', metin: "Buhârî'deki bir rivayet, zekâtı ödenmeyen malın kıyamet günü sahibinin boynuna dolanacağını anlatır. Tevbe 34'teki uyarının hadisteki karşılığıdır. Birikim yapmak yasak değildir; uyarı, yoksulun payını içinde tutan birikim içindir.", hadisler: ['zekati-vermeyen-buhari-1403'], atiflar: at('bed-kenz') };
konu.bolumler.push(uyariHadis);

const kelime = konu.kisaCevap.split(/\s+/).length;
if (kelime > 80) throw new Error('Özet uzun: ' + kelime);
console.log('özet', kelime, 'kelime');
const NOT = '# Bu içerik İNCELEMEDEDİR. Kaynaklarıyla karşılaştırılıp onaylanmadan "durum: onayli" yapılmamalıdır.\n';
dosyalariYaz(KOK, {
  ...Object.fromEntries(Object.entries(kaynaklar).filter(([id]) => !existsSync(join(KOK, `src/content/kaynaklar/${id}.yaml`))).map(([id, k]) => [`src/content/kaynaklar/${id}.yaml`, yaz(k, 0) + '\n'])),
  'src/content/konular/zekat.md': `---\n${NOT}${yaz(konu, 0)}\n---\n`,
  ...Object.fromEntries(Object.entries(hadisler).map(([id, h]) => [`src/content/hadisler/${id}.yaml`, NOT + yaz(h, 0) + '\n'])),
});
