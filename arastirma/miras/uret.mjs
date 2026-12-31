// MİRAS KONUSUNU ÜRETEN BETİK. Türkçe metin burada yazılıdır; alıntı, cilt/sayfa ve adres kaynaklar.json'dan gelir.
// Konu dosyasının ÜZERİNE YAZAR: node arastirma/miras/uret.mjs --yaz
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { dosyalariYaz, temizle, yamlYaz as yaz } from '../../scripts/lib/icerik-yaz.mjs';
const BURASI = dirname(fileURLToPath(import.meta.url));
const KOK = join(BURASI, '..', '..');
const kayit = JSON.parse(readFileSync(join(BURASI, 'kaynaklar.json'), 'utf8')).kayitlar;
const bul = (id) => { const k = kayit.find((x) => x.id === id); if (!k) throw new Error('Kayıt yok: ' + id); return k; };
const a = (...idler) => idler.map((id) => { const k = bul(id); return { kaynak: k.eser, yer: k.cilt_sayfa, url: k.url, alinti: temizle(k.ozgun_metin), ...(k.dil ? { alintiDili: k.dil } : {}) }; });
const P = (...p) => p.join('\n\n');
const kay = (ad, id) => ({ ad, url: bul(id).url });

const kaynaklar = {
  'diyk-miras-fetvalari': { yazar: 'Din İşleri Yüksek Kurulu', eser: 'Miras ve vasiyet hakkındaki cevaplar', url: 'https://kurul.diyanet.gov.tr/tr/fetvalar/miras-ve-vasiyet/77e6ef4d-67bd-4ec0-87ee-aeb000d961f9', tur: 'fikih', dil: 'tr' },
  'diyanet-hutbe-miras': { yazar: 'Diyanet İşleri Başkanlığı', eser: 'Cuma hutbesi: “Miras: Sınırlarını Allah’ın Belirlediği Hak”', baski: '6 Aralık 2024', url: 'https://diyanet.gov.tr/icerik/49638', tur: 'diger', dil: 'tr' },
  'islamonline-miras': { yazar: 'IslamOnline Arşivi', eser: 'Mirasta erkek ve kadın payının farklı olmasının hikmeti (Arapça soru-cevap)', url: bul('sultan-sayim').url, tur: 'diger', dil: 'ar' },
  'hrw-tunus-2018': { yazar: 'Human Rights Watch', eser: 'Tunisia: Ennahda Rejects Inheritance Equality', baski: '6 Eylül 2018', url: bul('hrw-tunus').url, tur: 'rapor', dil: 'en' },
  'legal-agenda-misir': { yazar: 'Mohamed Awaad', eser: 'Egypt: Denying Women Inheritance Is a Crime Subject to Imprisonment', baski: 'Legal Agenda, 22 Şubat 2018', url: 'https://english.legal-agenda.com/egypt-denying-women-inheritance-is-a-crime-subject-to-imprisonment/', tur: 'rapor', dil: 'en' },
};

const hadis = (id, o) => { const k = bul(id); return { durum: 'incelemede', ...o, url: k.url, ceviriTuru: 'editor-meali', arapca: temizle(k.ozgun_metin) }; };
const hadisler = {
  'sad-kizlari-miras-tirmizi-2092': hadis('tirmizi-2092', {
    kaynak: 'tirmizi', numara: '2092', numaralandirma: 'Yaygın numara; metin Şâmile’deki baskıdan (c. 3, s. 598-599)', bolum: 'Ferâiz, “Kızların mirası” bâbı', ravi: 'Câbir b. Abdullah', sihhat: 'hasen-sahih', hukmuVeren: 'Tirmizî: hasen-sahih; Şuayb el-Arnaût (Ebû Dâvûd 2891): isnadı hasen sayılmaya elverişli',
    not: 'Tirmizî hadisi yalnız Abdullah b. Muhammed b. Akîl yoluyla bildiğini söyler. Ebû Dâvûd 2891’de çocukların babası Sâbit b. Kays diye geçer; Ebû Dâvûd bunun râvi hatası olduğunu, doğrusunun Sa‘d b. Rebî‘ olduğunu belirtir.', digerKaynaklar: ['Ebû Dâvûd 2891, 2892', 'İbn Mâce 2720', 'Ahmed b. Hanbel 14798'],
    ceviri: 'Sa‘d b. Rebî‘in eşi, Sa‘d’dan olan iki kızıyla Resûlullah’a (s.a.v.) geldi ve şöyle dedi: “Ey Allah’ın Resûlü! Bunlar Sa‘d b. Rebî‘in kızları. Babaları Uhud günü senin yanında şehit düştü. Amcaları mallarını aldı, onlara hiçbir şey bırakmadı. Malları olmadan da evlenemezler.” Resûlullah “Bu konuda hükmü Allah verecek” buyurdu. Ardından miras ayeti indi. Resûlullah amcalarına haber gönderip şöyle dedi: “Sa‘d’ın iki kızına üçte ikiyi, annelerine sekizde biri ver; kalan senindir.”',
  }),
  'cabir-miras-sorusu-buhari-4577': hadis('buhari-4577', {
    kaynak: 'buhari', numara: '4577', numaralandirma: 'Yaygın (Fethu’l-Bârî) numarası; metin Sultâniyye baskısından (c. 6, s. 43-44)', bolum: 'Tefsîr, Nisâ sûresi', ravi: 'Câbir b. Abdullah', sihhat: 'sahih', hukmuVeren: 'Buhârî’nin Sahîh’inde yer alır',
    not: 'İbn Kesîr’e göre Câbir’in o gün kızı yoktu, yalnız kız kardeşleri vardı; bu yüzden olay daha çok sûrenin sonundaki ayete (Nisâ 176) uyar.',
    ceviri: 'Peygamber (s.a.v.) ve Ebû Bekir, Benî Selime mahallesinde yürüyerek beni ziyarete geldiler. Peygamber beni kendimden geçmiş hâlde buldu. Su istedi, abdest aldı, sonra üzerime serpti; ayıldım. “Ey Allah’ın Resûlü, malım hakkında ne yapmamı buyurursun?” dedim. Bunun üzerine “Allah size çocuklarınız hakkında emrediyor” diye başlayan ayet indi.',
  }),
  'eski-miras-duzeni-buhari-4578': hadis('buhari-4578', {
    kaynak: 'buhari', numara: '4578', numaralandirma: 'Yaygın (Fethu’l-Bârî) numarası; metin Sultâniyye baskısından (c. 6, s. 44)', bolum: 'Tefsîr, Nisâ sûresi', ravi: 'İbn Abbas', sihhat: 'sahih', hukmuVeren: 'Buhârî’nin Sahîh’inde yer alır', not: 'İbn Abbas’ın kendi açıklamasıdır (mevkuf).',
    ceviri: 'Önceleri mal çocuğundu, anne babaya ise vasiyet yapılırdı. Allah bundan dilediğini kaldırdı: Erkeğe iki kadının payı kadar verdi; anne ve babanın her birine altıda bir ve üçte bir, kadına (eşe) sekizde bir ve dörtte bir, kocaya yarı ve dörtte bir belirledi.',
  }),
  'paylari-sahiplerine-buhari-6732': hadis('buhari-6732', {
    kaynak: 'buhari', numara: '6732', numaralandirma: 'Yaygın (Fethu’l-Bârî) numarası; metin Sultâniyye baskısından (c. 8, s. 150)', bolum: 'Ferâiz, “Çocuğun anne ve babasından mirası” bâbı', ravi: 'İbn Abbas', sihhat: 'sahih', hukmuVeren: 'Buhârî’nin Sahîh’inde yer alır',
    ceviri: 'Belirlenmiş payları sahiplerine verin; kalan, en yakın erkeğindir.',
  }),
  'kiz-torun-kiz-kardes-buhari-6736': hadis('buhari-6736', {
    kaynak: 'buhari', numara: '6736', numaralandirma: 'Yaygın (Fethu’l-Bârî) numarası; metin Sultâniyye baskısından (c. 8, s. 151)', bolum: 'Ferâiz, “Kızla birlikte oğul kızının mirası” bâbı', ravi: 'Hüzeyl b. Şurahbîl', sihhat: 'sahih', hukmuVeren: 'Buhârî’nin Sahîh’inde yer alır',
    ceviri: 'Ebû Mûsâ’ya kız, oğlun kızı ve kız kardeşin mirası soruldu. “Kıza yarı, kız kardeşe yarı. İbn Mes‘ûd’a da git, o da bana katılacaktır” dedi. İbn Mes‘ûd’a sorulup Ebû Mûsâ’nın sözü aktarılınca şöyle dedi: “Buna katılırsam sapıtmış olurum. Bu konuda Peygamber’in (s.a.v.) verdiği hükmü veririm: Kıza yarı, oğlun kızına üçte ikiyi tamamlamak üzere altıda bir, kalan kız kardeşe.” Ebû Mûsâ’ya dönüp bunu haber verdik. “Bu âlim aranızdayken bana sormayın” dedi.',
  }),
  'cocuklar-arasinda-adalet-buhari-2587': hadis('buhari-2587', {
    kaynak: 'buhari', numara: '2587', numaralandirma: 'Yaygın (Fethu’l-Bârî) numarası; metin Sultâniyye baskısından (c. 3, s. 158)', bolum: 'Hibe, “Hibede şahit tutma” bâbı', ravi: 'Nu‘mân b. Beşîr', sihhat: 'sahih', hukmuVeren: 'Buhârî’nin Sahîh’inde yer alır', digerKaynaklar: ['Buhârî 2586, 2650', 'Müslim 1623'],
    ceviri: 'Babam bana bir bağışta bulundu. Annem Amre bint Revâha “Resûlullah’ı (s.a.v.) şahit tutmadıkça razı olmam” dedi. Babam Resûlullah’a gidip durumu anlattı. Resûlullah “Öteki çocuklarına da bunun gibi verdin mi?” diye sordu. Babam “Hayır” deyince “Allah’tan sakının ve çocuklarınız arasında âdil davranın” buyurdu. Babam da dönüp bağışını geri aldı.',
  }),
};

// ---- Görselin örnekleri. Her tabloda paylar toplamı paydaya eşit olmalı (aşağıda denetlenir).
const k = (kim, pay, not) => ({ kim, cins: 'kadin', pay, ...(not ? { not } : {}) });
const e = (kim, pay, not) => ({ kim, cins: 'erkek', pay, ...(not ? { not } : {}) });
const durumlar = [
  { id: 'sad-kizlari', grup: 'fazla', etiket: 'Sa‘d’ın kızları', tablolar: [{ baslik: 'Geride iki kız, eş ve amca kaldı', payda: 24, paylar: [k('Birinci kız', 8), k('İkinci kız', 8), k('Ölenin eşi', 3), e('Kızların amcası', 5, 'kalanı alır')] }],
    sonuc: 'Malın hepsini amca almıştı. Hz. Peygamber payları geri verdirdi: kızların her biri amcadan fazla aldı.', kaynaklar: [kay('Tirmizî 2092', 'tirmizi-2092')] },
  { id: 'koca-kiz-kardes', grup: 'fazla', etiket: 'Kız, koca, erkek kardeş', tablolar: [{ baslik: 'Kadın öldü: kızı, kocası ve öz erkek kardeşi kaldı', payda: 4, paylar: [k('Kız', 2), e('Koca', 1), e('Erkek kardeş', 1, 'kalanı alır')] }],
    sonuc: 'Kız, iki erkeğin her birinin iki katını alır. Ölene en yakın olan odur.', kaynaklar: [kay('Bidâyetü’l-müctehid 4/125', 'bidaye-evlat'), kay('4/127', 'bidaye-esler'), kay('4/129', 'bidaye-kardesler')] },
  { id: 'baba-bir', grup: 'fazla', etiket: 'Kadın alır, erkek alamaz', tablolar: [
    { baslik: 'Kadın öldü: koca, anne, iki ana bir kardeş ve iki baba bir ERKEK kardeş kaldı', payda: 6, paylar: [e('Koca', 3), k('Anne', 1), { kim: 'İki ana bir kardeş (birlikte)', cins: 'karma', pay: 2 }, e('Baba bir erkek kardeşler', 0, 'onlara mal kalmaz')] },
    { baslik: 'Aynı aile, ama baba bir kardeşler iki KIZ', payda: 10, paylar: [e('Koca', 3), k('Anne', 1), { kim: 'İki ana bir kardeş (birlikte)', cins: 'karma', pay: 2 }, k('Baba bir kız kardeşler (birlikte)', 4)] }],
    sonuc: 'Erkekler “kalanı” alacaktı, kalan olmadı. Kızların ise belirli payı vardır; paylar toplamı malı aştığı için herkes orantılı eksiltilir (avl). İkinci paylaşıma İbn Abbas katılmaz.', kaynaklar: [kay('el-Muğnî 6/281', 'mugni-baba-bir-kiz'), kay('6/282', 'mugni-avl')] },
  { id: 'anne-baba', grup: 'esit', etiket: 'Anne ve baba', tablolar: [{ baslik: 'Geride anne, baba ve bir oğul kaldı', payda: 6, paylar: [k('Anne', 1), e('Baba', 1), e('Oğul', 4)] }],
    sonuc: 'Ölenin oğlu varsa anne ile baba eşittir: ikisi de altıda bir alır. Nisâ 11’de böyle geçer.', kaynaklar: [kay('Bidâyetü’l-müctehid 4/127', 'bidaye-anne-baba')] },
  { id: 'ana-bir', grup: 'esit', etiket: 'Ana bir kardeşler', tablolar: [{ baslik: 'Geride ana bir erkek ve kız kardeş ile amca kaldı', payda: 6, paylar: [e('Ana bir erkek kardeş', 1), k('Ana bir kız kardeş', 1), e('Amca', 4, 'kalanı alır')] }],
    sonuc: 'Anneleri aynı, babaları ayrı kardeşlerde erkeğin fazlası yoktur; üçte biri eşit bölüşürler. Nisâ 12’ye dayanır.', kaynaklar: [kay('el-İcmâ‘ s. 72', 'icma-ana-bir'), kay('el-Muğnî 6/282', 'mugni-ana-bir'), kay('Buhârî 6732', 'buhari-6732')] },
  { id: 'kiz-baba', grup: 'esit', etiket: 'Kız ve baba', tablolar: [{ baslik: 'Geride bir kız ve baba kaldı', payda: 6, paylar: [k('Kız', 3, 'yarı'), e('Baba', 3, 'altıda bir + kalan')] }],
    sonuc: 'Kız yarıyı alır. Baba önce altıda birini, sonra kalanı alır; toplamda ikisi eşitlenir.', kaynaklar: [kay('el-Muğnî 6/277', 'mugni-kiz-baba')] },
  { id: 'ogul-kiz', grup: 'az', etiket: 'Oğul ve kız', tablolar: [{ baslik: 'Geride bir oğul, bir kız kaldı', payda: 3, paylar: [e('Oğul', 2), k('Kız', 1)] }],
    sonuc: 'Erkek kardeş, kız kardeşinin iki katını alır. En sık konuşulan durum budur. Nisâ 11’e dayanır; görüş birliği vardır.', kaynaklar: [kay('İbnü’l-Münzir, el-İcmâ‘ s. 69', 'icma-evlat'), kay('Bidâyetü’l-müctehid 4/125', 'bidaye-evlat')] },
  { id: 'esler', grup: 'az', etiket: 'Karı ve koca', tablolar: [
    { baslik: 'Kadın öldü: kocası ve bir oğlu kaldı', payda: 4, paylar: [e('Koca', 1), e('Oğul', 3)] },
    { baslik: 'Erkek öldü: karısı ve bir oğlu kaldı', payda: 8, paylar: [k('Karı', 1), e('Oğul', 7)] }],
    sonuc: 'Çocuk varsa koca dörtte bir, karı sekizde bir alır. Çocuk yoksa pay yarıya ve dörtte bire çıkar; oran yine ikiye birdir. Nisâ 12’ye dayanır.', kaynaklar: [kay('Bidâyetü’l-müctehid 4/127', 'bidaye-esler'), kay('el-İcmâ‘ s. 71', 'icma-kari')] },
  { id: 'koca-anne-baba', grup: 'ihtilaf', etiket: 'Koca, anne, baba', tablolar: [
    { baslik: 'Çoğunluğun görüşü', payda: 6, paylar: [e('Koca', 3), k('Anne', 1, 'kalanın üçte biri'), e('Baba', 2)] },
    { baslik: 'İbn Abbas’ın görüşü', payda: 6, paylar: [e('Koca', 3), k('Anne', 2, 'bütün malın üçte biri'), e('Baba', 1)] }],
    sonuc: 'Aynı ayet, iki okuma. Çoğunluğa göre baba annenin iki katını, İbn Abbas’a göre anne babanın iki katını alır.', kaynaklar: [kay('Bidâyetü’l-müctehid 4/128', 'bidaye-garraveyn'), kay('el-Muğnî 6/279', 'mugni-ibn-abbas')] },
];
for (const d of durumlar) for (const t of d.tablolar) if (t.paylar.reduce((n, p) => n + p.pay, 0) !== t.payda) throw new Error('Pay toplamı tutmuyor: ' + d.id);

const konu = {
  baslik: 'Mirasta paylar neden farklı?',
  soru: 'Mirasta kadının ve erkeğin payı neden farklı?',
  bolum: 'sorular', durum: 'incelemede', sira: 12,
  kisaCevap: 'Câhiliye düzeninde mirası yetişkin erkekler alırdı; Kur’an kadına da kız çocuğuna da kesin pay verdi. Payı yalnız cinsiyet belirlemez; yakınlık ve kuşak da belirler: anne babayla eşit, kız amcasından fazla alabilir. Oğul ise kızın iki katını alır. Müfessirler bunu en çok geçim yüküyle açıklar: evin geçimi ve mehir erkeğin borcudur, kadının malı kendisinde kalır.',
  gorsel: { tur: 'ozel', bilesen: 'MirasPaylari', ad: 'Örneklerle miras payları', veri: {
    baslik: 'Kim kaldı, kime ne düşer?',
    aciklama: 'Bir aile seç, payları gör. Her örnekte borçların ve vasiyetin ödendiği, geride yalnız sayılan kişilerin kaldığı varsayılır.',
    gruplar: [{ id: 'fazla', ad: 'Kadın fazla' }, { id: 'esit', ad: 'Eşit' }, { id: 'az', ad: 'Erkek fazla' }, { id: 'ihtilaf', ad: 'Âlimler ayrılıyor' }],
    durumlar,
    not: 'Bunlar seçilmiş örneklerdir; gerçek hayatta ne kadar sık görüldüklerini göstermez. Kendi mirasın için bir uzmana danış.',
  } },
  dayanaklar: ['ayet', 'hadis', 'icma'],
  etiketler: ['miras', 'kadın', 'aile', 'adalet', 'nafaka'],
  terimler: ['feraiz', 'asabe', 'nafaka', 'avl', 'red', 'kelale'],
  ilgili: ['cok-eslilik', 'peygamberin-evlilikleri', 'mezhepler'],
  ayetler: [
    { ref: '4:7', asama: 'Hak tanındı', ozet: 'Erkeklerin de kadınların da mirasta payı olduğunu ilan eder.',
      aciklama: 'Önce ilke gelir: kadının da payı vardır, mal az da olsa çok da olsa. Saîd b. Cübeyr ve Katâde’ye göre müşrikler malı yetişkin erkeklere bırakır, kadınlara ve çocuklara hiçbir şey vermezdi. Ayet bu âdeti kaldırdı.', aciklamaAtiflari: a('ibn-kesir-4-7') },
    { ref: '4:11', asama: 'Çocuklar, anne, baba', ozet: 'Çocukların, annenin ve babanın paylarını belirler.',
      aciklama: 'Tek kız malın yarısını alır. Oğul ile kız birlikteyse oran ikiye birdir. Ölenin çocuğu varsa anneye de babaya da altıda bir verilir. Yani aynı ayette hem eşitlik hem ikiye bir vardır. Ayetin sonunda insanın, anne babasından mı çocuklarından mı daha çok yarar göreceğini bilemeyeceği hatırlatılır. İbn Kesîr bunu şöyle anlar: yarar ikisinden de umulur, bu yüzden ikisine de pay verilmiştir.',
      aciklamaAtiflari: a('bidaye-evlat', 'bidaye-anne-baba', 'ibn-kesir-nef'),
      inisOlayi: { metin: 'Sa‘d b. Rebî‘ Uhud’da şehit düşer; kardeşi bütün malını alır, iki kızına bir şey bırakmaz. Anneleri Hz. Peygamber’e gelir. Ayet inince kızlara üçte iki, anneye sekizde bir verilir; amcaya yalnız kalan düşer. Elmalılı’nın aktardığı rivayete göre İslam’da bu ayete göre paylaştırılan ilk miras budur. Buhârî’deki bir başka rivayette ise ayet, hasta yatan Câbir’in sorusu üzerine inmiştir.',
        not: 'İbn Kesîr, Câbir olayının sûrenin sonundaki ayete, Sa‘d’ın kızları olayının bu ayete daha uygun olduğunu söyler. Kurtubî de başka rivayetler sayar ve ayetin hepsine cevap olmasını uzak görmez.',
        hadisler: ['sad-kizlari-miras-tirmizi-2092', 'cabir-miras-sorusu-buhari-4577'], atiflar: a('elmalili-ilk-taksim', 'ibn-kesir-cabir', 'kurtubi-sebep') } },
    { ref: '4:12', asama: 'Eşler ve ana bir kardeşler', ozet: 'Karı ile kocanın ve ana bir kardeşlerin paylarını belirler.',
      aciklama: 'Çocuk yoksa koca yarıyı, karı dörtte biri alır; çocuk varsa dörtte bir ve sekizde bir. Ayetin ikinci yarısı, geride ne çocuğu ne babası kalan kişiyi anlatır. Âlimler buradaki kardeşlerin ana bir kardeşler olduğunda birleşir. Onlarda erkek ile kız eşittir.', aciklamaAtiflari: a('bidaye-esler', 'kurtubi-ana-bir', 'icma-ana-bir') },
    { ref: '4:176', asama: 'Öz ve baba bir kardeşler', ozet: 'Çocuğu olmayan kişinin öz ve baba bir kardeşlerinin payını belirler.',
      aciklama: 'Tek kız kardeş yarıyı, iki kız kardeş üçte ikiyi alır. Erkek ve kız kardeşler birlikteyse, çocuklarda olduğu gibi ikiye bir bölüşürler.', aciklamaAtiflari: a('bidaye-kiz-kardes') },
  ],
  adimlarBasligi: 'Delil: paylar nereden geliyor?',
  hukumAdimlari: [
    { dayanak: 'ayet', metin: 'Payların çoğu doğrudan Nisâ 11, 12 ve 176’da sayı olarak geçer: yarı, dörtte bir, sekizde bir, üçte iki, üçte bir, altıda bir. Oğul ile kız arasındaki ikiye bir oranı da ayetin kendi sözüdür; sonradan yapılmış bir yorum değildir.', atiflar: a('bidaye-evlat', 'bidaye-kiz-kardes') },
    { dayanak: 'hadis', metin: 'Belirli paylar verildikten sonra kalanın kime gideceğini hadis söyler: en yakın erkeğe. Bu kurala göre alan kişiye asabe denir. Asabe bazen çok alır, bazen de ona hiçbir şey kalmaz.', hadisler: ['paylari-sahiplerine-buhari-6732'], atiflar: a('mugni-baba-bir-erkek') },
    { dayanak: 'hadis', metin: 'Hz. Peygamber payları uygulamıştır. Kızın yanında oğlun kızı ve kız kardeş varsa üçü de pay alır.', hadisler: ['kiz-torun-kiz-kardes-buhari-6736'] },
    { dayanak: 'icma', metin: 'İbnü’l-Münzir ve İbn Rüşd, oğul ile kız arasındaki orana, eşlerin paylarına ve ana bir kardeşlerin eşitliğine dair görüş birliği aktarır.', atiflar: a('icma-evlat', 'icma-koca', 'icma-kari', 'icma-ana-bir') },
  ],
  hikmetler: [
    { baslik: 'Savaşana değil, yakına', metin: 'Eski düzende mirası savaşabilen alıyordu. İbn Kesîr’in İbn Abbas’tan aktardığına göre payları duyunca bazıları şaşırdı: “Kadına, kıza, küçük çocuğa mı verilecek? Hiçbiri savaşmaz, ganimet getirmez!” Yeni ölçü güç değil, akrabalık bağı oldu. Bugün “neden yarım?” diye sorulan ayet, ilk duyanların bir kısmına “neden kadına da?” diye sordurmuştu.', hadisler: ['eski-miras-duzeni-buhari-4578'], atiflar: a('ibn-kesir-itiraz', 'kurtubi-sebep') },
    { baslik: 'Alacağın kadar, yükün kadar', metin: P('Müfessirlerin en çok andığı sebep geçim yüküdür. İbn Kesîr, erkeğin aileyi geçindirme, çalışıp kazanma ve bunun zahmetine katlanma ihtiyacından söz eder. Râzî daha kısa söyler: kadının harcaması azdır, çünkü ona kocası harcar; kimin gideri çoksa mala o daha çok muhtaçtır.', 'Bu yük bir nezaket değil, hukuki borçtur. İbn Kudâme, kadının geçiminin kocaya vacip olduğunu Kitap, sünnet ve icma ile temellendirir. İbnü’l-Münzir de malı olmayan küçük çocukların geçiminin babaya ait olduğunda görüş birliği aktarır. Elmalılı, kadının payının yarım olmasını özellikle erkeğin mehir ve nafaka ödemesine bağlar; kadının malının ise kendisine kalması gerektiğini yazar.'), atiflar: a('ibn-kesir-4-11', 'razi-nafaka', 'mugni-nafaka', 'icma-cocuk-nafaka', 'elmalili-4-34', 'elmalili-mal') },
  ],
  itirazlar: [
    { itiraz: 'Bugün kadın da çalışıyor, evi birlikte geçindiriyor, hatta bazen tek başına. Gerekçe geçim yüküyse artık yok. O hâlde ikiye bir neden sürsün?',
      cevap: P('Fıkıhta yük bugün de erkektedir: kadın zengin bile olsa evin geçimi kocanın borcudur. Kadın katkı yapıyorsa kendi rızasıyla yapıyordur. Pay ile yük bir bütündür; erkek payını alıp yükünü bırakırsa haksızlık eder. Elmalılı, görevini yapmayan ve kadının malına göz diken erkeği sert biçimde eleştirir.', 'Eşit bölüşmenin yolu da açıktır. Diyanet’in 2024 tarihli hutbesine göre mirasçılar, karşılıklı rızayla malı diledikleri gibi, dolayısıyla eşit de bölüşebilir. Anne baba da hayattayken bağış yapabilir; Din İşleri Yüksek Kurulu’na göre bunda esas olan eşit davranmaktır.', 'Anlattığın durum gerçektir. Nafakasını hiç görmeyen, kardeşine de kendisi bakan bir kadına “senin yükün az” demek doğru olmaz. Fakat hüküm açık ayete dayanır; Nisâ 11 gerekçe olarak nafakayı anmaz. Bu yüzden klasik fıkıhta, hikmetin bir olayda görünmemesi hükmü kaldırmaz.', 'Cevabın sınırı: rıza herkesin iyi niyetine bağlıdır, haksızlığa uğrayan kadını kendiliğinden korumaz; bazı Müslümanlar bu yüzden yasada eşitlik ister (Tunus örneği Derin katmanda).'),
      hadisler: ['cocuklar-arasinda-adalet-buhari-2587'], atiflar: a('mugni-nafaka-zengin', 'elmalili-gorev', 'hutbe-riza', 'diyk-bagis', 'diyk-ikili-birli') },
    { itiraz: '“Kadının eşit ya da fazla aldığı otuzdan çok durum var, az aldığı yalnız dört” deniyor. Bu bir göz boyama değil mi?',
      cevap: P('Örnekler gerçektir; bir kısmını yukarıda tek tek gösterdik. Gösterdikleri şey de sağlamdır: cinsiyet tek ölçü değildir. Kur’an bazı yerlerde kadınla erkeği eşit tutar, yakın olan kadını uzak erkeğin önüne koyar.', 'Sayım, Salâhuddin Sultan’ın çalışmasına dayanır ve çok paylaşılır. Ona yaslanmıyoruz, çünkü itirazın haklı bir yanı var: durum saymak, sıklık ölçmek değildir. Geride hem oğul hem kız bırakmak sıradan bir durumdur ve orada pay ikiye birdir. Kadının fazla aldığı örneklerde de kadın çoğu kez daha yakın akrabadır; kız ile amca aynı derecede değildir.', 'Cevabın sınırı: aynı derecedeki oğul ile kızda, karı ile kocada oran ikiye birdir; örnekler “hiç fark yok” demek değildir.'),
      atiflar: a('sultan-sayim', 'bidaye-evlat', 'bidaye-anne-baba') },
    { itiraz: 'Bazı ailelerde payları toplayınca bütünü aşıyor. Kur’an’da hesap hatası mı var?',
      cevap: P('Hayır. Ayetler her mirasçının payını ayrı ayrı bildirir; hepsi bir araya geldiğinde nasıl davranılacağını tek tek saymaz. Bu durum daha Hz. Ömer döneminde fark edilmiş ve çözülmüştür.', 'Çoğunluk payları orantılı olarak azaltır; buna avl denir. İbn Kudâme bunu, malı borcuna yetmeyen kişinin alacaklılarına benzetir: hepsinin hakkı gerçektir, eldeki mal aralarında oranla bölünür. İbn Abbas ise bazı mirasçılara öncelik verir ve bunu çarpıcı bir sözle savunur: kum tanelerini sayan Allah, bir malda iki yarı ve bir üçte bir koymuş olamaz. İbn Kudâme kendi devrinde İbn Abbas’ın görüşünü savunan kimse bilmediğini yazar. Her iki yol da burada çelişki değil, uygulama sorunu görür.', 'Cevabın sınırı: avl ayette açıkça yazılı değildir, sahâbe içtihadıdır.'),
      atiflar: a('mugni-ilk-avl', 'mugni-mubahele', 'mugni-avl', 'bidaye-avl', 'mugni-avl-ittifak') },
  ],
  bolumler: [
    { baslik: 'Kadın her zaman yarım mı alır?', metin: P('Hayır. Üç şeye bakılır: ölene ne kadar yakın olduğu, hangi kuşaktan olduğu, yanında başka kimlerin bulunduğu. Aynı kişi bir ailede yarıyı, başka bir ailede altıda biri alabilir.', 'Eşitlik örnekleri: oğlu olan kişinin annesi ve babası, ana bir kardeşler. Kadının fazla aldığı örnekler: Sa‘d’ın kızlarından her biri amcalarından çok almıştır; geride kızı, kocası ve erkek kardeşi kalan kadının malının yarısı kızınındır. Bir adım daha: koca, anne ve ana bir kardeşlerle birlikte iki baba bir erkek kardeş kalırsa onlara bir şey düşmez; yerlerinde iki baba bir kız kardeş olsaydı payları olurdu.'), ayetler: ['4:11', '4:12'], hadisler: ['sad-kizlari-miras-tirmizi-2092'], atiflar: a('bidaye-anne-baba', 'icma-ana-bir', 'mugni-kiz-baba', 'mugni-baba-bir-erkek', 'mugni-baba-bir-kiz') },
    { baslik: 'Asıl yara: hiç verilmeyen pay', metin: P('Bugün pek çok kadının derdi payın yarım olması değil, hiç gelmemesidir. Diyanet’in hutbesi kız çocuklarına hakkını tam vermemeyi, evlendikleri için mirastan mahrum bırakmayı “zulüm” diye niteler. Kadına payını vermemek, dinin verdiği hakkı çiğnemektir.', 'Bir hukuk dergisinin aktardığı araştırmaya göre Mısır’ın Sohag ve Kına illerinde kadınların yüzde 95,5’i hakkı olan mirası alamıyor.'), atiflar: a('hutbe-kiz', 'misir-oran') },
    { baslik: 'Mısır’daki oran hakkında', katman: 'derin', metin: 'Yüzde 95,5 oranı Sohag ve Kına illeri içindir. Araştırmanın aslını görmedik; oran bir hukuk dergisinin aktarımıdır ve başka yerlere genellenemez.', atiflar: a('misir-oran') },
    { baslik: 'Tunus’taki eşitlik tartışması', katman: 'derin', metin: 'Bazı Müslümanlar mirasta eşitliğin yasayla sağlanmasını ister. Tunus’ta 2018’de böyle bir tasarı önerildi; isteyene eski düzeni seçme hakkı da tanınacaktı. Nahda partisi tasarıya Kur’an’a aykırı bularak karşı çıktı.', atiflar: a('hrw-tunus') },
    { baslik: 'Aynı ayet, iki hesap: koca, anne, baba', katman: 'derin', metin: P('Ayet, ölenin çocuğu yoksa anneye üçte bir verir. Peki yanında koca da varsa? Hz. Ömer, Zeyd b. Sâbit ve çoğunluk, önce kocanın yarısını ayırır, annenin üçte birini kalandan hesaplar. İbn Abbas ise üçte biri bütün maldan verir; gerekçesi ayetin sözüdür.', 'Kurtubî çoğunluğun hesabını, baba annenin gerisine düşmediği için daha âdil bulur. İbn Kudâme ilginç bir itirafta bulunur: sahâbe bunun aksinde birleşmiş olmasaydı delil İbn Abbas’ın yanında olurdu.'), atiflar: a('mugni-umer', 'mugni-ibn-abbas', 'mugni-huccet', 'kurtubi-zeyd') },
    { baslik: 'Bağış ve vasiyet', katman: 'derin', metin: P('Miras ancak ölümle başlar. Hayattayken yapılan bağışta Din İşleri Yüksek Kurulu’na göre esas olan, çocuklara eşit davranmaktır; hastalık veya ihtiyaç gibi haklı bir sebep farklı davranmaya izin verebilir. İbn Kudâme ise bağışın da mirastaki gibi ikiye bir yapılmasını tercih eder; bunu mehir ve nafaka yüküyle açıklar.', 'Mirasçıya ayrıca vasiyet yapılamayacağında ise görüş birliği aktarılır; öteki mirasçılar kabul ederse olur.'), hadisler: ['cocuklar-arasinda-adalet-buhari-2587'], atiflar: a('diyk-bagis', 'mugni-hibe', 'mugni-hibe-gerekce', 'icma-varise-vasiyet') },
    { baslik: 'Eski kitaplardaki başka gerekçeler', katman: 'derin', metin: 'Eski kitaplarda başka açıklamalar da vardır. Râzî, nafakanın yanında erkeğin yaratılışça ve akılca üstün olduğunu, kadının malı kötüye kullanacağını da sebep gösterir. Bunlar ayette geçmez; müfessirin kendi çağının kanaatleridir. Nafaka açıklaması bunlara muhtaç değildir. Aynı Râzî şunu da yazar: ayet, erkeğe “iki kat almak sana yeter, kadını büsbütün mahrum etmeye kalkma” demiş olur.', atiflar: a('razi-akil', 'razi-kefa') },
    { baslik: 'Türkiye’de yasa ne diyor?', katman: 'derin', metin: 'Türk Medenî Kanunu’na göre çocuklar eşit mirasçıdır; sağ kalan eş, çocuklarla birlikteyse dörtte bir alır. Yani yasadaki paylar bu sayfada anlatılan dinî paylardan farklıdır. Din İşleri Yüksek Kurulu ise dinî hükmün erkek ve kız çocuklar arasında ikiye bir olduğunu belirtir. Somut bir miras için hem bir hukukçuya hem müftülüğe danışmak en doğrusudur.', atiflar: a('tmk-495', 'tmk-499', 'diyk-ikili-birli') },
  ],
  tefsirler: [
    { mufessir: 'İbn Kesîr (ö. h. 774) · Tefsîru’l-Kur’âni’l-azîm', ozet: 'Câhiliyede bütün mirasın erkeklere kaldığını, ayetin kadınla erkeği miras hakkının aslında eşitlediğini, miktarda ise ayırdığını söyler. Farkı erkeğin geçim yüküne bağlar.', atiflar: a('ibn-kesir-4-11') },
    { mufessir: 'Fahreddin er-Râzî (ö. h. 606) · Mefâtîhu’l-gayb', ozet: 'Soruyu açıkça sorar: kadın daha güçsüzse payı daha çok, en azından eşit olması gerekmez miydi? İlk cevabı gider farkıdır; ardından bugün savunulması güç başka gerekçeler de ekler.', atiflar: a('razi-nafaka', 'razi-akil') },
    { mufessir: 'Kurtubî (ö. h. 671) · el-Câmi‘ li-ahkâmi’l-Kur’ân', ozet: 'İniş sebebi rivayetlerini sıralar. Bir görüşe göre câhiliyede yalnız savaşanlar mirasçı olurdu; ayet küçüğün de büyüğün de payı olduğunu bildirdi.', atiflar: a('kurtubi-sebep') },
    { mufessir: 'Elmalılı Muhammed Hamdi Yazır (ö. 1942) · Hak Dini Kur’an Dili', ozet: 'Bu sorunun kendi zamanında da zihinleri meşgul ettiğini yazar. Aile geçiminin erkeğe yüklendiğini, gelir ile giderin orantılı olması gerektiğini söyler.', atiflar: a('elmalili-soru', 'elmalili-nafaka') },
  ],
  gorusAyriligi: { metin: 'Ayette sayıyla geçen paylarda dört mezhep birleşir. Ayrılık, ayetin açıkça söylemediği yerlerdedir. İkisi öne çıkar. Birincisi: paylar dağıtıldıktan sonra mal artar ve kalanı alacak erkek akraba bulunmazsa artan kime gider? Pay sahiplerine geri verilmesine red denir; eşler bunun dışında tutulur. İkincisi: koca, anne ve ana bir kardeşler malı bitirirse öz kardeşler onların üçte birine ortak olur mu?', atiflar: a('bidaye-red', 'bidaye-red-karsi', 'bidaye-musterek', 'bidaye-musterek-karsi') },
  mezhepler: [
    { mezhep: 'hanefi', gorus: 'Artan mal, eşler dışındaki pay sahiplerine oranla geri verilir. Öz kardeşler ana bir kardeşlerin payına ortak edilmez.', atiflar: a('mugni-red-ebu-hanife', 'bidaye-musterek-karsi') },
    { mezhep: 'maliki', gorus: 'Artan mal hazineye (beytülmâl) kalır. Öz kardeşler, ana bir kardeşlerin üçte birine ortak olur.', atiflar: a('bidaye-red-karsi', 'bidaye-musterek') },
    { mezhep: 'safii', gorus: 'Mezhebin aslında artan mal hazineye kalır. Nevevî, sonraki âlimlerin hazine düzgün işlemiyorsa eşler dışındaki pay sahiplerine geri verileceğine fetva verdiğini yazar. Öz kardeşler ortak edilir.', atiflar: a('minhac-red', 'bidaye-musterek') },
    { mezhep: 'hanbeli', gorus: 'Artan mal pay sahiplerine geri verilir. Öz kardeşler ortak edilmez; belirli paylar malı bitirmişse onlara bir şey kalmaz.', atiflar: a('mugni-red-hanbeli', 'mugni-bidaye-musterek-ahmed') },
  ],
};
const NOT = '# Bu içerik İNCELEMEDEDİR. Kaynaklarıyla karşılaştırılıp onaylanmadan "durum: onayli" yapılmamalıdır.\n';
const dosyalar = { 'src/content/konular/miras.md': `---\n${NOT}${yaz(konu)}\n---\n` };
const yenile = process.argv.includes('--yenile'); // yalnız bu konunun kendi dosyalarını yeniden yazar
for (const [id, x] of Object.entries(kaynaklar)) { const y = `src/content/kaynaklar/${id}.yaml`; if (yenile || !existsSync(join(KOK, y))) dosyalar[y] = yaz(x) + '\n'; }
for (const [id, h] of Object.entries(hadisler)) { const y = `src/content/hadisler/${id}.yaml`; if (yenile || !existsSync(join(KOK, y))) dosyalar[y] = NOT + yaz(h) + '\n'; }
console.log('Özet kelime:', konu.kisaCevap.split(/\s+/).length);
dosyalariYaz(KOK, dosyalar);
