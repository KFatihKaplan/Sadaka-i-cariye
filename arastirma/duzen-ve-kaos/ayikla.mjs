// İndirilen sayfalardan (indirilen/*.txt) alıntıları kopyalayıp alintilar.json'a yazar.
// Başlangıç ve bitiş ifadeleri yalnız YER BULMAK içindir; kaydedilen metin sayfadan aynen kopyalanır.
// Arama harekesizdir; çıktı özgün metindir. Çalıştırmak için: node arastirma/duzen-ve-kaos/ayikla.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const B = dirname(fileURLToPath(import.meta.url));
const HAREKE = /[\u064B-\u0652\u0670]/;
function kes(dosya, bas, son) {
  const s = readFileSync(join(B, 'indirilen', dosya), 'utf8').replace(/\n~~/g, ' ').replace(/ ?PageV\d+P\d+/g, '').replace(/&mdash;/g, '—').replace(/\s+/g, ' ');
  let duz = ''; const harita = [];
  for (let i = 0; i < s.length; i++) if (!HAREKE.test(s[i])) { duz += s[i]; harita.push(i); }
  const i = duz.indexOf(bas);
  const j = i < 0 ? -1 : duz.indexOf(son, i);
  if (j < 0) throw new Error(`${dosya}: "${i < 0 ? bas : son}" bulunamadı`);
  return s.slice(harita[i], harita[j + son.length] ?? s.length).trim();
}
const OPENITI = 'https://github.com/OpenITI/0600AH/blob/master/data/0595IbnRushdHafid/0595IbnRushdHafid.TahafudTahafud/0595IbnRushdHafid.TahafudTahafud.DARE00025-ara1';
const VS49 = 'https://ar.wikisource.org/wiki/%D8%AF%D8%B1%D8%A1_%D8%AA%D8%B9%D8%A7%D8%B1%D8%B6_%D8%A7%D9%84%D8%B9%D9%82%D9%84_%D9%88%D8%A7%D9%84%D9%86%D9%82%D9%84/49';
const T = [
  ['razi-ilim', 'razi', 'c. 30, s. 582', 'https://shamela.ws/book/23635/5657', 'sh-23635-5657.txt', 'اعلم أن وجه الاستدلال', 'محكمة متقنة', "Göklerin muhkem ve düzenli yaratıldığını duyular gösterir; işi böyle olan her fail bilendir; öyleyse Allah her şeyi bilir."],
  ['razi-kaffal', 'razi', 'c. 30, s. 582', 'https://shamela.ws/book/23635/5657', 'sh-23635-5657.txt', 'قال القفال', 'لم يخلقها عبثا', "Kaffâl: Mana, yaratılışın Yapan'ın hikmetine delaletinde bir uyumsuzluk görmezsin de olabilir; O bunu boşuna yaratmadı."],
  ['razi-tefavut', 'razi', 'c. 30, s. 581', 'https://shamela.ws/book/23635/5656', 'sh-23635-5656.txt', 'حقيقة التفاوت', 'ولا يلائمه', 'Tefâvüt, parçalar arasında uyum bulunmamasıdır.'],
  ['kurtubi-tefavut', 'kurtubi', 'c. 18, s. 208', 'https://shamela.ws/book/20855/6784', 'sh-20855-6784.txt', 'والمعنى: ما ترى', 'من عيب', 'Eğrilik, çelişki, uyumsuzluk göremezsin; yaratılış, şekilleri ve nitelikleri farklı olsa da düzgündür ve yaratanını gösterir.'],
  ['kurtubi-yasin', 'kurtubi', 'c. 15, s. 32', 'https://shamela.ws/book/20855/5573', 'sh-20855-5573.txt', 'أي لكل واحد منهما سلطان', 'ما دبر من ذلك', 'Güneşle ayın her birinin kendi alanı vardır; Allah bu düzeni bozuncaya kadar biri diğerine girmez.'],
  ['kurtubi-maslahat', 'kurtubi', 'c. 15, s. 33', 'https://shamela.ws/book/20855/5574', 'sh-20855-5574.txt', 'وإنما هذا التعاقب', 'والنهار للتصرف', 'Gece ile gündüzün ardışması kulların yararları içindir: yılların sayısını bilmek, gece dinlenmek, gündüz çalışmak.'],
  ['ibnkesir-tefekkur', 'ibn-kesir', 'c. 2, s. 184', 'https://shamela.ws/book/8473/967', 'sh-8473-967.txt', 'أي: يفهمون ما فيهما', 'واختياره ورحمته', "Göklerde ve yerde Yaratan'ın büyüklüğünü, kudretini, ilmini, hikmetini gösteren hikmetleri anlarlar."],
  ['gazali-kudret', 'el-iktisad', 's. 51', 'https://shamela.ws/book/9217/43', 'iq-43.txt', 'ندعي أن محدث العالم قادر', 'فلا يسع جحده', 'Âlem muhkem, düzenli bir fiildir; her muhkem fiil kudretli bir failden çıkar.'],
  ['gazali-yazi', 'el-iktisad', 's. 60', 'https://shamela.ws/book/9217/52', 'iq-52.txt', 'فإن من رأى خطوطا', 'سفيها في استرابته', 'Düzgün yazılar gören, yazanın yazı bildiğinden şüphe ederse bu şüphesi akılsızlık olur.'],
  ['gazali-sebep', 'tehafutul-felasife', 's. 237 (17. mesele)', 'https://shamela.ws/book/11055/145', 'tah-145.txt', 'الاقتران بين ما يعتقد في العادة سببا وما يعتقد مسببا ليس ضروريا عندنا', 'ليس ضروريا عندنا', 'Âdette sebep ve sonuç sanılanların birlikteliği bize göre zorunlu değildir.'],
  ['gazali-takdir', 'tehafutul-felasife', 's. 237 (17. mesele)', 'https://shamela.ws/book/11055/145', 'tah-145.txt', 'وإن اقترانها لما سبق', 'غير قابل للفرق', "Birliktelik, Allah'ın önceden takdiriyle onları ardışık yaratmasındandır; kendiliğinden zorunlu olduğundan değil."],
  ['gazali-fail', 'tehafutul-felasife', 's. 238 (17. mesele)', 'https://shamela.ws/book/11055/146', 'tah-146.txt', 'فاعل الاحتراق بخلق السواد', 'فلا فعل لها', 'Yanmayı yapan Allah\'tır (melekler aracılığıyla ya da aracısız); ateş cansızdır, fiili yoktur.'],
  ['ibnrusd-sebep', 'tehafutut-tehafut', 's. 521-522', OPENITI, 'tt.txt', 'مثل ما يقولون ان الاتقان', 'فقد رفع العقل', 'Akıl, varlıkları sebepleriyle kavramaktır; sebepleri kaldıran aklı kaldırır.'],
  ['ibnrusd-inayet', 'der-u-tearuz', "İbn Rüşd'ün el-Keşf'inden nakil (Vikikaynak, bölüm 49)", VS49, 'dar49.txt', 'أما الطريق الأولى فتبنى على أصلين', 'بالاتفاق', "İnâyet delili iki esasa dayanır: varlıklar insanın varlığına uygundur; bu uygunluk, bunu kasteden ve dileyen bir failden olmak zorundadır, tesadüfle olamaz."],
  ['ibnrusd-iki-yol', 'der-u-tearuz', "İbn Rüşd'ün el-Keşf'inden nakil (Vikikaynak, bölüm 49)", VS49, 'dar49.txt', 'الطرق الشرعية التي نبه', 'دليل الاختراع', "Kitab'ın gösterdiği yollar iki türdür: inâyet delili ve ihtirâ delili."],
  // Bilim ve felsefe (İngilizce kısa alıntılar)
  ['kaos-determinizm', 'bishop-chaos', '§1.1.1', 'https://plato.stanford.edu/entries/chaos/', 'sep-chaos.txt', 'Although some popularized discussions', 'determinism with predictability.', 'Kaotik davranış her zaman belirlenimcidir; karışıklık belirlenimciliği öngörülebilirlikle bir tutmaktan doğar.', 'en'],
  ['kaos-lorenz', 'bishop-chaos', '§1.2', 'https://plato.stanford.edu/entries/chaos/', 'sep-chaos.txt', 'His pioneering work demonstrated', 'initial conditions.', 'Lorenz, bir hava modelinin başlangıçtaki küçük değişikliklere aşırı duyarlı olabildiğini gösterdi.', 'en'],
  ['sarkac', 'shinbrot-1992', 's. 491-499, özet', 'https://doi.org/10.1119/1.16860', 'dp-ozet.txt', 'For typical initial conditions', 'expected for a chaotic system.', 'Belirsizlik üstel büyür; üs 7,5±1,5 (1/s), benzetimde 7,9±0,4.', 'en'],
  ['laskar-ongoru', 'laskar-2013', 'özet', 'https://arxiv.org/abs/1209.5996', 'laskar.txt', 'we know now that the motion of the planets', 'tens of millions of years.', 'Gezegenlerin hareketi kaotiktir; birkaç on milyon yıldan ötesi kesin öngörülemez.', 'en'],
  ['laskar-yuzde', 'laskar-gastineau-2009', 's. 817-819, özet', 'https://www.nature.com/articles/nature08096', 'las.txt', 'In a set of 2,501 orbits', 'with Venus or the Sun.', '5 milyar yıllık 2.501 benzetimin %1\'inde Merkür\'ün yörüngesi çarpışmaya izin verecek kadar basıklaşıyor.', 'en'],
  ['alfa-oklo', 'davis-hamdan-2015', 'özet', 'https://arxiv.org/abs/1510.00856', 'laskar.txt', 'we conclude that the relative change', 'parts per billion.', 'Oklo\'dan bu yana α\'daki göreli değişim milyarda ~10\'dan küçük.', 'en'],
  ['alfa-subaru', 'murphy-cooksey-2017', 'özet', 'https://arxiv.org/abs/1708.00014', 'webb.txt', 'Previous, large samples', 'from multiple telescopes.', 'Eski örneklemler büyük olasılıkla dalga boyu ayarındaki bozulmadan etkilenmişti.', 'en'],
  ['alfa-subaru-sonuc', 'murphy-cooksey-2017', 'özet', 'https://arxiv.org/abs/1708.00014', 'webb.txt', 'A blinded analysis', 'per million', 'Altı soğurma sisteminde değişim kanıtı yok.', 'en'],
  ['alfa-webb', 'webb-2011', 'özet', 'https://arxiv.org/abs/1008.3907', 'laskar.txt', 'Although the pattern could be due', '4.2-sigma level', 'Veriler 4,2 sigma düzeyinde uzaysal bir çift kutba uyuyor; ama fark edilmemiş bir hatadan da kaynaklanabilir.', 'en'],
  ['alfa-2020', 'wilczynska-2020', 'özet', 'https://arxiv.org/abs/2003.07627', 'laskar.txt', 'we find no evidence for a temporal change', '3.7 sigma level.', 'Zamanla değişim kanıtı yok; uzaysal değişim modeli 3,7 sigma ile sınırda tercih ediliyor.', 'en'],
  ['hume-benzerlik', 'hume-diyaloglar', 'V. bölüm', 'https://www.gutenberg.org/ebooks/4583', 'hume.txt', 'Many worlds might have been botched', 'art of world-making.', 'Bu düzen bulunana kadar nice dünya acemice denenmiş olabilir.', 'en'],
  ['hume-birlik', 'hume-diyaloglar', 'V. bölüm', 'https://www.gutenberg.org/ebooks/4583', 'hume.txt', 'why may not several deities', 'framing a world?', 'Neden bir dünyayı birkaç ilah birlikte yapmış olmasın?', 'en'],
  ['hume-kusur', 'hume-diyaloglar', 'XI. bölüm', 'https://www.gutenberg.org/ebooks/4583', 'hume.txt', 'the inaccurate workmanship', 'machine of nature.', 'Doğa makinesinin parçalarının işçiliği kusurludur.', 'en'],
  ['hume-duzen', 'hume-diyaloglar', 'II. bölüm', 'https://www.gutenberg.org/ebooks/4583', 'hume.txt', 'matter may contain the source', 'as well as mind does;', 'Madde de düzenin kaynağını kendi içinde taşıyor olabilir.', 'en'],
  ['sep-evrim', 'sep-teleolojik', '§3', 'https://plato.stanford.edu/entries/teleological-arguments/', 'sep-teleo.txt', 'design arguments depending upon specific biological gaps', 'perhaps fatally.', 'Biyolojideki boşluklara dayanan tasarım delilleri evrimle zayıflamıştır.', 'en'],
  ['sep-yasa', 'sep-teleolojik', '§4.2', 'https://plato.stanford.edu/entries/teleological-arguments/', 'sep-teleo.txt', 'If laws are primitive, nothing about them', 'less regular than more.', 'Yasalar “öyledir” denip bırakılırsa düzenliliğin neden var olduğu açıklanmış olmaz (Hildebrand ve Metcalf).', 'en'],
  ['sep-irade', 'sep-teleolojik', '§4.2', 'https://plato.stanford.edu/entries/teleological-arguments/', 'sep-teleo.txt', 'Since regularities are far more likely', 'its leading competitors.', 'Düzenlilik, ilahî irade açıklamasında rakiplerine göre çok daha beklenir bir şeydir; Hildebrand ve Metcalf bu açıklamanın ilk bakışta daha güçlü olduğu sonucuna varır.', 'en'],
  ['sep-ince-ayar', 'sep-ince-ayar', '§2', 'https://plato.stanford.edu/entries/fine-tuning/', 'sep-fine.txt', 'It is controversial, however, whether this idea', 'account of probability.', 'Bu olasılık fikrinin tutarlı biçimde kurulup kurulamayacağı tartışmalıdır.', 'en'],
  ['sep-kumar', 'sep-ince-ayar', '§4.3', 'https://plato.stanford.edu/entries/fine-tuning/', 'sep-fine.txt', "The inverse gambler's fallacy, identified", 'less remarkable outcomes.', 'Ters kumarbaz yanılgısı: çarpıcı bir sonuçtan çok sayıda deneme yapıldığını çıkarmak.', 'en'],
];
// Crossref özetindeki HTML işaretleri temizlenir.
const oz = JSON.parse(readFileSync(join(B, 'indirilen/dp.json'), 'utf8')).message.abstract.replace(/<[^>]+>/g, '');
writeFileSync(join(B, 'indirilen/dp-ozet.txt'), oz);
const kayitlar = T.map(([id, eser, yer, url, dosya, bas, son, turkce_aktarim, dil = 'ar']) => ({ id, eser, yer, url, dil, ozgun_metin: kes(dosya, bas, son), turkce_aktarim, dogrulama: `indirilen/${dosya} sayfasından betikle kopyalandı`, notlar: id.startsWith('ibnrusd-i') ? "İkinci elden: el-Keşf'in kendisi değil, İbn Teymiyye'nin aktardığı metin açıldı." : '' }));
const bulunamayanlar = [
  { ne: 'TDV İslâm Ansiklopedisi nizam/isbât-ı vâcib/âdetullah maddeleri', neden: 'Site 403 döndürdü; içeriği görülmediği için kullanılmadı.' },
  { ne: "İbn Rüşd'ün el-Keşf an menâhici'l-edille metni (kendi baskısı)", neden: "Açık bir nüsha bulunamadı; İbn Teymiyye'nin alıntısı kullanıldı." },
  { ne: 'Lorenz 1963 makalesinin yayıncı sayfası', neden: '403; makaleye Stanford Felsefe Ansiklopedisi üzerinden değinildi.' },
];
writeFileSync(join(B, 'alintilar.json'), JSON.stringify({ kayitlar, bulunamayanlar }, null, 2));
for (const k of kayitlar) console.log(`${k.id} [${k.ozgun_metin.length}] ${k.ozgun_metin}`);
