// ORUÇ KONUSUNU ÜRETEN BETİK
// Türkçe metin burada yazılıdır; özgün alıntı, cilt/sayfa ve adresler topla.mjs'nin ürettiği JSON'lardan kopyalanır.
// Çalıştırmak için: node arastirma/oruc/uret.mjs --yaz
// DİKKAT: konu dosyasının ve bu konunun hadis dosyalarının üzerine yazar; elle düzeltmeden sonra çalıştırma.
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { dosyalariYaz, temizle, yamlYaz as yaz } from '../../scripts/lib/icerik-yaz.mjs';

const BURASI = dirname(fileURLToPath(import.meta.url));
const KOK = join(BURASI, '..', '..');
const oku = (ad) => JSON.parse(readFileSync(join(BURASI, ad), 'utf8')).kayitlar;
const alintilar = [...oku('alintilar.json'), ...oku('arastirmalar.json')];
const hadisKayitlari = oku('hadisler.json');
const bul = (liste, id) => liste.find((k) => k.id === id) ?? (() => { throw new Error('Araştırma kaydı yok: ' + id); })();
const atif = (id) => {
  const k = bul(alintilar, id);
  return { kaynak: k.eser, yer: k.yer, url: k.url, alinti: temizle(k.ozgun_metin.replace(/«[٠-٩]+»/g, '')), ...(k.dil && { alintiDili: k.dil }) };
};
/** Aynı sayfadan gelen alıntılar tek atıfta toplanır (araya […] girer). */
const atiflar = (...idler) => {
  const liste = [];
  for (const a of idler.map(atif)) {
    const ayni = liste.find((x) => x.url === a.url);
    if (ayni) ayni.alinti += ' […] ' + a.alinti;
    else liste.push(a);
  }
  return liste;
};

// ---------------------------------------------------------------- HADİSLER
const BUHARI = { kaynak: 'buhari', sihhat: 'sahih', hukmuVeren: "Buhârî'nin Sahîh'inde yer alır", numaralandirma: 'Sultâniyye baskısının shamela.ws nüshasındaki hadis numarası' };
const H = {
  'asure-ramazan-oncesi-buhari-2002': { ...BUHARI, numara: '2002', ravi: 'Hz. Âişe', ceviri: 'Âşûrâ günü, Câhiliye döneminde Kureyş\'in oruç tuttuğu bir gündü. Resûlullah (s.a.v.) da o gün oruç tutardı. Medine\'ye gelince de tuttu ve tutulmasını emretti. Ramazan farz kılınınca Âşûrâ\'yı bıraktı; artık dileyen onu tuttu, dileyen tutmadı.' },
  'fidye-serbestligi-buhari-4507': { ...BUHARI, numara: '4507', ravi: 'Seleme b. Ekva‘', digerKaynaklar: ['Müslim, Sahîh, no. 1145'], ceviri: '(Fidyeden söz eden) Bakara 184 inince isteyen oruç tutmaz, yerine fidye verirdi. Sonra ardından gelen ayet indi ve bu hükmü kaldırdı.' },
  'fidye-yasli-buhari-4505': { ...BUHARI, numara: '4505', ravi: 'Atâ (İbn Abbas\'tan)', not: 'Bu, Hz. Peygamber\'in sözü değil, İbn Abbas\'ın açıklamasıdır. Metindeki okuyuş (“yutavvekûnehû”) mushaftaki okuyuştan farklıdır; Kurtubî bunun Kur\'an\'dan sayılmadığını, açıklama niteliğinde olduğunu söyler.', ceviri: 'Atâ, İbn Abbas\'ın Bakara 184\'ü “ona güçlükle katlananlara…” anlamına gelen bir okuyuşla okuduğunu duydu. İbn Abbas şöyle dedi: “Bu ayet neshedilmiş değildir. O, oruç tutmaya güç yetiremeyen yaşlı erkek ve yaşlı kadın hakkındadır; onlar her gün yerine bir yoksul doyururlar.”' },
  'iftarda-uyuyan-buhari-1915': { ...BUHARI, numara: '1915', ravi: 'Berâ b. Âzib', ceviri: 'Muhammed\'in (s.a.v.) ashabından biri oruçluyken iftar vakti gelir de iftar etmeden uyursa, o gece ve ertesi gün akşama kadar bir şey yemezdi. Ensardan Kays b. Sırma oruçluydu. İftar vakti eşine gelip “Yanında yiyecek var mı?” dedi. Eşi “Yok, ama gidip senin için arayayım” dedi. Kays o gün çalışmıştı; gözleri kapandı. Eşi gelip onu görünce “Yazık oldu sana!” dedi. Ertesi gün öğle vakti olunca Kays bayıldı. Bu durum Peygamber\'e (s.a.v.) anlatıldı ve oruç gecesinde eşlerle birlikteliği helal kılan ayet indi. Buna çok sevindiler. Ak iplik kara iplikten ayırt edilinceye kadar yiyip içmeye izin veren ayet de indi.' },
  'ramazan-geceleri-buhari-4508': { ...BUHARI, numara: '4508', ravi: 'Berâ b. Âzib', ceviri: 'Ramazan orucu inince, bütün ramazan boyunca eşlerine yaklaşmazlardı. Bazı kişiler ise bu konuda kendilerine yenik düşüyordu. Bunun üzerine Allah, onların bu hâlini bildiğini, tövbelerini kabul edip kendilerini bağışladığını bildiren ayeti indirdi.' },
  'beyaz-iplik-buhari-1917': { ...BUHARI, numara: '1917', ravi: 'Sehl b. Sa‘d', ceviri: 'Ayetin “ak iplik kara iplikten ayırt edilinceye kadar yiyin için” anlamındaki bölümü indi, ama “tan yerinin” sözü henüz inmemişti. Bazı kişiler oruç tutmak istediklerinde ayaklarına beyaz ve siyah iplik bağlar, ikisini görerek ayırt edinceye kadar yemeyi sürdürürlerdi. Sonra Allah “tan yerinin” sözünü indirdi; o zaman kastedilenin gece ile gündüz olduğunu anladılar.' },
  'yalani-birakmayan-buhari-1903': { ...BUHARI, numara: '1903', ravi: 'Ebû Hüreyre', ceviri: 'Kim yalan sözü ve onunla iş görmeyi bırakmazsa, Allah\'ın onun yemesini ve içmesini bırakmasına ihtiyacı yoktur.' },
  'oruc-kalkandir-buhari-1904': { ...BUHARI, numara: '1904', ravi: 'Ebû Hüreyre', ceviri: 'Allah buyurdu ki: “Âdemoğlunun her ameli kendisi içindir, oruç başka; o benim içindir ve karşılığını ben veririm.” Oruç kalkandır. Biriniz oruçlu olduğu gün kötü söz söylemesin, bağırıp çağırmasın. Biri ona söver ya da çatarsa “Ben oruçluyum” desin. Muhammed\'in canı elinde olana yemin ederim ki oruçlunun ağız kokusu Allah katında misk kokusundan daha hoştur. Oruçlunun iki sevinci vardır: İftar ettiğinde sevinir, Rabbine kavuştuğunda orucuna sevinir.' },
  'yolculukta-oruc-buhari-1946': { ...BUHARI, numara: '1946', ravi: 'Câbir b. Abdullah', ceviri: 'Resûlullah (s.a.v.) bir yolculuktaydı. Bir kalabalık ve üzerine gölge yapılmış bir adam gördü. “Bu nedir?” diye sordu. “Oruçlu” dediler. “Yolculukta oruç tutmak (bu hâliyle) iyilikten değildir” buyurdu.', not: 'Ayraç içi açıklama bize aittir. Yolcu için oruç tutmanın mı tutmamanın mı daha iyi olduğu âlimler arasında tartışmalıdır.' },
  'hayiz-oruc-kazasi-muslim-335': { kaynak: 'muslim', numara: '335', numaralandirma: 'Muhammed Fuâd Abdülbâkî numarası', ravi: 'Muâze (Hz. Âişe\'den)', sihhat: 'sahih', hukmuVeren: "Müslim'in Sahîh'inde yer alır", not: '“Harûrî”: Hâricîlerin ilk toplandığı Harûrâ köyüne nisbettir (Nevevî, Şerhu Sahîhi Müslim, c. 4, s. 27). Hz. Âişe, sorunun onlara özgü bir itiraz olup olmadığını sormaktadır.', ceviri: 'Muâze dedi ki: Âişe\'ye “Âdet gören kadın neden orucu kaza ediyor da namazı kaza etmiyor?” diye sordum. “Sen Harûrî misin?” dedi. “Hayır, ama soruyorum” dedim. Şöyle dedi: “Bizim de başımıza gelirdi; orucu kaza etmemiz emredilir, namazı kaza etmemiz emredilmezdi.”' },
  'orucun-halleri-ebu-davud-507': { kaynak: 'ebu-davud', numara: '507', numaralandirma: 'Şuayb el-Arnaût tahkikli baskı', ravi: 'Muâz b. Cebel', sihhat: 'sahih', hukmuVeren: 'Şuayb el-Arnaût: “benzer rivayetle birlikte sahih; bu senedi ise zayıf”', not: 'Zayıflık sebebi: Muâz\'dan aktaran İbn Ebî Leylâ onu işitmemiştir; aradaki bir râvinin de son döneminde hafızası karışmıştır. Aynı bilgi Ebû Dâvûd 506\'da “arkadaşlarımız bize anlattı” diye başlayan başka bir senetle gelir. Burada uzun hadisin yalnız oruç bölümü verilmiştir.', ceviri: 'Resûlullah (s.a.v.) her aydan üç gün oruç tutar, Âşûrâ günü de oruç tutardı. Sonra Allah Bakara 183-184\'ü indirdi. O zaman isteyen oruç tutar, isteyen de tutmaz ve her gün için bir yoksul doyururdu; bu ona yeterdi. Bu bir aşamaydı. Sonra Allah Bakara 185\'i indirdi. Böylece oruç, aya yetişene kesin olarak gerekli oldu; yolcuya kaza etmek düştü. Oruca güç yetiremeyen yaşlı erkek ve kadın için ise yoksul doyurma hükmü kaldı.' },
};
const hadisler = Object.fromEntries(Object.entries(H).map(([id, h]) => {
  const k = bul(hadisKayitlari, id);
  return [id, { durum: 'incelemede', kaynak: h.kaynak, numara: h.numara, numaralandirma: h.numaralandirma, bolum: k.bab?.replace(/^\[|\]$/g, ''), ravi: h.ravi, sihhat: h.sihhat, hukmuVeren: h.hukmuVeren, not: h.not, digerKaynaklar: h.digerKaynaklar ?? [], url: k.url, ceviriTuru: 'editor-meali', ceviri: h.ceviri, arapca: temizle(k.ozgun_metin) }];
}));

// ---------------------------------------------------------------- YENİ KAYNAKLAR
const kaynaklar = {
  'fernando-oruc-kilo-2019': { yazar: 'Hamish A. Fernando ve diğerleri', eser: 'Effect of Ramadan Fasting on Weight and Body Composition in Healthy Non-Athlete Adults: A Systematic Review and Meta-Analysis', baski: 'Nutrients 11/2 (2019), 478', url: 'https://doi.org/10.3390/nu11020478', tur: 'bilim', dil: 'en' },
  'epidiar-2004': { yazar: 'I. Salti ve diğerleri (EPIDIAR çalışma grubu)', eser: 'A population-based study of diabetes and its characteristics during the fasting month of Ramadan in 13 countries', baski: 'Diabetes Care 27/10 (2004), s. 2306-2311', url: 'https://doi.org/10.2337/diacare.27.10.2306', tur: 'bilim', dil: 'en' },
  'idf-dar-diyabet-ramazan-2021': { yazar: 'M. Hassanein ve diğerleri (IDF-DAR)', eser: 'Diabetes and Ramadan: Practical guidelines 2021', baski: 'Diabetes Research and Clinical Practice 185 (2022), 109185', url: 'https://doi.org/10.1016/j.diabres.2021.109185', tur: 'rapor', dil: 'en' },
};

// ---------------------------------------------------------------- KONU
const hUrl = (id) => bul(hadisKayitlari, id).url;
const konu = {
  baslik: 'Oruç neden farz?',
  soru: 'Oruç neden farz?',
  bolum: 'sorular',
  sira: 11,
  durum: 'incelemede',
  kisaCevap:
    'Çünkü Kur\'an orucu açıkça emreder. Bakara 183 onu müminlere yazılmış bir görev sayar, amacını da takva diye bildirir: Allah bilinciyle kendini tutabilmek. Rivayetlere göre hüküm bir anda bugünkü biçimini almadı. Önce isteyen oruç yerine bir yoksul doyurabiliyordu; sonra bu seçenek, tutabilenler için kalktı, geceler ise kolaylaştırıldı. Hasta ve yolcu erteler, gücü yetmeyen yaşlı tutmaz. Ramazan orucunun farz olduğunda Müslümanlar görüş birliği içindedir.',
  gorsel: {
    tur: 'ozel', bilesen: 'OrucGelisimi', ad: 'Hükmün dört aşamada gelişimi',
    veri: {
      baslik: 'Hüküm nasıl şekillendi?',
      giris: 'Aynı dört durumu her aşamada izle. Değişen kural işaretlenir.',
      satirlar: ['Sağlıklı ve evinde olan', 'Hasta ya da yolcu', 'Oruca gücü yetmeyen yaşlı', 'Ramazan geceleri'],
      asamalar: [
        {
          kisa: 'Önce', ad: 'Ramazandan önce',
          ozet: 'Oruç bilinmeyen bir şey değildi. Âşûrâ günü oruç tutulurdu.',
          kurallar: [
            { metin: 'Âşûrâ günü oruç tutulurdu. Her ay üç gün oruçtan söz eden rivayetler de var; bunun farz olup olmadığı tartışmalı.' },
            { metin: 'Baktığımız kaynaklarda bu dönem için ayrı bir bilgi bulamadık.', bos: true },
            { metin: 'Baktığımız kaynaklarda bu dönem için ayrı bir bilgi bulamadık.', bos: true },
            { metin: 'Ramazan orucu henüz farz değildi.', bos: true },
          ],
          kaynak: { ad: 'Buhârî, no. 2002', url: hUrl('asure-ramazan-oncesi-buhari-2002') },
        },
        {
          kisa: 'Seçenek', ad: 'Oruç yazıldı, seçenek var', ref: 'Bakara 183-184', hedef: '#ayet-2-183',
          ozet: 'Oruç farz kılındı. Çoğunluğa göre tutabilen kişi de yoksul doyurmayı seçebiliyordu.',
          kurallar: [
            { metin: 'Ya oruç tutar ya da her gün için bir yoksul doyurur. Oruç tutması daha iyidir.', degisti: true },
            { metin: 'Tutmadığı günleri başka günlerde tutar.', degisti: true },
            { metin: 'Oruç yerine yoksul doyurabilir.', degisti: true },
            { metin: 'İftardan sonra uyuyan (bir rivayete göre yatsıyı kılan da) ertesi akşama kadar yiyip içemez.', degisti: true },
          ],
          kaynak: { ad: 'Buhârî, no. 4507', url: hUrl('fidye-serbestligi-buhari-4507') },
        },
        {
          kisa: 'Kesinlik', ad: 'Ramazan orucu kesinleşti', ref: 'Bakara 185', hedef: '#ayet-2-185',
          ozet: 'Aya sağlıklı ve evinde ulaşan artık oruç tutar. Kolaylıklar ihtiyacı olanlar için kalır.',
          kurallar: [
            { metin: 'Oruç tutar. Yoksul doyurma seçeneği onun için kalktı.', degisti: true },
            { metin: 'Tutmadığı günleri başka günlerde tutar.' },
            { metin: 'Oruç yerine yoksul doyurması sürer.' },
            { metin: 'İftardan sonra uyuyan ertesi akşama kadar yiyip içemez.' },
          ],
          kaynak: { ad: 'Ebû Dâvûd, no. 507', url: hUrl('orucun-halleri-ebu-davud-507') },
        },
        {
          kisa: 'Kolaylık', ad: 'Geceler kolaylaştı', ref: 'Bakara 187', hedef: '#ayet-2-187',
          ozet: 'Oruç gündüze ait kılındı. Gece, tan yeri ağarıncaya kadar serbest bırakıldı.',
          kurallar: [
            { metin: 'Tan yerinin ağarmasından güneş batana kadar oruç tutar.' },
            { metin: 'Tutmadığı günleri başka günlerde tutar.' },
            { metin: 'Oruç yerine yoksul doyurması sürer.' },
            { metin: 'Uyumuş olsun olmasın, tan yeri ağarıncaya kadar yemek, içmek ve eşle birliktelik serbesttir.', degisti: true },
          ],
          kaynak: { ad: 'Buhârî, no. 1915', url: hUrl('iftarda-uyuyan-buhari-1915') },
        },
      ],
      not: 'Sıralama Muâz b. Cebel rivayetine ve müfessirlerin çoğuna göredir. İbn Abbas\'tan sahih olarak gelen görüşe göre fidye cümlesi yürürlükten kalkmamıştır; baştan beri yaşlılar hakkındadır. Yaşlıya fidyenin gerekli olup olmadığı da mezheplere göre değişir.',
      kaynaklar: [
        { ad: 'İbn Kesîr, ' + atif('ibn-kesir-184-hasil').yer, url: atif('ibn-kesir-184-hasil').url },
        { ad: 'Buhârî, no. 4505', url: hUrl('fidye-yasli-buhari-4505') },
      ],
    },
  },
  dayanaklar: ['ayet', 'hadis', 'icma'],
  ayetler: [
    {
      ref: '2:183', asama: 'Emir ve amaç', ozet: 'Oruç müminlere yazıldı; amacı takvadır.',
      aciklama: 'Taberî buradaki “yazıldı” sözünü “farz kılındı” diye açıklar. Ayet iki şeyi daha söyler: Oruç önceki topluluklara da yazılmıştı ve amacı takvadır. Râzî\'ye göre “öncekilere de” sözünde bir teselli vardır; zor bir iş herkese ortak olunca taşıması kolaylaşır. Önceki ümmetlerle benzerliğin yalnız orucun farz oluşunda mı, yoksa zamanında ve biçiminde de mi olduğu ise tartışılmıştır.',
      aciklamaAtiflari: atiflar('taberi-183-farz', 'razi-183-sevk'),
    },
    {
      ref: '2:184', asama: 'Sayılı günler ve seçenek', ozet: 'Hasta ve yolcuya erteleme; fidye seçeneği.',
      aciklama: 'Ayet orucu “sayılı günler”le sınırlar, hastaya ve yolcuya başka günlerde tutma imkânı verir. Ardından gelen fidye, yani bir yoksulu doyurma cümlesi en çok tartışılan yerdir. İbn Kesîr\'in aktardığı yaygın açıklamaya göre başlangıçta sağlıklı kişi de oruç ile yoksul doyurma arasında serbestti. Ayet bu durumda bile oruç tutmanın daha hayırlı olduğunu söyler.',
      aciklamaAtiflari: atiflar('ibn-kesir-184-tahyir'),
    },
    {
      ref: '2:185', asama: 'Hüküm kesinleşiyor', ozet: 'Ramazana yetişen tutsun; Allah kolaylık diler.',
      aciklama: 'İbn Kesîr\'e göre bu, ay girdiğinde evinde ve sağlıklı olan için kesin bir farzdır ve önceki seçeneği kaldırmıştır. Hüküm kesinleşirken hasta ve yolcu için verilen izin bir kez daha söylenir. Ayet bunun sebebini de bildirir: Allah kullarına kolaylık ister, zorluk istemez. Ramazanın seçilmesi ise Kur\'an\'ın inişine bağlanır.',
      aciklamaAtiflari: atiflar('ibn-kesir-185', 'ibn-kesir-185-nesh', 'ibn-kesir-185-kolaylik', 'razi-185-kuran'),
      inisOlayi: {
        metin: 'Seleme b. Ekva‘, fidye ayeti inince isteyenin oruç tutmayıp fidye verdiğini, sonraki ayetin bunu kaldırdığını anlatır.',
        hadisler: ['fidye-serbestligi-buhari-4507'],
      },
    },
    {
      ref: '2:186', asama: 'Araya giren yakınlık', ozet: 'Allah kuluna yakındır, duasına karşılık verir.',
      aciklama: 'Oruç hükümleri anlatılırken söz birden duaya döner. İbn Kesîr bunu bir yönlendirme sayar: Oruç günleri tamamlanırken, hatta her iftarda duaya sarıl.',
      aciklamaAtiflari: atiflar('ibn-kesir-186'),
    },
    {
      ref: '2:187', asama: 'Geceler kolaylaşıyor', ozet: 'Oruç gündüze ait; gece serbest.',
      aciklama: 'İbn Kesîr\'in anlattığına göre ilk zamanlar iftardan sonra uyuyan ya da yatsıyı kılan kişi, ertesi akşama kadar yiyip içemezdi. Bu çok zor geliyordu. Ayet bu zorluğu kaldırdı ve orucun sınırlarını çizdi: tan yerinin ağarmasından geceye kadar.',
      aciklamaAtiflari: atiflar('ibn-kesir-187', 'mugni-sinir'),
      inisOlayi: {
        metin: 'Bütün gün çalışan Kays b. Sırma, eşi yiyecek ararken uyuyakaldı. Uyuduğu için yemek yemeden ertesi günün orucuna devam etti ve öğle vakti bayıldı. Ayet bunun üzerine indi. Aynı dönemde bazı kişiler eşlerinden uzak durma kuralını da tutamamıştı; başka bir rivayet ayetin bağışlama bildiren cümlesini buna bağlar.',
        not: 'Ensardan olan bu kişinin adı rivayetlerde farklı geçer: Kays b. Sırma, Sırma b. Kays veya yalnız Sırma.',
        hadisler: ['iftarda-uyuyan-buhari-1915', 'ramazan-geceleri-buhari-4508'], atiflar: atiflar('ibn-kesir-187-ad'),
      },
    },
  ],
  hukumAdimlari: [
    { dayanak: 'ayet', metin: 'Bakara 183 orucun müminlere “yazıldığını” bildirir. Taberî ve Kurtubî bu sözü farz kılmak diye açıklar.', atiflar: atiflar('taberi-183-farz', 'kurtubi-183-hilaf-yok') },
    { dayanak: 'ayet', metin: 'Bakara 185 zamanı belirler ve ramazana yetişene “onu tutsun” diye emreder. Hasta ve yolcu, tutmadığı günleri sonra tutar.', atiflar: atiflar('ibn-kesir-185') },
    { dayanak: 'hadis', metin: 'Hz. Peygamber ramazan orucunu İslam\'ın üzerine kurulduğu beş esas arasında sayar.', hadisler: ['bes-esas-buhari-8'] },
    { dayanak: 'icma', metin: 'İbn Kudâme Müslümanların ramazan orucunun farz olduğunda birleştiğini yazar. İbn Rüşd de imamlardan aykırı bir görüş nakledilmediğini belirtir. Buna icmâ, yani görüş birliği denir.', atiflar: atiflar('mugni-icma', 'mugni-icma-2', 'ibn-rusd-icma') },
  ],
  bolumler: [
    {
      baslik: 'Kimler tutmaz ya da erteler?', katman: 'aciklama',
      metin: 'Hastaysan ve oruç sana zarar verecekse zorlaman beklenmez. Kurtubî\'ye göre hiç gücü yetmeyen hastanın tutmaması gerekir; zarar görerek tutabilenin de tutmaması daha iyidir. Yolcu da erteleyebilir. İyileşmesi beklenmeyen hasta, oruca gücü yetmeyen yaşlı gibidir: tutmaz, İbn Kudâme\'ye göre her gün için bir yoksul doyurur. Buna da imkânı yoksa ona bir şey gerekmez.\n\nÂdet gören kadın o günlerde oruç tutmaz, sonra kaza eder; yani tutmadığı gün sayısınca başka günlerde tutar. Gebe ve emziren kadın, kendisi ya da çocuğu için korkuyorsa tutmayabilir; sonrasında ne gerektiği Derin katmanındadır.\n\nBu genel bir bilgidir. Hastalığın varsa orucu doktorunla konuş.',
      hadisler: ['yolculukta-oruc-buhari-1946', 'hayiz-oruc-kazasi-muslim-335'], atiflar: atiflar('kurtubi-hasta', 'mugni-iyilesmez', 'mugni-aciz', 'mugni-gebe'),
    },
    {
      baslik: 'Farzdan önce oruç var mıydı?', katman: 'derin',
      metin: 'Âşûrâ orucu vardı. Buhârî\'deki rivayete göre Kureyş onu Câhiliye döneminde de tutuyordu; Hz. Peygamber Medine\'de tutulmasını emretti, ramazan farz kılınınca isteğe bıraktı.\n\n“Her ay üç gün” konusunda ise anlaşma yoktur. Atâ ve başkaları bunun önce farz olduğunu, sonra ramazanla kaldırıldığını söyler. Taberî bunu kabul etmez: Müslümanlara ramazandan önce başka bir orucun farz kılındığına dair kesin delil sayılacak bir haber bulunmadığını yazar. Ona göre “sayılı günler” baştan beri ramazandır. Bir rivayet de o üç günün gönüllü olduğunu açıkça belirtir.',
      hadisler: ['asure-ramazan-oncesi-buhari-2002'], atiflar: atiflar('taberi-ucgun-ata', 'taberi-ucgun-tatavvu', 'taberi-ucgun-tercih'),
    },
    {
      baslik: 'Aşamaları anlatan rivayet', katman: 'derin',
      metin: 'Gelişimi baştan sona anlatan en derli toplu metin Muâz b. Cebel\'den gelir. Tahkik eden âlim bu senedi tek başına zayıf bulur; benzer rivayetlerle birlikte sahih sayar. Seçeneğin kalkması ve gecelerin serbest bırakılması ayrıca Buhârî\'deki rivayetlerle desteklenir.\n\nTarih için Hanefî metni ed-Dürrü\'l-muhtâr, kıblenin Kâbe\'ye çevrilmesinden sonrasını ve hicretten bir buçuk yıl sonraki şâban ayını verir. Aşamalar arasında ne kadar süre geçtiğini baktığımız kaynaklarda bulamadık.',
      hadisler: ['orucun-halleri-ebu-davud-507'], atiflar: atiflar('ibn-abidin-tarih'),
    },
    {
      baslik: 'Fidye cümlesi yürürlükten kalktı mı?', katman: 'derin',
      metin: 'Nesih, bir hükmün sonraki bir hükümle kaldırılmasıdır. Seleme b. Ekva‘ rivayeti ve Taberî, fidye seçeneğinin neshedildiğini söyler. Râzî de müfessir ve fakihlerin çoğunun bu görüşte olduğunu yazar.\n\nİbn Abbas ise Buhârî\'deki sözünde “neshedilmiş değildir” der; ona göre cümle, oruca gücü yetmeyen yaşlılar hakkındadır.\n\nKurtubî iki görüşü uzlaştırır: Eski âlimler “nesih” kelimesini çoğu kez “kapsamını daraltma” anlamında kullanırdı. Yani seçenek sağlıklı kişi için kalkmış, gücü yetmeyen için kalmıştır. İbn Kesîr\'in vardığı sonuç da budur. İki yol da aynı yere çıkar: Sağlıklı ve evinde olan kişi oruç tutar.',
      hadisler: ['fidye-yasli-buhari-4505'], atiflar: atiflar('taberi-184-tercih', 'razi-184-cogunluk', 'kurtubi-184-iki', 'kurtubi-184-tahsis', 'kurtubi-184-kiraat', 'ibn-kesir-184-hasil'),
    },
    {
      baslik: 'Ak iplik, kara iplik', katman: 'derin',
      metin: 'Bakara 187 orucun başlangıcını “ak ipliğin kara iplikten ayırt edilmesi” diye anlatır. Sehl b. Sa‘d\'ın aktardığına göre bazıları bunu gerçek iplik sanıp ayağına ip bağlamıştı. “Tan yerinin” sözü inince kastedilenin gündüz ile gece olduğu anlaşıldı. Bu küçük olay, hükmün ilk günlerde nasıl soru sorula sorula yerleştiğini gösterir.',
      hadisler: ['beyaz-iplik-buhari-1917'],
    },
  ],
  hikmetler: [
    { baslik: 'Kendini tutmayı öğrenmek', metin: 'Bu hikmeti ayet kendisi söyler: takva. Râzî\'nin açıklaması şöyledir: En güçlü isteklerini Allah için bir süre bırakabilen kişiye, başka yanlışları bırakmak daha kolay gelir. Oruçta normalde helal olan ekmeği ve suyu bırakırsın. Böylece “hayır” diyebilme gücünü denersin.', atiflar: atiflar('razi-183-takva', 'razi-183-kolay') },
    { baslik: 'Kimsenin görmediği bir ibadet', metin: 'Bir kutsi hadiste, yani Hz. Peygamber\'in Allah\'tan aktardığı bir sözde, orucun Allah\'a ait olduğu söylenir. Kurtubî bunu iki sebeple açıklar: Oruç istekleri başka ibadetlerin tutmadığı kadar tutar. Bir de kul ile Rabbi arasında sırdır; gösterişe kolay kolay dönmez.', hadisler: ['oruc-kalkandir-buhari-1904'], atiflar: atiflar('kurtubi-183-iki-sebep') },
    { baslik: 'Yalnız mide değil, dil de oruçlu', metin: 'Amaç takva olunca aç kalmak tek başına yetmez. Hz. Peygamber, yalanı bırakmayanın yemeyi içmeyi bırakmasına Allah\'ın ihtiyacı olmadığını söyler. İbn Kesîr de orucu nefsi kötü huylardan arındıran bir ibadet olarak tanıtır.', hadisler: ['yalani-birakmayan-buhari-1903'], atiflar: atiflar('ibn-kesir-183') },
    { baslik: 'Hafiften ağıra', metin: 'İbn Âbidîn\'in aktardığı bir açıklamaya göre oruç nefse en ağır gelen görevdir. Bu yüzden ilahî hikmet önce namazla başlamış, zekâtla sürdürmüş, orucu sona bırakmıştır. Bu bir âlim yorumudur; ayette böyle bir gerekçe geçmez.', atiflar: atiflar('ibn-abidin-sira') },
  ],
  itirazlar: [
    {
      itiraz: 'Bakara 184 “oruca gücü yetenler”e fidye imkânı tanıyor. Demek ki Kur\'an\'a göre isteyen tutar, isteyen bir yoksul doyurur. Zorunluluk sonradan âlimlerin eklemesidir. Üstelik seçeneği kaldırmak zorlaştırmaktır; oysa hemen ardından “Allah kolaylık ister” deniyor.',
      cevap: 'Bu, en güçlü itirazdır; çünkü metnin içinden gelir. Râzî de ona yer verir. Ayetin sonundaki kolaylık sözünün seçeneği kaldırmaya uymadığı itirazını aktarır ve bu yolu savunan görüşü zayıf bulmaz. O görüş ise seçeneği herkese değil, zorlanarak da olsa oruç tutabilen hasta ve yolcuya tanır.\n\nCevap üç adımdır. Birincisi, bir sonraki ayet açıkça “aya yetişen onu tutsun” der ve istisna olarak yalnız hastayı ve yolcuyu sayar. İkincisi, seçeneğin bir süre uygulanıp sonra kalktığını o dönemi yaşayan Seleme b. Ekva‘ anlatır. Yani bu, sonraki âlimlerin buluşu değildir. Üçüncüsü, seçeneğin kalktığını kabul etmeyen İbn Abbas da ayeti gücü yetmeyen yaşlılara ayırır. Taberî, oruç tutabilen, sağlıklı ve evinde olan kişinin (metinde erkekler anılır) fidye veremeyeceğinde bütün Müslümanların birleştiğini kaydeder.\n\n“Kolaylık” sözünü İbn Kesîr hasta ve yolcuya verilen izne bağlar. Cevabın sınırı şudur: Ayetler okunuşta yan yanadır ve aradaki zaman farkı metinden değil rivayetten öğrenilir. Râzî\'nin dediği gibi, okunuşta yan yana olmak aynı anda inmiş olmayı göstermez.',
      hadisler: [], atiflar: atiflar('razi-184-asamm', 'razi-184-asamm-2', 'razi-184-tilavet', 'ibn-kesir-185-kolaylik', 'taberi-184-icma'),
    },
    {
      itiraz: 'Merhametli bir Allah neden kullarının aç ve susuz kalmasını istesin? Bunun ona ne faydası var?',
      cevap: 'Allah\'a bir faydası yoktur ve Kur\'an böyle bir şey söylemez. Yukarıdaki hadis de Allah\'ın kimsenin aç kalmasına ihtiyacı olmadığını hatırlatır. Ayetin bildirdiği amaç insandadır: takva.\n\nAcı çekmek de amaç değildir. Gece yemeyi yasaklayan ilk uygulama kaldırılmış, hastaya ve yolcuya izin verilmiştir. Râzî orucun yılın az bir bölümüne konmasını ve zorlananlara ertelenmesini bu kolaylığın parçası sayar. Yolculukta bitkin düşen oruçluyu gören Hz. Peygamber de bunu iyilik saymamıştır.\n\nBu cevap orucun kendi içinde tutarlı olduğunu gösterir. Allah\'a inanmayan birine orucun gerekliliğini tek başına kanıtlamaz.',
      atiflar: atiflar('razi-184-rahmet', 'razi-185-kolay'),
    },
    {
      itiraz: 'Uzun saatler aç ve susuz kalmak sağlığa zararlı. Zararlı bir şey nasıl farz olur?',
      cevap: 'Bazı insanlar için gerçekten riskli olabilir. On üç ülkede yapılan bir araştırmada, diyabetli kişilerde ağır kan şekeri düşmesi ramazanda diğer aylara göre daha sık görülmüştür. Uluslararası diyabet rehberi de bazı hastaların oruçtan muaf tutulabileceğini, tutanların ise uygun bakım alması gerektiğini söyler. Fıkıh da bu duruma yer açar: Hanefî kaynağı el-Hidâye, hastalığının artmasından korkan kişinin tutmayıp sonra kaza edeceğini yazar.\n\nSağlıklı yetişkinlerde ise yetmiş yayını birleştiren bir çalışma, kilo ve yağda geçici bir azalma bulmuş; ölçümler birkaç hafta içinde eski hâline dönmüş ya da yaklaşmıştır. Bu çalışma yalnız kilo ve vücut yapısını inceler; “oruç herkese zararsızdır” demeye yetmez. “Oruç şifadır, o yüzden farzdır” demek de doğru olmaz. Orucun farz oluşu sağlık faydasına değil, ayete dayanır.',
      atiflar: atiflar('epidiar', 'idf-dar', 'hidaye-hasta', 'kilo', 'kilo-gecici'),
    },
    {
      itiraz: 'Oruç İslam\'a özgü değil. Araplar ve Yahudiler zaten tutuyordu; İslam bunu onlardan aldı.',
      cevap: 'İlk cümle doğrudur ve gizli bir bilgi değildir: Bakara 183 orucun öncekilere de yazıldığını kendisi söyler. Hz. Âişe Kureyş\'in Âşûrâ orucunu anlatır.\n\nAyetin iddiası orucun yeni bir icat olduğu değil, aynı kaynaktan gelen eski bir ibadet olduğudur. İbn Kesîr öncekilerde bu ümmet için bir örnek bulunduğunu söyler. Benzerlik, ortak bir kaynağa inanan için beklenen şeydir. İnanmayan biri aynı benzerliği etkilenme diye yorumlayabilir; benzerlik tek başına iki yorumdan birini kanıtlamaz.\n\nBir uyarı: Tefsirlerde “Hristiyanlara da ramazan farz kılınmıştı, sonra değiştirdiler” gibi anlatılar yer alır. Râzî bu yorumu zayıf bulur; ayetten böyle bir ayrıntının çıkmayacağını söyler.',
      atiflar: atiflar('ibn-kesir-183-ornek', 'razi-183-zayif'),
    },
  ],
  tefsirler: [
    { mufessir: 'Taberî (ö. h. 310) · Câmiu\'l-beyân', ozet: 'Bakara 183\'teki takvayı bağlamına bağlar: Oruçluyken yemeden, içmeden ve cinsel ilişkiden sakınmak. “Sayılı günler”in ramazan olduğunu, fidye seçeneğinin ise sonraki ayetle kalktığını savunur. Oruç tutmamaya izin veren hastalığı, orucun dayanılmaz kıldığı hastalık diye tanımlar.', atiflar: atiflar('taberi-183-takva', 'taberi-ucgun-tercih', 'taberi-184-tercih', 'taberi-hasta') },
    { mufessir: 'Kurtubî (ö. h. 671) · el-Câmi\' li-ahkâmi\'l-Kur\'ân', ozet: 'Takvayı daha geniş anlar: Oruç istekleri dizginlediği için günahlardan sakınmaya yol açar. Fidye konusunda hem nesih rivayetini hem İbn Abbas\'ın görüşünü sahih sayar ve ikisini uzlaştırır.', atiflar: atiflar('kurtubi-183-takva', 'kurtubi-184-iki', 'kurtubi-184-tahsis') },
    { mufessir: 'Fahreddin er-Râzî (ö. h. 606) · Mefâtîhu\'l-gayb', ozet: 'Kaffâl\'den aktararak ayetlerdeki kolaylıkları tek tek sayar: Oruç öncekilere de yazılmıştır, sayılı günlerdir, en değerli aya konmuştur, hasta ve yolcu için ertelenir. Kur\'an\'ın indiği ayın oruç ayı olmasını da birbirine uygun bulur.', atiflar: atiflar('razi-184-rahmet', 'razi-185-kuran') },
    { mufessir: 'İbn Kesîr (ö. h. 774) · Tefsîru\'l-Kur\'âni\'l-azîm', ozet: 'Aşamaları Muâz b. Cebel rivayetiyle anlatır. Sonucu şöyle bağlar: Seçenek sağlıklı ve evinde olan için kalkmıştır; oruca gücü yetmeyen yaşlı tutmaz ve kaza da etmez.', atiflar: atiflar('ibn-kesir-184-tahyir', 'ibn-kesir-184-hasil') },
  ],
  gorusAyriligi: {
    metin: 'Orucun farz olduğunda ayrılık yoktur. Ayrılık, fidyenin kimden isteneceğindedir. Gebe ve emziren kadın yalnız kendisi için korkarsa kaza eder; İbn Kudâme bunda ihtilaf bilmediğini yazar. Çocuğu için korkarsa kazaya ek olarak yoksul doyurması gerekir mi? İbn Rüşd ayrılığın sebebini şöyle açıklar: Bu kişi hastaya mı benzer, yoksa orucun çok zorladığı kimseye mi? İbn Ömer ve İbn Abbas\'tan ise yalnız fidye yeterlidir, kaza gerekmez görüşü aktarılmıştır. Oruca gücü yetmeyen yaşlının tutmayabileceğinde de birlik vardır.',
    atiflar: atiflar('mugni-gebe', 'ibn-rusd-sebep', 'ibn-rusd-gebe', 'kurtubi-184-yasli'),
  },
  mezhepler: [
    { mezhep: 'hanefi', gorus: 'Gebe ve emziren, kendisi ya da çocuğu için korkarsa tutmaz ve kaza eder; fidye gerekmez. Oruca gücü yetmeyen yaşlı her gün için bir yoksul doyurur.', atiflar: atiflar('hidaye-gebe', 'hidaye-yasli') },
    { mezhep: 'maliki', gorus: 'Mâlikî âlim İbn Abdülber\'e göre gebe hasta gibidir: kaza eder; ayrıca yoksul doyurması iyidir. Çocuğu için korkan emziren hem kaza eder hem yoksul doyurur. Yaşlı kişiye Mâlik fidyeyi gerekli görmez, ama verilmesini güzel bulur.', atiflar: atiflar('kafi-gebe', 'ibn-rusd-yasli') },
    { mezhep: 'safii', gorus: 'Gebe ve emziren kendisi için korkarsa yalnız kaza eder. Çocuğu için korkarsa, mezhepte öne çıkan görüşe göre fidye de verir. Yaşlılıktan dolayı tutmayan her gün için bir müd (eski bir ölçü birimi) yiyecek verir.', atiflar: atiflar('minhac-gebe', 'minhac-yasli') },
    { mezhep: 'hanbeli', gorus: 'İbn Kudâme\'ye göre çocuğu için korkan gebe ve emziren hem kaza eder hem her gün için bir yoksul doyurur. Orucun çok zorladığı yaşlı da her gün için bir yoksul doyurur.', atiflar: atiflar('mugni-gebe-cocuk', 'mugni-yasli') },
  ],
  terimler: ['takva', 'fidye', 'kaza', 'nesih', 'asure'],
  ilgili: ['namaz', 'icki-yasagi', 'teyemmum'],
  etiketler: ['oruç', 'ramazan', 'ibadet', 'takva', 'fidye'],
};
const kelime = konu.kisaCevap.split(/\s+/).length;
if (kelime > 80) throw new Error(`Özet ${kelime} kelime (en çok 80).`);
console.log('Özet:', kelime, 'kelime');

const NOT = '# Bu içerik İNCELEMEDEDİR. Kaynaklarıyla karşılaştırılıp onaylanmadan "durum: onayli" yapılmamalıdır.\n';
const yeniKaynaklar = Object.entries(kaynaklar).map(([id, k]) => [`src/content/kaynaklar/${id}.yaml`, yaz(k, 0) + '\n']).filter(([yol]) => !existsSync(join(KOK, yol)));
dosyalariYaz(KOK, {
  'src/content/konular/oruc.md': `---\n${NOT}${yaz(konu, 0)}\n---\n`,
  ...Object.fromEntries(Object.entries(hadisler).map(([id, h]) => [`src/content/hadisler/${id}.yaml`, NOT + yaz(h, 0) + '\n'])),
  ...Object.fromEntries(yeniKaynaklar),
});
