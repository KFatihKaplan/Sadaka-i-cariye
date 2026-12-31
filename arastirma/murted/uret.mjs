// MÜRTED KONUSUNU ÜRETEN BETİK
// Türkçe metin burada yazılıdır; alıntı, yer ve adres kaynaklar.json'dan gelir (üreten: ayikla.mjs).
// Çalıştırmak için: node arastirma/murted/uret.mjs --yaz  (yalnız kendi konu dosyasını yeniden yazar)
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
  return { kaynak: k.eser, yer: k.cilt_sayfa, url: k.url, alinti: temizle(k.ozgun_metin), ...(k.dil && k.dil !== 'ar' && { alintiDili: k.dil }) };
});
const P = (...p) => p.join(' ¶ ');
const u = (ad, id) => ({ ad, url: bul(id).url });

const kaynaklar = {
  'el-mebsut': { yazar: 'Serahsî', vefat: 'h. 483', eser: 'el-Mebsût', baski: "Matbaatü's-Saâde, Mısır (tıpkıbasım Dârü'l-Ma'rife, Beyrut), 31 cilt", url: 'https://shamela.ws/book/5423', tur: 'fikih' },
  'fethul-kadir': { yazar: "İbnü'l-Hümâm", vefat: 'h. 861', eser: "Fethu'l-kadîr (el-Hidâye şerhi)", baski: 'Mustafa el-Bâbî el-Halebî, Mısır, 1. baskı, 1389/1970', url: 'https://shamela.ws/book/21744', tur: 'fikih' },
  'el-umm': { yazar: 'Şâfiî', vefat: 'h. 204', eser: 'el-Ümm', baski: "Dârü'l-Fikr, Beyrut, 2. baskı, 1403/1983, 8 cilt", url: 'https://shamela.ws/book/1655', tur: 'fikih' },
  'es-sarimul-meslul': { yazar: 'İbn Teymiyye', vefat: 'h. 728', eser: "es-Sârimü'l-meslûl alâ şâtimi'r-Resûl", baski: 'thk. M. Muhyiddin Abdülhamîd, el-Haresü’l-Vatanî es-Suûdî', url: 'https://shamela.ws/book/7344', tur: 'fikih' },
  'musannef-abdurrezzak': { yazar: "Abdürrezzâk es-San'ânî", eser: 'el-Musannef', baski: "Dârü't-Te'sîl, 2. baskı, 1437/2013, 10 cilt", url: 'https://shamela.ws/book/84', tur: 'hadis' },
  'karadavi-ridde': { yazar: 'Yûsuf el-Karadâvî (IslamOnline aktarımı)', eser: 'er-Ridde ve ukûbetü’l-mürted', url: bul('karadavi-cumhur').url, tur: 'fikih', dil: 'ar' },
  'ince-irtidat-tubitak': { yazar: 'İrfan İnce', eser: 'İrtidat (TÜBİTAK Ansiklopedi maddesi)', baski: 'Habertürk aktarımı, 27 Şubat 2026', url: bul('ince-bugun').url, tur: 'diger', dil: 'tr' },
  'irmakli-irtidat-2021': { yazar: 'Mustafa Irmaklı', eser: 'Kelam İlmi Açısından İrtidat Konusunun Değerlendirilmesi', baski: 'Darülhadis İslami Araştırmalar Dergisi, sy. 1, Aralık 2021', url: bul('irmakli-sonuc').url, tur: 'kelam', dil: 'tr' },
};

const SULT = 'Yaygın (Fethu’l-Bârî) numarası; metin Sultâniyye baskısından';
const ARN = 'Yaygın numara; metin Arnaût tahkikinden';
const hadis = (kayit, t) => ({ durum: 'incelemede', ...t, url: bul(kayit).url, ceviriTuru: 'editor-meali', ceviri: t.ceviri, arapca: temizle(bul(kayit).ozgun_metin) });
const BUH = { kaynak: 'buhari', numaralandirma: SULT, sihhat: 'sahih', hukmuVeren: "Buhârî'nin Sahîh'inde yer alır" };
const hadisler = {
  'dinini-degistiren-buhari-6922': hadis('buhari-6922', { ...BUH, numara: '6922', ravi: 'İbn Abbas (İkrime yoluyla)', digerKaynaklar: ['Buhârî 3017'],
    ceviri: 'Hz. Ali’ye bazı zındıklar (Müslüman görünüp inkârını gizleyenler) getirildi, o da onları yaktı. Haber İbn Abbas’a ulaşınca şöyle dedi: “Ben olsaydım yakmazdım; çünkü Resûlullah (s.a.v.) bunu yasakladı. Ama onları öldürürdüm; çünkü Resûlullah (s.a.v.) ‘Kim dinini değiştirirse onu öldürün’ buyurdu.”' }),
  'uc-sey-disinda-buhari-6878': hadis('buhari-6878', { ...BUH, numara: '6878', ravi: 'Abdullah b. Mes’ûd', digerKaynaklar: ['Müslim 1676'],
    ceviri: 'Allah’tan başka ilah olmadığına ve benim Allah’ın elçisi olduğuma şahitlik eden bir Müslümanın kanı ancak şu üç şeyden biriyle helal olur: cana karşılık can, evliyken zina eden ve dinden çıkıp topluluğu terk eden.' }),
  'savasa-cikan-ebu-davud-4353': hadis('ebu-davud-4353', { kaynak: 'ebu-davud', numara: '4353', numaralandirma: ARN, ravi: 'Hz. Âişe', sihhat: 'belirtilmemis',
    hukmuVeren: 'Şuayb el-Arnaût: İbn Mes’ûd hadisinin lafzıyla sahih; bu senedin râvileri güvenilir, ama “savaşarak çıkan” ifadesini İbrahim b. Tahmân tek başına, alışılmadık biçimde aktarmıştır',
    ceviri: 'Allah’tan başka ilah olmadığına ve Muhammed’in Allah’ın elçisi olduğuna şahitlik eden bir Müslümanın kanı ancak üç şeyden biriyle helal olur: evlendikten sonra zina eden recmedilir; Allah’a ve Resulüne savaş açarak çıkan öldürülür, asılır veya bulunduğu yerden sürülür; ya da bir cana kıyan, buna karşılık öldürülür.' }),
  'savasta-kadin-cocuk-buhari-3015': hadis('buhari-3015', { ...BUH, numara: '3015', ravi: 'Abdullah b. Ömer',
    ceviri: 'Resûlullah’ın (s.a.v.) seferlerinden birinde öldürülmüş bir kadın bulundu. Bunun üzerine Resûlullah (s.a.v.) kadınların ve çocukların öldürülmesini yasakladı.' }),
  'bedevi-biat-buhari-1883': hadis('buhari-1883', { ...BUH, numara: '1883', ravi: 'Câbir b. Abdullah', digerKaynaklar: ['Buhârî 7209', 'Buhârî 7211'],
    not: 'Bedevînin İslam’dan mı, yoksa Medine’ye hicretten mi vazgeçmek istediği tartışmalıdır (Fethu’l-Bârî 4/97, 13/200).',
    ceviri: 'Bir bedevî Peygamber’e (s.a.v.) gelip Müslüman olmak üzere biat etti. Ertesi gün ateşi çıkmış hâlde geldi ve “Biatımı geri ver” dedi. Peygamber bunu üç kez reddetti. Sonra şöyle buyurdu: “Medine körük gibidir; kirini atar, temizi parlar.”' }),
  'muaz-ebu-musa-buhari-6923': hadis('buhari-6923', { ...BUH, numara: '6923', ravi: 'Ebû Mûsâ el-Eş’arî', digerKaynaklar: ['Ebû Dâvûd 4354-4357'],
    not: 'Uzun rivayetin son bölümüdür. Ebû Dâvûd 4356’da adamın yirmi gece kadar İslam’a davet edildiği eklenir.',
    ceviri: 'Ardından Muâz b. Cebel (Yemen’e) geldi. Ebû Mûsâ ona bir minder uzatıp “İn” dedi. Muâz, yanında bağlı bir adam gördü ve “Bu nedir?” diye sordu. Ebû Mûsâ “Yahudiydi, Müslüman oldu, sonra Yahudiliğe döndü” dedi ve “Otur” diye ekledi. Muâz üç kez “O öldürülmedikçe oturmam. Bu, Allah’ın ve Resulünün hükmüdür” dedi. Emir verildi ve adam öldürüldü.' }),
  'hristiyanliga-donen-katip-buhari-3617': hadis('buhari-3617', { ...BUH, numara: '3617', ravi: 'Enes b. Mâlik',
    not: 'Rivayetin ilk bölümüdür. Devamında, kabrinin onu üst üste dışarı attığı ve kavminin onun Müslümanlardan kaçtığını söylediği anlatılır.',
    ceviri: 'Hristiyan bir adam vardı. Müslüman oldu, Bakara ve Âl-i İmrân sûrelerini okudu; Peygamber (s.a.v.) için yazı yazardı. Sonra yeniden Hristiyan oldu. “Muhammed, benim kendisi için yazdığımdan başkasını bilmez” derdi. Derken Allah onu öldürdü.' }),
  'ibn-ebi-serh-ebu-davud-4358': hadis('ebu-davud-4358', { kaynak: 'ebu-davud', numara: '4358', numaralandirma: ARN, ravi: 'İbn Abbas', sihhat: 'sahih', hukmuVeren: 'Şuayb el-Arnaût: başka yollarla desteklendiği için sahih (sahih li-gayrihî); bu isnadı hasen',
    ceviri: 'Abdullah b. Sa’d b. Ebî Serh, Resûlullah (s.a.v.) için yazı yazardı. Şeytan onun ayağını kaydırdı ve kâfirlere katıldı. Resûlullah (s.a.v.) Mekke’nin fethedildiği gün onun öldürülmesini emretti. Osman b. Affân onun için güvence istedi, Resûlullah (s.a.v.) da ona güvence verdi.' }),
};

const konu = {
  baslik: 'Mürted öldürülür mü?',
  soru: 'Dinden dönen (mürted) öldürülür mü?',
  bolum: 'sorular',
  durum: 'incelemede',
  sira: 8,
  kisaCevap: 'Hiç Müslüman olmamış biri, ateist de olsa başka dinden de olsa, mürted değildir; bu hüküm onunla ilgili değildir. Kur’an dinden dönen için dünyada bir ceza bildirmez ve dinde zorlama olmadığını söyler. Hiç kimse kendi başına ceza veremez. Hanefîlere göre inkârın karşılığı ahirettedir; dünyadaki ceza savaş tehlikesiyle ilgilidir. Eski Ezher şeyhi Şeltût ve Mısır Dârü’l-İftâsı cezayı inanç değiştirmeye değil, savaşa ve ihanete bağlar. Klasik dört mezhep ise dönüp çağrıya rağmen direnen erkek için ölüm hükmü vermiştir; delilleri ve şartları aşağıdadır.',
  gorsel: {
    tur: 'ozel', bilesen: 'MurtedGorusKartlari', ad: 'Görüş kartları',
    veri: {
      baslik: 'Aynı soru, dört ayrı cevap',
      aciklama: 'Âlimler bu cezayı aynı gerekçeye bağlamaz. Bir soru seç; her görüşün ona ne dediğini yan yana gör. Kartlar üstünlük ya da çoğunluk sırasıyla dizilmemiştir; çoğunluk görüşü kartın üstünde belirtilir.',
      sorular: [
        { id: 'gerekce', etiket: 'Gerekçe ne?' },
        { id: 'baris', etiket: 'Kimseyle savaşmıyorsa?' },
        { id: 'kadin', etiket: 'Kadın dönerse?' },
        { id: 'erkek', etiket: 'Erkek dönerse?' },
      ],
      kartlar: [
        { sahip: 'Hanefîler', donem: 'Klasik', cevaplar: {
          gerekce: { kisa: 'Savaş tehlikesi', metin: 'İnkârın karşılığı ahirettedir. Dünyadaki ceza, savaşın zararını önlemek içindir.', kaynak: u('Serahsî, 10/110', 'mebsut-ahiret') },
          erkek: { kisa: 'Ölüm cezası', metin: 'Önce İslam’a çağrılır, şüphesi varsa giderilir. Süre isterse üç gün verilir.', kaynak: u('Serahsî, 10/98', 'mebsut-erkek') },
          kadin: { kisa: 'Öldürülmez, hapsedilir', metin: 'Savaşan biri sayılmaz. Ama Müslüman oluncaya veya ölünceye kadar hapsedilir.', kaynak: u('Kâsânî, 7/135', 'kasani-kadin') },
          baris: { kisa: 'Erkekte hüküm yine geçerli', metin: 'Dönüşünde direnen erkek, savaşan gibi görülür. Savaşamayacak durumdakiler için mezhep içinde iki görüş vardır.', kaynak: u('Serahsî, 10/110-111', 'mebsut-ozurlu') },
        } },
        { sahip: 'Cezayı savaş ve ihanetle açıklayanlar', donem: 'Çağdaş: Şeltût, Mısır Dârü’l-İftâsı', cevaplar: {
          gerekce: { kisa: 'Saldırı ve ihanet', metin: 'Şeltût’a göre inkâr tek başına kanı helal kılmaz; saldırganlık kılar.', kaynak: u('Mısır Dârü’l-İftâsı', 'ifta-seltut') },
          erkek: { kisa: 'Yalnız dönmek yetmez', metin: 'Dârü’l-İftâ’ya göre ceza, topluluğu bölen ek bir eylem içindi; vatana ihanete benzer.', kaynak: u('Mısır Dârü’l-İftâsı', 'ifta-sonuc') },
          kadin: { kisa: 'Ayrıca belirtilmez', metin: 'Okuduğumuz metin kadın ve erkek için ayrı hüküm vermez; ölçü eylemdir.', kaynak: u('Mısır Dârü’l-İftâsı', 'ifta-sonuc') },
          baris: { kisa: 'Ceza sebebi oluşmaz', metin: 'Ceza inanca değil saldırıya bağlandığı için bu açıklamadan böyle bir sonuç çıkar.', kaynak: u('Mısır Dârü’l-İftâsı', 'ifta-seltut') },
        } },
        { sahip: 'Mâlikî, Şâfiî ve Hanbelîler', donem: 'Klasik çoğunluk', cevaplar: {
          gerekce: { kisa: 'Dinden dönmenin kendisi', metin: '“Dinini değiştireni öldürün” hadisini genel anlamıyla alırlar.', kaynak: u('İbn Kudâme, 9/3', 'mugni-icma') },
          erkek: { kisa: 'Ölüm cezası', metin: 'Çoğuna göre önce üç gün tövbeye çağrılır; dönerse ceza düşer.', kaynak: u('İbn Kudâme, 9/4', 'mugni-istitabe') },
          kadin: { kisa: 'Ölüm cezası', metin: 'Hadisteki “kim” sözünün kadını da kapsadığını söylerler.', kaynak: u('Şâfiî, 6/181', 'umm-kadin') },
          baris: { kisa: 'Hüküm değişmez', metin: 'İbn Rüşd, savaşa girmeden yakalanan erkek için de öldürme hükmünde birleşildiğini aktarır.', kaynak: u('İbn Rüşd, 4/242', 'bidaye-ittifak') },
        } },
        { sahip: 'İbrâhim en-Nehaî ve Süfyân es-Sevrî', donem: 'Erken dönem', cevaplar: {
          gerekce: { kisa: 'Rivayette belirtilmez', metin: 'Bize ulaşan kısa söz, bir gerekçe saymaz.', kaynak: u('Abdürrezzâk, 9/344', 'abdurrezzak-nehai') },
          erkek: { kisa: 'Sürekli tövbeye çağrılır', metin: 'İbn Kudâme bunun hiç öldürmemek demek olduğunu söyler ve karşı çıkar. İbn Hacer ise sözü tekrar tekrar dönenlerle sınırlar.', kaynak: u('İbn Kudâme, 9/6', 'mugni-nehai') },
          kadin: { kisa: 'Sevrî: öldürülmez', metin: 'Kurtubî Sevrî’den böyle aktarır. İbn Kudâme ise Nehaî’yi, kadının da öldürüleceğini söyleyenler arasında sayar.', kaynak: u('Kurtubî, 3/48', 'kurtubi-kadin') },
          baris: { kisa: 'Ayrıca belirtilmez', metin: 'Rivayet, savaşan ile savaşmayanı ayırmaz.', kaynak: u('Abdürrezzâk, 9/344', 'abdurrezzak-nehai') },
        } },
      ],
      disinda: {
        baslik: 'Bu soru kimin hakkında değil?',
        maddeler: [
          { ad: 'Hiç Müslüman olmamış ateist', metin: 'Dönmek için önce girmiş olmak gerekir.', kaynak: u('İbn Kudâme, 9/3', 'mugni-tanim') },
          { ad: 'Baskıyla söyletilen kişi', metin: 'Kalbi imanla dolu olanın zorla söylediği söz sayılmaz.', kaynak: u('Kâsânî, 7/134', 'kasani-ikrah') },
          { ad: 'Aklı başında olmayan kişi', metin: 'Akıl hastasının veya baygının sözüne hüküm bağlanmaz.', kaynak: u('İbn Kudâme, 9/4', 'mugni-akil') },
        ],
      },
    },
  },
  dayanaklar: ['ayet', 'hadis', 'icma', 'akil'],
  etiketler: ['mürted', 'irtidat', 'inanç özgürlüğü', 'ceza', 'fıkıh'],
  terimler: ['murted', 'irtidat', 'istitabe', 'had', 'tazir', 'zindik', 'icma'],
  ilgili: ['mezhepler', 'hadis-cesitleri', 'peygamberligin-delilleri'],
  // Şablon sırası sabittir: ayetler → bölümler → hikmet → itirazlar. Klasik deliller bu yüzden
  // hukumAdimlari'nda değil, son açıklama bölümünde durur (yoksa bütün bölümlerin önüne geçerdi).
  ayetler: [
    { ref: '2:256', asama: 'Zorlama', ozet: 'Dinde zorlama olmadığını söyler.',
      aciklama: 'Bugünkü tartışmanın merkezindeki ayet budur. İbn Kesîr şöyle açıklar: kimseyi İslam’a girmeye zorlamayın; çünkü onun delilleri apaçıktır, zorlamaya ihtiyacı yoktur. Mısır Dârü’l-İftâsı bu ayeti, inanç özgürlüğü konusunda Müslümanların anayasası diye anar. Şeltût da birçok ayetin görünen anlamının dinde zorlamayı reddettiğini yazar. Ayetin kapsamı hakkındaki klasik görüşler Derin katmanındadır.',
      aciklamaAtiflari: a('ibn-kesir-2-256', 'ifta-anayasa', 'ifta-seltut') },
    { ref: '2:217', asama: 'Ahiretteki sonuç', ozet: 'Dininden dönüp inkâr üzere ölenin amellerinin boşa gideceğini bildirir.',
      aciklama: 'Ayet, insanları dininden döndürmek için savaşanlardan söz ettikten sonra sözü dönen kişiye getirir. Andığı sonuç amellerin boşa gitmesi ve ateştir; bir dünya cezası saymaz. Irmaklı, dinden dönmeyle ilgili ayetlerin ister tek tek ister birlikte okunsun dünyevî bir cezadan söz etmediğine dikkat çeker. Reşîd Rızâ da açıkça yazar: Kur’an’da mürtedin öldürülmesine dair bir hüküm yoktur. Ölüm hükmünü savunan İbn Kudâme de konuyu bu ayetle açar, hükmü ise ardından getirdiği hadise dayandırır.',
      aciklamaAtiflari: a('irmakli-ayet', 'menar-4-90') },
    { ref: '3:86-89', asama: 'Açık kapı', ozet: 'İmandan sonra inkâra dönenleri kınar, tövbe edip düzelenleri ayırır.',
      aciklama: 'Ayetler önce ağır konuşur, sonra kapıyı açar: tövbe edip hâlini düzelten bağışlanır. Dinden dönen birinin geri gelebileceği burada açıkça görülür.',
      aciklamaAtiflari: a('taberi-3-86'),
      inisOlayi: { metin: 'Taberî’nin İbn Abbas’tan aktardığına göre Ensar’dan bir adam Müslüman olmuş, sonra dönüp müşriklere katılmıştı. Pişman olunca kavmine haber yolladı: “Resûlullah’a sorun, benim için tövbe var mı?” Bu ayetler indi, adam da yeniden Müslüman oldu.', not: 'Taberî’nin aktardığı tek açıklama bu değildir; ayetlerin başka kimseler hakkında indiğini söyleyenler de vardır.', hadisler: [], atiflar: a('taberi-3-86') } },
  ],
  hikmetBasligi: "Âlimler bu hükmü nasıl açıkladı?",
  hikmetNotu: "Aşağıdakiler, hükmü açıklayan âlimlerin gerekçelerinin aktarımıdır; sitenin kendi savunması değildir. Görüş ayrılıkları bu sayfanın diğer bölümlerinde yer alır.",
  hikmetler: [
    { baslik: 'Topluluğun güvenliği', metin: 'Hanefîler cezanın amacını savaşın zararını önlemek diye anlatır. Reşîd Rızâ da Hz. Ebû Bekir döneminde dinden dönenlerin, anlaşması olmayan herkese karşı savaşır hâle geldiğini yazar. Irmaklı da o dönemde din değiştirmenin yalnız inançla ilgili kalmadığını, kişinin toplumunu ve safını da değiştirdiğini hatırlatır.', atiflar: a('ibn-humam-gerekce', 'menar-ridde', 'irmakli-saf') },
    { baslik: 'Kamu düzeni', metin: 'Mısır Dârü’l-İftâsı, bu metinlerin İslam’dan çıkmaktan çok İslam’a karşı ayaklanmayı hedeflediğini, bunun da her hukukta suç sayılan vatana ihanete benzediğini söyler.', atiflar: a('ifta-ihanet') },
    { baslik: 'Şüpheye zaman tanımak', metin: 'Hz. Ömer’in, dinden dönen bir adamın hemen öldürüldüğünü duyunca “Keşke onu üç gün tutup doyursaydınız, tövbeye çağırsaydınız” dediği ve yapılandan razı olmadığını söylediği aktarılır. Kâsânî bunun sebebini şöyle açıklar: kişi bir şüphe yüzünden dönmüş olabilir, şüphe bu sürede çözülebilir.', atiflar: a('mugni-omer', 'kasani-omer-suphe', 'hidaye-suphe') },
  ],
  itirazlar: [
    { itiraz: 'Kur’an “dinde zorlama yoktur” diyor. Dinden çıkanı ölümle korkutmak zorlamanın ta kendisi değil mi?',
      cevap: P('Şeltût bu soruya açık bir cevap verir: birçok ayetin görünen anlamı dinde zorlamayı reddeder; inkâr tek başına kanı helal kılmaz, helal kılan Müslümanlara savaş açmak ve saldırmaktır. Bu okuyuşta ayet ile ceza çatışmaz, çünkü ceza inancı değil saldırıyı hedefler. Hanefîlerin “inkârın karşılığı ahirettedir” ilkesi de aynı kapıyı aralar.', 'Klasik müfessirler ayeti başka bir yoldan açıklar. İbn Kesîr onu İslam’a giriş üzerinden okur: kimse Müslüman olmaya zorlanmaz. Bu okuyuşta, giren kişinin çıkışı ayrı bir mesele olarak kalır.', 'Cevabın sınırı: “ceza yalnız savaş içindir” açıklaması klasik çoğunluğun görüşü değildir; “ayet yalnız girişle ilgilidir” açıklaması da inanmadığı hâlde korkudan Müslüman görünen insan sorununu çözmez; iki tarafın da cevaplaması gereken bir soru kalır.'),
      atiflar: a('ifta-seltut', 'mebsut-ahiret', 'ibn-kesir-2-256') },
    { itiraz: '“Savaş ve ihanet” açıklaması modern dünyaya hoş görünmek için sonradan uydurulmuş olmasın? Hadis açık, icma da var.',
      cevap: P('Gerekçe yeni değildir; klasik kitapların içindedir. Hicrî 483’te vefat eden Serahsî, öldürmenin savaş sebebiyle olduğunu açıkça yazar. İbnü’l-Hümâm da cezanın “inkârın karşılığı değil, savaş zararını önlemek için” olması gerektiğini söyler.', 'Ebû Dâvûd’da üçüncü kişiyi “Allah’a ve Resulüne savaş açarak çıkan” diye anlatan bir rivayet de vardır. Fakat Arnaût bu ifadeyi tek bir râvinin alışılmadık aktarımı sayar. Bu yüzden tek başına kesin delil gibi sunulamaz.', 'Cevabın sınırı: aynı Hanefîler eline silah almamış erkeği de savaşan saydı ve öldürüleceğini söyledi; açtığımız klasik kitaplar “fiilen savaşmıyorsa ceza yoktur” diye bir şart yazmaz, bu sonuca, onların gerekçesinden yola çıkan bugünkü âlimler varmıştır.'),
      hadisler: ['savasa-cikan-ebu-davud-4353'], atiflar: a('mebsut-savas', 'ibn-humam-gerekce', 'ebu-davud-4353-hukum') },
    { itiraz: 'Hz. Peygamber’in kimseyi yalnız dinden döndü diye öldürtmediği söyleniyor. Peki Muâz’ın “Bu, Allah’ın ve Resulünün hükmüdür” sözü ve İbn Ebî Serh için verilen ölüm emri ne olacak?',
      cevap: P('İbn Ebî Serh örneği tespiti bozmaz. İbn Teymiyye, hakkındaki emrin sebebini dönmesine iftirayı da eklemesiyle açıklar; Hz. Osman güvence isteyince Hz. Peygamber ona güvence vermiştir. İnce’nin tespiti de bu ayrıma dayanır: ağır biçimde cezalandırılanlar, İslam’dan ayrılıp Müslümanların canına, malına ve birliğine büyük zarar verenlerdir.', 'Muâz rivayeti ise sahihtir ve klasik çoğunluğun delillerindendir; gizlenecek bir şey değildir. Muâz, dinden dönen bir adam için ölümün “Allah’ın ve Resulünün hükmü” olduğunu söyler ve hüküm Yemen’de uygulanır. Ebû Dâvûd’daki rivayete göre adam önce yirmi gece kadar İslam’a çağrılmıştır.', 'Cevabın sınırı: destekleyen örnekler de tartışmasız değildir (bazı âlimlere göre bedevî İslam’dan değil hicretten vazgeçmek istemişti; kâtibin de Müslümanlardan kaçtığı anlatılır); bu yüzden “hiç olmadı” sözü güçlü bir tespittir, ama tek başına tartışmayı bitirmez.'),
      hadisler: ['muaz-ebu-musa-buhari-6923'],
      atiflar: a('ibn-teymiyye-ikili', 'ince-peygamber', 'ebu-davud-4356', 'ibn-hacer-bedevi') },
  ],
  bolumler: [
    { baslik: 'Kim mürted sayılır, kim sayılmaz?', ayetler: ['16:106'], metin: P('Mürted, İslam’ı kabul ettikten sonra bilerek ve isteyerek ondan dönen kişidir. Kelimenin kendisi “geri dönen” demektir. Bu yüzden hiç Müslüman olmamış bir ateist, Hristiyan ya da Budist mürted değildir; bu sayfadaki hüküm onunla ilgili değildir. İbn Kudâme de baştan beri inanmayan kişiyi ayırır: o, kendi inancı üzere bırakılır ve ondan vazgeçmesi için dövülmez, hapsedilmez.', 'Aklından sorular geçiren, şüpheyle boğuşan kişi de mürted değildir. Kâsânî’nin tarifinde dinden dönme, inkâr sözünü açıkça söylemektir. Soru sormak dönmek değildir.', 'Baskı altında söylenen söz de sayılmaz: kalbi imanla dolu olduğu hâlde zorla inkâr sözü söyletilen kişi dinden dönmüş olmaz. İbn Kesîr, canını kurtarmak için böyle konuşmanın caiz olduğunda âlimlerin birleştiğini belirtir. Akıl hastasının, baygının ya da uyuyanın sözüne de hüküm bağlanmaz; İbn Kudâme bunda görüş ayrılığı olmadığını yazar.', 'Müslüman bir ailede doğup sonra inanmadığını söyleyen kişinin durumu klasik kitaplarda ayrıca ele alınır, çünkü çocuk ana babasına bağlı olarak Müslüman sayılır. Kâsânî, ergenlikten sonra kendi diliyle hiç iman ikrarı yapmamış birinin öldürülmeyeceğini söyler: onda gerçek bir “dönme” yoktur. Kâsânî bu kişi için ölüm değil hapis öngörür.'), atiflar: a('mugni-tanim', 'mugni-asli', 'kasani-tanim', 'kasani-ikrah', 'ibn-kesir-16-106', 'mugni-akil', 'kasani-aile', 'kasani-aile-hapis') },
    { baslik: 'Hz. Peygamber döneminde ne oldu?', metin: P('TÜBİTAK Ansiklopedi’nin “İrtidat” maddesinde İrfan İnce şunu yazar: Hz. Peygamber’in sağlığında, İslam’dan ayrıldığını ilan edip Müslümanların canına, malına ve birliğine büyük zarar verenler ağır biçimde cezalandırılmıştır; ama “sadece dinden döndüğü için bir insanın cezalandırıldığına dair örnek bulunmamaktadır”.', 'Kaynaklardaki olaylar bu tespitle uyumludur. Âl-i İmrân 86-89’un iniş rivayetindeki adam dönmüş, pişman olmuş ve yeniden Müslüman olmuştur. Müslüman olmak üzere biat eden bir bedevî ertesi gün biatını geri istemiş, sonra Medine’den çıkıp gitmiştir; Mısır Dârü’l-İftâsı bu olayı aktarır ve “onu öldürmedi” der. Hz. Peygamber’e kâtiplik yapıp sonra Hristiyanlığa dönen adamın öldürtüldüğü de anlatılmaz.', 'Dârü’l-İftâ başka örnekler de sayar: Hz. Peygamber, Abdullah b. Übey’i ve kendisine ağır sözler söylediği haber verilen başka kimseleri öldürtmedi. Kuruma göre bu sözler, söyleyeni kesin olarak dinden çıkaran sözlerdi.', 'Ölüm emri verilen kişilerde ise dönmenin yanında başka suçlar vardı. İbn Teymiyye bunları tek tek sayar: Hz. Peygamber dinden dönen bir grubun tövbesini kabul etmiş; öldürülmesini emrettikleri ise dönmelerine bir Müslümanı öldürmeyi, mal almayı, hakareti ya da iftirayı ekleyen kimseler olmuştur. Mekke’nin fethedildiği gün hakkında emir çıkan İbn Ebî Serh bunlardan biridir; Hz. Osman onun için güvence isteyince Hz. Peygamber ona güvence vermiştir. Dârü’l-İftâ bu listeyi, cezanın yalnız dönmek için olmadığına delil gösterir. İbn Teymiyye’nin kendi hükmü farklıdır; Derin katmanında anlatılır.', 'Karşı delil olarak gösterilen Muâz b. Cebel rivayeti aşağıda, “İtirazlar ve cevaplar” bölümündedir.'),
      hadisler: ['bedevi-biat-buhari-1883', 'hristiyanliga-donen-katip-buhari-3617', 'ibn-ebi-serh-ebu-davud-4358'],
      atiflar: a('ince-peygamber', 'taberi-3-86', 'ifta-bedevi', 'ifta-ubey', 'ifta-sozler', 'ibn-teymiyye-ikili', 'ifta-sonuc') },
    { baslik: 'Buna kim karar verebilir?', metin: P('Hiç kimse kendi başına karar veremez: ne bir kişi, ne bir aile, ne bir grup. İbn Kudâme, âlimlerin geneline göre bu işin yalnız devlet başkanına ait olduğunu yazar. Karadâvî de sıradan insanların başkasını dinden çıkmış ilan edip ceza vermeye kalkmasını can, mal ve namus için büyük bir tehlike sayar.', 'İbnü’l-Hümâm, yöneticinin izni olmadan davranan kişinin cezalandırılacağını yazar. Bugün böyle bir eylemin adı cinayettir.'), atiflar: a('mugni-imam', 'karadavi-ferd', 'ibn-humam-izinsiz') },
    { baslik: 'Hanefî ilkesi: inkârın karşılığı ahirettedir', metin: P('Hanefî âlimler şu ilkeyi koydu: din değiştirmek çok büyük bir günahtır, fakat kul ile Rabbi arasındadır; karşılığı ahirete bırakılmıştır. Dünyadaki cezalar insanların yararını korumak içindir. Öyleyse burada öldürmenin sebebi inkâr değil, savaşı önlemektir. Bunu hicrî 483’te vefat eden Serahsî yazar. İbnü’l-Hümâm da aynı şeyi söyler: ceza “inkârın karşılığı değil, savaş zararını önlemek için” olmalıdır; inkârın karşılığı Allah katında bundan çok daha büyüktür.', 'Hanefîler bu ilkeye dayanarak kadını ayrı tuttu: kadın öldürülmez. Dayanakları, savaşta kadınların öldürülmesini yasaklayan hadistir. Kâsânî de açıkça yazar: öldürme, dinden dönmenin ayrılmaz sonucu değildir.', 'Dönüşünde direnen erkeği ise savaşan saydılar ve onun hakkındaki hükmü korudular; ayrıntısı Derin katmanındadır.'),
      hadisler: ['savasta-kadin-cocuk-buhari-3015'], atiflar: a('mebsut-ahiret', 'mebsut-savas', 'ibn-humam-gerekce', 'mebsut-kadin', 'kasani-lazim') },
    { baslik: 'Bugün âlimler ve kurumlar ne diyor?', ayetler: ['4:89-90'], metin: P('Eski Ezher şeyhi Mahmûd Şeltût’a göre inkâr tek başına kanı helal kılmaz; helal kılan, Müslümanlara savaş açmak ve saldırmaktır.', 'Mısır Dârü’l-İftâsı aynı yoldan gider: mürted yalnız döndüğü için değil, topluluğu bölen ek bir eylem yüzünden cezalandırılmıştır. Kuruma göre ilgili metinler İslam’dan çıkmaktan çok İslam’a karşı ayaklanmayı hedefler; bu da her hukukun suç saydığı vatana ihanete benzer. Kurum sözünü şöyle bağlar: mürtedin öldürülmesi bugün yaşanan hayatta uygulanmamaktadır ve kaynaklardaki varlığı düşünce ve inanç özgürlüğüne karşı bir ceza değildir.', 'Din İşleri Yüksek Kurulu üyesi Mustafa Irmaklı da makalesinde aynı yöne varır: ölüm cezası inkârın yanında bozgunculuğun sonucu olarak uygulanmıştır; etkili olan, dini terk etmekten öte Müslümanlara karşı savaşmak gibi sebeplerdir. Yûsuf el-Karadâvî klasik çoğunluk görüşünü korur; ama başkalarını dinden dönmeye çağırmayan kişi için, Hz. Ömer’den ve Nehaî’den gelen, öldürmeyi gerektirmeyen görüşün alınabileceğini söyler.', 'Bu okuyuşa Kur’an’dan da dayanak gösterilir. Nisâ 89-90 bir savaş ortamını anlatır: ilk ayet düşman safındakilere karşı çok sert konuşur, ikincisi savaşmayan ve barış öneren kimselere dokunulmamasını ister. Kimlerden söz edildiği tartışmalıdır. Reşîd Rızâ, bunların dinden dönenler olduğunu söyleyenlere göre ayetten şu hükmün çıktığını yazar: barış içinde yaşayan, savaşmayan mürtedler öldürülmez.', 'Bu, bütün âlimlerin görüşü değildir: İnce’nin belirttiği gibi konu hâlâ tartışılır ve klasik görüşü savunan geniş kesimler vardır. Onların delilleri hemen aşağıdadır.'),
      atiflar: a('ifta-seltut', 'ifta-sonuc', 'ifta-ihanet', 'ifta-uygulama', 'irmakli-sonuc', 'karadavi-cumhur', 'karadavi-ayrim', 'karadavi-alinabilir', 'menar-4-90', 'ince-bugun') },
    { baslik: 'Delil: klasik hükme nasıl varıldı?', metin: P('Dört mezhebin klasik hükmünün asıl dayanağı “Kim dinini değiştirirse onu öldürün” hadisidir. Çoğunluk bu sözü genel anlamıyla, dinden dönen herkes hakkında aldı.', 'İkinci dayanak, bir Müslümanın canına ancak üç durumda dokunulabileceğini söyleyen hadistir. Üçüncü durum “dinden çıkıp topluluğu terk eden”dir. İbn Hacer’e göre “topluluğu terk etmek” ayrı bir şart değil, dinden dönmenin açıklamasıdır. Çağdaş yazarların bir kısmı ise tam da bu ifadede bir ayrılma ve karşı safa geçme anlamı görür.', 'İbn Kudâme, dört halifeden ve başka sahâbîlerden gelen haberlere dayanarak öldürme hükmünde görüş birliği olduğunu yazar. İbn Dakîkul‘îd bu birliği erkekle sınırlar; kadın hakkında ayrılık vardır.', 'Bu hüküm klasik kitaplarda da şartlara bağlıdır. Kişinin aklı başında olması ve sözü baskı altında söylememiş olması gerekir. İbn Kudâme’nin aktardığına göre âlimlerin çoğu, üç gün tövbeye çağrılmadan kimsenin öldürülmeyeceğini söyler. Kişi dönerse hüküm kalkar; İbn Teymiyye’nin ifadesiyle kanını helal kılan sebep ortadan kalkmış olur. Uygulama yetkisi de yalnız devlet başkanındadır.'),
      hadisler: ['dinini-degistiren-buhari-6922', 'uc-sey-disinda-buhari-6878'],
      atiflar: a('mugni-icma', 'ibn-hacer-cemaat', 'ifta-ihanet', 'ibn-dakik', 'mugni-akil', 'kasani-ikrah', 'mugni-istitabe', 'ibn-teymiyye-mucerred', 'mugni-imam') },
    { baslik: 'Hanefî görüşünü doğru anlamak', katman: 'derin', metin: P('Hanefîlerin kadını öldürmemesi, onu serbest bırakmaları anlamına gelmez. Kâsânî, kadının Müslüman oluncaya ya da ölünceye kadar hapsedileceğini yazar; Kerhî’nin buna dayak eklediğini de aktarır. Görüşü bugünkü inanç özgürlüğüyle aynı saymak doğru olmaz.', 'Erkekte gerekçe hükmü değiştirmez: Serahsî’ye göre inkârda direnen erkek, bu direnişiyle Müslümanlara karşı savaşan sayılır ve savaşı önlemek için öldürülür.', 'Gerekçenin nasıl işlediği ise dikkat çekicidir. İbnü’l-Hümâm’a göre savaşa yön veren ve çevresi olan bir kadın öldürülür; ama dinden döndüğü için değil, bozgunculuk yaptığı için. Savaşamayacak durumdaki yaşlı ve hasta erkekler hakkında da mezhep içinde iki görüş vardır; birine göre onlar da öldürülmez. Kâsânî bir cümleyle özetler: öldürme, dinden dönmenin ayrılmaz sonucu değildir.'), atiflar: a('kasani-kadin', 'mebsut-savas', 'ibn-humam-kadin', 'mebsut-ozurlu', 'kasani-lazim') },
    { baslik: 'Hz. Ömer’den gelen farklı bir rivayet', katman: 'derin', metin: P('Abdürrezzâk’ın Musannef’inde Enes şöyle anlatır: Bekir b. Vâil kabilesinden altı kişi dinden dönmüş, müşriklere katılmıştı. Hz. Ömer onları sorunca Enes, öldürülmekten başka yolları olmadığını söyledi. Hz. Ömer ise onları sağ ele geçirmeyi çok isteyeceğini belirtti: “Çıktıkları kapıdan yeniden girmelerini önerirdim. Kabul ederlerse ne âlâ, etmezlerse onları hapsederdim.”', 'Mısır Dârü’l-İftâsı bu rivayetten şu sonucu çıkarır: Hz. Ömer, dönüp Müslümanlarla savaştıkları hâlde onların baştan öldürülmesini uygun görmemiş; tövbeye çağrılmalarını, olmazsa hapsedilmelerini uygun görmüştür. Karadâvî de Hz. Ömer’den gelen bu görüşün alınabileceğini söyler. Açtığımız sayfalarda rivayetin sıhhati hakkında bir âlimin hükmünü bulamadık: [KAYNAK GEREKLİ].'), atiflar: a('abdurrezzak-omer', 'ifta-omer', 'karadavi-alinabilir') },
    { baslik: 'İzinsiz davranan kişi hakkında eski metinler', katman: 'derin', metin: 'Bazı eski metinler, yöneticinin izni olmadan davranan kişiye kısas (cana karşılık can) gerekmediğini söyler. Bu bir izin değildir: aynı kitaplar o kişinin yönetici tarafından cezalandırılacağını da yazar.', atiflar: a('ibn-humam-izinsiz') },
    { baslik: 'Metinleri seçerek okumamak', katman: 'derin', metin: P('İki taraf da bazen sevmediği cümleyi atlar. İbn Teymiyye sık sık “yalın dönme ile saldırılı dönmeyi ayırdı” diye anılır. Bu doğrudur. Ama o, bu ayrımı tövbenin cezayı düşürüp düşürmeyeceği için yapar. Yalın dönen kişinin de dönüşünde direndiği sürece öldürüleceğini söyler.', '“Kur’an’da ceza yok” derken de şunu bilmek gerekir: Serahsî, öldürme hükmünün aslı olarak Fetih 16’yı gösterir; ardından bu ayetin mürtedler hakkında olduğunun söylendiğini aktarır.', 'Öte yandan “icma var, konu kapandı” demek de tartışmayı eksik anlatır. Nehaî ve Sevrî’den gelen “sürekli tövbeye çağrılır” sözü, kadın hakkındaki ayrılık ve Hanefîlerin gerekçesi klasik kaynakların içindedir. İbn Abbas’ın kadın hakkındaki görüşü bile farklı aktarılır: Hanefîler ondan “öldürülmez” sözünü, İbn Hacer ise “öldürülür” sözünü nakleder.'), atiflar: a('ibn-teymiyye-ikili', 'ibn-teymiyye-mucerred', 'mebsut-ayet', 'abdurrezzak-nehai', 'ibn-abbas-kadin-hanefi', 'ibn-abbas-kadin-hacer') },
  ],
  tefsirler: [
    { mufessir: "Taberî (ö. h. 310) · Câmiu'l-beyân", ozet: 'Bakara 256’nın hükmünün kaldırıldığı görüşünü benimsemez. Ayetin Yahudiler, Hristiyanlar ve Mecûsîler gibi, cizye (vergi) karşılığında kendi dininde kalması kabul edilen topluluklar hakkında olduğunu söyler.', atiflar: a('taberi-2-256') },
    { mufessir: "Kurtubî (ö. h. 671) · el-Câmi' li-ahkâmi'l-Kur'ân", ozet: 'Bakara 256 hakkında altı ayrı görüş sayar; bunlardan biri ayetin hükmünün kaldırıldığıdır. Bakara 217’nin altında tövbeye çağrı, süre ve kadın mürted hakkındaki ayrılıkları sıralar. Kadının öldürülmeyeceği görüşünü Sevrî, Ebû Hanîfe, Atâ ve Hasan’dan aktarır; kendisi ise kadını da kapsayan görüşü daha doğru bulur.', atiflar: a('kurtubi-2-256', 'kurtubi-istitabe', 'kurtubi-kadin', 'kurtubi-tercih') },
    { mufessir: "İbn Kesîr (ö. h. 774) · Tefsîru'l-Kur'âni'l-azîm", ozet: 'İslam’ın delilleri açık olduğu için kimsenin ona girmeye zorlanmasına gerek olmadığını söyler; yani Bakara 256’yı “giriş” üzerinden açıklar. Nisâ 137’yi, iman edip dönen, sonra yeniden iman edip yine dönen ve bu hâl üzere ölen kimse diye açıklar.', atiflar: a('ibn-kesir-2-256', 'ibn-kesir-4-137') },
    { mufessir: "Muhammed Abduh ve Reşîd Rızâ · Tefsîrü'l-Menâr", ozet: 'Nisâ 90’dan, dinden dönüp barış içinde yaşayanın öldürülmeyeceği sonucunun çıkarılabileceğini ve Kur’an’da mürtedin öldürülmesine dair açık bir hüküm bulunmadığını yazar. Sahih hadisin ve çoğunluğun ise öldürme yönünde olduğunu gizlemez.', atiflar: a('menar-4-90', 'menar-hadis') },
  ],
  gorusAyriligi: { metin: 'Dört mezhep, dinden dönen ve çağrıya rağmen direnen erkek hakkında ölüm hükmünde birleşir. Kadının durumunda, tövbeye çağrının zorunlu olup olmadığında, süresinde ve cezanın gerekçesinde ayrılırlar. İnce’nin belirttiği gibi, özellikle 19. yüzyılın sonundan beri cezanın bugün geçerli olup olmadığı da tartışılır; klasik görüşü savunan geniş kesimler de vardır. Bu sayfa görüşleri sahipleriyle aktarır, aralarında hüküm vermez.', atiflar: a('bidaye-ittifak', 'mugni-istitabe', 'ince-bugun') },
  mezhepler: [
    { mezhep: 'hanefi', gorus: 'Erkek önce İslam’a çağrılır; dönmezse öldürülür. Süre isterse üç gün tanınır. Kadın öldürülmez, Müslüman oluncaya kadar hapsedilir. Gerekçe savaşın önlenmesidir.', atiflar: a('mebsut-erkek', 'mebsut-savas', 'kasani-kadin') },
    { mezhep: 'maliki', gorus: 'İbn Rüşd’ün aktardığına göre erkek de kadın da öldürülür. Mâlik, Hz. Ömer’den gelen habere dayanarak önce tövbeye çağırmayı şart koşar.', atiflar: a('bidaye-ittifak', 'bidaye-istitabe') },
    { mezhep: 'safii', gorus: 'Şâfiî, Hanefîlere cevap verirken kadının da “dinini değiştireni öldürün” hadisinin kapsamında olduğunu savunur. Tövbeye çağrının gerekliliği ve süresi hakkında ondan iki görüş aktarılır.', atiflar: a('umm-kadin', 'mugni-istitabe') },
    { mezhep: 'hanbeli', gorus: 'Erkek ve kadın aynı hükme bağlıdır. Üç gün tövbeye çağrılır; dönmezse öldürülür. İbn Kudâme bunun bir had cezası değil, inkâr sebebiyle uygulanan bir hüküm olduğunu söyler ve uygulamayı yalnız devlet başkanına bırakır.', atiflar: a('mugni-kadin', 'mugni-istitabe', 'mugni-kufur', 'mugni-imam') },
  ],
  gorusler: [
    { sahip: 'İbrâhim en-Nehaî (tâbiîn) ve Süfyân es-Sevrî', gorus: 'Nehaî’den “sürekli tövbeye çağrılır” sözü gelir; Süfyân da “biz bunu benimseriz” der. İbn Hacer bu sözü tekrar tekrar dönen kişiyle sınırlar. İbn Kudâme sünnete ve icmaa aykırı bulur.', atiflar: a('abdurrezzak-nehai', 'ibn-hacer-nehai', 'mugni-nehai') },
    { sahip: 'Mahmûd Şeltût (eski Ezher şeyhi)', gorus: 'Meseleye bakışın değişebileceğini söyler. Gerekçesi şudur: birçok âlime göre had (sabit) cezaları mütevâtir olmayan haberle kurulamaz; ayrıca inkârın tek başına kanı helal kılmadığı, bunu Müslümanlara savaş açmanın ve saldırmanın yaptığı da göz önündedir. Sözünü Mısır Dârü’l-İftâsı’nın aktarımından aldık.', atiflar: a('ifta-seltut') },
    { sahip: 'Mısır Dârü’l-İftâsı', gorus: 'Cezanın yalnız dinden dönmek için değil, topluluğu bölen ek bir eylem için olduğunu söyler ve onu vatana ihanete benzetir.', atiflar: a('ifta-sonuc', 'ifta-ihanet') },
    { sahip: 'Yûsuf el-Karadâvî', gorus: 'Klasik çoğunluk görüşünü korur, ama bir ayrım önerir: başkalarını dinden dönmeye çağıran ile çağırmayan bir tutulmamalıdır. İkincisi için Hz. Ömer’den ve Nehaî’den gelen, öldürmeyi gerektirmeyen görüş alınabilir.', atiflar: a('karadavi-cumhur', 'karadavi-ayrim', 'karadavi-alinabilir') },
    { sahip: 'Mustafa Irmaklı (Din İşleri Yüksek Kurulu üyesi; kişisel makalesi)', gorus: 'Ölüm cezasının inkârın yanında bozgunculuğun sonucu olarak uygulandığını, Müslümanlara karşı savaşmak gibi sebeplerin etkili olduğunu savunur. Bu bir makaledir, kurulun resmî kararı değildir; böyle bir karara aramalarımızda ulaşamadık.', atiflar: a('irmakli-sonuc') },
  ],
};

const NOT = '# Bu içerik İNCELEMEDEDİR. Kaynaklarıyla karşılaştırılıp onaylanmadan "durum: onayli" yapılmamalıdır.\n';
const PARA = (yaml) => yaml.split('\n').map((s) => {
  const g = /^\s*/.exec(s)[0];
  return s.includes('¶') ? s.split(/\s*¶\s*/).map((p) => (p.trim() ? g + p.trim() : '')).join('\n\n\n') : s;
}).join('\n');
const dosyalar = { 'src/content/konular/murted.md': `---\n${NOT}${PARA(yaz(konu))}\n---\n` };
for (const [id, k] of Object.entries(kaynaklar)) { const y = `src/content/kaynaklar/${id}.yaml`; if (!existsSync(join(KOK, y))) dosyalar[y] = yaz(k) + '\n'; }
const yenile = process.argv.includes('--hadis-yenile');
for (const [id, h] of Object.entries(hadisler)) { const y = `src/content/hadisler/${id}.yaml`; if (yenile || !existsSync(join(KOK, y))) dosyalar[y] = NOT + yaz(h) + '\n'; }
console.log('Özet kelime:', konu.kisaCevap.split(/\s+/).length);
dosyalariYaz(KOK, dosyalar);
