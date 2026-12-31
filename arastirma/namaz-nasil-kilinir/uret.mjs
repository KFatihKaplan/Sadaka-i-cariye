// "NAMAZ NASIL KILINIR" KONUSUNU ÜRETEN BETİK
//
// Türkçe metin burada yazılıdır; Arapça alıntı, okunan metin, sayfa ve adres topla.mjs'in ürettiği
// alintilar.json, okunanlar.json ve hadisler.json dosyalarından kopyalanır.
// DİKKAT: konu ve bu konunun hadis dosyalarının ÜZERİNE YAZAR: node arastirma/namaz-nasil-kilinir/uret.mjs --yaz
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { dosyalariYaz, temizle, yamlYaz as yaz } from '../../scripts/lib/icerik-yaz.mjs';

const BURASI = dirname(fileURLToPath(import.meta.url));
const KOK = join(BURASI, '..', '..');
const oku = (ad) => JSON.parse(readFileSync(join(BURASI, ad), 'utf8')).kayitlar;
const A = oku('alintilar.json'), O = oku('okunanlar.json'), HK = oku('hadisler.json');
const bul = (d, id) => { const k = d.find((x) => x.id === id); if (!k) throw new Error('Kayıt yok: ' + id); return k; };
/** el-İhtiyâr metnindeki mezhep rumuzlarını ((ف), (سم ف)…) ve dipnot işaretlerini çıkarır; söze dokunmaz. */
const duz = (s) => temizle(s.replace(/\s*\((?:[زسمف]{1,3}\s?){1,3}\)/g, ' ')).replace(/\s+([،.])/g, '$1');
const kullanilan = new Set();
const atiflar = (...idler) => idler.map((id) => { const k = bul(A, id); kullanilan.add(id); return { kaynak: k.eser, yer: k.yer, url: k.url, alinti: duz(k.ozgun_metin) }; });
const ESER = { 'el-ihtiyar': 'el-İhtiyâr', 'merakil-felah': `Merâkı'l-felâh`, 'el-hidaye': 'el-Hidâye', 'reddul-muhtar': `Reddü'l-muhtâr`, 'ibn-kesir': 'İbn Kesîr', kurtubi: 'Kurtubî' };
const veride = new Set();
const k = (id) => { const x = bul(A, id); veride.add(id); return { ad: `${ESER[x.eser]}, ${x.yer}`, url: x.url }; };
const hk = (id) => { const h = H[id]; return { ad: `${HESER[h.kaynak]}, no. ${h.numara}`, url: bul(HK, id).url }; };
const okunanMetin = (id) => bul(O, id).metin;
const okunanUrl = (id) => bul(O, id).url;

// ---------------------------------------------------------------- HADİSLER
const HESER = { buhari: 'Buhârî', muslim: 'Müslim', 'ebu-davud': 'Ebû Dâvûd', tirmizi: 'Tirmizî', ahmed: 'Müsned (Ahmed b. Hanbel)' };
const NUM = { buhari: 'Sultâniyye baskısı (Muhammed Fuâd Abdülbâkî numaraları)', muslim: 'Muhammed Fuâd Abdülbâkî numarası', 'ebu-davud': 'Şuayb el-Arnaût neşri', tirmizi: `Beşşâr Avvâd Ma'rûf neşri`, ahmed: `Müessesetü'r-Risâle baskısı (Arnaût tahkiki)` };
const BUH = { kaynak: 'buhari', sihhat: 'sahih', hukmuVeren: `Buhârî'nin Sahîh'inde yer alır` };
const MUS = { kaynak: 'muslim', sihhat: 'sahih', hukmuVeren: `Müslim'in Sahîh'inde yer alır` };
const H = {
  'namazi-ogretme-buhari-757': { ...BUH, numara: '757', ravi: 'Ebû Hüreyre', bolum: 'Ezan; kıraatin gerekliliği', digerKaynaklar: ['Buhârî 6251', 'Müslim 397', 'Tirmizî 303'],
    ceviri: `Hz. Peygamber mescide girdi. Bir adam da girip namaz kıldı, sonra gelip selam verdi. Hz. Peygamber selamı aldı ve “Dön, yeniden kıl; çünkü sen namaz kılmadın” dedi. Bu üç kez oldu. Adam, “Seni hak ile gönderene yemin olsun, daha iyisini bilmiyorum; bana öğret” dedi. Buyurdu ki: “Namaza kalktığında tekbir al. Sonra Kur'an'dan bildiğin kadar, kolayına geleni oku. Sonra rükûa var, rükûda sakinleşinceye kadar dur. Sonra kalk, dimdik ayakta duruncaya kadar. Sonra secde et, secdede sakinleşinceye kadar. Sonra kalk, oturup sakinleşinceye kadar. Bunu namazının tamamında yap.”`,
    not: `“Namazını yanlış kılan kişi hadisi” diye anılır.` },
  'benim-gibi-kilin-buhari-631': { ...BUH, numara: '631', ravi: 'Mâlik b. Huveyris', bolum: 'Ezan; yolcunun ezanı',
    ceviri: `Ailelerinize dönün, onların arasında kalın, onlara öğretin ve söyleyin. (Râvi: Aklımda kalan ya da kalmayan bazı şeyler de saydı.) Ben nasıl namaz kılıyorsam, beni gördüğünüz gibi kılın. Namaz vakti gelince biriniz ezan okusun, en büyüğünüz size imam olsun.`,
    not: 'Yirmi gün Hz. Peygamber\'in yanında kalan bir grup gence, evlerine dönerken söylenmiştir.' },
  'el-baglama-muslim-401': { ...MUS, numara: '401', ravi: 'Vâil b. Hucr', bolum: 'Namaz; sağ elin sol el üzerine konması',
    ceviri: `Vâil b. Hucr, Hz. Peygamber'i namaza girerken ellerini kaldırıp tekbir alırken gördü. (Râvi Hemmâm: Kulakları hizasına.) Sonra elbisesine büründü, ardından sağ elini sol elinin üstüne koydu.` },
  'el-kaldirma-buhari-735': { ...BUH, numara: '735', ravi: 'Abdullah b. Ömer', bolum: 'Ezan; ilk tekbirde elleri kaldırmak',
    ceviri: `Hz. Peygamber namaza başlarken ellerini omuzları hizasına kaldırırdı. Rükû için tekbir aldığında ve başını rükûdan kaldırdığında da aynı şekilde kaldırır, “Semiallâhü limen hamideh, rabbenâ ve leke'l-hamd” derdi. Secdede bunu yapmazdı.`,
    not: 'Rükûda el kaldıranların dayandığı hadistir; Hanefîler aşağıdaki İbn Mes\'ûd rivayetiyle amel eder.' },
  'yalniz-ilk-tekbirde-tirmizi-257': { kaynak: 'tirmizi', numara: '257', ravi: `Abdullah b. Mes'ûd`, bolum: 'Namaz; rükûda el kaldırma', sihhat: 'hasen', hukmuVeren: 'Tirmizî (“hasen hadis”)', digerKaynaklar: ['Ebû Dâvûd 748'],
    ceviri: `İbn Mes'ûd, “Size Hz. Peygamber'in namazını kıldırayım mı?” dedi. Namaz kıldı ve ellerini yalnız ilk seferde kaldırdı.`,
    not: `Hükmü tartışmalıdır. Arnaût, Ebû Dâvûd dipnotunda (748) râvilerini güvenilir ve “sadûk” bulur, ama hadisi zayıf sayan imamlar bulunduğunu da belirtir. Bazı Ebû Dâvûd nüshalarında “bu lafızla sahih değildir” notu vardır.` },
  'subhaneke-ebu-davud-776': { kaynak: 'ebu-davud', numara: '776', ravi: 'Hz. Âişe', bolum: 'Namaz; sübhâneke ile başlamak', sihhat: 'sahih', hukmuVeren: `Şuayb el-Arnaût (Sünen dipnotu): “sahih li-gayrihî”, yani başka rivayetlerle güçlenerek sahih`, digerKaynaklar: ['Tirmizî 242, 243'],
    ceviri: `Hz. Peygamber namaza başladığında şöyle derdi: “Allah'ım, seni överek bütün eksiklerden uzak tutarım. Adın yücedir, şanın üstündür, senden başka ilah yoktur.”`,
    not: `Bu isnat tek başına tartışmalıdır: Tirmizî de aynı içeriğin başka bir yolu için râvinin hafızasının eleştirildiğini söyler. Arnaût, Hz. Ömer'in bu duayı okuduğuna dair rivayetin isnadını sahih bulur.` },
  'fatiha-buhari-756': { ...BUH, numara: '756', ravi: 'Ubâde b. Sâmit', bolum: 'Ezan; kıraatin gerekliliği', ceviri: `Fâtiha'yı okumayanın namazı yoktur.`,
    not: 'Hanefî kitapları bunu “tam namazı yoktur” diye anlar ve Fâtiha\'yı farz değil vâcip sayar.' },
  'namaz-tekbirleri-buhari-789': { ...BUH, numara: '789', ravi: 'Ebû Hüreyre', bolum: 'Ezan; secdeden kalkarken tekbir',
    ceviri: `Hz. Peygamber namaza kalktığında ayakta tekbir alır, rükûa varırken tekbir alırdı. Belini rükûdan kaldırırken “Semiallâhü limen hamideh”, ayakta dururken “Rabbenâ leke'l-hamd” derdi. Secdeye inerken, başını kaldırırken, yeniden secdeye giderken ve yine kalkarken tekbir alırdı. Bunu namazın tamamında yapar, iki rekâtın sonundaki oturuştan kalkarken de tekbir alırdı.` },
  'tesbihlerin-yeri-ebu-davud-869': { kaynak: 'ebu-davud', numara: '869', ravi: 'Ukbe b. Âmir', bolum: 'Namaz; rükû ve secdede ne söylenir', sihhat: 'hasen', hukmuVeren: 'Şuayb el-Arnaût (Sünen dipnotu): isnadı hasen',
    ceviri: `“Yüce Rabbinin adını tesbih et” ayeti (Vâkıa 74) inince Hz. Peygamber “Bunu rükûunuza koyun” dedi. “Rabbinin en yüce adını tesbih et” ayeti (A'lâ 1) inince de “Bunu secdenize koyun” dedi.`,
    not: 'Arnaût, İbn Huzeyme, İbn Hibbân ve Hâkim\'in bu hadisi sahih saydığını aktarır.' },
  'uc-tesbih-tirmizi-261': { kaynak: 'tirmizi', numara: '261', ravi: `Abdullah b. Mes'ûd`, bolum: 'Namaz; rükû ve secdede tesbih', sihhat: 'zayif', hukmuVeren: `Tirmizî: isnadı bitişik değil; Avn b. Abdullah, İbn Mes'ûd ile görüşmemiştir`,
    ceviri: `Biriniz rükûa varıp üç kez “Sübhâne rabbiye'l-azîm” derse rükûu tamam olur; bu en azıdır. Secde edip üç kez “Sübhâne rabbiye'l-a'lâ” derse secdesi tamam olur; bu en azıdır.`,
    not: 'Senedi kopuktur. Tirmizî yine de âlimlerin uygulamasının buna göre olduğunu, üç tesbihten aşağı inmemeyi güzel bulduklarını söyler.' },
  'huzeyfe-gece-namazi-muslim-772': { ...MUS, numara: '772', ravi: 'Huzeyfe b. Yemân', bolum: 'Yolcunun namazı; gece namazında uzun okumak',
    ceviri: `(Bir gece Hz. Peygamber'in arkasında namaz kıldım…) Sonra rükûa vardı, “Sübhâne rabbiye'l-azîm” demeye başladı; rükûu da ayakta duruşu kadar uzundu. Sonra “Semiallâhü limen hamideh” dedi ve rükûuna yakın uzunlukta ayakta durdu. Sonra secde edip “Sübhâne rabbiye'l-a'lâ” dedi; secdesi de ayakta duruşuna yakındı.` },
  'yedi-aza-buhari-812': { ...BUH, numara: '812', ravi: 'Abdullah b. Abbas', bolum: 'Ezan; burun üzerine secde', ceviri: `Yedi kemik üzerine secde etmem emredildi: alın —eliyle burnunu da gösterdi—, iki el, iki diz ve ayakların uçları.` },
  'kollari-yaymamak-buhari-822': { ...BUH, numara: '822', ravi: 'Enes b. Mâlik', bolum: 'Ezan; secdede kolları yere yaymamak', ceviri: `Secdede düzgün durun. Hiçbiriniz kollarını köpeğin yaydığı gibi yere yaymasın.` },
  'namazin-tarifi-muslim-498': { ...MUS, numara: '498', ravi: 'Hz. Âişe', bolum: 'Namaz; namazın nasıl kılındığı',
    ceviri: `Hz. Peygamber namaza tekbirle, okumaya “el-hamdü lillâhi rabbi'l-âlemîn” ile başlardı. Rükûda başını ne diker ne eğerdi; ikisinin arasında tutardı. Rükûdan başını kaldırınca dimdik durmadan secdeye varmazdı. Secdeden başını kaldırınca iyice oturmadan ikinci secdeye gitmezdi. Her iki rekâtta tahiyyât okur, sol ayağını yayar, sağ ayağını dikerdi. Topuklar üzerine çömelerek oturmayı ve kolları yırtıcı hayvan gibi yere sermeyi yasaklardı. Namazı selamla bitirirdi.` },
  'ebu-humeyd-tarifi-buhari-828': { ...BUH, numara: '828', ravi: 'Ebû Humeyd es-Sâidî', bolum: 'Ezan; teşehhüdde oturuş',
    ceviri: `Hz. Peygamber'in namazını en iyi bileniniz benim. Tekbir aldığında ellerini omuzları hizasına getirirdi. Rükûda ellerini dizlerine sıkıca yerleştirir, sırtını eğip düz tutardı. Başını kaldırınca bütün omurları yerine gelinceye kadar doğrulurdu. Secdede ellerini ne yere serer ne de kendine çekerdi; ayak parmaklarının uçlarını kıbleye çevirirdi. İkinci rekâtta sol ayağının üstüne oturur, sağını dikerdi. Son rekâtta ise sol ayağını öne alır, sağını diker ve kalçasının üzerine otururdu.`,
    not: `Son oturuştaki bu farklı oturuşu Hanefîler esas almaz; el-Hidâye, Hz. Âişe ve Vâil b. Hucr'un tarif ettiği oturuşu tercih eder.` },
  'tesehhud-buhari-831': { ...BUH, numara: '831', ravi: `Abdullah b. Mes'ûd`, bolum: 'Ezan; son oturuşta teşehhüd',
    ceviri: `Allah zaten Selâm'dır. Biriniz namaz kıldığında şöyle desin: “Bütün saygılar, dualar ve güzel işler Allah içindir. Selam sana ey Peygamber, Allah'ın rahmeti ve bereketi de. Selam bize ve Allah'ın iyi kullarına.” Bunu söylediğinizde gökte ve yerde Allah'ın her iyi kuluna ulaşır. “Tanıklık ederim ki Allah'tan başka ilah yoktur; tanıklık ederim ki Muhammed O'nun kulu ve elçisidir.”` },
  'salavat-buhari-3370': { ...BUH, numara: '3370', ravi: `Kâ'b b. Ucre`, bolum: 'Peygamberler; Hz. İbrahim',
    ceviri: `“Ey Allah'ın elçisi, sana ve ailene nasıl salât getirelim? Allah bize nasıl selam vereceğimizi öğretti” dedik. Buyurdu ki: “Allah'ım, Muhammed'e ve ailesine rahmet et; İbrahim'e ve ailesine rahmet ettiğin gibi. Sen övülmeye layıksın, yücesin. Allah'ım, Muhammed'e ve ailesine bereket ver; İbrahim'e ve ailesine bereket verdiğin gibi. Sen övülmeye layıksın, yücesin, deyin.”` },
  'rabbena-atina-buhari-6389': { ...BUH, numara: '6389', ravi: 'Enes b. Mâlik', bolum: 'Dualar; “Rabbenâ âtinâ”', ceviri: `Hz. Peygamber'in en çok ettiği dua şuydu: “Allah'ım, Rabbimiz! Bize dünyada iyilik ver, ahirette de iyilik ver ve bizi ateşin azabından koru.”`, not: 'Rivayet duanın yerini belirtmez; yalnız namaza özgü değildir.' },
  'ebu-bekir-duasi-buhari-834': { ...BUH, numara: '834', ravi: 'Hz. Ebû Bekir', bolum: 'Ezan; selamdan önce dua',
    ceviri: `“Bana namazımda okuyacağım bir dua öğret” dedim. Buyurdu ki: “Şöyle de: Allah'ım, kendime çok haksızlık ettim. Günahları senden başkası bağışlamaz. Katından bir bağışla beni bağışla ve bana acı. Çünkü sen çok bağışlayan, çok merhamet edensin.”` },
  'secdede-yakinlik-muslim-482': { ...MUS, numara: '482', ravi: 'Ebû Hüreyre', bolum: 'Namaz; rükû ve secdede ne söylenir', ceviri: `Kulun Rabbine en yakın olduğu an, secdede olduğu andır. Öyleyse duayı çoğaltın.` },
  'iki-yana-selam-ebu-davud-996': { kaynak: 'ebu-davud', numara: '996', ravi: `Abdullah b. Mes'ûd`, bolum: 'Namaz; selam', sihhat: 'sahih', hukmuVeren: 'Şuayb el-Arnaût (Sünen dipnotu): isnadı sahih',
    ceviri: `Hz. Peygamber, yanağının beyazlığı görülünceye kadar sağına ve soluna dönüp selam verirdi: “es-Selâmü aleyküm ve rahmetullâh, es-selâmü aleyküm ve rahmetullâh.”` },
  'goge-bakmak-buhari-750': { ...BUH, numara: '750', ravi: 'Enes b. Mâlik', bolum: 'Ezan; namazda göğe bakmak', ceviri: `“Bazılarına ne oluyor da namazlarında gözlerini göğe kaldırıyorlar?” Bu konuda sözü sertleşti, sonunda “Ya bundan vazgeçerler ya da gözleri alınır” dedi.` },
  'saga-sola-bakmak-buhari-751': { ...BUH, numara: '751', ravi: 'Hz. Âişe', bolum: 'Ezan; namazda sağa sola dönmek', ceviri: `Hz. Peygamber'e namazda sağa sola bakmayı sordum. “O bir kapıp kaçırmadır; şeytan onu kulun namazından kapar” dedi.` },
  'namaz-hirsizi-ahmed-22642': { kaynak: 'ahmed', numara: '22642', ravi: 'Ebû Katâde', bolum: `Ebû Katâde'nin rivayetleri`, sihhat: 'sahih', hukmuVeren: 'Şuayb el-Arnaût (Müsned dipnotu): sahih hadis', digerKaynaklar: ['Ahmed b. Hanbel, Müsned 11532 (Ebû Saîd el-Hudrî)'],
    ceviri: `“En kötü hırsız, namazından çalan kimsedir.” “İnsan namazından nasıl çalar?” dediler. “Rükûunu ve secdesini tam yapmaz” ya da “rükû ve secdede belini düz tutmaz” buyurdu.` },
};
const hadisler = Object.fromEntries(Object.entries(H).map(([id, h]) => {
  const x = bul(HK, id);
  return [id, { durum: 'incelemede', kaynak: h.kaynak, numara: h.numara, numaralandirma: NUM[h.kaynak], bolum: h.bolum, ravi: h.ravi, sihhat: h.sihhat, hukmuVeren: h.hukmuVeren, not: h.not, digerKaynaklar: h.digerKaynaklar ?? [], url: x.url, ceviriTuru: 'editor-meali', ceviri: h.ceviri, arapca: x.ozgun_metin }];
}));

// ---------------------------------------------------------------- OKUNANLAR
const TIRMIZI242 = { ad: 'Tirmizî, no. 242', url: okunanUrl('subhaneke') };
const TEKBIR = (hukum) => ({ ad: hukum === 'farz' ? 'Başlangıç tekbiri' : 'Geçiş tekbiri', hukum, arapca: okunanMetin('tekbir'), okunus: 'Allâhü ekber', anlam: 'Allah en büyüktür.', kaynak: hukum === 'farz' ? k('hi-farzlar') : hk('namaz-tekbirleri-buhari-789') });
const RUKU = { ad: 'Rükû tesbihi (üç kez)', hukum: 'sunnet', arapca: okunanMetin('ruku'), okunus: `Sübhâne rabbiye'l-azîm`, anlam: 'Yüce Rabbim bütün eksiklerden uzaktır.', kaynak: k('ih-ruku') };
const SEMI = { ad: 'Doğrulurken', hukum: 'sunnet', arapca: okunanMetin('semi'), okunus: 'Semiallâhü limen hamideh', anlam: 'Allah, kendisini öveni işitir (övgüsünü kabul eder).', kaynak: k('ih-dogrulma') };
const RABBENA = { ad: 'Doğrulunca', hukum: 'sunnet', arapca: okunanMetin('rabbena'), okunus: `Rabbenâ leke'l-hamd`, anlam: 'Rabbimiz, övgü sanadır.', kaynak: k('ih-dogrulma') };
const SECDE = { ad: 'Secde tesbihi (üç kez)', hukum: 'sunnet', arapca: okunanMetin('secde'), okunus: `Sübhâne rabbiye'l-a'lâ`, anlam: 'En yüce Rabbim bütün eksiklerden uzaktır.', kaynak: k('ih-secde') };
const BESMELE = { ad: 'Besmele', hukum: 'sunnet', ayet: '1:1', okunus: `Bismillâhi'r-rahmâni'r-rahîm`, anlam: `Rahmân ve Rahîm olan Allah'ın adıyla. (Meali metnin altındadır.)`, kaynak: k('me-euzu-besmele') };
const FATIHA = { ad: 'Fâtiha', hukum: 'vacip', ayet: '1:2-7', okunus: `El-hamdü lillâhi rabbi'l-âlemîn. Er-rahmâni'r-rahîm. Mâliki yevmi'd-dîn. İyyâke na'büdü ve iyyâke nesteîn. İhdine's-sırâta'l-müstakîm. Sırâtallezîne en'amte aleyhim gayri'l-mağdûbi aleyhim ve le'd-dâllîn.`, anlam: 'Övgü, kulluk ve doğru yola iletilme isteği. (Meali metnin altındadır.)', kaynak: k('ih-kiraat') };
const AMIN = { ad: 'Âmin (sessizce)', hukum: 'sunnet', arapca: okunanMetin('amin'), okunus: 'Âmîn', anlam: 'Duamızı kabul et.', kaynak: k('me-amin') };

const adimlar = [
  { kimlik: 'hazirlik', ad: 'Hazırlık', rekat: 0, durus: 'ayakta', hukum: 'farz',
    neYapilir: 'Abdestini al. Bedenin, elbisen ve namaz kılacağın yer temiz olsun, örtülmesi gereken yerlerin örtülü olsun. Vakit girince kıbleye dön.',
    kaynak: k('ih-sartlar'), okunanlar: [],
    ozenli: [{ metin: 'Kıbleyi bulmak için gücün kadarı yeter. Kâbe\'den uzaktaki kişinin farzı tam binaya değil, o yöne dönmektir.', kaynak: k('hi-kible') },
      { metin: 'Ayakta iki ayağının arasını dört parmak kadar aç. Bu sünnettir; huşûya daha yakın görülür.', kaynak: k('me-ayak-arasi') }] },
  { kimlik: 'niyet', ad: 'Niyet', rekat: 0, durus: 'ayakta', hukum: 'farz',
    neYapilir: 'Hangi namazı kılacağını kalbinden geçir: “Bugünkü sabah namazının farzını kılıyorum.” Niyetin yeri kalptir; dille söylemen şart değildir.',
    kaynak: k('ih-niyet'), okunanlar: [],
    ozenli: [{ metin: 'Dille söylemek kalbini toplamana yardım ediyorsa söyleyebilirsin. Merâkı\'l-felâh, buna “sünnet” diyenlerin Hz. Peygamber\'in değil, sonraki bazı âlimlerin âdetini kastettiğini açıklar.', kaynak: k('me-niyet-dil') }] },
  { kimlik: 'iftitah-tekbiri', ad: 'Başlangıç tekbiri', rekat: 1, durus: 'tekbir', hukum: 'farz',
    neYapilir: 'Ellerini, başparmakların kulak memelerine denk gelecek kadar kaldır ve “Allâhü ekber” de. Bu tekbirle namaza girmiş olursun; selam verinceye kadar konuşmak yok.',
    kaynak: k('ih-tekbir'), okunanlar: [TEKBIR('farz')],
    ozenli: [{ metin: 'Elleri kaldırmak sünnettir. el-Hidâye önce el kaldırıp sonra tekbir almayı daha doğru bulur: Eller, büyüklüğü Allah\'tan başkasından uzaklaştırır; söz de onu yalnız Allah\'a verir.', kaynak: k('hi-tekbir-anlam') },
      { metin: 'Avuçların kıbleye baksın, parmakların kendi hâlinde açık dursun.', hadis: 'el-baglama-muslim-401', kaynak: k('me-avuc') }] },
  { kimlik: 'kiyam-1', ad: 'Ayakta durmak ve Sübhâneke', rekat: 1, durus: 'ayakta', hukum: 'farz',
    neYapilir: 'Sağ elinle sol bileğini kavra ve göbeğinin altında bağla. Gözün secde edeceğin yerde olsun. Sessizce Sübhâneke\'yi, ardından eûzüyü oku.',
    kaynak: k('ih-el-baglama'),
    okunanlar: [
      { ad: 'Sübhâneke', hukum: 'sunnet', arapca: okunanMetin('subhaneke'), okunus: `Sübhânekellâhümme ve bi-hamdik, ve tebârakesmük, ve teâlâ ceddük, ve lâ ilâhe ğayrük`, anlam: `Allah'ım, seni överek bütün eksiklerden uzak tutarım. Adın yücedir, şanın üstündür, senden başka ilah yoktur.`, kaynak: TIRMIZI242 },
      { ad: 'Eûzü', hukum: 'sunnet', arapca: okunanMetin('euzu'), okunus: `Eûzü billâhi mine'ş-şeytâni'r-racîm`, anlam: `Kovulmuş şeytandan Allah'a sığınırım.`, kaynak: k('me-euzu') },
    ],
    ozenli: [{ metin: 'Başını eğmeden dik dur, gözünü yukarı kaldırma. Bakışı secde yerinde tutmak edeptir.', hadis: 'goge-bakmak-buhari-750', kaynak: k('me-bakis') },
      { metin: 'Sağa sola bakma; bu, namazdan bir parçayı kaptırmaktır.', hadis: 'saga-sola-bakmak-buhari-751', kaynak: hk('saga-sola-bakmak-buhari-751') }] },
  { kimlik: 'kiraat-1', ad: 'Fâtiha ve bir sûre', rekat: 1, durus: 'ayakta', hukum: 'farz',
    neYapilir: 'Sessizce besmele çek, Fâtiha\'yı oku, “âmin” de. Ardından bir sûre ya da en az üç kısa ayet oku. Tek başına sabahı kılıyorsan sesli de sessiz de okuyabilirsin.',
    kaynak: k('ih-kiraat'),
    okunanlar: [BESMELE, FATIHA, AMIN,
      { ad: 'Örnek sûre: Kevser', hukum: 'vacip', ayet: '108:1-3', okunus: `İnnâ a'taynâke'l-kevser. Fe-salli li-rabbike venhar. İnne şânieke hüve'l-ebter.`, anlam: 'Kur\'an\'ın en kısa sûrelerinden biri; yerine bildiğin başka bir sûreyi okuyabilirsin. (Meali metnin altındadır.)', kaynak: k('ih-kiraat') }],
    ozenli: [{ metin: 'Farz olan bir miktar Kur\'an okumaktır; Fâtiha ile sûrenin kendisi vâciptir.', hadis: 'fatiha-buhari-756', kaynak: k('hi-fatiha') },
      { metin: 'Ezberin ilerledikçe sabahta daha uzun sûreler oku: Sünnet, Hucurât ile Bürûc arasındaki uzun sûrelerdir. Dar zamanda ve yolda duruma göre kısaltılır.', kaynak: k('ih-uzunluk') }] },
  { kimlik: 'ruku-1', ad: 'Rükû', rekat: 1, durus: 'ruku', hukum: 'farz',
    neYapilir: 'Tekbirle eğil. Ellerini dizlerine koy, parmaklarını aç, sırtını düz tut; başını ne dik ne sarkıt. Bedenin yatışınca üç kez tesbih et.',
    kaynak: k('ih-ruku'), okunanlar: [TEKBIR('sunnet'), RUKU],
    ozenli: [{ metin: 'Eklemlerin yerine oturuncaya kadar bekle. Bu sükûnete ta\'dîl-i erkân denir ve Hanefî mezhebinde vâciptir.', hadis: 'namazi-ogretme-buhari-757', kaynak: k('ih-tadil-vacip') },
      { metin: 'Başın sırtınla aynı hizada olsun.', hadis: 'namazin-tarifi-muslim-498', kaynak: hk('namazin-tarifi-muslim-498') },
      { metin: 'Üç tesbih en azıdır; tek başına kılarken beş, yedi gibi tek sayılarla artırabilirsin.', hadis: 'huzeyfe-gece-namazi-muslim-772', kaynak: k('me-tesbih-tek') }] },
  { kimlik: 'dogrulma-1', ad: 'Rükûdan doğrulmak', rekat: 1, durus: 'dogrulma', hukum: 'vacip',
    neYapilir: 'Doğrulurken “Semiallâhü limen hamideh”, ayakta dikilince “Rabbenâ leke\'l-hamd” de. Ellerin yanında dursun. Dimdik durup bedenin yatışmadan secdeye inme.',
    kaynak: k('rm-tadil'), okunanlar: [SEMI, RABBENA],
    ozenli: [{ metin: 'Omurların yerine gelinceye kadar dik dur. Mezhebin eski metinleri bu duruşu sünnet sayar; İbnü\'l-Hümâm ve ondan sonrakiler vâcip olmasını delillere daha uygun bulur.', hadis: 'ebu-humeyd-tarifi-buhari-828', kaynak: k('rm-tadil') },
      { metin: 'Hanefî mezhebinde rükûa giderken ve kalkarken eller kaldırılmaz.', hadis: 'yalniz-ilk-tekbirde-tirmizi-257', kaynak: k('hi-raf') }] },
  { kimlik: 'secde-1', ad: 'Birinci secde', rekat: 1, durus: 'secde', hukum: 'farz',
    neYapilir: 'Tekbirle in: önce dizlerini, sonra ellerini, sonra yüzünü koy. Alnın da burnun da yere değsin, ellerin kulaklarının hizasında olsun. Üç kez tesbih et.',
    kaynak: k('ih-secde'), okunanlar: [TEKBIR('sunnet'), SECDE],
    ozenli: [{ metin: 'Yedi yerin yerde olsun: alın (burunla), iki el, iki diz, iki ayağın ucu. Burnu alna eklemek vâciptir. Ayaklarını yerden kesme; meşhur görüşe göre en az bir ayak parmağının yere değmesi farzdır.', hadis: 'yedi-aza-buhari-812', kaynak: k('rm-ayak') },
      { metin: 'Dirseklerini yere yayma; kalabalık safta değilsen karnını uyluklarından uzak tut. Bu sünnettir.', hadis: 'kollari-yaymamak-buhari-822', kaynak: k('ih-secde') },
      { metin: 'Secde, kulun Rabbine en yakın olduğu andır; aceleye getirme. Hanefî metinleri farz namazın secdesinde yalnız tesbih okunmasını söyler; uzun duaları nafileye bırakır.', hadis: 'secdede-yakinlik-muslim-482', kaynak: k('rm-yalniz-tesbih') }] },
  { kimlik: 'celse-1', ad: 'İki secde arasında oturmak', rekat: 1, durus: 'oturus', hukum: 'vacip',
    neYapilir: 'Tekbirle doğrul ve otur. Ellerini uyluklarının üstüne koy, bedenin yatışıncaya kadar bekle.',
    kaynak: k('rm-celse'), okunanlar: [TEKBIR('sunnet')],
    ozenli: [{ metin: 'İyice oturmadan ikinci secdeye gitme. Hükmü rükûdan sonraki doğrulma gibidir.', hadis: 'namazin-tarifi-muslim-498', kaynak: k('rm-tadil') },
      { metin: 'Hanefî metinleri burada sünnet bir zikir belirlemez. Bağışlanma dileyen bir dua hadislerde vardır; metinler onu nafile namaza yorar.', kaynak: k('rm-celse-dua') }] },
  { kimlik: 'secde-1b', ad: 'İkinci secde', rekat: 1, durus: 'secde', hukum: 'farz',
    neYapilir: 'Tekbirle yeniden secdeye var ve birinci secdedeki gibi üç kez tesbih et. Böylece birinci rekât tamamlanır.',
    kaynak: k('ih-secde'), okunanlar: [TEKBIR('sunnet'), SECDE], ozenli: [] },
  { kimlik: 'kiyam-2', ad: 'İkinci rekâta kalkmak', rekat: 2, durus: 'ayakta', hukum: 'farz',
    neYapilir: 'Tekbirle, özrün yoksa ellerinle yere dayanmadan ayağa kalk ve ellerini bağla. Bu kez Sübhâneke ve eûzü yok: Besmele, Fâtiha, âmin ve bir sûre.',
    kaynak: k('ih-kalkis'),
    okunanlar: [TEKBIR('sunnet'), BESMELE, FATIHA, AMIN,
      { ad: 'Örnek sûre: İhlâs', hukum: 'vacip', ayet: '112:1-4', okunus: `Kul hüvallâhü ehad. Allâhü's-samed. Lem yelid ve lem yûled. Ve lem yekün lehû küfüven ehad.`, anlam: `Allah'ın birliğini anlatan kısa sûre. (Meali metnin altındadır.)`, kaynak: k('ih-kiraat') }],
    ozenli: [{ metin: 'Sabah namazında birinci rekâtı ikinciden uzun tutmak sünnettir.', kaynak: k('me-ilk-uzun') }] },
  { kimlik: 'ruku-2', ad: 'Rükû ve doğrulmak', rekat: 2, durus: 'ruku', hukum: 'farz',
    neYapilir: 'Birinci rekâttaki gibi: Eğil, bedenin yatışsın, tesbih et; sonra dimdik doğrul.',
    kaynak: k('ih-ruku'), okunanlar: [RUKU, SEMI, RABBENA], ozenli: [] },
  { kimlik: 'secde-2', ad: 'İki secde', rekat: 2, durus: 'secde', hukum: 'farz',
    neYapilir: 'Birinci rekâttaki gibi iki kez secde et, arada otur ve bedenin yatışsın.',
    kaynak: k('ih-secde'), okunanlar: [SECDE], ozenli: [] },
  { kimlik: 'son-oturus', ad: 'Son oturuş', rekat: 2, durus: 'oturus', hukum: 'farz',
    neYapilir: 'Sol ayağını yatırıp üstüne otur, sağ ayağını dik; parmakları kıbleye baksın. Ellerini uyluklarına koy. Sırayla Tahiyyât, salavat ve dua oku. Tahiyyât okuyacak kadar oturmak farzdır.',
    kaynak: k('ih-son-oturus'),
    okunanlar: [
      { ad: 'Tahiyyât (teşehhüd)', hukum: 'vacip', arapca: okunanMetin('tesehhud'), okunus: `Et-tehıyyâtü lillâhi ve's-salevâtü ve't-tayyibât. Es-selâmü aleyke eyyühe'n-nebiyyü ve rahmetullâhi ve berakâtüh. Es-selâmü aleynâ ve alâ ibâdillâhi's-sâlihîn. Eşhedü en lâ ilâhe illallâh ve eşhedü enne Muhammeden abdühû ve rasûlüh.`, anlam: `Bütün saygılar, dualar ve güzel işler Allah içindir. Selam sana ey Peygamber; Allah'ın rahmeti ve bereketi de. Selam bize ve Allah'ın iyi kullarına. Tanıklık ederim ki Allah'tan başka ilah yoktur; tanıklık ederim ki Muhammed O'nun kulu ve elçisidir.`, kaynak: k('ih-oturus') },
      { ad: 'Allâhümme salli', hukum: 'sunnet', arapca: okunanMetin('salli'), okunus: `Allâhümme salli alâ Muhammedin ve alâ âli Muhammed, kemâ salleyte alâ İbrâhîme ve alâ âli İbrâhîm, inneke hamîdün mecîd`, anlam: `Allah'ım, Muhammed'e ve ailesine rahmet et; İbrahim'e ve ailesine rahmet ettiğin gibi. Sen övülmeye layıksın, yücesin.`, kaynak: hk('salavat-buhari-3370') },
      { ad: 'Allâhümme bârik', hukum: 'sunnet', arapca: okunanMetin('barik'), okunus: `Allâhümme bârik alâ Muhammedin ve alâ âli Muhammed, kemâ bârakte alâ İbrâhîme ve alâ âli İbrâhîm, inneke hamîdün mecîd`, anlam: `Allah'ım, Muhammed'e ve ailesine bereket ver; İbrahim'e ve ailesine bereket verdiğin gibi. Sen övülmeye layıksın, yücesin.`, kaynak: hk('salavat-buhari-3370') },
      { ad: 'Dua: Rabbenâ âtinâ (ayetin dua kısmı “Rabbenâ” ile başlar)', hukum: 'sunnet', ayet: '2:201', okunus: `Rabbenâ âtinâ fi'd-dünyâ haseneten ve fi'l-âhırati haseneten ve kınâ azâbe'n-nâr`, anlam: 'Dünyada ve ahirette iyilik, ateşten korunma isteği. (Meali metnin altındadır.)', kaynak: k('me-dua') },
    ],
    ozenli: [{ metin: 'Tahiyyât\'ta “lâ ilâhe” derken sağ işaret parmağını kaldır, “illallâh” derken indir. Bu sünnettir.', kaynak: k('me-parmak') },
      { metin: 'Selamdan önce istediğin duayı et; Kur\'an\'daki ve hadislerdeki dualara benzesin. Hz. Ebû Bekir\'e öğretilen dua güzel bir örnektir.', hadis: 'ebu-bekir-duasi-buhari-834', kaynak: k('ih-salavat') }] },
  { kimlik: 'selam', ad: 'Selam', rekat: 2, durus: 'selam', hukum: 'vacip',
    neYapilir: 'Başını önce sağa, sonra sola çevirip her seferinde selam ver. Namazın tamamlandı.',
    kaynak: k('hi-selam-vacip'),
    okunanlar: [{ ad: 'Selam (iki yana)', hukum: 'vacip', arapca: okunanMetin('selam'), okunus: 'Es-selâmü aleyküm ve rahmetullâh', anlam: `Selam ve Allah'ın rahmeti üzerinize olsun.`, kaynak: k('ih-selam') }],
    ozenli: [{ metin: 'Yanağın yandan görünecek kadar dön.', hadis: 'iki-yana-selam-ebu-davud-996', kaynak: hk('iki-yana-selam-ebu-davud-996') },
      { metin: 'Selam boşluğa değildir: Sağındaki ve solundaki melekleri, cemaatteysen yanındaki insanları da düşün. Vâcip olan “es-selâm” sözüdür; devamı ve iki yana dönmek sünnettir.', kaynak: k('ih-selam-niyet') }] },
];

// ---------------------------------------------------------------- KONU
const konu = {
  baslik: 'Namaz nasıl kılınır?',
  soru: 'Namaz adım adım nasıl kılınır?',
  bolum: 'ibadet',
  sira: 6,
  durum: 'incelemede',
  kisaCevap: `Abdest al, kıbleye dön, niyet et ve “Allâhü ekber” diyerek başla. Ayakta Fâtiha ile bir sûre oku; rükûa eğil, doğrul, iki kez secde et. Bu bir rekâttır. İkincisini de aynı biçimde kıl, otur, Tahiyyât'ı oku ve iki yana selam ver. Hz. Peygamber “Beni nasıl kılarken gördüyseniz öyle kılın” dedi. Namazını aceleyle kılana da sükûneti öğretti: Her duruşta bedenin yatışsın. Aşağıda sabahın iki rekât farzı, Hanefî mezhebine göre adım adım.`,
  gorsel: { tur: 'ozel', bilesen: 'NamazAdimlari', yer: 'ozet', ad: 'Adım adım iki rekât',
    veri: { aciklama: 'Tek başına kılınan iki rekâtlık bir namaz, Hanefî mezhebine göre. Her adımda ne yapacağını, hükmünü ve ne okuyacağını görürsün. Hazır olunca “daha özenli” ayrıntılara da bak.', ornekNamaz: 'Sabah namazının iki rekât farzı', adimlar } },
  dayanaklar: ['ayet', 'hadis'],
  ayetler: [
    { ref: '2:144', asama: 'Kıble', ozet: `Yüzünü Mescid-i Harâm'a çevir.`, aciklama: `el-Hidâye kıbleye dönmenin farz oluşunu bu ayete dayandırır. Kâbe'yi görmeyen kişinin görevi o yöne dönmektir; çünkü herkes gücü kadarından sorumludur.`, aciklamaAtiflari: atiflar('hi-kible') },
    { ref: '74:3', asama: 'Tekbir', ozet: 'Rabbini yücelt.', aciklama: 'Hanefî kitapları buradaki emri namazın başlangıç tekbiri olarak anlar. Namazın kapısı bu sözle açılır.', aciklamaAtiflari: atiflar('hi-farzlar') },
    { ref: '2:238', asama: 'Kıyam', ozet: `Allah için saygıyla ayakta dur.`, aciklama: `el-Hidâye namazda ayakta durmanın farz oluşunu bu ayetle açıklar.`, aciklamaAtiflari: atiflar('hi-farzlar') },
    { ref: '73:20', asama: 'Kıraat', ozet: `Kur'an'dan kolayına geleni oku.`, aciklama: `Namazda Kur'an okumanın farz oluşu bu ayete dayanır. Ayet belli bir sûre adı vermez; Fâtiha'nın yerini hadisler belirler.`, aciklamaAtiflari: atiflar('hi-fatiha') },
    { ref: '22:77', asama: 'Rükû ve secde', ozet: 'Rükû edin, secde edin.', aciklama: 'Namazın iki temel duruşu bu ayette doğrudan emredilir.', aciklamaAtiflari: atiflar('hi-farzlar') },
    { ref: '23:1-2', asama: 'Huşû', ozet: 'Kurtuluşa eren müminler namazlarında huşû içindedir.', aciklama: `İbn Abbas huşûyu “korkan ve sakin duran” diye, Hz. Ali “kalbin huşûu” diye açıklar. Namazın bedeni duruşlarsa ruhu budur. el-İhtiyâr da “namazın fiilleri” bölümüne huşû ile başlar.`, aciklamaAtiflari: atiflar('ik-husu', 'ik-husu-ali', 'ih-husu-ayet') },
  ],
  adimlarBasligi: 'Delil: bu sırayı nereden biliyoruz?',
  hukumAdimlari: [
    { dayanak: 'ayet', metin: `Kur'an namazın ana parçalarını emreder: tekbir, ayakta durmak, Kur'an okumak, rükû, secde. el-Hidâye bunları ayetleriyle tek tek sayar ve sona son oturuşu ekler. Kur'an'la kesin olarak bilinen parça farzdır.`, atiflar: atiflar('hi-farzlar') },
    { dayanak: 'hadis', metin: `Parçaların nasıl birleşeceğini Hz. Peygamber kılarak gösterdi ve “Beni nasıl kılarken gördüyseniz öyle kılın” dedi.`, hadisler: ['benim-gibi-kilin-buhari-631'] },
    { dayanak: 'hadis', metin: `Namazını aceleyle kılan bir adama da sırayı sözle öğretti: tekbir, okuma, rükû, doğrulma, secde, oturma. Her birinde aynı şartı koştu: Beden sakinleşecek.`, hadisler: ['namazi-ogretme-buhari-757'] },
    { dayanak: 'hadis', metin: `Onunla yaşayanlar gördüklerini ayrı ayrı anlattı. Hz. Âişe'nin ve Ebû Humeyd'in tarifleri baştan sona bir namazı gözünün önüne getirir. İbn Mes'ûd da Tahiyyât'ı bizzat ondan öğrendi.`, hadisler: ['namazin-tarifi-muslim-498', 'tesehhud-buhari-831'] },
    { dayanak: 'hadis', metin: `Hanefîler ayetle hadisi birlikte okurken derece gözetir. Ayet “kolayına geleni oku” der, hadis Fâtiha'yı ister. Bu yüzden Kur'an okumak farz, Fâtiha'yı okumak vâciptir. Adımların yanındaki “farz, vâcip, sünnet” ayrımı buradan gelir.`, hadisler: ['fatiha-buhari-756'], atiflar: atiflar('hi-fatiha') },
  ],
  bolumler: [
    { baslik: 'Farz, vâcip, sünnet: eksik kalırsa ne olur?', katman: 'aciklama',
      metin: `Farz, namazın iskeletidir; eksik kalırsa namaz geçerli olmaz.\n\nVâcip, iskeleti tamamlar. Unutursan namazın sonunda sehiv secdesi (unutma secdesi) yaparsın. Bile bile bırakırsan namazı yeniden kılman gerekir.\n\nSünnet, namazı Hz. Peygamber'in kıldığına benzetir. Unutunca namaz bozulmaz, secde de gerekmez; yapınca sevap kazanırsın.\n\nYeni başlıyorsan sıra bellidir: Önce farzları ve vâcipleri öğren, sünnetler zamanla yerleşir.`,
      atiflar: atiflar('me-farz-sayi', 'me-vacip', 'me-sunnet', 'me-vacip-tamamlar') },
    { baslik: 'Daha özenli kılmak isteyene: acele etme', katman: 'aciklama',
      metin: `Hz. Peygamber'in mescitte gördüğü adam namazın bütün duruşlarını yapmıştı. Yine de “sen namaz kılmadın” sözünü duydu. Eksik olan hareket değil, sükûnetti.\n\nFıkıhta bunun adı ta'dîl-i erkândır: Rükûda ve secdede, eklemlerin yatışıncaya kadar durmak. Hanefî mezhebinde vâcip sayılır. Ebû Yûsuf'a göre ise farzdır.\n\nKolay bir ölçü: Doğrulduğunda dimdik durmadan inme, oturduğunda tam oturmadan ikinci secdeye gitme. Tesbihleri de duruş yerleştikten sonra söyle. Hz. Peygamber rükûu ve secdeyi eksik yapana “namazından çalan” demiştir.`,
      hadisler: ['namaz-hirsizi-ahmed-22642', 'huzeyfe-gece-namazi-muslim-772'], atiflar: atiflar('me-tadil-tarif', 'ih-tadil', 'ih-tadil-vacip') },
    { baslik: 'Huşû: kalbi namazda tutmak', katman: 'aciklama',
      metin: `Huşû, kalbin namazda ve bedenin sakin olmasıdır. İbn Kesîr'e göre huşû, kalbini namaz için boşaltan ve onu öteki işlerden üstün tutan kişide oluşur; o zaman namaz ona rahatlık verir.\n\nBunun küçük yardımcıları var. Ayaktayken secde yerine, rükûda ayaklarının üstüne, otururken kucağına bak. Gözünü göğe kaldırma, sağa sola bakma. Ne söylediğini bil: Yukarıdaki anlamları bir kez okumak bile fark ettirir.`,
      hadisler: ['goge-bakmak-buhari-750', 'saga-sola-bakmak-buhari-751'], atiflar: atiflar('ik-husu-nasil', 'me-bakis', 'ih-husu') },
    { baslik: 'Üç ve dört rekâtlı namazlarda ne değişir?', katman: 'aciklama',
      metin: `İlk iki rekât aynıdır. İkinci rekâtın sonunda oturup yalnız Tahiyyât'ı okur, tekbirle üçüncü rekâta kalkarsın. Bu ilk oturuş vâciptir.\n\nFarz namazların üçüncü ve dördüncü rekâtında yalnız Fâtiha okunur; sûre eklenmez. Akşamın farzı üç, öğle, ikindi ve yatsının farzı dört rekâttır. Son rekâtta oturur, Tahiyyât, salavat ve duadan sonra selam verirsin.\n\nVitir üç rekâttır ve her rekâtında sûre okunur. Üçüncü rekâtta rükûdan önce eller kaldırılıp tekbir alınır ve kunut duası okunur.`,
      atiflar: atiflar('ih-ilk-oturus', 'me-ilk-oturus-vacip', 'ih-son-iki', 'ih-kiraat-yerleri', 'be-rekatlar', 'ih-vitir') },
    { baslik: 'İmama uyuyorsan', katman: 'aciklama',
      metin: `Kılacağın namaza ve imama uymaya birlikte niyet et. İmam okumaya başlamadıysa Sübhâneke'yi okur, sonra susarsın: Hanefî mezhebinde imama uyan kişi Fâtiha da sûre de okumaz. İmam “ve le'd-dâllîn” deyince sessizce “âmin” dersin. İmam “Semiallâhü limen hamideh” deyince sen “Rabbenâ leke'l-hamd” dersin. Tesbihleri ve Tahiyyât'ı ise kendin okursun.`,
      atiflar: atiflar('ih-imama-uyan', 'ih-dogrulma', 'ih-cemaat-niyet', 'me-uyan-subhaneke', 'me-uyan-tahiyyat') },
    { baslik: 'Kadınların namazında ne farklı?', katman: 'aciklama',
      metin: `Namazın farzları, vâcipleri, okunanları ve sırası aynıdır. Hanefî kitapları yalnız bazı duruşlarda fark sayar ve gerekçeyi “daha örtücü” olmasıyla açıklar:\n\nBaşlangıç tekbirinde eller omuz hizasına kaldırılır.\n\nEller göğüs üstünde, sağ el solun üzerine konarak bağlanır.\n\nRükûda biraz daha az eğilinir, parmaklar açılmaz.\n\nSecdede beden toplanır; karın uyluklara, kollar yanlara yakın tutulur.\n\nOtururken ayaklar sağ yana çıkarılıp yere oturulur.\n\nBunlar sünnet düzeyindeki ayrıntılardır; dayandıkları rivayetlerin durumu Derin katmanındadır.`,
      atiflar: [...atiflar('hi-kadin-el', 'ih-kadin-baglama', 'rm-kadin-ruku', 'hi-kadin-secde', 'hi-kadin-oturus'),
        { kaynak: 'diyk-kadin-erkek-namaz', yer: 'Fetva, 12.07.2017', url: DIYK_URL(), alinti: 'Bu farklılıklar bazı rivâyetlere ve sahabe uygulamasına dayanmaktadır.', alintiDili: 'tr' }] },
    { baslik: 'Adımlardaki ayrıntıların kaynağı', katman: 'derin',
      metin: `Yukarıdaki adım gösterici iki Hanefî metnini izler: el-İhtiyâr ve Merâkı'l-felâh. Yanlarında el-Hidâye ve Reddü'l-muhtâr'a bakıldı. Her adımın özgün cümlesi aşağıdadır.\n\nİki yerde seçim yapıldı. Rükûdan sonra tek başına kılan “Semiallâhü” ile “Rabbenâ”nın ikisini de söyler; el-Hidâye bunu daha doğru bulur, yalnız birini söyleyeceğine dair rivayetler de vardır. Niyeti dille söylemeyi İmam Muhammed'den “sünnet” diye aktaranlar vardır; Merâkı'l-felâh bunun Hz. Peygamber'den gelen bir sünnet olmadığını belirtir.`,
      hadisler: ['namaz-tekbirleri-buhari-789', 'ebu-humeyd-tarifi-buhari-828', 'yedi-aza-buhari-812', 'kollari-yaymamak-buhari-822'],
      atiflar: atiflar('ih-sartlar', 'ih-niyet', 'ih-niyet-dil', 'me-niyet-dil', 'me-ayak-arasi', 'ih-tekbir', 'me-avuc', 'ih-el-baglama', 'me-subhaneke', 'me-subhaneke-anlam', 'me-euzu', 'me-euzu-besmele', 'ih-kiraat', 'me-amin', 'ih-uzunluk', 'ih-sesli', 'me-ilk-uzun', 'ih-ruku', 'me-tesbih-tek', 'hi-ruku-sunnet', 'hi-munferid', 'ih-secde', 'me-secde-burun', 'rm-ayak', 'rm-celse', 'me-secde-inis', 'hi-salma', 'me-mufassal', 'me-vakit', 'me-konusma', 'ih-kalkis', 'me-dayanmadan') },
    { baslik: 'Son oturuşun ve selamın ayrıntıları', katman: 'derin',
      metin: `Hanefîlere göre son oturuşta farz olan, Tahiyyât okuyacak kadar oturmaktır. Tahiyyât'ın kendisi ve selam sözü vâcip, salavat sünnettir. Delilleri, İbn Mes'ûd'a Tahiyyât öğretilirken söylenen “bunu söylediğinde namazın tamamlanmıştır” cümlesidir. Bu cümlenin Hz. Peygamber'e mi İbn Mes'ûd'a mı ait olduğu tartışmalıdır; hadis kartında yazılıdır.\n\nSalavattan sonra dilediğin duayı edebilirsin; metinler Kur'an ve sünnetteki dualara benzemesini ister. “Rabbenâ âtinâ” hem Kur'an'dandır hem Hz. Peygamber'in en çok ettiği duadır.`,
      hadisler: ['tesehhud-ibn-mesud-ebu-davud-970', 'salavat-buhari-3370', 'rabbena-atina-buhari-6389', 'ebu-bekir-duasi-buhari-834', 'iki-yana-selam-ebu-davud-996'],
      atiflar: atiflar('ih-oturus', 'ih-son-oturus', 'ih-oturus-olcu', 'ih-salavat', 'ih-salavat-sunnet', 'me-dua', 'me-parmak', 'ih-selam', 'hi-selam-vacip', 'ih-selam-niyet', 'me-selam-vacip', 'me-selam-donus', 'me-selam-eksik') },
    { baslik: 'Tesbihlerin ve Sübhâneke\'nin rivayetleri', katman: 'derin',
      metin: `Rükû ve secde tesbihlerinin sözleri iki ayetten gelir; hangisinin nerede söyleneceğini Ukbe b. Âmir'in hadisi bildirir. Huzeyfe'nin sahih rivayeti de Hz. Peygamber'i bu tesbihleri söylerken anlatır.\n\n“En az üç kez” sayısını veren hadisin senedi kopuktur; Tirmizî bunu açıkça söyler, ama âlimlerin uygulamasının böyle olduğunu da ekler. Ebû Dâvûd'da Hz. Peygamber'in tesbihi üç kez söylediğini bildiren başka bir rivayet de vardır (no. 870).\n\nSübhâneke'nin rivayetleri ayrı ayrı tartışılmış, birbirini destekleyerek sahih sayılmıştır. Müslim'de bu duayı Hz. Ömer'in okuduğu da geçer.`,
      hadisler: ['tesbihlerin-yeri-ebu-davud-869', 'uc-tesbih-tirmizi-261', 'subhaneke-ebu-davud-776'], atiflar: atiflar('ed-870', 'ed-776-dipnot', 'ed-omer-dipnot') },
    { baslik: 'Elleri nereye bağlamalı, ne zaman kaldırmalı?', katman: 'derin',
      metin: `Sağ eli sol elin üstüne koymak sahih hadislerle bilinir. Yeri konusunda durum farklıdır: Hanefîler göbek altını seçer ve “sünnet olan göbek altıdır” diyen bir rivayete dayanır. Ebû Dâvûd'u yayımlayan Arnaût, Hz. Ali'ye ulaşan bu rivayetin isnadını zayıf bulur. el-Hidâye bir gerekçe daha verir: Bu duruş saygıya daha yakındır.\n\nBuhârî'de İbn Ömer, Hz. Peygamber'in rükûda da ellerini kaldırdığını anlatır. Hanefîler ise İbn Mes'ûd'un “yalnız ilk seferde kaldırdı” rivayetiyle amel eder; Tirmizî ona hasen der, zayıf sayanlar da vardır. İki uygulama da eskidir. Öteki mezheplerde ayrıntı farklıdır; yanında ellerini kaldıran birini görürsen şaşırma.`,
      hadisler: ['el-baglama-muslim-401', 'el-kaldirma-buhari-735', 'yalniz-ilk-tekbirde-tirmizi-257'],
      atiflar: atiflar('ih-dayanak-el', 'ed-756-dipnot', 'hi-raf') },
    { baslik: 'Kadınlarla ilgili rivayetler ne kadar güçlü?', katman: 'derin',
      metin: `Hanefî kitaplarının delil getirdiği rivayette Hz. Peygamber, namaz kılan iki kadına secdede bedenlerini toplamalarını söyler. Bu rivayeti aktaran Beyhakî senedinin kopuk olduğunu belirtir; aynı konudaki iki bitişik rivayetin râvilerini de zayıf sayar.\n\nBuhârî ise bir bölüm başlığında, fıkıh bilen bir kadın olan Ümmü'd-Derdâ'nın namazda erkek gibi oturduğunu not eder. Demek ki ilk nesillerde tek bir uygulama yoktu. Hanefî hükmü bu yüzden kesin bir hadise değil, örtünme ilkesine ve mezhebin yerleşik uygulamasına yaslanır. Bu duruşlardan biri farklı yapılınca namaz bozulmaz; sünnetin hükmü budur.`,
      atiflar: atiflar('be-kadin-metin', 'be-kadin-munkati', 'bu-ummudderda', 'me-sunnet') },
  ],
  hikmetler: [
    { baslik: 'Her duruşun bir sözü var', metin: `Eğilirken, kalkarken, otururken hep bir şey söylersin. Merâkı'l-felâh bunun sebebini “namazın hiçbir hâli zikirsiz kalmasın” diye açıklar. Beden bir şey yapar, dil onun anlamını söyler.`, atiflar: atiflar('me-zikirsiz') },
    { baslik: 'Büyüklüğü yerine koymak', metin: `el-Hidâye'ye göre elleri kaldırmak, büyüklüğü Allah'tan başkasından uzaklaştırmaktır; tekbir de onu yalnız Allah'a verir. Gözünde büyüttüğün ne varsa, günde birkaç kez yeniden tartarsın.`, atiflar: atiflar('hi-tekbir-anlam') },
    { baslik: 'En alçakta en yakın', metin: `Alnını yere koyduğun an, dışarıdan bakınca en alçak duruşundur. Hz. Peygamber onu kulun Rabbine en yakın olduğu an diye anlatır.`, hadisler: ['secdede-yakinlik-muslim-482'] },
    { baslik: 'Tek başına ama yalnız değil', metin: `Tahiyyât'ta “bize ve Allah'ın iyi kullarına” selam verirsin. Hadise göre bu selam gökte ve yerdeki her iyi kula ulaşır. Odanda tek başına kılsan da bir topluluğun içindesin.`, hadisler: ['tesehhud-buhari-831'] },
  ],
  itirazlar: [
    { itiraz: `Kur'an “namaz kılın” diyor ama iki rekât, rükûda üç tesbih, Tahiyyât gibi şeyleri yazmıyor. Bu hareketlerin hepsi Kur'an'da yok. Nereden biliyoruz ki doğrusu bu? Sonradan uydurulmuş olamaz mı?`,
      cevap: `Kur'an'ın namazı başından sonuna tarif etmediği doğrudur. Ana parçalar ise oradadır: kıble, tekbir, ayakta durmak, okumak, rükû, secde. Bunların nasıl birleşeceğini Hz. Peygamber günde beş kez, topluluğun önünde kılarak gösterdi ve “Beni nasıl kılarken gördüyseniz öyle kılın” dedi.\n\nBu soru yeni değil. Sahâbeden İmrân b. Husayn, aynı itirazı yapan birine “Öğlenin dört rekât olduğunu, sessiz okunduğunu Allah'ın Kitabı'nda buluyor musun?” diye sormuş ve eklemiş: Kitap bunu kapalı bıraktı, sünnet açıklıyor. Hanefî fakihi Kâsânî de açıkça yazar: Rekât sayıları Kur'an'da yoktur; onları Hz. Peygamber'in sözünden ve uygulamasından biliyoruz.\n\nAktarım tek kişiye dayanmaz: Âişe, Ebû Hüreyre, İbn Mes'ûd, Ebû Humeyd ve başkaları birbirinden ayrı anlatır, ortaya aynı iskelet çıkar. Dürüst olmak gerekirse ayrıntılarda rivayetler farklılaşır; ellerin yeri ve kaldırılması bunun örneğidir. Mezhepler de bu ayrıntılarda ayrılır. Ayrılmadıkları yer, namazın kendisidir.`,
      hadisler: ['benim-gibi-kilin-buhari-631'], atiflar: atiflar('hi-farzlar', 'be-mucmel', 'ku-imran', 'ku-beyan') },
    { itiraz: 'Allah kalbe bakmıyor mu? Parmağımın yönüyle, elimin yeriyle neden uğraşayım?',
      cevap: `Kalp önemli olduğu için Kur'an kurtuluşa eren müminleri huşû ile anar. Kalbi boş bir namazı kusursuz duruş kurtarmaz.\n\nAma kalp de bedenle toplanır. Sakin durmak, bir yere bakmak, yavaş söylemek dikkati geri getirir. Ayrıca bu ayrıntıların hepsi aynı ağırlıkta değildir. Parmağın yönü sünnettir; unutursan namazın bozulmaz. Hz. Peygamber'in “yeniden kıl” dediği şey parmağın yönü değil, aceleydi.`,
      hadisler: ['namazi-ogretme-buhari-757'], atiflar: atiflar('ik-husu-nasil', 'me-sunnet') },
    { itiraz: 'Arapça bilmiyorum. Anlamadığım sözleri tekrarlamak yerine kendi dilimde kılsam olmaz mı?',
      cevap: `Anlamak istemen haklı; bu yüzden her adımın altında anlamı var. Selamdan önceki dua ve namaz dışındaki dualar da sana aittir.\n\nNamazda Kur'an okumak ise Kur'an'ın kendisini okumaktır; çeviri onun anlamını taşır, kendisi olmaz. Ebû Hanîfe'nin başka dilde okumayı geçerli saydığı aktarılır. İki öğrencisi bunu yalnız Arapçasını okuyamayan için kabul eder. el-Hidâye, Ebû Hanîfe'nin de onların görüşüne döndüğünün rivayet edildiğini ve buna dayanıldığını yazar.\n\nKapı yine açıktır: el-Hidâye'de aktarıldığı üzere okuyamayan kişi için anlamla yetinilir; bu, ayağa kalkamayanın işaretle kılmasına benzetilir. Başlamak için Fâtiha ve kısa bir sûre yeter.`,
      atiflar: atiflar('hi-aciz', 'hi-fars-donus') },
  ],
  gorusAyriligi: { metin: `Mezhep içinde en önemli ayrılık ta'dîl-i erkândadır. Ebû Hanîfe ve İmam Muhammed'e göre rükû ve secdedeki sükûnet farz değildir; Ebû Yûsuf'a göre farzdır. İlk ikisinin görüşü de ikiye ayrılarak aktarılmıştır: vâcip ya da sünnet. İbn Âbidîn vâcip olmasını en doğru bulur. Rükûdan sonra doğrulmak ve iki secde arasında oturmak için mezhepte meşhur olan “sünnet”tir; ama İbn Âbidîn “vâcip” görüşünün delillere daha uygun olduğunu, İbnü'l-Hümâm ve sonrakilerin bunu benimsediğini yazar. Bu sayfa vâcip görüşünü esas aldı; ihtiyatlı olan da budur.\n\nİki secde arasında dua okumak: Metinler burada sünnet bir zikir saymaz; hadislerdeki duayı nafileye yorar.`, atiflar: atiflar('ih-tadil', 'ih-tadil-vacip', 'rm-tadil', 'rm-celse-dua', 'rm-yalniz-tesbih') },
  mezhepler: [],
  tefsirler: [],
  terimler: ['tadil-i-erkan', 'iftitah-tekbiri', 'kiyam', 'kiraat', 'zamm-i-sure', 'ruku', 'secde', 'kavme', 'celse', 'kade', 'tesehhud', 'salavat', 'tesbih', 'husu', 'vacip', 'sunnet', 'sehiv-secdesi', 'mufassal', 'vitir'],
  ilgili: ['otuz-iki-farz', 'namaz-vakitleri', 'namaz'],
  etiketler: ['namaz', 'ibadet', 'hanefî', 'huşû', 'rekât'],
};
function DIYK_URL() { return 'https://kurul.diyanet.gov.tr/tr/fetva/kilinis-bakimindan-kadinlarin-namazi-ile-erkeklerin-namazi/0193c42d-64a5-7ba1-9af3-f9f4a7f97245'; }

// ---------------------------------------------------------------- DENETİM
const kelime = konu.kisaCevap.split(/\s+/).length;
if (kelime > 80) throw new Error(`Özet ${kelime} kelime (en çok 80).`);
const eksik = [...veride].filter((id) => !kullanilan.has(id));
if (eksik.length) throw new Error('Görselde geçip sayfada atfı olmayan: ' + eksik.join(', '));
const metin = JSON.stringify({ ...konu, gorsel: undefined }); const gorselMetni = JSON.stringify(konu.gorsel);
for (const id of Object.keys(H)) if (!metin.includes(id)) console.warn('Sayfada kartı olmayan hadis:', id, gorselMetni.includes(id) ? '(görselde var)' : '(hiç yok)');
console.log('Özet:', kelime, 'kelime ·', adimlar.length, 'adım');

const KAYNAK = {
  'el-ihtiyar': { yazar: `Abdullah b. Mahmûd el-Mevsılî`, vefat: 'h. 683', eser: `el-İhtiyâr li-ta'lîli'l-Muhtâr`, baski: `ta'lik: Mahmûd Ebû Dakîka, Matbaatü'l-Halebî, Kahire, 1356/1937, 5 cilt`, url: 'https://shamela.ws/book/1066', tur: 'fikih' },
  'merakil-felah': { yazar: 'Hasan b. Ammâr eş-Şürünbülâlî', vefat: 'h. 1069', eser: `Merâkı'l-felâh şerhu Nûri'l-îzâh`, baski: `haz. Naîm Zerzûr, el-Mektebetü'l-Asriyye, 1. baskı, 1425/2005`, url: 'https://shamela.ws/book/412', tur: 'fikih' },
  'es-sunenul-kubra-beyhaki': { yazar: 'Beyhakî', vefat: 'h. 458', eser: `es-Sünenü'l-kübrâ`, baski: `thk. Muhammed Abdülkâdir Atâ, Dârü'l-Kütübi'l-İlmiyye, Beyrut, 3. baskı, 1424/2003, 11 cilt`, url: 'https://shamela.ws/book/7861', tur: 'hadis' },
  'diyk-kadin-erkek-namaz': { yazar: 'Diyanet İşleri Başkanlığı Din İşleri Yüksek Kurulu', eser: 'Kılınış bakımından kadınların namazı ile erkeklerin namazı arasında ne gibi farklar vardır?', baski: 'Fetva, 12.07.2017', url: DIYK_URL(), tur: 'fikih', dil: 'tr' },
};
const NOT = '# Bu içerik İNCELEMEDEDİR. Kaynaklarıyla karşılaştırılıp onaylanmadan "durum: onayli" yapılmamalıdır.\n';
dosyalariYaz(KOK, {
  'src/content/konular/namaz-nasil-kilinir.md': `---\n${NOT}${yaz(konu, 0)}\n---\n`,
  ...Object.fromEntries(Object.entries(hadisler).map(([id, h]) => [`src/content/hadisler/${id}.yaml`, NOT + yaz(h, 0) + '\n'])),
  ...Object.fromEntries(Object.entries(KAYNAK).filter(([id]) => !existsSync(join(KOK, `src/content/kaynaklar/${id}.yaml`))).map(([id, x]) => [`src/content/kaynaklar/${id}.yaml`, yaz(x, 0) + '\n'])),
});
