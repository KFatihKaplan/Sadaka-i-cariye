// KANDİLLER VE ÖZEL GÜNLER KONUSUNU ÜRETEN BETİK
// Türkçe anlatım burada yazılıdır; alıntı, yer ve adres hadisler.json / alintilar.json'dan,
// tarihler Diyanet listelerinden üretilen takvim.json'dan gelir (hiçbiri elle yazılmaz).
//   1) node takvim.mjs   2) node topla.mjs   3) node arastirma/kandiller-ve-ozel-gunler/uret.mjs --yaz
// DİKKAT: konu dosyasının ve bu konunun hadis dosyalarının ÜZERİNE YAZAR.

import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { dosyalariYaz, temizle, yamlYaz as yaz } from '../../scripts/lib/icerik-yaz.mjs';

const BURASI = dirname(fileURLToPath(import.meta.url));
const KOK = join(BURASI, '..', '..');
const oku = (ad) => JSON.parse(readFileSync(join(BURASI, ad), 'utf8'));
const hadisKaydi = oku('hadisler.json').kayitlar;
const alintilar = oku('alintilar.json').kayitlar;
const takvim = oku('takvim.json');
const ham = oku('takvim-ham.json');
if (takvim.sorun.length) throw new Error('Takvim sorunlu: ' + takvim.sorun);

const kirp = (m) => temizle(m).replace(/["“”]$/, '').trim();
const a = (...idler) => idler.map((id) => {
  const k = alintilar.find((x) => x.id === id);
  if (!k) throw new Error('Alıntı yok: ' + id);
  return { kaynak: k.eser, yer: k.cilt_sayfa, url: k.url, alinti: k.dil === 'tr' ? k.ozgun_metin : kirp(k.ozgun_metin), ...(k.dil === 'tr' && { alintiDili: 'tr' }) };
});

// ---------------------------------------------------------------- KAYNAKLAR (yalnız yeni olanlar yazılır)
const kaynaklar = {
  'letaiful-mearif': { yazar: 'İbn Receb el-Hanbelî', vefat: 'h. 795', eser: "Letâifü'l-meârif fîmâ li-mevâsimi'l-âm mine'l-vezâif", baski: 'thk. Yâsîn Muhammed es-Sevvâs, Dâru İbn Kesîr, Dımaşk-Beyrut, 5. baskı, 1420/1999', url: 'https://shamela.ws/book/1152', tur: 'diger' },
  'tahtavi-merakil-felah': { yazar: 'Tahtâvî (hâşiye), Şürünbülâlî (metin)', vefat: 'h. 1231', eser: "Hâşiyetü't-Tahtâvî alâ Merâkı'l-felâh şerhi Nûri'l-îzâh", baski: "tashih: Muhammed Abdülazîz el-Hâlidî, Dârü'l-Kütübi'l-İlmiyye, Beyrut, 1. baskı, 1418/1997", url: 'https://shamela.ws/book/11993', tur: 'fikih' },
  'el-havi': { yazar: 'Celâleddin es-Süyûtî', vefat: 'h. 911', eser: "el-Hâvî li'l-fetâvî", baski: "Dârü'l-Fikr, Beyrut, 1424/2004, 2 cilt", url: 'https://shamela.ws/book/21723', tur: 'fikih' },
  'makrizi-hitat': { yazar: 'Makrîzî', vefat: 'h. 845', eser: "el-Mevâiz ve'l-i'tibâr bi-zikri'l-hıtat ve'l-âsâr", baski: "Dârü'l-Kütübi'l-İlmiyye, Beyrut, 1. baskı, 1418/1998, 4 cilt", url: 'https://shamela.ws/book/11566', tur: 'tarih' },
  'diyanet-vakit-hesaplama': { yazar: 'Diyanet İşleri Başkanlığı', eser: 'Vakit Hesaplama sitesi (dinî günler listeleri ve sıkça sorulanlar)', url: 'https://vakithesaplama.diyanet.gov.tr/', tur: 'diger', dil: 'tr' },
  'diyk-kandil-fetvalari': { yazar: 'Din İşleri Yüksek Kurulu', eser: 'Mübarek gün ve geceler ile kandillere dair fetvalar', url: 'https://kurul.diyanet.gov.tr/', tur: 'fikih', dil: 'tr' },
  'aslan-osmanli-kandiller-2009': { yazar: 'Halide Aslan', eser: 'Osmanlı İmparatorluğu’nda Mübarek Gün ve Gecelerden Kandiller', baski: 'İstem, yıl 7, sayı 13, 2009, s. 199-231', url: 'https://dergipark.org.tr/en/download/article-file/260780', tur: 'tarih', dil: 'tr' },
};

// ---------------------------------------------------------------- HADİSLER
const SAHIHAYN = { buhari: "Buhârî'nin Sahîh'inde yer alır", muslim: "Müslim'in Sahîh'inde yer alır" };
const NUMARA = {
  buhari: 'Sultâniyye baskısının shamela.ws nüshasındaki hadis numarası',
  muslim: 'Muhammed Fuâd Abdülbâkī numaralandırması (shamela.ws nüshası)',
  'ebu-davud': 'Şuayb el-Arnaût tahkikli baskının numarası (shamela.ws nüshası)',
  'ibn-mace': 'Şuayb el-Arnaût tahkikli baskının numarası (shamela.ws nüshası)',
};
const hadisTanimi = {
  'kadir-gecesi-bagislanma-buhari-1901': { kaynak: 'buhari', numara: '1901', ravi: 'Ebû Hüreyre', ceviri: 'Kim Kadir Gecesi’ni inanarak ve karşılığını Allah’tan bekleyerek ibadetle geçirirse geçmiş günahları bağışlanır. Kim Ramazan orucunu inanarak ve karşılığını Allah’tan bekleyerek tutarsa geçmiş günahları bağışlanır.' },
  'kadir-gecesi-tek-geceler-buhari-2017': { kaynak: 'buhari', numara: '2017', ravi: 'Hz. Âişe', ceviri: 'Kadir Gecesi’ni Ramazan’ın son on gününün tek gecelerinde arayın.' },
  'kadir-gecesi-yirmi-yedi-muslim-762': { kaynak: 'muslim', numara: '762', ravi: 'Übey b. Kâ‘b', ceviri: 'Kendisinden başka ilah olmayan Allah’a yemin olsun ki o gece Ramazan’dadır. Vallahi ben onun hangi gece olduğunu da biliyorum: Resûlullah’ın (s.a.v.) bize ibadetle geçirmemizi emrettiği gecedir; yirmi yedinci günün sabahına çıkan gecedir. Belirtisi, o günün sabahında güneşin ışınları görünmeyecek şekilde bembeyaz doğmasıdır.', not: 'Sözün sahibi sahabî Übey b. Kâ‘b’dır; geceyi yirmi yedi olarak belirleyen onun yeminli kanaatidir.' },
  'ramazan-gelince-buhari-1899': { kaynak: 'buhari', numara: '1899', ravi: 'Ebû Hüreyre', ceviri: 'Ramazan ayı girince göğün kapıları açılır, cehennemin kapıları kapanır ve şeytanlar zincire vurulur.' },
  'iki-bayram-ebu-davud-1134': { kaynak: 'ebu-davud', numara: '1134', ravi: 'Enes b. Mâlik', hukmuVeren: 'Şuayb el-Arnaût (Sünen tahkiki): isnadı sahih', ceviri: 'Resûlullah (s.a.v.) Medine’ye geldiğinde halkın eğlendiği iki gün vardı. “Bu iki gün nedir?” diye sordu. “Câhiliye döneminde bu günlerde eğlenirdik” dediler. Bunun üzerine şöyle buyurdu: “Allah size bu ikisinin yerine daha hayırlısını verdi: Kurban Bayramı ve Ramazan Bayramı günleri.”' },
  'bu-bizim-bayramimiz-buhari-952': { kaynak: 'buhari', numara: '952', ravi: 'Hz. Âişe', ceviri: 'Yanımda ensardan iki kız vardı; ensarın Buâs günü birbirine söylediği şiirleri okuyorlardı. Aslında şarkıcı değillerdi. O sırada Ebû Bekir girdi ve “Resûlullah’ın evinde şeytan çalgıları mı?” dedi. O gün bayramdı. Resûlullah (s.a.v.) “Ebû Bekir! Her topluluğun bir bayramı vardır; bu da bizim bayramımızdır” buyurdu.' },
  'kurban-gunu-once-namaz-buhari-951': { kaynak: 'buhari', numara: '951', ravi: 'Berâ b. Âzib', ceviri: 'Bu günümüzde ilk yapacağımız iş namaz kılmak, sonra dönüp kurban kesmektir. Böyle yapan sünnetimize uymuş olur.' },
  'arefe-asure-orucu-muslim-1162': { kaynak: 'muslim', numara: '1162', ravi: 'Ebû Katâde', ceviri: 'Arefe günü orucunun, önceki ve sonraki yılın günahlarına kefaret olmasını Allah’tan umarım. Aşure günü orucunun da önceki yılın günahlarına kefaret olmasını Allah’tan umarım.', not: 'Hadis uzundur; burada yalnız arefe ve aşure orucuyla ilgili bölümü verilmiştir.' },
  'arefe-gunu-muslim-1348': { kaynak: 'muslim', numara: '1348', ravi: 'Hz. Âişe', ceviri: 'Allah’ın, arefe gününden daha çok kulu ateşten azat ettiği bir gün yoktur. Allah o gün yaklaşır, sonra onlarla meleklere övünür ve “Bunlar ne istediler?” buyurur.', not: 'Allah’ın “yaklaşması” mekân ve hareket anlamında anlaşılmamalıdır; bu tür ifadelerin nasıl anlaşılacağı kelam konusudur.' },
  'asure-musa-buhari-2004': { kaynak: 'buhari', numara: '2004', ravi: 'İbn Abbas', ceviri: 'Peygamber (s.a.v.) Medine’ye geldi ve Yahudilerin aşure günü oruç tuttuğunu gördü. “Bu nedir?” diye sordu. “Bu hayırlı bir gündür; Allah’ın İsrâiloğulları’nı düşmanlarından kurtardığı gündür. Mûsâ o gün oruç tuttu” dediler. “Ben Mûsâ’ya sizden daha yakınım” buyurdu; o gün oruç tuttu ve tutulmasını emretti.' },
  'asure-dokuzuncu-gun-muslim-1134': { kaynak: 'muslim', numara: '1134', ravi: 'Abdullah b. Abbas', ceviri: 'Gelecek yıla kalırsam dokuzuncu günü mutlaka oruçlu geçireceğim.' },
  'sabanda-oruc-buhari-1969': { kaynak: 'buhari', numara: '1969', ravi: 'Hz. Âişe', ceviri: 'Resûlullah (s.a.v.) bazen öyle oruç tutardı ki “Artık hiç ara vermeyecek” derdik; bazen de öyle ara verirdi ki “Artık oruç tutmayacak” derdik. Onun Ramazan dışında bir ayı baştan sona oruçlu geçirdiğini görmedim. Şaban’da tuttuğundan daha çok oruç tuttuğu bir ay da görmedim.' },
  'berat-bagislanma-ibn-mace-1390': { kaynak: 'ibn-mace', numara: '1390', ravi: 'Ebû Mûsâ el-Eş‘arî', sihhat: 'hasen', hukmuVeren: 'Şuayb el-Arnaût (Sünen tahkiki): şahitleriyle hasen; bu isnad zayıf', ceviri: 'Allah, Şaban’ın on beşinci gecesinde kullarına rahmetle bakar; kendisine ortak koşan ile kin güden dışında bütün kullarını bağışlar.', not: 'Bu senedi zayıftır (râvi İbn Lehîa sebebiyle); hasen hükmü, aynı anlamdaki başka rivayetlerin desteğine dayanır.' },
  'berat-ibadet-ibn-mace-1388': { kaynak: 'ibn-mace', numara: '1388', ravi: 'Hz. Ali', sihhat: 'zayif', hukmuVeren: 'Şuayb el-Arnaût (Sünen tahkiki): isnadı son derece çürük; İbn Receb (Letâifü’l-meârif): isnadı zayıf', ceviri: 'Şaban’ın on beşinci gecesi olduğunda gecesini ibadetle, gündüzünü oruçla geçirin. Çünkü Allah o gece güneş batınca dünya semasına (rahmetiyle) iner ve “Bağışlanma dileyen yok mu, bağışlayayım; rızık isteyen yok mu, rızık vereyim; dertli olan yok mu, afiyet vereyim” buyurur. Bu, tan yeri ağarıncaya kadar sürer.', not: 'Râvilerden İbn Ebî Sebre hadis uydurmakla suçlanmıştır. Rivayet halk arasında çok bilinir; Merâkı’l-felâh da onu sıhhatine değinmeden aktarır. Tek başına delil sayılmaz.' },
  'pazartesi-dogum-muslim-1162': { kaynak: 'muslim', numara: '1162', ravi: 'Ebû Katâde el-Ensârî', ceviri: 'Resûlullah’a pazartesi orucu soruldu. “O, benim doğduğum ve peygamber olarak gönderildiğim (ya da bana vahyin indirildiği) gündür” buyurdu.', not: 'Aynı numara altındaki ikinci rivayettir (197). Parantez içindeki seçenek râvinin tereddüdüdür. Hadis uzundur; yalnız ilgili bölümü verilmiştir.' },
  'takvim-baslangici-buhari-3934': { kaynak: 'buhari', numara: '3934', ravi: 'Sehl b. Sa‘d', ceviri: 'Yılları Peygamber’in (s.a.v.) peygamber oluşundan ya da vefatından başlatarak saymadılar; yalnız Medine’ye gelişinden başlatarak saydılar.', not: 'Sahabî Sehl b. Sa‘d’ın sözüdür.' },
};
const hadisler = Object.fromEntries(hadisKaydi.map((k) => {
  const t = hadisTanimi[k.id]; if (!t) throw new Error('Tanım yok: ' + k.id);
  return [k.id, {
    durum: 'incelemede', kaynak: t.kaynak, numara: t.numara, numaralandirma: NUMARA[t.kaynak], bolum: k.bab, ravi: t.ravi,
    sihhat: t.sihhat ?? 'sahih', hukmuVeren: t.hukmuVeren ?? SAHIHAYN[t.kaynak], ...(t.not && { not: t.not }),
    url: k.url, ceviriTuru: 'editor-meali', ceviri: t.ceviri, arapca: kirp(k.ozgun_metin),
  }];
}));

// ---------------------------------------------------------------- GÖRSEL VERİSİ
const AYLAR = ['Muharrem', 'Safer', 'Rebiülevvel', 'Rebiülahir', 'Cemaziyelevvel', 'Cemaziyelahir', 'Recep', 'Şaban', 'Ramazan', 'Şevval', 'Zilkade', 'Zilhicce'];
const gunler = [
  { kimlik: 'hicri-yilbasi', ad: 'Hicrî yılbaşı', tur: 'gun', hicri: { ay: 1, gun: 1, gece: false }, bolum: 'Hicrî yılbaşı',
    kisaca: 'Yılların Hz. Peygamber’in Mekke’den Medine’ye hicretiyle sayıldığı takvimin ilk günü.',
    sabitlik: 'Takvimin hicretten başlatılması sahih rivayetle sabittir; bir bayram ya da kandil değil, yılın ilk günüdür.' },
  { kimlik: 'asure', ad: 'Aşure günü', tur: 'gun', hicri: { ay: 1, gun: 10, gece: false }, bolum: 'Aşure günü',
    kisaca: 'Hz. Mûsâ ile İsrâiloğulları’nın kurtuluşunun hatırlandığı, oruçla değerlendirilen gün.',
    sabitlik: 'Orucu sahih hadislerle sabittir; o güne özel sürme çekme ve yıkanma rivayetleri uydurmadır.' },
  { kimlik: 'mevlid-kandili', ad: 'Mevlid Kandili', tur: 'kandil', hicri: { ay: 3, gun: 12, gece: true }, bolum: 'Mevlid Kandili',
    kisaca: 'Hz. Peygamber’in doğumunun anıldığı gece.',
    sabitlik: 'Pazartesi doğduğu sahih hadisle sabittir, ayın 12’si yaygın görüştür; kutlaması sonradan doğmuş bir gelenektir.' },
  { kimlik: 'regaib-kandili', ad: 'Regaib Kandili', tur: 'kandil', hicri: { ay: 7, gun: null, gece: true, not: 'Recep ayının ilk cuma gecesi (perşembeyi cumaya bağlayan gece)' }, bolum: 'Regaib Kandili',
    kisaca: 'Üç ayların başladığını haber veren gece; Ramazan’a hazırlığın ilk adımı.',
    sabitlik: 'Recep’in saygın bir ay olduğu Kur’an ve sünnetle sabittir; bu geceye özel “Regaib namazı” rivayeti uydurmadır.' },
  { kimlik: 'mirac-kandili', ad: 'Miraç Kandili', tur: 'kandil', hicri: { ay: 7, gun: 27, gece: true }, bolum: 'Miraç Kandili',
    kisaca: 'Hz. Peygamber’in Mescid-i Aksâ’ya götürüldüğü, göklere yükseltildiği ve beş vakit namazın farz kılındığı gecenin anılması.',
    sabitlik: 'Olay Kur’an ve sahih hadisle sabittir; 27 Recep tarihi kesin değildir ve bu geceye özel bir ibadet yoktur.' },
  { kimlik: 'berat-kandili', ad: 'Berat Kandili', tur: 'kandil', hicri: { ay: 8, gun: 15, gece: true }, bolum: 'Berat Kandili',
    kisaca: 'Şaban’ın on beşinci gecesi; bağışlanma ve barışma gecesi olarak bilinir.',
    sabitlik: 'Bağışlanma hadisi, destekleyen rivayetlerle hasen sayılmıştır; 100 rekâtlık özel namaz rivayetleri asılsızdır.' },
  { kimlik: 'ramazan-baslangici', ad: 'Ramazan başlangıcı', tur: 'gun', hicri: { ay: 9, gun: 1, gece: false }, bolum: 'Ramazan’ın başlangıcı',
    kisaca: 'Kur’an’ın indirildiği oruç ayının ilk günü.',
    sabitlik: 'Ramazan orucu Kur’an’la farzdır; ayın hilalle başladığı sahih hadisle sabittir.' },
  { kimlik: 'kadir-gecesi', ad: 'Kadir Gecesi', tur: 'kandil', hicri: { ay: 9, gun: 27, gece: true, not: 'Kesin tarihi bilinmez; Ramazan’ın son on gecesinde aranır, 27. gece yaygın olarak kutlanır' }, bolum: 'Kadir Gecesi',
    kisaca: 'Kur’an’ın indirildiği, bin aydan hayırlı gece.',
    sabitlik: 'Değeri Kur’an’la, ibadetle geçirilmesi sahih hadisle sabittir; hangi gece olduğu kesin değildir.' },
  { kimlik: 'ramazan-bayrami', ad: 'Ramazan Bayramı', tur: 'bayram', hicri: { ay: 10, gun: 1, gece: false }, bolum: 'Ramazan Bayramı',
    kisaca: 'Bir aylık orucun ardından gelen sevinç ve paylaşma günleri.',
    sabitlik: 'İslam’ın iki bayramından biridir; isnadı sahih hadisle sabittir.' },
  { kimlik: 'arefe', ad: 'Arefe günü', tur: 'gun', hicri: { ay: 12, gun: 9, gece: false }, bolum: 'Arefe ve Kurban Bayramı',
    kisaca: 'Hacıların Arafat’ta durduğu, hacda olmayanların oruçla katıldığı gün.',
    sabitlik: 'Fazileti ve orucu sahih hadislerle sabittir.' },
  { kimlik: 'kurban-bayrami', ad: 'Kurban Bayramı', tur: 'bayram', hicri: { ay: 12, gun: 10, gece: false }, bolum: 'Arefe ve Kurban Bayramı',
    kisaca: 'Namaz ve kurbanla Allah’a yaklaşma, eti ve sevinci paylaşma günleri.',
    sabitlik: 'Bayram isnadı sahih hadisle, namazın ardından kurban kesmek sahih hadisle sabittir.' },
];
// Bir gün aynı miladî yılda iki kez gelebilir (2027: iki Miraç). Sözleşme günü tek tarihle taşıdığı için
// ikinci geliş, aynı "yil" değerli ayrı bir kayıt olarak yazılır.
const kimlikler = new Set(gunler.map((g) => g.kimlik));
const tarihler = takvim.tarihler.filter((t) => t.yil >= 2027).flatMap((t) => {
  const turlar = [];
  for (const [k, tarih] of t.gunler) {
    if (!kimlikler.has(k)) throw new Error('Bilinmeyen gün ' + k);
    let i = 0; while (turlar[i]?.[k]) i++;
    (turlar[i] ??= {})[k] = tarih;
  }
  return turlar.map((g) => ({ yil: t.yil, kaynak: { ad: `Diyanet İşleri Başkanlığı, ${t.yil} Yılı Dinî Günler Listesi`, url: t.url }, gunler: g }));
});
const ayBaslangiclari = takvim.ayBaslangiclari.filter((x) => x.hicriYil >= 1448);
const satir = (yil, desen) => {
  const s = ham[yil].satirlar.find((x) => desen.test(x[6] ?? '')); if (!s) throw new Error('Satır yok ' + yil + desen);
  return { kaynak: 'diyanet-vakit-hesaplama', yer: `${yil} Yılı Dinî Günler Listesi`, url: ham[yil].url, alinti: s.join(' '), alintiDili: 'tr' };
};

// ---------------------------------------------------------------- KONU
const konu = {
  baslik: 'Kandiller ve özel günler',
  soru: 'Kandiller ve özel günler ne anlama gelir?',
  bolum: 'ibadet',
  durum: 'incelemede',
  sira: 3,
  kisaCevap: 'Kur’an, Kadir Gecesi’ni bin aydan hayırlı bir gece olarak anar. Ramazan ve Kurban bayramları ile arefe ve aşure orucu hadislerle sabittir. Miraç gecesi, beş vakit namazın farz kılındığı yolculuğu hatırlatır. Berat bağışlanmaya, Regaib Ramazan’a hazırlığa, Mevlid Peygamber sevgisine vesiledir. “Kandil” adı, Osmanlı’da bu gecelerde camilerin kandillerle aydınlatılmasından gelir. Kandillere özel bir namaz yoktur; dua, tövbe, Kur’an ve nafile namazla değerlendirilir.',
  gorsel: {
    tur: 'ozel', bilesen: 'DiniGunler', yer: 'ust', ad: 'Sıradaki kandil ve özel gün',
    veri: {
      aciklama: 'Sıradaki özel günü ve anlamını burada görebilirsin. Kandillerde yazan tarih, gecenin başladığı akşamdır. Tarihler Diyanet’in yayımladığı listelerden alınmıştır.',
      hicriAylar: AYLAR, gunler, tarihler, ayBaslangiclari,
    },
  },
  dayanaklar: ['ayet', 'hadis', 'veri'],
  etiketler: ['kandil', 'kadir gecesi', 'bayram', 'miraç', 'aşure', 'hicrî takvim'],
  ilgili: ['ramazan-neden-geri-gider', 'namaz', 'oruc'],
  terimler: ['kandil', 'hicri-takvim', 'uc-aylar', 'regaib', 'isra', 'mirac', 'berat', 'mevlid', 'haram-aylar', 'arefe', 'tesrik-tekbiri', 'fitre', 'asure', 'ihya', 'mendup', 'vacip', 'bidat', 'mevzu', 'hasen-hadis'],
  adimlarBasligi: 'Delil: hangi günün değeri nereden geliyor?',
  hukumAdimlari: [
    { dayanak: 'ayet', metin: 'Kur’an iki zamanı adıyla anıp över: Kadir Gecesi (Kadr 1-5) ve Ramazan ayı (Bakara 185). İbn Kesîr, Kur’an’ın indirildiği mübarek gecenin de Kadir Gecesi olduğunu belirtir.', atiflar: a('kesir-kadir-mubarek', 'kesir-ramazan') },
    { dayanak: 'ayet', metin: 'Kur’an, Hz. Peygamber’in bir gece Mescid-i Harâm’dan Mescid-i Aksâ’ya götürüldüğünü bildirir (İsrâ 1). Sahih hadis, beş vakit namazın bu yolculukta farz kılındığını anlatır. Miraç gecesinin değeri bu olaydan gelir.', hadisler: ['bes-vakit-elli-sevap-buhari-349'], atiflar: a('kesir-isra') },
    { dayanak: 'hadis', metin: 'Müslümanların iki yıllık bayramını Hz. Peygamber bildirmiştir: Ramazan Bayramı ve Kurban Bayramı.', hadisler: ['iki-bayram-ebu-davud-1134'] },
    { dayanak: 'hadis', metin: 'Arefe ve aşure günü orucunu Hz. Peygamber övmüş, bağışlanmaya vesile olmasını ummuştur.', hadisler: ['arefe-asure-orucu-muslim-1162'] },
    { dayanak: 'hadis', metin: 'Şaban’ın on beşinci gecesindeki bağışlanmayı anlatan rivayet, kendisini destekleyen başka rivayetlerle hasen (sahihten bir derece aşağıda, kabul edilebilir) sayılmıştır. Hanefî fıkıh kitapları bu geceyi ibadetle geçirmeyi mendup, yani güzel ve sevap görür.', hadisler: ['berat-bagislanma-ibn-mace-1390'], atiflar: a('dur-ihya', 'meraki-berat') },
    { dayanak: 'veri', metin: 'Regaib ve Mevlid gecelerinin kutlanması, Müslüman toplumların sonradan benimsediği bir anma geleneğidir. Din İşleri Yüksek Kurulu da kandillerin bir kısmına ayet ve hadislerde işaret edildiğini, diğerlerinin ise ibadet, şükür ve anma vesilesi olarak benimsendiğini söyler.', atiflar: a('diyk-toplum') },
  ],
  bolumler: [
    {
      baslik: 'Kadir Gecesi',
      metin: `Yılın en değerli gecesi budur; bunu söyleyen Kur’an’ın kendisidir. Bu gece adına bir sûre inmiştir: Kur’an bu gecede indirilmiştir ve bu gece bin aydan hayırlıdır. İbn Kesîr bunu, “içinde Kadir Gecesi bulunmayan bin ayın ibadetinden hayırlıdır” diye açıklar. O gece meleklerin çokça inmesini de gecenin bereketine bağlar.

Hz. Peygamber, bu geceyi inanarak ve karşılığını Allah’tan bekleyerek ibadetle geçirenin geçmiş günahlarının bağışlanacağını müjdeler. Demek ki bu gecede ibadet, sahih hadisin açık çağrısıdır.

Hangi gece olduğu ise açık bırakılmıştır. Hz. Peygamber onu Ramazan’ın son on gününün tek gecelerinde aramamızı ister. Sahabeden Übey b. Kâ‘b 27. gece olduğuna yemin eder; İbn Hacer de çoğunluğun en çok 27. geceyi umduğunu aktarır. Takvimlerdeki Kadir Gecesi bu yüzden 26 Ramazan’ı 27’sine bağlayan gecedir. Yine de en güzeli, son on geceyi boş geçirmemektir.`,
      ayetler: ['97:1-5'],
      hadisler: ['kadir-gecesi-bagislanma-buhari-1901', 'kadir-gecesi-tek-geceler-buhari-2017', 'kadir-gecesi-yirmi-yedi-muslim-762'],
      atiflar: a('kesir-kadir-bin-ay', 'kesir-kadir-melek', 'feth-kadir-cumhur'),
    },
    {
      baslik: 'Ramazan’ın başlangıcı',
      metin: `Ramazan, Kur’an’ın indirildiği aydır; orucun bu ayda farz kılındığını da aynı ayet bildirir. İbn Kesîr, Allah’ın bu ayı Kur’an’ı indirmek için diğer aylar arasından seçerek övdüğünü söyler. Hz. Peygamber, Ramazan girince göğün kapılarının açıldığını, cehennemin kapılarının kapandığını haber verir: iyiliğin kolaylaştığı bir ay başlıyordur.

Ay, hilalin görülmesiyle başlar. Hz. Peygamber hilali görünce oruca başlamayı, görülemezse Şaban’ı otuza tamamlamayı öğretir. Bugün Diyanet takvimi ayın başlangıcını önceden hesaplayıp ilan eder. İlk oruçtan önceki akşam ilk teravih kılınır, o gece ilk sahura kalkılır.`,
      ayetler: ['2:185'],
      hadisler: ['ramazan-gelince-buhari-1899', 'hilali-gorunce-buhari-1909'],
      atiflar: [...a('kesir-ramazan'), satir(2027, /RAMAZAN BAŞ/)],
    },
    {
      baslik: 'Ramazan Bayramı',
      metin: `Bir ay sabreden insanın sevinme günüdür. Hz. Peygamber Medine’ye geldiğinde halkın eskiden kalma iki eğlence günü vardı. Onlara “Allah size bu ikisinin yerine daha hayırlısını verdi” dedi: Kurban ve Ramazan bayramları. Bir bayram günü evinde şiir okuyan kızlara karışılınca da “Bu bizim bayramımızdır” buyurdu. Bayramda sevinmek dinin dışında değil, içindedir.

Oruç ayetinin sonunda sayının tamamlanmasından ve Allah’ın yüceltilmesinden söz edilir; İbn Kesîr, birçok âlimin bayram tekbirini bu ayetten çıkardığını aktarır. Hanefî mezhebinde bayram namazı, cuma namazıyla yükümlü olana vaciptir. Fitre (fıtır sadakası) namazdan önce verilir ki yoksulun gönlü rahat olsun ve o da bayrama katılsın. Bayram günü oruç tutmak ise tahrîmen mekruhtur, yani harama yakın görülür: o gün sofra günüdür.`,
      ayetler: ['2:185'],
      hadisler: ['iki-bayram-ebu-davud-1134', 'bu-bizim-bayramimiz-buhari-952'],
      atiflar: a('kesir-ramazan-tekbir', 'hidaye-bayram-namazi', 'hidaye-fitre', 'dur-bayram-orucu'),
    },
    {
      baslik: 'Arefe ve Kurban Bayramı',
      metin: `Arefe, Zilhicce ayının dokuzuncu günüdür; hacılar o gün Arafat’ta durur. Hz. Peygamber, Allah’ın en çok kulu ateşten azat ettiği günün arefe olduğunu söyler. Hacda olmayan için bu güne katılmanın yolu oruçtur: iki yılın günahlarına kefaret olması umulur. Hacıya ise, vakfede güçsüz düşürebileceği için bu oruç tavsiye edilmez.

Ertesi gün Kurban Bayramı’dır ve dört gün sürer. Hz. Peygamber’in öğrettiği sıra bellidir: önce namaz, sonra kurban. Kevser sûresindeki emri de İbn Kesîr kurban kesmek olarak açıklar. Hanefî mezhebinde kurban; hür, mukim ve durumu iyi olan Müslümana vaciptir. Amaç et değildir: ayet, Allah’a etin ve kanın değil takvanın ulaştığını bildirir.

Bu günlerde her farz namazın ardından teşrik tekbiri getirilir. Hanefî mezhebinde fetva, arefe sabahından bayramın dördüncü günü ikindiye kadar sürdüğü yönündedir. Bayramın dört gününde oruç tutulmaz.`,
      ayetler: ['108:1-3', '22:37'],
      hadisler: ['arefe-gunu-muslim-1348', 'arefe-asure-orucu-muslim-1162', 'kurban-gunu-once-namaz-buhari-951'],
      atiflar: [...a('diyk-arefe', 'tahtavi-arefe', 'kesir-kevser', 'kesir-hac-37', 'hidaye-kurban', 'hidaye-tesrik', 'dur-tesrik', 'dur-bayram-orucu', 'hasiye-bayram-tesrik'), satir(2027, /KURBAN BAYRAMI \(4/)],
    },
    {
      baslik: 'Aşure günü',
      metin: `Muharrem’in onuncu günü bir kurtuluş hatırasıdır. Hz. Peygamber Medine’de Yahudilerin bu gün oruç tuttuğunu görür; sebebini sorunca Allah’ın Hz. Mûsâ ile kavmini düşmanlarından kurtardığı gün olduğunu öğrenir. “Ben Mûsâ’ya sizden daha yakınım” der ve oruç tutar. İbn Kesîr de denizin yarılmasını anlatan ayette (Bakara 50) bu rivayeti hatırlatır.

Bu oruç Ramazan farz kılınınca isteğe bağlı hâle gelmiştir ama değeri sürer: geçen yılın günahlarına kefaret olması umulur. Hanefî mezhebinde aşureyi dokuzuncu günle (ya da on birinciyle) birlikte tutmak sünnettir; yalnız onuncu günü tutmak tenzîhen mekruh, yani hoş görülmeyen bir davranıştır.

Aynı gün, Hz. Hüseyin’in Kerbelâ’da şehit edildiği gündür ve Müslümanların kalbinde bir hüzün olarak da yaşar. Aşure pişirip dağıtmak güzel bir ikramdır; dinin bugüne özel bir emri değildir.`,
      ayetler: ['2:50'],
      hadisler: ['asure-musa-buhari-2004', 'asure-ramazan-oncesi-buhari-2002', 'asure-dokuzuncu-gun-muslim-1134', 'arefe-asure-orucu-muslim-1162'],
      atiflar: a('kesir-bakara-50', 'meraki-asure', 'dur-asure-mekruh', 'dur-asure-tek', 'makrizi-kerbela', 'hasiye-asure-ibnul-izz'),
    },
    {
      baslik: 'Miraç Kandili',
      metin: `Hz. Peygamber bir gece Mekke’deki Mescid-i Harâm’dan Kudüs’teki Mescid-i Aksâ’ya götürülür; buna isrâ (gece yürüyüşü) denir ve Kur’an’da açıkça anlatılır. Oradan göklere yükseltilmesine miraç denir. Necm sûresinin, Cebrâil’in Sidretü’l-müntehâ’nın yanında ikinci kez görüldüğünü anlatan ayetlerini İbn Kesîr bu geceyle açıklar.

Bu gecenin bize kalan hediyesi namazdır. Elli vakit olarak farz kılınan namaz beşe indirilmiş, sevabı elli olarak bırakılmıştır. Miraç Kandili’ni anlamlı kılmanın en doğal yolu da budur: namazla yeniden buluşmak.

Diyanet takviminde Miraç, 27 Recep gecesinde anılır. Olayın kendisi sağlam delille sabittir; ayın hangi gecesinde olduğu ise kesin bilinmez. Bu geceye özel bir namaz da bildirilmemiştir; Müslümanlar onu nafile ibadet ve anmayla değerlendirir.`,
      ayetler: ['17:1', '53:13-18'],
      hadisler: ['bes-vakit-elli-sevap-buhari-349', 'kudus-gosterildi-buhari-3886'],
      atiflar: a('kesir-isra', 'kesir-necm', 'diyk-mirac'),
    },
    {
      baslik: 'Berat Kandili',
      metin: `Şaban ayının on beşinci gecesidir. “Berat” adı günahların affedilmesini anlatır. Bir hadiste Allah’ın bu gece, kendisine ortak koşan ile kin güden dışında bütün kullarını bağışladığı bildirilir. Dikkat edersen hadis bağışlanmanın önündeki engellerden birini söylüyor: kin. Bu geceyi değerlendirmenin güzel bir yolu, küs olduğun biriyle barışmaktır.

Hz. Peygamber’in Ramazan dışında en çok Şaban’da oruç tuttuğu da sahih hadisle bilinir. Hanefî fıkıh kitapları bu geceyi ibadetle geçirmeyi mendup sayar. Bunun belli bir sayısı ya da şekli yoktur: tek başına nafile namaz, Kur’an, dua, tesbih ve salavat hepsi olur.

“Gecesini namazla, gündüzünü oruçla geçirin” rivayeti çok bilinir ama senedi çok zayıftır. “Yüz rekâtlık Berat namazı” rivayetlerini ise Nevevî asılsız sayar. Gecenin güzelliği bunlara muhtaç değildir.`,
      hadisler: ['berat-bagislanma-ibn-mace-1390', 'sabanda-oruc-buhari-1969', 'berat-ibadet-ibn-mace-1388'],
      atiflar: a('diyk-berat', 'dur-ihya', 'hasiye-ihya-nasil', 'mecmu-regaib', 'letaif-berat-zayif'),
    },
    {
      baslik: 'Regaib Kandili',
      metin: `Recep ayının ilk cuma gecesidir; yani perşembeyi cumaya bağlayan gece. Recep, Şaban ve Ramazan’dan oluşan “üç aylar”ın başladığını haber verir. Uzun bir yolculuktan önce çantanı hazırlamak gibi düşün: Ramazan’a yaklaşık iki ay kala “hazırlan” diyen gecedir.

Recep ayının saygınlığı Kur’an’a dayanır. Tevbe sûresi on iki aydan dördünün haram, yani saygın aylar olduğunu bildirir; hadis Recep’i bunların arasında sayar.

Regaib gecesine özel bir namaz ya da oruç ise yoktur. “Regaib namazı” diye anlatılan on iki rekâtlık namazın rivayetini İbnü’l-Cevzî uydurma saymış, İbn Âbidîn de Hanefî âlimlerinin aynı hükmü verdiğini aktarmıştır. Bu geceyi tövbe, dua ve Kur’an’la karşılamak yeter.`,
      ayetler: ['9:36'],
      atiflar: a('diyk-regaib-anlam', 'diyk-recep', 'kesir-haram-aylar', 'diyk-regaib', 'mevzuat-regaib', 'mecmu-regaib', 'hasiye-regaib-mevzu', 'letaif-regaib'),
    },
    {
      baslik: 'Mevlid Kandili',
      metin: `Hz. Peygamber’in doğumunun anıldığı gecedir. Kur’an onun âlemlere rahmet olarak gönderildiğini bildirir; İbn Kesîr’e göre bu rahmeti kabul edip şükreden dünyada da ahirette de mutlu olur. Mevlid, o şükrün dile geldiği gecedir.

Hz. Peygamber’in kendi doğum gününü anma biçimi de bilinir. Pazartesi orucu sorulunca “O benim doğduğum gündür” demiştir. Rebiülevvel’in on ikisinde doğduğu, İbn Kesîr’in ifadesiyle çoğunluk nezdinde meşhur olan görüştür.

Mevlidi törenle kutlamak Hz. Peygamber ve sahabe döneminde yoktu; sonraki yüzyıllarda doğdu. İbn Hacer bunu dürüstçe söyler ve ekler: güzel işlerle yapılır, yanlışlardan kaçınılırsa güzel bir âdettir. Bu gece onun hayatından bir sayfa okumak, belki de en yerinde kutlamadır.`,
      ayetler: ['21:107'],
      hadisler: ['pazartesi-dogum-muslim-1162'],
      atiflar: a('kesir-enbiya', 'bidaye-mevlid-pazartesi', 'bidaye-mevlid-oniki', 'bidaye-mevlid-meshur', 'ibn-hacer-mevlid', 'diyk-mevlid'),
    },
    {
      baslik: 'Hicrî yılbaşı',
      metin: `Hicrî takvim yılları Hz. Peygamber’in Mekke’den Medine’ye hicretinden başlatır. Sahabeden Sehl b. Sa‘d, yılların onun doğumundan ya da vefatından değil, Medine’ye gelişinden sayıldığını anlatır. Takvim Hz. Ömer döneminde, hicretin 17. yılında düzene girer. Hz. Ömer’in gerekçesi kısa ve güçlüdür: “Hicret hak ile bâtılı birbirinden ayırdı.”

İlk ay olarak Muharrem seçilir; çünkü insanlar hacdan o ayda döner. Bu yüzden hicrî yılbaşı hicretin yıl dönümü değil, hicretle başlayan yılların ilk günüdür. Muharrem, Kur’an’ın andığı dört saygın aydan da biridir.

Bugün, “Neyi geride bırakıp nereye gidiyorum?” diye sormak için iyi bir gündür.`,
      ayetler: ['9:36'],
      hadisler: ['takvim-baslangici-buhari-3934'],
      atiflar: a('feth-takvim-omer', 'feth-takvim-muharrem', 'diyanet-hicri-17', 'kesir-haram-aylar'),
    },
    {
      baslik: '“Kandil” adı nereden geliyor?', katman: 'derin',
      metin: `Din İşleri Yüksek Kurulu, bu gecelere “kandil” denmesini Osmanlı döneminde camilerin kandille aydınlatılmasına bağlar. Tarihçi Halide Aslan, âdetin tam ne zaman başladığının bilinmediğini, adın yaygın olarak II. Selim dönemine (1566-1574) bağlandığını yazar. Yani isim Osmanlı’ya aittir; gecelerin bir kısmının değeri ise çok daha eskidir.

Kutlama geleneğinin de bir tarihi vardır. Makrîzî, Mısır’daki Fâtımî halifelerinin yıllık törenleri arasında Hz. Peygamber’in mevlidini, Recep’in ilk gecesini, Recep ve Şaban’ın on beşinci gecelerini sayar. Süyûtî ise mevlidi ilk başlatanın Erbil hükümdarı Muzafferüddin Gökbörü olduğunu söyler. İki bilgi uyuşmaz: Makrîzî’nin anlattığı Fâtımî törenleri daha eskidir. İbn Kesîr, Gökbörü’nün mevlidi büyük bir törenle kutladığını yazar; onu cesur, bilgili ve adil bir hükümdar olarak över.`,
      atiflar: a('diyk-kandil-adi', 'aslan-kandil', 'makrizi-fatimi', 'makrizi-geceler', 'suyuti-ilk', 'bidaye-muzaffer'),
    },
    {
      baslik: 'Miraç ve Mevlid’in tarihi ne kadar kesin?', katman: 'derin',
      metin: `Miraç: İbn Hacer, miracın vakti hakkında ondan fazla görüş bulunduğunu yazar. İbn Kesîr ve İbn Receb, onu 27 Recep’e yerleştiren rivayetin senedinin sahih olmadığını belirtir. İbn Kesîr, miracın Recep’in ilk cuma gecesinde (Regaib gecesinde) olduğu iddiasını da asılsız sayar. Sonuç: olay kesin, takvimdeki gün ise bir anma günüdür.

Mevlid: Hz. Peygamber’in pazartesi doğduğunda görüş ayrılığı yoktur. Ayın kaçıncı günü olduğunda ise farklı görüşler vardır. İbn İshak on ikisini bildirir ve meşhur olan budur. İbn Abdülber ise tarihçilerin sekizinci günü sahih bulduğunu nakleder.`,
      atiflar: a('feth-mirac-vakti', 'bidaye-mirac-27', 'letaif-recep-hadise', 'bidaye-regaib-isra', 'bidaye-mevlid-pazartesi', 'bidaye-mevlid-oniki', 'bidaye-mevlid-sekiz-gun', 'bidaye-mevlid-sekiz'),
    },
    {
      baslik: 'Aşure günü hakkında dolaşan rivayetler', katman: 'derin',
      metin: `Aşure gününde sürme çekmenin, kına yakmanın ve yıkanmanın faziletine dair rivayetleri İbn Receb topluca uydurma sayar.

“O gün ailesine bol harcayana Allah yıl boyu bolluk verir” rivayetinde ise âlimler ayrılır. İbn Âbidîn’in aktardığına göre İbnü’l-İz, Hz. Peygamber’den bu gün hakkında oruç dışında bir şeyin sahih olmadığını söyler. İbn Âbidîn ise Süyûtî’ye dayanarak bu rivayeti sahih kabul eder.

Makrîzî, Kerbelâ’dan sonra bu günün bir kesim için yas, bir kesim için gösterişli bir sevinç gününe çevrildiğini anlatır. İkisini de doğru bulmaz ve ilk nesillerin yolunu, yani sadeliği önerir.`,
      atiflar: a('letaif-asure-surme', 'hasiye-asure-ibnul-izz', 'hasiye-asure-tevsia', 'makrizi-kerbela', 'makrizi-dogrusu'),
    },
    {
      baslik: 'Tarihler nereden geliyor?', katman: 'derin',
      metin: `Bu sayfadaki bütün tarihler Diyanet İşleri Başkanlığı’nın yayımladığı yıllık listelerden alındı. Hicrî yıl güneş yılından kısa olduğu için günler her yıl daha erkene gelir. Bu yüzden bir kandil aynı miladî yılda iki kez yaşanabilir: Diyanet listesine göre 2027’de Miraç hem 4 Ocak’ta hem 24 Aralık’tadır; 2028’de Berat hem 11 Ocak’ta hem 30 Aralık’tadır.

Kandil, listede akşamın tarihiyle görünür. Örneğin 26 Recep akşamı, 27 Recep gecesinin başlangıcıdır. İleri yılların listesi önceden hesaplanmıştır; o yıl geldiğinde güncel Diyanet takvimine bakmak iyi olur.`,
      atiflar: [satir(2027, /M[İI]RAC/), satir(2028, /BERAT/), satir(2029, /RAMAZAN BAŞ/), satir(2030, /RAMAZAN BAŞ/), ...a('diyanet-aylar')],
    },
  ],
  hikmetBasligi: 'Hikmet: özel günler neye yarar?',
  hikmetNotu: 'Bunlar günlerin değerinin delili değil, düşündürdükleridir.',
  hikmetler: [
    { baslik: 'Aramak da ibadettir', metin: 'İbn Hacer, Kadir Gecesi’nin gizli bırakılmasında bir teşvik görür: hangi gece olduğunu bilmeyen, onu ararken daha çok gayret eder.', atiflar: a('feth-kadir-kirk-gorus') },
    { baslik: 'İyiliği unutmamak', metin: 'Hz. Mûsâ’nın kurtuluşu her yıl oruçla hatırlanmıştır. İbn Hacer buradan bir ders çıkarır: Allah’ın bir nimetine, o günün yıl dönümünde şükretmek güzeldir.', hadisler: ['asure-musa-buhari-2004'], atiflar: a('ibn-hacer-sukur') },
    { baslik: 'Sevinci paylaşmak', metin: 'Fitre, yoksul da bayram namazına gönül rahatlığıyla gelsin diye önceden verilir. Kurbanda da Allah’a ulaşan et değil, takvadır. Bayram böylece yalnız sahip olanın değil, herkesin günü olur.', atiflar: a('hidaye-fitre', 'kesir-hac-37') },
    { baslik: 'Yeniden başlama kapısı', metin: 'Din İşleri Yüksek Kurulu, ibadeti yalnız bu gecelere sıkıştırıp diğer zamanlarda bırakmanın yanlış olduğunu hatırlatır. Özel geceler bir bitiş değil, küçük ama sürekli bir alışkanlığın başlangıcı olduğunda anlam kazanır.', atiflar: a('diyk-devamli') },
  ],
  itirazlar: [
    {
      itiraz: '“Hz. Peygamber ve arkadaşları kandil kutlamadı. Dinde olmayan bir şeyi eklemek bid‘attir. İslam’ın bayramları bellidir; geri kalanı uydurmadır.”',
      cevap: `Bu itirazın güçlü bir yanı var ve âlimler de söylemiştir. İbn Receb, dinin bayram yaptığı günler dışında bir günü bayram edinmeyi bid‘at sayar. İbn Hacer de mevlid töreninin ilk üç nesilde bulunmadığını açıkça yazar.

Ama iki şeyi ayırmak gerekir. Birincisi, listedeki günlerin hepsi aynı değildir: Kadir Gecesi Kur’an’la, bayramlar, arefe ve aşure hadisle sabittir. İkincisi, dua etmek, Kur’an okumak, tövbe etmek zaten her gece güzeldir. Din İşleri Yüksek Kurulu’na göre bunlar “bu geceye özel emredilmiştir” denmedikçe bid‘at olmaz. İbn Hacer de mevlidin güzel işlerle yapılanını güzel bir âdet sayar.

Cevabın sınırı şudur: Regaib ve Mevlid’i kutlamak dinî bir zorunluluk değildir, kutlamayan da kınanmaz. Mevlid konusunda âlimler arasındaki görüş ayrılığı gerçektir.`,
      atiflar: a('letaif-bayram', 'ibn-hacer-mevlid', 'diyk-ibadet-yok', 'diyk-bidat', 'diyk-zorunlu-degil', 'suyuti-guzel'),
    },
    {
      itiraz: '“Miracın gününü bilmiyorsunuz, Kadir Gecesi’ni bilmiyorsunuz. Tarihi belli olmayan bir geceyi kutlamanın ne anlamı var?”',
      cevap: `Kadir Gecesi’nin gününün gizli kalması bir eksiklik değil, hadisin anlattığı durumun kendisidir: Hz. Peygamber “arayın” demiştir. Bir geceye değil, son on geceye yayılan bir çağrıdır bu.

Miraç’ta ise durum farklıdır. Olay sabittir, 27 Recep tarihi kesin değildir ve bunu saklamıyoruz. O gece, olayın yıl dönümü olduğu kanıtlandığı için değil, olayı birlikte hatırlamak için seçilmiş bir gecedir. Hatırlanan şey, yani beş vakit namaz, tarihe bağlı değildir.`,
      hadisler: ['kadir-gecesi-tek-geceler-buhari-2017'],
      atiflar: a('feth-kadir-tercih', 'feth-mirac-vakti', 'letaif-recep-hadise'),
    },
    {
      itiraz: '“Aşure orucu Yahudilerden alınmış. Demek ki İslam bunları başka dinlerden kopyalıyor.”',
      cevap: `Hadis bunu saklamaz: Hz. Peygamber Yahudilere sorar, Hz. Mûsâ’nın orucu olduğunu öğrenir ve “Ben Mûsâ’ya sizden daha yakınım” der. İslam’a göre Mûsâ da aynı Allah’ın peygamberidir; onun şükrüne katılmak başkasından kopya çekmek değil, aynı yolu sahiplenmektir.

Üstelik Hz. Âişe’nin rivayetine göre Kureyş bu günü İslam’dan önce de oruçlu geçirirdi ve Hz. Peygamber Mekke’de de bu orucu tutardı. Yani oruç Medine’de öğrenilen bir şey değildir. Sonra Müslümanlara ayrı bir yol gösterilmiş, dokuzuncu günün de tutulması istenmiştir.`,
      hadisler: ['asure-musa-buhari-2004', 'asure-ramazan-oncesi-buhari-2002', 'asure-dokuzuncu-gun-muslim-1134'],
    },
  ],
  mezhepler: [
    {
      mezhep: 'hanefi',
      gorus: `Bayram gecelerini, Şaban’ın on beşinci gecesini, Ramazan’ın son on gecesini ve Zilhicce’nin ilk on gecesini ibadetle geçirmek menduptur. Bu, belli bir sayıya bağlı olmadan tek başına kılınan nafile namazla, Kur’an’la, tesbih ve salavatla olur. İbn Âbidîn’in aktardığı metne göre bu geceler için mescitlerde toplanıp nafile kılmak mekruhtur; Regaib namazı için toplanmak da bid‘attir. Teravih bundan ayrıdır.

Kadir Gecesi, Ebû Hanîfe’ye göre Ramazan içinde yer değiştirir; iki öğrencisine göre belli bir gecedir ve değişmez. Bayram namazı ve teşrik tekbiri vaciptir. Teşrik tekbirinde fetva iki öğrencinin görüşüne göredir: tekbir bayramın dördüncü günü ikindide biter.`,
      atiflar: a('dur-ihya', 'hasiye-ihya-nasil', 'hasiye-toplu', 'hasiye-regaib', 'meraki-kadir', 'hidaye-bayram-namazi', 'dur-tesrik'),
    },
  ],
  gorusAyriligi: {
    metin: `Berat gecesinin değeri ilk nesillerden beri tartışılmıştır. İbn Receb, Şamlı tâbiînin (sahabeden sonraki neslin) bu geceye büyük önem verdiğini, insanların da bunu onlardan öğrendiğini yazar. Hicaz âlimlerinin çoğu ise bunu doğru bulmamıştır. Hanefî kitaplarının tercihi geceyi ibadetle geçirmenin mendup olduğudur.

Bir ayrılık da Duhân sûresindeki “mübarek gece” hakkındadır. İkrime’den bunun Berat gecesi olduğu nakledilir ve “bir yıllık kaderin o gece yazıldığı” inancı buradan beslenir; Merâkı’l-felâh da rızık ve ecellerin Berat gecesinde takdir edildiğini söyler. İbn Kesîr ise bu görüşü uzak bulur: Kur’an o gecenin Ramazan’da olduğunu açıkça bildirir. İbn Receb de çoğunluğun Kadir Gecesi dediğini ve doğrusunun bu olduğunu belirtir.`,
    atiflar: a('letaif-berat-sam', 'letaif-berat-hicaz', 'dur-ihya', 'kesir-duhan-kadir', 'kesir-duhan-saban', 'letaif-duhan', 'meraki-berat-takdir'),
  },
};
const kelime = konu.kisaCevap.split(/\s+/).length;
if (kelime > 80) throw new Error('Özet uzun: ' + kelime);
const basliklar = new Set(konu.bolumler.map((b) => b.baslik));
for (const g of gunler) if (!basliklar.has(g.bolum)) throw new Error('Bölüm yok: ' + g.bolum);
console.log('Özet', kelime, 'kelime');

// ---------------------------------------------------------------- ÇIKTI
const NOT = '# Bu içerik İNCELEMEDEDİR. Kaynaklarıyla karşılaştırılıp onaylanmadan "durum: onayli" yapılmamalıdır.\n';
dosyalariYaz(KOK, {
  ...Object.fromEntries(Object.entries(kaynaklar).filter(([id]) => !existsSync(join(KOK, `src/content/kaynaklar/${id}.yaml`))).map(([id, k]) => [`src/content/kaynaklar/${id}.yaml`, yaz(k, 0) + '\n'])),
  'src/content/konular/kandiller-ve-ozel-gunler.md': `---\n${NOT}${yaz(konu, 0)}\n---\n`,
  ...Object.fromEntries(Object.entries(hadisler).map(([id, h]) => [`src/content/hadisler/${id}.yaml`, NOT + yaz(h, 0) + '\n'])),
});
