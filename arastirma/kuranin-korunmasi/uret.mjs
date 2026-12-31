// KUR'AN'IN KORUNMASI KONUSUNU ÜRETEN BETİK
// Türkçe metin burada yazılıdır; özgün alıntı, yer ve adresler topla.mjs'nin ürettiği JSON'lardan kopyalanır.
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
const bul = (liste, id) => liste.find((k) => k.id === id) ?? (() => { throw new Error('Araştırma kaydı yok: ' + id); })();
const atif = (id) => {
  const k = bul(alintilar, id);
  return { kaynak: k.eser, yer: k.yer, url: k.url, alinti: temizle(k.ozgun_metin.replace(/\s*«[٠-٩]+»/g, '')), ...(k.dil && { alintiDili: k.dil }) };
};
/** Aynı sayfadan gelen alıntılar tek atıfta toplanır (araya […] girer). */
const atiflar = (...idler) => {
  const liste = [];
  for (const a of idler.map(atif)) {
    const ayni = liste.find((x) => x.url === a.url);
    if (ayni) ayni.alinti += ' […] ' + a.alinti; else liste.push(a);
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
  'codex-sinaiticus-bl': { yazar: 'British Library', eser: 'Codex Sinaiticus (Add MS 43725) katalog kaydı', url: 'https://searcharchives.bl.uk/catalog/032-002169711', tur: 'tarih', dil: 'en' },
};

// ---------------------------------------------------------------- KONU
const hUrl = (id) => bul(hadisKayitlari, id).url;
const T = 'TDV İslâm Ansiklopedisi';
const konu = {
  baslik: 'Kur\'an\'ın Tevrat ve İncil\'den farkı ne?',
  soru: 'Kur\'an\'ın Tevrat ve İncil\'den farkı ne? Bugüne nasıl ulaştı?',
  bolum: 'sorular', sira: 13, durum: 'incelemede',
  kisaCevap:
    'En belirgin fark, vahiyle kitap arasındaki yoldadır. Kur\'an, Hz. Peygamber hayattayken ezberlendi ve yazıldı; vefatından sonraki yirmi yıl içinde tek metin olarak çoğaltıldı. Bugünkü İnciller ise Hz. İsa\'dan sonra başkalarınca yazıldı. Tevrat\'ın bugünkü hâlini nasıl aldığı tartışmalıdır. Erken nüshalar Kur\'an metninin çok eski olduğunu destekler; karbon testi metnin tamamını tek başına kanıtlamaz. Müslümanlar önceki kitapların aslına da inanır. Ne ölçüde değiştikleri konusunda âlimler farklı düşünür.',
  gorsel: {
    tur: 'ozel', bilesen: 'ParalelZamanCizgisi', ad: 'Üç kitabın paralel zaman çizgisi',
    veri: {
      baslik: 'Üç kitap, paralel zaman çizgisi',
      giris: 'Çubuklar tarih aralığını, baklavalar tek bir tarihi gösterir. Ayrıntı için satıra dokun.',
      gorunumler: [
        {
          ad: 'Üç kitap yan yana', bas: -300, son: 1000,
          isaretler: [{ yil: -200, ad: 'MÖ 200' }, { yil: 200, ad: '200' }, { yil: 600, ad: '600' }, { yil: 1000, ad: '1000' }],
          not: 'Hz. Musa\'nın dönemi (ansiklopedilere göre MÖ 14-13. yüzyıl) bu çizginin çok solunda kalır.',
          notKaynak: kaynak('musa-tarih', 'Britannica, “Moses”'),
          seritler: [
            { ad: 'Tevrat ve İbranice Kutsal Kitap', renk: 'kiyas', olaylar: [
              { ad: 'Kumran\'daki tomarlar', tarih: 'MÖ 3. yüzyıl – MS 70 öncesi', bas: -300, son: 70, metin: 'Ölü Deniz yakınındaki mağaralarda bulunan el yazmaları. Birçoğu bugünkü İbranice metne çok yakındır; bazılarında ekleme, çıkarma ve kelime farkları vardır.', kaynak: kaynak('kumran-tarih', 'Israel Antiquities Authority') },
              { ad: 'Büyük İşaya tomarı', tarih: 'yaklaşık MÖ 125', bas: -125, son: -125, metin: 'İşaya, Tevrat\'ın beş kitabından biri değildir; İbranice Kutsal Kitap\'ın bir bölümüdür. Bulunduğunda, bilinen en eski İbranice Kutsal Kitap nüshalarından bin yıl kadar daha eskiydi.', kaynak: kaynak('isaya', 'The Israel Museum') },
              { ad: 'Masora çalışması', tarih: '6. – 10. yüzyıl', bas: 500, son: 1000, metin: 'Yahudi âlimler metni titizlikle derledi, okunuş işaretleri ekledi ve sabitledi.', kaynak: kaynak('masora', 'Britannica, “Masoretic text”') },
              { ad: 'Halep kodeksi', tarih: 'yaklaşık 950', bas: 950, son: 950, metin: 'Bugünkü Tevrat\'ın yazım biçimi büyük ölçüde bu nüshaya dayanır.', kaynak: kaynak('tdv-tevrat-halep', T + ', “Tevrat”') },
            ] },
            { ad: 'İncil', renk: 'icma', olaylar: [
              { ad: 'Hz. İsa\'nın dönemi', tarih: 'yaklaşık MÖ 6-4 – MS 30', bas: -5, son: 30, metin: 'Ansiklopedilerin verdiği yıllar. Hristiyan inancına göre Hz. İsa İncil\'i yazmamış, sözle duyurmuştur.', kaynak: kaynak('isa-tarih', 'Britannica, “Jesus”') },
              { ad: 'Dört İncil\'in yazılması', tarih: 'yaklaşık 65 – 1. yüzyılın sonu', bas: 65, son: 100, metin: 'Genel kabule göre ilk üç İncil 65-90 arasında, Yuhanna 1. yüzyılın sonuna doğru yazıldı.', kaynak: kaynak('tdv-incil-tarih', T + ', “İncil”') },
              { ad: 'P52 papirüs parçası', tarih: '125 dolayı denir; 3. yüzyıla uzanabilir', bas: 125, son: 300, belirsiz: true, metin: 'Yuhanna İncili\'nden küçük bir parça. Çoğu yerde en eski Hristiyan el yazması diye tanıtılır. Tarihi yalnız yazı biçimine dayandığı için kesin değildir.', kaynak: kaynak('p52', 'Nongbri 2020') },
              { ad: 'Yeni Ahit listesinin son hâli', tarih: '4. yüzyıl', bas: 300, son: 400, metin: 'Hangi yazıların kutsal sayılacağını gösteren liste bu yüzyılda kesinleşti. Dört İncil 2. yüzyılın sonundan beri yaygın kabul görüyordu.', kaynak: kaynak('tdv-incil-kanon', T + ', “İncil”') },
              { ad: 'Codex Sinaiticus', tarih: '4. yüzyıl (yaklaşık 325-374)', bas: 325, son: 374, metin: 'Yunanca Kutsal Kitap\'ın en ünlü eski nüshalarından biri. Üzerinde hem ilk kâtiplerin hem sonrakilerin çok sayıda düzeltmesi vardır.', kaynak: kaynak('sina', 'British Library') },
            ] },
            { ad: 'Kur\'an', renk: 'ayet', olaylar: [
              { ad: 'Vahyin inişi', tarih: '610 – 632', bas: 610, son: 632, metin: 'Gelen ayetler Hz. Peygamber hayattayken ezberlendi ve yazıldı.', kaynak: kaynak('bham-vahiy', 'University of Birmingham') },
              { ad: 'Toplama ve çoğaltma', tarih: '632 – yaklaşık 651', bas: 632, son: 651, metin: 'Hz. Ebû Bekir döneminde toplandı, Hz. Osman döneminde çoğaltılıp şehirlere gönderildi.', kaynak: kaynak('tdv-kuran-osman', T + ', “Kur\'an”') },
              { ad: 'Birmingham parşömeni', tarih: '568 – 645 (derinin yaşı)', bas: 568, son: 645, metin: 'Yalnız iki yaprak; 18-20. surelerden bölümler içerir. Yakından bakmak için üstteki ikinci düğmeyi seç.', kaynak: kaynak('bham-tarih', 'University of Birmingham') },
            ] },
          ],
        },
        {
          ad: 'Kur\'an\'a yakından bak', bas: 560, son: 700,
          isaretler: [{ yil: 570, ad: '570' }, { yil: 610, ad: '610' }, { yil: 650, ad: '650' }, { yil: 690, ad: '690' }],
          not: 'Karbon testi derinin yaşını ölçer; yazının ne zaman yazıldığını değil. Bu yüzden çubuk, metnin yazılış tarihi sayılmaz.',
          notKaynak: kaynak('bham-murekkep', 'University of Birmingham'),
          seritler: [
            { ad: 'Tarih kaynaklarına göre olaylar', renk: 'ayet', olaylar: [
              { ad: 'Vahyin inişi', tarih: '610 – 632', bas: 610, son: 632, metin: 'Hz. Peygamber gelen ayetleri okur, sonra vahiy kâtiplerine yazdırırdı.', kaynak: kaynak('tdv-kuran-yazi', T + ', “Kur\'an”') },
              { ad: 'Hz. Ebû Bekir\'in halifeliği', tarih: '632 – 634', bas: 632, son: 634, metin: 'Yemâme savaşında çok sayıda hafız şehit düşünce Zeyd b. Sâbit, Kur\'an\'ı tek bir derlemede topladı.', kaynak: { ad: 'Buhârî, no. 4986', url: hUrl('kuran-toplanmasi-buhari-4986') } },
              { ad: 'Hz. Osman\'ın mushafları', tarih: 'yaklaşık 646 – 651', bas: 646, son: 651, metin: 'Okuyuş ayrılıkları büyümesin diye bu derleme çoğaltıldı ve şehirlere gönderildi. İbn Hacer hicrî 25 yılını verir; başka kaynaklar 25-30 arasını söyler.', kaynak: kaynak('tdv-kuran-osman', T + ', “Kur\'an”') },
            ] },
            { ad: 'Karbon testi yapılan parçalar', renk: 'veri', olaylar: [
              { ad: 'Birmingham parşömeni', tarih: '568 – 645 (%95,4)', bas: 568, son: 645, metin: 'İki yaprak; 18-20. surelerden bölümler.', kaynak: kaynak('bham-tarih', 'University of Birmingham') },
              { ad: 'San\'a palimpsesti', tarih: '578 – 669 (%95)', bas: 578, son: 669, metin: 'Üzerindeki ilk yazı silinip yeniden kullanılmış bir nüsha. Tek yaprağın sonucudur; başka yapraklar için bir laboratuvar çok daha eski tarihler de buldu.', kaynak: kaynak('sanaa-karbon', 'Sadeghi ve Bergmann 2010, Islamic Awareness aktarımı') },
              { ad: 'Tübingen parçası', tarih: '649 – 675 (%95\'ten fazla)', bas: 649, son: 675, metin: 'Üç ayrı örnek üzerinde test yapıldı.', kaynak: kaynak('tubingen', 'Universität Tübingen') },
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
      aciklama: 'Taberî ayeti şöyle açıklar: Allah Kur\'an\'ı, ondan olmayan bir şeyin eklenmesinden ve ondan olanın eksiltilmesinden korur. Râzî ikinci bir görüşü de aktarır: Korunacak olan Hz. Peygamber\'dir. Kendisi ilk görüşü daha güçlü bulur.\n\nKurtubî burada bir karşılaştırma yapar: Önceki kitapların korunması insanlara bırakılmıştı, Kur\'an\'ın korunmasını ise Allah üstlendi.',
      aciklamaAtiflari: atiflar('taberi-hicr9', 'razi-iki-gorus', 'razi-tercih', 'kurtubi-hicr9'),
    },
    {
      ref: '5:48', asama: 'Öncekilerle bağ', ozet: 'Kur\'an öncekileri hem doğrular hem onlar için ölçü olur.',
      aciklama: 'Kur\'an kendini önceki kitapların rakibi olarak tanıtmaz. Onları doğrular ve onlar üzerinde “müheymin” olur. İbn Kesîr bu sözün üç anlamı birden taşıdığını söyler: güvenilir, şahit ve hakem. Yani Müslüman, önceki kitaplarda okuduğu bir bilgiyi Kur\'an\'la karşılaştırarak değerlendirir.',
      aciklamaAtiflari: atiflar('ibn-kesir-maide48', 'ibn-kesir-cureyc'),
    },
  ],
  adimlarBasligi: 'Delil: Kur\'an metninin yolunu nereden biliyoruz?',
  hukumAdimlari: [
    { dayanak: 'hadis', metin: 'Vahiy geldikçe yazılıyordu. Hz. Peygamber bir ayet inince Zeyd b. Sâbit\'i yazı malzemesiyle çağırttı. Süyûtî, Kur\'an\'ın tamamının onun döneminde yazıldığını, ama tek yerde toplanmadığını belirtir.', hadisler: ['vahiy-yazimi-buhari-4990'], atiflar: atiflar('itkan-yazili') },
    { dayanak: 'hadis', metin: 'O güne kadar inen bölümler her yıl okunup karşılaştırılıyordu. Buna arza, yani karşılıklı okuma denir. Hz. Peygamber\'in vefat ettiği yıl iki kez yapıldı.', hadisler: ['arza-buhari-4998'], atiflar: atiflar('tdv-arza') },
    { dayanak: 'hadis', metin: 'Hz. Ebû Bekir döneminde, dağınık yazılar ve ezber birlikte kullanılarak tek derleme yapıldı.', hadisler: ['kuran-toplanmasi-buhari-4986'] },
    { dayanak: 'hadis', metin: 'Hz. Osman döneminde bu derleme çoğaltılıp şehirlere gönderildi.', hadisler: ['mushaflarin-cogaltilmasi-buhari-4987'] },
    { dayanak: 'veri', metin: 'El yazmaları da ortak bir asla işaret ediyor. Marijn van Putten 14 erken nüshayı karşılaştırdı. İki türlü yazılabilen bir kelime, aynı yerlerde hep aynı biçimde yazılmıştı. Bunun ancak hepsi tek bir yazılı asıldan geliyorsa açıklanabileceğini savunur ve Hz. Osman dönemini bu sonuçla tam uyumlu bulur.', atiflar: atiflar('van-putten', 'van-putten-sonuc') },
    { dayanak: 'ayet', metin: 'Metnin Allah\'ın koruması altında olduğu ise tarihin ölçebileceği bir şey değil, ayete dayanan bir inançtır (Hicr 9).', atiflar: atiflar('taberi-hicr9') },
  ],
  bolumler: [
    {
      baslik: 'Üç kitap, üç ayrı yol', katman: 'aciklama',
      metin: 'Kur\'an: Müslümanlara göre sözleriyle birlikte vahiydir ve tek bir peygambere indi. İnişi, yazılması ve çoğaltılması birkaç on yıla sığar.\n\nİncil: Kur\'an\'a göre Hz. İsa\'ya verilen ilahî kitaptır. Bugünkü dört İncil ise onun hayatını ve sözlerini anlatır; bunlar ondan sonra yazılmıştır. Hristiyanlar da Hz. İsa\'nın kitap yazmadığını kabul eder, yazarların Kutsal Ruh\'un ilhamıyla yazdığına inanır. Yani iki dinin “vahiy” anlayışı farklıdır.\n\nTevrat: Klasik Yahudi inancına göre harfi harfine vahiydir; bu yönüyle Müslümanların Kur\'an inancına benzer. Çağdaş araştırmacılar arasında etkili olmuş bir teori ise Tevrat\'ın dört farklı kaynaktan derlendiğini ileri sürer. Yahudi kâtipler metni büyük bir titizlikle kopyalar: Her kelimeyi örnek nüshadan okur, tek harfi bile ezberden yazmazlar.',
      atiflar: atiflar('tdv-incil-yazma', 'tdv-incil-tarih', 'tdv-incil-ilham', 'tdv-tevrat-inanc', 'tdv-tevrat-kaynak', 'tdv-tevrat-kopya'),
    },
    {
      baslik: 'Karbon testi ne söyler, ne söylemez?', katman: 'aciklama',
      metin: 'Birmingham Üniversitesi\'ndeki iki parşömen yaprağın derisi, %95,4 olasılıkla 568 ile 645 yılları arasına tarihlendi. Hz. Peygamber\'in yaşadığı yıllara ya da hemen sonrasına denk gelen bir aralık bu.\n\nBu sonuç, yapraklardaki metnin çok erken olduğunu destekler. Ama üç şeyi tek başına söylemez. Birincisi, test, derisi kullanılan hayvanın ne zaman öldüğünü gösterir. Mürekkebin ne zaman sürüldüğünü göstermez; üniversite, mürekkebi tarihlemenin güvenilir bir yolu olmadığını belirtir. İkincisi, elimizde yalnız 18, 19 ve 20. surelerden bölümler var; bu iki yaprak Kur\'an\'ın tamamını kanıtlamaz. Üçüncüsü, bir metnin eski olması onun Allah\'tan geldiğini göstermez. Bu ayrı bir sorudur.',
      atiflar: atiflar('bham-tarih', 'bham-kapsam', 'bham-hayvan', 'bham-olum', 'bham-murekkep'),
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
      metin: 'Hz. Ebû Bekir\'in amacı kaybı önlemekti. Hz. Osman\'ın amacı ise ayrılığı önlemek: İnsanlar birbirinin okuyuşunu yanlış saymaya başlamıştı. Gönderilen mushafların sayısında ihtilaf vardır; Süyûtî yaygın sayının beş olduğunu söyler, dört ve yedi diyenler de vardır. Tarih için İbn Hacer hicrî 25 yılını verir. Ayetlerin sırası ise bir seçim konusu değildi: Süyûtî bunun Hz. Peygamber\'in bildirmesiyle belirlendiğinde icmâ, yani görüş birliği nakleder.\n\nBu mushaflardan biri bugün elimizde mi? Topkapı ve Taşkent\'teki ünlü nüshalar için bu iddia edilmiştir; ancak incelemeler ikisinin de Hz. Osman\'ın mushaflarından biri olmadığını göstermiştir.',
      atiflar: atiflar('itkan-fark', 'itkan-fark-osman', 'itkan-kac', 'itkan-icma', 'itkan-yil', 'tdv-mushaf-asil'),
    },
    {
      baslik: 'Tahrif ne kadar oldu? Dört görüş', katman: 'derin',
      metin: 'Müslümanlar Tevrat ve İncil\'in aslının Allah\'tan geldiğine inanır. Eldeki nüshaların ne kadar değiştiğinde ise İbn Hacer dört görüş sayar: hepsi değişti; çoğu değişti; azı değişti; söz değil, yalnız anlam değiştirildi. Birinci görüşü aşırı bulur.\n\nİbn Abbas\'tan gelen aşağıdaki söz, bazı kitaplarda yazılı değişiklik yapıldığını söyler. Ona nispet edilen başka bir söz ise buna ters düşer; bunu yukarıdaki “Görüşler” bölümünde bulabilirsin.',
      hadisler: ['ehli-kitaba-sormak-buhari-7523'], atiflar: atiflar('ibn-hacer-1', 'ibn-hacer-2'),
    },
    {
      baslik: 'Farklı okuyuşlar bir çelişki mi?', katman: 'derin',
      metin: 'Farklı okuyuşlar gizlenmiş bir konu değildir; hadis kitaplarında anlatılır. Hz. Peygamber iki sahâbînin farklı okuyuşunu da onaylamış ve Kur\'an\'ın “yedi harf” üzere indiğini söylemiştir. Yedi harfin tam olarak ne olduğu âlimler arasında tartışmalıdır.\n\nİlk mushaflarda nokta ve hareke yoktu. Hz. Osman\'ın gönderdiği mushaflar arasında da bazı küçük farklar bulunduğu kaynaklarda yazılıdır. Bu yüzden “hiçbir nüshada tek harf fark yoktur” demek doğru olmaz. Daha doğru ifade şudur: Ortak bir yazılı metin vardır; onun izin verdiği, nakledilmiş okuyuşlar da bilinir ve kayıtlıdır.',
      hadisler: ['yedi-harf-buhari-4992'], atiflar: atiflar('tdv-kuran-nokta', 'tdv-mushaf-fark'),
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
      cevap: 'Bu ciddi bir itirazdır ve dayandığı iki bilgi de doğrudur. Yakma olayını Buhârî açıkça anlatır. San\'a nüshasının alt metnini inceleyen Sadeghi ve Bergmann da onun Hz. Osman\'ın metin geleneğine ait olmadığını yazar; bu türden bilinen tek nüsha olduğunu belirtirler. Sahâbeden bazılarının kendi nüshalarında farklar bulunduğu İslam kaynaklarında da kayıtlıdır.\n\nAma bu bilgilerden “bambaşka bir Kur\'an vardı” sonucu çıkmaz. Çoğaltma gizli yapılmadı. Süyûtî\'nin sahih senetle aktardığına göre Hz. Ali, Hz. Osman\'ın bunu sahâbenin gözü önünde ve onayıyla yaptığını söylemiştir. İbn Mes‘ûd\'un itirazı ise, TDV\'nin özetine göre, işten çok heyetin başına Zeyd\'in getirilmesineydi; sonra o da uygulamaya uymuştur. Çoğaltma, Hz. Ebû Bekir döneminde yapılan derlemeye dayanıyordu ve Kur\'an\'ı ezbere bilenler hayattaydı.\n\nCevabın sınırı şudur: Yakılan nüshalar elimizde olmadığı için aralarındaki farkların tam listesini bilemeyiz. Bilgimiz rivayetlere ve San\'a gibi az sayıda parçaya dayanır.',
      hadisler: ['mushaflarin-cogaltilmasi-buhari-4987'], atiflar: atiflar('sadeghi', 'itkan-ali', 'tdv-kuran-imha', 'tdv-kuran-ibnmesud', 'tdv-mushaf-ozel'),
    },
    {
      itiraz: 'Karbon testine güvenilmez. Aynı yaprak için laboratuvarlar yüz yılı aşan farklı sonuçlar verdi. Bu testle Kur\'an\'ın 650\'de mi, 700\'de mi son hâlini aldığı bilinemez.',
      cevap: 'Tarihçi Stephen Shoemaker bunu savunur ve verdiği örnekler önemlidir: Bir laboratuvarın 611-660 dediği yaprağa bir başkası 433-599 demiştir. Ona göre yöntem yüzyıllar ölçeğinde sağlamdır; birkaç on yılı ayırt etmeye yetmez. Bu uyarı yerindedir. Bu sayfada da testi “kanıt” değil, “erkenliği destekleyen bir işaret” diye andık.\n\nYine de resmin öbür yarısı da var. San\'a nüshasında Arizona, Zürih ve Oxford\'daki ölçümler birbirine çok yakındır; aykırı sonuçların çoğu tek bir laboratuvardan gelir. Bunu derleyen Islamic Awareness savunma amaçlı bir sitedir ve o laboratuvarı kusurlu bulur; Shoemaker ise bu açıklamayı kabul etmez.\n\nShoemaker da Kur\'an\'ın bugünkü hâliyle 8. yüzyılın başında var olduğunu kabul eder; tartışma birkaç on yıl üzerinedir. Üstelik erken tarih yalnız karbona dayanmaz. Van Putten\'in yazım karşılaştırması ayrı bir delildir ve geleneksel tarihle uyumludur. Bruce Fudge da Shoemaker\'ın kitabını eleştirirken kaynakların orada anlatıldığından çok daha karmaşık olduğunu yazar. Araştırma sürüyor.',
      atiflar: atiflar('shoemaker-sinir', 'shoemaker-lab', 'shoemaker-sekizinci', 'sanaa-lab', 'sanaa-lyon', 'van-putten-sonuc', 'fudge'),
    },
    {
      itiraz: 'Bir metnin iyi korunmuş olması onu Allah\'ın sözü yapmaz. İşaya tomarı da bin yıl boyunca büyük ölçüde korunmuş. “Kur\'an korunmuştur, çünkü Kur\'an öyle diyor” demek de kendi kendini kanıtlamaktır.',
      cevap: 'İtirazın iki bölümü de haklıdır. Korunmuşluk, “Bugün okuduğumuz, o gün okunan mı?” sorusuna cevap verir. “Bu söz kimden?” sorusu ise ayrıca ele alınır.\n\nDöngü uyarısını Râzî yüzyıllar önce yapmıştır. Kur\'an\'a ekleme yapıldığını ileri süren birine karşı Hicr 9\'u delil getirmeyi zayıf bulur; çünkü bu, bir şeyi kendisiyle ispatlamaya benzer. Bu yüzden inanmayan birine ayetle değil, yazma, ezber, toplama ve el yazmaları gibi herkesin inceleyebileceği verilerle konuşmak gerekir. Ayet, inanan için bu verilerin arkasındaki anlamı gösterir.',
      atiflar: atiflar('razi-dongu', 'isaya'),
    },
    {
      itiraz: 'Kur\'an, Hristiyanlardan İncil\'deki hükümlere uymalarını ister (Mâide 47). Bozulmuş bir kitaba uyulması istenir mi? Ya İncil o gün sağlamdı ve bugünkü de aynıdır, ya da Kur\'an çelişiyor.',
      cevap: 'Müfessirler Mâide 47\'yi şöyle anlar: İncil\'de Hz. Muhammed\'i haber veren müjdeyi kabul edin, yürürlükten kalkmamış hükümleri uygulayın ve kitabı değiştirilmekten koruyun. Bu anlayışta ayet, eldeki nüshaların her cümlesine onay vermek değildir. Mâide 48\'deki “ölçü olma” görevi de bunu tamamlar.\n\nÂlimler o günkü nüshaların durumunu farklı değerlendirmiştir. Kimi değişikliğin az olduğunu, kimi de yalnız yorumda olduğunu söyler. İki görüşte de önceki kitaplarda gerçek vahiyden bölümler vardır; onlara çağrı anlamlı kalır. TDV\'nin İncil maddesi, Hristiyanların kendi kitaplarını değiştirdiğine dair Kur\'an\'da açık bir ifade olmadığını, bu sonuca dolaylı ifadelerden varıldığını da belirtir.\n\nBu cevap Müslümanın kendi inancında tutarlı olduğunu gösterir. Bir Hristiyanı İncillerin değiştiğine ikna etmeye tek başına yetmez.',
      atiflar: atiflar('tdv-incil-5-47', 'tdv-incil-tahrif', 'ibn-hacer-2'),
    },
  ],
  tefsirler: [
    { mufessir: 'Taberî (ö. h. 310) · Câmiu\'l-beyân', ozet: 'Hicr 9\'daki korumayı metin üzerinden açıklar: Kur\'an\'a ondan olmayan eklenemez, ondan olan eksiltilemez. Hükümleri, sınırları ve farzları da bunun içindedir.', atiflar: atiflar('taberi-hicr9') },
    { mufessir: 'Fahreddin er-Râzî (ö. h. 606) · Mefâtîhu\'l-gayb', ozet: 'Korumanın nasıl gerçekleştiğine dair görüşleri sıralar: Kur\'an\'ın benzersiz dili, onu ezberleyip öğreten topluluklar ve en küçük yanlışı fark eden okuyucular. Sahâbenin derlemesini de bu korumanın bir parçası sayar.', atiflar: atiflar('razi-sahabe', 'razi-ezber', 'razi-cocuk') },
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
