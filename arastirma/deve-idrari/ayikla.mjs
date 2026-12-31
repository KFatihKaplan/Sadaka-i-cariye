// Alıntıları indirilen sayfalardan ayıklar. Buradaki harekesiz ipuçları yalnız yer bulmak içindir;
// JSON'a yazılan özgün metin sayfadan birebir kopyalanır. Çalıştır: node arastirma/deve-idrari/ayikla.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { metin, sayfa, yer } from './shamela.mjs';
const B = dirname(fileURLToPath(import.meta.url));
const HAREKE = /[\u064B-\u065F\u0670\u0640]/;
/** ipucu "baş…son": başın ilk geçtiği yerden sonun bittiği yere kadar kopyalar. */
function kes(t, ipucu, ad) {
  let sade = ''; const h = [];
  for (let i = 0; i < t.length; i++) if (!HAREKE.test(t[i])) { sade += /\s/.test(t[i]) ? ' ' : t[i]; h.push(i); }
  const [bas, son] = ipucu.split('…');
  const a = sade.indexOf(bas); if (a < 0) throw new Error(`${ad}: baş bulunamadı: ${bas}`);
  const s = sade.indexOf(son ?? bas, a); if (s < 0) throw new Error(`${ad}: son bulunamadı: ${son}`);
  let b = h[s + (son ?? bas).length - 1] + 1; while (b < t.length && HAREKE.test(t[b])) b++;
  return t.slice(h[a], b).replace(/\s*\[[٠-٩]+\]/g, '').replace(/\s+/g, ' ');
}
const bugun = '2026-12-31';
const al = async (id, eser, sh, ipuclari, tr, ek = {}) => {
  const [k, s] = sh.split('/'); const html = await sayfa(k, s); const [c, p] = yer(html); const t = metin(html);
  return { id, eser, cilt_sayfa: `c. ${c}, s. ${p}`, url: `https://shamela.ws/book/${sh}`, ozgun_metin: ipuclari.map((i) => kes(t, i, id)).join(' […] '), turkce_aktarim: tr, dogrulama: `Sayfadan araçla kopyalandı (${bugun}).`, notlar: '', ...ek };
};
const hadis = (numara, ravi, bolum) => ({ numara, ravi, bolum });
const hadisler = [
  await al('ureyneliler-buhari-233', 'buhari', '1681/407', ['قدم أناس…وحاربوا الله ورسوله.'], 'Ukl veya Ureyne kabilesinden bazı kimseler (Medine\'ye) geldiler; Medine\'nin havası onlara yaramadı. Hz. Peygamber onlara sağmal develerin yanına gitmelerini, develerin idrarlarından ve sütlerinden içmelerini emretti. Gittiler. Sağlıklarına kavuşunca Peygamber\'in çobanını öldürüp develeri sürüp götürdüler. Haber günün başında geldi; peşlerinden adam gönderildi, gün yükselince getirildiler. Emri üzerine elleri ve ayakları kesildi, gözlerine mil çekildi, Harre\'ye (taşlık alana) bırakıldılar; su istiyorlar, onlara su verilmiyordu. Ebû Kılâbe dedi ki: Bunlar çaldılar, öldürdüler, imanlarından sonra küfre döndüler, Allah\'a ve Resûlü\'ne savaş açtılar.', hadis('233', 'Enes b. Mâlik', 'باب أبوال الإبل والدواب والغنم ومرابضها')),
  await al('ureyneliler-sut-istedi-buhari-3018', 'buhari', '1681/4785', ['أن رهطا من عكل…حتى صحوا وسمنوا'], 'Ukl kabilesinden sekiz kişilik bir grup Hz. Peygamber\'e geldi. Medine\'nin havası onlara yaramadı. “Ey Allah\'ın Resûlü, bize süt bul” dediler. “Size develerin yanına gitmenizden başka bir çare bulamıyorum” buyurdu. Gittiler; sağlıklarına kavuşup kilo alıncaya kadar develerin idrarlarından ve sütlerinden içtiler. […]', hadis('3018', 'Enes b. Mâlik', 'باب إذا حرق المشرك المسلم هل يحرق')),
  await al('ureyneliler-yalniz-sut-buhari-5685', 'buhari', '1681/8508', ['أن ناسا كان بهم سقم…اشربوا ألبانها'], 'Hasta olan bazı kimseler, “Ey Allah\'ın Resûlü, bizi barındır, bize yiyecek ver” dediler. İyileşince, “Medine\'nin havası ağır” dediler. Hz. Peygamber onları Harre\'de, kendisine ait develerin yanına yerleştirdi ve “Bunların sütlerinden için” buyurdu. […]', hadis('5685', 'Enes b. Mâlik', 'باب الدواء بألبان الإبل')),
  await al('ureyneliler-goz-kisas-muslim-1671', 'muslim', '1727/4300', ['إنما سمل النبي…أعين الرعاء'], 'Hz. Peygamber onların gözlerine mil çektirdi; çünkü onlar da çobanların gözlerine mil çekmişlerdi.', hadis('1671', 'Enes b. Mâlik', 'باب حكم المحاربين والمرتدين')),
  await al('zuhri-buhari-5781', 'buhari', '1681/8650', ['قد كان المسلمون…بذلك بأسا'], 'Müslümanlar bunlarla tedavi olur, bunda bir sakınca görmezlerdi.', { ...hadis('5781', 'İbn Şihâb ez-Zührî', ''), notlar: 'Tâbiîn âlimi Zührî\'nin sözü; soruda eşek sütü, yırtıcı hayvan ödü ve deve idrarı birlikte geçer.' }),
  await al('col-insani-buhari-5727', 'buhari', '1681/8569', ['أن ناسا أو رجالا…من ألبانها وأبوالها'], '“Biz sütle geçinen insanlardık, ekin insanı değildik.”', hadis('5727', 'Enes b. Mâlik', '')),
  await al('katade-buhari-5686', 'buhari', '1681/8510', ['عن قتادة…من ألبانها وأبوالها'], 'Katâde rivayetinde de süt ve idrar birlikte geçer.', hadis('5686', 'Enes b. Mâlik', '')),
];
hadisler.push(await al('zerebe-ahmed-2677', 'ahmed', '25794/1926', ['إن في أبوال…بطونهم'], 'Deve idrarlarında ve sütlerinde, midesi bozulmuş olanlar için şifa vardır.', hadis('2677', 'İbn Abbas')));
// Bölüm (bab) başlıkları da sayfadan kopyalanır.
for (const h of hadisler) delete h.bolum;
const bab = async (id, sh, ipucu) => { const [k, s] = sh.split('/'); hadisler.find((h) => h.id === id).bolum = kes(metin(await sayfa(k, s)), ipucu, id); };
await bab('ureyneliler-buhari-233', '1681/406', 'باب أبوال…ومرابضها');
await bab('ureyneliler-sut-istedi-buhari-3018', '1681/4784', 'باب…يحرق');
await bab('ureyneliler-yalniz-sut-buhari-5685', '1681/8507', 'باب…الإبل');
await bab('ureyneliler-goz-kisas-muslim-1671', '1727/4293', 'باب…والمرتدين');
const fikih = [
  await al('ibn-hacer-aclik-ve-humma', 'fethul-bari', '1673/823', ['والظاهر أنهم قدموا…والجهد من الجوع', 'وأما الوخم الذي شكوا…حمى المدينة'], 'Hastalıkları şiddetli zayıflık ve açlık bitkinliği; sonra şikâyet ettikleri ise Medine hummasıdır.'),
  await al('ibn-hacer-hicri-alti', 'fethul-bari', '1673/823', ['وذكر ابن إسحاق في المغازي…سنة ست'], 'İbn İshak gelişlerini hicrî 6. yıldaki Zûkarad gazvesinden sonraya koyar.'),
  await al('ibn-hacer-taharet-gorusleri', 'fethul-bari', '1673/824', ['وأما شربهم البول…مأكول اللحم وغيره'], 'İdrarın temiz olduğunu söyleyenler ve necis sayanlar.'),
  await al('ibnul-munzir-ilac-adeti', 'fethul-bari', '1673/824', ['ومن زعم أن هذا خاص…دليل على طهارتها'], 'İbnü\'l-Münzir: bunun o kişilere özel olduğunu söyleyen isabet etmemiştir; eskiden beri deve idrarı ilaçlarda kullanılır.'),
  await al('ibn-hacer-alisilan-tedavi', 'fethul-bari', '1673/827', ['وفيه مشروعية الطب…بما اعتاده'], 'Her beden alışık olduğu şeyle tedavi edilir.'),
  await al('ibn-hacer-ceza-nesih', 'fethul-bari', '1673/827', ['وذهب آخرون إلى…كل مثلة', 'وروى قتادة عن ابن سيرين…تنزل الحدود'], 'Bir görüşe göre bu ceza hadler inmeden önceydi ve müsle yasağıyla neshedildi.'),
  await al('ibn-hacer-ceza-kisas', 'fethul-bari', '1673/826', ['ومال جماعة منهم ابن الجوزي…سبيل القصاص'], 'İbnü\'l-Cevzî ve bir grup cezayı kısas saydı.'),
  await al('nevevi-ceza-ihtilaf', 'serhu-sahihi-muslim', '1711/2496', ['قال القاضي عياض رضي الله عنه واختلف…بالرعاة مثل ذلك'], 'Kādî İyâz: kimine göre neshedilmiştir, kimine göre edilmemiştir ve kısastır.'),
  await al('kasani-ihtilaf', 'bedaius-sanai', '8183/60', ['واختلف في بول ما يؤكل…وقال محمد طاهر', 'وقوله تعالى ﴿ويحرم…تستخبثه'], 'Ebû Hanîfe ve Ebû Yûsuf\'a göre necis, Muhammed\'e göre temiz.'),
  await al('kasani-katade', 'bedaius-sanai', '8183/60', ['وأما الحديث فقد ذكر قتادة…دون أبوالها'], 'Kâsânî, Katâde\'nin yalnız sütü zikrettiğini söyler.'),
  await al('kasani-ebu-hanife-tedavi', 'bedaius-sanai', '8183/61', ['وعند أبي حنيفة لا يباح…فيه على الخصوص'], 'Ebû Hanîfe\'ye göre şifası kesin bilinmeyen haramla tedavi caiz değildir; hadis o kişilere özgüdür.'),
  await al('ibn-abidin-tedavi', 'reddul-muhtar', '21613/205', ['وأما عند أبي يوسف…وقولهم ليس بحجة'], 'Ebû Yûsuf tedavi için caiz görür; Ebû Hanîfe Peygamber\'in şifayı vahiyle bildiğini söyler.'),
  await al('muderris-maliki', 'el-mudevvene', '587/16', ['ولا بأس ببول…والبقر'], 'Eti yenen hayvanın idrarında sakınca yoktur.'),
  await al('ibn-rusd-ihtilaf', 'bidayetul-muctehid', '21739/79', ['وسبب اختلافهم شيئان…أعطان الإبل'], 'Görüş ayrılığının sebepleri.'),
  await al('ibn-kudame-tahir', 'el-mugni', '8463/513', ['وبول ما يؤكل لحمه وروثه طاهر. وهذا…ومالك'], 'Eti yenen hayvanın idrarı temizdir.'),
  await al('ibn-kudame-delil', 'el-mugni', '8463/514', ['ولنا، «أن النبي…أرادوا الصلاة'], 'Necis olanı içmek mubah olmazdı; ağızlarını yıkamaları emredilirdi.'),
  await al('ibn-kudame-ahmed-necis', 'el-mugni', '8463/514', ['وعن أحمد: أن ذلك نجس'], 'Ahmed b. Hanbel\'den necis olduğu görüşü de nakledilir.'),
  await al('nevevi-necis', 'el-mecmu', '2186/1077', ['والمشهور من مذهبنا…بنجاستهما', 'واحتج أصحابنا بقول…تستخبث هذا', 'والجواب عن حديث أنس…سوى الخمر'], 'Şâfiî mezhebinde meşhur olan necis olduğudur; hadis tedavi içindir.'),
  await al('nevevi-temizi-yoksa', 'el-mecmu', '2186/4515', ['قال أصحابنا وإنما يجوز التداوي…بلا خلاف وعليه'], 'Yerini tutacak temiz bir şey varsa caiz değildir.'),
  await al('nevevi-hekim-sarti', 'el-mecmu', '2186/4516', ['قال أصحابنا وإنما يجوز ذلك…مسلم عدل'], 'Hekim bilgisi şarttır.'),
  await al('ibn-kayyim-istiska', 'zadul-mead', '21713/1554', ['ولما كانت الأدوية المحتاج…النافعة للاستسقاء'], 'Deve sütü ve idrarındaki etkiler ve otladığı bitkiler.'),
  await al('ibn-sina-kanun', 'zadul-mead', '21713/1555', ['قال صاحب " القانون…وهو النجيب، انتهى'], 'İbn Sînâ\'dan nakil.'),
  await al('ibn-kayyim-vahiy', 'zadul-mead', '21713/1544', ['وليس طبه…وكمال العقل'], 'Peygamber\'in tıbbı kesindir, vahiyden gelir.'),
  await al('ibn-haldun-adet', 'mukaddime-ibn-haldun', '12320/649', ['والطب المنقول…عاديا للعرب', 'فإنه صلى الله عليه وسلم إنما بعث…من العاديات'], 'Rivayetlerdeki tıp vahiy değil, Arapların âdetidir.'),
];
const cozMetin = (f) => readFileSync(join(B, 'indirilen', f), 'utf8').replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&ndash;/g, '–').replace(/&rsquo;/g, '’').replace(/\s+/g, ' ');
const web = (id, eser, f, url, yerAdi, ipuclari, tr, notlar = '') => ({ id, eser, cilt_sayfa: yerAdi, url, ozgun_metin: ipuclari.map((i) => kes(cozMetin(f), i, id)).join(' […] '), turkce_aktarim: tr, dogrulama: `Sayfadan araçla kopyalandı (${bugun}).`, notlar });
const DON = 'https://www.who.int/emergencies/disease-outbreak-news/item/';
const EMHJ = 'https://www.emro.who.int/emhj-volume-29-2023/volume-29-issue-8/use-of-camel-urine-is-of-no-benefit-to-cancer-patients-observational-study-and-literature-review.html';
const FS = 'https://www.who.int/news-room/fact-sheets/detail/middle-east-respiratory-syndrome-coronavirus-(mers-cov)';
const saglik = [
  web('dso-herkes-aralik-2025', 'dso-mers-salgin-haberi-2025', 'don591.html', DON + '2025-DON591', '24 Aralık 2025, tavsiye bölümü', ['people should avoid drinking raw…properly cooked.'], 'İnsanlar çiğ deve sütü ve deve idrarı içmekten kaçınmalıdır.'),
  web('dso-risk-grubu', 'dso-mers-bilgi-notu', 'who.html', FS, '24 Aralık 2026 sürümü, “Treatment and prevention”', ['Individuals at greater risk…properly cooked.'], 'Ağır hastalık riski yüksek olanlar kaçınmalıdır.'),
  web('dso-bulasma', 'dso-mers-bilgi-notu', 'who.html', FS, '24 Aralık 2026 sürümü, “Transmission”', ['Human infection occurs…milk and urine).'], 'Dolaylı bulaşma “muhtemel” diye anlatılır.'),
  web('dso-tedavi-yok-olum', 'dso-mers-bilgi-notu', 'who.html', FS, '24 Aralık 2026 sürümü, “Key facts”', ['Approximately 37%…licensed for MERS'], 'Bildirilen vakaların yaklaşık %37\'si öldü; oran olduğundan yüksek olabilir.'),
  web('emhj-sonuc', 'emhj-deve-idrari-2023', 'emhj.html', EMHJ, '29(8): 657-663, özet', ['No clinical benefit was observed…developed brucellosis.', 'Camel urine had no clinical benefits…to support it.'], '20 kanser hastasında klinik yarar görülmedi, ikisinde bruselloz gelişti.', 'Küçük, kontrol grubu olmayan gözlem çalışması.'),
  web('emhj-laboratuvar', 'emhj-deve-idrari-2023', 'emhj.html', EMHJ, '29(8): 657-663, tartışma', ['None of the basic scientific studies…actual patients.'], 'Laboratuvar çalışmaları tıpta kullanım için yeterli kanıt değildir.'),
  web('farag-idrarda-bulunmadi', 'farag-mers-idrar-2019', 'eur.html', 'https://repub.eur.nl/pub/118136', '66(5): 437-438, başlık', ['Failure to detect…dromedary camels'], 'Doğal yolla enfekte develerin idrarında MERS-CoV RNA\'sı saptanamadı.', 'Yalnız künye sayfası açılabildi; tam metin okunamadı.'),
];
const bulunamayanlar = [
  'Diyanet / Din İşleri Yüksek Kurulu\'nun deve idrarı hakkında bir kararı: aramada bulunamadı.',
  'el-Kānûn fi\'t-tıb metninin kendisi: açılamadı; İbn Sînâ\'nın sözü İbn Kayyim\'in naklinden verildi.',
  'Farag ve ark. 2019 tam metni: erişilemedi, yalnız başlığa dayanıldı.',
  'sunnah.com ve TDV İslâm Ansiklopedisi otomatik erişimi engelledi; hadisler shamela.ws\'den alındı.',
];
for (const [ad, kayitlar] of Object.entries({ hadisler, fikih, saglik })) writeFileSync(join(B, `${ad}.json`), JSON.stringify({ kayitlar, ...(ad === 'saglik' && { bulunamayanlar }) }, null, 2) + '\n');
console.log(hadisler.length, fikih.length, saglik.length);
if (process.argv.includes('--goster')) for (const k of [...hadisler, ...fikih, ...saglik]) console.log(k.id, '|', k.cilt_sayfa, '|', k.ozgun_metin.replace(/[\u064B-\u065F]/g, ''));
