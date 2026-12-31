// HADİS ÇEŞİTLERİ KONUSUNU ÜRETEN BETİK
// Türkçe metinler burada yazılıdır. Arapça alıntılar, yer ve adresler alintilar.json'dan gelir
// (ayikla.mjs onları indirilen sayfalardan kopyalar). DİKKAT: konu dosyasının ÜZERİNE YAZAR.
// Çalıştırmak için: node arastirma/hadis-cesitleri/uret.mjs --yaz

import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { dosyalariYaz, temizle, yamlYaz as yaz } from '../../scripts/lib/icerik-yaz.mjs';

const BURASI = dirname(fileURLToPath(import.meta.url));
const KOK = join(BURASI, '..', '..');
const { kayitlar } = JSON.parse(readFileSync(join(BURASI, 'alintilar.json'), 'utf8'));
const bul = (id) => {
  const k = kayitlar.find((x) => x.id === id);
  if (!k) throw new Error(`Alıntı yok: ${id}`);
  return k;
};
// Hadis kitaplarında yer, sayfanın yanında hadis numarasıyla da verilir.
const NO = {
  'h-kezebe': 'Buhârî 1291', 'h-ilim': 'Buhârî 100', 'h-sevgi': 'Buhârî 15', 'h-niyet': 'Buhârî 1', 'h-satis': 'Buhârî 2139', 'h-misvak': 'Tirmizî 22',
  'h-behz': 'Buhârî, Gusül (bab başlığı)', 'h-memluk': 'Müslim 1662', 'h-yaris': 'Ebû Dâvûd 2574', 'h-azatli': 'Tirmizî 2106', 'h-muhayyer': 'Buhârî 2113',
  'h-tesehhud': 'Ebû Dâvûd 970', 'h-yedi': 'Buhârî 660', 'h-yedi-maklub': 'Müslim 1031', 'h-cizgi': 'Ebû Dâvûd 689', 'h-kudsi': 'Müslim 2577',
  'h-ali': 'Buhârî 127', 'h-hasan': 'Buhârî, Ezan (bab başlığı)', 'h-mest': 'Buhârî 203', 'h-hala': 'Buhârî 5109', 'h-busre': 'Ebû Dâvûd 181',
  'h-yemin': 'Müslim 1712', 'h-hurma': 'Ebû Dâvûd 3359', 'h-yetim': 'Tirmizî 641', 'h-musarrat': 'Buhârî 2150', 'h-berva': 'Ebû Dâvûd 2116',
};
const atif = (id) => {
  const k = bul(id);
  const no = NO[id]?.match(/\d+$/)?.[0];
  return { kaynak: k.eser, yer: no ? `${no} (${k.yer})` : k.yer, url: k.url, alinti: temizle(k.ozgun_metin) };
};
const a = (...idler) => idler.map(atif);

// ---------------------------------------------------------------- YENİ KAYNAKLAR
const s = (n) => `https://shamela.ws/book/${n}`;
const kaynaklar = {
  'nuzhetun-nazar': { yazar: 'İbn Hacer el-Askalânî', vefat: 'h. 852', eser: 'Nüzhetü\'n-nazar fî tavdîhi Nuhbeti\'l-fiker', baski: 'thk. Nûreddin Itr, Matbaatü\'s-Sabâh, Dımaşk, 3. baskı, 1421/2000', url: s(1565), tur: 'usul' },
  'ibnus-salah': { yazar: 'İbnü\'s-Salâh', vefat: 'h. 643', eser: 'Ma\'rifetü envâi ulûmi\'l-hadîs (Mukaddime)', baski: 'thk. Nûreddin Itr, Dârü\'l-Fikr, Suriye ve Dârü\'l-Fikri\'l-Muâsır, Beyrut, 1406/1986', url: s(22870), tur: 'usul' },
  'tedribur-ravi': { yazar: 'Süyûtî', vefat: 'h. 911', eser: 'Tedrîbü\'r-râvî fî şerhi Takrîbi\'n-Nevevî', baski: 'thk. Ebû Kuteybe Nazar Muhammed el-Fâryâbî, Dâru Taybe, 2 cilt', url: s(9329), tur: 'usul' },
  'usulus-serahsi': { yazar: 'Serahsî', vefat: 'h. 483', eser: 'Usûlü\'s-Serahsî', baski: 'thk. Ebü\'l-Vefâ el-Efgānî, Lecnetü İhyâi\'l-Maârifi\'n-Nu\'mâniyye, Haydarabad, 2 cilt', url: s(6301), tur: 'usul' },
  'kesful-esrar': { yazar: 'Abdülazîz el-Buhârî', vefat: 'h. 730', eser: 'Keşfü\'l-esrâr an Usûli Fahri\'l-İslâm el-Pezdevî', baski: 'Şirketü\'s-Sahâfeti\'l-Osmâniyye, İstanbul, 1308/1890, 4 cilt (Pezdevî\'nin metniyle birlikte)', url: s(9062), tur: 'usul' },
  'et-tarifat': { yazar: 'Seyyid Şerîf el-Cürcânî', vefat: 'h. 816', eser: 'et-Ta\'rîfât', baski: 'Dârü\'l-Kütübi\'l-İlmiyye, Beyrut, 1. baskı, 1403/1983', url: s(7312), tur: 'diger' },
};

// ---------------------------------------------------------------- HADİSLER
const FAB = 'Muhammed Fuâd Abdülbâkî numaraları';
const KITAP = {
  buhari: { numaralandirma: `Sultâniyye baskısı (${FAB})`, sihhat: 'sahih', hukmuVeren: 'Buhârî\'nin Sahîh\'inde yer alır' },
  muslim: { numaralandirma: FAB, sihhat: 'sahih', hukmuVeren: 'Müslim\'in Sahîh\'inde yer alır' },
  'ebu-davud': { numaralandirma: 'Şuayb el-Arnaût neşri' },
  tirmizi: { numaralandirma: 'Beşşâr Avvâd Ma\'rûf neşri' },
};
const hadis = (id, alan) => {
  const k = bul(id);
  return { durum: 'incelemede', kaynak: k.eser, numara: NO[id].match(/\d+$/)[0], ...KITAP[k.eser], ...alan, url: k.url, ceviriTuru: 'editor-meali', arapca: temizle(k.ozgun_metin) };
};
const hadisler = {
  'kasten-yalan-buhari-1291': hadis('h-kezebe', { ravi: 'Mugîre b. Şu\'be', bolum: 'Cenazeler', ceviri: 'Benim adıma uydurulan yalan, başkasının adına uydurulan gibi değildir. Kim bile bile benim adıma yalan söylerse ateşteki yerine hazırlansın.' }),
  'ilmin-alinmasi-buhari-100': hadis('h-ilim', { ravi: 'Abdullah b. Amr b. el-Âs', bolum: 'İlim', ceviri: 'Allah ilmi insanların içinden çekip çıkararak almaz; âlimleri alarak alır. Sonunda hiç âlim kalmayınca insanlar bilgisiz kimseleri önder edinir. Onlara soru sorulur, bilmeden fetva verirler; hem kendileri sapar hem başkalarını saptırırlar.' }),
  'peygamber-sevgisi-buhari-15': hadis('h-sevgi', { ravi: 'Enes b. Mâlik', bolum: 'İman', ceviri: 'Ben size anne babanızdan, çocuklarınızdan ve bütün insanlardan daha sevgili olmadıkça hiçbiriniz (tam) iman etmiş olmaz.', not: 'Çevirideki “tam” sözü anlam için eklenmiştir; Arapça metinde geçmez.' }),
  'ameller-niyete-buhari-1': hadis('h-niyet', { ravi: 'Hz. Ömer', bolum: 'Vahyin başlangıcı', ceviri: 'Ameller ancak niyetlere göredir ve herkese ancak niyet ettiği vardır. Kim eline geçecek bir dünyalık veya evleneceği bir kadın için hicret ederse, hicreti neyin uğruna çıktıysa onadır.' }),
  'satis-ustune-satis-buhari-2139': hadis('h-satis', { ravi: 'Abdullah b. Ömer', bolum: 'Alışveriş', ceviri: 'Biriniz, kardeşinin satışı üzerine satış yapmasın.' }),
  'misvak-tirmizi-22': hadis('h-misvak', { ravi: 'Ebû Hüreyre', bolum: 'Temizlik', sihhat: 'sahih', hukmuVeren: 'Tirmizî (Sünen, c. 1, s. 73-74): birden çok yoldan geldiği için sahih saymıştır', ceviri: 'Ümmetime zor geleceğinden çekinmeseydim, her namazda misvak kullanmalarını emrederdim.' }),
  'calisanin-hakki-muslim-1662': hadis('h-memluk', { ravi: 'Ebû Hüreyre', bolum: 'Yeminler', ceviri: 'Kölenin yiyeceği ve giyeceği (efendisinin üzerine) haktır. Ona gücünün yetmediği iş de yüklenmez.' }),
  'odullu-yaris-ebu-davud-2574': hadis('h-yaris', { ravi: 'Ebû Hüreyre', bolum: 'Cihad; yarış', sihhat: 'sahih', hukmuVeren: 'Şuayb el-Arnaût (Sünen dipnotu, c. 4, s. 221): isnadı sahih', ceviri: 'Ödüllü yarış ancak devede, atta ve okta olur.', not: 'Metinde hayvanlar ve ok, taban, toynak ve demir uç sözleriyle anılır. “Veya kanat” sözü bu rivayette yoktur.' }),
  'azatlinin-mirasi-tirmizi-2106': hadis('h-azatli', { ravi: 'İbn Abbas', bolum: 'Miras', sihhat: 'hasen', hukmuVeren: 'Tirmizî (Sünen, c. 3, s. 609)', ceviri: 'Resûlullah zamanında bir adam öldü. Azat ettiği köleden başka mirasçı bırakmamıştı. Hz. Peygamber mirası o azatlıya verdi.', not: 'Tirmizî, âlimlerin uygulamasının farklı olduğunu, böyle bir mirasın beytülmâle (devlet hazinesine) kaldığını ekler.' }),
  'alisveriste-muhayyerlik-buhari-2113': hadis('h-muhayyer', { ravi: 'Abdullah b. Ömer', bolum: 'Alışveriş', ceviri: 'Alıcı ile satıcı ayrılmadıkça aralarında (kesinleşmiş) satış olmaz; seçme hakkı tanınan satış bunun dışındadır.' }),
  'tesehhud-ibn-mesud-ebu-davud-970': hadis('h-tesehhud', { ravi: 'Abdullah b. Mes\'ûd', bolum: 'Namaz; teşehhüd', sihhat: 'sahih', hukmuVeren: 'Şuayb el-Arnaût (Sünen dipnotu, c. 2, s. 218): isnadı sahih, ama son cümlenin kime ait olduğu tartışmalı', ceviri: 'Hz. Peygamber, Abdullah b. Mes\'ûd\'un elini tutup ona namazdaki teşehhüdü (oturuşta okunan duayı) öğretti. (Rivayetin sonunda şu söz vardır:) “Bunu söylediğinde namazını tamamlamış olursun. Kalkmak istersen kalk, oturmak istersen otur.”', not: 'İbnü\'s-Salâh, sondaki sözün Hz. Peygamber\'e değil İbn Mes\'ûd\'a ait olduğunu söyler. Arnaût, İbn Hibbân, Dârekutnî ve Hatîb\'in de bunu tercih ettiğini aktarır.' }),
  'yedi-sinif-buhari-660': hadis('h-yedi', { ravi: 'Ebû Hüreyre', bolum: 'Ezan', ceviri: 'Allah yedi kişiyi, kendi gölgesinden başka gölge olmayan günde gölgesinde barındırır: Âdil yönetici, Rabbine ibadetle yetişen genç, kalbi mescitlere bağlı adam, birbirini Allah için seven, bununla bir araya gelip bununla ayrılan iki kişi, makam ve güzellik sahibi bir kadın kendisini istediğinde “Ben Allah\'tan korkarım” diyen adam, sağ elinin verdiğini sol eli bilmeyecek kadar gizli sadaka veren adam ve tek başınayken Allah\'ı anıp gözleri dolan adam.' }),
  'gizli-sadaka-muslim-1031': hadis('h-yedi-maklub', { ravi: 'Ebû Hüreyre', bolum: 'Zekât; gizli sadaka', ceviri: '…ve sol elinin verdiğini sağ eli bilmeyecek kadar gizli sadaka veren adam…', not: 'Hadisin aslı sahihtir. Yalnız bu cümlede sağ ile sol yer değiştirmiştir (maklûb); doğrusu Buhârî 660\'taki gibidir. Kart, uzun hadisin yalnız bu bölümünü gösterir.' }),
  'namazda-cizgi-ebu-davud-689': hadis('h-cizgi', { ravi: 'Ebû Hüreyre', bolum: 'Namaz; sütre', sihhat: 'zayif', hukmuVeren: 'Şuayb el-Arnaût (Sünen dipnotu, c. 2, s. 23): ıztırab ve râvinin bilinmemesi sebebiyle isnadı zayıf', ceviri: 'Biriniz namaz kılarken önüne bir şey koysun. Bulamazsa bir değnek diksin. Yanında değnek yoksa bir çizgi çizsin; artık önünden geçen ona zarar vermez.' }),
  'zulmu-haram-kildim-muslim-2577': hadis('h-kudsi', { ravi: 'Ebû Zer', bolum: 'İyilik ve akrabalık bağı', ceviri: '(Hz. Peygamber\'in Rabbinden aktardığına göre Allah şöyle buyurdu:) “Ey kullarım! Ben zulmü kendime haram kıldım, onu sizin aranızda da haram ettim. Birbirinize zulmetmeyin.”', not: 'Hadisin yalnız baş tarafı alınmıştır.' }),
  'anlayacaklari-dille-buhari-127': hadis('h-ali', { ravi: 'Hz. Ali (kendi sözü)', bolum: 'İlim', hukmuVeren: 'Buhârî\'nin Sahîh\'inde Hz. Ali\'nin sözü olarak, senediyle yer alır', ceviri: 'Hz. Ali dedi ki: “İnsanlara anlayacakları şeyleri anlatın. Allah\'ın ve Resûlü\'nün yalanlanmasını ister misiniz?”', not: 'Bu bir mevkûf haberdir: söz Hz. Peygamber\'e değil sahâbîye aittir.' }),
  'mestlere-mesh-buhari-203': hadis('h-mest', { ravi: 'Mugîre b. Şu\'be', bolum: 'Abdest', ceviri: 'Hz. Peygamber ihtiyacı için dışarı çıktı. Mugîre bir su kabıyla arkasından gitti ve işini bitirince ona su döktü. Hz. Peygamber abdest aldı, mestlerinin üzerine de meshetti.' }),
  'hala-teyze-buhari-5109': hadis('h-hala', { ravi: 'Ebû Hüreyre', bolum: 'Nikâh', ceviri: 'Bir kadın, halasıyla veya teyzesiyle aynı nikâhta bir araya getirilemez.' }),
  'mess-i-zeker-ebu-davud-181': hadis('h-busre', { ravi: 'Büsre bint Safvân', bolum: 'Temizlik; abdest', sihhat: 'hasen-sahih', hukmuVeren: 'Tirmizî hasen sahih, Ahmed b. Hanbel sahih demiştir (İbn Kudâme, el-Muğnî, c. 1, s. 132)', ceviri: 'Cinsel organına dokunan kişi abdest alsın.', not: 'Aynı konuda abdest gerekmediğini bildiren Talk b. Ali hadisi de vardır. Mezhepler bu yüzden ayrılmıştır.' }),
  'sahit-ve-yemin-muslim-1712': hadis('h-yemin', { ravi: 'İbn Abbas', bolum: 'Davalar', ceviri: 'Resûlullah, bir yemin ve bir şahitle hüküm verdi.' }),
  'taze-hurma-ebu-davud-3359': hadis('h-hurma', { ravi: 'Sa\'d b. Ebû Vakkâs', bolum: 'Alışveriş', sihhat: 'hasen-sahih', hukmuVeren: 'Tirmizî (Şuayb el-Arnaût\'un aktarımıyla, Sünen dipnotu, c. 5, s. 246); Arnaût da isnadını kavî (güçlü) sayar', ceviri: 'Resûlullah\'a kuru hurmayı taze hurma karşılığında satın almak soruldu. “Taze hurma kuruyunca eksilir mi?” dedi. “Evet” dediler. Bunun üzerine bunu yasakladı.' }),
  'yetimin-mali-tirmizi-641': hadis('h-yetim', { ravi: 'Abdullah b. Amr b. el-Âs', bolum: 'Zekât', sihhat: 'zayif', hukmuVeren: 'Tirmizî (Sünen, c. 2, s. 25): isnadında söz var, râvi Müsennâ b. es-Sabbâh zayıf sayılıyor', ceviri: 'Dikkat edin! Malı olan bir yetimin sorumluluğunu alan kişi o malı ticarette çalıştırsın; sadaka (zekât) onu tüketene kadar öylece bırakmasın.' }),
  'sutu-biriktirilen-hayvan-buhari-2150': hadis('h-musarrat', { ravi: 'Ebû Hüreyre', bolum: 'Alışveriş', ceviri: 'Mal getiren kervanları yolda karşılamayın. Birbirinizin satışı üzerine satış yapmayın. Müşteri kızıştırmayın. Şehirli, köylünün malını onun adına satmasın. (Çok süt veriyor görünsün diye) koyunun sütünü memede biriktirmeyin. Böyle bir hayvanı alan kişi, onu sağdıktan sonra iki yoldan iyi bulduğunu seçer: razı olursa tutar, olmazsa hayvanı bir sâ\' (ölçek) hurmayla birlikte geri verir.' }),
  'berva-mehri-ebu-davud-2116': hadis('h-berva', { ravi: 'Abdullah b. Mes\'ûd ve Eşca\' kabilesinden şahitler', bolum: 'Nikâh; mehir belirlenmeden ölüm', sihhat: 'sahih', hukmuVeren: 'Şuayb el-Arnaût (Sünen dipnotu, c. 3, s. 453): isnadı sahih', ceviri: 'İbn Mes\'ûd\'a (mehri belirlenmeden kocası ölen bir kadının durumu) soruldu. Bir ay kadar gelip gittiler. Sonunda dedi ki: “Onun için kendi dengi kadınların mehri vardır; ne eksik ne fazla. Ona miras da vardır, iddet beklemesi de gerekir. Doğruysa Allah\'tandır, yanlışsa bendendir.” Eşca\' kabilesinden bazıları kalkıp “Resûlullah\'ın, bizden Berva\' bint Vâşık hakkında senin hükmettiğin gibi hüküm verdiğine şahidiz” dediler. İbn Mes\'ûd, hükmü Resûlullah\'ın hükmüne denk düştüğü için çok sevindi.' }),
};

// ---------------------------------------------------------------- GÖRSEL
const ESER_ADI = {
  'nuzhetun-nazar': 'Nüzhetü\'n-nazar', 'ibnus-salah': 'İbnü\'s-Salâh', 'tedribur-ravi': 'Tedrîbü\'r-râvî', 'usulus-serahsi': 'Usûlü\'s-Serahsî', 'kesful-esrar': 'Keşfü\'l-esrâr',
  'et-tarifat': 'et-Ta\'rîfât', 'el-mebsut': 'el-Mebsût', 'el-mugni': 'el-Muğnî', 'el-hidaye': 'el-Hidâye', tirmizi: 'Tirmizî', 'ebu-davud': 'Ebû Dâvûd (Arnaût notu)',
};
const g = (...idler) => {
  const liste = idler.map((id) => { const k = bul(id); return { ad: NO[id] ?? `${ESER_ADI[k.eser]}, ${k.yer}`, url: k.url }; });
  return liste.filter((x, i) => liste.findIndex((y) => y.ad === x.ad || y.url === x.url) === i);
};
const tur = (id, ad, hukum, tanim, ornek, neden, kaynaklar, obur) => ({ id, ad, hukum, tanim, ornek, neden, kaynaklar, ...(obur ? { obur } : {}) });

const hadisciAgaci = {
  id: 'hadisci', ad: 'Ehl-i hadis',
  soru: 'Bu söz güvenilir kişilerden, kopuksuz bir zincirle mi geldi?',
  aciklama: 'Hadis âlimlerinin ağacı. Dallar, rivayet zincirinin sayısına, sağlamlığına ve sözün sahibine göre ayrılır.',
  dallar: [
    { ad: 'Kaç yoldan geldi?', not: 'Mütevâtir dışındaki üçüne birden “âhâd” denir. Yol sayısı tek başına sahih ya da zayıf demek değildir.', turler: [
      tur('e-mutevatir', 'Mütevâtir', 'delil', 'Baştan sona her nesilde, yalanda birleşmesi olağan sayılmayacak kadar çok kişinin, görerek ya da duyarak aktardığı haber.', 'Peygamber adına bile bile yalan söyleyeni uyaran hadis.', 'İbnü\'s-Salâh onu bu türe örnek gösterir. Bezzâr yaklaşık kırk, bazı hadis hâfızları altmış iki sahâbînin aktardığını söyler.', g('n-mutevatir', 's-kezebe', 'h-kezebe'), { id: 'h-mutevatir', yazi: 'Hanefî ağacında mütevâtir' }),
      tur('e-meshur', 'Meşhur', 'notr', 'İkiden çok yoldan gelen ama mütevâtir sayısına ulaşmayan haber.', 'İlmin, âlimlerin ölümüyle azalacağını bildiren hadis.', 'Süyûtî bunu hem terim anlamıyla meşhur hem de sahih olana örnek verir. Meşhur olup sahih olmayan rivayetler de vardır.', g('n-meshur', 't-meshur', 'h-ilim'), { id: 'h-meshur', yazi: 'Hanefîlerin “meşhur”u farklıdır' }),
      tur('e-aziz', 'Azîz', 'notr', 'Her basamakta en az iki kişinin aktardığı haber.', 'Hz. Peygamber\'i anne babadan ve çocuklardan çok sevmek hakkındaki hadis.', 'İbn Hacer\'in verdiği örnektir: iki sahâbîden gelir; Enes\'ten iki kişi, onların her birinden de ikişer kişi aktarır.', g('n-aziz', 'n-aziz-ornek', 'h-sevgi')),
      tur('e-garib', 'Garîb', 'notr', 'Zincirin herhangi bir yerinde tek kişinin kaldığı haber.', '“Ameller niyetlere göredir” hadisi.', 'İlk basamaklarında Alkame, Muhammed b. İbrahim ve Yahya b. Saîd tek başına kalır. Yine de sahihtir: garîb, zayıf demek değildir.', g('n-garib', 'n-niyet', 'h-niyet')),
    ] },
    { ad: 'Kabul edilenler (makbul)', turler: [
      tur('e-sahih', 'Sahih', 'delil', 'Dürüst (adalet) ve belleği sağlam (zabt) râvilerin kopuksuz bir zincirle aktardığı, gizli kusuru ve aykırılığı bulunmayan haber.', 'Birinin satışı üzerine satış yapmamayı isteyen hadis: Mâlik, Nâfi\'den, o da İbn Ömer\'den aktarır.', 'Bütün şartlar bir aradadır. Bu zincir “senedlerin en sahihi” diye de anılmıştır.', g('n-sahih', 'n-esah', 'h-satis')),
      tur('e-hasen', 'Hasen', 'delil', 'Sahihin öteki şartlarını taşıyan, ama râvisinin belleği bir derece hafif kalan haber.', 'Ümmete zor gelmeseydi her namazda misvakın emredileceğini bildiren hadisin Muhammed b. Amr yolu.', 'Bu râvi doğru sözlüdür, fakat ezberi en üst düzeyde değildir; tek başına hasendir. Başka yollardan da geldiği için sahih derecesine çıkar.', g('n-hasen', 's-misvak', 'h-misvak', 'r-misvak')),
    ] },
    { ad: 'Zayıf: zincirde kopukluk var', not: 'Zayıf demek, “sahih ve hasen şartları tamam değil” demektir; “uydurma” demek değildir.', turler: [
      tur('e-muallak', 'Muallak', 'sartli', 'Kitabı yazanın, zincirin kendi tarafından bir veya daha çok kişiyi atladığı haber.', 'Buhârî\'nin bir bab başlığında, “Behz babasından, o da dedesinden” diyerek verdiği, kendisinden hayâ edilmeye Allah\'ın daha lâyık olduğunu bildiren söz.', 'Buhârî, Behz ile kendisi arasındaki kişileri yazmamıştır. İbnü\'s-Salâh bunun kitabın asıl şartını taşımadığını açıkça belirtir.', g('n-muallak', 's-behz', 'h-behz')),
      tur('e-mursel', 'Mürsel', 'degil', 'Tâbiînden (sahâbeyi görmüş nesilden) birinin, kimden duyduğunu söylemeden “Resûlullah şöyle dedi” diye aktardığı haber.', 'Namazda kahkahayla gülenin abdestini de yenilemesi. İbn Kudâme bunu Ebü\'l-Âliye\'nin mürselleri arasında sayar.', 'Atlanan kişi sahâbî de olabilir, zayıf bir râvi de. Bu yüzden hadisçilerin çoğu tek başına delil saymaz. Şâfiî, başka bir yolla desteklenirse kabul eder.', g('n-mursel', 'n-mursel-neden', 's-mursel-2', 'g-ibn-kudame'), { id: 'h-mursel', yazi: 'Hanefîler aynı hadisi kabul eder' }),
      tur('e-munkati', 'Munkatı\'', 'degil', 'Zincirin bir yerinden bir kişinin ya da ayrı ayrı yerlerden birkaç kişinin düştüğü haber.', 'Abdürrezzâk\'ın “Sevrî\'den, o da Ebû İshak\'tan” diye aktardığı, yönetime Ebû Bekir\'in getirilmesiyle ilgili rivayet.', 'Zincir bütün görünür ama iki yerde kopuktur: Abdürrezzâk onu Sevrî\'den, Sevrî de Ebû İshak\'tan duymamış; arada birer kişi vardır.', g('n-munkati', 's-munkati', 's-munkati-2')),
      tur('e-mudal', 'Mu\'dal', 'degil', 'Zincirden art arda en az iki kişinin düştüğü haber.', 'Mâlik\'in “Ebû Hüreyre\'den bana ulaştı” diyerek verdiği, kölenin yiyecek ve giyecek hakkıyla ilgili hadis.', 'Mâlik aradaki kişileri anmaz. Söz yine de temelsiz değildir: Müslim aynı hadisi kopuksuz bir zincirle aktarır.', g('n-mudal', 's-mudal', 'h-memluk')),
      tur('e-mudelles', 'Müdelles', 'sartli', 'Râvinin, bizzat duymadığı sözü duymuş izlenimi vererek aktardığı haber.', 'İbn Uyeyne “Zührî…” diye söze başlar. “Ondan duydun mu?” diye sorulunca, arada iki kişi olduğunu söyler.', '“Falancadan” sözü kopukluğu gizler. Dürüst bir râvi böyle yapıyorsa, yalnız “bana anlattı” gibi açıkça duyduğunu bildirdiği rivayetler alınır.', g('n-mudelles', 's-tedlis', 's-tedlis-ornek', 'n-mudelles-hukum')),
    ] },
    { ad: 'Zayıf ya da asılsız: râvide veya aktarmada kusur var', turler: [
      tur('e-mevzu', 'Mevzû (uydurma)', 'degil', 'Hz. Peygamber adına yalan uyduran birinin haberi. Gerçekte hadis değildir.', 'Gıyâs b. İbrahim, güvercinle oynayan halife Mehdî\'nin yanında, ödüllü yarış hadisine “veya kanat” sözünü ekledi.', 'Eklemeyi halifeyi hoşnut etmek için yaptığı anlaşıldı. Hadisin sahih hâlinde “kanat” yoktur. Uydurmayı, uydurma olduğunu söylemeden aktarmak haramdır.', g('n-mevzu', 'n-mevzu-ornek', 'n-mevzu-haram', 'h-yaris')),
      tur('e-metruk', 'Metrûk', 'degil', 'Yalancılıkla suçlanan bir râvinin tek başına aktardığı haber.', 'Süyûtî bir metin değil, zincir örneği verir: Amr b. Şemir\'in Câbir el-Cu\'fî\'den aktardıkları.', 'Râvinin hadis uydurduğu kesinleşmemiştir ama üzerinde bu şüphe vardır. Bu yüzden uydurmanın bir altında sayılır.', g('n-metruk', 'n-metruk-tarif', 't-metruk')),
      tur('e-munker', 'Münker', 'degil', 'Zayıf bir râvinin, güvenilir olanlara aykırı aktardığı haber.', 'Namaz, zekât, hac, oruç ve misafir ağırlamayı sayıp cenneti müjdeleyen sözün Hubeyyib b. Habîb yolu.', 'Hubeyyib bunu Hz. Peygamber\'in sözü olarak aktarır. Güvenilir râviler ise aynı zincirden bir sahâbî sözü olarak vermiştir.', g('n-munker', 'n-munker-ornek')),
      tur('e-saz', 'Şâz', 'degil', 'Güvenilir bir râvinin, kendisinden daha güçlü olana aykırı aktardığı haber.', 'Mirasçısı olmayan bir adamın malının azatlısına verilmesi hadisinin Hammâd b. Zeyd yolu.', 'Hammâd güvenilirdir ama zincirde İbn Abbas\'ı anmaz. Daha çok kişi andığı için Ebû Hâtim onların rivayetini “mahfuz” (korunmuş) saymıştır.', g('n-saz-ornek', 'h-azatli')),
      tur('e-muallel', 'Muallel', 'degil', 'Dışarıdan sağlam görünen ama uzmanın fark ettiği gizli bir kusuru olan haber.', 'Alıcı ile satıcının ayrılana kadar vazgeçme hakkı hadisinin Ya\'lâ b. Ubeyd yolu.', 'Ya\'lâ, Abdullah b. Dînâr yerine yanlışlıkla Amr b. Dînâr demiştir. Bu zincir kusurludur, hadisin metni ise sahihtir.', g('s-muallel', 's-muallel-ornek', 'h-muhayyer')),
      tur('e-mudrec', 'Müdrec', 'degil', 'Metnine, hadisten olmayan bir sözün ayrılmadan karıştığı haber.', 'İbn Mes\'ûd\'un teşehhüd hadisinin sonundaki “Bunu söylediğinde namazını tamamlamış olursun” sözü.', 'İbnü\'s-Salâh\'a göre bu cümle Hz. Peygamber\'e değil İbn Mes\'ûd\'a aittir. Yalnız eklenen kısım Hz. Peygamber\'in sözü sayılmaz, hadisin aslı değil.', g('n-mudrec', 's-mudrec', 'h-tesehhud')),
      tur('e-maklub', 'Maklûb', 'degil', 'İsimleri veya sözleri yer değiştirmiş haber.', 'Gizli sadaka hadisinin, “sol elinin verdiğini sağ eli bilmez” diye aktarılan biçimi.', 'Doğrusu “sağ elinin verdiğini sol eli bilmez”dir. Bir râvi iki sözün yerini karıştırmıştır; hadisin geri kalanı sahihtir.', g('n-maklub', 'h-yedi-maklub', 'h-yedi')),
      tur('e-muzdarib', 'Muzdarib', 'degil', 'Birbirine aykırı biçimlerde gelen ve hiçbiri ötekine üstün tutulamayan haber.', 'Önüne koyacak bir şey bulamayanın yere çizgi çizmesini isteyen hadis.', 'Aynı kişiden gelen rivayetlerde zincirdeki isimler her defasında değişir. İbnü\'s-Salâh bunu ıztırab örneği verir.', g('s-muzdarib', 's-muzdarib-ornek', 'h-cizgi', 'r-cizgi')),
    ] },
    { ad: 'Söz kime ait?', not: 'Bu dal sağlamlığı değil sözün sahibini gösterir. Merfû bir haber zayıf, mevkûf bir haber sahih olabilir.', turler: [
      tur('e-kudsi', 'Kudsî', 'notr', 'Hz. Peygamber\'in Allah\'tan aktardığı söz. Cürcânî\'ye göre anlamı Allah\'tan, ifadesi Hz. Peygamber\'dendir; bu yönüyle Kur\'an\'dan ayrılır.', '“Ey kullarım! Ben zulmü kendime haram kıldım” diye başlayan hadis.', 'Ebû Zer, Hz. Peygamber\'in bunu Rabbinden aktardığını açıkça belirtir.', g('kudsi-1', 'kudsi-2', 'h-kudsi')),
      tur('e-merfu', 'Merfû', 'notr', 'Hz. Peygamber\'in sözü, davranışı veya onayı olarak aktarılan haber.', '“Ameller niyetlere göredir” hadisi.', 'Hz. Ömer sözü “Resûlullah\'ı şöyle derken işittim” diyerek aktarır.', g('n-merfu', 'h-niyet')),
      tur('e-mevkuf', 'Mevkûf', 'notr', 'Sahâbîye ait söz ya da davranış.', 'Hz. Ali\'nin “İnsanlara anlayacakları şeyleri anlatın” sözü.', 'Zincir Hz. Ali\'de durur; Hz. Peygamber\'e bağlanmaz.', g('s-mevkuf', 'h-ali')),
      tur('e-maktu', 'Maktû\'', 'notr', 'Tâbiînden birine ait söz ya da davranış. Kopukluk bildiren munkatı\' ile karıştırılmamalıdır.', 'Hasan-ı Basrî\'nin, bid\'at sahibi imamın arkasında namaz için söylediği “Kıl, bid\'ati onun boynunadır” sözü.', 'Söz tâbiînden olan Hasan-ı Basrî\'nin kendisine aittir.', g('s-maktu', 'h-hasan')),
    ] },
  ],
};

const hanefiAgaci = {
  id: 'hanefi', ad: 'Hanefî',
  soru: 'Bu haber Hz. Peygamber\'e ne kadar kesin bağlanıyor ve daha güçlü delillerle uyuşuyor mu?',
  aciklama: 'Hanefî usulcülerin ağacı. Zincire ek olarak haberin anlamına, yaygınlığına ve râvinin fıkıh bilgisine de bakılır.',
  dallar: [
    { ad: 'Bize nasıl ulaştı?', turler: [
      tur('h-mutevatir', 'Mütevâtir', 'delil', 'Çokluğu ve yerlerinin farklılığı sebebiyle yalanda birleşmesi düşünülemeyen toplulukların, baştan sona birbirine aktardığı haber.', 'Namazların ve rek\'atların sayısı, zekât miktarları.', 'Her nesil bunları toplu hâlde aktarmıştır. Serahsî\'ye göre gözle görmek gibi kesin bilgi verir.', g('u-mutevatir', 'u-mutevatir-2', 'u-mutevatir-ilim'), { id: 'e-mutevatir', yazi: 'Ehl-i hadis ağacında mütevâtir' }),
      tur('h-meshur', 'Meşhur', 'delil', 'Başta az kişinin aktardığı, sonra âlimlerin kabul edip uyguladığı ve ikinci nesilden itibaren yayılan haber.', 'Mestler üzerine mesh ve bir kadının halası ya da teyzesiyle aynı nikâhta tutulamaması.', 'Kökü âhâd, dalları mütevâtirdir. Kalbe güven verir; ayetin hükmüne ekleme yapılmasını sağlar. İnkâr eden ise kâfir sayılmaz.', g('u-meshur', 'u-meshur-ilim', 'u-meshur-ziyade', 'h-mest', 'h-hala'), { id: 'e-meshur', yazi: 'Hadisçilerin “meşhur”u yol sayısına bakar' }),
      tur('h-vahid', 'Haber-i vâhid', 'delil', 'Mütevâtir ve meşhur derecesine çıkmayan haber. Râvisi dürüstse onunla amel edilir ama kesin bilgi vermez.', 'Anne karnındaki bebeğin ölümüne sebep olanın ödeyeceği bedel (gurre) hakkında Hamel b. Mâlik\'in haberi.', 'Hz. Ömer tek kişinin haberine uydu ve neredeyse kendi görüşüyle hüküm vereceğini söyledi. Serahsî bunu haberin kıyasın önüne geçtiğine delil gösterir.', g('u-vahid', 'u-hamel')),
    ] },
    { ad: 'Görünen kopukluk', not: 'Hanefî usulcüler kopukluğu ikiye ayırır: zincirde görünen ve anlamda kalan.', turler: [
      tur('h-mursel', 'Mürsel', 'delil', 'Aradaki kişi anılmadan “Resûlullah şöyle dedi” diye aktarılan haber.', 'Namazda kahkahayla gülenin abdestini de yenilemesi.', 'İkinci ve üçüncü neslin mürseli Hanefîlerde delildir. Bu haber sebebiyle kıyas bile bırakılmıştır: kıyasa göre kahkaha abdesti bozmazdı. Hadisi mürsel diye niteleyen İbn Kudâme\'dir; Serahsî onu Zeyd b. Hâlid adıyla da anar.', g('u-mursel', 'p-mursel', 'hd-kahkaha', 'h-kahkaha', 'g-ibn-kudame'), { id: 'e-mursel', yazi: 'Hadisçiler aynı hadisi zayıf sayar' }),
    ] },
    { ad: 'Anlamda kopukluk (mânevî inkıta)', not: 'Zinciri sağlam da olsa, ilk dört durumda tek kişinin haberi Hanefî usulcülere göre delil sayılmaz. Bu ölçülerin uygulanması mezhep içinde de tartışılmıştır.', turler: [
      tur('h-kitap', 'Kur\'an\'a aykırı görülen', 'degil', 'Bir ayetin açık veya genel anlamıyla çelişen tek kişi haberi.', 'Bir şahit ve bir yeminle hüküm verilmesi hadisi (Müslim\'de geçer).', 'Serahsî\'ye göre Bakara 282 şahitliği iki erkek veya bir erkek iki kadınla sınırlar; hadis buna ekleme yapar. Kesin olan, şüphe taşıyana tercih edilir.', g('u-kitap', 'u-kitap-neden', 'u-yemin-kitap', 'h-yemin')),
      tur('h-sunnet', 'Meşhur sünnete aykırı görülen', 'degil', 'Yaygın olarak bilinen bir sünnetle çelişen garîb haber.', 'Taze hurmanın kuru hurmayla değiştirilmesini yasaklayan Sa\'d b. Ebû Vakkâs hadisi.', 'Ebû Hanîfe onu “hurma hurmayla eşit ölçüde” diyen meşhur hadise aykırı buldu. Öğrencileri Ebû Yûsuf ve Muhammed ise çelişki görmeyip hadisle amel etti.', g('u-sunnet', 'u-hurma', 'u-hurma-imameyn', 'h-hurma')),
      tur('h-belva', 'Herkesi ilgilendirdiği hâlde yayılmamış', 'degil', 'Herkesin sık yaşadığı bir konuda (umûmü\'l-belvâ) geldiği hâlde tek kişide kalan haber.', 'Cinsel organa dokunmanın abdesti bozduğunu bildiren Büsre hadisi.', 'Serahsî\'ye göre herkesin ihtiyaç duyduğu bir bilgi tek kişide kalmazdı. Hadisçilerin tamamı ve Şâfiî ise senedi sahihse kabul eder; bu hadise de sahih diyenler vardır.', g('u-belva', 'u-belva-busre', 'k-belva', 'h-busre', 'r-busre')),
      tur('h-iraz', 'Sahâbenin tartışırken anmadığı', 'degil', 'Sahâbe bir konuda ayrı düştüğü hâlde hiçbirinin delil olarak öne sürmediği haber.', 'Yetimin malını zekât tüketmesin diye çalıştırmayı isteyen hadis.', 'Sahâbe yetimin zekâtında ayrı düşmüş ama bunu anmamıştır; Serahsî buradan sabit olmadığını çıkarır. Tirmizî de isnadını başka bir sebeple, zayıf bir râvi yüzünden eleştirir.', g('u-iraz', 'u-iraz-yetim', 'h-yetim', 'r-yetim')),
      tur('h-noksan', 'Râvisinde eksiklik olan', 'sartli', 'Durumu bilinmeyen (mestûr), günahı açık (fâsık), çocuk, çok yanılan veya bir görüşün taraftarı olan râvinin haberi.', 'Serahsî bu başlıkta bir hadis değil, râvi türlerini örnek verir. Mestûr bunlardan biridir.', 'Bir rivayette Ebû Hanîfe mestûru dürüst sayar. Serahsî ise kendi zamanı için, dürüstlüğü ortaya çıkmadan haberinin alınmamasını daha doğru bulur.', g('u-ravi', 'u-mestur', 'u-mestur-2', 'u-fasik')),
    ] },
    { ad: 'Sahâbî râvi nasıl tanınıyor?', not: 'Bu ayrım kimsenin dürüstlüğüyle ilgili değildir. Hanefîlerin hepsi de kabul etmez: Kerhî râvinin fıkıhçı olmasını şart koşmaz.', turler: [
      tur('h-fakih', 'Fıkıh bilgisiyle tanınan', 'delil', 'İctihadıyla bilinen sahâbî. Haberi kıyasa aykırı da olsa alınır, kıyas bırakılır.', 'Dört halife, Zeyd b. Sâbit, Muâz b. Cebel ve Hz. Âişe. Sahâbe, cinsel birleşmede guslün gerekmesi konusunda Hz. Âişe\'nin haberine dönmüştür.', 'Bu isimleri Serahsî sayar. Hz. Âişe örneğini Abdülazîz el-Buhârî başka bir tartışmada, tek kişinin haberine uyulduğunu göstermek için aktarır.', g('u-fakih', 'u-fakih-kiyas', 'k-belva-aise')),
      tur('h-ezber', 'Ezberi ve dürüstlüğüyle tanınan', 'sartli', 'Uzun süre Hz. Peygamber\'in yanında bulunmuş, belleği güçlü sahâbî. Haberiyle amel edilir; ancak her yönden kıyasa aykırıysa ve ümmetçe benimsenmemişse kıyas öne alınır.', 'Sütü memede biriktirilmiş hayvanın bir ölçek hurmayla geri verilmesi hadisi (Ebû Hüreyre).', 'Serahsî\'ye göre süt az da olsa çok da olsa bir ölçek hurma vermek, tazminat kuralına uymaz. Bunun Ebû Hüreyre\'yi küçümsemek olmadığını “Allah korusun” diyerek belirtir. Kerhî\'nin yolu ise başkadır; Ebû Hüreyre\'nin fakih olduğu da savunulmuştur.', g('u-ezber', 'u-ezber-hukum', 'u-musarrat', 'u-muazallah', 'k-kerhi', 'k-ebu-hureyre', 'h-musarrat')),
      tur('h-mechul', 'Bir iki hadisle tanınan', 'sartli', 'Uzun beraberliğiyle bilinmeyen, yalnız bir iki hadisi olan sahâbî. Öteki âlimlerin o haberi nasıl karşıladığına bakılır.', 'Kocası, mehri belirlenmeden ölen Berva\' bint Vâşık\'a denk mehir verilmesi (Ma\'kıl b. Sinân).', 'İbn Mes\'ûd haberi sevinçle kabul etti, Hz. Ali ise kabul etmedi. Sonraki neslin fıkıhçıları aldığı için Hanefîler onunla amel etti.', g('u-mechul', 'u-berva', 'u-berva-ali', 'h-berva')),
    ] },
  ],
};

const gorselVeri = {
  baslik: 'Hadis ağacı: iki gelenek, iki soru',
  uyari: 'Etiketler her türün genel kuralını gösterir; tek tek hadislerin hükmü ayrıca incelenir. Gerekçeler, örnekler ve görüş ayrılıkları kartların içindedir.',
  hukumler: { delil: 'Delil olur', sartli: 'Şarta bağlı', degil: 'Bu hâliyle delil olmaz', notr: 'Sağlamlık bildirmez' },
  agaclar: [hadisciAgaci, hanefiAgaci],
};

// ---------------------------------------------------------------- KONU
const konu = {
  baslik: 'Hadis çeşitleri',
  soru: 'Hadisler neden sahih, hasen, zayıf diye ayrılır?',
  bolum: 'hadis-usulu',
  durum: 'incelemede',
  sira: 20,
  kisaCevap:
    'Kur\'an, güvenilmez kişinin haberini araştırmayı ister. Hadis âlimleri de, Hz. Peygamber\'e söylemediği bir söz yüklenmesin diye haberleri tek tek sınadı. Beş soru sordular: Râviler dürüst mü? Bellekleri sağlam mı? Zincir kopuksuz mu? Daha güçlü rivayete aykırılık var mı? Gizli kusur var mı? Hepsinden geçen hadis sahihtir. Belleği bir derece hafif râvininki hasendir; ikisi de delildir. Bu şartları taşımayan zayıftır. Hanefî usulcüler bir soru daha ekler: Haber Kur\'an\'la ve yaygın sünnetle uyuşuyor mu?',
  gorsel: { tur: 'ozel', bilesen: 'HadisAgaci', ad: 'Açılan hadis ağacı', veri: gorselVeri },
  dayanaklar: ['ayet', 'hadis', 'akil'],
  etiketler: ['hadis', 'usul', 'sahih', 'zayıf', 'sened', 'hanefî'],
  ilgili: ['mezhepler', 'mucizeler', 'kuranin-korunmasi'],
  terimler: ['sened', 'metin', 'adalet-zabt', 'mutevatir', 'haber-i-vahid', 'mursel'],
  ayetler: [
    {
      ref: '49:6', asama: 'Haberi araştır', ozet: 'Güvenilir olmayan birinin getirdiği haber araştırılmadan kabul edilmez.',
      aciklama: 'Müslim, Sahîh\'inin girişinde bu ayeti rivayet ilminin temeline koyar: fâsığın (günahı açıkça bilinen kişinin) haberi kabul edilmez. Haber ile şahitlik bazı yönlerden ayrılsa da ana anlamda birleşir; dürüst olmayanın şahitliği nasıl reddedilirse haberi de öyle reddedilir.',
      aciklamaAtiflari: a('m-hucurat'),
    },
  ],
  adimlarBasligi: 'Delil: haberler neden ayıklanır?',
  hukumAdimlari: [
    { dayanak: 'ayet', metin: 'Kur\'an, güvenilir olmayan kişinin haberini araştırmayı ister. Müslim bundan, rivayette de kimin aktardığına bakmak gerektiğini çıkarır.', atiflar: a('m-hucurat') },
    { dayanak: 'hadis', metin: 'Hz. Peygamber, kendi adına bile bile yalan söyleyeni ağır biçimde uyarır. Müslim\'in “meşhur” dediği bir başka rivayete göre yalan olduğunu düşündüğü sözü aktaran da yalancılardan biridir.', hadisler: ['kasten-yalan-buhari-1291'], atiflar: a('m-yalan') },
    { dayanak: 'hadis', metin: 'Güvenilir tek kişinin haberi de delildir. Serahsî, Hz. Ömer\'in Hamel b. Mâlik\'in haberine uyup kendi görüşünü bıraktığını aktarır; farklı bölgelerin fıkıhçılarına göre de dürüst tek kişinin haberiyle amel edilir. İbn Hacer, kabul şartlarını taşıyan haberle amel etmenin âlimlerin çoğuna göre vacip olduğunu söyler.', atiflar: a('u-hamel', 'u-vahid', 'n-ahad') },
    { dayanak: 'akil', metin: 'Öyleyse haberler arasında derece vardır. Aktaranın doğruluğu ortaya çıkınca haberin doğru olma ihtimali ağır basar ve haber alınır. Zincirde kopukluk varsa ya da râvide kusur bulunursa reddedilir. Hadis çeşitleri, bu derecelerin adlarıdır.', atiflar: a('n-ahad', 'n-zan', 'n-merdud') },
  ],
  bolumler: [
    {
      baslik: 'Önce iki kelime: sened ve metin',
      metin: 'Her hadisin iki parçası vardır. Sened (ya da isnad), sözü bize getiren kişilerin zinciridir: “Bana falanca anlattı, ona da falanca…” Metin ise zincirin sonunda ulaşılan sözdür.\n\nZincirdeki her kişiye râvi denir. Râvide iki şey aranır. Adalet, onu dürüst ve sorumlu yaşamaya yönelten yerleşik bir hâldir. Zabt ise duyduğunu sağlam koruması ve istediğinde doğru aktarabilmesidir. Biri iyi niyeti, diğeri iyi belleği sorar; ikisi birbirinin yerine geçmez.',
      atiflar: a('n-sened', 'n-adalet', 'n-zabt'),
    },
    {
      baslik: 'Hadis âlimi hangi soruları sorar?',
      metin: 'Hadis âlimi bir haberi beş sorudan geçirir: Râviler dürüst mü? Bellekleri sağlam mı? Zincir kopuksuz mu? Haber, daha güçlü bir rivayete aykırı mı? Gizli bir kusuru var mı? Hepsinden geçen haber sahihtir. Yalnız bellek bir derece hafifse hasen olur; sahihin altındadır, ama o da delildir. Bu ikisinin şartlarını taşımayan haber zayıftır.\n\nAğaçtaki öteki adların çoğu, hangi sorunun cevabının eksik olduğunu söyler. Mürsel, munkatı\' ve mu\'dal kopukluğun yerini; şâz, müdrec ve maklûb aktarma hatasının türünü gösterir.',
      atiflar: a('n-sahih', 'n-hasen', 'n-hasen-huccet', 's-zayif', 'n-merdud'),
    },
    {
      baslik: 'Hanefî usulcü buna ne ekler?',
      metin: 'Hanefî usulcüler râviye bakmayı bırakmaz. Ancak “kopukluk” sözünü genişletirler: zincir kopuksuz görünse bile haber anlamca kopuk olabilir. Tek kişinin haberi Kur\'an\'a ya da meşhur sünnete aykırıysa, herkesi ilgilendirdiği hâlde yayılmamışsa veya sahâbe o konuyu tartışırken hiç anmamışsa, Serahsî\'ye göre delil olmaz.\n\nSerahsî amacı “her delili kendi derecesine koymak” diye anlatır. Kur\'an ve meşhur sünnet temeldir. Tek kişinin haberi onlara uyarsa ya da onlarda bulunmayan bir konuda gelirse alınır; aykırı düşerse alınmaz.',
      atiflar: a('u-inkita', 'u-manevi', 'u-olcu'),
    },
    {
      baslik: 'Aynı hadis, iki ağaçta iki ayrı dal',
      metin: 'Kahkaha hadisi: İbn Kudâme onu Ebü\'l-Âliye\'nin mürsellerinden sayar ve zayıf bulur. Hanefîler ilk nesillerin mürselini delil saydığı için onunla amel eder; üstelik bu uğurda kendi kıyaslarını bırakırlar.\n\nCinsel organa dokunma hadisi: Ahmed b. Hanbel ve Tirmizî sahih sayar. Hanefîler ise herkesin bilmesi gereken bir hükmün tek kişide kalmasını yadırgar ve onunla amel etmez.\n\nİki gelenek de hadisi delil sayar, ikisi de haberi sınar; yalnız duyarlı oldukları yer farklıdır. Biri zincirdeki boşluğa, diğeri habere eşlik etmesi gereken yaygınlığa daha çok dikkat eder. Bu yüzden bir yerde Hanefîler daha çok, bir başka yerde daha az hadis alır.',
      hadisler: ['mess-i-zeker-ebu-davud-181'],
      atiflar: a('g-ibn-kudame', 'u-mursel', 'hd-kahkaha', 'h-kahkaha', 'r-busre', 'u-belva-busre'),
    },
    {
      baslik: 'En çok karıştırılanlar',
      metin: '“Zayıf” uydurma demek değildir. Zayıf, sahih ve hasen şartlarının tamamlanmadığını söyler; uydurmada ise râvinin Hz. Peygamber adına yalan söylemesi vardır.\n\nZincirin kusuru her zaman metnin yanlış olduğunu göstermez. Alışverişte vazgeçme hakkı hadisinin bir zincirinde isim hatası vardır, ama metin sahihtir.\n\n“Meşhur” sahih demek değildir. Halk arasında dillerde dolaşan, hiç senedi bulunmayan sözlere de meşhur denebilir.\n\n“Garîb” zayıf demek değildir. Niyet hadisinin ilk basamaklarında zincir tek kişiyle ilerler, ama hadis sahihtir.',
      hadisler: ['ameller-niyete-buhari-1'],
      atiflar: a('s-zayif', 'n-mevzu', 's-muallel-ornek', 'n-meshur-dil', 's-meshur', 'n-niyet'),
    },
    // ---- Derin
    {
      baslik: '“Meşhur” iki ağaçta neden farklı?', katman: 'derin',
      metin: 'Hadisçide meşhur bir sayı bilgisidir: haber ikiden çok yoldan gelmiştir ama mütevâtir değildir. Sahih de olabilir, zayıf da.\n\nHanefî usulünde meşhur bir güç derecesidir: ilk nesilde az kişi aktarmış, sonra âlimler benimseyip uygulamıştır. Serahsî\'ye göre bu haber kalbe güven verir ve ayetin hükmüne ekleme yapılmasına yeter; inkâr eden ise kâfir sayılmaz. Cessâs (Ebû Bekir er-Râzî) bir adım ileri gider ve onu mütevâtirin bir kolu, düşünerek ulaşılan kesin bilgi sayar. Serahsî, Îsâ b. Ebân\'ın onu mütevâtirden ayıran görüşünü daha doğru bulur.',
      hadisler: ['mestlere-mesh-buhari-203', 'hala-teyze-buhari-5109', 'ilmin-alinmasi-buhari-100'],
      atiflar: a('n-meshur', 't-meshur', 'u-meshur', 'u-meshur-ilim', 'u-meshur-ziyade', 'u-meshur-razi'),
    },
    {
      baslik: 'Yol sayısı ve makbul haber: örnekler', katman: 'derin',
      metin: 'Azîz için İbn Hacer\'in örneği, Hz. Peygamber\'i sevmekle ilgili hadistir; her basamakta en az iki kişi vardır. Sahih için “senedlerin en sahihi” denilen Mâlik, Nâfi\', İbn Ömer zincirinden bir hadis seçilmiştir; bu eşleştirme sitenindir.\n\nMisvak hadisi hasenin nasıl yükseldiğini gösterir. İbnü\'s-Salâh\'a göre Muhammed b. Amr doğru sözlüdür, fakat belleği eleştirilmiştir; hadis başka yollardan da gelince eksik kapanmıştır. Tirmizî de aynı gerekçeyle sahih der. İbn Hacer bunu, yolların bir araya gelince eksik olan gücü tamamlamasıyla açıklar.',
      hadisler: ['peygamber-sevgisi-buhari-15', 'satis-ustune-satis-buhari-2139', 'misvak-tirmizi-22'],
      atiflar: a('n-aziz-ornek', 'n-esah', 's-misvak', 'r-misvak', 'n-tarik', 'n-derece'),
    },
    {
      baslik: 'Kopuk zincirler: örnekler', katman: 'derin',
      metin: 'Muallakta boşluk kitabı yazanın tarafındadır, mürselde sahâbeye yakın uçtadır. Munkatı\' tek ya da dağınık, mu\'dal art arda en az iki boşluktur. Terimlerin sınırı bütün âlimlerde aynı değildir; İbnü\'s-Salâh farklı kullanımları tek tek aktarır.\n\nKopuk bir zincir, sözün başka yoldan sağlam gelmesini engellemez. Mâlik\'in “bana ulaştı” diyerek verdiği hadis Müslim\'de kopuksuzdur. Müdellesin tehlikesi ise boşluğun görünmemesidir; İbn Uyeyne\'nin hikâyesinde boşluk ancak soru sorulunca ortaya çıkar.',
      hadisler: ['calisanin-hakki-muslim-1662'],
      atiflar: a('n-muallak', 's-behz', 'n-mursel', 's-munkati', 's-munkati-2', 'n-munkati', 'n-mudal', 's-mudal', 's-tedlis-ornek', 'n-mudelles-hukum'),
    },
    {
      baslik: 'Râvide ve aktarmada kusur: örnekler', katman: 'derin',
      metin: 'En ağır kusur uydurmadır. İbn Hacer uyduranların sebeplerini sayar: dinsizlik, koyu bilgisizlik, taassup, yöneticilerin hoşuna gitmek, ilginç görünmek. Uydurmayı anlamanın yollarından biri de metne bakmaktır: Kur\'an\'a, mütevâtir sünnete, kesin icmâya ya da açık akla, yoruma yer bırakmayacak biçimde aykırı olan söz elenir. Metne bakmak yalnız Hanefîlerin işi değildir.\n\nİbn Hacer, uydurma hükmünün bile çoğunlukla güçlü kanaate dayandığını, çünkü çok yalan söyleyenin bazen doğru söyleyebileceğini belirtir. Şâz, müdrec, maklûb ve muzdaribde ise kötü niyet şart değildir; dürüst insan da yanılır.',
      hadisler: ['odullu-yaris-ebu-davud-2574', 'azatlinin-mirasi-tirmizi-2106', 'alisveriste-muhayyerlik-buhari-2113', 'tesehhud-ibn-mesud-ebu-davud-970', 'yedi-sinif-buhari-660', 'gizli-sadaka-muslim-1031', 'namazda-cizgi-ebu-davud-689'],
      atiflar: a('n-mevzu', 'n-mevzu-ornek', 'n-mevzu-sebep', 'n-mevzu-karine', 'n-metruk', 't-metruk', 'n-munker-ornek', 'n-saz-ornek', 's-muallel-ornek', 'r-tesehhud', 's-mudrec', 'n-maklub', 's-muzdarib-ornek', 'r-cizgi'),
    },
    {
      baslik: 'Söz kime ait: kudsî, merfû, mevkûf, maktû\'', katman: 'derin',
      metin: 'Sahâbî sözüne “mevkûf”, tâbiîn sözüne “maktû\'” denir. İkisi de Hz. Peygamber\'e ait değildir, ama kaynaklarda hadislerle birlikte aktarılır. Buhârî\'nin kitabında bile Hz. Ali\'nin ve Hasan-ı Basrî\'nin sözleri bulunur. “Buhârî\'de geçiyor” demeden önce sözün kime ait olduğuna bakmak bu yüzden önemlidir.\n\nKudsî hadiste Cürcânî\'nin tarifi, anlamın Allah\'tan, ifadenin Hz. Peygamber\'den olduğudur. Bu, tek bir müellifin tarifidir; sayfada başka tarifler incelenmemiştir.',
      hadisler: ['zulmu-haram-kildim-muslim-2577', 'anlayacaklari-dille-buhari-127'],
      atiflar: a('n-merfu', 's-mevkuf', 's-maktu', 'h-hasan', 'kudsi-1', 'kudsi-2'),
    },
    {
      baslik: 'Hanefî ağacının tartışmalı örnekleri', katman: 'derin',
      metin: 'Şahit ve yemin: Hadis Müslim\'dedir. Serahsî onu Kur\'an\'a ve “delil davacıya, yemin inkâr edene düşer” sünnetine aykırı bulur.\n\nTaze hurma: Ebû Hanîfe\'nin aldığı sonuca iki öğrencisi katılmaz. Onlara göre meşhur hadisteki “kuru hurma” sözü taze hurmayı kapsamaz, çelişki de yoktur. Yani ölçü aynı, uygulaması farklıdır.\n\nSütü biriktirilen hayvan: Îsâ b. Ebân ve onu izleyenler hadisi, râvisi fıkıhla tanınmadığı ve kıyasa aykırı olduğu için bırakır. Abdülazîz el-Buhârî karşı tarafı da aktarır: Ebû Hanîfe ve öğrencilerinden böyle bir şart nakledilmemiştir, bu “sonradan çıkmış” bir sözdür; Ebû Hüreyre de fakihtir. Ebû Yûsuf\'un bu hadisle amel ettiği de nakledilir.\n\nCinsel organa dokunma: Hadisin ayete aykırı olduğunu ileri süren savunmalardan birine Abdülazîz el-Buhârî “zayıflıktan uzak değildir” notunu düşer. Kendisi de bir Hanefî usul kitabını şerh eden âlimdir; yani eleştiri mezhebin içinden gelir.',
      hadisler: ['sahit-ve-yemin-muslim-1712', 'taze-hurma-ebu-davud-3359', 'yetimin-mali-tirmizi-641', 'sutu-biriktirilen-hayvan-buhari-2150', 'berva-mehri-ebu-davud-2116'],
      atiflar: a('u-yemin-kitap', 'u-hurma', 'u-hurma-imameyn', 'u-iraz-yetim', 'u-musarrat', 'k-isa', 'k-mustehdes', 'k-ebu-hureyre', 'k-ebu-yusuf', 'u-berva', 'k-busre-zaaf', 'k-zaaf'),
    },
    {
      baslik: 'Hadisi Kur\'an\'la karşılaştırmayı isteyen rivayet', katman: 'derin',
      metin: 'Serahsî, Hz. Peygamber\'den gelen hadislerin Kur\'an\'la karşılaştırılmasını isteyen bir rivayeti delil olarak anar. Rivayetin sıhhati tartışmalıdır. Şâfiî, onu hiçbir konuda hadisi kabul gören birinin aktarmadığını, zincirinin kopuk ve râvisinin bilinmeyen biri olduğunu söyler. Hadisçilerin itirazlarını Abdülazîz el-Buhârî de aktarır; Yahya b. Maîn\'den onu zındıkların uydurduğu sözü bile nakledilir.\n\nAbdülazîz el-Buhârî, hadis imamı Buhârî\'nin bu rivayeti “kitabında” andığını söyleyerek savunur, ama hangi kitap olduğunu belirtmez. Bu iddia burada doğrulanamamıştır: [KAYNAK GEREKLİ].',
      atiflar: a('u-arz', 'i-arz', 'i-arz-red', 'k-arz', 'k-arz-cevap'),
    },
  ],
  hikmetBasligi: 'Hikmet: bu titizlik neyi korudu?',
  hikmetNotu: 'Yukarıda ayıklamanın delili vardı; burada âlimlerin bu titizlikte gördüğü faydalar yer alıyor.',
  hikmetler: [
    { baslik: 'Sözün sahibini korumak', metin: 'Abdullah b. Mübârek “İsnad dindendir; isnad olmasaydı dileyen dilediğini söylerdi” der. Zincir sormak, Hz. Peygamber\'e söylemediği bir sözü yüklemenin önüne set çeker.', atiflar: a('m-isnad') },
    { baslik: 'Karışık zamanda yolu kaybetmemek', metin: 'İbn Sîrin, insanların önceleri isnad sormadığını, fitne (iç karışıklık) çıkınca “Bize râvilerinizi söyleyin” demeye başladığını anlatır. Sorgulama ihtiyaçtan doğmuştur; bugün bir haberi paylaşmadan önce “Bunu kim söylemiş?” demek de aynı edeptir.', atiflar: a('m-fitne') },
    { baslik: 'Ne kadar bildiğini söylemek', metin: 'Dereceler, “kesin”, “güçlü ihtimal” ve “bilmiyoruz” arasındaki farkı korur. Serahsî, haberleri Kur\'an ve meşhur sünnetle karşılaştırmanın dini korumak olduğunu söyler; ona göre birçok yanlış akım, bu karşılaştırma bırakılınca ortaya çıkmıştır.', atiflar: a('n-derece', 'u-siyanet') },
  ],
  itirazlar: [
    {
      itiraz: 'Bütün bu sistem insan yargısına dayanıyor. Râviye “güvenilir” diyen de insan. Sahih denilen bir hadis de yanlış olabilir; o hâlde nasıl delil olur?',
      cevap: 'Bu sistem, insanın yanılabileceğini baştan hesaba katar. Râvinin iyi niyetiyle yetinmez; belleğini, zincirin kopuksuzluğunu, başka rivayetlerle uyumunu ve gizli kusurları da sorar. Sonunda haberin gücünü derecesiyle söyler.\n\nBu sınavdan geçen haberin doğru olma ihtimali ağır basar ve haber alınır. İbn Hacer\'in aktardığına göre âlimlerin çoğu böyle bir haberle amel etmeyi vacip sayar. Hz. Ömer de tek kişinin haberini kendi görüşünün önüne koymuştur. Kesinliğin arandığı yerde ise mütevâtir vardır; Serahsî\'ye göre gözle görmek gibi kesin bilgi verir.\n\nCevabın sınırı: Serahsî\'ye göre dürüst tek kişinin haberi amel için delildir ama kesin bilgi vermez, İbn Hacer\'e göre de sahihlik güçlü kanaate dayanır; tek tek hadislerde yanılma ihtimali bütünüyle kalkmaz.',
      atiflar: a('n-sahih', 'n-zan', 'n-ahad', 'u-hamel', 'u-mutevatir-ilim', 'u-vahid', 'n-derece'),
    },
    {
      itiraz: 'Hanefîler sahih hadisi “Kur\'an\'a aykırı” ya da “râvisi fakih değil” diyerek eliyor, işlerine gelince mürseli alıyor. Bu, mezhebe göre hadis seçmek değil mi?',
      cevap: 'Hanefîlerin cevabı, ölçülerin sonuca göre değil önceden belli olduğudur: Kur\'an ve meşhur sünnet temeldir, tek kişinin haberi onlara göre tartılır. Kahkaha örneği bunu gösterir. Orada kendi kıyasları tam tersini söylediği hâlde rivayete uymuşlardır.\n\nEleştiri eskidir ve âlimler onu birbirine açıkça yöneltmiştir. İbn Kudâme, Ebû Hanîfe\'nin zayıf bir kahkaha hadisiyle abdesti gerekli görüp, sahih saydığı deve eti hadisini bırakmasına şaşar. Aynı yerde Mâlik ve Şâfiî\'yi de başka bir hadis yüzünden eleştirir.\n\nCevabın sınırı: Ölçünün her uygulaması mezhep içinde de kabul görmüş değildir; örneğin Kerhî râvinin fakih olmasını şart koşmaz.',
      atiflar: a('u-olcu', 'hd-kahkaha', 'g-ibn-kudame', 'k-kerhi'),
    },
    {
      itiraz: 'Hadisi Kur\'an\'la karşılaştırmayı isteyen rivayetin kendisi zayıf. Zayıf bir hadisle sahih hadisleri elemek çelişki değil mi?',
      cevap: 'Hanefîlerin ölçüsü yalnız bu rivayete dayanmaz. Asıl gerekçe aklîdir: kesin olanla şüphe taşıyan çelişir ve ikisi birlikte alınamazsa kesin olan alınır. Kur\'an\'a aykırılığa bakmak yalnız Hanefîlerin işi de değildir. İbn Hacer, yoruma hiç yer bırakmayacak biçimde Kur\'an\'a aykırı olmayı uydurmanın işaretlerinden sayar.\n\nRivayetin kendisi hakkındaki eleştiri ise ciddidir: Şâfiî onu, zinciri kopuk ve râvisi bilinmeyen biri olduğu için kabul etmez. Ayrıntısı Derin bölümdedir.\n\nCevabın sınırı: Asıl ayrılık neyin gerçekten “aykırı” sayılacağındadır ve bu soru tek cevapla kapanmış değildir.',
      atiflar: a('u-kitap-neden', 'n-mevzu-karine', 'u-arz', 'i-arz', 'i-arz-red'),
    },
  ],
  gorusAyriligi: {
    metin: 'İki ağaç ana çizgiyi gösterir; her birinin içinde farklı sesler vardır. İbnü\'s-Salâh mürselin delil sayılmamasını hadis âlimlerinin çoğunluk görüşü olarak verir, Mâlik ile Ebû Hanîfe\'nin ve arkadaşlarının ise onu delil saydığını ekler. Durumu bilinmeyen (mestûr) râvide de İbn Hacer hemen ret ya da kabul yerine beklemeyi doğru bulur. Tek kişinin haberi konusunda ise Serahsî, bazı hadis âlimlerinin onunla kesin bilgi doğduğunu savunduğunu aktarır; kendisi farklı bölgelerin fıkıhçılarının görüşünü, yani amel edilip kesin bilgi doğmadığını esas alır.',
    atiflar: a('s-mursel', 's-mursel-2', 'n-mestur', 'u-vahid-yakin', 'u-vahid'),
  },
  gorusler: [
    { sahip: 'Şâfiî', gorus: 'Mürseli ancak destek bulursa kabul eder: başka bir yoldan gelmesi gibi. Serahsî, onun anlamdaki kopukluğu ayrıca aramadığını, zincirdeki görünen kopukluğa göre hüküm verdiğini söyler. Bu, karşı görüşteki bir âlimin değerlendirmesidir.', atiflar: a('n-mursel-gorus', 'u-mursel', 'u-safii') },
    { sahip: 'Îsâ b. Ebân', gorus: 'Haberin kıyasın önüne geçmesi için râvinin fıkıh bilgisini şart koşar. Kâdî Ebû Zeyd ve sonrakilerin çoğu onu izlemiştir. Sonraki dönem mürsellerinde ise râvinin ilmiyle tanınmış olmasını arar.', atiflar: a('k-isa', 'u-mursel-isa') },
    { sahip: 'Kerhî', gorus: 'Kur\'an\'a ve meşhur sünnete aykırı olmadıkça dürüst ve belleği sağlam her râvinin haberini kıyasın önüne koyar. Mürselde dönem ayırmaz. Buna karşılık herkesi ilgilendiren konuda tek kişinin haberini kabul etmez.', atiflar: a('k-kerhi', 'u-mursel-kerhi', 'k-belva') },
    { sahip: 'Cessâs (Ebû Bekir er-Râzî)', gorus: 'İlk üç neslin mürselini, güvenilmez kişilerden de aktardığı bilinmedikçe kabul eder. Sonrakilerde yalnız güvenilir kişilerden aktardığı bilinenin mürselini alır. Serahsî bunu en doğru görüş sayar.', atiflar: a('u-mursel-razi') },
    { sahip: 'Umûmü\'l-belvâ ölçüsüne karşı çıkanlar', gorus: 'Şâfiî ve hadis âlimleri, herkesi ilgilendiren konuda da senedi sahih olan haberi kabul eder. İtirazları güçlüdür: Namazda kahkaha gibi birçok hüküm de herkesi ilgilendirdiği hâlde yaygın biçimde aktarılmamıştır.', atiflar: a('k-belva', 'k-belva-itiraz') },
  ],
};

// ---------------------------------------------------------------- ÇIKTI
const NOT = '# Bu içerik İNCELEMEDEDİR. Kaynaklarıyla karşılaştırılıp onaylanmadan "durum: onayli" yapılmamalıdır.\n';
const kelime = konu.kisaCevap.split(/\s+/).length;
if (kelime > 80) throw new Error(`Özet ${kelime} kelime`);
console.log('Özet:', kelime, 'kelime');
const kullanilan = JSON.stringify(konu);
for (const id of Object.keys(hadisler)) if (!kullanilan.includes(id)) console.log('Kullanılmayan hadis:', id);
for (const x of gorselVeri.agaclar) for (const d of x.dallar) for (const t of d.turler) if (t.obur && !kullanilan.includes(`"id":"${t.obur.id}","ad"`)) throw new Error(t.obur.id);
const yoksa = (klasor, liste, not = '') =>
  Object.fromEntries(Object.entries(liste).map(([id, d]) => [`src/content/${klasor}/${id}.yaml`, not + yaz(d, 0) + '\n']).filter(([y]) => process.argv.includes('--yenile') || !existsSync(join(KOK, y))));
dosyalariYaz(KOK, {
  ...yoksa('kaynaklar', kaynaklar),
  ...yoksa('hadisler', hadisler, NOT),
  'src/content/konular/hadis-cesitleri.md': `---\n${NOT}${yaz(konu, 0)}\n---\n`,
});
