// 32 FARZ KONUSUNU ÜRETEN BETİK
// Türkçe metin burada yazılıdır; Arapça alıntı, yer ve adres alintilar.json ile hadisler.json'dan kopyalanır
// (onları topla.mjs indirilen sayfalardan keser). Ayet metni yazılmaz, yalnız referans verilir.
// DİKKAT: src/content altındaki konu dosyasının ÜZERİNE YAZAR. Çalıştırma: node arastirma/otuz-iki-farz/uret.mjs --yaz
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { dosyalariYaz, temizle, yamlYaz as yaz } from '../../scripts/lib/icerik-yaz.mjs';

const BURASI = dirname(fileURLToPath(import.meta.url));
const KOK = join(BURASI, '..', '..');
const oku = (ad) => JSON.parse(readFileSync(join(BURASI, ad), 'utf8')).kayitlar;
const A = oku('alintilar.json');
const H = oku('hadisler.json');
const bul = (liste, id) => liste.find((k) => k.id === id) ?? (() => { throw new Error('Kayıt yok: ' + id); })();
const atif = (id) => {
  const k = bul(A, id);
  return { kaynak: k.eser, yer: k.yer, url: k.url, alinti: temizle(k.ozgun_metin), ...(k.dil ? { alintiDili: k.dil } : {}) };
};
const ESER = {
  'el-hidaye': 'Mergînânî, el-Hidâye', 'bedaius-sanai': "Kâsânî, Bedâi'u's-sanâi'", 'nurul-izah': "Şürünbülâlî, Nûru'l-îzâh",
  'ibn-kesir': 'İbn Kesîr, Tefsir', 'usulus-serahsi': 'Serahsî, Usûl',
};
const kaynak = (id) => { const k = bul(A, id); return { ad: `${ESER[k.eser]}, ${k.yer}`, url: k.url }; };

const kaynaklar = {
  'nurul-izah': { yazar: 'Şürünbülâlî', vefat: 'h. 1069', eser: "Nûru'l-îzâh ve necâtü'l-ervâh", baski: "thk. Muhammed Enîs Mihrât, el-Mektebetü'l-Asriyye, 2005", url: 'https://shamela.ws/book/12117', tur: 'fikih' },
  'el-fikhul-ekber': { yazar: 'Ebû Hanîfe (nispet edilir)', vefat: 'h. 150', eser: "el-Fıkhu'l-ekber", baski: "Muhammed b. Abdurrahman el-Humeyyis'in şerhiyle birlikte, Mektebetü'l-Furkân, Birleşik Arap Emirlikleri, 1. baskı, 1419/1999", url: 'https://shamela.ws/book/6388', tur: 'kelam' },
  'sengun-otuz-iki-farz-2018': { yazar: 'Necdet Şengün', eser: "Aydın Karacasulu Yemez-zâde Süleyman Rüşdî'nin Otuz İki ve Elli Dört Farz Manzûmeleri", baski: 'Dokuz Eylül Üniversitesi İlahiyat Fakültesi Dergisi, sy. 48, 2018, s. 7-28', url: 'https://dergipark.org.tr/tr/pub/deuifd/article/492957', tur: 'diger', dil: 'tr' },
  'kablander-elli-dort-farz-2024': { yazar: 'Nesibe Kablander', eser: 'Nâzımı Meçhul Bir Elli Dört Farz Manzumesi', baski: 'Divan Edebiyatı Araştırmaları Dergisi, sy. 32, 2024, s. 378-413', url: 'https://doi.org/10.15247/devdergisi.1474853', tur: 'diger', dil: 'tr' },
  'arpagus-ilmihal-2002': { yazar: 'Hatice Kelpetin Arpaguş', eser: 'Bir Telif Türü Olarak İlmihal: Tarihî Geçmişi ve Fonksiyonu', baski: 'Marmara Üniversitesi İlahiyat Fakültesi Dergisi, sy. 22, 2002/1, s. 25-56', url: 'https://dergipark.org.tr/tr/download/article-file/162631', tur: 'diger', dil: 'tr' },
};

const hadis = (id, alanlar) => {
  const k = bul(H, id);
  return [id, { durum: 'incelemede', ...alanlar, url: k.url, ceviriTuru: 'editor-meali', arapca: temizle(k.ozgun_metin) }];
};
const hadisler = Object.fromEntries([
  hadis('cibril-hadisi-muslim-8', {
    kaynak: 'muslim', numara: '8', numaralandirma: 'Muhammed Fuâd Abdülbâkî', bolum: 'İman; imanın, İslam’ın ve ihsanın açıklanması', ravi: 'Hz. Ömer',
    sihhat: 'sahih', hukmuVeren: "Müslim'in Sahîh'inde yer alır",
    ceviri: '(Yolculuk izi taşımayan, tanımadığımız bir adam geldi,) “Ey Muhammed, bana İslam’ı anlat” dedi. Resûlullah şöyle buyurdu: “İslam; Allah’tan başka ilah olmadığına ve Muhammed’in Allah’ın elçisi olduğuna şahitlik etmen, namazı kılman, zekâtı vermen, ramazan orucunu tutman ve gücün yeterse Kâbe’yi haccetmendir.” Adam “Doğru söyledin” dedi. Hem soruyor hem doğruluyor diye şaşırdık. “Bana imanı anlat” dedi. “Allah’a, meleklerine, kitaplarına, peygamberlerine, ahiret gününe inanman; kadere, iyisine ve kötüsüne inanmandır” buyurdu. […] (Adam gittikten sonra) “O Cebrâil’di; size dininizi öğretmeye geldi” buyurdu.',
    not: 'Hadis kısaltılmıştır; aradaki ihsan ve kıyamet soruları alınmamıştır. Başındaki parantez, hadisin giriş kısmının özetidir. Müslim 9’da Ebû Hüreyre’den gelen benzer rivayette kader ve hac geçmez.',
  }),
  hadis('temizliksiz-namaz-muslim-224', {
    kaynak: 'muslim', numara: '224', numaralandirma: 'Muhammed Fuâd Abdülbâkî', bolum: 'Temizlik; namaz için temizliğin gerekliliği', ravi: 'Abdullah b. Ömer',
    sihhat: 'sahih', hukmuVeren: "Müslim'in Sahîh'inde yer alır",
    ceviri: 'Temizlik olmadan namaz, haksız yoldan elde edilen maldan da sadaka kabul edilmez.',
  }),
  hadis('namazin-anahtari-ebu-davud-61', {
    kaynak: 'ebu-davud', numara: '61', numaralandirma: 'Şuayb el-Arnaût neşri', bolum: 'Temizlik', ravi: 'Hz. Ali',
    sihhat: 'hasen', hukmuVeren: 'Şuayb el-Arnaût (Sünen dipnotu, c. 1, s. 45): hasen li-gayrihî (destekleriyle hasen)',
    not: 'Arnaût bu tek senedi, râvi İbn Akîl sebebiyle zayıf bulur ve hadisi destekleriyle hasen sayar. Aynı dipnotta Nevevî ile İbn Hacer’in isnadı sahih saydığını, Tirmizî’nin de “bu konudaki en sahih ve en güzel hadis” dediğini aktarır.',
    digerKaynaklar: ['İbn Mâce 275'],
    ceviri: 'Namazın anahtarı temizlik, başlangıcı tekbir, bitişi selamdır.',
  }),
  hadis('peygamberin-guslu-buhari-259', {
    kaynak: 'buhari', numara: '259', numaralandirma: 'Sultâniyye baskısının Shamela nüshasındaki numara', bolum: 'Gusül; cünüplükte ağza ve burna su verme', ravi: 'Hz. Meymûne',
    sihhat: 'sahih', hukmuVeren: "Buhârî'nin Sahîh'inde yer alır",
    ceviri: 'Peygamber (s.a.v.) için yıkanma suyu döktüm. Sağ eliyle sol eline su döküp ellerini yıkadı, sonra avret yerini yıkadı. Elini yere sürüp toprakla ovdu ve yıkadı. Sonra ağzını çalkaladı, burnuna su çekti, yüzünü yıkadı ve başından aşağı su döktü. Sonra kenara çekilip ayaklarını yıkadı.',
    not: 'Rivayetin son cümlesi (havlu getirilmesi) alınmamıştır.',
  }),
]);

// ---------------------------------------------------------------- GÖRSEL VERİSİ
const ayet = (ad, ref) => ({ tur: 'ayet', metin: ad, ayet: ref });
const hdelil = (ad, id) => ({ tur: 'hadis', metin: ad, hadis: id });
const ile = (delil, id) => ({ ...delil, kaynak: kaynak(id) });
const DIS = 'Namazın dışındaki farzlar (şartlar)';
const IC = 'Namazın içindeki farzlar (rükünler)';
const gruplar = [
  { kimlik: 'iman', ad: 'İmanın şartları', maddeler: [
    { ad: 'Allah’a iman', aciklama: 'Allah’ın var ve bir olduğuna, O’ndan başka ilah bulunmadığına inanmak.', delil: ile(ayet('Bakara 285', '2:285'), 'ibn-kesir-iman') },
    { ad: 'Meleklere iman', aciklama: 'Allah’ın meleklerinin varlığına inanmak.', delil: ayet('Bakara 285', '2:285') },
    { ad: 'Kitaplara iman', aciklama: 'Allah’ın peygamberlerine indirdiği kitapların hepsini doğrulamak.', delil: ile(ayet('Bakara 285', '2:285'), 'ibn-kesir-iman') },
    { ad: 'Peygamberlere iman', aciklama: 'Peygamberler arasında ayrım yapmadan hepsini doğrulamak.', delil: ile(ayet('Bakara 285', '2:285'), 'ibn-kesir-iman') },
    { ad: 'Ahiret gününe iman', aciklama: 'Öldükten sonra dirilmeye ve hesap gününe inanmak.', delil: ile(ayet('Nisâ 136', '4:136'), 'ibn-kesir-136') },
    { ad: 'Kadere iman', aciklama: 'İyisiyle kötüsüyle kaderin Allah’tan olduğuna inanmak.', delil: hdelil('Cibrîl hadisi (Müslim 8)', 'cibril-hadisi-muslim-8') },
  ] },
  { kimlik: 'islam', ad: 'İslam’ın şartları', maddeler: [
    { ad: 'Kelime-i şehadet', aciklama: 'Allah’tan başka ilah olmadığına, Muhammed’in O’nun elçisi olduğuna şahitlik etmek.', delil: hdelil('“İslam beş şey üzerine kurulmuştur” (Buhârî 8)', 'bes-esas-buhari-8') },
    { ad: 'Namaz kılmak', aciklama: 'Her gün beş vakit namazı kılmak.', delil: ile(ayet('Bakara 43', '2:43'), 'kasani-namaz') },
    { ad: 'Zekât vermek', aciklama: 'Yeterli malı olanın, malının belli bir payını hak edenlere vermesi.', delil: ile(ayet('Bakara 43', '2:43'), 'hidaye-zekat') },
    { ad: 'Oruç tutmak', aciklama: 'Ramazan ayını oruçlu geçirmek.', delil: ile(ayet('Bakara 183', '2:183'), 'hidaye-oruc') },
    { ad: 'Hacca gitmek', aciklama: 'Gücü yetenin ömründe bir kez Kâbe’yi ziyaret edip haccetmesi.', delil: ile(ayet('Âl-i İmrân 97', '3:97'), 'hidaye-hac') },
  ] },
  { kimlik: 'abdest', ad: 'Abdestin farzları', maddeler: [
    { ad: 'Yüzü yıkamak', aciklama: 'Alnın başından çene altına, bir kulak memesinden ötekine kadar.', delil: ile(ayet('Mâide 6', '5:6'), 'nur-abdest') },
    { ad: 'Kolları yıkamak', aciklama: 'Eller ve kollar, dirsekler dahil.', delil: ile(ayet('Mâide 6', '5:6'), 'nur-abdest') },
    { ad: 'Başı mesh etmek', aciklama: 'Islak eli başın en az dörtte birine sürmek.', delil: ile(ayet('Mâide 6', '5:6'), 'hidaye-bas') },
    { ad: 'Ayakları yıkamak', aciklama: 'Ayaklar, topuk kemikleri dahil.', delil: ile(ayet('Mâide 6', '5:6'), 'nur-abdest') },
  ] },
  { kimlik: 'gusul', ad: 'Guslün farzları', maddeler: [
    { ad: 'Ağzı çalkalamak', aciklama: 'Ağzın içine su alıp çalkalamak (mazmaza).', delil: ile(ayet('Mâide 6', '5:6'), 'hidaye-gusul') },
    { ad: 'Burna su çekmek', aciklama: 'Burnun içini suyla temizlemek (istinşak).', delil: ile(ayet('Mâide 6', '5:6'), 'hidaye-gusul') },
    { ad: 'Bütün bedeni yıkamak', aciklama: 'Su, ulaştırılabilen her yere değmeli; kuru yer kalmamalı.', delil: ile(ayet('Mâide 6', '5:6'), 'hidaye-gusul') },
  ] },
  { kimlik: 'teyemmum', ad: 'Teyemmümün farzları', maddeler: [
    { ad: 'Niyet etmek', aciklama: 'Temizlenmek ya da namaz kılabilmek için yaptığını kalpten geçirmek.', delil: ile(ayet('Nisâ 43', '4:43'), 'hidaye-teyemmum-niyet') },
    { ad: 'İki vuruşla mesh', aciklama: 'Elleri temiz toprağa vurup yüzü, bir daha vurup dirseklerle birlikte kolları mesh etmek.', delil: ile(ayet('Nisâ 43', '4:43'), 'hidaye-teyemmum') },
  ] },
  { kimlik: 'namaz', ad: 'Namazın farzları', maddeler: [
    { ad: 'Hadesten temizlenmek', aciklama: 'Abdestsizsen abdest almak, gerekiyorsa gusletmek; su yoksa teyemmüm.', altGrup: DIS, delil: ile(ayet('Mâide 6', '5:6'), 'hidaye-sart-temizlik') },
    { ad: 'Necasetten temizlenmek', aciklama: 'Bedende, elbisede ve namaz kılınan yerde namaza engel pislik bulunmaması.', altGrup: DIS, delil: ile(ayet('Müddessir 4', '74:4'), 'hidaye-sart-temizlik') },
    { ad: 'Örtünmek', aciklama: 'Namazda örtülmesi gereken yerleri örtmek (setr-i avret).', altGrup: DIS, delil: ile(ayet('A‘râf 31', '7:31'), 'hidaye-sart-setr') },
    { ad: 'Kıbleye dönmek', aciklama: 'Kâbe’nin bulunduğu yöne yönelmek (istikbâl-i kıble).', altGrup: DIS, delil: ile(ayet('Bakara 144', '2:144'), 'hidaye-sart-kible') },
    { ad: 'Vakit', aciklama: 'Farz namazı kendi vakti girdikten sonra kılmak.', altGrup: DIS, delil: ile(ayet('Nisâ 103', '4:103'), 'kasani-vakit') },
    { ad: 'Niyet', aciklama: 'Hangi namazı kıldığını kalben bilmek.', altGrup: DIS, delil: ile(hdelil('“Ameller niyetlere göredir” (Buhârî 1)', 'ameller-niyete-buhari-1'), 'hidaye-sart-niyet') },
    { ad: 'İftitah tekbiri', aciklama: 'Namaza “Allahu ekber” diyerek başlamak.', altGrup: IC, delil: ile(ayet('Müddessir 3', '74:3'), 'hidaye-alti-farz') },
    { ad: 'Kıyam', aciklama: 'Gücü yetenin farz namazda ayakta durması.', altGrup: IC, delil: ile(ayet('Bakara 238', '2:238'), 'hidaye-alti-farz') },
    { ad: 'Kıraat', aciklama: 'Namazda Kur’an’dan bir miktar okumak.', altGrup: IC, delil: ile(ayet('Müzzemmil 20', '73:20'), 'hidaye-alti-farz') },
    { ad: 'Rükû', aciklama: 'Kıyamdan sonra eğilmek.', altGrup: IC, delil: ile(ayet('Hac 77', '22:77'), 'hidaye-alti-farz') },
    { ad: 'Secde', aciklama: 'Yere kapanmak; her rekâtta iki kez.', altGrup: IC, delil: ile(ayet('Hac 77', '22:77'), 'hidaye-alti-farz') },
    { ad: 'Son oturuş', aciklama: 'Namazın sonunda Tahiyyat okuyacak kadar oturmak (ka‘de-i ahîre).', altGrup: IC, delil: ile(hdelil('İbn Mes‘ûd’un teşehhüd hadisi (Ebû Dâvûd 970)', 'tesehhud-ibn-mesud-ebu-davud-970'), 'hidaye-alti-farz') },
  ] },
];

// ---------------------------------------------------------------- KONU
const konu = {
  baslik: '32 farz',
  soru: '32 farz nedir, nereden gelir?',
  bolum: 'ibadet',
  durum: 'incelemede',
  sira: 5,
  kisaCevap:
    '32 farz, dinin temelini akılda tutmak için ilmihal geleneğinde yapılmış bir listedir: imanın 6, İslam’ın 5, abdestin 4, guslün 3, teyemmümün 2 ve namazın 12 farzı. Liste sonradan düzenlendi; içindekiler ise ayet ve hadislerden gelir. İmanı ve İslam’ı Hz. Peygamber Cibrîl hadisinde tek tek saydı (Müslim 8). Abdestin dört farzı tek ayette toplanır: Mâide 6. Liste dinin tamamı değil, ilk basamağıdır.',
  gorsel: {
    tur: 'ozel', bilesen: 'FarzHaritasi', yer: 'ozet', ad: '32 farz haritası: her maddenin delili',
    veri: {
      aciklama: 'Altı grup, otuz iki madde. Bir maddeye dokun: ne demek ve neye dayanıyor, gör. Hanefî mezhebine göredir.',
      sayimNotu: '“32” sayısı bir ayette ya da hadiste geçmez; maddeleri akılda tutmak için ilmihal geleneğinde yapılmış bir toplamdır: 6 + 5 + 4 + 3 + 2 + 12. Listeyi ilk kimin düzenlediği bilinmiyor (Şengün 2018, s. 10).',
      gruplar,
    },
  },
  dayanaklar: ['ayet', 'hadis', 'icma'],
  ayetler: [],
  adimlarBasligi: 'Delil: bu maddeler neye dayanıyor?',
  hukumAdimlari: [
    { metin: 'İmanın altı şartı ile İslam’ın beş şartı tek bir hadiste yan yana durur. Cebrâil insan kılığında gelir, sorar; Hz. Peygamber sayar. Sonunda “size dininizi öğretmeye geldi” buyurur. Yani dinin temelini maddeler hâlinde öğretmek, bizzat bu hadisin yöntemidir.', dayanak: 'hadis', hadisler: ['cibril-hadisi-muslim-8'], atiflar: [] },
    { metin: 'Beş şartı başka bir hadis bir binaya benzetir: İslam beş temel üzerinde yükselir. Bu temellerin farz olduğunda Müslümanlar birleşmiştir: el-Hidâye zekât ve ramazan orucu için, Kâsânî de namaz için icmâyı (âlimlerin görüş birliğini) kaydeder.', dayanak: 'icma', hadisler: ['bes-esas-buhari-8'], atiflar: [atif('kasani-namaz'), atif('hidaye-zekat'), atif('hidaye-oruc')] },
    { metin: 'Abdest, gusül ve teyemmüm aynı ayette buluşur: Mâide 6. Hanefî fıkhının temel kitaplarından el-Hidâye, abdestin farzlarını anlatmaya bu ayetle başlar ve “bu metinle” der: üç uzvu yıkamak, başı mesh etmek.', dayanak: 'ayet', atiflar: [atif('hidaye-abdest')] },
    { metin: 'Namazın farzları da tek tek ayetlere bağlanır. el-Hidâye iftitah tekbiri, kıyam, kıraat, rükû ve secde için birer ayet, son oturuş için bir hadis gösterir.', dayanak: 'ayet', atiflar: [atif('hidaye-alti-farz')] },
    { metin: 'Son adım toplamadır: 6 + 5 + 4 + 3 + 2 + 12 = 32. Maddeler ayet ve hadislere dayanır, toplamı ise öğretmenler yapmıştır.', dayanak: 'akil', atiflar: [atif('sengun-tanim')] },
  ],
  bolumler: [
    { baslik: '“32” sayısı nereden geliyor?', metin:
      'Bu sayı, ilmihal geleneğinin armağanıdır. İlmihal, her Müslümanın günlük hayatta bilmesi gerekenleri kısaca anlatan el kitabıdır. Bu kitaplar uzun konuları kısa cümlelere indirir ki ezberlensin, akılda kalsın. “Otuz iki farz” ve daha geniş olan “elli dört farz” böyle doğmuş iki listedir.\n\nListeyi ilk kimin düzenlediğini bilmiyoruz; bu konuyu inceleyen araştırmacı da bunun meçhul olduğunu söyler. Bildiğimiz, listenin halk arasında çok sevildiğidir: Bir zamanlar evlenecek delikanlıya otuz iki farz saydırılır, sayamayana kız verilmezmiş.',
      atiflar: [atif('sengun-ezber'), atif('sengun-mechul'), atif('sengun-evlilik'), atif('arpagus-kolay')] },
    { baslik: 'İmanın altı şartı', metin:
      'İman kalbin kabul etmesidir. Bakara 285 müminlerin neye inandığını sayar: Allah’a, meleklerine, kitaplarına, peygamberlerine. Nisâ 136 bunlara ahiret gününü ekler. Kaderi ise altıncı madde olarak Cibrîl hadisi açıkça söyler.\n\nEbû Hanîfe’ye nispet edilen el-Fıkhu’l-ekber de inancı aynı sırayla başlatır: Allah, melekler, kitaplar, peygamberler, öldükten sonra dirilmek ve kader.',
      ayetler: ['2:285', '4:136'], atiflar: [atif('ibn-kesir-iman'), atif('ibn-kesir-136'), atif('fikhul-ekber-alti')] },
    { baslik: 'İslam’ın beş şartı', metin:
      'İman içeride, bu beşi dışarıdadır: söz, namaz, mal, beden ve yolculukla yapılan ibadet. Şehadet kapıdır; namaz her günün, oruç her yılın ibadetidir. Zekât yeterli malı olana, hac gücü yetene farzdır ve hac ömürde bir kez gerekir.',
      ayetler: ['2:43', '2:183', '3:97'], atiflar: [atif('hidaye-hac')] },
    { baslik: 'Temizliğin farzları: abdest, gusül, teyemmüm', metin:
      'Abdestte dört farz vardır: yüzü, dirseklerle birlikte kolları, topuk kemikleriyle birlikte ayakları yıkamak ve başın en az dörtte birini mesh etmek (ıslak eli sürmek). Dörtte bir ölçüsü, Hz. Peygamber’in başının ön kısmını mesh ettiği hadisten çıkarılmıştır.\n\nGusülde (boy abdestinde) farz üçtür: ağzı çalkalamak, burna su çekmek, bütün bedeni yıkamak. Ayet cünüp olana iyice temizlenmeyi emreder. Hanefîler bundan şunu anlar: su nereye ulaşabiliyorsa orası yıkanır, ağız ve burun da buna girer.\n\nSu yoksa ya da kullanılamıyorsa teyemmüm yapılır. Farzı ikidir: niyet etmek ve temiz toprağa iki kez vurup birinde yüzü, ötekinde kolları mesh etmek.',
      ayetler: ['5:6', '4:43'], hadisler: ['percem-meshi-muslim-274', 'peygamberin-guslu-buhari-259'],
      atiflar: [atif('nur-abdest'), atif('hidaye-bas'), atif('hidaye-gusul'), atif('hidaye-teyemmum-niyet'), atif('hidaye-teyemmum')] },
    { baslik: 'Namazın on iki farzı', metin:
      'Altısı namaza hazırlıktır; bunlara şart denir: hadesten temizlenmek (abdest, gerekiyorsa gusül), necasetten temizlenmek (beden, elbise ve yerdeki pislik), örtünmek, kıbleye dönmek, vaktin girmesi ve niyet.\n\nAltısı namazın içindedir; bunlara rükün denir: iftitah tekbiri (başlangıç tekbiri), kıyam (ayakta durmak), kıraat (Kur’an okumak), rükû (eğilmek), secde ve son oturuş. Bunlardan biri eksik kalırsa namaz tamam olmaz.',
      ayetler: ['7:31', '2:144', '4:103', '74:3', '74:4', '2:238', '73:20', '22:77'], hadisler: ['temizliksiz-namaz-muslim-224', 'ameller-niyete-buhari-1', 'namazin-anahtari-ebu-davud-61'],
      atiflar: [atif('hidaye-sart-temizlik'), atif('hidaye-sart-setr'), atif('hidaye-sart-kible'), atif('kasani-vakit'), atif('hidaye-sart-niyet'), atif('nur-yirmi-yedi')] },
    { baslik: 'Farz, vacip, sünnet: aralarındaki fark ne?', metin:
      'Hanefî âlimleri dinin istediklerini delilinin gücüne göre ayırır.\n\nFarz: Kesin delille sabit olan emir: ayet, tevatürle (yalan üzerinde birleşmesi düşünülemeyecek kadar çok kişiyle) gelen hadis ya da icmâ. Yapmamak günahtır; farz olduğunu inkâr etmek ise insanı dinden çıkarır. Örnek: namazda rükû.\n\nVacip: Yapılması yine gerekir, ama delili farzınki kadar kesin değildir. Örnek: namazda Fâtiha okumak, vitir namazı.\n\nSünnet: Hz. Peygamber’in izlediği yol. Cemaat ve ezan gibi kuvvetli olanları bırakmak kınanır; bir kısmını yapmak güzeldir, bırakmakta sakınca yoktur.\n\nNafile: Fazladan yapılan ibadet. Yapan sevap kazanır, yapmayan ceza görmez.\n\nOtuz iki farz bu dört basamağın ilkinden seçilmiş maddelerdir. Fâtiha’nın listede olmaması bundandır: Hanefîlere göre farz değil, vaciptir.',
      atiflar: [atif('serahsi-farz'), atif('serahsi-farz-hukmu'), atif('serahsi-vacip'), atif('serahsi-sunnet'), atif('serahsi-nafile'), atif('hidaye-fatiha')] },
  ],
  hikmetBasligi: 'Hikmeti: neden sayılı, neden kısa?',
  hikmetler: [
    { baslik: 'Sınırı belli olan yük hafiftir', metin: 'Serahsî, “farz” kelimesinin “ölçüsü belirlenmiş” demek olduğunu hatırlatır ve bunda bir kolaylık görür: Allah’ın istediği sayılı ve sonludur ki yerine getirmek bize zor gelmesin. Ne yapacağını bilmeyen bunalır; nereden başlayacağını bilen yola çıkar.', atiflar: [atif('serahsi-kolaylik')] },
    { baslik: 'Akılda kalan bilgi hayata girer', metin: 'Bu listeler, dinin esaslarını kısa cümlelere dönüştürüp ezberlemeyi ve zihne yerleştirmeyi kolaylaştırmak için yazıldı. Bazıları şiir hâline bile getirildi.', atiflar: [atif('sengun-ezber')] },
  ],
  itirazlar: [
    { itiraz: 'Kur’an’da da hadiste de “32 farz” diye bir liste yok. O zaman bu sonradan uydurulmuş bir şey değil mi?',
      cevap: 'Liste sonradan yapıldı, bu doğru. Ama uydurma olması için içindekilerin asılsız olması gerekirdi. Her maddenin arkasında bir ayet ya da hadis var; haritada maddeye dokununca görürsün. Yapılan iş, dağınık duran bilgiyi yan yana koymaktır; Hz. Peygamber’in Cibrîl hadisinde imanı ve İslam’ı sayarak öğretmesine de benzer.\n\nYanlış olan, sayıyı kutsallaştırmaktır. “32” dinin bir emri değildir. Sayıyı unutan bir şey kaybetmez; maddeleri bilmek ve yaşamak önemlidir.',
      atiflar: [atif('sengun-mechul'), atif('hidaye-alti-farz')] },
    { itiraz: 'Dürüstlük, adalet, anne babaya iyilik listede yok. Din otuz iki maddelik bir ezbere mi indirgeniyor?',
      cevap: 'Bu uyarı haklı: Otuz iki farz, farzların tamamı değildir ve öyle öğretilirse yanıltır. Liste inancın ve namaza hazırlığın temel bilgisini verir. Ahlakla ilgili görevler daha geniş olan “elli dört farz” listesinde yer alır: yalan yere yemin etmemek, tartıyı doğru yapmak, yetimin malını korumak, kibri bırakmak gibi.\n\nBaşlangıç için sade olmak ise kusur değildir. Bir adam gelip İslam’ı sorduğunda Hz. Peygamber de ona önce temel ibadetleri söylemişti.',
      hadisler: ['bir-gunde-bes-namaz-buhari-46'], atiflar: [atif('sengun-54')] },
    { itiraz: 'Fıkıh kitapları bile sayıda anlaşamıyor. Biri namazın farzı altı, biri yirmi yedi diyor. Hangisi doğru?',
      cevap: 'İkisi de aynı namazı anlatır, yalnız sayma biçimleri farklıdır. el-Hidâye yalnız namazın içindeki farzları sayar ve altıda durur. Nûru’l-îzâh ise şartları, rükünleri ve onların ayrıntılarını tek listeye koyar; böylece yirmi yediye çıkar. Gusülde de öyledir: biri “bütün bedeni yıkamak” der geçer, öteki göbek çukurunu, bıyık altını ayrı ayrı yazar.\n\nBu yüzden sayı değil, içerik esastır. İlmihallerin on ikisi bu içeriğin en kolay ezberlenen özetidir.',
      atiflar: [atif('hidaye-alti-farz'), atif('nur-yirmi-yedi'), atif('hidaye-gusul'), atif('nur-gusul')] },
  ],
  mezhepler: [],
  gorusAyriligi: {
    metin: 'Bu sayfa Hanefî mezhebine göredir; öteki mezheplerde farzların sayısı ve ayrıntısı farklıdır. Mezhebin içinde de iki noktada farklı değerlendirme vardır: iftitah tekbiri ile son oturuşun “rükün” sayılıp sayılmaması. Adı ne olursa olsun, ikisi de yerine getirilmesi gereken bir farzdır.',
    atiflar: [atif('hidaye-tahrime-sart'), atif('nur-dort-rukun')],
  },
  gorusler: [],
  bolumler2: undefined,
  tefsirler: [],
  terimler: ['farz', 'vacip', 'sunnet', 'nafile', 'ilmihal', 'sart-namaz', 'rukun', 'hades', 'necaset', 'setr-i-avret', 'istikbal-i-kible', 'gusul', 'mazmaza', 'istinsak', 'mesh', 'teyemmum', 'iftitah-tekbiri', 'kiyam', 'kiraat', 'ruku', 'secde', 'kade-i-ahire', 'icma', 'haber-i-vahid', 'tadil-i-erkan', 'kader'],
  ilgili: ['namaz-nasil-kilinir', 'namaz', 'teyemmum'],
  etiketler: ['32 farz', 'ilmihal', 'namaz', 'abdest', 'iman'],
};
delete konu.bolumler2;
konu.bolumler.push(
  { baslik: 'Şart mı, rükün mü? İftitah tekbiri ve son oturuş', katman: 'derin', metin:
    'Kâsânî ikisini şöyle ayırır: Namazın başından sonuna kadar süren şey şarttır (temizlik, kıble gibi); bitip yerini başkasına bırakan şey rükündür (kıyam, rükû gibi).\n\nİlmihaller iftitah tekbirini “içindeki farzlar” arasında öğretir. el-Hidâye ise onu altı farzın içinde saydığı hâlde, bir sonraki sayfada bunun Hanefîlere göre teknik olarak bir şart olduğunu söyler. Kâsânî’nin altı rüknünde de tekbir yoktur; onun yerine bir rükünden ötekine geçiş vardır. Son oturuşu ise Kâsânî asıl rükünlerden saymaz, ama farz olduğunu belirtir. Nûru’l-îzâh dört rükün sayar ve son oturuşun da rükün olduğunu “denilmiştir” diye aktarır.',
    atiflar: [atif('kasani-rukun-sart'), atif('hidaye-tahrime-sart'), atif('kasani-alti-rukun'), atif('nur-dort-rukun')] },
  { baslik: 'Son oturuşun delili', katman: 'derin', metin:
    'On iki farz içinde delili en çok konuşulan son oturuştur. el-Hidâye, Hz. Peygamber’in İbn Mes‘ûd’a teşehhüdü öğrettikten sonra “bunu söylediğinde ya da yaptığında namazın tamamlanır” dediği rivayete dayanır. Hadisin aslı sahihtir. Bu son cümlenin Hz. Peygamber’e mi, yoksa İbn Mes‘ûd’a mı ait olduğu ise hadisçiler arasında tartışılmıştır; ayrıntısı hadis kartındadır.',
    hadisler: ['tesehhud-ibn-mesud-ebu-davud-970'], atiflar: [atif('hidaye-alti-farz')] },
  { baslik: 'Teyemmümün farzları kitaplarda nasıl geçer?', katman: 'derin', metin:
    'Ezberlenen “iki farz”, el-Hidâye’deki iki cümlenin özetidir: niyet farzdır, teyemmüm iki vuruştur. Nûru’l-îzâh aynı bilgiyi başka türlü dizer: niyeti ve iki vuruşu sekiz geçerlilik şartının içinde sayar, rükün olarak yüzü ve kolları mesh etmeyi verir. Yapılan iş aynıdır.\n\nİki vuruşu bildiren rivayetlerin sıhhati ve tek vuruşu anlatan Ammâr hadisi, bu sitedeki teyemmüm sayfasında ayrıca ele alınır.',
    atiflar: [atif('hidaye-teyemmum'), atif('nur-teyemmum-sart'), atif('nur-teyemmum-rukun')] },
  { baslik: 'Neden kimi şey farz, kimi şey vacip?', katman: 'derin', metin:
    'Serahsî bunu rükû ve secde üzerinden anlatır. Rükû ve secdenin kendisi ayetle sabittir, bu yüzden farzdır. Ta‘dîl-i erkân (rükünlerin hakkını vermek, acele etmemek) ise haber-i vâhidle, yani tevatür derecesine ulaşmayan hadisle sabittir. Onu farz saymak bu delili olduğundan yukarı çıkarmak, hiç dikkate almamak ise aşağı düşürmek olur. Vacip, bu ikisinin arasında kalan yerdir.\n\nBu titizlik okura şunu söyler: “Listede yok” demek “önemsiz” demek değildir. Vacipler de yerine getirilmesi gereken görevlerdir.',
    atiflar: [atif('serahsi-tadil'), atif('serahsi-vacip')] },
  { baslik: 'Elli dört farz nedir?', katman: 'derin', metin:
    'Otuz iki farzın yanında dolaşan ikinci liste elli dört farzdır. Bu liste inanç ve ibadetin yanına ahlakı da koyar; ilk maddesi Allah’ı anmak ve O’na ibadet etmektir. Hasan-ı Basrî’den rivayet edildiği söylenir. Araştırmacı Nesibe Kablander, bunun onun yazdığı bir kitap gibi değil, öğrencilerinin aktarıp derlediği bir tasnif gibi görülmesinin daha doğru olacağını belirtir.',
    atiflar: [atif('kablander-genel'), atif('kablander-hasan'), atif('sengun-54')] },
);

// ---------------------------------------------------------------- DENETİM
const say = Object.fromEntries(gruplar.map((g) => [g.kimlik, g.maddeler.length]));
if (Object.values(say).reduce((a, b) => a + b) !== 32) throw new Error('Toplam 32 değil: ' + JSON.stringify(say));
const kelime = konu.kisaCevap.split(/\s+/).length;
if (kelime > 80) throw new Error(`Özet ${kelime} kelime`);
const metindeki = new Set(konu.bolumler.flatMap((b) => b.ayetler ?? []));
const hadisKimlikleri = new Set([...konu.bolumler, ...konu.hukumAdimlari, ...konu.itirazlar].flatMap((b) => b.hadisler ?? []));
const adresler = new Set(JSON.stringify({ ...konu, gorsel: null }).match(/https:\/\/[^"]+/g));
for (const m of gruplar.flatMap((g) => g.maddeler)) {
  if (m.delil.ayet && !metindeki.has(m.delil.ayet)) throw new Error('Ayet metinde yok: ' + m.delil.ayet);
  if (m.delil.hadis && !hadisKimlikleri.has(m.delil.hadis)) throw new Error('Hadis metinde yok: ' + m.delil.hadis);
  if (m.delil.kaynak && !adresler.has(m.delil.kaynak.url)) throw new Error('Kaynak metinde yok: ' + m.delil.kaynak.ad);
}
console.log('Özet kelime:', kelime, '| gruplar:', JSON.stringify(say));

const NOT = '# Bu içerik İNCELEMEDEDİR. Kaynaklarıyla karşılaştırılıp onaylanmadan "durum: onayli" yapılmamalıdır.\n';
const yeni = (yol) => !existsSync(join(KOK, yol)) || readFileSync(join(KOK, yol), 'utf8').startsWith('# otuz-iki-farz\n');
dosyalariYaz(KOK, {
  ...Object.fromEntries(Object.entries(kaynaklar).map(([id, k]) => [`src/content/kaynaklar/${id}.yaml`, '# otuz-iki-farz\n' + yaz(k, 0) + '\n']).filter(([yol]) => yeni(yol))),
  'src/content/konular/otuz-iki-farz.md': `---\n${NOT}${yaz(konu, 0)}\n---\n`,
  ...Object.fromEntries(Object.entries(hadisler).map(([id, h]) => [`src/content/hadisler/${id}.yaml`, '# otuz-iki-farz\n' + NOT + yaz(h, 0) + '\n']).filter(([yol]) => yeni(yol))),
});
