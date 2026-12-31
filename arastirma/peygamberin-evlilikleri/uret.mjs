// "SINIR DÖRTKEN PEYGAMBERİMİZİN NEDEN DOKUZ EŞİ VARDI?" KONUSUNU ÜRETEN BETİK
// Türkçe metin burada; alıntı, yer ve adres kaynaklar.json / hadisler.json dosyalarından gelir
// (onları alinti-cikar.mjs indirilen sayfalardan keser). Var olan kaynak/hadis dosyası atlanır;
// yalnız bu betiğin yazdığı dosyaları yenilemek için --yenile ekleyin.
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { dosyalariYaz, temizle, yamlYaz as yaz } from '../../scripts/lib/icerik-yaz.mjs';

const BURASI = dirname(fileURLToPath(import.meta.url));
const KOK = join(BURASI, '..', '..');
const oku = (ad) => JSON.parse(readFileSync(join(BURASI, ad), 'utf8')).kayitlar;
const K = oku('kaynaklar.json'), H = oku('hadisler.json');
const bul = (id) => K.find((k) => k.id === id) ?? (() => { throw new Error('kayıt yok: ' + id); })();
const a = (...idler) => idler.map((id) => {
  const k = bul(id);
  return { kaynak: k.eser, yer: k.cilt_sayfa, url: k.url, alinti: temizle(k.ozgun_metin), ...(k.dil === 'tr' && { alintiDili: 'tr' }) };
});

// Birkaç kısa alıntı daha, doğrudan indirilen sayfadan kesilir (bulunamazsa hata verir).
const kes = (id, eser, cilt_sayfa, sayfa, kitap, no, bas, uzunluk, ek = {}) => {
  const s = readFileSync(join(BURASI, 'indirilen', sayfa), 'utf8').replace(/\s+/g, ' ');
  const i = s.indexOf(bas);
  if (i < 0) throw new Error('alıntı bulunamadı: ' + id);
  const son = s.indexOf(uzunluk, i);
  if (son < 0) throw new Error('alıntı sonu bulunamadı: ' + id);
  K.push({ id, eser, cilt_sayfa, url: `https://shamela.ws/book/${kitap}/${no}`, ozgun_metin: s.slice(i, son + uzunluk.length), ...ek });
};
kes('kt-zekat', 'kurtubi', 'c. 14, s. 212', 's20855-5390.txt', 20855, 5390, 'تَحْرِيمُ الزَّكَاةِ عَلَيْهِ', 'صَدَقَةُ التَّطَوُّعِ عَلَيْهِ');
kes('hisam-onuc', 'ibn-hisam', 'c. 2, s. 643', 's23833-1380.txt', 23833, 1380, 'ثَلَاثَ عَشْرَةَ', 'خُوَيْلِدٍ');
kes('ik-52-taberi', 'ibn-kesir', 'c. 6, s. 449', 's8473-3354.txt', 8473, 3354, 'واختار ابن جرير', 'تسعا');
kes('sad-aise-soz', 'ibn-sad', 'c. 8, s. 59', 's9351-3437.txt', 9351, 3437, 'إني كنت أعطيتها مطعما', 'فطلقها');
const TDV_AISE = { url: 'https://islamansiklopedisi.org.tr/aise', dil: 'tr' };
kes('tdv-aise-2210', 'tdv-islam-ansiklopedisi', '“Âişe”, c. 2, s. 201-205', 'tdv-aise.txt', 0, 0, 'Rivayet ettiği hadislerin sayısı 2210', '’dur', TDV_AISE);
kes('tdv-aise-sira', 'tdv-islam-ansiklopedisi', '“Âişe”, c. 2, s. 201-205', 'tdv-aise.txt', 0, 0, 'O hem Hz. Peygamber’in diğer hanımlarından', 'tek kadındır', TDV_AISE);

const kaynaklar = {
  'ibn-hisam': { yazar: 'İbn Hişâm', vefat: 'h. 213', eser: 'es-Sîretü’n-nebeviyye', baski: 'thk. Mustafa es-Sakkā, İbrâhim el-Ebyârî, Abdülhafîz Şelebî, Mustafa el-Bâbî el-Halebî, Kahire, 2. baskı, 1375/1955', url: 'https://shamela.ws/book/23833', tur: 'siyer' },
  'ibn-sad': { yazar: 'İbn Sa‘d', eser: 'et-Tabakātü’l-kübrâ', baski: 'nşr. İhsan Abbas, Dâru Sâdır, Beyrut, 1. baskı, 1968', url: 'https://shamela.ws/book/9351', tur: 'tarih' },
  'fethul-bari': { yazar: 'İbn Hacer el-Askalânî', vefat: 'h. 852', eser: 'Fethu’l-bârî bi-şerhi’l-Buhârî', baski: 'el-Mektebetü’s-Selefiyye, Mısır, 1. baskı, 1380-1390', url: 'https://shamela.ws/book/1673', tur: 'hadis' },
  'tdv-islam-ansiklopedisi': { yazar: 'Türkiye Diyanet Vakfı', eser: 'TDV İslâm Ansiklopedisi', url: 'https://islamansiklopedisi.org.tr/', tur: 'diger', dil: 'tr' },
  'toguslu-sabuncu-2024': { yazar: 'Serap Toğuşlu – Ömer Sabuncu', eser: 'Taaddüd-i Zevcât Uygulaması ve Bu Uygulamanın Hz. Peygamber’in Aile Hayatındaki Yansımaları', baski: 'İlahiyat 13 (Aralık 2024), s. 151-173', url: 'https://doi.org/10.62188/ilahiyat.1549959', tur: 'tarih', dil: 'tr' },
  'keles-evlilik-yasi-2018': { yazar: 'Ekrem Keleş (Din İşleri Yüksek Kurulu Başkanı)', eser: 'Evlilik yaşı açıklaması', baski: 'CNN Türk haberi, 4 Ocak 2018', url: 'https://www.cnnturk.com/turkiye/diyanetten-yeni-aciklama-kiz-cocuklari-en-az', tur: 'diger', dil: 'tr' },
};

const BUH = { kaynak: 'buhari', sihhat: 'sahih', hukmuVeren: 'Buhârî’nin Sahîh’inde yer alır' };
const MUS = { kaynak: 'muslim', sihhat: 'sahih', hukmuVeren: 'Müslim’in Sahîh’inde yer alır' };
const ELB = (s, y) => ({ kaynak: 'ebu-davud', sihhat: s, hukmuVeren: `el-Elbânî: ${y} (sunnah.com’da aktarıldığı üzere)` });
const tanim = {
  'hatice-tek-es-muslim-2436': MUS,
  'hatice-anilmasi-buhari-3818': BUH,
  'dokuz-es-buhari-5068': { ...BUH, not: 'Buhârî 268’de Katâde’nin rivayeti “on bir” sayısını da verir; oradaki Saîd rivayeti yine “dokuz”dur.', digerKaynaklar: ['Buhârî 268, 284', 'Müslim 1462'] },
  'nisa-3-yetim-kizlar-buhari-4574': { ...BUH, not: 'Hadisin devamı Nisâ 127 hakkındadır; burada Nisâ 3 ile ilgili bölümü verildi.', digerKaynaklar: ['Buhârî 5064'] },
  'sekiz-es-dordunu-sec-ebu-davud-2241': { ...ELB('sahih', 'sahih'), not: 'Aynı konudaki Gaylân b. Seleme rivayetini (on hanım; Tirmizî 1128) Buhârî bu senediyle “mahfuz değil” diye eleştirmiş, İbn Kesîr ise bu eleştiriyi tartışmaya açık bulmuştur.', digerKaynaklar: ['Tirmizî 1128 (Gaylân rivayeti)', 'İbn Mâce 1953 (Gaylân rivayeti)'] },
  'tahyir-buhari-4785': BUH,
  'kiskanclik-ahzab-51-buhari-4788': BUH,
  'kadinlar-helal-kilindi-tirmizi-3216': { kaynak: 'tirmizi', sihhat: 'hasen-sahih', hukmuVeren: 'Tirmizî: hasen-sahih', digerKaynaklar: ['Nesâî 3204'] },
  'aise-yas-buhari-5134': { ...BUH, digerKaynaklar: ['Buhârî 3894, 3896, 5133', 'Müslim 1422'] },
  'hafsa-teklif-buhari-5122': BUH,
  'ummu-seleme-muslim-918': { ...MUS, not: 'Hadisin başındaki dua bölümü kısaltıldı.' },
  'cuveyriye-ebu-davud-3931': ELB('hasen', 'hasen'),
  'zeyneb-saklasaydi-buhari-7420': BUH,
  'ummu-habibe-ebu-davud-2107': { ...ELB('sahih', 'sahih'), not: 'Mehir burada dört bin (dirhem), İbn Hişâm ve İbn Sa‘d’da dört yüz dinar olarak geçer.' },
  'safiyye-buhari-371': { ...BUH, not: 'Uzun Hayber hadisinin yalnız Hz. Safiyye ile ilgili bölümü verildi.' },
  'ay-boyu-ates-yanmazdi-buhari-6458': BUH,
};
const hadisler = Object.fromEntries(Object.entries(tanim).map(([id, t]) => {
  const k = H.find((x) => x.id === id);
  if (!k) throw new Error('hadis yok: ' + id);
  return [id, { durum: 'incelemede', kaynak: t.kaynak, numara: k.numara, numaralandirma: k.numaralandirma, bolum: k.bolum, ravi: k.ravi, sihhat: t.sihhat, hukmuVeren: t.hukmuVeren, not: t.not, ...(t.digerKaynaklar && { digerKaynaklar: t.digerKaynaklar }), url: k.url, ceviriTuru: 'editor-meali', ceviri: k.turkce_aktarim, arapca: temizle(k.ozgun_metin) }];
}));

// ---------------------------------------------------------------- GÖRSEL
// Yaş hesabı: evlilikte 25 (İbn Sa‘d 8/17); Hz. Hatice 25 yıl sonra vefat etti (40 → 65), yani 50;
// hicret bundan 3 yıl sonra: 53. Hicrî aylar buna eklenir (ör. 30. ay = 55,5). Vefat 11. yıl: 63.
const g = (ad, id) => ({ ad, url: bul(id).url });
const IS = (id) => g(`İbn Sa‘d, ${bul(id).cilt_sayfa}`, id);
const TDV = (m, id) => g(`TDV İslâm Ansiklopedisi, “${m}”`, id);
const gorsel = {
  baslik: 'Hangi yaşta kaç eşi vardı?',
  aciklama: '25 yaşından yaklaşık 54 yaşına kadar aynı anda tek bir hanımla yaşadı: 25 yıl Hz. Hatice ile, sonra yaklaşık 3 yıl Hz. Sevde ile. Çizgi 25 ile 63 yaşları arasını gösterir. Her satır bir evliliktir; bir satıra dokununca tarihi, yaşlar ve sebebi açılır.',
  bas: 25, son: 63, baslangicYasi: 40,
  oneCikan: 'Çok eşli dönem, hayatının yalnız son 9-10 yılıdır. Hz. Âişe dışındaki bütün hanımları daha önce evlenmişti; çoğu duldu.',
  isaretler: [{ yas: 40, ad: 'İlk vahiy' }, { yas: 53, ad: 'Hicret' }],
  esler: [
    { ad: 'Hz. Hatice', bas: 25, bit: 50, tarih: 'Peygamberlikten 15 yıl önce', pYas: '25', eYas: '40 (28 diyen de var)', onceki: 'İki kez dul', sebep: 'Evlilik teklifi Hz. Hatice’den geldi. Vefatına kadar başka evlilik olmadı.', ihtilaf: 'Hz. Hatice’nin yaşı: yaygın rivayet 40; İbn Sa‘d 28 rivayetini de aktarır.', kaynaklar: [IS('sad-hatice-yas'), TDV('Hatice', 'tdv-hatice-yas')] },
    { ad: 'Hz. Sevde', bas: 50, bit: 63, tarih: 'Hicretten 3 yıl önce, ramazan', pYas: 'yaklaşık 50', eYas: '50’nin üzerinde', onceki: 'Dul', sebep: 'Hz. Hatice’nin ardından ev annesiz kalmıştı. Hz. Sevde de Habeşistan dönüşü dul kalmıştı.', kaynaklar: [IS('sad-sevde'), TDV('Sevde bint Zem‘a', 'tdv-sevde')] },
    { ad: 'Hz. Âişe', bas: 53.7, bit: 63, tarih: 'Nikâh: hicretten 3 yıl önce. Birlikte yaşam: hicretin 8. ayı', pYas: 'yaklaşık 54', eYas: 'Rivayetlerde nikâhta 6-7, evlilikte 9', onceki: 'İlk evliliği', sebep: 'Hz. Ebû Bekir’in kızı. İlim aktarımında en önde gelen isimlerden oldu.', ihtilaf: 'Bazı çağdaş araştırmacılar yaşının 14-18 olduğunu savunur; TDV İslâm Ansiklopedisi dayandıkları rivayetleri sağlam bulmaz. Düğün yılı için hicretin 2. yılı da söylenir.', kaynaklar: [{ ad: 'Buhârî 5134', url: 'https://sunnah.com/bukhari:5134' }, TDV('Âişe', 'tdv-aise-yas')] },
    { ad: 'Hz. Hafsa', bas: 55.5, bit: 63, tarih: 'Hicretin 3. yılı, şâban', pYas: 'yaklaşık 55', eYas: 'yaklaşık 20 (doğum rivayetinden hesap)', onceki: 'Dul (eşi Bedir dönüşü öldü)', sebep: 'Babası Hz. Ömer, dul kalan kızı için iki arkadaşına teklif götürmüştü.', ihtilaf: 'Evliliğin bir yıl önce olduğunu söyleyen rivayetler de var.', kaynaklar: [IS('sad-hafsa'), IS('sad-hafsa-dogum'), TDV('Hafsa', 'tdv-hafsa')] },
    { ad: 'Hz. Zeyneb bint Huzeyme', bas: 55.6, bit: 56.25, tarih: 'Hicretin 3. yılı, ramazan', pYas: 'yaklaşık 56', eYas: 'yaklaşık 30', onceki: 'Dul', sebep: 'Yoksullara düşkünlüğüyle “ümmü’l-mesâkîn” (yoksulların annesi) diye anılırdı. Evlilikten yaklaşık sekiz ay sonra vefat etti.', ihtilaf: 'Önceki eşinin kim olduğu hakkında farklı rivayetler var.', kaynaklar: [IS('sad-zeyneb-h'), IS('sad-zeyneb-h-yas'), TDV('Zeyneb bint Huzeyme', 'tdv-zeyneb-h')] },
    { ad: 'Hz. Ümmü Seleme', bas: 56.6, bit: 63, tarih: 'Hicretin 4. yılı, şevval', pYas: 'yaklaşık 57', eYas: 'Rakam yok; kendisi “yaşlı bir kadınım” der', onceki: 'Dul, yetim çocuklu', sebep: 'Eşi Ebû Seleme ölmüştü. Yetimlerinin bakımı konuşularak evlenildi.', kaynaklar: [IS('sad-ummu-seleme'), IS('sad-ummu-seleme-soz')] },
    { ad: 'Hz. Cüveyriye', bas: 57.4, bit: 63, tarih: 'Hicretin 5. yılı, şâban', pYas: 'yaklaşık 57', eYas: '20', onceki: 'Dul, savaş esiri', sebep: 'Özgürlük bedeli ödendi ve evlenildi. Ardından kabilesinden yüz aile serbest bırakıldı.', kaynaklar: [IS('sad-cuveyriye'), IS('sad-cuveyriye-yas'), { ad: 'Ebû Dâvûd 3931', url: 'https://sunnah.com/abudawud:3931' }] },
    { ad: 'Hz. Zeyneb bint Cahş', bas: 57.7, bit: 63, tarih: 'Hicretin 5. yılı, zilkade', pYas: 'yaklaşık 58', eYas: '35', onceki: 'Boşanmış (Zeyd b. Hârise’den)', sebep: 'Ahzâb 37’ye göre evlatlığın boşadığı hanımla evlenme yasağı bu evlilikle kaldırıldı.', ihtilaf: 'Yıl için 3 de söylenir; TDV maddesi 3. yılı daha doğru bulur.', kaynaklar: [IS('sad-zeyneb-c'), TDV('Zeyneb bint Cahş', 'tdv-zeyneb-c-yil')] },
    { ad: 'Hz. Ümmü Habîbe', bas: 59, bit: 63, tarih: 'Hicretin 7. yılı (veya 6)', pYas: 'yaklaşık 59', eYas: '30’lu yaşlar', onceki: 'Dul, Habeşistan’da çocuğuyla yalnız', sebep: 'Babası Ebû Süfyân o sırada Müslümanların karşısındaydı. Nikâhı Necâşî’nin yanında kıyıldı.', ihtilaf: 'Nikâhın 6. mı 7. yılda mı olduğu kesin değil.', kaynaklar: [IS('sad-ummu-habibe'), TDV('Ümmü Habîbe', 'tdv-ummu-habibe-yil')] },
    { ad: 'Hz. Safiyye', bas: 59.25, bit: 63, tarih: 'Hicretin 7. yılı (Hayber dönüşü)', pYas: 'yaklaşık 59', eYas: '17’den küçük (kendi sözü)', onceki: 'Dul, savaş esiri', sebep: 'Kurayza ve Nadîr kabilelerinin hanımefendisi diye anılırdı. Azat edildi ve evlenildi.', kaynaklar: [IS('sad-safiyye'), IS('sad-safiyye-yas'), { ad: 'Buhârî 371', url: 'https://sunnah.com/bukhari:371' }] },
    { ad: 'Hz. Meymûne', bas: 59.7, bit: 63, tarih: 'Hicretin 7. yılı, zilkade', pYas: 'yaklaşık 60', eYas: '[KAYNAK GEREKLİ]', onceki: 'Dul', sebep: 'Amcası Hz. Abbas’ın baldızı; nikâha Abbas aracı oldu. Bu, son evliliğidir.', kaynaklar: [IS('sad-meymune'), IS('sad-meymune-koca')] },
  ],
  not: 'Yaşlar yaklaşıktır, birer yıl oynayabilir; nasıl hesaplandığı ve tarihlerin kaynağı Derin bölümündedir. Hz. Mâriye ve durumu tartışmalı olan Hz. Reyhâne çizgide yer almaz; onlar da Derin bölümünde anlatılır.',
};

// ---------------------------------------------------------------- KONU
const konu = {
  baslik: 'Sınır dörtken Peygamberimizin neden dokuz eşi vardı?',
  soru: 'Sınır dörtken Peygamberimizin neden dokuz eşi vardı?',
  bolum: 'sorular',
  durum: 'incelemede',
  sira: 5,
  kisaCevap:
    'Hz. Peygamber 25 yaşından yaklaşık 54 yaşına kadar tek eşle yaşadı; bunun 25 yılı, kendisinden büyük ve dul olan Hz. Hatice iledir. Çok eşli dönem, hayatının yalnız son on yılıdır. Bu tablo bir harem hikâyesi değildir: Hz. Âişe dışındaki bütün hanımları daha önce evlenmişti, çoğu duldu. Âlimler, Ahzâb 50’ye dayanarak dörtten fazla eşin yalnız ona özel olduğunda birleşir. Ahzâb 52 ise ona yeni evliliğin kapısını kapatır.',
  gorsel: { tur: 'ozel', bilesen: 'EvlilikZamanCizgisi', ad: 'Evliliklerin zaman çizgisi', veri: gorsel },
  dayanaklar: ['ayet', 'hadis', 'icma', 'veri'],
  etiketler: ['aile', 'siyer', 'çok eşlilik', 'ahzâb sûresi', 'peygamberlik'],
  terimler: ['ummehatul-muminin', 'hasais', 'tahyir', 'mukatebe'],
  ilgili: ['cok-eslilik', 'peygamberligin-delilleri', 'miras'],
  ayetler: [
    {
      ref: '4:3', asama: 'Genel sınır', ozet: 'Yetim hakkından söz ederken evliliği dörtle sınırlar, adalet korkusu varsa tek eşi söyler.',
      aciklama: 'Müslümanların geneli için sınır bu ayettedir. İbn Kesîr, burada bir izin sayıldığını, dörtten fazlası caiz olsaydı onun da söyleneceğini belirtir. İmam Şâfiî’den şu ilkeyi aktarır: Resûlullah dışında kimse dörtten fazla hanımı bir arada tutamaz.',
      aciklamaAtiflari: a('ik-safii'),
      inisOlayi: { metin: 'Hz. Âişe, ayetin yetim kızlar hakkında olduğunu anlatır: Bazı veliler, himayelerindeki yetim kızın malına ve güzelliğine göz dikip onunla düşük mehirle evlenmek istiyordu. Ayet onlara “hakkını veremeyecekseniz başkalarıyla evlenin” demiş oldu.', hadisler: ['nisa-3-yetim-kizlar-buhari-4574'], atiflar: [] },
    },
    {
      ref: '33:50', asama: 'Ona özel hüküm', ozet: 'Hz. Peygamber’e helal olan hanımları sayar ve bir kısmı için bunun ona özel olduğunu belirtir.',
      aciklama: 'Dörtten fazla eşin yalnız ona özel oluşu bu ayete dayandırılır. İbn Kesîr’in aktardığına göre Übey b. Kâ‘b, Mücâhid, Hasan-ı Basrî ve Katâde, ayetin sonundaki “müminlere neyi farz kıldığımızı biliyoruz” sözünü şöyle açıklar: Müminler dört eşle sınırlıdır, velî, mehir ve şahit şartı onlara gerekir; Hz. Peygamber’e ise bu konuda ruhsat verilmiştir.',
      aciklamaAtiflari: a('ik-3350'),
    },
    {
      ref: '33:51', asama: 'Sıra konusunda serbestlik', ozet: 'Hanımları arasındaki düzende onu serbest bırakır.',
      aciklama: 'Ayet onu serbest bıraktı, o ise adaleti seçti: İbn Kesîr, zorunlu olmadığı hâlde Hz. Peygamber’in gece sırasını kendi isteğiyle koruduğunu, hanımlarını sevindirenin de bu olduğunu söyler. Ayetin kimler hakkında olduğu iki türlü açıklanmıştır: kendini ona adayan kadınlar veya hanımları arasındaki gece sırası. İbn Kesîr, Taberî’nin iki anlamı birleştiren görüşünü beğenir.',
      aciklamaAtiflari: a('ik-kasm'),
    },
    {
      ref: '33:52', asama: 'Kapının kapanması', ozet: 'Bundan sonra yeni evliliği ve eş değiştirmeyi yasaklar.',
      aciklama: 'İzin veren sûre, sınırı da koyar. İbn Abbas, Mücâhid, Katâde ve başkalarına göre bu ayet hanımlarına bir ödüldür: Dünya rahatı yerine Allah’ı, Resûlünü ve ahireti seçtikleri için onların üzerine evlilik yasaklandı. Ayet câriyeleri yasağın dışında tutar. İbn Kesîr, yasağın sonradan kaldırıldığını söyleyen görüşte bile (Derin bölümünde) bundan sonra bir evlilik olmadığını belirtir.',
      aciklamaAtiflari: a('ik-52', 'ik-52-yok'),
    },
  ],
  adimlarBasligi: 'Delil: dörtten fazlası neden yalnız ona özel sayıldı?',
  hukumAdimlari: [
    { dayanak: 'ayet', metin: 'Genel kural Nisâ 3’tür: Bir Müslüman aynı anda en çok dört hanımla evli olabilir.', atiflar: a('ik-safii') },
    { dayanak: 'hadis', metin: 'Bu sınır uygulandı. Sekiz hanımı varken Müslüman olan bir sahâbîye Hz. Peygamber “Onlardan dördünü seç” dedi.', hadisler: ['sekiz-es-dordunu-sec-ebu-davud-2241'], atiflar: [] },
    { dayanak: 'hadis', metin: 'Hz. Peygamber’in ise aynı anda dokuz hanımı vardı. Bunu hizmetinde bulunan Enes b. Mâlik anlatır.', hadisler: ['dokuz-es-buhari-5068'], atiflar: [] },
    { dayanak: 'ayet', metin: 'İki bilgiyi Ahzâb 50 birleştirir. Müfessirler, müminlere konan sınırla ona verilen ruhsatın bu ayette yan yana anıldığını söyler.', atiflar: a('ik-3350') },
    { dayanak: 'icma', metin: 'Âlimler, dörtten fazla hanımı bir arada tutmanın ona özgü (hasâis) olduğunda birleşir. İbn Hacer bu ittifakı açıkça yazar. Kurtubî, Hz. Peygamber’i örnek göstererek dokuz eşi herkese caiz görenleri reddeder ve sahâbe ile tâbiînden hiç kimsenin dörtten fazla eşi bir arada tuttuğunun duyulmadığını söyler.', atiflar: a('fb-ittifak', 'kt-icma') },
  ],
  bolumler: [
    {
      baslik: 'Yaklaşık 54 yaşına kadar tek eş',
      metin: 'Hz. Peygamber 25 yaşında, kendisinden büyük ve dul olan Hz. Hatice ile evlendi. Yaygın rivayete göre Hz. Hatice 40 yaşındaydı. Sekiz hanımı olan kimselerin bulunduğu bir toplumda, 25 yıl boyunca, o vefat edene kadar ikinci bir eş almadı.\n\nArdından yine dul bir hanımla, yaşı ellinin üzerinde olan Hz. Sevde ile evlendi. Hz. Âişe’nin evine gelişine kadar, yaklaşık üç yıl, tek eşi o oldu.\n\nBöylece gençliği ve orta yaşı tek eşli bir evde geçti. Öteki evlilikler, Medine’de, hayatının son on yılına sığar. Derdi harem kurmak olan birinin hayatı böyle görünmezdi.\n\nHz. Hatice’yi de unutmadı. Vefatından sonra onu öyle çok anardı ki Hz. Âişe, hiç görmediği Hz. Hatice’yi kıskandığını anlatır.',
      hadisler: ['hatice-tek-es-muslim-2436', 'hatice-anilmasi-buhari-3818'],
      atiflar: a('sad-hatice-yas', 'sad-hatice-vefat', 'tdv-hatice-yas', 'tdv-sevde', 'tdv-sevde-yas'),
    },
    {
      baslik: 'Her evliliğin ayrı bir hikâyesi var',
      metin: 'İbn Hişâm’ın belirttiği gibi, daha önce hiç evlenmemiş tek hanımı Hz. Âişe’ydi. Hz. Zeyneb bint Cahş boşanmıştı, ötekiler duldu. Hikâyeleri kaynaklarda şöyle anlatılır:\n\nDul ve korumasız kalanlar: Hz. Sevde’nin eşi Habeşistan dönüşünde öldü. Hz. Ümmü Seleme yetimleriyle kaldı; evlenmekte çekinince Hz. Peygamber yetimlerinin sorumluluğunu üstlendi. Hz. Ümmü Habîbe’nin eşi Habeşistan’da din değiştirip öldü; babası Ebû Süfyân Müslümanların karşısında olduğu için Mekke’ye de dönemiyordu.\n\nDostluğu akrabalığa çevirenler: Hz. Âişe, Hz. Ebû Bekir’in; Hz. Hafsa, Hz. Ömer’in kızıdır. Hz. Ömer, dul kalan kızını önce Hz. Osman’a, sonra Hz. Ebû Bekir’e teklif etmişti.\n\nSavaşan kabilelerle bağ kuranlar: Hz. Cüveyriye ile evlenince insanlar “bunlar artık Resûlullah’ın hısımları” diyerek kabilesinden yüz aileyi serbest bıraktı.\n\nSevgi ve beğeni de bu evliliklerin insanî bir parçasıdır; kaynaklar bunu saklamaz. Hz. Âişe, Hz. Cüveyriye’nin güzelliğinin de etkili olacağını düşündüğünü açıkça söyler.',
      hadisler: ['hafsa-teklif-buhari-5122', 'ummu-seleme-muslim-918', 'ummu-habibe-ebu-davud-2107', 'cuveyriye-ebu-davud-3931'],
      atiflar: a('hisam-aise', 'sad-zeyneb-c', 'sad-sevde', 'sad-ummu-seleme-soz', 'sad-ummu-habibe-koca', 'tdv-ummu-habibe'),
    },
    {
      baslik: 'Hanımlarına “gitmek” seçeneği verildi',
      metin: 'Ahzâb 28-29, hanımlarına açık bir seçim sundu: Dünya hayatını istiyorlarsa güzellikle ayrılacaklar, Allah’ı, Resûlünü ve ahireti istiyorlarsa kalacaklardı. Buna tahyîr (seçimde serbest bırakma) denir.\n\nHz. Peygamber, Hz. Âişe’ye “acele etme, anne babana danış” dedi. O ise hemen kalmayı seçti. Kalmak rahat bir hayat demek değildi: Hz. Âişe, bazen bir ay boyunca evde ateş yanmadığını, hurma ve suyla geçindiklerini anlatır.',
      ayetler: ['33:28-29'],
      hadisler: ['tahyir-buhari-4785', 'ay-boyu-ates-yanmazdi-buhari-6458'],
      atiflar: [],
    },
    {
      baslik: 'Dokuz mu, on bir mi, on üç mü?', katman: 'derin',
      metin: 'Farklı sayılar farklı şeyleri sayar. İbn Hişâm’a göre Hz. Peygamber on üç hanımla nikâhlandı; on biriyle birlikte yaşadı, ikisiyle evlilik hayatı başlamadan ayrıldı. Hz. Hatice ve Hz. Zeyneb bint Huzeyme ondan önce vefat etti, geriye dokuz hanım kaldı. İbn Sa‘d’da on dört ve on beş diyen rivayetler de vardır; ama vefatındaki dokuz isimde görüş ayrılığı olmadığını yazar.\n\nBunlara ek olarak, oğlu İbrâhim’in annesi Hz. Mâriye vardı; İbn Kesîr onu ve Hz. Reyhâne’yi câriye olarak anar. Hz. Reyhâne’nin nikâhlı eş mi câriye mi olduğu tartışmalıdır: İbn Sa‘d’daki bir rivayet onun azat edilip nikâhlandığını söyler, İbn Hacer ihtilafı kaydeder.',
      atiflar: a('hisam-onuc', 'hisam-onbir', 'hisam-dokuz', 'sad-icma', 'sad-onbes', 'ik-cariye', 'sad-reyhane', 'fb-dokuz'),
    },
    {
      baslik: 'Hangi ayet önce indi?', katman: 'derin',
      metin: 'Ahzâb 50’de “dokuz” ya da “dörtten fazla” sözü geçmez; bu anlam, yukarıda adı geçen müfessirlerin açıklamasıyla kurulur. İki ayetin iniş sırası için de kesin bir takvim yok. Nisâ 3’ün iniş yılını veren klasik bir kaynak bulamadık: [KAYNAK GEREKLİ]. Toğuşlu ve Sabuncu, Nisâ sûresinin hicretin 8. yılında indiğine dair kaydı aktarır. Bu doğruysa sınır geldiğinde bütün evlilikler (sonuncusu 7. yıl) zaten yapılmıştı ve sorun “yeni evlilik” değil, “var olanlar ne olacak?” sorusuydu.\n\nNisâ 3 daha önce indiyse, sonraki evliliklerin dayanağı Ahzâb 50’deki özel izin olur. İki durumda da âlimlerin vardığı sonuç aynıdır: Dörtten fazlası ona özgüdür. Aynı yazarlar, Ahzâb 52’den sonra ne bir boşama ne de yeni bir evlilik olduğunda kuşku bulunmadığını belirtir.',
      atiflar: a('ik-3350', 'makale-sekiz', 'makale-52', 'sad-meymune'),
    },
    {
      baslik: 'Hz. Zeyneb bint Cahş evliliği', katman: 'derin',
      metin: 'Bu evlilik Kur’an’da adıyla anılan bir olaya bağlıdır. Hz. Zeyneb, Hz. Peygamber’in azatlısı ve evlatlığı Zeyd ile evliydi; geçinemediler. Hz. Peygamber Zeyd’e “eşini yanında tut” diyordu. Ayrıldıktan sonra Hz. Peygamber onunla evlendi. Ahzâb 37 bunun hikmetini kendisi söyler: Evlatlıkların boşadığı hanımlarla evlenmek müminlere yasak sanılmasın.\n\nBazı eski kitaplarda, Hz. Peygamber’in Hz. Zeyneb’i görüp ona gönül verdiğine dair hikâyeler anlatılır. İbn Kesîr bunları “sahih olmadıkları için” kitabına almadığını söyler. Onun aktardığı bir açıklamaya göre Hz. Peygamber’in içinde sakladığı şey, Hz. Zeyneb’in ileride eşi olacağının kendisine bildirilmiş olmasıdır.\n\nAyet, Hz. Peygamber’i “insanlardan çekiniyordun” diye uyarır. Hz. Âişe’nin dediği gibi, bir ayet gizleyecek olsaydı bunu gizlerdi.',
      ayetler: ['33:37'], hadisler: ['zeyneb-saklasaydi-buhari-7420'], atiflar: a('ik-zeyneb', 'ik-zeyneb-ali', 'sad-zeyneb-c', 'tdv-zeyneb-c-yil'),
    },
    {
      baslik: 'Yaşlar ve tarihler nereden geliyor?', katman: 'derin',
      metin: 'Hz. Peygamber’in yaşları hesapla bulundu: 25 yaşında evlendi, Hz. Hatice 25 yıl sonra vefat etti, hicret bundan 3 yıl sonradır. Kamerî yıl kullanıldığı için birer yıl oynayabilir.\n\nTarih ve yaşların çoğu İbn Sa‘d’ın Vâkıdî’den aktardıklarına dayanır; İbn Hacer onu “hüccet değil” diye niteler. Bu yüzden sayılar yaklaşık okunmalıdır.\n\nHz. Hatice’nin evlendiğindeki yaşı için yaygın rivayet 40’tır. İbn Sa‘d 28 rivayetini de aktarır. TDV İslâm Ansiklopedisi 28 rivayetinin zayıf kabul edildiğini, ama yedi çocukla daha iyi bağdaştığını söyler.',
      atiflar: a('sad-hatice-yas', 'sad-hatice-28', 'sad-hatice-vefat', 'fb-vakidi', 'tdv-hatice-yas'),
    },
  ],
  hikmetler: [
    { baslik: 'Evin içindeki hayatı öğretmek', metin: 'İbn Hacer, âlimlerin saydığı on hikmeti derler. Biri şudur: Erkeklerin göremeyeceği hükümler ve ev içi hayat, hanımları aracılığıyla ümmete aktarıldı. Tek bir şahit yerine farklı yaş ve çevrelerden birçok şahit vardı.', atiflar: a('fb-nakil') },
    { baslik: 'Kabileleri birbirine bağlamak', metin: 'Aynı listede, Arap kabilelerinin onunla akraba olması ve gönüllerinin ısınması da sayılır. Evlilik bağı o toplumda en güçlü güvencelerden biriydi.', atiflar: a('fb-hikmet') },
    { baslik: 'Ahlakının en yakından görülmesi', metin: 'İbn Hacer, Hz. Ümmü Habîbe’nin babası ona düşmanken, Hz. Safiyye’nin de babası, amcası ve eşi öldürüldükten sonra onunla evlendiğini hatırlatır. Ona göre ahlakı güzel olmasaydı bu hanımlar ondan uzaklaşırdı.', atiflar: a('fb-ahlak') },
  ],
  itirazlar: [
    {
      itiraz: '“Herkese dört sınırı koyan kişi, kendisi için istisna getiriyor. Bu, işine gelen bir vahiy gibi durmuyor mu?”',
      cevap: 'Hayatının akışı bunun tersini gösteriyor. Dört sınırının henüz gelmediği gençlik yıllarında çok eşli yaşayabilirdi; 25 yılı tek eşle, Hz. Hatice ile geçirdi.\n\nOna özel hükümler de yalnız kolaylık değildir. Kurtubî, yalnız ona farz veya yasak olan hükümleri de sayar; zekât ve sadaka alamamak bunlardandır. Aynı sûre ona yeni evliliği de yasakladı. Evinde bolluk yoktu ve hanımlarına ayrılma hakkı tanındı.\n\nBu soru yeni de değil, saklanmış da değil. Hz. Âişe, Ahzâb 51 inince “Görüyorum ki Rabbin senin arzunu hemen yerine getiriyor” demiş, bu söz Buhârî’nin Sahîh’ine girmiştir.\n\nCevabın sınırı: Bunlar “keyfine göre hüküm koydu” iddiasına cevaptır; peygamberliğin kendi delilleri ayrı bir sayfanın konusudur.',
      hadisler: ['kiskanclik-ahzab-51-buhari-4788'], atiflar: a('kt-yuk', 'kt-zekat', 'kt-hasais'),
    },
    {
      itiraz: '“Başkasına ‘dördünü seç, gerisini boşa’ dedi. Kendisi neden aynısını yapmadı?”',
      cevap: 'Çünkü iki durumun sonucu aynı değildi. Başka birinin boşadığı hanım yeniden evlenebilirdi. Hz. Peygamber’in hanımları ise müminlerin anneleri sayılmıştı ve Ahzâb 53 onlarla evlenmeyi ebediyen yasaklar. Boşansalar ömür boyu yalnız kalacaklardı. Ayrıca Ahzâb 52 onları bırakıp yerlerine başkalarını almasını da yasaklar. \n\nCevabın sınırı: İlk gerekçe ayetlerden çıkarılan bir yorumdur; ayetler bunu “sebep” diye söylemez. Farklı düşünen Muhammed Hamidullah’ın görüşü Derin bölümündedir.',
      atiflar: a('tdv-aise-yasak'),
    },
    {
      itiraz: '“Hz. Âişe dokuz yaşındaydı. Bunu nasıl savunabilirsiniz?”',
      cevap: 'Bu evliliği en iyi Hz. Âişe’nin kendi hayatı anlatır. Kendisine ayrılma hakkı verildiğinde, anne babasına danışmaya bile gerek görmeden kalmayı seçti. 2210 rivayetle Hz. Peygamber’in sözlerini en çok aktaran isimlerden oldu; TDV İslâm Ansiklopedisi’ne göre yalnız üç sahâbî ondan daha çok hadis aktarmıştır.\n\nYaş bilgisini de olduğu gibi söyleyelim: En güvenilir hadis kitaplarında, kendi sözüyle, nikâhta altı, birlikte yaşamaya başladığında dokuz yaşında olduğu geçer. İbn Hişâm “dokuz veya on” der. Bazı çağdaş araştırmacılar yaşının 14-18 olduğunu savunur; TDV İslâm Ansiklopedisi bu görüşün dayandığı rivayetleri sağlam bulmaz.\n\nBugün bu yaşı duyunca irkilmek doğaldır. Ama o çevrede bu yaşta evlilik sözü verilmesi yalnız bu olaya özgü değildi: İbn Sa‘d’ın aktardığı bir rivayete göre Hz. Ebû Bekir, kızını daha önce Mut‘im’in oğlu Cübeyr’e söz vermişti.\n\nBu olay bugün bir çocuğun evlendirilmesine dayanak yapılamaz. Din İşleri Yüksek Kurulu Başkanı Ekrem Keleş 2018’de, kızın 17, erkeğin 18 yaşından önce evlenmemesi gerektiğini ve kimsenin çocuğunu 9, 10, hatta 15 yaşında evlendirmemesi gerektiğini açıkladı.\n\nCevabın sınırı: Bu açıklama, bugünün okurundaki rahatsızlığı bütünüyle gidermeyebilir.',
      hadisler: ['aise-yas-buhari-5134'],
      atiflar: [...a('tdv-aise-2210', 'tdv-aise-sira', 'hisam-aise', 'tdv-aise-yas', 'sad-aise-soz'), { kaynak: 'keles-evlilik-yasi-2018', yer: '4 Ocak 2018', url: 'https://www.cnnturk.com/turkiye/diyanetten-yeni-aciklama-kiz-cocuklari-en-az', alinti: 'Diyanet’in görüşü, bir kız 17, erkek 18 yaşından önce evlenmemeli.', alintiDili: 'tr' }],
    },
    {
      itiraz: '“Hz. Safiyye ile Hz. Cüveyriye savaş esiriydi. Ailesini kaybetmiş bir esirin ‘evet’i ne kadar özgürdür?”',
      cevap: 'Bu iki olayda esaret özgürlükle sonuçlandı. Hz. Cüveyriye özgürlük bedeli için yardım istemeye gelmişti; bedelinin ödenmesi ve evlilik ona teklif edildi, o da “kabul ettim” dedi. Bu evlilik üzerine kabilesinden yüz aile de özgür kaldı.\n\nHz. Safiyye de azat edildi. İbn Sa‘d’daki bir rivayete göre ona “dininde kalırsan seni azat edip kavmine gönderebilirim” anlamında bir seçenek sunuldu; o kalmayı seçti. Kurtubî, kendisiyle yaşamak istemeyen bir kadınla evlenmenin Hz. Peygamber’e yasak olduğunu yazar.\n\nBugünün gözüyle bu sorunun ağırlığı büyüktür ve kaynaklar olayı süslemez: O çağın savaş hukukunda esir, köle olurdu; Hz. Safiyye’nin eşi de Hayber’de öldürülmüştü.\n\nCevabın sınırı: Hz. Safiyye’ye seçenek sunulduğunu anlatan rivayet, İbn Hacer’in “hüccet değil” dediği Vâkıdî’den gelir; Buhârî’deki anlatımda azat ve evlilik vardır, bu konuşma yoktur.',
      hadisler: ['cuveyriye-ebu-davud-3931', 'safiyye-buhari-371'], atiflar: a('sad-safiyye', 'sad-safiyye-secim', 'kt-istemeyen', 'fb-vakidi'),
    },
  ],
  gorusler: [
    { sahip: 'Ahzâb 52’yi neshedilmiş sayanlar', gorus: 'Hz. Âişe’ye göre vefatından önce Hz. Peygamber’e evlilik yeniden helal kılındı. Kurtubî, yasağın bu sünnetle kaldırıldığı görüşünü ve Ahzâb 51 ile kaldırıldığı görüşünü aktarır; dilci Nahhâs ikincisini en uygun yorum sayar. Hz. Âişe’nin sözü Tirmizî 3216’dadır (Tirmizî: hasen-sahih).', atiflar: a('kt-52', 'kt-52-nahhas') },
    { sahip: 'Yasağı hanımlara ödül görenler', gorus: 'İbn Abbas, Mücâhid, Dahhâk, Katâde ve başkaları: Hanımları onu seçince, o da yalnız onlarla sınırlandırıldı.', atiflar: a('ik-52') },
    { sahip: 'Yasağı kadın gruplarıyla açıklayanlar', gorus: 'Übey b. Kâ‘b, Mücâhid, İkrime ve başkalarından gelen yoruma göre ayet “artık hiç evlenemezsin” demez; Ahzâb 50’de sayılan gruplar dışındakileri yasaklar. Taberî, ayetin hem bu grupları hem o andaki dokuz hanımını kapsadığını düşünür.', atiflar: a('ik-52-sinif', 'ik-52-taberi') },
    { sahip: 'Muhammed Hamidullah (ö. 2002)', gorus: 'Hz. Peygamber’e eş sayısında özel bir hüküm tanınmadığını, Nisâ 3’ün onun aile hayatında da uygulandığını savunur: Sınır gelince dört hanımıyla eş hayatını sürdürmüş, diğerleriyle yalnız hukuken evli kalmıştır. Çoğunluktan ayrılan bir görüştür. Toğuşlu ve Sabuncu, bu görüşün dayandığı rivayetin öteki bilgilerle uyuşmadığını söyler.', atiflar: a('makale-hamidullah', 'makale-rezin') },
  ],
};
// Hz. Âişe'nin sözü hadis kartı olarak da görünsün
konu.bolumler.splice(4, 0, { baslik: 'Yasak sonradan kalktı mı?', katman: 'derin', metin: 'Hz. Âişe’nin şu sözü, Ahzâb 52’nin hükmünün sonradan kaldırıldığını söyleyenlerin dayanağıdır. Öteki yorumlar yukarıdaki “Görüşler” kartlarındadır.', hadisler: ['kadinlar-helal-kilindi-tirmizi-3216'], atiflar: a('ik-52-yok') });

const kelime = konu.kisaCevap.split(/\s+/).length;
if (kelime > 80) throw new Error(`Özet ${kelime} kelime`);
console.log('Özet kelime sayısı:', kelime);

const NOT = '# İNCELEMEDE: Kaynaklarıyla karşılaştırılıp onaylanmadan "durum: onayli" yapılmamalıdır.\n';
const yenile = process.argv.includes('--yenile');
const yeni = (yol) => { const var_ = existsSync(join(KOK, yol)); if (var_ && !yenile) console.log('atlandı (var):', yol); return !var_ || yenile; };
dosyalariYaz(KOK, Object.fromEntries([
  ...Object.entries(kaynaklar).map(([id, k]) => [`src/content/kaynaklar/${id}.yaml`, yaz(k, 0) + '\n']).filter(([y]) => !existsSync(join(KOK, y)) || (console.log('atlandı (var):', y), false)),
  ...Object.entries(hadisler).map(([id, h]) => [`src/content/hadisler/${id}.yaml`, NOT + yaz(h, 0) + '\n']).filter(([y]) => yeni(y)),
  ['src/content/konular/peygamberin-evlilikleri.md', `---\n${NOT}${yaz(konu)}\n---\n`],
]));
