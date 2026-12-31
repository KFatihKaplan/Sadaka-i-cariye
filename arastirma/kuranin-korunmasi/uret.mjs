// KUR'AN'IN KORUNMASI KONUSUNU ÜRETEN BETİK
// Türkçe metin burada yazılıdır; özgün alıntı, yer ve adresler araştırma JSON'larından kopyalanır:
// alintilar.json ve hadisler.json (topla.mjs üretir), nushalar.json (erken Kur'an nüshaları),
// diger-metinler.json (başka eski metinlerle karşılaştırma).
// Çalıştırmak için: node arastirma/kuranin-korunmasi/uret.mjs --yaz
// DİKKAT: konu dosyasının ve bu konunun hadis dosyalarının üzerine yazar; elle düzeltmeden sonra çalıştırma.
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { dosyalariYaz, temizle, yamlYaz as yaz } from '../../scripts/lib/icerik-yaz.mjs';

const BURASI = dirname(fileURLToPath(import.meta.url));
const KOK = join(BURASI, '..', '..');
const oku = (ad) => JSON.parse(readFileSync(join(BURASI, ad), 'utf8')).kayitlar;
const alintilar = oku('alintilar.json'), hadisKayitlari = oku('hadisler.json');
const yeniKayitlar = [...oku('nushalar.json'), ...oku('diger-metinler.json')];
const bul = (liste, id) => liste.find((k) => k.id === id) ?? (() => { throw new Error('Araştırma kaydı yok: ' + id); })();

// nushalar.json ve diger-metinler.json kayıtlarında "eser" tam künyedir; kaynak kimliği ve "yer" buradan çıkarılır.
// (Kural: [eser başlangıcı, kaynak kimliği, yer(k) → metin]. Yer verilmezse kaydın kendi "yer" alanı kullanılır.)
const tirnakli = (k, son) => k.eser.match(new RegExp('“.+”(?=' + son + ')'))?.[0];
const KAYNAK_KURALLARI = [
  [/^Corpus Coranicum/, 'corpus-coranicum', (k) => tirnakli(k, ' katalog kaydı') + ' katalog kaydı'],
  [/^Michael Josef Marx/, 'marx-jocham-2019'],
  [/^Islamic Awareness, “Radiocarbon \(Carbon-14\)/, 'islamic-awareness-karbon'],
  [/^Islamic Awareness/, 'islamic-awareness-yazmalar', (k) => tirnakli(k, ' \\(web sayfası') + ', ' + k.yer],
  [/^Sebahattin Erdoğan/, 'erdogan-hikem-2026'],
  [/^Ahmed Shaker/, 'shaker-iqsa-2017'],
  [/^British Library, Archives/, 'bl-or-2165'],
  [/^Casey Dué, “An Introduction/, 'due-homer-papirusleri'],
  [/^Casey Dué \(ed\.\)/, 'due-venetus-a-2009'],
  [/^Holger Strutwolf/, 'strutwolf-wibilex-2024'],
  [/^West Semitic Research Project/, 'usc-leningrad-kodeksi'],
  [/^Encyclopaedia Britannica, /, 'britannica', (k) => k.eser.replace('Encyclopaedia Britannica, ', '') + ' maddesi, ' + k.yer],
  [/^Ana José García Villena/, 'garcia-villena-2006'],
  [/^Dickinson College Commentaries/, 'dcc-caesar'],
  [/^Jean Kellens/, 'kellens-avesta'],
  [/^UNESCO Memory of the World/, 'unesco-rigveda'],
  [/^Nicolai Sinai, .+Part II”/, 'sinai-2014-2'],
  [/^Nicolai Sinai, .+Part I”/, 'sinai-2014-1'],
  [/^Prof\. David Thomas/, 'birmingham-kuran-parsomeni', () => 'üniversitenin 22 Temmuz 2015 haberi, Prof. David Thomas\'ın sözü'],
  [/^Fozia Bora/, 'bora-2015'],
  [/^Nicholas Lammé/, 'lamme-csntm-2024'],
];
/** Sinai makalelerinin PDF kopyasından gelen dipnot numaralarını ("prophet.36", "text,46") ve harf arası boşluğu temizler. */
const pdfTemizle = (k) => (k.id.startsWith('sinai-') ? k.ozgun_metin.replace(/(?<=[A-Za-zāīū][.,])\d{1,2}(?=\s)/g, '').replace(/Ḥ ajjāj/g, 'Ḥajjāj') : k.ozgun_metin);
const yeniAtif = (k) => {
  const kural = KAYNAK_KURALLARI.find(([desen]) => desen.test(k.eser)) ?? (() => { throw new Error('Kaynak kuralı yok: ' + k.id + ' / ' + k.eser); })();
  // Şema alıntı dili olarak yalnız ar/tr/en tanır; Almanca, Fransızca, İspanyolca alıntılar "en" (Latin harfli) diye işaretlenir.
  return { kaynak: kural[1], yer: kural[2]?.(k) ?? k.yer, url: k.url, alinti: temizle(pdfTemizle(k)), alintiDili: k.dil === 'tr' ? 'tr' : 'en' };
};
const atif = (id) => {
  const yeni = yeniKayitlar.find((k) => k.id === id);
  if (yeni) return yeniAtif(yeni);
  const k = bul(alintilar, id);
  return { kaynak: k.eser, yer: k.yer, url: k.url, alinti: temizle(k.ozgun_metin.replace(/\s*«[٠-٩]+»/g, '')), ...(k.dil && { alintiDili: k.dil }) };
};
/** Aynı kaynağın aynı sayfasından gelen alıntılar tek atıfta toplanır (araya […] girer; yer farklıysa yerler de birleşir). */
const atiflar = (...idler) => {
  const liste = [];
  for (const a of idler.map(atif)) {
    const ayni = liste.find((x) => x.url === a.url && x.kaynak === a.kaynak);
    if (!ayni) { liste.push(a); continue; }
    ayni.alinti += ' […] ' + a.alinti;
    if (!ayni.yer.split('; ').includes(a.yer)) ayni.yer += '; ' + a.yer;
  }
  return liste;
};
const kaynak = (id, ad) => ({ ad, url: atif(id).url });

// ---------------------------------------------------------------- HADİSLER
const BUHARI = { sihhat: 'sahih', hukmuVeren: "Buhârî'nin Sahîh'inde yer alır", numaralandirma: 'Sultâniyye baskısının shamela.ws nüshasındaki hadis numarası' };
const H = {
  'vahiy-mucizesi-buhari-4981': { numara: '4981', ravi: 'Ebû Hüreyre', ceviri: 'Peygamberlerden her birine, insanların kendisine bakıp iman ettiği bir mucize verilmiştir. Bana verilen ise Allah\'ın bana bildirdiği vahiydir. Bu yüzden kıyamet günü, peygamberler içinde en çok uyanı bulunan kişi olmayı umuyorum.' },
  'vahiy-yazimi-buhari-4990': { numara: '4990', ravi: 'Berâ b. Âzib', not: 'Ayet, rivayette mushaftakinden farklı bir kelime sırasıyla geçer. Söz konusu ayet Nisâ 95\'tir.', ceviri: 'Cihada katılmayıp oturanlarla katılanların bir olmadığını bildiren ayet inince Peygamber (s.a.v.) “Bana Zeyd\'i çağır; levhayı, mürekkebi ve kürek kemiğini getirsin” dedi. Sonra ona ayeti yazdırdı. O sırada arkasında görme engelli olan Amr b. Ümmü Mektûm vardı. “Ey Allah\'ın elçisi, bana ne buyurursun? Ben görmeyen bir adamım” dedi. Bunun üzerine ayet, özrü olanları ayrı tutan sözle birlikte indi.' },
  'arza-buhari-4998': { numara: '4998', ravi: 'Ebû Hüreyre', ceviri: 'Kur\'an, Peygamber\'e (s.a.v.) her yıl bir kez okunup karşılaştırılırdı. Vefat ettiği yıl bu iki kez yapıldı.' },
  'kuran-toplanmasi-buhari-4986': { numara: '4986', ravi: 'Zeyd b. Sâbit', ceviri: 'Yemâme\'de çok kişi şehit düşünce Ebû Bekir beni çağırttı. Yanında Ömer vardı. Ebû Bekir dedi ki: “Ömer bana geldi ve şöyle dedi: ‘Yemâme günü Kur\'an okuyucularından çok kişi öldü. Başka yerlerde de böyle olmasından ve Kur\'an\'ın birçok bölümünün kaybolmasından korkuyorum. Kur\'an\'ın toplanmasını emretmeni uygun görüyorum.’ Ben Ömer\'e ‘Resûlullah\'ın yapmadığı bir işi nasıl yaparsın?’ dedim. ‘Vallahi bu hayırlı bir iş’ dedi ve gönlüm yatışana kadar ısrar etti.”\n\nEbû Bekir bana “Sen genç ve akıllı bir adamsın, sana güveniyoruz. Resûlullah için vahyi yazıyordun. Kur\'an\'ın izini sür ve onu topla” dedi. Vallahi bana bir dağı taşımayı yükleselerdi bu işten daha ağır gelmezdi. Kur\'an\'ı hurma dallarından, ince taşlardan ve insanların ezberinden topladım. Tevbe sûresinin sonunu Ebû Huzeyme el-Ensârî\'de buldum, ondan başkasında bulamadım. Toplanan sayfalar vefatına kadar Ebû Bekir\'in, sonra Ömer\'in, sonra da Ömer\'in kızı Hafsa\'nın yanında kaldı.' },
  'mushaflarin-cogaltilmasi-buhari-4987': { numara: '4987', ravi: 'Enes b. Mâlik', ceviri: 'Huzeyfe b. Yemân, Osman\'ın yanına geldi. Şamlılar ve Iraklılarla birlikte Ermenistan ve Azerbaycan\'ın fethinde bulunmuş, onların okuyuş ayrılıklarından ürkmüştü. “Ey müminlerin emîri! Bu ümmet, Yahudiler ve Hristiyanlar gibi kitap hakkında ayrılığa düşmeden yetiş” dedi. Osman, Hafsa\'ya “Sayfaları bize gönder, onları mushaflara çoğaltalım, sonra sana geri verelim” diye haber yolladı.\n\nZeyd b. Sâbit, Abdullah b. Zübeyr, Saîd b. Âs ve Abdurrahman b. Hâris\'i görevlendirdi; onlar da sayfaları mushaflara çoğalttılar. Osman, Kureyşli üç kişiye “Zeyd\'le bir yerde ayrılığa düşerseniz onu Kureyş\'in diliyle yazın; çünkü Kur\'an onların diliyle indi” dedi. İş bitince sayfaları Hafsa\'ya geri verdi, her bölgeye çoğaltılan mushaflardan birini gönderdi ve bunun dışında kalan Kur\'an sayfa ve mushaflarının yakılmasını emretti.' },
  'yedi-harf-buhari-4992': { numara: '4992', ravi: 'Hz. Ömer', ceviri: 'Resûlullah (s.a.v.) hayattayken Hişâm b. Hakîm\'in Furkân sûresini, bana öğretilmeyen pek çok farklı şekilde okuduğunu duydum. Az kalsın namazda üzerine atılacaktım, selam verinceye kadar kendimi tuttum. Yakasına yapışıp “Bunu sana kim öğretti?” dedim. “Resûlullah öğretti” dedi. “Doğru söylemiyorsun, bana başka türlü öğretti” dedim ve onu Resûlullah\'a götürdüm.\n\nResûlullah “Onu bırak. Oku ey Hişâm” dedi. O okuyunca “Böyle indirildi” buyurdu. Sonra “Oku ey Ömer” dedi. Bana öğrettiği gibi okudum. “Böyle indirildi. Bu Kur\'an yedi harf üzere indirildi; size kolay geleni okuyun” buyurdu.' },
  'ehli-kitaba-sormak-buhari-7523': { numara: '7523', ravi: 'Abdullah b. Abbas', not: 'Bu, Hz. Peygamber\'in sözü değil, İbn Abbas\'ın sözüdür. Yahudi ve Hristiyanların tek tek kişilerini değil, dinî bilgiyi önceki kitaplardan alma konusunu anlatır.', ceviri: 'Ey Müslümanlar! Ehl-i kitaba bir şeyi nasıl sorarsınız? Allah\'ın Peygamberinize indirdiği kitabınız, Allah\'tan gelen haberlerin en yenisidir; katışıksızdır, ona bir şey karışmamıştır. Allah size, Ehl-i kitabın Allah\'ın kitaplarından bir kısmını değiştirdiğini, elleriyle yazıp az bir kazanç için “Bu Allah katındandır” dediğini bildirdi. Size gelen bilgi, onlara sormaktan sizi alıkoymaz mı? Vallahi onlardan birinin size indirileni sorduğunu görmedik.' },
};
const hadisler = Object.fromEntries(Object.entries(H).map(([id, h]) => {
  const k = bul(hadisKayitlari, id);
  return [id, { durum: 'incelemede', kaynak: 'buhari', numara: h.numara, numaralandirma: BUHARI.numaralandirma, bolum: k.bab?.replace(/^\[|\]$/g, ''), ravi: h.ravi, sihhat: BUHARI.sihhat, hukmuVeren: BUHARI.hukmuVeren, not: h.not, digerKaynaklar: [], url: k.url, ceviriTuru: 'editor-meali', ceviri: h.ceviri, arapca: temizle(k.ozgun_metin) }];
}));

// ---------------------------------------------------------------- YENİ KAYNAKLAR
const kaynaklar = {
  'el-itkan': { yazar: 'Süyûtî', vefat: 'h. 911', eser: "el-İtkân fî ulûmi'l-Kur'ân", baski: "thk. Muhammed Ebü'l-Fazl İbrâhim, el-Hey'etü'l-Mısriyyetü'l-Âmme li'l-Kitâb, 1394/1974", url: 'https://shamela.ws/book/11728', tur: 'usul' },
  'birmingham-kuran-parsomeni': { yazar: 'University of Birmingham, Cadbury Research Library', eser: "The Birmingham Qur'an Manuscript (tanıtım sayfası ve 2015 haberi)", url: 'https://www.birmingham.ac.uk/facilities/cadbury/birmingham-quran-mingana-collection/birmingham-quran/what-is', tur: 'bilim', dil: 'en' },
  'tubingen-kuran-parcasi': { yazar: 'Universität Tübingen', eser: 'Koran manuscript from early period of Islam', baski: 'basın bülteni, 10 Kasım 2014', url: 'https://uni-tuebingen.de/en/university/news-and-publications/press-release/raritaet-entdeckt-koranhandschrift-stammt-aus-der-fruehzeit-des-islam/', tur: 'bilim', dil: 'en' },
  'sadeghi-bergmann-2010': { yazar: 'Behnam Sadeghi, Uwe Bergmann', eser: 'The Codex of a Companion of the Prophet and the Qurʾān of the Prophet', baski: 'Arabica 57/4 (2010), s. 343-436', url: 'https://doi.org/10.1163/157005810X504518', tur: 'bilim', dil: 'en' },
  'islamic-awareness-karbon': { yazar: 'Islamic Awareness', eser: 'Radiocarbon (14C) Dating And The Qur\'ānic Manuscripts', baski: 'Müslüman savunma amaçlı bir site; tarihleri makalelerden derler', url: 'https://www.islamic-awareness.org/quran/text/mss/radio.html', tur: 'bilim', dil: 'en' },
  'van-putten-2019': { yazar: 'Marijn van Putten', eser: '“The Grace of God” as evidence for a written Uthmanic archetype', baski: 'Bulletin of the School of Oriental and African Studies 82/2 (2019), s. 271-288', url: 'https://doi.org/10.1017/S0041977X19000338', tur: 'bilim', dil: 'en' },
  'shoemaker-karbon-2023': { yazar: 'Stephen J. Shoemaker', eser: 'Radiocarbon Dating of the Qur’an: Has It Solved the Problem?', baski: 'The Bart Ehrman Blog, konuk yazı, Temmuz 2023', url: 'https://ehrmanblog.org/radiocarbon-dating-of-the-quran-has-it-solved-the-problem-guest-post-by-stephen-shoemaker/', tur: 'tarih', dil: 'en' },
  'fudge-2025': { yazar: 'Bruce Fudge', eser: 'Scepticism as method in the study of Quranic origins (Shoemaker, Creating the Qur’an incelemesi)', baski: 'Bulletin of the School of Oriental and African Studies 88/3 (2025)', url: 'https://www.cambridge.org/core/product/118AF4B5308122CE4AEAAAF257E97680', tur: 'tarih', dil: 'en' },
  'isaya-tomari': { yazar: 'The Israel Museum, Shrine of the Book', eser: 'The Digital Dead Sea Scrolls: The Great Isaiah Scroll', url: 'http://dss.collections.imj.org.il/isaiah', tur: 'tarih', dil: 'en' },
  'kumran-iaa': { yazar: 'Israel Antiquities Authority', eser: 'The Leon Levy Dead Sea Scrolls Digital Library: Introduction', url: 'https://www.deadseascrolls.org.il/learn-about-the-scrolls/introduction', tur: 'tarih', dil: 'en' },
  britannica: { yazar: 'Encyclopaedia Britannica', eser: 'Britannica (çevrimiçi)', url: 'https://www.britannica.com/', tur: 'diger', dil: 'en' },
  'nongbri-p52-2020': { yazar: 'Brent Nongbri', eser: 'Palaeography, Precision and Publicity: Further Thoughts on P.Ryl.iii.457 (P52)', baski: 'New Testament Studies 66/4 (2020)', url: 'https://www.cambridge.org/core/journals/new-testament-studies/article/abs/palaeography-precision-and-publicity-further-thoughts-on-pryliii457-p52/1D4E56BF0E9D4DDDA313D0C2754E2F28', tur: 'bilim', dil: 'en' },
  // --- Erken nüshalar ve karşılaştırma (künyeler nushalar.json / diger-metinler.json kayıtlarındaki "eser" alanından)
  'corpus-coranicum': { yazar: 'Corpus Coranicum (Berlin-Brandenburg Bilimler Akademisi)', eser: 'Manuscripta Coranica: Kur\'an el yazmaları kataloğu', baski: 'ed. Michael Marx; çevrimiçi katalog (kayıtlar Almanca ve İngilizce)', url: 'https://corpuscoranicum.de/', tur: 'bilim', dil: 'en' },
  'marx-jocham-2019': { yazar: 'Michael Josef Marx, Tobias J. Jocham', eser: 'Radiocarbon (14C) Dating of Qurʾān Manuscripts', baski: 'Qurʾān Quotations Preserved on Papyrus Documents, 7th-10th Centuries içinde (ed. A. Kaplony, M. Marx), Leiden: Brill 2019, s. 188-221', url: bul(yeniKayitlar, 'genel-marx-2000').url, tur: 'bilim', dil: 'en' },
  'islamic-awareness-yazmalar': { yazar: 'Islamic Awareness', eser: 'The Qur\'anic Manuscripts (nüsha sayfaları)', baski: 'Müslüman savunma amaçlı bir site; akademik yayınları dipnotla aktarır, yüzde hesapları kendisine aittir', url: bul(yeniKayitlar, 'arabe331-ia-kunye').url, tur: 'bilim', dil: 'en' },
  'erdogan-hikem-2026': { yazar: 'Sebahattin Erdoğan', eser: 'Günümüze Ulaşan Mesâhif-i Kadîme: İlk Mushaflar Üzerine Bir İnceleme, Tayyar Altıkulaç (kitap incelemesi)', baski: 'Hikem 4/1 (2026), s. 71-79', url: bul(yeniKayitlar, 'genel-altikulac-hikem').url, tur: 'tarih', dil: 'tr' },
  'shaker-iqsa-2017': { yazar: 'Ahmed Shaker', eser: 'Tayyar Altıkulaç and His Contributions to Qur’ānic Manuscript Studies', baski: 'International Qur’anic Studies Association (IQSA) blogu, 26 Haziran 2017', url: bul(yeniKayitlar, 'genel-altikulac-iqsa').url, tur: 'tarih', dil: 'en' },
  'bl-or-2165': { yazar: 'British Library', eser: 'Or 2165 (Qur\'ān) katalog kaydı', baski: 'Archives and Manuscripts Catalogue, kayıt 032-003309717', url: bul(yeniKayitlar, 'londra-bl-katalog').url, tur: 'tarih', dil: 'en' },
  'due-homer-papirusleri': { yazar: 'Casey Dué', eser: 'An Introduction to Homer and the Papyri', baski: 'Center for Hellenic Studies, Harvard University', url: bul(yeniKayitlar, 'ilyada-papirus-tarih').url, tur: 'tarih', dil: 'en' },
  'due-venetus-a-2009': { yazar: 'Casey Dué (ed.)', eser: 'Recapturing a Homeric Legacy: Images and Insights from the Venetus A Manuscript of the Iliad', baski: 'Hellenic Studies 35, Center for Hellenic Studies, Harvard University, 2009', url: bul(yeniKayitlar, 'ilyada-venetus-a').url, tur: 'tarih', dil: 'en' },
  'strutwolf-wibilex-2024': { yazar: 'Holger Strutwolf', eser: 'Bibeltext / Textkritik (NT)', baski: 'WiBiLex – Das wissenschaftliche Bibellexikon im Internet, Deutsche Bibelgesellschaft, Mayıs 2024 (Almanca)', url: bul(yeniKayitlar, 'ya-sayi-wibilex').url, tur: 'tarih', dil: 'en' },
  'usc-leningrad-kodeksi': { yazar: 'West Semitic Research Project, University of Southern California', eser: 'Leningrad Codex Firkovitch B19A (tanıtım sayfası)', url: bul(yeniKayitlar, 'tanah-leningrad').url, tur: 'tarih', dil: 'en' },
  'garcia-villena-2006': { yazar: 'Ana José García Villena', eser: 'El texto del Bellum Gallicum de César en los códices de la clase β conservados en España', baski: 'Cuadernos de Filología Clásica. Estudios Latinos 26/2 (2006) (İspanyolca; özeti İngilizce)', url: bul(yeniKayitlar, 'caesar-en-eski-ozet').url, tur: 'tarih', dil: 'en' },
  'dcc-caesar': { yazar: 'Dickinson College Commentaries', eser: 'Caesar: Gallic War, “Introduction”', baski: 'ed. Christopher Francese', url: bul(yeniKayitlar, 'caesar-olum').url, tur: 'tarih', dil: 'en' },
  'kellens-avesta': { yazar: 'Jean Kellens', eser: 'AVESTA i. Survey of the history and contents of the book', baski: 'Encyclopaedia Iranica', url: bul(yeniKayitlar, 'avesta-en-eski').url, tur: 'tarih', dil: 'en' },
  'unesco-rigveda': { yazar: 'UNESCO Memory of the World Register', eser: 'Rigveda adaylık dosyası', baski: 'Hindistan; Bhandarkar Oriental Research Institute, Pune (başvuran ülkenin hazırladığı metin)', url: bul(yeniKayitlar, 'rigveda-en-eski').url, tur: 'tarih', dil: 'en' },
  'sinai-2014-1': { yazar: 'Nicolai Sinai', eser: 'When did the consonantal skeleton of the Quran reach closure? Part I', baski: 'Bulletin of the School of Oriental and African Studies 77/2 (2014), s. 273-292', url: 'https://doi.org/10.1017/S0041977X1400010X', tur: 'bilim', dil: 'en' },
  'sinai-2014-2': { yazar: 'Nicolai Sinai', eser: 'When did the consonantal skeleton of the Quran reach closure? Part II', baski: 'Bulletin of the School of Oriental and African Studies 77/3 (2014), s. 509-521', url: bul(yeniKayitlar, 'sinai-2-ozet').url, tur: 'bilim', dil: 'en' },
  'bora-2015': { yazar: 'Fozia Bora', eser: 'Discovery of ‘oldest’ Qur\'an fragments could resolve enigmatic history of holy text', baski: 'The Conversation, 22 Temmuz 2015 (University of Leeds öğretim üyesinin halka dönük yazısı)', url: bul(yeniKayitlar, 'bora-uzlasi').url, tur: 'tarih', dil: 'en' },
  'lamme-csntm-2024': { yazar: 'Nicholas Lammé', eser: 'The Qur’ān, Textual Criticism, and the New Testament', baski: 'Center for the Study of New Testament Manuscripts (CSNTM), 30 Eylül 2024', url: bul(yeniKayitlar, 'csntm-varyant').url, tur: 'tarih', dil: 'en' },
  'codex-sinaiticus-bl': { yazar: 'British Library', eser: 'Codex Sinaiticus (Add MS 43725) katalog kaydı', url: 'https://searcharchives.bl.uk/catalog/032-002169711', tur: 'tarih', dil: 'en' },
};

// ---------------------------------------------------------------- KONU
const hUrl = (id) => bul(hadisKayitlari, id).url;
const T = 'TDV İslâm Ansiklopedisi';
const konu = {
  baslik: 'Kur\'an\'ın Tevrat ve İncil\'den farkı ne?',
  soru: 'Kur\'an\'ın Tevrat ve İncil\'den farkı ne? Bugüne nasıl ulaştı?',
  bolum: 'sorular', sira: 13, durum: 'incelemede',
  // ÜSLUP (31.12.2026): Özet en güçlü kaynaklı delille başlar; çekinceler “İtirazlar ve cevaplar”da ve Derin'de durur.
  kisaCevap:
    `Kur'an, Hz. Peygamber hayattayken ezberlendi ve yazıldı; vefatından sonraki yirmi yıl içinde tek metin olarak çoğaltıldı. Bunun izi elimizde: Parşömeni karbon-14 ile 7. yüzyıla tarihlenen Kur'an sayfaları ve hicrî 1.–2. yüzyıla tarihlenen, metnin neredeyse tamamını içeren nüshalar bugün dünyanın kütüphane ve müzelerinde duruyor. Bugünkü İnciller ise Hz. İsa'dan sonra başkalarınca yazıldı. İbranice Kutsal Kitap'ın bugüne ulaşan en eski tam nüshası MS 1010 tarihlidir. Müslümanlar Tevrat ve İncil'in aslının da Allah'tan geldiğine inanır.`,
  gorsel: {
    tur: 'ozel', bilesen: 'ParalelZamanCizgisi', ad: 'Üç kitabın paralel zaman çizgisi',
    veri: {
      baslik: 'Üç kitap, paralel zaman çizgisi',
      giris: 'Kur\'an\'da vahiy, yazım ve elimizdeki en eski sayfalar aynı yüzyıla sığar. Çubuklar tarih aralığını, baklavalar tek bir tarihi gösterir. Ayrıntı için satıra dokun.',
      gorunumler: [
        {
          ad: 'Üç kitap yan yana', bas: -300, son: 1050,
          isaretler: [{ yil: -200, ad: 'MÖ 200' }, { yil: 200, ad: '200' }, { yil: 600, ad: '600' }, { yil: 1000, ad: '1000' }],
          not: 'Hz. Musa\'nın dönemi (ansiklopedilere göre MÖ 14-13. yüzyıl) bu çizginin çok solunda kalır.',
          notKaynak: kaynak('musa-tarih', 'Britannica, “Moses”'),
          seritler: [
            { ad: 'Kur\'an', renk: 'ayet', olaylar: [
              { ad: 'Vahyin inişi', tarih: '610 – 632', bas: 610, son: 632, metin: 'Gelen ayetler Hz. Peygamber hayattayken ezberlendi ve yazıldı.', kaynak: kaynak('bham-vahiy', 'University of Birmingham') },
              { ad: 'Toplama ve çoğaltma', tarih: '632 – yaklaşık 651', bas: 632, son: 651, metin: 'Hz. Ebû Bekir döneminde toplandı, Hz. Osman döneminde çoğaltılıp şehirlere gönderildi.', kaynak: kaynak('tdv-kuran-osman', T + ', “Kur\'an”') },
              { ad: 'Birmingham parşömeni', tarih: '568 – 645 (karbon-14)', bas: 568, son: 645, metin: 'İki yaprak; 18-20. surelerden bölümler. Parşömeni karbon-14 ile bu yıllara tarihlendi. Öteki erken nüshalar için üstteki ikinci düğmeyi seç.', kaynak: kaynak('bham-tarih', 'University of Birmingham') },
              { ad: 'Tübingen nüshası', tarih: '649 – 675 (karbon-14)', bas: 649, son: 675, metin: 'Üç ayrı örnek üzerinde test yapıldı. Sonuç, Hz. Peygamber\'in vefatından 20-40 yıl sonrasına denk gelir.', kaynak: kaynak('tubingen', 'Universität Tübingen') },
              { ad: 'Topkapı Mushafı', tarih: '8. yüzyıl (yazı biçimine göre)', bas: 700, son: 800, belirsiz: true, metin: '408 varak. Mâide 3-8 ve İsrâ 17-33 dışında Kur\'an\'ın tam metnini içerir. Tarihi yazı biçimine dayanır.', kaynak: kaynak('topkapi-cc-kapsam', 'Corpus Coranicum') },
            ] },
            { ad: 'İncil', renk: 'icma', olaylar: [
              { ad: 'Hz. İsa\'nın dönemi', tarih: 'yaklaşık MÖ 6-4 – MS 30', bas: -5, son: 30, metin: 'Ansiklopedilerin verdiği yıllar. Hristiyan inancına göre Hz. İsa İncil\'i yazmamış, sözle duyurmuştur.', kaynak: kaynak('isa-tarih', 'Britannica, “Jesus”') },
              { ad: 'Dört İncil\'in yazılması', tarih: 'yaklaşık 65 – 1. yüzyılın sonu', bas: 65, son: 100, metin: 'Genel kabule göre ilk üç İncil 65-90 arasında, Yuhanna 1. yüzyılın sonuna doğru yazıldı.', kaynak: kaynak('tdv-incil-tarih', T + ', “İncil”') },
              { ad: 'P52 papirüs parçası', tarih: '125 dolayı denir; 3. yüzyıla uzanabilir', bas: 125, son: 300, belirsiz: true, metin: 'Yuhanna İncili\'nden küçük bir parça. Çoğu yerde en eski Hristiyan el yazması diye tanıtılır. Tarihi yalnız yazı biçimine dayandığı için kesin değildir.', kaynak: kaynak('p52', 'Nongbri 2020') },
              { ad: 'Yeni Ahit listesinin son hâli', tarih: '4. yüzyıl', bas: 300, son: 400, metin: 'Hangi yazıların kutsal sayılacağını gösteren liste bu yüzyılda kesinleşti. Dört İncil 2. yüzyılın sonundan beri yaygın kabul görüyordu.', kaynak: kaynak('tdv-incil-kanon', T + ', “İncil”') },
              { ad: 'Codex Sinaiticus', tarih: '4. yüzyıl (yaklaşık 325-374)', bas: 325, son: 374, metin: 'Yunanca Kutsal Kitap\'ın en ünlü eski nüshalarından biri. Üzerinde hem ilk kâtiplerin hem sonrakilerin çok sayıda düzeltmesi vardır.', kaynak: kaynak('sina', 'British Library') },
            ] },
            { ad: 'Tevrat ve İbranice Kutsal Kitap', renk: 'kiyas', olaylar: [
              { ad: 'Kumran\'daki tomarlar', tarih: 'MÖ 3. yüzyıl – MS 70 öncesi', bas: -300, son: 70, metin: 'Ölü Deniz yakınındaki mağaralarda bulunan el yazmaları. Birçoğu bugünkü İbranice metne çok yakındır; bazılarında ekleme, çıkarma ve kelime farkları vardır.', kaynak: kaynak('kumran-tarih', 'Israel Antiquities Authority') },
              { ad: 'Büyük İşaya tomarı', tarih: 'yaklaşık MÖ 125', bas: -125, son: -125, metin: 'İşaya, Tevrat\'ın beş kitabından biri değildir; İbranice Kutsal Kitap\'ın bir bölümüdür. Bulunduğunda, bilinen en eski İbranice Kutsal Kitap nüshalarından bin yıl kadar daha eskiydi.', kaynak: kaynak('isaya', 'The Israel Museum') },
              { ad: 'Masora çalışması', tarih: '6. – 10. yüzyıl', bas: 500, son: 1000, metin: 'Yahudi âlimler metni titizlikle derledi, okunuş işaretleri ekledi ve sabitledi.', kaynak: kaynak('masora', 'Britannica, “Masoretic text”') },
              { ad: 'Halep kodeksi', tarih: 'yaklaşık 950', bas: 950, son: 950, metin: 'Bugünkü Tevrat\'ın yazım biçimi büyük ölçüde bu nüshaya dayanır.', kaynak: kaynak('tdv-tevrat-halep', T + ', “Tevrat”') },
              { ad: 'Leningrad kodeksi', tarih: '1010', bas: 1010, son: 1010, metin: 'İbranice Kutsal Kitap\'ın bugüne ulaşan en eski tam nüshası.', kaynak: kaynak('tanah-leningrad', 'USC West Semitic Research Project') },
            ] },
          ],
        },
        {
          ad: 'Kur\'an\'a yakından bak', bas: 560, son: 800,
          isaretler: [{ yil: 600, ad: '600' }, { yil: 650, ad: '650' }, { yil: 700, ad: '700' }, { yil: 750, ad: '750' }],
          not: 'Düz çubuklar, parşömenin karbon-14 ile ölçülen yaş aralığını gösterir.',
          notKaynak: kaynak('bham-olum', 'University of Birmingham'),
          seritler: [
            { ad: 'Tarih kaynaklarına göre olaylar', renk: 'ayet', olaylar: [
              { ad: 'Vahyin inişi', tarih: '610 – 632', bas: 610, son: 632, metin: 'Hz. Peygamber gelen ayetleri okur, sonra vahiy kâtiplerine yazdırırdı.', kaynak: kaynak('tdv-kuran-yazi', T + ', “Kur\'an”') },
              { ad: 'Hz. Ebû Bekir\'in halifeliği', tarih: '632 – 634', bas: 632, son: 634, metin: 'Yemâme savaşında çok sayıda hafız şehit düşünce Zeyd b. Sâbit, Kur\'an\'ı tek bir derlemede topladı.', kaynak: { ad: 'Buhârî, no. 4986', url: hUrl('kuran-toplanmasi-buhari-4986') } },
              { ad: 'Hz. Osman\'ın mushafları', tarih: 'yaklaşık 646 – 651', bas: 646, son: 651, metin: 'Okuyuş ayrılıkları büyümesin diye bu derleme çoğaltıldı ve şehirlere gönderildi. İbn Hacer hicrî 25 yılını verir; başka kaynaklar 25-30 arasını söyler.', kaynak: kaynak('tdv-kuran-osman', T + ', “Kur\'an”') },
            ] },
            { ad: 'Parşömeni karbon-14 ile tarihlenen nüshalar', renk: 'veri', olaylar: [
              { ad: 'Birmingham parşömeni', tarih: '568 – 645 (%95,4)', bas: 568, son: 645, metin: 'İki yaprak; 18-20. surelerden bölümler.', kaynak: kaynak('bham-tarih', 'University of Birmingham') },
              { ad: 'San\'a palimpsesti', tarih: '578 – 669 (%95)', bas: 578, son: 669, metin: 'Üzerindeki ilk yazı silinip yeniden Kur\'an yazılmış bir nüsha. Alttaki ilk metin bugünkünden farklıdır; ayrıntısı “İtirazlar ve cevaplar”da.', kaynak: kaynak('sanaa-karbon', 'Sadeghi ve Bergmann 2010, Islamic Awareness aktarımı') },
              { ad: 'Berlin, Ms. or. fol. 4313', tarih: '605 – 651', bas: 605, son: 651, metin: '7 varak. İki ayrı varaktan alınan örnekler neredeyse aynı sonucu verdi.', kaynak: kaynak('berlin-4313-cc', 'Corpus Coranicum') },
              { ad: 'San\'a, DAM 01-29.1', tarih: '633 – 665 (%95,4)', bas: 633, son: 665, metin: '35 varak; Kur\'an metninin yaklaşık %22\'si.', kaynak: kaynak('dam-0129-ia', 'Islamic Awareness (aktarım)') },
              { ad: 'Tübingen nüshası', tarih: '649 – 675 (%95\'ten fazla)', bas: 649, son: 675, metin: 'Üç ayrı örnek üzerinde test yapıldı.', kaynak: kaynak('tubingen', 'Universität Tübingen') },
              { ad: 'Berlin, Wetzstein II 1913', tarih: '663 – 703 ya da 740 – 774', bas: 663, son: 774, belirsiz: true, metin: '210 varak; Kur\'an metninin yaklaşık %85\'i. Karbon-14 iki olası aralık verir; Corpus Coranicum 710\'dan önce yazılmış olmasını mümkün görür.', kaynak: kaynak('berlin-1913-cc-karbon', 'Corpus Coranicum') },
              { ad: 'Meşhed nüshası', tarih: '660 – 772 (%95,4)', bas: 660, son: 772, metin: '251 varak; metnin %90\'ından fazlası.', kaynak: kaynak('meshed-ia', 'Islamic Awareness (aktarım)') },
            ] },
            { ad: 'Neredeyse tam nüshalar (tarih yazı biçimine göre)', renk: 'icma', olaylar: [
              { ad: 'Topkapı Mushafı (H.S. 44/32)', tarih: '8. yüzyıl', bas: 700, son: 800, belirsiz: true, metin: '408 varak. Mâide 3-8 ve İsrâ 17-33 dışında Kur\'an\'ın tam metnini içerir.', kaynak: kaynak('topkapi-cc-kapsam', 'Corpus Coranicum') },
              { ad: 'Kahire, el-Meşhedü\'l-Hüseynî nüshası', tarih: '700 – 800', bas: 700, son: 800, belirsiz: true, metin: '1087 varak. Bu, Corpus Coranicum\'un tahminidir; hicrî 1. yüzyılın ikinci yarısına koyan araştırmacılar da vardır.', kaynak: kaynak('kahire-cc', 'Corpus Coranicum') },
              { ad: 'Topkapı “Medine” nüshası (M. 1)', tarih: '700 – 800', bas: 700, son: 800, belirsiz: true, metin: '391 varak; neredeyse tam bir mushaf.', kaynak: kaynak('medine1a-cc', 'Corpus Coranicum') },
            ] },
          ],
        },
      ],
    },
  },
  dayanaklar: ['ayet', 'hadis', 'veri'],
  ayetler: [
    {
      ref: '15:9', asama: 'Korunma vaadi', ozet: 'Zikri indiren de koruyacak olan da Allah\'tır.',
      aciklama: 'Taberî ayeti şöyle açıklar: Allah Kur\'an\'ı, ondan olmayan bir şeyin eklenmesinden ve ondan olanın eksiltilmesinden korur.\n\nKurtubî burada bir karşılaştırma yapar: Önceki kitapların korunması insanlara bırakılmıştı, Kur\'an\'ın korunmasını ise Allah üstlendi.',
      aciklamaAtiflari: atiflar('taberi-hicr9', 'kurtubi-hicr9'),
    },
    {
      ref: '5:48', asama: 'Öncekilerle bağ', ozet: 'Kur\'an öncekileri hem doğrular hem onlar için ölçü olur.',
      aciklama: 'Kur\'an kendini önceki kitapların rakibi olarak tanıtmaz. Onları doğrular ve onlar üzerinde “müheymin” olur. İbn Kesîr bu sözün üç anlamı birden taşıdığını söyler: güvenilir, şahit ve hakem. Yani Müslüman, önceki kitaplarda okuduğu bir bilgiyi Kur\'an\'la karşılaştırarak değerlendirir.',
      aciklamaAtiflari: atiflar('ibn-kesir-maide48', 'ibn-kesir-cureyc'),
    },
  ],
  adimlarBasligi: 'Delil: Kur\'an metninin yolunu nereden biliyoruz?',
  hukumAdimlari: [
    { dayanak: 'veri', metin: `O yüzyıldan sayfalar elimizde. Birmingham'daki iki yaprağın parşömeni 568–645, Tübingen'deki 77 varaklık (yapraklık) nüshanınki 649–675 yılları arasına tarihlendi; ikincisi Hz. Peygamber'in vefatından 20-40 yıl sonrasıdır. Marx ve Jocham, yalnız Avrupa koleksiyonlarındaki erken parçaların 2000 varağı aştığını yazar. Nüshaların listesi aşağıdadır.`, atiflar: atiflar('bham-tarih', 'tubingen', 'tubingen-cc-kunye', 'genel-marx-2000') },
    { dayanak: 'veri', metin: 'Bu nüshalar ortak bir asla işaret ediyor. Marijn van Putten 14 erken nüshayı karşılaştırdı. İki türlü yazılabilen bir kelime, aynı yerlerde hep aynı biçimde yazılmıştı. Bunun ancak hepsi tek bir yazılı asıldan geliyorsa açıklanabileceğini savunur ve Hz. Osman dönemini bu sonuçla tam uyumlu bulur.', atiflar: atiflar('van-putten', 'van-putten-sonuc') },
    { dayanak: 'veri', metin: `Araştırmacıların vardığı yer de burasıdır. Oxford Üniversitesi'nden Nicolai Sinai'nin sonucu şudur: Kur'an'ın standart yazılı metninin 650 ya da öncesine tarihlenmesi “varsayılan görüşümüz” olmalıdır.`, atiflar: atiflar('sinai-2-ozet') },
    { dayanak: 'hadis', metin: 'İslam kaynakları bu yolu adım adım anlatır. Vahiy geldikçe yazılıyordu: Hz. Peygamber bir ayet inince Zeyd b. Sâbit\'i yazı malzemesiyle çağırttı. Süyûtî, Kur\'an\'ın tamamının onun döneminde yazıldığını, ama tek yerde toplanmadığını belirtir.', hadisler: ['vahiy-yazimi-buhari-4990'], atiflar: atiflar('itkan-yazili') },
    { dayanak: 'hadis', metin: 'O güne kadar inen bölümler her yıl okunup karşılaştırılıyordu. Buna arza, yani karşılıklı okuma denir. Hz. Peygamber\'in vefat ettiği yıl iki kez yapıldı.', hadisler: ['arza-buhari-4998'], atiflar: atiflar('tdv-arza') },
    { dayanak: 'hadis', metin: 'Hz. Ebû Bekir döneminde, dağınık yazılar ve ezber birlikte kullanılarak tek derleme yapıldı.', hadisler: ['kuran-toplanmasi-buhari-4986'] },
    { dayanak: 'hadis', metin: 'Hz. Osman döneminde bu derleme çoğaltılıp şehirlere gönderildi.', hadisler: ['mushaflarin-cogaltilmasi-buhari-4987'] },
    { dayanak: 'ayet', metin: 'Müslüman için bu tablonun arkasında bir vaat vardır: Kur\'an\'ı indiren, onu koruyacağını da bildirmiştir (Hicr 9). Bu, tarihin ölçebileceği bir şey değil, ayete dayanan bir inançtır.', atiflar: atiflar('taberi-hicr9') },
  ],
  bolumler: [
    {
      baslik: 'Elimizdeki en eski nüshalar', katman: 'aciklama',
      metin: `Kur'an'ın en erken döneminden kalan sayfalar bugün Birmingham, Tübingen, Berlin, Paris, Londra, İstanbul, Kahire ve San'a'daki kütüphane ve müzelerde duruyor. Corpus Coranicum projesinden Michael Marx ve Tobias Jocham'a göre yalnız Avrupa koleksiyonlarındaki erken parçaların ilk listesi 2000 varağı, yani 4000 sayfayı aşar. İkisi, Kur'an'ı tarihsel olarak iyi belgelenmiş bir metin sayar.

Bu sayfaların bir bölümünün parşömeni karbon-14 ile tarihlendi. Dört örnek:

– Birmingham (Mingana 1572a): 2 varak; 18, 19 ve 20. surelerden bölümler. %95,4 olasılıkla 568–645. Aynı mushafın 16 varağı Paris'tedir.

– Berlin (Ms. or. fol. 4313): 7 varak; Kahire'deki parçasıyla birlikte 38 varak. İki ayrı varaktan alınan örneklerin ortak sonucu 605–651.

– San'a (DAM 01-29.1): 35 varak; Kur'an metninin yaklaşık %22'si. %95,4 olasılıkla 633–665.

– Tübingen (Ma VI 165): 77 varak; İsrâ 35'ten Yâsîn 57'ye kesintisiz metin, Kur'an'ın yaklaşık dörtte biri. %95'ten yüksek olasılıkla 649–675.

Birmingham Üniversitesi'nin ifadesiyle, derisi kullanılan hayvan büyük olasılıkla Hz. Peygamber hayattayken ya da hemen sonrasında yaşıyordu. Tübingen sonucu ise vefatından 20-40 yıl sonrasına denk gelir. Karbonla tarihlenen öteki nüshalar Derin katmandadır.`,
      atiflar: atiflar('genel-marx-2000', 'bham-tarih', 'bham-kapsam', 'bham-hayvan', 'birmingham-cc', 'berlin-4313-cc', 'kaf47-cc', 'dam-0129-ia', 'tubingen', 'tubingen-cc-kunye', 'tubingen-ia-kapsam'),
    },
    {
      baslik: 'Metnin neredeyse tamamını içeren nüshalar', katman: 'aciklama',
      metin: `Parçaların yanında, Kur'an'ın neredeyse tamamını içeren çok eski nüshalar da var:

– Topkapı Sarayı Müzesi (H.S. 44/32), İstanbul: 408 varak. Corpus Coranicum'a göre Mâide 3-8 ve İsrâ 17-33 dışında Kur'an'ın tam metnini içerir; eksik, iki varaklık yerdir.

– Türk ve İslam Eserleri Müzesi (no. 457), İstanbul: 439 varak. 14 varağı 1437'de yeniden yazılmış, 3 varağı kayıptır.

– el-Meşhedü'l-Hüseynî nüshası, Kahire: 1087 varak; yalnız 4 varağı eksik.

– Topkapı “Medine” nüshası (M. 1), İstanbul: 391 varak; Corpus Coranicum'un ifadesiyle “neredeyse tam”.

– Berlin (Wetzstein II 1913): 210 varak; metnin yaklaşık %85'i.

– Meşhed nüshası: 251 varak; metnin %90'ından fazlası.

Büyük bölümü Paris ve St. Petersburg'da duran bir başka nüshanın 98 varağı metnin %45'ini, Londra'daki Or. 2165'in 121 varağı da A'râf'tan Zuhruf'a uzanan geniş bir bölümü içerir.

Ne zaman yazıldılar? Berlin ve Meşhed nüshalarının parşömeni karbon-14 ile ölçüldü: Berlin için 663–703 ya da 740–774, Meşhed için 660–772. Corpus Coranicum, Berlin nüshasının 710'dan önce yazılmış olmasını mümkün görür; Paris ve Londra nüshalarını 750'den önceye koyar. İlk dört nüshanın tarihi yazı biçimine dayanır. Tıpkıbasımlarını yayına hazırlayan Tayyar Altıkulaç'a göre, incelediği eski mushafların neredeyse hepsi hicrî 1. yüzyılın ikinci yarısına ya da 2. yüzyılın ilk yarısına, yani Emevî dönemine (661-750) aittir. Corpus Coranicum daha geç bir tarih verir: Topkapı nüshası için 8. yüzyıl, Kahire ve Medine nüshaları için 700-800.

Bunlar Hz. Osman'ın kendi nüshaları mı? Araştırmacılar böyle düşünmüyor; Altıkulaç'a göre olsa olsa onun yazdırdığı mushaflardan çoğaltılmışlardır. Asıl önemli olan içerikleridir. Altıkulaç, incelediği nüshaların küçük farklar ve basit imla hataları dışında bugün basılan mushaflarla aynı olduğunu söyler. Topkapı nüshası için vardığı sonuç, kitabını tanıtan incelemenin aktarımıyla şudur: Basit kâtip hataları sayılmazsa bugünkü mushaflarla bire bir örtüşür.`,
      atiflar: atiflar('topkapi-cc-kapsam', 'topkapi-cc-tarih', 'tiem457-ia-kunye', 'kahire-ia', 'kahire-cc', 'medine1a-cc', 'berlin-1913-cc-kunye', 'berlin-1913-cc-karbon', 'meshed-ia', 'paris-cc', 'londra-bl-katalog', 'londra-cc', 'genel-altikulac-iqsa', 'genel-altikulac-hikem', 'topkapi-altikulac-hikem'),
    },
    {
      baslik: 'Beş ayrı delil, tek sonuç', katman: 'aciklama',
      metin: `Buradaki sonuç tek bir teste dayanmaz. Beş ayrı yol aynı yere çıkar.

Karbon-14: Farklı ülkelerde korunan nüshaların parşömeni aynı döneme tarihleniyor. Marx ve Jocham, geniş metin içeren dört parçanın bu yolla 7. yüzyıla ve 8. yüzyılın başına ait olduğunun anlaşıldığını yazar.

Yazı incelemesi (paleografi): Yazı biçimi de aynı sırayı verir. Karbonla tarihlenen on dört nüshada en eski çıkanlar, hicazî denen en erken yazıyla yazılmıştır; onu kûfî yazı izler.

Çok sayıda nüsha: Elimizde tek bir nüsha değil, ayrı ülkelerde korunan, ayrı ellerden çıkmış pek çok nüsha var. Altıkulaç'a göre incelediği eski mushaflar arasında surelerde, ayetlerin dizilişinde ve sırasında fark yoktur; görülen, küçük imla ayrılıkları ve kâtip hatalarıdır.

Ortak yazılı asıl: Van Putten'in yukarıda anılan bulgusuna göre nüshalardaki ortak yazım, hepsinin tek bir yazılı asıldan geldiğini gösterir.

Ezber: Kur'an yalnız sayfada taşınmadı. Okunması ibadet olduğu için her kuşakta ezberlendi. Râzî'nin deyişiyle Allah onu, ezberleyen, okutan ve insanlar arasında yayan topluluklarla korumuştur.

Araştırmacılar bu tabloyu nasıl okuyor? Nicolai Sinai'ye göre San'a nüshasının karbon tarihi, 660'a gelindiğinde genel hatlarıyla tanıdık bir Kur'an'ın var olmasını “yüksek ihtimalli” kılar. Birmingham Üniversitesi'nden David Thomas, oradaki yaprakların, metnin çok az değiştiği ya da hiç değişmediği görüşünü desteklediğini söyler. Leeds Üniversitesi'nden Fozia Bora'ya göre Kur'an metninin erken sabitlenmesi, geniş bir araştırmacı yelpazesinin üzerinde anlaştığı az sayıdaki konudan biridir.`,
      atiflar: atiflar('genel-marx-dort-buyuk', 'genel-marx-yazi-sirasi', 'genel-altikulac-iqsa', 'van-putten', 'razi-ezber', 'tdv-kuran-ibadet', 'sinai-1-660', 'thomas-bham', 'bora-uzlasi'),
    },
    {
      baslik: 'Başka hangi eski metnin böyle nüshası var?', katman: 'aciklama',
      metin: `Eski bir metin için iki tarih sorulur: Ne zaman ortaya çıktı? Elimizdeki en eski nüshası ne zamandan? Aşağıdaki tarihler, o metinleri inceleyen kurum ve ansiklopedilerin verdiği tarihlerdir.

– İlyada: Uzun bir sözlü gelenekten doğdu. En eski parçaları MÖ 3. yüzyıldan, en eski tam nüshası MS 10. yüzyıldandır. Harvard Üniversitesi'ndeki Center for Hellenic Studies'e göre aradaki fark 1200 yıla varır.

– Caesar'ın Galya Savaşı: Yazarı MÖ 44'te öldü. Eserin en eski tanığı MS 9. yüzyıldan bir nüshadır.

– Avesta (eski İran dini Mazdeizm'in kutsal kitabı): En eski bölümleri MÖ 1000 dolaylarına konur ve en az milada kadar yalnız sözle aktarılmıştır. En eski el yazması MS 13. yüzyılın sonundandır.

– İbranice Kutsal Kitap (Tevrat'ı da içerir): En eski parçaları, MÖ 3. yüzyıl ile MS 1. yüzyıl arasına tarihlenen Kumran tomarlarıdır. Bugüne ulaşan en eski tam nüshası MS 1010 tarihlidir. Britannica'ya göre bazı kitaplarda ilk yazım ile elde kalan en eski nüsha arasındaki süre bin yılı hayli aşar.

– Yeni Ahit: İnciller 1. yüzyılın ikinci yarısında yazıldı. Bilinen en eski parça genellikle 2. yüzyılın ilk yarısına tarihlenir; bu tarih yazı biçimine dayanır ve 3. yüzyıla da uzanabilir. En eski tam nüshalar 4. yüzyıldandır.

– Kur'an: Vahiy 610-632 arasında geldi. Parşömeni 7. yüzyıla tarihlenen sayfalar ve 8. yüzyıla tarihlenen, neredeyse tam nüshalar elimizdedir.

Tarihleri yan yana koyunca şu görülür: İlk dört metinde ortaya çıkış ile elde kalan en eski tam nüsha ya da tanık arasında yüzyıllar, çoğunda bin yılı aşkın süre vardır. Yeni Ahit'te en eski tam nüshalar yazılıştan iki üç yüzyıl sonradır. Kur'an'da vahyin tamamlanması ile en eski sayfalar arasında on yıllar vardır; neredeyse tam nüshalar da ertesi yüzyıla tarihlenir.

Sayı bakımından ise Yeni Ahit öndedir: Yunanca el yazmaları beş binleri bulur, Latince el yazmaları on bin dolayındadır. Kur'an'ı ayıran sayı değil, zamandır. Bir de metnin tekdüzeliği: Yeni Ahit uzmanı Holger Strutwolf, o metnin birbiriyle tamamen örtüşen iki tanığı bulunmadığını yazar. Yeni Ahit el yazmaları üzerine çalışan CSNTM merkezinin yazısı ise Kur'an el yazmalarında anlamı değiştiren farkların “son derece nadir” olduğunu kabul eder; bunu Hz. Osman'ın öteki nüshaları yaktırmasına bağlar. Bu itiraz aşağıda cevaplanıyor.`,
      atiflar: atiflar('ilyada-olusum', 'ilyada-venetus-a', 'ilyada-papirus-tarih', 'ilyada-ortacag-baslangic', 'caesar-olum', 'caesar-en-eski-ozet', 'avesta-tarih', 'avesta-sozlu', 'avesta-en-eski', 'kumran-tarih', 'tanah-leningrad', 'tanah-aralik', 'tdv-incil-tarih', 'ya-p52-wibilex', 'ya-tam-nusha', 'ya-sayi-wibilex', 'ya-tanik-fark', 'p52-aralik', 'csntm-varyant', 'csntm-itiraz'),
    },
    {
      baslik: 'Üç kitap, üç ayrı yol', katman: 'aciklama',
      metin: 'Kur\'an: Müslümanlara göre sözleriyle birlikte vahiydir ve tek bir peygambere indi. İnişi, yazılması ve çoğaltılması birkaç on yıla sığar.\n\nİncil: Kur\'an\'a göre Hz. İsa\'ya verilen ilahî kitaptır. Bugünkü dört İncil ise onun hayatını ve sözlerini anlatır; bunlar ondan sonra yazılmıştır. Hristiyanlar da Hz. İsa\'nın kitap yazmadığını kabul eder, yazarların Kutsal Ruh\'un ilhamıyla yazdığına inanır. Yani iki dinin “vahiy” anlayışı farklıdır.\n\nTevrat: Klasik Yahudi inancına göre harfi harfine vahiydir; bu yönüyle Müslümanların Kur\'an inancına benzer. Çağdaş araştırmacılar arasında etkili olmuş bir teori ise Tevrat\'ın dört farklı kaynaktan derlendiğini ileri sürer. Yahudi kâtipler metni büyük bir titizlikle kopyalar: Her kelimeyi örnek nüshadan okur, tek harfi bile ezberden yazmazlar.',
      atiflar: atiflar('tdv-incil-yazma', 'tdv-incil-tarih', 'tdv-incil-ilham', 'tdv-tevrat-inanc', 'tdv-tevrat-kaynak', 'tdv-tevrat-kopya'),
    },
    {
      baslik: 'Önceki kitaplar “tamamen bozuldu” mu?', katman: 'aciklama',
      metin: 'Kur\'an, Ehl-i kitaptan bir grubun kitapta olmayan sözleri kitaptanmış gibi gösterdiğini söyler. Bu tür değiştirmeye tahrif denir. Ama Kur\'an aynı zamanda Tevrat ve İncil\'in Allah\'tan geldiğini bildirir. Bu yüzden “hepsi uydurma” demek İslamî bir ölçü değildir. İbn Hacer, bütünüyle değiştirildiklerini söylemeyi aşırılık sayar ve değişmeden kalan çok şey olduğunu belirtir.\n\nEl yazmaları da iki yönü birden gösterir. Kumran\'daki tomarların birçoğu, bin yıl sonraki İbranice metne şaşırtıcı ölçüde benzer. Bazılarında ise eklemeler ve kelime farkları vardır.',
      ayetler: ['3:78'], atiflar: atiflar('ibn-hacer-1', 'kumran-benzer', 'isaya-fark'),
    },
    {
      baslik: 'Zeyd b. Sâbit nasıl çalıştı?', katman: 'derin',
      metin: 'Süyûtî\'nin aktardığına göre bir metnin kabul edilmesi için iki şahit aranıyordu. Zeyd kendisi ezbere bildiği hâlde, yalnız yazılı bulmakla yetinmiyordu. İbn Hacer iki şahitle “ezber ve yazı”nın kastedilmiş olabileceğini söyler. Bu rivayetlerin bir kısmının senedinde kopukluk olduğunu Süyûtî kendisi not eder.\n\nHadiste geçen “Tevbe sûresinin sonunu yalnız Ebû Huzeyme\'de buldum” sözü de böyle açıklanır: Ayetler unutulmuş değildi, başkasında yazılı hâli bulunamamıştı.\n\nNeden Hz. Peygamber bunu sağlığında yapmadı? Hattâbî\'nin cevabı şudur: Vahiy sürüyordu; bir hükmü ya da okunuşu değiştiren yeni ayet gelebilirdi. Kitap ancak vahiy bitince kapanabilirdi.',
      atiflar: atiflar('itkan-sahit', 'itkan-sahit-anlam', 'itkan-tevbe', 'itkan-hattabi'),
    },
    {
      baslik: 'İki toplama arasındaki fark', katman: 'derin',
      metin: 'Hz. Ebû Bekir\'in amacı kaybı önlemekti. Hz. Osman\'ın amacı ise ayrılığı önlemek: İnsanlar birbirinin okuyuşunu yanlış saymaya başlamıştı. Gönderilen mushafların sayısında ihtilaf vardır; Süyûtî yaygın sayının beş olduğunu söyler, dört ve yedi diyenler de vardır. Tarih için İbn Hacer hicrî 25 yılını verir. Ayetlerin sırası ise bir seçim konusu değildi: Süyûtî bunun Hz. Peygamber\'in bildirmesiyle belirlendiğinde icmâ, yani görüş birliği nakleder.\n\nBu mushaflardan biri bugün elimizde mi? Topkapı ve Taşkent\'teki ünlü nüshalar için bu söylenmiştir; incelemeler ikisinin de Hz. Osman\'ın mushaflarından biri olmadığını göstermiştir. Yine de Topkapı nüshası, katalog kaydına göre hicrî 1.–2. yüzyıla aittir ve iki varaklık yer dışında Kur\'an\'ın tam metnini içerir. Ayrıntısı aşağıda, “Tama yakın nüshaların tarihi” başlığındadır.',
      atiflar: atiflar('itkan-fark', 'itkan-fark-osman', 'itkan-kac', 'itkan-icma', 'itkan-yil', 'tdv-mushaf-asil', 'topkapi-cc-kunye', 'topkapi-cc-kapsam'),
    },
    {
      baslik: 'Karbon-14 ile tarihlenen öteki nüshalar', katman: 'derin',
      metin: `Açıklama'da dört örnek verdik. Kaynaklarda geçen ötekiler şunlardır:

– San'a palimpsesti (DAM 01-27.1 ve dağınık varakları): 81 varak; üstteki metin Kur'an'ın yaklaşık %41'i. Parşömen, Sadeghi ve Bergmann'a göre %95 olasılıkla 578–669 arasındandır; Islamic Awareness'in aktardığı birleşik sonuç 606–649'dur. Corpus Coranicum mushafı “büyük bir kesinlikle” 700'den önceye koyar. Alttaki silinmiş metin bugünkünden farklıdır; bunu “İtirazlar ve cevaplar”da ele aldık.

– San'a DAM 01-25.1: 29 varak; 543–643.

– San'a DAM 20-33.1: Yaklaşık 520 varaklık büyük bir mushaftan 25 kadar varak kalmıştır. Von Bothmer nüshayı 710–715 dolayına koymuştu; karbon-14 daha erken bir tarihe, 657–690 arasına işaret eder.

– Kayrevan R 38: 210 varak; 648–691. Aynı sayfa, Déroche'un nüshayı üslubuna bakarak 8. yüzyılın ilk yarısına koyduğunu da aktarır.

– Leiden Or. 14.545b: Paris'teki Arabe 331 ile aynı mushaftandır (88 varak, metnin yaklaşık %28,5'i). 652–765; bunun içinde %81,1 olasılıkla 652–715.

– Leiden Or. 14.545a: St. Petersburg'daki Marcel 5 ile aynı mushaftandır. 652–763.

– Leiden Or. 8264: papirüs üzerine bir parça. 653–766.

– Dublin, Chester Beatty Is. 1615 I: 47 varak. Islamic Awareness 591–643 sonucunu aktarır; bu sonucu yalnız o sitede bulduk.

Rakamlar neden kaynaktan kaynağa bir iki yıl oynuyor? Corpus Coranicum aynı ölçümleri güncel kalibrasyon eğrisiyle (IntCal 2020) yeniden hesaplar: Birmingham için 578–646, Tübingen için 648–674 verir. Açıklama'daki 568–645 ve 649–675, üniversitelerin kendi duyurularındaki rakamlardır.

Marx ve Jocham bir şey daha kaydeder: Tübingen, Berlin ve Leiden'deki dört parça, karbon-14 ile, yazı özelliklerine bakılarak sanıldığından daha eski çıkmıştır. Corpus Coranicum da Tübingen nüshası için şu ölçüyü koyar: Parşömenin hazırlanması ile yazmanın tamamlanması arasındaki süre çok uzun değilse nüsha bir 7. yüzyıl belgesidir.`,
      atiflar: atiflar('sana1-ia-kapsam', 'sana1-ia-karbon', 'sana1-cc', 'sanaa-karbon', 'dam-0125-ia', 'dam-2033-ia', 'kayrevan-r38-ia', 'leiden-14545bc-ia', 'arabe331-ia-kunye', 'leiden-14545a-cc', 'leiden-or8264-marx', 'is1615-ia', 'birmingham-cc', 'tubingen-cc-karbon', 'genel-marx-ozet'),
    },
    {
      baslik: 'Tama yakın nüshaların tarihi: kim ne diyor?', katman: 'derin',
      metin: `Hicrî 1. yüzyıldan, üzerinde tarih bulunan yalnız bir Kur'an yazması bilinir. Ötekilerin tarihi yazı biçimi, süsleme, imla ve karbon-14 ile belirlenir. Bu yüzden araştırmacılar aynı nüsha için farklı tarihler verir.

– Topkapı (H.S. 44/32): Karatay'ın 1962 kataloğu hicrî 1.–2. yüzyıl der. Corpus Coranicum yazı üslubuna ve imlaya bakarak 8. yüzyılı, erken Abbasî dönemini önerir. Islamic Awareness hicrî 1. yüzyılın sonu – 2. yüzyılın başı der. Hikem dergisindeki incelemeye göre Altıkulaç, en iyimser ihtimalle hicrî 2. yüzyılın ilk çeyreğini verir.

– Türk ve İslam Eserleri Müzesi 457: Son varağında “Osman b. Affân 30 yılında yazdı” kaydı vardır; yazı ve süsleme bunu mümkün kılmaz. Altıkulaç'a göre hicrî 1. yüzyılın ikinci yarısına ya da 2. yüzyılın ilk yarısına aittir. Varak sayısını bir kaynak 439, öteki 438 verir.

– Kahire, el-Meşhedü'l-Hüseynî: Islamic Awareness'in aktardığına göre hicrî 1. yüzyılın ikinci yarısındandır ve Altıkulaç da bu tarihi benimser. Corpus Coranicum 700–800 der; yazı üslubunu hicrî 2. yüzyıl yazmalarına özgü bulur. Hikem'deki inceleme ise “hicrî I. asrın ilk yarısı” diye aktarır; bu, öteki iki aktarımla uyuşmaz.

– Topkapı “Medine” (M. 1): Islamic Awareness hicrî 1. yüzyılın sonu – 2. yüzyılın başı, Corpus Coranicum 700–800 der; Karatay'ın kataloğu ise hicrî 2.–3. yüzyıl. Hikem'deki incelemeye göre Altıkulaç hicrî 1. yüzyılın ikinci yarısına koyar ve eski mushaflar içinde en çok kâtip hatasının bu nüshada bulunduğunu belirtir.

– Londra Or. 2165: British Library 8. yüzyıl, Corpus Coranicum 750'den önce der. Islamic Awareness'in aktardığına göre Yasin Dutton hicrî 30–85 arasını önerir. Noseda ilk varağı Kahire baskısıyla karşılaştırmış, 16 imla farkı bulmuştur; hepsi uzun “a” sesi için elif yazılıp yazılmamasıdır.

– Paris–St. Petersburg nüshası: Corpus Coranicum 750'den önce der. Islamic Awareness'in aktardığına göre Déroche hicrî 1. yüzyılın üçüncü çeyreğini önerir. Nüsha beş ayrı kâtibin elinden çıkmıştır.

– Meşhed: Islamic Awareness nüshayı “İbn Mes‘ûd'un sure sıralamasıyla yazılmış erken bir Kur'an” diye tanıtır; verdiği kapsam oranı, sonradan başka bir elle yapılan düzeltmeler sayılmadan hesaplanmıştır.

– Taşkent (Semerkant): Kur'an'ın yaklaşık üçte biri. 8. yüzyıla tarihlenir; bir varağının karbon aralığı geniştir (%95 olasılıkla 595–855). Altıkulaç'a göre Hz. Osman'ın mushaflarından biri değildir.

– San'a'daki “Hz. Ali” mushafı: 275 varak; metnin yaklaşık %86'sı. Altıkulaç hicrî 1. yüzyılın ikinci yarısını düşünür; Yemenli yetkili el-Ekva‘a göre nüsha muhtemelen hicrî 2. yüzyılda yazılmıştır. Hz. Ali'ye ait olduğu kabul edilmez.

– Kahire İslam Sanatları Müzesi (MIA 24145): 281 varak; metnin yaklaşık %87'si. Hicrî 1./2. yüzyıla tarihlenir.

Ortak nokta şudur: Bu nüshaların Hz. Osman'ın ya da Hz. Ali'nin kendi nüshası olduğu kabul edilmiyor. Müneccid'in değerlendirmesine göre yazı farkları, yazıldıkları yüzyıllar ve farklı boyutları dikkate alınırsa Hz. Osman'ın mushaflarından çoğaltılmış olmalıdırlar; “Osman Mushafı” adını da bu yüzden almışlardır.`,
      atiflar: atiflar('genel-ia-ihtiyat', 'topkapi-cc-kunye', 'topkapi-cc-tarih', 'topkapi-cc-altikulac-hata', 'topkapi-ia', 'topkapi-altikulac-hikem', 'tiem457-hikem', 'kahire-hikem', 'medine1a-hikem', 'taskent-hikem', 'tiem457-ia-tarih', 'tiem457-ia-kunye', 'kahire-ia', 'kahire-cc', 'medine1a-ia', 'medine1a-cc', 'londra-bl-katalog', 'londra-cc', 'londra-ia-tarih', 'paris-cc', 'paris-ia', 'meshed-ia', 'taskent-ia-tarih', 'taskent-ia-kunye', 'sana-ali-ia', 'mia24145-ia'),
    },
    {
      baslik: 'Erken nüshalar metnin ne kadarını kapsıyor?', katman: 'derin',
      metin: `Sergio Noja Noseda, hicazî yazılı en erken nüshaları Kral Fuad baskısıyla karşılaştırmış ve Kur'an metninin %83'ünün bu nüshalarda bulunduğu sonucuna varmıştır. Bunu aktaran Islamic Awareness sitesi, hicrî 1. yüzyıla atfedilebilen elli yazmayı kendisi saymıştır. Onun hesabına göre bu yazmalar birlikte metnin yaklaşık %96'sını, 6236 ayetin 6059'unu içerir; 111-113. sureler bu yazmalarda yoktur. Otuz üç yazmada bir sureden ötekine 330 geçiş vardır ve hepsinde sure sırası bugünkü basılı metinle aynıdır.

Bu sayılar Müslüman savunma amaçlı bir sitenin kendi hesabıdır. Site, listelediği yazmalardan bazılarının hicrî 2. yüzyılın başına uzanabileceğini de kendisi söyler. Akademik karşılığı Marx ve Jocham'ın sayısıdır: yalnız Avrupa koleksiyonlarında 2000'den fazla varak.

Aynı site daha ileri bir yargıda da bulunur: Ona göre Geç Antik Çağ'dan, en erken yazmalarının sayısı ve içerdiği metin bakımından Kur'an'a yaklaşan başka bir eser yoktur. Bu yargıyı bağımsız bir karşılaştırmalı çalışmada görmedik. Bu yüzden Açıklama'da üstünlük cümlesi kurmadık, tarihleri yan yana koyduk.`,
      atiflar: atiflar('genel-noseda-83', 'genel-ia-96', 'genel-ia-sure-sirasi', 'genel-ia-ihtiyat', 'genel-ia-kiyas', 'genel-marx-2000'),
    },
    {
      baslik: 'Karşılaştırmanın ayrıntıları ve sınırları', katman: 'derin',
      metin: `Araştırmacıların dili: Sinai'nin ifadeleri “varsayılan görüş” ve “yüksek ihtimal”dir. Aynı makalede bir çekince de koyar: Hz. Peygamber'in vefatından sonraki ilk on yıl kadar sürede metin henüz tam sabitlenmemiş olabilir. Hemen ardından, surelerin çoğunun vefat sırasında mevcut olduğu görüşünü destekleyen nedenleri sayar.

Sinai, Kur'an'ı İbranice Kutsal Kitap'la iki yerde karşılaştırır. Ona göre peygamber sözü derlemeleri zamanla o peygamberin hayatına dair menkıbeleri içine çeker; bu tür eklemelerin Kur'an'a girememiş ve ayrı bir literatürde kalmış olması, erken sabitlenmenin göstergesidir. İbranice Kutsal Kitap'ta anlaşılması güç ifadeler çoğu kez metnin içine açıklayıcı notlar eklenmesine yol açmıştır; Kur'an'da bu tür ekler ona göre “göze çarpacak biçimde” yoktur.

Titiz aktarım Kur'an'a özgü değildir. Britannica, İbranice metnin kâtiplerce şaşırtıcı bir sadakatle aktarıldığını yazar; ancak tek standart metnin egemen olması görece geç bir gelişmedir. Rigveda da UNESCO'ya sunulan adaylık dosyasına göre üç bin yılı aşkın süredir sözle, pek az değişiklikle aktarılmıştır; o dosyadaki koleksiyonun en eski tarihli nüshası MS 1464'tendir. Kur'an'da ezber ile yazı baştan beri yan yana yürümüş, yazılı nüshalar da ilk yüzyıla kadar çıkmıştır.

Yeni Ahit'in sayıları: Strutwolf'a göre Yunanca el yazmalarının 2500'den fazlası ayin okuma kitabıdır. Yazarların kendi nüshaları elde yoktur. En eski parça sayılan P52 neredeyse tek bir tam kelime içermez. Öte yandan CSNTM'nin yazısı Kur'an'ın erken tanıklarını “görece az” bulur; aynı yazı Corpus Coranicum kataloğunda 800'den fazla parça ve 30.000'den fazla sayfa bulunduğunu aktarır.

İki küçük not: Encyclopaedia Iranica, Avesta'nın en eski el yazması için aynı maddede iki ayrı yıl verir (1288 ve 1278). İlyada'nın Orta Çağ geleneği 10. yüzyıldan iki nüshayla başlar; “en eski tam metin” denen, bunlardan Venetus A'dır.`,
      atiflar: atiflar('sinai-2-ozet', 'sinai-1-660', 'sinai-2-sinir', 'sinai-2-sure-ici', 'sinai-2-erken-sabitlenme', 'sinai-2-tanah-karsilastirma', 'tanah-sadakat', 'rigveda-sozlu', 'rigveda-en-eski', 'ya-lektionar', 'ya-otograf-yok', 'ya-p52-wibilex', 'csntm-erken-tanik', 'csntm-corpus', 'avesta-en-eski', 'avesta-k7a-1278', 'ilyada-ortacag-baslangic', 'ilyada-venetus-a'),
    },
    {
      baslik: 'Tahrif ne kadar oldu? Dört görüş', katman: 'derin',
      metin: 'Müslümanlar Tevrat ve İncil\'in aslının Allah\'tan geldiğine inanır. Eldeki nüshaların ne kadar değiştiğinde ise İbn Hacer dört görüş sayar: hepsi değişti; çoğu değişti; azı değişti; söz değil, yalnız anlam değiştirildi. Birinci görüşü aşırı bulur.\n\nİbn Abbas\'tan gelen aşağıdaki söz, bazı kitaplarda yazılı değişiklik yapıldığını söyler. Ona nispet edilen başka bir söz ise buna ters düşer; bunu yukarıdaki “Görüşler” bölümünde bulabilirsin.',
      hadisler: ['ehli-kitaba-sormak-buhari-7523'], atiflar: atiflar('ibn-hacer-1', 'ibn-hacer-2'),
    },
    {
      baslik: 'Farklı okuyuşlar bir çelişki mi?', katman: 'derin',
      metin: 'Farklı okuyuşlar gizlenmiş bir konu değildir; hadis kitaplarında anlatılır. Hz. Peygamber iki sahâbînin farklı okuyuşunu da onaylamış ve Kur\'an\'ın “yedi harf” üzere indiğini söylemiştir. Yedi harfin tam olarak ne olduğu âlimler arasında tartışmalıdır.\n\nİlk mushaflarda nokta ve hareke yoktu. Hz. Osman\'ın gönderdiği mushaflar arasında da bazı küçük farklar bulunduğu kaynaklarda yazılıdır. Bu yüzden “hiçbir nüshada tek harf fark yoktur” demek doğru olmaz. Daha doğru ifade şudur: Ortak bir yazılı metin vardır; onun izin verdiği, nakledilmiş okuyuşlar da bilinir ve kayıtlıdır.\n\nEl yazmaları da bunu gösterir: Marx ve Jocham, şimdiye kadar MS 800\'den önceye ait olup yedi kıraatten biriyle birebir örtüşen bir nüsha bulunmadığını not eder. Bu, harflerin iskeletiyle değil, noktasız ve harekesiz metnin nasıl okunduğuyla ilgili bir tespittir.',
      hadisler: ['yedi-harf-buhari-4992'], atiflar: atiflar('tdv-kuran-nokta', 'tdv-mushaf-fark', 'genel-marx-kiraat-siniri'),
    },
  ],
  hikmetler: [
    { baslik: 'Koruma, insanların eliyle', metin: 'Râzî şu soruyu sorar: Allah koruyacağını söylediyse sahâbe neden Kur\'an\'ı toplamak için uğraştı? Cevabı güzeldir: Onların emeği, korumanın kendisiydi. Vaat, insanı kenara çekmez; ona bir görev verir.', atiflar: atiflar('razi-sahabe') },
    { baslik: 'Ezber herkesi bekçi yapar', metin: 'Râzî\'nin örneği hâlâ tanıdık: Saygın bir hoca bile bir harfi yanlış okusa, çocuklar “Hocam, doğrusu şöyle” diye düzeltir. Kur\'an okumak ibadet olduğu için metin yalnız kütüphanede değil, her gün namazda ve dillerde yaşar.', atiflar: atiflar('razi-cocuk', 'razi-ezber', 'tdv-kuran-ibadet') },
    { baslik: 'Kalıcı bir mucize', metin: 'Hadiste Hz. Peygamber kendisine verilen mucizenin vahiy olduğunu söyler. İbn Hacer\'in aktardığı bir açıklamaya göre diğer mucizeleri yalnız o gün orada olanlar gördü; Kur\'an ise her çağda okunabilir.', hadisler: ['vahiy-mucizesi-buhari-4981'], atiflar: atiflar('ibn-hacer-4981') },
  ],
  itirazlar: [
    {
      itiraz: 'Hz. Osman kendi nüshası dışındakileri yaktırdı. San\'a\'da bulunan silinmiş alt metin de bugünkünden farklı. Demek ki başka Kur\'anlar vardı ve bunlar ortadan kaldırıldı. “Tek harfi değişmedi” sözü, farklı olanlar yok edildiği için söylenebiliyor.',
      cevap: `Çoğaltma gizli yapılmadı ve tek kişinin seçimi değildi. Süyûtî'nin sahih senetle aktardığına göre Hz. Ali, Hz. Osman'ın bunu sahâbenin gözü önünde ve onayıyla yaptığını söylemiştir. Çoğaltma, Hz. Ebû Bekir döneminde yapılan derlemeye dayanıyordu ve Kur'an'ı ezbere bilenler hayattaydı. İbn Mes‘ûd'un itirazı ise, TDV'nin özetine göre, işten çok heyetin başına Zeyd'in getirilmesineydi; sonra o da uygulamaya uymuştur.

İtirazın dayandığı iki bilgi doğrudur ve İslam kaynakları bunları gizlemez. Yakma olayını Buhârî açıkça anlatır. Sahâbeden bazılarının kendi nüshalarında farklar bulunduğu da kayıtlıdır. San'a nüshasının alt metnini inceleyen Sadeghi ve Bergmann, onun Hz. Osman'ın metin geleneğine ait olmadığını ve bu türden bilinen tek nüsha olduğunu yazar.

Bu farklar “bambaşka bir Kur'an” demek değildir. Marx ve Jocham, alt metinde bugünkü metinden kayda değer farklar bulunduğunu, bunların da İslam tefsir kaynaklarında aktarılan, kabul görmemiş okuyuş türlerini hatırlattığını yazar. Nicolai Sinai'ye göre ne bu alt metin ne de yazılı kaynaklar surelerin içeriği konusunda gerçek bir anlaşmazlık gösterir.

Cevabın sınırı: Yakılan nüshalar elimizde olmadığı için aralarındaki farkların tam listesini bilemeyiz; bilgimiz rivayetlere ve San'a gibi az sayıda parçaya dayanır.`,
      hadisler: ['mushaflarin-cogaltilmasi-buhari-4987'], atiflar: atiflar('itkan-ali', 'tdv-kuran-ibnmesud', 'tdv-kuran-imha', 'tdv-mushaf-ozel', 'sadeghi', 'sana1-marx-alt-metin', 'sinai-2-sure-ici'),
    },
    {
      itiraz: 'Karbon testine bu kadar yük bindirilemez. Test, derisi kullanılan hayvanın ne zaman öldüğünü gösterir; mürekkebin ne zaman sürüldüğünü değil. Birmingham\'daki iki yaprak Kur\'an\'ın tamamı da değildir. Üstelik aynı yaprak için laboratuvarlar yüz yılı aşan farklı sonuçlar verdi. Bu testle Kur\'an\'ın 650\'de mi, 700\'de mi son hâlini aldığı bilinemez.',
      cevap: `Sonuç tek bir teste dayanmıyor. Karbon-14, yazı incelemesi, ayrı ülkelerde korunan çok sayıda nüsha, van Putten'in yazım karşılaştırması ve kesintisiz ezber aynı döneme işaret ediyor. Van Putten'in bulgusu geleneksel tarihle, yani Hz. Osman dönemiyle tam uyumludur. Nicolai Sinai de standart metnin 650 ya da öncesine tarihlenmesini “varsayılan görüş” sayar.

Deri ve mürekkep: Test gerçekten derinin yaşını verir; Birmingham Üniversitesi mürekkebi tarihlemenin güvenilir bir yolu olmadığını kendisi belirtir. Ama yazı biçimi de aynı şeyi söyler: Marx ve Jocham'a göre karbonla en eski çıkan nüshalar, en erken yazı türüyle yazılmış olanlardır. Corpus Coranicum'un Tübingen nüshası için koyduğu ölçü de budur: Parşömenin hazırlanması ile yazılması arasındaki süre çok uzun değilse nüsha bir 7. yüzyıl belgesidir.

İki yaprak: Birmingham tek örnek değildir. Tübingen'de 77, Berlin'de 210 varaklık nüshaların parşömeni de ölçüldü; sonuçları yukarıdadır.

Laboratuvar farkları: Tarihçi Stephen Shoemaker bu itirazı savunur ve verdiği örnekler önemlidir: Bir laboratuvarın 611-660 dediği yaprağa bir başkası 433-599 demiştir. Ona göre yöntem yüzyıllar ölçeğinde sağlamdır; birkaç on yılı ayırt etmeye yetmez. Öte yandan San'a nüshasında Arizona, Zürih ve Oxford'daki ölçümler birbirine çok yakındır; aykırı sonuçların çoğu tek bir laboratuvardan gelir. Bunu derleyen Islamic Awareness savunma amaçlı bir sitedir ve o laboratuvarı kusurlu bulur; Shoemaker ise bu açıklamayı kabul etmez.

Shoemaker da Kur'an'ın bugünkü hâliyle 8. yüzyılın başında var olduğunu kabul eder; tartışma birkaç on yıl üzerinedir. Bruce Fudge, Shoemaker'ın kitabını eleştirirken kaynakların orada anlatıldığından çok daha karmaşık olduğunu yazar.

Cevabın sınırı: Karbon-14 tek başına birkaç on yıllık farkı ayırt edemez; bu yüzden tarihi öbür delillerle birlikte okuyoruz.`,
      atiflar: atiflar('van-putten-sonuc', 'sinai-2-ozet', 'bham-olum', 'bham-murekkep', 'bham-kapsam', 'genel-marx-yazi-sirasi', 'tubingen-cc-karbon', 'tubingen-cc-kunye', 'berlin-1913-cc-kunye', 'shoemaker-sinir', 'shoemaker-lab', 'shoemaker-sekizinci', 'sanaa-lab', 'sanaa-lyon', 'fudge'),
    },
    {
      itiraz: 'Bir metnin iyi korunmuş olması onu Allah\'ın sözü yapmaz. İşaya tomarı da bin yıl boyunca büyük ölçüde korunmuş. “Kur\'an korunmuştur, çünkü Kur\'an öyle diyor” demek de kendi kendini kanıtlamaktır.',
      cevap: 'Bu ayrım doğrudur ve biz de aynı ayrımı yapıyoruz. Korunmuşluk, “Bugün okuduğumuz, o gün okunan mı?” sorusuna cevap verir. “Bu söz kimden?” sorusu ise ayrıca ele alınır. Birinci sorunun cevabı ikincisinin ön şartıdır: Önce elimizdeki sözün o gün okunan söz olduğunu bilmek gerekir.\n\nDöngü uyarısını Râzî yüzyıllar önce yapmıştır. Kur\'an\'a ekleme yapıldığını ileri süren birine karşı Hicr 9\'u delil getirmeyi zayıf bulur; çünkü bu, bir şeyi kendisiyle ispatlamaya benzer. Bu yüzden inanmayan birine ayetle değil, yazma, ezber, toplama ve el yazmaları gibi herkesin inceleyebileceği verilerle konuşmak gerekir. Ayet, inanan için bu verilerin arkasındaki anlamı gösterir.',
      atiflar: atiflar('razi-dongu', 'isaya'),
    },
    {
      itiraz: 'Kur\'an, Hristiyanlardan İncil\'deki hükümlere uymalarını ister (Mâide 47). Bozulmuş bir kitaba uyulması istenir mi? Ya İncil o gün sağlamdı ve bugünkü de aynıdır, ya da Kur\'an çelişiyor.',
      cevap: 'Müfessirler Mâide 47\'yi şöyle anlar: İncil\'de Hz. Muhammed\'i haber veren müjdeyi kabul edin, yürürlükten kalkmamış hükümleri uygulayın ve kitabı değiştirilmekten koruyun. Bu anlayışta ayet, eldeki nüshaların her cümlesine onay vermek değildir. Mâide 48\'deki “ölçü olma” görevi de bunu tamamlar.\n\nÂlimler o günkü nüshaların durumunu farklı değerlendirmiştir. Kimi değişikliğin az olduğunu, kimi de yalnız yorumda olduğunu söyler. İki görüşte de önceki kitaplarda gerçek vahiyden bölümler vardır; onlara çağrı anlamlı kalır. TDV\'nin İncil maddesi, Hristiyanların kendi kitaplarını değiştirdiğine dair Kur\'an\'da açık bir ifade olmadığını, bu sonuca dolaylı ifadelerden varıldığını da belirtir.\n\nCevabın sınırı: Bu, Müslümanın inancının kendi içinde tutarlı olduğunu gösterir; bir Hristiyanı İncillerin değiştiğine tek başına ikna etmez.',
      atiflar: atiflar('tdv-incil-5-47', 'tdv-incil-tahrif', 'ibn-hacer-2'),
    },
  ],
  tefsirler: [
    { mufessir: 'Taberî (ö. h. 310) · Câmiu\'l-beyân', ozet: 'Hicr 9\'daki korumayı metin üzerinden açıklar: Kur\'an\'a ondan olmayan eklenemez, ondan olan eksiltilemez. Hükümleri, sınırları ve farzları da bunun içindedir.', atiflar: atiflar('taberi-hicr9') },
    { mufessir: 'Fahreddin er-Râzî (ö. h. 606) · Mefâtîhu\'l-gayb', ozet: 'Ayette korunacak olanın kim olduğu konusunda iki görüş aktarır: Kur\'an ya da Hz. Peygamber. Kendisi ilk görüşü, yani Kur\'an\'ın korunduğunu daha güçlü bulur. Korumanın nasıl gerçekleştiğine dair görüşleri de sıralar: Kur\'an\'ın benzersiz dili, onu ezberleyip öğreten topluluklar ve en küçük yanlışı fark eden okuyucular. Sahâbenin derlemesini de bu korumanın bir parçası sayar.', atiflar: atiflar('razi-iki-gorus', 'razi-tercih', 'razi-sahabe', 'razi-ezber', 'razi-cocuk') },
    { mufessir: 'İbn Kesîr (ö. h. 774) · Tefsîru\'l-Kur\'âni\'l-azîm', ozet: 'Allah katındaki asıl kitaplarla insanların elindeki nüshaları ayırır. Asıllar korunmuştur; eldeki nüshalara ise değiştirme, ekleme ve eksiltme girmiştir.', atiflar: atiflar('ibn-kesir-78-vehb') },
  ],
  gorusler: [
    { sahip: 'Buhârî\'nin Sahîh\'inde yer alan görüş', gorus: 'Hiç kimse Allah\'ın kitaplarından birinin sözünü yok edemez; değiştirme, sözü asıl anlamından başka bir anlama çekmektir. İbn Kesîr bunu İbn Abbas\'ın sözü olarak aktarır. İbn Hacer ise bu cümlenin Buhârî\'nin kendi açıklaması olabileceğini söyler. İbn Abbas\'ın, aşağıda “Dört görüş” başlığında geçen başka bir sözü de buna ters düşer.', atiflar: atiflar('ibn-kesir-78', 'ibn-hacer-celiski') },
    { sahip: 'İbn Teymiyye (İbn Hacer\'in aktarımıyla)', gorus: 'Değişiklik metnin az bir bölümünde olmuştur; büyük bölümü olduğu gibi durur.', atiflar: atiflar('ibn-hacer-2') },
    { sahip: 'İbn Hacer el-Askalânî', gorus: 'Yorumun değiştirildiğinde şüphe yoktur; asıl tartışma sözlerin değişip değişmediğindedir. Kendisi, eldeki metinlerde bu sözlerle Allah\'tan gelmiş olamayacak bölümler bulunduğunu yazar. Bununla birlikte hepsinin değiştirildiğini söylemeyi aşırılık sayar.', atiflar: atiflar('ibn-hacer-1', 'ibn-hacer-tercih') },
  ],
  terimler: ['mushaf', 'arza', 'tahrif', 'yedi-harf', 'palimpsest', 'radyokarbon'],
  ilgili: ['kelime-sayilari', 'peygamberligin-delilleri', 'hadis-cesitleri'],
  etiketler: ['kur\'an', 'tevrat', 'incil', 'mushaf', 'el yazması', 'tahrif'],
};
const kelime = konu.kisaCevap.split(/\s+/).length;
if (kelime > 80) throw new Error(`Özet ${kelime} kelime (en çok 80).`);
console.log('Özet:', kelime, 'kelime');

const NOT = '# Bu içerik İNCELEMEDEDİR. Kaynaklarıyla karşılaştırılıp onaylanmadan "durum: onayli" yapılmamalıdır.\n';
const yeniKaynaklar = Object.entries(kaynaklar).map(([id, k]) => [`src/content/kaynaklar/${id}.yaml`, yaz(k, 0) + '\n']).filter(([yol]) => !existsSync(join(KOK, yol)));
const yazilacak = Object.entries(hadisler);
dosyalariYaz(KOK, {
  'src/content/konular/kuranin-korunmasi.md': `---\n${NOT}${yaz(konu, 0)}\n---\n`,
  ...Object.fromEntries(yazilacak.map(([id, h]) => [`src/content/hadisler/${id}.yaml`, NOT + yaz(h, 0) + '\n'])),
  ...Object.fromEntries(yeniKaynaklar),
});
