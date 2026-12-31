// KELİME SAYILARI KONUSUNU ÜRETEN BETİK
// Sayılar say.mjs çıktısından (sonuc.json), alıntılar alintilar.json'dan gelir; metin buradadır.
// Metindeki sayılar aşağıda n(...) ile hesaplanır, elle yazılmaz (yalnız "iddia edilen" sayılar kaynaktan aktarılır).
// Çalıştırma: node arastirma/kelime-sayilari/say.mjs && node arastirma/kelime-sayilari/uret.mjs --yaz
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { dosyalariYaz, temizle, yamlYaz as yaz } from '../../scripts/lib/icerik-yaz.mjs';

const BURASI = dirname(fileURLToPath(import.meta.url));
const KOK = join(BURASI, '..', '..');
const oku = (ad) => JSON.parse(readFileSync(join(BURASI, ad), 'utf8'));
const sonuc = oku('sonuc.json');
const esitlik = oku('esitlik.json');
const alinti = oku('alintilar.json').kayitlar;
const atif = (id) => {
  const k = alinti[id];
  if (!k) throw new Error('Alıntı yok: ' + id);
  return { kaynak: k.kaynak, yer: k.yer, url: k.url, alinti: temizle(k.ozgun_metin), ...(k.dil !== 'ar' && { alintiDili: k.dil }) };
};
/** Alıntısız atıf (yalnız özetlenen kaynak). */
const bak = (kaynak, yer, url) => ({ kaynak, yer, url });
const n = (k, ...t) => sonuc[k].filter((g) => t.length === 0 || t.includes(g.tur)).reduce((x, g) => x + g.sayi, 0);

const URL_SI = 'https://sorularlaislamiyet.com/kaynak/mucizeler-kaynagi-kuran-i-kerimin-matematiksel-mucizesi';
const URL_GH = 'https://dergipark.org.tr/en/download/article-file/211634';
const URL_TOPBAS = 'https://www.islamveihsan.com/kuran-i-kerimde-kelime-sayilarinin-mucizevi-uyumu.html';
const URL_TANZIL = 'https://tanzil.net/docs/Text_License';
const iddiaSI = bak('sorularla-islamiyet-sayisal', '“Kelime tekrarları” listesi', URL_SI);
const iddiaTopbas = bak('islam-ve-ihsan-kelime-uyumu', 'Kelime sayıları listesi', URL_TOPBAS);
const ghanim = (yer) => bak('ganim-kadduri-sayi-icazi', yer, URL_GH);
const sayim = (yer) => bak('tanzil', yer, URL_TANZIL);

const kaynaklar = {
  tanzil: { yazar: 'Tanzil Project', eser: "Tanzil Quran Text (Uthmani, sürüm 1.1)", baski: 'CC BY 3.0; sayım, sitedeki kopya üzerinde kendi betiğimizle yapıldı', url: 'https://tanzil.net', tur: 'diger' },
  'quranic-arabic-corpus': { yazar: 'Kais Dukes (yayımlayan)', eser: 'The Quranic Arabic Corpus', baski: "sürüm 0.4; karşılaştırmada GitHub'daki düzeltilmiş türevi (mustafa0x/quran-morphology) kullanıldı", url: 'https://corpus.quran.com', tur: 'bilim', dil: 'en' },
  'sorularla-islamiyet-sayisal': { yazar: 'Sorularla İslamiyet', eser: "Mucizeler Kaynağı Kur'ân-ı Kerim'in Matematiksel Mucizesi", url: URL_SI, tur: 'diger', dil: 'tr' },
  'islam-ve-ihsan-kelime-uyumu': { yazar: 'Osman Nuri Topbaş', eser: "Cihan Semâmızda Bâkî Kalan Hoş Sedâlar'dan: Kur'an-ı Kerim'de Kelime Sayılarının Mucizevi Uyumu", baski: 'İslam ve İhsan sitesindeki alıntı', url: URL_TOPBAS, tur: 'diger', dil: 'tr' },
  'ganim-kadduri-sayi-icazi': { yazar: 'Gânim Kaddûrî el-Hamed (çev. Halil Salamoğlu)', eser: "Kur'an-ı Kerim'in Sayı İ'cazı: Tevehhüm mü Gerçek mi?", baski: 'KSÜ İlahiyat Fakültesi Dergisi, sayı 25, 2015, s. 147-173', url: URL_GH, tur: 'bilim', dil: 'tr' },
  'islamqa-sayisal-icaz': { yazar: 'İslamQA', eser: "Kelime havle'l-i'câzi'l-adedî fi'l-Kur'ân (Soru 69741)", url: 'https://islamqa.info/ar/answers/69741', tur: 'diger' },
  'islamweb-349954': { yazar: 'Islamweb', eser: 'Word ‘day’ mentioned over 400 times in Quran (fetva 349954)', url: 'https://islamweb.net/en/fatwa/349954', tur: 'diger', dil: 'en' },
  'el-itkan': { yazar: 'Süyûtî', vefat: 'h. 911', eser: "el-İtkân fî ulûmi'l-Kur'ân", baski: "thk. Muhammed Ebü'l-Fazl İbrâhim, el-Hey'etü'l-Mısriyyetü'l-Âmme li'l-Kitâb, 1394/1974", url: 'https://shamela.ws/book/11728', tur: 'usul' },
  'mckay-1999': { yazar: 'B. McKay, D. Bar-Natan, M. Bar-Hillel, G. Kalai', eser: 'Solving the Bible Code Puzzle', baski: 'Statistical Science, c. 14, sayı 2, 1999, s. 150-173', url: 'https://users.cecs.anu.edu.au/~bdm/codes/statsci/', tur: 'bilim', dil: 'en' },
  'gelman-loken-2013': { yazar: 'Andrew Gelman, Eric Loken', eser: 'The garden of forking paths', baski: 'çalışma metni, 14 Kasım 2013', url: 'http://www.stat.columbia.edu/~gelman/research/unpublished/p_hacking.pdf', tur: 'bilim', dil: 'en' },
};

// ---------------------------------------------------------------- GÖRSEL VERİSİ
const sikistir = (liste) => {
  const m = new Map();
  for (const r of liste) m.set(r, (m.get(r) ?? 0) + 1);
  return [...m].map(([r, s]) => (s > 1 ? `${r}x${s}` : r)).join(' ');
};
const kelime = (id, ad, okunus, iddia, iddiaKaynak) => ({
  id, ad, okunus, ...(iddia && { iddia, iddiaKaynak }),
  gruplar: sonuc[id].map((g) => ({ tur: g.tur, bicimler: g.bicimler.map((b) => ({ b: b.bicim, a: sikistir(b.ayetler) })) })),
});
const SI = { ad: 'Sorularla İslamiyet', url: URL_SI };
const GH = { ad: "Nevfel'den: Gânim Kaddûrî, s. 160", url: URL_GH };
const gorselVeri = {
  baslik: 'Kuralı sen seç, kendin say',
  aciklama: 'Bir kelime seç ve hangi biçimlerin sayılacağını işaretle. Sayı ve ayet listesi ona göre değişir.',
  turler: [
    { id: 'yalin', ad: 'Tekil, zamir eki yok' },
    { id: 'leyle', ad: 'Tekil, “leyle” biçimi (bir gece)' },
    { id: 'zamirli', ad: 'Tekil, zamir ekli (“gününüz”, “karısı” gibi)' },
    { id: 'yevmeizin', ad: '“Yevmeizin” (o gün)' },
    { id: 'ikil', ad: 'İkil (iki tane)' },
    { id: 'cogul', ad: 'Çoğul' },
    { id: 'yaya', ad: 'Aynı yazılışın “yaya olarak” anlamı' },
  ],
  kurallar: [
    { id: 'a', ad: 'Eksiz tekil', aciklama: 'Yalnız zamir eki almamış tekiller', turler: ['yalin', 'leyle'] },
    { id: 'b', ad: 'Zamirli tekil dahil', aciklama: 'Eksiz tekillere zamir ekliler de katılır', turler: ['yalin', 'leyle', 'zamirli'] },
    { id: 'c', ad: 'Bütün tekiller', aciklama: '“Yevmeizin” de katılır', turler: ['yalin', 'leyle', 'zamirli', 'yevmeizin'] },
    { id: 'd', ad: 'Her biçim', aciklama: 'İkil ve çoğullar da katılır', turler: ['yalin', 'leyle', 'zamirli', 'yevmeizin', 'ikil', 'cogul'] },
  ],
  kelimeler: [
    kelime('gun', 'Gün', 'yevm', 365, SI),
    kelime('ay', 'Ay', 'şehr', 12, SI),
    kelime('erkek', 'Erkek', 'racül', 24, SI),
    kelime('kadin', 'Kadın', 'imrae', 24, SI),
    kelime('melek', 'Melek', 'melek', 88, GH),
    kelime('seytan', 'Şeytan', 'şeytân', 88, GH),
    kelime('dunya', 'Dünya', 'dünyâ', 115, GH),
    kelime('ahiret', 'Âhiret', 'âhire', 115, GH),
    kelime('gunduz', 'Gündüz', 'nehâr'),
    kelime('gece', 'Gece', 'leyl'),
  ],
  tabloNotu: 'Onay işareti, o kuralın iddia edilen sayıyı verdiğini gösterir. İddia edilen her sayı en az bir sütunda tutuyor; hepsi aynı sütunda birden tutmuyor. “Kadın”ın çoğulu Arapçada başka bir kökten gelir (nisâ, nisve); “her biçim” sütununda onlar sayıldı.',
  kaynakNotu: 'Kelime biçimleri Tanzil metninden (Uthmani, sürüm 1.1) betikle alındı; yalnız durak işaretleri çıkarıldı.',
  kaynak: { ad: 'Tanzil', url: 'https://tanzil.net' },
};

// ---------------------------------------------------------------- KONU
const eksizGun = n('gun', 'yalin');
const tekilGun = n('gun', 'yalin', 'zamirli', 'yevmeizin');
const TEKIL = ['yalin', 'leyle', 'zamirli', 'yevmeizin'];
// Metindeki "tuttu" cümleleri sayıma bağlıdır; sayım değişirse betik durur.
const tutmali = (ad, bulunan, iddia) => { if (bulunan !== iddia) throw new Error(`${ad}: metin ${iddia} diyor, sayım ${bulunan}`); };
tutmali('gün', eksizGun, 365);
tutmali('günler', n('gun', 'ikil', 'cogul'), 30);
tutmali('ay', n('ay', ...TEKIL), 12);
tutmali('erkek', n('erkek', ...TEKIL), 24);
tutmali('kadın', n('kadin', ...TEKIL), 24);
tutmali('dünya', n('dunya', ...TEKIL), 115);
tutmali('âhiret', n('ahiret', ...TEKIL), 115);
tutmali('melek', n('melek'), 88);
tutmali('şeytan', n('seytan'), 88);

const konu = {
  baslik: "Kur'an'daki kelime sayıları: hangisi tutuyor?",
  soru: "Kur'an'da “gün” 365, “ay” 12 kez mi geçiyor? Kelime sayıları tutuyor mu?",
  bolum: 'sorular',
  durum: 'incelemede',
  sira: 15,
  kisaCevap:
    `Evet, bu sayılar metinde var. “Gün” ek almamış tekil hâliyle tam ${eksizGun}, “ay” tekil olarak ${n('ay', 'yalin')} kez geçer. Tekil “erkek” ve “kadın” ${n('erkek', 'yalin')}'er, “dünya” ve “âhiret” ${n('dunya')}'er kezdir. “Melek” ve “şeytan” bütün biçimleriyle ${n('melek')}'er kez geçer. Kural değişince sayı da değişir: “gün”ün bütün tekilleri ${tekilGun} eder. Her çift de eşit değildir: gündüz ${n('gunduz')}, gece ${n('gece')}. Aşağıda kuralı seç, ayet ayet kendin say.`,
  gorsel: { tur: 'ozel', bilesen: 'KelimeSayilari', ad: 'Süzülebilir ayet listesi', veri: gorselVeri },
  dayanaklar: ['veri', 'akil', 'ayet'],
  etiketler: ['kelime sayıları', 'mucize', "i'câz", 'sayım', 'delil'],
  ilgili: ['kuranin-korunmasi', 'mucizeler', 'peygamberligin-delilleri'],
  terimler: ['icaz', 'tehaddi'],
  adimlarBasligi: 'Delil: ne saydık, ne çıktı?',
  hukumAdimlari: [
    {
      dayanak: 'veri',
      metin:
        `“Gün” (yevm) kelimesinin ek almamış tekili tam ${eksizGun} kez geçer. İkil ve çoğulları da toplam ${n('gun', 'ikil', 'cogul')} eder. Geriye iki biçim kalır: “gününüz, onların günü” gibi zamir ekliler ${n('gun', 'zamirli')}, “o gün” anlamındaki bitişik “yevmeizin” ${n('gun', 'yevmeizin')} tanedir. Onları da katarsan bütün tekiller ${tekilGun}, bütün biçimler ${n('gun')} olur.`,
      atiflar: [sayim('Sayım sonucu: gün'), iddiaSI, atif('islamweb')],
    },
    {
      dayanak: 'veri',
      metin:
        `Bütün tekilleri say; tek bir kuralla beş sayı birden tutar. “Ay” (şehr) ${n('ay', ...TEKIL)}, “erkek” (racül) ${n('erkek', ...TEKIL)}, “kadın” (imrae) ${n('kadin', ...TEKIL)}, “dünya” ${n('dunya', ...TEKIL)}, “âhiret” ${n('ahiret', ...TEKIL)} kez geçer. “Kadın”ın ${n('kadin', 'zamirli')} tanesi “karısı” gibi zamir eklidir; onlar da tekildir ve sayıya dahildir.`,
      atiflar: [sayim('Sayım sonucu: ay, erkek, kadın, dünya, âhiret'), iddiaSI, ghanim('s. 160')],
    },
    {
      dayanak: 'veri',
      metin:
        `Tekil, ikil ve çoğul bütün biçimleriyle “melek” ${n('melek')}, “şeytan” da ${n('seytan')} kez geçer.`,
      atiflar: [sayim('Sayım sonucu: melek, şeytan'), ghanim('s. 160')],
    },
    {
      dayanak: 'veri',
      metin:
        `Bu sayıları sen de bulabilirsin; kuralımız şu: Metni boşluklardan kelimelere ayırdık. “Ve”, “ile”, “için” gibi bitişik ön ekler ve belirlilik takısı kelimeyi değiştirmez dedik; zamir eklerini, “yevmeizin”i, ikilleri ve çoğulları ayrı ayrı saydık. Sonucu iki yoldan denetledik: Tanzil'in harekesiz metniyle ve Quranic Arabic Corpus'un kelime çözümlemesiyle. İkincisiyle on kelimenin hepsinde ayet ayet aynı sonuca vardık.`,
      atiflar: [sayim('Sitedeki metin dosyası; sayım betiği: arastirma/kelime-sayilari/say.mjs'), bak('quranic-arabic-corpus', 'Kelime çözümlemesi (yalnız karşılaştırma için)', 'https://corpus.quran.com')],
    },
    {
      dayanak: 'veri',
      metin:
        `Her zıt çift eşit sayıda geçmez. “Gündüz” (nehâr) ${n('gunduz')}, “gece” ise bütün biçimleriyle ${n('gece')} kez geçer. Geceyi yalnız ek almamış tekillerle saysan ${n('gece', 'yalin', 'leyle')} olur. Kuralı değiştirince öteki kelimelerin nasıl değiştiğini yukarıdaki tabloda yan yana görebilirsin.`,
      atiflar: [sayim('Sayım sonucu: gündüz, gece')],
    },
  ],
  bolumler: [
    {
      baslik: "Kur'an meydan okumasını neye dayandırır?",
      metin:
        `Kur'an, kendisinden şüphe edenlere “bir benzerini getirin” diye seslenir. Buna tehaddî (meydan okuma) denir. Kurtubî, bu emrin muhatapların âcizliğini göstermek için olduğunu söyler. Peki hangi yönden? İbn Atıyye'den aktardığı cevap şudur: sözün dizilişi, anlamlarının doğruluğu ve ifadesindeki kesintisiz fasihlik (açık ve kusursuz anlatım).\n\nKurtubî, i'câz (benzerinin getirilememesi) için on yön sayar. İlki, Arapçada ve başka dillerde bilinen hiçbir dizilişe benzemeyen eşsiz diziliştir. Onuncusu, içindeki her şeyin çelişkisiz bir uyum taşımasıdır.`,
      ayetler: ['2:23'],
      atiflar: [atif('kurtubi-2-23'), atif('kurtubi-tehaddi'), atif('kurtubi-on-yon'), atif('kurtubi-on-yon-son')],
    },
    {
      baslik: 'Kelime uyumunu kim fark etti?',
      metin:
        `Bu uyumu yaygınlaştıran isimlerden biri Abdürrezzâk Nevfel'dir. Gânim Kaddûrî'nin aktardığına göre Nevfel, 1959'da bir kitabını yazarken “dünya” ile “âhiret”in aynı sayıda geçtiğini fark etmiş, sonra benzer örnekleri üç kitaplık bir dizide toplamıştır. Benzer listeler bugün Türkçe sitelerde de yer alıyor: gün 365, günler 30, ay 12, kadın ve erkek 24.\n\nGânim Kaddûrî, 19 sayısı üzerine kurulan sistemi reddeder; ama zıt anlamlı kelimelerin aynı sayıda geçmesini inkâr edilemeyecek bir gerçek sayar. Bu uyumu ayrı bir mucize saymayan âlimler de vardır; onların görüşü Derin bölümündedir.`,
      atiflar: [ghanim('s. 159-161, 172'), iddiaSI, iddiaTopbas],
    },
    {
      baslik: "Müslümanlar Kur'an'ı kelime kelime saydı",
      metin:
        `Kur'an'ın kelimelerini saymak yeni bir iş değil. Süyûtî (vefatı h. 911) kendinden önceki sayımları aktarır ve toplam için üç sayı verir: 77.934, 77.437 ve 77.277. Farkın sebebini de nakleder: “Kelime” dediğin şeyin birden çok geçerli tanımı vardır ve her sayan bunlardan birini seçmiştir. Yani değişen metin değil, sayma kuralıdır.`,
      atiflar: [atif('itkan-kelime-sayisi')],
    },
    {
      baslik: 'Bunu bir arkadaşına nasıl anlatırsın?',
      metin:
        `Kuralıyla birlikte söyle: “Gün kelimesi, ek almamış tekil hâliyle ${eksizGun} kez geçiyor.” Arkadaşın açıp sayar ve aynı sayıyı bulur. Kuralı söylemezsen ${tekilGun} ya da ${n('gun')} bulabilir ve haklı olarak sorar.`,
      atiflar: [sayim('Sayım sonucu: gün')],
    },
    {
      baslik: 'Aynı kural bütün kelimelere uygulanınca',
      katman: 'derin',
      metin:
        `Listedeki sayılar tek bir kuralla çıkmaz. “Gün”ü ${eksizGun} yapan kural zamir eklerini dışarıda bırakır; aynı kuralla “kadın” ${n('kadin', 'yalin')}'e düşer ve erkekle eşitliği bozulur. “Kadın”ı ${n('kadin', 'yalin', 'zamirli')} yapan kural ekleri sayar; o zaman “gün” ${n('gun', 'yalin', 'zamirli')} olur. Melek ile şeytan ise ancak ikil ve çoğullar katılınca eşitlenir (${n('melek')} ve ${n('seytan')}); yalnız tekiller ${n('melek', 'yalin')} ve ${n('seytan', 'yalin')}'tir. Denediğimiz dört kuralın hiçbiri listedeki bütün sayıları birden vermiyor.\n\nNevfel'e göre sayı kesindir, yoruma açık değildir. Sayının kendisi gerçekten yoruma kapalıdır; ama neyi sayacağına karar vermek bir yorumdur. İddia edilen sayıları biz de baştan biliyorduk; bu yüzden tek bir kural seçmek yerine hepsinin sonucunu yan yana koyduk.`,
      atiflar: [sayim('Dört kuralın karşılaştırması: Özet bölümündeki tablo'), ghanim('s. 159-161')],
    },
    {
      baslik: "Hoş bir incelik mi, i'câz mı?",
      katman: 'derin',
      metin:
        `İslamQA'daki cevap iki şeyi birbirinden ayırır: Hoş bir incelik (latîfe) başka, i'câz başkadır. Belli kelimeleri belli sayıda içeren bir kitabı herkes yazabilir, der. Kurtubî'nin saydığı on i'câz yönü arasında da kelimelerin kaç kez geçtiği ayrı bir yön olarak yer almaz. Onuncu yön olan çelişkisiz uyum genel bir ilkedir; sayı eşitliğinden söz etmez.\n\nBu yüzden sayıları kesin bir mucize delili olarak sunmuyoruz. İyi niyetle söylenmiş yanlış bir delil, doğru bir inanca zarar verebilir: Karşındaki farklı bir sayı bulursa yalnız o sayıya değil, anlattığın diğer şeylere de şüpheyle bakar.\n\nSüyûtî, Sehâvî'nin kelime ve harf sayımında bir fayda görmediği sözünü de aktarır: Sayım, eklenip çıkarılabilecek bir kitapta işe yarardı; Kur'an'da ise böyle bir şey mümkün değildir.`,
      atiflar: [atif('islamqa-latife'), atif('kurtubi-on-yon'), atif('kurtubi-on-yon-son'), atif('itkan-sehavi')],
    },
    {
      baslik: '365 hangi takvimin sayısı?',
      katman: 'derin',
      metin:
        `“Gün” sayısı güneş yılına denk getirilir. Ama Kur'an ayların sayısını Tevbe 36'da on iki olarak bildirir ve Kurtubî bu ayetten, ibadet hükümlerinin Arapların bildiği ay ve yıllara göre belirlendiğini çıkarır. Bu ayların otuz günü aşmadığını da ekler. Otuzu aşmayan on iki ay en çok 360 gün eder; yani 365, bu takvimin yılı değildir.\n\nBu, tek başına iddiayı çürütmez; güneş yılı da Allah'ın yarattığı düzenin parçasıdır. Ama “neden kamerî değil de güneş yılı?” sorusu, hedef sayının da sonradan seçilebildiğini gösterir.`,
      ayetler: ['9:36'],
      atiflar: [atif('kurtubi-9-36'), atif('kurtubi-9-36-otuz')],
    },
    {
      baslik: 'Sayarken karşımıza çıkan karar noktaları',
      katman: 'derin',
      metin:
        `Bir sayının arkasında küçük küçük kararlar vardır. Bizim verdiklerimiz şunlar:\n\n“Yaya” mı, “erkekler” mi? Bakara 239 ve Hac 27'deki “ricâl” kelimesi, bağlamda yaya olanları anlatır; Kurtubî bunu “râcil”in (yaya) çoğulu olarak açıklar. Bu ikisini “erkekler”den ayırdık. “Ayak” anlamındaki “ricl” ile “yaya asker” anlamındaki “racil” de sayılmadı.\n\nHer “dünya” bu dünya mı? ${n('dunya')} sayısına Enfâl 42'de vadinin Medine'ye yakın yamacını anlatan “dünyâ” da dahildir; orada kelime “daha yakın” demektir. ${n('ahiret')} “âhiret”in içinde de Sâd 7'deki “son din” anlamındaki kullanım vardır. Anlama göre sayarsan 115-115 eşitliği yeniden hesap ister.\n\n“Kadın”ın çoğulu ne? Arapçada tekil “imrae”nin çoğulu için başka kökten “nisâ” ve “nisve” kullanılır. Onları katınca kadın ${n('kadin')}, erkek ${n('erkek', 'yalin', 'ikil', 'cogul')} olur.`,
      atiflar: [atif('kurtubi-2-239'), atif('kurtubi-22-27'), atif('kurtubi-8-42'), atif('kurtubi-38-7')],
    },
    {
      baslik: 'İstatistik ne der?',
      katman: 'derin',
      metin:
        `Sonucu gördükten sonra kural seçmek, istatistikte iyi bilinen bir tuzaktır. Gelman ve Loken buna “çatallanan yollar bahçesi” der: Araştırmacı hile yapmasa, yalnız tek bir hesap yapsa bile, veriye göre verdiği makul kararlar sahte bir anlamlılık üretebilir.\n\nBenzer bir tartışma Tevrat için yaşandı. Tekvin metninde gelecekteki olayların harf dizileriyle şifrelendiğini öne süren bir makale 1994'te yayımlandı; 1999'da aynı dergide çıkan bir çalışma, sonucun deney tasarlanırken yapılan seçimleri yansıttığını savundu. Bir ölçüt, hangi kitaba uygulanırsa uygulansın aynı kalmalıdır.\n\nBir de şu var: Bizim metnimizde harekesiz yazılışıyla birbirinden farklı ${esitlik.farkliBicim.toLocaleString('tr-TR')} kelime biçimi bulunuyor. Bunların ${esitlik.tam12} tanesi tam 12, ${esitlik.tam24} tanesi tam 24 kez geçiyor. Bu kadar geniş bir havuzda eşit sayılı çiftler bulmak tek başına şaşırtıcı değildir.`,
      atiflar: [atif('gelman'), atif('mckay'), sayim('Sayım sonucu: kelime biçimlerinin sıklığı')],
    },
  ],
  itirazlar: [
    {
      itiraz:
        `Kuralı sonuca göre seçmişsiniz. “Gün” 365 olsun diye “gününüz” ve “o gün” atılıyor, ama “kadın” 24 olsun diye “karısı” sayılıyor. Melek ile şeytan için de üçüncü bir kural gerekiyor. Gündüz ile gece zaten tutmuyor. Yeterince kural denersen her sayıyı bulursun.`,
      cevap:
        `Sayılar uydurma değil; metinden çıkıyor ve herkes denetleyebilir. “Yevm”in ek almamış tekilini saymak doğal bir kuraldır ve sonuç tam ${eksizGun}'tir. Aynı kural “ay” için ${n('ay', 'yalin')}, “erkek” için ${n('erkek', 'yalin')}, “dünya” ve “âhiret” için ${n('dunya')} verir. “Yevmeizin” de bitişik yazılan ayrı bir biçimdir. Gânim Kaddûrî gibi, 19 sayısı üzerine kurulan sistemi reddettiği hâlde zıt anlamlı kelimelerdeki eşitliği gerçek ve anlamlı bulan araştırmacılar vardır.\n\nİtirazın haklı yanı da var. “Kadın 24” ile “melek-şeytan 88” başka kurallarla çıkıyor. Kuralın önceden konduğunu gösteren bir şey de görmedik: Fehd er-Rûmî, 365 için “gününüz”, “onların günü” ve “o gün”ün, hesap tutmayacağı için bırakıldığını söyler. Gündüz-gece çifti, baktığımız iki Türkçe listede hiç anılmıyor. Bu yüzden kuralları gizlemedik, yan yana koyduk.\n\nCevabın sınırı: Bu sayım, sayıların metinde bulunduğunu gösterir; bunun bir mucize olduğunu ispatlamaya yetmez.`,
      atiflar: [ghanim('s. 172'), atif('islamqa-rumi'), atif('islamqa-katane'), iddiaSI, iddiaTopbas],
    },
    {
      itiraz: "Sayılar kurala göre değişiyorsa Müslümanların anlattığı mucize boş çıktı. Öyleyse Kur'an'ın ilahî kaynaklı olduğu iddiası da çöker.",
      cevap:
        `Çökmez; çünkü o iddia kelime sayısına dayanmıyor. Kurtubî'nin saydığı i'câz yönleri diziliş, üslup, gaybdan haber, hükümler ve çelişkisizlik gibi başlıklardır. Kelime sayılarını mucize saymayı eleştirenlerin bir kısmı da Kur'an'ın mucize oluşuna inanan Müslüman âlimlerdir; itirazları inanca değil, yönteme yöneliktir.\n\nKelime sayısı i'câzı ne ayakta tutar ne de yıkar; o delilin gücü kendi zemininde, ayrıca konuşulur.`,
      atiflar: [atif('kurtubi-on-yon'), atif('islamqa-latife')],
    },
  ],
  gorusler: [
    { sahip: 'Abdürrezzâk Nevfel', gorus: "Kelimeler arasındaki sayı dengesi Kur'an'ın tamamını kapsar ve onun vahiy olduğuna delildir. (Kitabın kendisine ulaşamadık; görüşü Gânim Kaddûrî'nin aktarımıyla veriyoruz.)", atiflar: [ghanim('s. 159-161')] },
    { sahip: 'Gânim Kaddûrî el-Hamed', gorus: "Zıt anlamlı kelimelerin aynı sayıda geçmesini inkâr edilemeyecek bir gerçek ve Peygamberimizin doğruluğuna işaret sayar; 19 sayısına dayanan i'câz iddiasını ise asılsız bir kurgu olarak görür.", atiflar: [ghanim('s. 172')] },
    { sahip: 'Salâh el-Hâlidî', gorus: "Nevfel'in hesaplarının çoğunu doğru ve güzel bulur, ama bu uyumu “sayı i'câzı” saymakta ona katılmaz. (Gânim Kaddûrî'nin aktarımı.)", atiflar: [ghanim('s. 161')] },
    { sahip: 'Eşref Katane ve Fehd er-Rûmî', gorus: "Sayı i'câzı kitaplarının kimi zaman yönlendirici, kimi zaman seçici şartlarla sayıp okuyucuyu önceden belirlenmiş sonuca götürdüğünü söylerler. (İslamQA'daki alıntıdan.)", atiflar: [atif('islamqa-katane'), atif('islamqa-rumi')] },
  ],
};

const dosyalar = { 'src/content/konular/kelime-sayilari.md': `---\n# İNCELEMEDE: arastirma/kelime-sayilari/uret.mjs üretir; sayılar say.mjs çıktısıdır.\n${yaz(konu)}\n---\n` };
for (const [id, k] of Object.entries(kaynaklar)) {
  const y = `src/content/kaynaklar/${id}.yaml`;
  if (existsSync(join(KOK, y)) && !process.argv.includes('--kaynak-yenile')) console.log('var, atlandı:', y);
  else dosyalar[y] = yaz(k) + '\n';
}
const kelimeSayisi = konu.kisaCevap.trim().split(/\s+/).length;
console.log('Özet kelime sayısı:', kelimeSayisi);
if (kelimeSayisi > 80) throw new Error('Özet 80 kelimeyi aşıyor');
dosyalariYaz(KOK, dosyalar);
