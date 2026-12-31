// MUCİZELER KONUSUNU ÜRETEN BETİK (bir kerelik)
// Türkçe metin burada, Arapça alıntı/yer/adres alintilar.json'dadır (ayikla.mjs üretir).
// DİKKAT: src/content/konular/mucizeler.md dosyasının ÜZERİNE YAZAR. Çalıştırmak için: node arastirma/mucizeler/uret.mjs --yaz
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { dosyalariYaz, temizle, yamlYaz as yaz } from '../../scripts/lib/icerik-yaz.mjs';

const BURASI = dirname(fileURLToPath(import.meta.url));
const KOK = join(BURASI, '..', '..');
const kayitlar = JSON.parse(readFileSync(join(BURASI, 'alintilar.json'), 'utf8')).kayitlar;
const bul = (id) => { const k = kayitlar.find((x) => x.id === id); if (!k) throw new Error('Kayıt yok: ' + id); return k; };
const ESER_NO = { 'silsile-daife': { 'h-guvercin': 'no: 1128, ', 'el-guvercin': 'no: 1128, ', 'el-orumcek': 'no: 1129, ', 'el-gunes': 'no: 971, ' } };
const atif = (id) => { const k = bul(id); return { kaynak: k.eser, yer: (ESER_NO[k.eser]?.[id] ?? '') + k.cilt_sayfa, url: k.url, alinti: temizle(k.ozgun_metin) }; };
const a = (...idler) => idler.map(atif);
const BAKKAL = 'https://dergipark.org.tr/en/pub/akdenizilahiyatdergisi/issue/91335/1664718';
const bakkal = (yer) => ({ kaynak: 'bakkal-hissi-mucize-2025', yer, url: BAKKAL });

const kaynaklar = {
  'el-bidaye': { yazar: 'İbn Kesîr', vefat: 'h. 774', eser: "el-Bidâye ve'n-nihâye", baski: 'thk. Abdullah b. Abdülmuhsin et-Türkî, Dâru Hecer, 1. baskı, 1417-1420', url: 'https://shamela.ws/book/4445', tur: 'tarih' },
  'el-mevduat': { yazar: "İbnü'l-Cevzî", vefat: 'h. 597', eser: "el-Mevzûât", baski: 'thk. Abdurrahman Muhammed Osman, el-Mektebetü’s-Selefiyye, Medine, 1. baskı, 1386-1388/1966-1968', url: 'https://shamela.ws/book/882', tur: 'hadis' },
  'tarihul-islam': { yazar: 'Zehebî', vefat: 'h. 748', eser: "Târîhu'l-İslâm", baski: "thk. Beşşâr Avvâd Ma'rûf, Dârü'l-Garbi'l-İslâmî, Beyrut, 1. baskı, 1424/2003", url: 'https://shamela.ws/book/35100', tur: 'tarih' },
  'menahilus-safa': { yazar: 'Süyûtî', vefat: 'h. 911', eser: "Menâhilü's-safâ fî tahrîci ehâdîsi'ş-Şifâ", baski: "thk. Semîr el-Kādî, Müessesetü'l-Kütübi's-Sekāfiyye – Dârü'l-Cinân, 1. baskı, 1408/1988", url: 'https://shamela.ws/book/95829', tur: 'hadis' },
  'bakkal-hissi-mucize-2025': { yazar: 'Ali Bakkal', eser: 'Hz. Peygamber’in Hissî Mûcizesi Var Mı?', baski: 'Akdeniz İlahiyat Dergisi, sayı 1, 2025, s. 17-38', url: BAKKAL, tur: 'kelam', dil: 'tr' },
};

const BUHARI_NO = 'Sultâniyye baskısının shamela.ws nüshasındaki hadis numarası';
const buhari = { kaynak: 'buhari', numaralandirma: BUHARI_NO, sihhat: 'sahih', hukmuVeren: "Buhârî'nin Sahîh'inde yer alır" };
const muslim = { kaynak: 'muslim', numaralandirma: 'Muhammed Fuâd Abdülbâkî numarası', sihhat: 'sahih', hukmuVeren: "Müslim'in Sahîh'inde yer alır" };
const hadisTanimi = {
  'ay-yarildi-buhari-3636': { k: 'h-kamer-3636', ...buhari, numara: '3636', ravi: 'Abdullah b. Mes‘ûd', digerKaynaklar: ['Buhârî 4864'],
    ceviri: 'Resûlullah zamanında Ay iki parçaya ayrıldı. Bunun üzerine Peygamber, “Şahit olun” buyurdu.' },
  'parmaklardan-su-buhari-3576': { k: 'h-su-3576', ...buhari, numara: '3576', ravi: 'Câbir b. Abdullah',
    ceviri: 'Hudeybiye günü insanlar susuz kaldı. Peygamber\'in önünde küçük bir su kabı vardı; abdest aldı. İnsanlar telaşla ona doğru geldi. “Neyiniz var?” diye sordu. “Önündekinden başka ne abdest alacak ne içecek suyumuz var” dediler. Elini kaba koydu; su, parmaklarının arasından pınar gibi kaynamaya başladı. İçtik, abdest aldık. (Râvi sordu:) “Kaç kişiydiniz?” Câbir dedi ki: “Yüz bin kişi olsaydık yine yeterdi; bin beş yüz kişiydik.”' },
  'hendek-yemegi-buhari-4101': { k: 'h-yemek-4101', ...buhari, numara: '4101', ravi: 'Câbir b. Abdullah',
    ceviri: 'Hendek kazarken önümüze çok sert bir kaya çıktı. Peygamber\'e haber verdiler; “Ben iniyorum” dedi. Kalktığında karnına taş bağlıydı; üç gündür bir şey yememiştik. Kazmayı vurdu, kaya kum yığınına döndü. Eve gitmek için izin istedim. Eşime, “Peygamber\'de dayanılmaz bir hâl gördüm; evde bir şey var mı?” dedim. “Biraz arpa ve bir oğlak var” dedi. Oğlağı kestim, arpa öğütüldü, et tencereye kondu. Sonra gidip, “Biraz yemeğim var; bir iki kişiyle buyur” dedim. Miktarını sordu, söyledim; “Çok ve güzel” dedi, “Ben gelene kadar tencereyi ve ekmeği fırından indirmesin.” Sonra herkese “Kalkın” dedi; muhacirler ve ensar kalktı. Ekmeği bölüp üzerine et koyarak arkadaşlarına dağıttı. Herkes doyana kadar böyle devam etti, geriye de yemek kaldı. Eşime, “Bunu ye ve ikram et; çünkü insanlar açlık çekiyor” buyurdu.' },
  'hurma-kutugu-buhari-3584': { k: 'h-kutuk-3584', ...buhari, numara: '3584', ravi: 'Câbir b. Abdullah', digerKaynaklar: ['Buhârî 3583 (İbn Ömer’den)'],
    ceviri: 'Peygamber cuma günü bir ağacın (veya hurma kütüğünün) yanında ayakta konuşurdu. Ensardan biri, “Sana bir minber yapalım mı?” diye sordu; “İsterseniz” buyurdu. Minber yapıldı. Cuma günü minbere geçince kütük, çocuk gibi feryat etti. Peygamber inip onu bağrına bastı; susturulan bir çocuk gibi inliyordu. “Yanında duyduğu zikre ağlıyordu” buyurdu.' },
  'yagmur-duasi-buhari-1013': { k: 'h-yagmur-1013', ...buhari, numara: '1013', ravi: 'Enes b. Mâlik',
    ceviri: 'Bir cuma günü Peygamber hutbedeyken bir adam girdi ve “Hayvanlar öldü, yollar kesildi; Allah\'a dua et de bize yağmur versin” dedi. Peygamber ellerini kaldırıp üç kez, “Allah\'ım, bize yağmur ver” diye dua etti. Enes der ki: Gökte ne bir bulut ne bir bulut parçası görüyorduk. Sel dağının ardından kalkan gibi bir bulut çıktı, göğün ortasında yayıldı, sonra yağmur yağdı. Vallahi altı gün güneşi görmedik. Ertesi cuma bir adam gelip, “Mallar telef oldu, yollar kesildi; dua et de yağmuru dindirsin” dedi. Peygamber, “Allah\'ım, üzerimize değil çevremize; tepelere, dağlara, vadilere ve ağaçlıklara” diye dua etti. Yağmur kesildi; güneşin altında yürüyerek çıktık.' },
  'yemegin-tesbihi-buhari-3579': { k: 'h-tesbih-3579', ...buhari, numara: '3579', ravi: 'Abdullah b. Mes‘ûd',
    ceviri: 'Biz mucizeleri bereket sayardık, siz ise korkutma sayıyorsunuz. Resûlullah ile bir yolculuktaydık, su azaldı. “Biraz artık su bulun” buyurdu. İçinde az su olan bir kap getirdiler. Elini kaba soktu ve “Haydi, temiz ve bereketli suya; bereket Allah\'tandır” dedi. Suyun, Resûlullah\'ın parmakları arasından kaynadığını gördüm. Yemek yenirken onun tesbihini de duyardık.' },
  'kudus-gosterildi-buhari-3886': { k: 'h-kudus-3886', ...buhari, numara: '3886', ravi: 'Câbir b. Abdullah',
    ceviri: 'Kureyş beni yalanlayınca Hicr\'de (Kâbe\'nin yanında) ayağa kalktım. Allah bana Beytülmakdis\'i gösterdi; ben de ona bakarak özelliklerini onlara anlatmaya başladım.' },
  'selam-veren-tas-muslim-2277': { k: 'h-tas-2277', ...muslim, numara: '2277', ravi: 'Câbir b. Semüre',
    ceviri: 'Mekke\'de, peygamber olarak gönderilmeden önce bana selam veren bir taş biliyorum. Onu şimdi de tanırım.' },
  'bedir-olum-yerleri-muslim-1779': { k: 'h-bedir-1779', ...muslim, numara: '1779', ravi: 'Enes b. Mâlik', not: 'Hadis uzundur; burada yalnız son bölümü verilmiştir.',
    ceviri: 'Resûlullah (Bedir savaşından önce) elini yere, şuraya ve şuraya koyarak “Burası falancanın düşeceği yerdir” dedi. Onlardan hiçbiri, Resûlullah\'ın elini koyduğu yerden öteye geçmedi.' },
  'magara-orumcek-ahmed-3251': { k: 'h-orumcek-3251', kaynak: 'ahmed', numara: '3251', numaralandirma: 'Müessesetü’r-Risâle baskısı (Arnaût tahkiki)', ravi: 'İbn Abbas', sihhat: 'zayif',
    hukmuVeren: "Şuayb el-Arnaût (Müsned tahkiki): isnadı zayıf. İbn Kesîr ise (el-Bidâye, c. 4, s. 451) “isnadı hasen” der",
    not: 'Âlimler anlaşamamıştır. Rivayette yalnız örümcek ağı geçer, güvercin geçmez.',
    ceviri: 'Kureyş bir gece Mekke\'de Peygamber\'e ne yapacağını görüştü: Kimi onu bağlamayı, kimi öldürmeyi, kimi şehirden çıkarmayı önerdi. Allah durumu Peygamber\'ine bildirdi. O gece onun yatağında Ali yattı; Peygamber çıkıp mağaraya ulaştı. Müşrikler sabaha kadar Ali\'yi Peygamber sanarak beklediler. Sabah Ali\'yi görünce izin peşine düştüler. Dağa varınca iz karıştı; dağa çıkıp mağaranın önünden geçtiler, ağzında örümcek ağı gördüler. “Buraya girilmiş olsaydı ağzında örümcek ağı olmazdı” dediler. Peygamber orada üç gece kaldı.' },
  'magara-guvercin-daife-1128': { k: 'h-guvercin', kaynak: 'silsile-daife', numara: '1128', numaralandirma: 'Silsiletü’l-ehâdîsi’d-daîfe numarası', ravi: 'Zeyd b. Erkam, Mugīre b. Şu‘be ve Enes b. Mâlik’e nispet edilir', sihhat: 'zayif',
    hukmuVeren: "el-Elbânî: münker. İbn Kesîr (el-Bidâye, c. 4, s. 454): “bu yoldan çok garip”",
    not: 'Münker: zayıf bir râvinin, güvenilir bilgiye aykırı ya da desteksiz rivayeti. Elbânî, senetteki Ebû Mus‘ab’ı Ukaylî’nin meçhul (kimliği bilinmeyen) saydığını aktarır.',
    ceviri: 'Mağara gecesi Allah bir ağaca emretti, ağaç Peygamber\'i örtecek biçimde önünde bitti. Örümcek de gelip arayı ördü. İki yabanî güvercin örümcek ağıyla ağacın arasına kondu. Kureyş\'in gençleri sopa ve yaylarla yaklaştı; içlerinden biri güvercinleri görünce “Orada kimse yok” diyerek geri döndü. Peygamber bunu duydu, Allah\'ın onları güvercinlerle koruduğunu anladı ve güvercinlere bereket diledi; onlar da Harem\'e yerleşip çoğaldı.' },
  'gunesin-donmesi-sifa': { k: 'h-gunes', kaynak: 'es-sifa', numara: 'c. 1, s. 284 (Tahâvî’den naklen)', numaralandirma: 'Hadis numarası yok; cilt ve sayfa', ravi: 'Esmâ bint Umeys', sihhat: 'zayif',
    hukmuVeren: "İbn Kesîr (el-Bidâye, c. 8, s. 569): bütün yollarıyla zayıf ve münker. İbnü'l-Cevzî, Mizzî, İbn Teymiyye ve Elbânî: uydurma. Tahâvî ve Kādî İyâz: sabit",
    not: 'Hükmü çok tartışılmıştır. İbn Hacer, hadisi uydurma sayanların yanıldığını söyler (Fethu’l-bârî, c. 6, s. 222).',
    ceviri: 'Peygamber\'e, başı Ali\'nin kucağındayken vahiy geliyordu. Ali ikindiyi güneş batana kadar kılamadı. Peygamber, “Namaz kıldın mı ey Ali?” diye sordu; “Hayır” dedi. “Allah\'ım, o sana ve Resûlü\'ne itaat ediyordu; güneşi ona geri döndür” diye dua etti. Esmâ der ki: Güneşin battığını gördüm, sonra battıktan sonra doğduğunu, dağların ve yerin üzerinde durduğunu gördüm. Bu, Hayber\'deki Sahbâ\'da oldu.' },
  'konusan-merkep-mevduat': { k: 'h-yafur', kaynak: 'el-mevduat', numara: 'c. 1, s. 294', numaralandirma: 'Hadis numarası yok; cilt ve sayfa', ravi: 'Ebû Manzûr’a nispet edilir', sihhat: 'mevzu',
    hukmuVeren: "İbnü'l-Cevzî: uydurma. İbn Hibbân: aslı yok. İbn Kesîr: büyük hadis hâfızlarından birçoğu reddetmiştir",
    ceviri: 'Uydurma anlatıya göre Peygamber Hayber\'de eline geçen siyah bir merkeple konuşmuş, merkep de adını ve soyunu söyleyip “Bana senin binmeni bekliyordum” demiş; ona “Ya‘fûr” adı verilmiş.' },
};
const hadisler = Object.fromEntries(Object.entries(hadisTanimi).map(([id, { k: kid, ...t }]) => {
  const k = bul(kid);
  const sahih = t.sihhat === 'sahih';
  return [id, { durum: 'incelemede', kaynak: t.kaynak, numara: t.numara, numaralandirma: t.numaralandirma, ...(sahih && { bolum: k.bab }), ravi: t.ravi, sihhat: t.sihhat, hukmuVeren: t.hukmuVeren,
    ...(t.not && { not: t.not }), ...(t.digerKaynaklar && { digerKaynaklar: t.digerKaynaklar }), url: k.url, ceviriTuru: 'editor-meali', ceviri: t.ceviri, arapca: temizle(k.ozgun_metin) }];
}));

// Görsel kartı: kaynak adı ve adresi alıntı kaydından gelir.
const kart = (baslik, gruplar, ozet, yer, hukum, hukmuVeren, kid, kaynakAdi, ihtilaf) =>
  ({ baslik, gruplar, ozet, yer, hukum, hukmuVeren, ...(ihtilaf && { ihtilaf }), kaynak: { ad: kaynakAdi, url: bul(kid).url } });

const konu = {
  baslik: 'Peygamberimizin mucizeleri',
  soru: 'Peygamberimizin mucizelerinden hangileri sağlam kaynağa dayanır?',
  bolum: 'kelam',
  durum: 'incelemede',
  sira: 18,
  kisaCevap:
    'Peygamberimizin en büyük mucizesi Kur\'an\'dır: Araplara benzerini getirmeleri için meydan okudu, getiremediler. Bu mucize bugün de elimizdedir. Kur\'an ayrıca gece yolculuğunu anar, yenilen Rumların galip geleceğini önceden haber verir. Ay\'ın yarılması, suyun parmaklarının arasından kaynaması, az yemeğin kalabalığı doyurması ve hurma kütüğünün inlemesi sahih hadislerle gelir. Hadis âlimleri her anlatıyı tek tek tartmış, sağlamını zayıfından ayırmıştır.',
  gorsel: {
    tur: 'ozel',
    bilesen: 'MucizeKartlari',
    ad: 'Filtreli mucize kartları',
    veri: {
      baslik: 'Hangi anlatı nereye dayanıyor?',
      aciklama: 'En sağlam kaynaktan başlayarak dizildi. Bir grup seç, kartlar süzülsün; bir kart iki grupta birden olabilir.',
      gruplar: [
        { id: 'kuran', ad: 'Kur\'an\'da geçen', aciklama: 'Bir ayetin andığı olaylar. Farklı yorum varsa kartta yazar.' },
        { id: 'sahih', ad: 'Sahih hadiste geçen', aciklama: 'Buhârî veya Müslim\'in Sahîh\'inde yer alan rivayetler.' },
        { id: 'zayif', ad: 'Zayıf veya tartışmalı', aciklama: 'Senedi zayıf bulunan ya da hükmünde âlimlerin anlaşamadığı rivayetler.' },
        { id: 'uydurma', ad: 'Uydurma denilen', aciklama: 'En az bir hadis âliminin uydurma ya da senetsiz dediği anlatılar.' },
      ],
      kartlar: [
        kart('Kur\'an\'ın kendisi', ['kuran', 'sahih'], 'Benzerini getirme çağrısına karşılık verilememesi. Peygamberimiz kendisine verilenin “vahiy” olduğunu söyler.', 'İsrâ 88 · Buhârî 4981', 'Kur\'an ve sahih hadis', 'İbn Hacer: mucizelerinin en meşhuru', 'fb-meshur', 'Fethu\'l-bârî, c. 6, s. 582'),
        kart('Gece yolculuğu (İsrâ)', ['kuran', 'sahih'], 'Bir gecede Mescid-i Harâm\'dan Mescid-i Aksâ\'ya götürülmesi.', 'İsrâ 1 · Buhârî 3886', 'Kur\'an ve sahih hadis', 'İbn Kesîr: çoğunluğa göre beden ve ruhla, uyanıkken', 'ik-isra-beden', 'İbn Kesîr, Tefsîr, c. 5, s. 43', 'Ruhla ya da rüyada olduğunu söyleyenler de vardır.'),
        kart('Ay\'ın yarılması', ['kuran', 'sahih'], 'Mekkeliler bir işaret isteyince Ay\'ın iki parça görünmesi.', 'Kamer 1-2 · Buhârî 3636', 'Kur\'an ve sahih hadis', 'İbn Kesîr: sahih senetli mütevâtir hadislerle sabit', 'ik-kamer', 'İbn Kesîr, Tefsîr, c. 7, s. 472', 'Ayeti kıyamet öncesindeki bir yarılma diye yorumlayanlar da vardır.'),
        kart('Rumların galibiyet haberi', ['kuran'], 'Yenilen Rumların birkaç yıl içinde yeneceğinin önceden bildirilmesi.', 'Rûm 2-4', 'Kur\'an', 'İbn Kesîr: dokuz yıl içinde gerçekleşti', 'ik-rum', 'İbn Kesîr, Tefsîr, c. 6, s. 303'),
        kart('Bedir\'de bir avuç toprak', ['kuran'], 'Atılan bir avuç toprağın düşmanı şaşkına çevirmesi. Ayrıntı ayette değil, tefsir rivayetlerindedir.', 'Enfâl 17', 'Kur\'an (ayrıntısı rivayet)', 'İbn Kesîr: ayet Bedir hakkındadır', 'ik-enfal-17', 'İbn Kesîr, Tefsîr, c. 4, s. 30'),
        kart('Parmaklar arasından kaynayan su', ['sahih'], 'Hudeybiye\'de susuz kalan topluluğun küçük bir kaptaki sudan içip abdest alması.', 'Buhârî 3576', 'Sahih', 'Buhârî', 'h-su-3576', 'Buhârî, Sahîh, 3576'),
        kart('Hendek\'te çoğalan yemek', ['sahih'], 'Biraz arpa ve bir oğlağın bütün topluluğu doyurması.', 'Buhârî 4101', 'Sahih', 'Buhârî', 'h-yemek-4101', 'Buhârî, Sahîh, 4101'),
        kart('Hurma kütüğünün inlemesi', ['sahih'], 'Minber yapılınca, yanında konuştuğu kütükten çocuk ağlaması gibi ses gelmesi.', 'Buhârî 3583, 3584', 'Sahih', 'Buhârî; İbn Hacer: hadis uzmanlarına kesin bilgi verir', 'fb-dereceler', 'Fethu\'l-bârî, c. 6, s. 592'),
        kart('Yağmur duası', ['sahih'], 'Bulutsuz havada dua edince yağmurun başlaması, bir hafta sonra yine duayla dinmesi.', 'Buhârî 1013', 'Sahih', 'Buhârî', 'h-yagmur-1013', 'Buhârî, Sahîh, 1013'),
        kart('Yemeğin tesbihi', ['sahih'], 'İbn Mes‘ûd\'un, yemek yenirken onun Allah\'ı andığını duyduklarını söylemesi.', 'Buhârî 3579', 'Sahih', 'Buhârî', 'h-tesbih-3579', 'Buhârî, Sahîh, 3579'),
        kart('Selam veren taş', ['sahih'], 'Mekke\'de, peygamberlikten önce ona selam veren bir taş.', 'Müslim 2277', 'Sahih', 'Müslim', 'h-tas-2277', 'Müslim, Sahîh, 2277'),
        kart('Bedir\'de düşecekleri yerler', ['sahih'], 'Savaştan önce kimin nerede öleceğini göstermesi ve öyle olması.', 'Müslim 1779', 'Sahih', 'Müslim', 'h-bedir-1779', 'Müslim, Sahîh, 1779'),
        kart('Mağaradaki örümcek ağı', ['zayif'], 'Hicrette sığınılan mağaranın ağzına örümceğin ağ örmesi.', 'Ahmed b. Hanbel, Müsned 3251', 'Tartışmalı', 'Arnaût: isnadı zayıf', 'h-orumcek-3251', 'Müsned (Arnaût tahkiki), c. 5, s. 301', 'İbn Kesîr aynı isnada “hasen” (iyi) der.'),
        kart('Mağaradaki güvercinler', ['zayif'], 'İki güvercinin mağaranın ağzına konup izleyenleri yanıltması.', 'Silsiletü\'d-daîfe 1128', 'Münker (zayıf)', 'Elbânî; İbn Kesîr: çok garip', 'el-guvercin', 'Elbânî, ed-Daîfe, no: 1128'),
        kart('Kisrâ\'nın sarayının sarsılması', ['zayif'], 'Doğduğu gece sarayın sarsılıp 14 burcunun düşmesi, ateşin sönmesi, gölün çekilmesi.', 'Zehebî, Târîhu\'l-İslâm', 'Münker (zayıf)', 'Zehebî: “münker, garip”', 'ze-kisra', 'Zehebî, Târîhu\'l-İslâm, c. 1, s. 491'),
        kart('Gölgesinin olmaması', ['zayif'], 'Güneşte ve ay ışığında gölgesinin görünmediği sözü.', 'Hakîm et-Tirmizî, Nevâdirü\'l-usûl', 'Çok zayıf', 'Süyûtî: senette “uydurmacı, yalancı” dediği bir râvi ile bir meçhul var', 'su-golge', 'Süyûtî, Menâhilü\'s-safâ, s. 42'),
        kart('Güneşin geri dönmesi', ['zayif', 'uydurma'], 'Hz. Ali\'nin kaçırdığı ikindi için batan güneşin geri gelmesi.', 'Tahâvî\'den naklen eş-Şifâ', 'Çok tartışmalı', 'İbn Kesîr: zayıf ve münker; Mizzî ve İbn Teymiyye: uydurma', 'bi-gunes-mevzu', 'İbn Kesîr, el-Bidâye, c. 8, s. 584', 'Tahâvî ve Kādî İyâz sabit sayar; İbn Hacer “uydurma” hükmünü yanlış bulur.'),
        kart('Konuşan keler', ['zayif', 'uydurma'], 'Bir bedevînin getirdiği kelerin (çöl kertenkelesi) dile gelip şahitlik etmesi.', 'Beyhakī, Delâil', 'Zayıf; uydurma diyen de var', 'Beyhakī: zayıf; İbn Dihye: uydurma', 'by-keler', 'İbn Kesîr, el-Bidâye, c. 9, s. 40'),
        kart('Ceylanın selamı', ['uydurma'], 'Bir ceylanın ona selam verdiği anlatısı; ilahilerle yayılmıştır.', 'Senedi bulunamamış', 'Senetsiz', 'İbn Hacer: zayıf bir senet bile bulunamadı', 'fb-dereceler', 'Fethu\'l-bârî, c. 6, s. 592', 'Ceylanın konuştuğunu anlatan başka rivayetler vardır; Sehâvî bunların birbirini güçlendirdiğini söyler.'),
        kart('Konuşan merkep (Ya‘fûr)', ['uydurma'], 'Bir merkebin dile gelip soyunu anlatması.', 'İbnü\'l-Cevzî, el-Mevzûât', 'Uydurma', 'İbnü\'l-Cevzî; İbn Hibbân: aslı yok', 'cv-yafur', 'İbnü\'l-Cevzî, el-Mevzûât, c. 1, s. 294'),
      ],
    },
  },
  dayanaklar: ['ayet', 'hadis', 'akil'],
  etiketler: ['mucize', 'siyer', 'hadis', 'kelam', 'isra'],
  ilgili: ['peygamberligin-delilleri', 'hadis-cesitleri', 'kuranin-korunmasi'],
  terimler: ['mucize', 'hissi-mucize', 'mutevatir', 'munker', 'mevzu'],
  ayetler: [
    {
      ref: '17:88', asama: 'Kalıcı mucize', ozet: 'İnsanların ve cinlerin birleşse de Kur\'an\'ın benzerini getiremeyeceğini bildirir.',
      aciklama: 'Peygamberimizin en meşhur mucizesi Kur\'an\'dır. İbn Hacer sebebini şöyle açıklar: Araplar sözü en güzel söyleyen, söze en çok gücü yeten insanlardı. Peygamberimiz onlara Kur\'an\'ınki gibi bir sure getirmeleri için meydan okudu; getiremediler. İbn Kesîr de ayeti şöyle açıklar: Bütün insanlar ve cinler toplansa, birbirine destek de olsa, bunun benzerini getirmeye güçleri yetmez. Peygamberimiz de kendisine verileni “vahiy” diye tanıtır.',
      aciklamaAtiflari: a('ik-isra-88', 'fb-meshur'),
    },
    {
      ref: '17:1', asama: 'Gece yolculuğu', ozet: 'Mescid-i Harâm\'dan Mescid-i Aksâ\'ya bir gecede götürülüşünü anar.',
      aciklama: 'Yolculuğun kendisi ayetle, ayrıntıları ve göğe yükseliş (mi\'rac) anlatısı hadislerle gelir. İbn Kesîr ve Râzî\'ye göre âlimlerin çoğu bunun beden ve ruhla olduğunu söyler. Daha az sayıda kişi ise yalnız ruhla gerçekleştiği görüşündedir; bu görüş Hz. Âişe ve Muâviye\'ye de nispet edilir.',
      aciklamaAtiflari: a('ik-isra-beden', 'ik-isra-ruh', 'ra-isra'),
    },
    {
      ref: '54:1-2', asama: 'Ay\'ın yarılması', ozet: 'Kıyametin yaklaştığını ve Ay\'ın yarıldığını bildirir.',
      aciklama: 'Ay, Peygamberimiz zamanında yarıldı; İbn Hacer çoğunluğun ayeti böyle anladığını ve bunun daha doğru olduğunu yazar. İbn Kesîr olayın sahih senetli mütevâtir hadislerle (çok sayıda yoldan gelen haberle) sabit olduğunu söyler ve onu “parlak mucizelerden biri” sayar. Kurtubî ve Râzî de aynı görüştedir. Ayeti kıyamete yakın olacak bir yarılma diye anlayanlar da vardır; bu yorum Derin bölümündedir.',
      aciklamaAtiflari: a('fb-kamer-cumhur', 'ik-kamer', 'ku-kamer-tercih', 'ra-kamer'),
    },
    {
      ref: '30:2-4', asama: 'Gelecek haberi', ozet: 'Yenilen Rumların birkaç yıl içinde yeneceğini haber verir.',
      aciklama: 'Ayet, Rumlar yenilmişken onların birkaç yıl içinde galip geleceğini bildirdi. İbn Kesîr\'e göre dokuz yıl sonra Rumlar Farsları yendi; ayetteki “bid‘” kelimesi de Arapçada üç ile dokuz arasını anlatır. Bu tür haberlere “haberî mucize” denir.',
      aciklamaAtiflari: a('ik-rum'),
    },
    {
      ref: '8:17', asama: 'Bedir', ozet: 'Bedir\'de atılanın gerçekte Allah\'ın atışı olduğunu söyler.',
      aciklama: 'İbn Kesîr ayeti, Peygamberimizin Bedir\'de düşmana doğru attığı bir avuç toprakla açıklar: Toprak, karşıdakilerin gözlerine ulaşmış ve onları şaşkına çevirmiştir. “Bir avuç toprak” ayrıntısı ayette değil, tefsirlerdeki rivayetlerdedir.',
      aciklamaAtiflari: a('ik-enfal-17', 'ik-enfal-17-dedi'),
    },
  ],
  adimlarBasligi: 'Delil: bu olayları nereden biliyoruz?',
  hukumAdimlari: [
    { dayanak: 'ayet', metin: 'En güçlü delil Kur\'an\'ın kendisidir. Diğer mucizeleri orada bulunanlar gördü; Kur\'an ise bugün de okunabilir. İbn Kesîr onu “bütün mucizelerden büyük” diye niteler: Sözün ustaları onun tek bir suresine bile karşılık verememiştir.', atiflar: a('ik-ankebut-51', 'fb-kalici') },
    { dayanak: 'hadis', metin: 'Ardından sahih hadisler gelir. Hurma kütüğünün inlemesi ve Ay\'ın yarılması o kadar çok yoldan aktarılmıştır ki İbn Hacer\'e göre bu yolları inceleyen hadis âlimlerine kesin bilgi verir.', atiflar: a('fb-dereceler') },
    { dayanak: 'akil', metin: 'Haberlerin toplamı da kesin bilgi verir. İbn Hacer şu örneği kullanır: Hâtim\'in cömertliğini ve Ali\'nin cesaretini, tek tek küçük haberlerin toplamından kesin olarak biliriz. Peygamberimizin elinde birçok olağanüstü olayın görüldüğü de aynı yolla kesindir. Kādî İyâz da aynı şeyi söyler: Olayların her biri ayrı ayrı bu dereceye ulaşmasa da hepsi birlikte ulaşır.', atiflar: a('fb-mecmu', 'si-mecmu') },
    { dayanak: 'akil', metin: 'Olayların bir kısmı kalabalık önünde geçti. Kādî İyâz, bunları anlatana hiçbir sahâbînin karşı çıkmadığına, oysa onların başka konularda birbirini düzelttiğine dikkat çeker. Ona göre orada bulunup susanların susması, onay demektir.', atiflar: a('si-sukut') },
  ],
  bolumler: [
    { baslik: 'Sahih hadislerde anlatılanlar', katman: 'aciklama', metin: 'Aşağıdaki hadislerin hepsi Buhârî\'nin Sahîh\'indedir. Ortak bir yönleri göze çarpar: Çoğu bir gösteri değil, bir ihtiyaç ânıdır. Susuz kalan bir topluluk, üç gündür aç insanlar, kuraklıktan kırılan hayvanlar… Hendek\'te yemeği dağıtan Peygamberimizin kendisi de karnına taş bağlamıştır.', hadisler: ['parmaklardan-su-buhari-3576', 'hendek-yemegi-buhari-4101', 'hurma-kutugu-buhari-3584', 'yagmur-duasi-buhari-1013', 'ay-yarildi-buhari-3636'], atiflar: [] },
    { baslik: 'Mucize ne demek?', katman: 'aciklama', metin: 'Kādî İyâz\'a göre peygamberlerin getirdiğine “mucize” denmesinin sebebi, insanların onun benzerini getirmekten âciz kalmasıdır. Mucizeyi yapan peygamber değil, Allah\'tır; peygamber yalnız onun elinde göründüğü kişidir.\n\nKelam âlimleri mucizeyi üçe ayırır: duyularla algılanan (hissî), bilinmeyeni haber veren (haberî) ve akla seslenen (aklî). Kur\'an aklî mucizenin en büyük örneği sayılır. Kur\'an\'da “mucize” kelimesi geçmez; bunun yerine daha çok “âyet”, yani işaret kelimesi kullanılır.', atiflar: [...a('si-tanim'), bakkal('özet ve sonuç bölümü')] },
    { baslik: 'Âlimler sağlamı zayıftan nasıl ayırdı?', katman: 'aciklama', metin: 'Hadis âlimleri, çok sevdikleri Peygamberleri hakkındaki güzel anlatıları bile elekten geçirdi. İbn Kesîr, güneşin geri dönmesi rivayetini incelerken, Peygamberimizin değerini çok yüce saydığını, yine de yalnız sahih bulduğunu söyleyeceğini belirtir.\n\nBu elekten geçemeyenler de bellidir: Mağaradaki güvercinler, Kisrâ\'nın sarayı, konuşan keler, ceylanın selamı… Zehebî, İbn Kesîr ve İbn Hacer gibi âlimler bunların zayıf ya da senetsiz olduğunu açıkça yazmıştır. Biz de onları delil diye sunmuyoruz; her birinin hükmü Derin bölümündedir.', atiflar: a('bi-gunes', 'ze-kisra', 'bi-guvercin', 'fb-dereceler') },
    { baslik: 'Mucize isteyenlere Kur\'an ne dedi?', katman: 'aciklama', metin: 'Ankebût 51, mucize isteyenlere, kendilerine okunan Kitab\'ın yetip yetmediğini sorar. İbn Kesîr\'e göre bu Kitap zaten bütün mucizelerden büyüktür.\n\nMekkeliler Safâ tepesinin altına çevrilmesini de istediler; Kur\'an bu isteklerin karşılanmadığını açıkça anlatır. İbn Abbas\'tan gelen rivayete göre Peygamberimize, “Olursa ve yine inanmazlarsa öncekiler gibi helâk edilirler” denildi. O da beklemeyi, onlara zaman tanımayı seçti.', ayetler: ['29:50-51', '17:59'], hadisler: [], atiflar: a('ik-ankebut-51', 'ik-ankebut-50', 'ik-isra-59') },
    { baslik: 'Diğer sahih rivayetler', katman: 'derin', metin: 'Yemeğin tesbihi, Mekke\'de selam veren taş, Kudüs\'ün gözünün önüne getirilmesi ve Bedir\'de düşman ileri gelenlerinin düşeceği yerlerin gösterilmesi de Buhârî veya Müslim\'de yer alır.', hadisler: ['yemegin-tesbihi-buhari-3579', 'kudus-gosterildi-buhari-3886', 'selam-veren-tas-muslim-2277', 'bedir-olum-yerleri-muslim-1779', 'vahiy-mucizesi-buhari-4981'], atiflar: [] },
    { baslik: 'Ay\'ın yarılması: ayet nasıl anlaşıldı?', katman: 'derin', metin: 'Olay ayette geçtiği için haberin kendisi tartışılmaz; tartışılan, ayetin nasıl anlaşılacağıdır. Çoğunluk “Ay yarıldı” diye anlar. Kurtubî, “henüz olmadı, kıyamete yakın olacak” diyenleri de aktarır; Mâverdî\'nin bunu çoğunluğun görüşü saydığını da not eder. İbn Kesîr ise âlimlerin, olayın Peygamberimiz zamanında gerçekleştiğinde birleştiğini söyler. Kurtubî, Râzî ve İbn Hacer de olayın gerçekleştiği görüşünü tercih eder.\n\nİbn Hacer, başka ülkelerden bu konuda hiçbir şey aktarılmadığını açıkça yazar. Âlimlerin buna verdiği cevaplar neden kayıt bulunmayabileceğini açıklar; olayın bağımsız bir kanıtı olarak sunulmaz. İnternette dolaşan “NASA Ay\'ın yarıldığını doğruladı” iddiası için güvenilir bir kaynak bulamadık; bu yüzden onu delil olarak kullanmıyoruz.', atiflar: a('fb-kamer-cumhur', 'ku-kamer-ihtilaf', 'ku-kamer-tercih', 'ik-kamer', 'ra-kamer', 'fb-kayit-yok') },
    { baslik: 'Rivayetlerin dereceleri', katman: 'derin', metin: 'İbn Hacer, meşhur mucize rivayetlerini tek kefeye koymaz. Hurma kütüğü ve Ay\'ın yarılması çok yoldan gelir; bu kesinlik, rivayet yollarını inceleyen uzmanlar için geçerlidir. Çakıl taşlarının tesbihi tek ve zayıf bir yolla gelir. Ceylanın selamı için hiçbir senet bulamadığını söyler.\n\nZayıf demek “kesin yalan” demek değildir; “Peygamberimizin hayatında olduğunu güvenle söyleyemeyiz” demektir. Uydurma ise ona ait gibi anlatılamaz.', atiflar: a('fb-dereceler') },
    { baslik: 'Mağaranın ağzında ne vardı?', katman: 'derin', metin: 'Mağaraya sığınma Kur\'an\'da geçer (Tevbe 40); örümcek ağı ve güvercinler ise geçmez. İkisinin hükmü de aynı değildir. Örümcek ağı rivayetinde âlimler ayrılır: İbn Kesîr İbn Abbas\'tan gelen isnada “hasen” der ve bu konudaki en iyi rivayet sayar; Şuayb el-Arnaût aynı isnadı zayıf bulur, Elbânî de Hasan-ı Basrî\'den gelen diğer yolu zayıf sayar.\n\nGüvercinlerin geçtiği rivayet daha da zayıftır: İbn Kesîr “çok garip”, Elbânî “münker” der.', hadisler: ['magara-orumcek-ahmed-3251', 'magara-guvercin-daife-1128'], atiflar: a('bi-orumcek', 'ar-orumcek', 'el-orumcek', 'bi-guvercin') },
    { baslik: 'Güneş geri döndü mü?', katman: 'derin', metin: 'Bu, âlimlerin en çok tartıştığı rivayetlerden biridir. Tahâvî\'nin rivayetini aktaran Kādî İyâz hadisi sabit, râvilerini güvenilir sayar. Sehâvî\'nin aktardığına göre Ahmed b. Hanbel “aslı yok” demiştir. İbnü\'l-Cevzî, Mizzî, İbn Teymiyye ve Elbânî uydurma olduğunu söyler. İbn Kesîr bütün yollarını zayıf ve münker bulur; böyle bir olayı çok sayıda insanın aktarması gerekirdi, der. İbn Hacer ise uydurma hükmünü yanlış bulur.', hadisler: ['gunesin-donmesi-sifa'], atiflar: a('si-gunes', 'se-gunes', 'sm-gunes', 'bi-gunes', 'bi-gunes-mevzu', 'el-gunes', 'fb-gunes') },
    { baslik: 'Kisrâ\'nın sarayı, gölge, keler, ceylan, merkep', katman: 'derin', metin: 'Kisrâ\'nın sarayı: Doğum gecesi sarayın sarsıldığı, on dört burcunun düştüğü, Fars ateşinin söndüğü anlatılır. Zehebî bu rivayeti aktardıktan sonra “münker ve garip” der.\n\nGölge: Süyûtî, gölgesinin görünmediği sözünün senedinde “uydurmacı, yalancı” dediği Abdurrahman b. Kays ile kimliği bilinmeyen bir râvi bulunduğunu yazar.\n\nKeler: Beyhakī, bu konudaki en iyi senedin bile zayıf olduğunu söyler. Süyûtî\'nin aktardığına göre İbn Dihye rivayeti uydurma saymıştır.\n\nCeylan: “Ceylan ona selam verdi” sözü için Sehâvî, İbn Kesîr\'e dayanarak “aslı yok” der; İbn Hacer de senet bulamamıştır. Ama Sehâvî, ceylanın konuştuğunu anlatan başka rivayetlerin birbirini güçlendirdiğini ekler. İki iddia karıştırılmamalıdır.\n\nMerkep: İbnü\'l-Cevzî bu anlatıyı uydurma sayar ve dinle alay etmek için uydurulduğunu söyler. İbn Kesîr de büyük hadis hâfızlarından birçoğunun onu reddettiğini yazar.', hadisler: ['konusan-merkep-mevduat'], atiflar: a('ze-kisra', 'su-golge', 'by-keler', 'su-keler', 'se-ceylan', 'fb-dereceler', 'cv-yafur', 'bi-yafur') },
  ],
  hikmetler: [
    { baslik: 'Neden en büyük mucize bir kitap?', metin: 'Duyularla görülen bir mucizeye ancak orada olanlar tanık olur. İbn Hacer, Kur\'an\'ın en açık mucizelik yönlerinden birinin kalıcı olması ve bu özelliğinin sürmesi olduğunu söyler. Hadiste Peygamberimiz, kendisine vahiy verildiğini söyledikten sonra en çok uyanı bulunan peygamber olmayı umduğunu belirtir.', hadisler: ['vahiy-mucizesi-buhari-4981'], atiflar: a('fb-kalici') },
    { baslik: 'Neden her istenen verilmedi?', metin: 'Râzî\'nin aktardığı bir açıklamaya göre, istenen büyük mucizeler gelir de inkâr sürerse toplu helâk gerekirdi; oysa aralarında ileride inanacaklar, çocukları inanacak olanlar vardı. İbn Hacer\'in özetlediği Hattâbî yorumu da buna yakındır: Peygamberimiz rahmet olarak gönderildiği için, meydan okuduğu mucize akla seslenen bir mucizedir.', atiflar: a('ra-59', 'fb-hikmet') },
  ],
  itirazlar: [
    {
      itiraz: 'Kur\'an, mucize isteyenlere, bunun Allah\'ın elinde olduğunu, Peygamber\'in ise yalnız bir uyarıcı olduğunu söylüyor (Ankebût 50). İsrâ 59 da mucizelerin gönderilmediğini söylüyor. Öyleyse hadislerdeki su, yemek ve kütük anlatıları sonradan eklenmiş olmasın?',
      cevap: 'Hayır. Bu ayetler, inkârcıların şart koşarak istediği mucizeleri anlatır; her türlü olağanüstü olayı değil. Râzî ve İbn Kesîr İsrâ 59\'u, Safâ\'nın altın olması gibi isteklerle açıklar. Hadislerdeki olayların çoğu ise inkârcıyı ikna için değil, inananların arasında ve bir sıkıntı ânında olur: Susuz kalana su, aç kalana yemek.\n\nÇağdaş araştırmacı Ali Bakkal da aynı ayrımı yapar: İkna (hidayet) amaçlı hissî mucize yoktur; yardım (nusret) amaçlı olanlar çoktur. Böylece ayetlerle hadisler çelişmez, birbirini tamamlar.\n\nBu soruyu Müslüman âlimlerden soranlar da olmuştur; onların görüşü ve Ay\'ın yarılmasının bu ayrımdaki yeri Derin bölümündedir.',
      atiflar: [...a('ra-59', 'ik-ankebut-50'), bakkal('s. 27 ve sonuç bölümü')],
    },
    {
      itiraz: 'Ay gerçekten yarılsaydı bütün dünya görürdü. Neden başka milletlerin kayıtlarında yok?',
      cevap: 'Çünkü olay gece oldu ve onu isteyen küçük bir topluluğa gösterildi. İnsanların çoğu uykuda ya da evindeydi. Üstelik Ay her yerde aynı anda görünmez: Bir ülkede doğmuşken başka bir ülkede henüz doğmamıştır.\n\nBu soru yeni değildir; Râzî, Kādî İyâz ve İbn Hacer onu yüzyıllar önce kitaplarında cevaplamıştır. Râzî, gökyüzünü izleyenlerin bunu tutulma gibi bir şey sanıp yazmadığını ekler. Ona göre bu olayın en güçlü delili Kur\'an\'dır.\n\nCevabın sınırı: Başka ülkelerden bir kayıt aktarılmamıştır; olaya inanmanın dayanağı ayet ve hadistir.',
      hadisler: ['ay-yarildi-buhari-3636'],
      atiflar: a('ra-kamer-tarih', 'si-kamer', 'fb-hattabi', 'fb-kayit-yok'),
    },
    {
      itiraz: 'Her din kendi kurucusu için mucize anlatır. Bunlara neden inanalım?',
      cevap: 'Çünkü en büyük delil geçmişte kalmış bir anlatı değil, bugün elinde tutabileceğin bir kitaptır. İbn Hacer, Peygamberimizin en meşhur mucizesinin Kur\'an olduğunu söyler; onu açıp kendin değerlendirebilirsin.\n\nDiğer mucizeler için de “inan, geç” denmemiştir. Hadis âlimleri rivayetleri tek tek tartmış, sevdikleri Peygamber hakkındaki anlatıları bile zayıf ya da uydurma diye elemiştir. Geriye kalanlar için iki gerekçe sunarlar: Aynı olay birçok yoldan gelir ve kalabalık önünde geçtiği hâlde kimse itiraz etmez.\n\nCevabın sınırı: Bu iki gerekçe, hadis aktarımına baştan güvenmeyen birini tek başına ikna etmeyebilir; bu yüzden önce Kur\'an gelir.',
      atiflar: a('fb-meshur', 'fb-kalici', 'fb-dereceler', 'si-sukut'),
    },
  ],
  tefsirler: [
    { mufessir: 'İbn Kesîr (ö. h. 774) · Tefsîru\'l-Kur\'âni\'l-azîm', ozet: 'Ay\'ın yarılmasını “parlak mucizelerden biri” sayar ve Peygamberimiz zamanında olduğunda âlimlerin birleştiğini söyler. İsrâ\'nın çoğunluğa göre beden ve ruhla, uyanıkken gerçekleştiğini aktarır. Ankebût 50\'yi açıklarken, mucize isteyenlerin niyetinin doğruyu bulmak değil zorluk çıkarmak olduğunu, bu yüzden isteklerine karşılık verilmediğini belirtir.', atiflar: a('ik-kamer', 'ik-isra-beden', 'ik-ankebut-50') },
    { mufessir: 'Kurtubî (ö. h. 671) · el-Câmi\' li-ahkâmi\'l-Kur\'ân', ozet: 'Kamer 1 hakkındaki farklı yorumları en açık aktaranlardandır: Olay henüz olmadı, kıyamette olacak diyenleri de sıralar. Kendi tercihi, Ay\'ın Mekke\'de yarıldığıdır. Bunun güvenilir kişilerin tek tek aktardığı (âhâd) haberlerle sabit olduğunu söyler; İbn Kesîr ise “mütevâtir” der. Bu iki ifade arasındaki fark, delilin gücü hakkında bir görüş ayrılığıdır.', atiflar: a('ku-kamer-ihtilaf', 'ku-kamer-tercih') },
    { mufessir: 'Fahreddin er-Râzî (ö. h. 606) · Mefâtîhu\'l-gayb', ozet: '“Ay ileride yarılacak” yorumunu uzak bulur. Olayın tarih kitaplarında yer almamasını, tarihçilerin onu tutulmaya benzer bir gök olayı sanmasıyla açıklar; en güçlü delilin Kur\'an olduğunu söyler. İsrâ 59 için de istenen büyük mucizelerin, inkâr hâlinde helâk gerektireceği için verilmediği açıklamasını aktarır.', atiflar: a('ra-kamer', 'ra-kamer-tarih', 'ra-59') },
  ],
  gorusler: [
    { sahip: 'Klasik çoğunluk', gorus: 'Peygamberimizin en büyük mucizesi Kur\'an\'dır; bunun yanında birçok hissî mucizesi de vardır. Bakkal, klasik kelamcıların, hadisçilerin ve müfessirlerin bu görüşte olduğunu yazar.', atiflar: [bakkal('sonuç bölümü'), ...a('fb-mecmu')] },
    { sahip: 'Tek mucize Kur\'an diyenler', gorus: 'Önceki peygamberlerin hissî mucizeleri vardır, ama Peygamberimizin mucizesi yalnız Kur\'an\'dır. Bakkal bu görüşte Muhammed Abduh, Reşîd Rızâ ve İzzet Derveze gibi isimleri sayar. Reşîd Rızâ, mucize isteklerine hep olumsuz cevap verilmesini gerekçelerinden biri sayarak Ay\'ın yarılmasını da reddeder. (Bu görüşleri kendi eserlerinden değil, Bakkal\'ın aktarımından verdik.)', atiflar: [bakkal('s. 27 ve sonuç bölümü')] },
    { sahip: 'Hissî mucizeyi bütünüyle yorumlayanlar', gorus: 'Seyyid Ahmed Han gibi isimlere göre olağanüstü olaylar tabiat kanunlarına aykırı olamaz; anlatılar mecaz olarak anlaşılmalıdır. Bu da Bakkal\'ın aktarımıdır.', atiflar: [bakkal('s. 27 ve sonuç bölümü')] },
    { sahip: 'Ali Bakkal (2025)', gorus: 'Mucizeleri amacına göre ayırır: ikna, yardım ve helâk. Ona göre Peygamberimizin ikna amaçlı hissî mucizesi yoktur, ama yardım amaçlı olanları çoktur. Böylece hem Kur\'an\'daki olumsuz cevaplar hem de sahih hadisler birlikte anlaşılır. Ay\'ın yarılması bu ayrıma tam uymaz, çünkü rivayetlere göre Mekkelilerin isteği üzerine olmuştur; klasik âlimler olayı ayet ve hadislere dayanarak yine de kabul eder.', atiflar: [bakkal('sonuç bölümü')] },
  ],
};

const NOT = '# Bu içerik İNCELEMEDEDİR. Kaynaklarıyla karşılaştırılıp onaylanmadan "durum: onayli" yapılmamalıdır.\n';
const YENIDEN = process.argv.includes('--hadis'); // kendi hadis dosyalarını yeniden yaz
dosyalariYaz(KOK, {
  ...Object.fromEntries(Object.entries(kaynaklar).filter(([id]) => YENIDEN || !existsSync(join(KOK, `src/content/kaynaklar/${id}.yaml`))).map(([id, k]) => [`src/content/kaynaklar/${id}.yaml`, yaz(k, 0) + '\n'])),
  'src/content/konular/mucizeler.md': `---\n${NOT}${yaz(konu, 0)}\n---\n`,
  ...Object.fromEntries(Object.entries(hadisler).filter(([id]) => YENIDEN || !existsSync(join(KOK, `src/content/hadisler/${id}.yaml`))).map(([id, h]) => [`src/content/hadisler/${id}.yaml`, NOT + yaz(h, 0) + '\n'])),
});
console.log('özet kelime:', konu.kisaCevap.split(/\s+/).length);
