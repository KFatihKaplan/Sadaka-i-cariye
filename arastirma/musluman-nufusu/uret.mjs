// MÜSLÜMAN NÜFUSU KONUSUNU ÜRETEN BETİK
// Türkçe metin burada yazılıdır; özgün alıntı, sayfa ve adresler topla.mjs'nin ürettiği JSON'lardan kopyalanır.
// Çalıştırmak için: node arastirma/musluman-nufusu/uret.mjs --yaz
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { dosyalariYaz, temizle, yamlYaz as yaz } from '../../scripts/lib/icerik-yaz.mjs';

const BURASI = dirname(fileURLToPath(import.meta.url));
const KOK = join(BURASI, '..', '..');
const oku = (ad) => JSON.parse(readFileSync(join(BURASI, ad), 'utf8')).kayitlar;
const alintilar = oku('alintilar.json');
const hadisKayitlari = oku('hadisler.json');
const bul = (liste, id) => liste.find((k) => k.id === id) ?? (() => { throw new Error('Araştırma kaydı yok: ' + id); })();
const atif = (id) => {
  const k = bul(alintilar, id);
  return { kaynak: k.eser, yer: k.yer, url: k.url, alinti: temizle(k.ozgun_metin), ...(k.dil && { alintiDili: k.dil }) };
};
/** Aynı eserin aynı sayfasından gelen alıntılar tek atıfta toplanır (araya […] girer). */
const atiflar = (...idler) => {
  const liste = [];
  for (const a of idler.map(atif)) {
    const ayni = liste.find((x) => x.url === a.url && x.yer === a.yer);
    if (ayni) ayni.alinti += ' […] ' + a.alinti;
    else liste.push(a);
  }
  return liste;
};

const H = {
  'peygamber-tek-basina-muslim-220': { kaynak: 'muslim', numara: '220', numaralandirma: 'Muhammed Fuâd Abdülbâkî numarası', ravi: 'İbn Abbas', sihhat: 'sahih', hukmuVeren: "Müslim'in Sahîh'inde yer alır", not: 'Uzun bir hadisin yalnız baş tarafı verilmiştir. Devamında Hz. Peygamber\'e kendi ümmetinin büyük bir kalabalık olarak gösterildiği anlatılır.', ceviri: 'Ümmetler bana gösterildi. Yanında küçük bir toplulukla bir peygamber gördüm; yanında bir iki kişiyle bir peygamber gördüm; yanında hiç kimse bulunmayan peygamber de gördüm.' },
  'sel-kopugu-ebu-davud-4297': { kaynak: 'ebu-davud', numara: '4297', numaralandirma: 'Şuayb el-Arnaût tahkikli baskı', ravi: 'Sevbân', sihhat: 'hasen', hukmuVeren: 'Şuayb el-Arnaût: “hasen hadis; bu senedi ise zayıf, fakat başka yoldan desteklenmiştir”', not: 'Senetteki Ebû Abdüsselâm bilinmeyen bir râvidir. Arnaût, Ahmed b. Hanbel\'in başka bir yoldan aktardığı rivayetin senedini hasen sayar; sözün Sevbân\'ın kendi sözü olarak aktarıldığı rivayetler de vardır.', ceviri: 'Resûlullah (s.a.v.) “Yemek yiyenlerin birbirini sofraya çağırdığı gibi, milletler de size karşı birbirini çağıracak” buyurdu. Biri “O gün sayımız az olduğu için mi?” diye sordu. “Hayır, o gün çok olacaksınız; ama selin sürüklediği çerçöp gibi olacaksınız. Allah düşmanınızın kalbinden size duyduğu çekinmeyi alacak, sizin kalbinize de ‘vehn’ atacak” buyurdu. “Vehn nedir, ey Allah\'ın elçisi?” denince “Dünya sevgisi ve ölümden hoşlanmamak” buyurdu.' },
  'cok-dogurgan-ebu-davud-2050': { kaynak: 'ebu-davud', numara: '2050', numaralandirma: 'Şuayb el-Arnaût tahkikli baskı', ravi: 'Ma‘kıl b. Yesâr', sihhat: 'belirtilmemis', hukmuVeren: 'Şuayb el-Arnaût: “senedi güçlü” (isnâduhû kavî); İbn Hibbân\'ın Sahîh\'inde de yer alır', not: 'Arnaût sahih ya da hasen demeyip yalnız “senedi güçlü” ifadesini kullanır; bu yüzden derece alanı boş bırakıldı. Enes\'ten gelen benzer bir rivayetin senedini de güçlü sayar.', ceviri: 'Bir adam Peygamber\'e (s.a.v.) gelip “Soylu ve güzel bir kadın buldum, fakat çocuğu olmuyor; onunla evleneyim mi?” diye sordu. “Hayır” buyurdu. Adam ikinci kez geldi, yine uygun görmedi. Üçüncü gelişinde şöyle buyurdu: “Sevgi dolu ve doğurgan kadınlarla evlenin; çünkü ben diğer ümmetlere karşı sizin çokluğunuzla övüneceğim.”' },
};
const hadisler = Object.fromEntries(Object.entries(H).map(([id, h]) => {
  const k = bul(hadisKayitlari, id);
  return [id, { durum: 'incelemede', kaynak: h.kaynak, numara: h.numara, numaralandirma: h.numaralandirma, bolum: k.bab?.replace(/^\[|\]$/g, ''), ravi: h.ravi, sihhat: h.sihhat, hukmuVeren: h.hukmuVeren, not: h.not, digerKaynaklar: [], url: k.url, ceviriTuru: 'editor-meali', ceviri: h.ceviri, arapca: temizle(k.ozgun_metin) }];
}));

const RAPOR = bul(alintilar, 'pew-2035').url;
const ESKI = bul(alintilar, 'pew-2015').url;
const kaynaklar = {
  'pew-dinlerin-gelecegi-2026': { yazar: 'Pew Research Center (Conrad Hackett ve diğerleri)', eser: 'The Future of World Religions: Population Growth Projections, 2020-2070', baski: '18 Kasım 2026, doi: 10.58094/qx43-nn81', url: RAPOR, tur: 'rapor', dil: 'en' },
  'pew-dinlerin-gelecegi-2015': { yazar: 'Pew Research Center', eser: 'The Future of World Religions: Population Growth Projections, 2010-2050', baski: '2 Nisan 2015', url: ESKI, tur: 'rapor', dil: 'en' },
};

const konu = {
  baslik: 'İslam 2035\'te en kalabalık din mi olacak?',
  soru: 'İslam 2035\'te en kalabalık din mi olacak?',
  bolum: 'sorular',
  sira: 14,
  durum: 'incelemede',
  kisaCevap:
    'Pew Araştırma Merkezi\'nin Kasım 2026 projeksiyonuna göre evet: 2035\'te 2,57 milyar Müslüman, 2,52 milyar Hristiyan bekleniyor. Bu bir kehanet değil, bugünkü eğilimler sürerse çıkacak sonuç. Ana sebep din değiştirme değil, doğumlar: Müslümanlar daha genç ve ortalama daha çok çocuk sahibi. Fakat kalabalık olmak bir dinin doğru olduğunu göstermez. Kur\'an da çoğunluğu hakikatin ölçüsü saymaz.',
  gorsel: {
    tur: 'ozel', bilesen: 'NufusGrafigi', ad: 'Nüfus grafiği ve “ya şöyle olsaydı?”',
    veri: {
      baslik: 'İki din, elli yıl',
      gruplar: ['Müslümanlar', 'Hristiyanlar'],
      sayi: {
        sekme: 'Kaç kişi?',
        giris: 'Bir yıl seç, iki sayıyı karşılaştır.',
        birim: 'milyar',
        noktalar: [
          { yil: 2020, tur: 'tahmin', degerler: [2.02, 2.27], cumle: '2020\'de Hristiyanlar yaklaşık 250 milyon kişi daha kalabalıktı.' },
          { yil: 2035, tur: 'projeksiyon', degerler: [2.57, 2.52], cumle: '2035\'te Müslümanların yaklaşık 50 milyon farkla öne geçmiş olması bekleniyor.' },
          { yil: 2070, tur: 'projeksiyon', degerler: [3.64, 2.96], cumle: '2070\'te fark yaklaşık 680 milyona çıkabilir. Tahmin uzadıkça belirsizlik artar.' },
        ],
        not: '2020 değerleri nüfus sayımı ve araştırmalara dayalı tahmin, sonrakiler projeksiyondur. Üç nokta düz çizgiyle birleştirildi; çizgilerin kesiştiği yer kesin yıl olarak okunmamalı.',
      },
      neden: {
        sekme: 'Neden?',
        giris: 'Fark daha çok doğumlardan ve genç nüfustan geliyor.',
        olcumler: [
          { ad: 'Kadın başına çocuk (2020-2025)', satirlar: [{ ad: 'Müslümanlar', deger: 3.1, yazi: '3,1' }, { ad: 'Hristiyanlar', deger: 2.5, yazi: '2,5' }] },
          { ad: 'Ortanca yaş (2020)', satirlar: [{ ad: 'Müslümanlar', deger: 24, yazi: '24' }, { ad: 'Hristiyanlar', deger: 31, yazi: '31' }] },
          { ad: 'Müslümanlar: 2020-2070 değişiminin kaynağı', satirlar: [{ ad: 'Doğumlar eksi ölümler', deger: 1624.3, yazi: '+1,62 milyar' }, { ad: 'Din değiştirme (net)', deger: 7.68, yazi: '−7,7 milyon' }] },
          { ad: 'Hristiyanlar: 2020-2070 değişiminin kaynağı', satirlar: [{ ad: 'Doğumlar eksi ölümler', deger: 791.61, yazi: '+792 milyon' }, { ad: 'Din değiştirme (net)', deger: 104.9, yazi: '−105 milyon' }] },
        ],
        not: 'Son iki kutuda çubuklar aynı ölçektedir. Eksi değerler taralı çizildi.',
      },
      senaryo: {
        sekme: 'Ya şöyle olsaydı?',
        giris: 'Varsayım değişince Müslümanların öne geçme zamanı da değişiyor.',
        ilkYil: 2030, sonYil: 2075,
        satirlar: [
          { ad: 'Bugünkü eğilimler sürerse', yil: 2035, yazi: '2035\'e kadar', aciklama: 'Raporun ana senaryosu.' },
          { ad: 'Aynı ülkedeki dinlerin doğurganlığı eşit olsaydı', yil: 2040, yazi: '2040\'a kadar', aciklama: 'Yalnız beş yıl gecikirdi. Ülkeler arasındaki fark ve genç nüfus yine etkili.' },
          { ad: 'Hiç kimse din değiştirmeseydi', yazi: 'Yine öne geçerdi', aciklama: 'Rapor bu senaryo için yıl vermiyor.' },
          { ad: 'Pew\'in 2015\'teki eski projeksiyonu', yil: 2070, yazi: '2070 civarı', aciklama: 'O gün eşitlik bu kadar geç bekleniyordu. Veri ve yöntem değişti; iki rapor doğrudan karşılaştırılamaz.' },
        ],
        not: 'Son satır, projeksiyonların yeni veriyle ne kadar değişebildiğini gösterir.',
      },
      kaynaklar: [{ ad: 'Pew Research Center, 18 Kasım 2026 (s. 6, 21, 23, 43, 51, 71, 89)', url: RAPOR }, { ad: 'Pew Research Center, 2 Nisan 2015 (s. 14)', url: ESKI }],
    },
  },
  dayanaklar: ['veri', 'ayet', 'hadis'],
  adimlarBasligi: 'Delil: bu sonuca nasıl varılıyor?',
  hukumAdimlari: [
    { metin: 'Başlangıç noktası 2020. Nüfus sayımları ve araştırmalardan her dinin büyüklüğü ve yaş dağılımı tahmin edildi: yaklaşık 2,02 milyar Müslüman, 2,27 milyar Hristiyan.', dayanak: 'veri', atiflar: atiflar('pew-grafik') },
    { metin: 'Doğurganlık farkı eklendi. 2020-2025 döneminde kadın başına ortalama çocuk sayısı Müslümanlarda 3,1, Hristiyanlarda 2,5, dünya genelinde 2,3. Model bu farkın sonsuza dek sürmesini beklemiyor; ülke içinde yavaş yavaş kapanacağını varsayıyor.', dayanak: 'veri', atiflar: atiflar('pew-oranlar', 'pew-varsayim') },
    { metin: 'Yaş farkı eklendi. Ortanca yaş, nüfusu tam ortadan ikiye bölen yaştır. 2020\'de Müslümanlarda 24, Hristiyanlarda 31\'di. Genç bir toplulukta anne baba olma çağına girecek daha çok insan vardır.', dayanak: 'veri', atiflar: atiflar('pew-yas-gruplar') },
    { metin: 'Sonuç: Müslümanların 2035\'e kadar hem sayıca hem dünya nüfusundaki pay olarak Hristiyanları geçmesi bekleniyor. İki topluluk da büyüyor; biri diğerini eritmiyor.', dayanak: 'veri', atiflar: atiflar('pew-hristiyan', 'pew-2035') },
  ],
  bolumler: [
    { baslik: 'Asıl etken doğurganlık mı?', metin:
      'Büyük ölçüde evet. Rapora göre büyük dinlere yeni katılanların en büyük kaynağı, din değiştiren yetişkinler değil, o topluluğun içine doğan bebekler.\n\nAma işin bir inceliği var. Araştırmacılar “aynı ülkede yaşayan bütün dinlerin doğurganlığı eşit olsaydı ne olurdu?” diye de hesapladı. Müslümanlar yine öne geçiyor, yalnız beş yıl geç: 2040\'ta. Çünkü bu hesap yalnız ülke içindeki farkı siliyor; doğurganlık asıl ülkeden ülkeye çok değişiyor. Müslüman nüfus da daha genç. Yani en doğru cümle şu: büyümenin kaynağı doğumlar; doğumları artıran da hem çocuk sayısı hem gençlik.',
      atiflar: atiflar('pew-bebek', 'pew-farksiz', 'pew-farksiz-not', 'pew-iki-ustunluk') },
    { baslik: 'Kalabalık olmak haklı olmak mıdır?', metin:
      'Hayır. Yüzyıllardır dünyanın en kalabalık dini Hristiyanlıktı. Sayı doğruluğun ölçüsü olsaydı, hakikat nüfus sayımıyla el değiştirirdi.\n\nKur\'an da Hz. Peygamber\'i, yeryüzündekilerin çoğuna uymanın insanı yoldan saptırabileceği konusunda uyarır. Taberî\'ye göre ayetin sebebi, o gün çoğunluğun yanlış inançta olması ve bilgiye değil zanna dayanmasıydı. Buradan “çoğunluk hep yanılır” sonucu da çıkmaz. Çıkan şu: Bir görüşün değeri taraftar sayısıyla değil, deliliyle ölçülür.\n\nBir hadiste de yanında hiç kimse olmayan peygamberden söz edilir. Sayı ölçü olsaydı o peygamberin haksız olması gerekirdi.',
      ayetler: ['6:116'], hadisler: ['peygamber-tek-basina-muslim-220'], atiflar: atiflar('pew-yuzyillar', 'taberi-6-116', 'taberi-6-116-kim', 'taberi-6-116-zan') },
    { baslik: 'Hikmet: bu sayıya nasıl bakmalı?', metin:
      'Kur\'an, Müslümanların kendi çokluklarını beğendiği bir günü hatırlatır. Huneyn\'de rivayete göre on iki bin kişiydiler; kalabalık hoşlarına gitmişti, ama işe yaramadı ve önce bozguna uğradılar. İbn Kesîr bu ayetten şunu çıkarır: Yardım Allah\'tandır, topluluk az da olsa çok da olsa.\n\nBaşka bir hadis daha da çarpıcıdır: Sayıca çok, ama selin sürüklediği çerçöp kadar etkisiz bir topluluktan söz eder. Bu yüzden 2035 haberi övünme sebebi değil, belki bir sorudur: Çok olacağız, peki nasıl insanlar olacağız?',
      ayetler: ['9:25'], hadisler: ['sel-kopugu-ebu-davud-4297'], atiflar: atiflar('ibn-kesir-9-25', 'taberi-9-25-sayi', 'taberi-9-25') },
    { katman: 'derin', baslik: 'Projeksiyon ne kadar güvenilir?', metin:
      'Pew sonucu “şöyle olacak” diye değil, “eğilimler sürerse şöyle olur” diye sunuyor. Savaş, salgın, afet ya da büyük bir toplumsal değişim hesapta yok. Eğitim ve kalkınma arttıkça insanların dinle bağının nasıl değişeceği de modellenmiyor.\n\nDaha açık bir uyarı: Aynı kurum 2015\'te iki dinin ancak 2070 civarında eşitleneceğini hesaplamıştı. Yeni raporda bu tarih 2035\'e indi. Pew, kullanılan veri ve yöntem değiştiği için iki raporun doğrudan karşılaştırılamayacağını söylüyor. Yine de bu fark, kesin konuşmamak için iyi bir sebep.',
      atiflar: atiflar('pew-kehanet', 'pew-uyari', 'pew-ekonomi', 'pew-2015', 'pew-karsilastirma') },
    { katman: 'derin', baslik: 'Müslümanlar nerede yaşıyor, nerede yaşayacak?', metin:
      '2020\'de Müslümanların yarıya yakını beş ülkedeydi: Endonezya (239 milyon), Pakistan (227), Hindistan (213), Bangladeş (151) ve Nijerya (120). 2070\'te Pakistan\'ın 461 milyonla ilk sıraya çıkması, onu Hindistan ve Nijerya\'nın izlemesi bekleniyor.\n\nAğırlık Afrika\'ya kayıyor. Sahra altı Afrika\'nın dünya Müslümanları içindeki payının 9 puan artıp %27\'ye çıkması, Asya-Pasifik\'in payının ise %59\'dan %50\'ye inmesi öngörülüyor. Aynı bölge Hristiyan nüfusu da büyütüyor.',
      atiflar: atiflar('pew-bes-ulke', 'pew-2070-ulke', 'pew-bolge', 'pew-afrika') },
    { katman: 'derin', baslik: '2070\'e bakınca', metin:
      'Eğilimler sürerse 2070\'te yaklaşık 3,64 milyar Müslüman ve 2,96 milyar Hristiyan olacak. Elli yılda Müslümanların %80, Hristiyanların %30, dünya nüfusunun %29 artması bekleniyor.\n\nSayılırken mezhep ayrımı yapılmıyor: Bütün Hristiyan toplulukları tek grup, bütün Müslümanlar da tek grup. Ölçü, kişinin kendini hangi dinden saydığıdır; ne kadar inandığı ya da ibadet ettiği değil.',
      atiflar: atiflar('pew-2070', 'pew-kimlik', 'pew-tanim') },
  ],
  itirazlar: [
    { itiraz: 'Bu büyüme İslam\'ın ikna gücünü değil, doğum oranını gösterir. Hatta rapora göre Müslümanlıktan ayrılanlar, katılanlardan biraz fazla. O hâlde övünülecek bir şey yok.', cevap:
      'İlk kısmı doğru. Rapor 2020-2070 arasında doğum ve ölümlerin Müslüman nüfusa net 1,62 milyar kişi ekleyeceğini, din değiştirmenin ise net 7,7 milyon eksilteceğini hesaplıyor. “İnsanlar akın akın Müslüman olduğu için birinci oluyor” demek bu veriye uymaz.\n\nAma tersi de çıkmaz. Net kayıp, toplam artışın binde beşi bile değil. Müslüman yetiştirilenlerin %99\'u yetişkinken de kendini Müslüman sayıyor. Burada da bir sınır var: Güvenilir veri bulunmayan yerlerde İslam\'dan çıkış olmadığı varsayılmış, yani gerçek kayıp daha yüksek olabilir.\n\nDoğumla büyümek İslam\'a özgü de değil; rapor bunu büyük dinlerin geneli için söylüyor. Nüfus verisi bir dinin ne doğruluğunu ne yanlışlığını gösterir. O soru delillerle konuşulur.',
      atiflar: atiflar('pew-tablo-musluman', 'pew-kalma', 'pew-kalma-veri', 'pew-bebek') },
    { itiraz: 'Peygamberimiz ümmetinin çokluğuyla övüneceğini söylemişti. Demek ki sayı önemlidir; birinci olmak da İslam\'ın hak din olduğunu gösterir.', cevap:
      'Hadis var ve senedi güçlü bulunmuş. Fakat evlilik ve çocuk sahibi olmaya teşvik bağlamında söylenmiş; “çok olan haklıdır” demiyor. Çokluğa sevinmek başka, çokluğu delil saymak başka.\n\nYukarıdaki iki hadis de bu ayrımı gösterir: Biri hiç takipçisi olmayan peygamberden, diğeri çok olduğu hâlde ağırlığı olmayan bir topluluktan söz eder. Râzî de 6:116\'yı açıklarken, delil ortaya çıktıktan sonra akıllı kişinin bilgisizce sözlere aldırmaması gerektiğini söyler.',
      hadisler: ['cok-dogurgan-ebu-davud-2050'], atiflar: atiflar('razi-6-116') },
  ],
  terimler: ['projeksiyon', 'dogurganlik-hizi', 'ortanca-yas'],
  ilgili: ['peygamberligin-delilleri', 'kelime-sayilari', 'mezhepler'],
  etiketler: ['nüfus', 'istatistik', 'dünya dinleri', 'çoğunluk', 'gelecek'],
};
const kelime = konu.kisaCevap.split(/\s+/).length;
console.log('Özet kelime sayısı:', kelime); if (kelime > 80) throw new Error('Özet 80 kelimeyi aşıyor');

const dosyalar = {};
const UYARI = '# Bu içerik İNCELEMEDEDİR. Kaynaklarıyla karşılaştırılıp onaylanmadan "durum: onayli" yapılmamalıdır.\n';
for (const [id, k] of Object.entries(kaynaklar)) { const y = `src/content/kaynaklar/${id}.yaml`; if (!existsSync(join(KOK, y))) dosyalar[y] = yaz(k) + '\n'; }
for (const [id, h] of Object.entries(hadisler)) dosyalar[`src/content/hadisler/${id}.yaml`] = UYARI + yaz(h) + '\n';
dosyalar['src/content/konular/musluman-nufusu.md'] = `---\n${UYARI}${yaz(konu)}\n---\n`;
dosyalariYaz(KOK, dosyalar);
