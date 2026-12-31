// Alıntıları indirilen sayfalardan ayıklar: kaynaklar.json ve hadisler.json. Başlangıç/bitiş işaretleri
// yalnız YER BULMAK içindir (harekesiz karşılaştırılır); alıntının kendisi sayfadan birebir kopyalanır.
import { readFileSync, writeFileSync } from 'node:fs';
import { duz, indir, shamela } from './al.mjs';
const HAREKE = /[\u064B-\u0652\u0670\u0640\u200b-\u200f\u202a-\u202e]/;
function esle(metin) {
  let s = ''; const yer = [];
  for (let i = 0; i < metin.length; i++) {
    let c = metin[i];
    if (HAREKE.test(c)) continue;
    if (/\s/.test(c)) { if (s.endsWith(' ')) continue; c = ' '; }
    if (/[أإآٱ]/.test(c)) c = 'ا';
    s += c; yer.push(i);
  }
  return { s, yer };
}
const cip = (m) => esle(m).s;
function kes(metin, bas, son) {
  const { s, yer } = esle(metin);
  const b = s.indexOf(cip(bas)); if (b < 0) throw new Error('Başlangıç yok: ' + bas);
  const e = s.indexOf(cip(son), b); if (e < 0) throw new Error('Bitiş yok: ' + son);
  let k = yer[e + cip(son).length - 1] + 1;
  while (k < metin.length && HAREKE.test(metin[k])) k++;
  return metin.slice(yer[b], k).replace(/⦗[^⦘]*⦘/g, ' ').replace(/\s*(\[[٠-٩]+\]|«[٠-٩]+»|\(\d+\))/g, '').replace(/\u200c/g, '').replace(/\s+/g, ' ').trim();
}
const S = [
  ['ibn-hisam-utbe-senet', 'ibn-hisam', 23833, 316, 'وحدثني يزيد بن زياد', 'حدثت أن عتبة بن ربيعة'],
  ['ibn-hisam-utbe', 'ibn-hisam', 23833, 316, 'إن كنت إنما تريد بما جئت به', 'ملكناك علينا'],
  ['ibn-hisam-toplu', 'ibn-hisam', 23833, 319, 'ما جئت بما جئتكم به', 'بيني وبينكم'],
  ['ibn-hisam-toplu-senet', 'ibn-hisam', 23833, 318, 'كما حدثني بعض أهل العلم', 'عن عبد الله بن عباس'],
  ['ibn-hisam-gunes', 'ibn-hisam', 23833, 289, 'يا عم، والله', 'ما تركته'],
  ['elbani-gunes', 'silsile-daife', 12762, 1275, 'وهذا إسناد ضعيف معضل', 'رقم (٩٢)'],
  ['ik-10-16', 'ibn-kesir', 8473, 2052, 'والدليل على أني لست', 'تغمصوني به'],
  ['ik-38-86', 'ibn-kesir', 8473, 3580, 'ما أسألكم على هذا البلاغ', 'الحياة الدنيا'],
  ['ik-17-79-teheccud', 'ibn-kesir', 8473, 2514, 'فإن التهجد: ما كان بعد نوم', 'لغة العرب'],
  ['ik-17-79', 'ibn-kesir', 8473, 2514, 'واختلف في معنى قوله', 'أحد قولي العلماء'],
  ['ik-bid', 'ibn-kesir', 8473, 3208, 'فإن البضع في كلام العرب', 'الثلاث إلى التسع'],
  ['ik-bedir', 'ibn-kesir', 8473, 3208, 'وقد كانت نصرة الروم', 'والسدي، وغيرهم'],
  ['ik-hudeybiye', 'ibn-kesir', 8473, 3209, 'بل كان نصرة الروم', 'وغيرهم'],
  ['ik-sevinc', 'ibn-kesir', 8473, 3209, 'لما انتصرت فارس على الروم', 'من المجوس'],
  ['ik-73', 'ibn-kesir', 8473, 2511, 'يخبر تعالى عن تأييد', 'وكيد الفجار'],
  ['tb-73', 'taberi', 7798, 10145, 'أخبر عن نبيه', 'الافتراء على الله'],
  ['tb-73-belirsiz', 'taberi', 7798, 10145, 'ولا بيان في الكتاب', 'أي ذلك كان'],
  ['tb-73-rivayet', 'taberi', 7798, 10144, 'إنك تأتى بشيء', 'وعصمه من ذلك'],
  ['tb-kiraat', 'taberi', 7798, 12544, 'فقرأته عامة قرأة الأمصار', 'فارس غلبت الروم'],
  ['tb-tercih', 'taberi', 7798, 12545, 'غلبت فارس الروم', 'فارس، ﴿في بضع سنين'],
  ['tb-diger-kiraat', 'taberi', 7798, 12557, 'والواجب على قراءة من قرأ', 'سيغلبهم المسلمون'],
  ['gz-ahval', 'el-munkiz', 9246, 71, 'فإن وقع لك الشك', 'بالتواتر والتسامع'],
  ['gz-asa', 'el-munkiz', 9246, 72, 'فمن هذا الطريق اطلب', 'سحر وتخييل'],
  ['gz-karine', 'el-munkiz', 9246, 72, 'فليكن مثل هذه الخوارق', 'في جملة نظرك'],
  ['rz-tarik', 'mealimu-usulid-din', 6372, 72, 'وأما في هذا الطريق', 'من عند الله تعالى'],
  ['rz-ustun', 'mealimu-usulid-din', 6372, 73, 'وهذه الطريقة عندي', 'الطريقة الأولى'],
  ['rz-nubuvvet', 'mealimu-usulid-din', 6372, 73, 'لا معنى للنبوة', 'القوة العملية'],
  ['rz-mucize', 'mealimu-usulid-din', 6372, 71, 'أنا في الطريق الأول', 'بالمعجزات'],
  ['it-iki-yol', 'serhul-isfahaniyye', 11248, 137, 'وإذا كان الكاذب إنما يأتي', 'كمن يأتيه الشيطان'],
  ['it-hatice', 'serhul-isfahaniyye', 11248, 138, 'فهو لم يخف من تعمد الكذب', 'ومحاسن الشيم والأعمال'],
  ['it-hirakl', 'serhul-isfahaniyye', 11248, 140, 'وهو يتورع أن يكذب على الناس', 'أولى وأحق'],
  ['it-sinama', 'serhul-isfahaniyye', 11248, 141, 'فإن سنة الله في الأنبياء', 'الشكر والصبر'],
  ['iyaz-zuhd', 'es-sifa', 1753, 148, 'وحسبك من تقلله منها', 'في نفقة عياله'],
];
const T = "Türkçe aktarım uret.mjs içindeki metindedir";
const kayitlar = [];
for (const [id, eser, kitap, sayfa, bas, son] of S) {
  const r = await shamela(kitap, sayfa);
  const c = /ج(\d+)/.exec(r.baslik)?.[1], s = /ص(\d+)/.exec(r.baslik)?.[1];
  try { kayitlar.push({ id, eser, cilt_sayfa: c ? `c. ${c}, s. ${s}` : `s. ${s}`, url: `https://shamela.ws/book/${kitap}/${sayfa}`, ozgun_metin: kes(r.metin, bas, son), dogrulama: 'sayfadan-kopyalandi', notlar: T }); }
  catch (h) { console.error('!!', id, h.message); process.exitCode = 1; }
}
const V = 'https://www.ellopos.net/Elpenor/vasilief/persian-wars-avars-slavs.asp', W = 'https://sourcebooks.web.fordham.edu/med/watt.asp';
const TES = 'https://doi.org/10.1515/islam-2018-0001', SIL = 'https://doi.org/10.1515/islam-2020-0002';
const pdf = (f) => readFileSync(new URL(`./indirilen/${f}.txt`, import.meta.url), 'utf8').replace(/-\s*\n\s*/g, '').replace(/[^\x20-\x7e\n]/g, '').replace(/\s+/g, ' ');
const E = [
  ['watt-samimi', 'watt-prophet-statesman', 's. 229 vd.', W, 'Only a profound belief in himself and his mission explains Muhammad\'s readiness to endure hardship and persecution during the Meccan period'],
  ['watt-yanilma', 'watt-prophet-statesman', 's. 229 vd.', W, 'If in some respects he was mistaken, his mistakes were not due to deliberate Iying or imposture'],
  ['vas-614', 'vasiliev-byzantine', '“The Persian wars…” bölümü, 1. sayfa', V, 'in the year 614 began the siege of Jerusalem'],
  ['vas-misir', 'vasiliev-byzantine', 'aynı bölüm, 2. sayfa', V + '?pg=2', 'Alexandria fell, probably in the year 618 or 619'],
  ['vas-622', 'vasiliev-byzantine', 'aynı bölüm, 3. sayfa', V + '?pg=3', 'In the spring of 622 Heraclius crossed to Asia Minor'],
  ['vas-627', 'vasiliev-byzantine', 'aynı bölüm, 5. sayfa', V + '?pg=5', 'at the end of 627 Heraclius completely routed the Persians'],
  ['tesei-tahmin', 'tesei-2018', 's. 18', TES, 'correctly guessed by either divine inspiration or chance the future outcome of the conflict', 'tesei'],
  ['tesei-sonradan', 'tesei-2018', 's. 18', TES, 'the prophecy on the Rm should be taken as a vaticinium ex eventu', 'tesei'],
  ['tesei-okuyus', 'tesei-2018', 's. 26', TES, 'should be considered the original reading', 'tesei'],
  ['silverstein-temkin', 'silverstein-2020', 's. 42', SIL, 'our interpretations of Q 30:25 are necessarily speculative and tentative', 'silverstein'],
];
const DUZELT = { 'tesei-tahmin': (a) => a.replace('guessed by', 'guessed – by').replace('chance the', 'chance – the'), 'tesei-sonradan': (a) => a.replace('Rm', 'Rūm'), 'silverstein-temkin': (a) => a.replace('30:25', '30:2–5') };
for (const [id, eser, yer, url, alinti, f] of E) {
  const m = f ? pdf(f) : duz(await indir(url)).replace(/\s+/g, ' ');
  if (!m.includes(alinti)) { console.error('!! sayfada yok', id); process.exitCode = 1; }
  kayitlar.push({ id, eser, cilt_sayfa: yer, url, ozgun_metin: (DUZELT[id] ?? ((x) => x))(alinti).replace('Iying', 'lying'), dil: 'en', dogrulama: f ? 'yazarın nüshasının PDF metninden (almuslih.org); PDF’in düşürdüğü işaretler (ū, –) onarıldı' : 'sayfadan-kopyalandi', notlar: T });
}
writeFileSync(new URL('./kaynaklar.json', import.meta.url), JSON.stringify({ konu: 'peygamberligin-delilleri', tarih: '2026-12-31', kayitlar, bulunamayanlar: ['TDV İslâm Ansiklopedisi (403), sunnah.com (403), Britannica (403), Encyclopaedia Iranica (403) açılamadı; kullanılmadı.', 'Utbe teklifinin Buhârî/Müslim’de bir karşılığı aranmadı; yalnız İbn Hişâm’daki kopuk senet görüldü.'] }, null, 1));
for (const k of kayitlar) console.log(k.id, '|', k.cilt_sayfa, '|', k.ozgun_metin.replace(/[\u064B-\u0652]/g, '').slice(0, 330));

// Hadisler: [kimlik, kitap, sayfa, numara, râvi, [[baş, son], …], Türkçe anlam aktarımı]
const H = [
  ['hirakl-ebu-sufyan-buhari-7', 1681, 16, '7', 'Ebû Süfyân’dan İbn Abbas', [['أن هرقل أرسل إليه', 'وكفار قريش'], ['فهل كنتم تتهمونه بالكذب', 'قلت: لا. قال: فهل يغدر؟ قلت: لا'], ['وسألتك هل كنتم تتهمونه', 'ويكذب على الله']], 'Ebû Süfyân anlatıyor: Kureyş kâfirleriyle Resûlullah arasında anlaşma varken Herakleios beni çağırttı. […] “Bu sözü söylemeden önce onu yalanla suçlar mıydınız?” diye sordu. “Hayır” dedim. “Sözünden döner mi?” dedi. “Hayır” dedim. […] Sonra şunu söyledi: “Onu daha önce yalanla suçlayıp suçlamadığınızı sordum, hayır dedin. Bundan anladım ki insanlara yalan söylemekten uzak duran biri, Allah adına yalan söylemez.”'],
  ['hatice-teselli-buhari-3', 1681, 12, '3', 'Hz. Âişe', [['فرجع بها رسول الله', 'نوائب الحق']], 'Resûlullah ilk vahiyden sonra yüreği titreyerek döndü. Hatice’nin yanına girdi ve “Beni örtün, beni örtün” dedi. Korkusu geçinceye kadar üzerini örttüler. Olanı Hatice’ye anlattı ve “Kendim için korktum” dedi. Hatice dedi ki: “Hayır! Allah’a yemin olsun, Allah seni asla utandırmaz. Sen akrabanı gözetirsin, yükü ağır olanı taşırsın, yoksula verirsin, misafiri ağırlarsın, haklı işlerde insanların yardımına koşarsın.”'],
  ['safa-tepesi-buhari-4770', 1681, 7043, '4770', 'İbn Abbas', [['لما نزلت', 'وما كسب﴾']], '“En yakın akrabanı uyar” ayeti inince Peygamber Safâ’ya çıktı ve Kureyş’in kollarına tek tek seslendi. Toplandılar; gelemeyen birini yolladı. “Şu vadide size baskın yapmak isteyen atlılar var desem bana inanır mısınız?” diye sordu. “Evet, senden doğruluktan başka bir şey görmedik” dediler. “Öyleyse ben, şiddetli bir azaptan önce sizi uyarıyorum” dedi. Ebû Leheb “Yazıklar olsun sana, bizi bunun için mi topladın?” dedi. Bunun üzerine Tebbet sûresi indi.'],
  ['ukbe-kabe-buhari-3856', 1681, 5833, '3856', 'Abdullah b. Amr b. Âs', [['أخبرني بأشد شيء', 'الآية']], 'Urve, “Müşriklerin Peygamber’e yaptığı en ağır şeyi bana anlat” dedi. Abdullah b. Amr şöyle dedi: Peygamber Kâbe’nin Hicr bölümünde namaz kılıyordu. Ukbe b. Ebû Muayt geldi, giysisini onun boynuna doladı ve şiddetle boğmaya başladı. Ebû Bekir gelip Ukbe’yi omzundan tuttu, onu Peygamber’den uzaklaştırdı ve “Rabbim Allah’tır dediği için bir adamı öldürecek misiniz?” dedi.'],
  ['akabe-gunu-buhari-3231', 1681, 5079, '3231', 'Hz. Âişe', [['هل أتى عليك يوم', 'لا يشرك به شيئا']], 'Hz. Âişe, “Uhud gününden daha ağır bir gün yaşadın mı?” diye sordu. Peygamber şöyle dedi: “Kavminden çok şey çektim. En ağırı Akabe günüydü. İbn Abdi Yâlîl’e başvurdum, istediğim cevabı vermedi. Üzgün bir hâlde yürüdüm; Karnüsseâlib’e varınca kendime geldim.” Orada Cebrâil’in, dağlar meleğinin emrine verildiğini bildirdiğini anlattı. Melek “İstersen şu iki dağı üzerlerine kapatayım” dedi. Peygamber şu cevabı verdi: “Hayır. Allah’ın onların soyundan yalnız kendisine kulluk eden ve O’na hiçbir şeyi ortak koşmayan insanlar çıkarmasını umarım.”'],
  ['vefatta-biraktigi-buhari-2739', 1681, 4335, '2739', 'Amr b. Hâris', [['ما ترك رسول الله', 'جعلها صدقة']], 'Resûlullah vefat ettiğinde geriye ne gümüş para, ne altın para, ne erkek köle, ne câriye, ne de başka bir şey bıraktı. Yalnız beyaz katırı, silahı ve sadaka yaptığı bir arazi vardı.'],
  ['zirh-rehin-buhari-2916', 1681, 4626, '2916', 'Hz. Âişe', [['توفي رسول الله', 'من شعير']], 'Resûlullah vefat ettiğinde zırhı, otuz ölçek (sâ‘) arpa karşılığında bir Yahudi’de rehindi.'],
  ['beni-nadir-geliri-buhari-2904', 1681, 4606, '2904', 'Hz. Ömer', [['كانت أموال بني النضير', 'في سبيل الله']], 'Nadîroğulları’nın malları, Müslümanların at ve deve koşturmadan elde ettiği, Allah’ın Resûlüne verdiği mallardandı; Resûlullah’a aitti. O bundan ailesinin bir yıllık geçimini ayırır, kalanını Allah yolunda hazırlık olsun diye silaha ve ata harcardı.'],
  ['hasir-izi-buhari-4913', 1681, 7281, '4913', 'Hz. Ömer', [['وإنه لعلى حصير', 'حشوها ليف'], ['فرأيت أثر الحصير', 'ولنا الآخرة']], 'Hz. Ömer anlatıyor: Resûlullah bir hasırın üzerindeydi; hasırla arasında hiçbir şey yoktu. Başının altında içi lif dolu deri bir yastık vardı. […] Hasırın böğründe bıraktığı izi görünce ağladım. “Neden ağlıyorsun?” dedi. “Ey Allah’ın Resûlü, Kisrâ ile Kayser neler içinde yaşıyor, sen ise Allah’ın elçisisin” dedim. “Dünya onların, ahiret bizim olsun istemez misin?” dedi.'],
  ['sukreden-kul-buhari-4837', 1681, 7155, '4837', 'Hz. Âişe', [['كان يقوم من الليل', 'ثم ركع']], 'Allah’ın Peygamberi geceleyin ayakları çatlayıncaya kadar namaz kılardı. Hz. Âişe, “Ey Allah’ın Resûlü, Allah senin geçmiş ve gelecek günahını bağışlamışken bunu neden yapıyorsun?” dedi. “Şükreden bir kul olmayı istemeyeyim mi?” dedi. Kilosu artınca oturarak kıldı; rükûa varacağı zaman kalkar, biraz okur, sonra rükûa giderdi.'],
  ['gunes-tutulmasi-buhari-1060', 1681, 1729, '1060', 'Mugīre b. Şu‘be', [['انكسفت الشمس يوم مات', 'حتى ينجلي']], 'İbrâhim’in öldüğü gün güneş tutuldu. İnsanlar “İbrâhim öldüğü için tutuldu” dediler. Resûlullah şöyle dedi: “Güneş ve ay, Allah’ın ayetlerinden iki ayettir. Kimsenin ölümü ya da hayatı için tutulmazlar. Onları böyle görünce açılıncaya kadar Allah’a dua edin ve namaz kılın.”'],
  ['rum-ibn-abbas-tirmizi-3193', 7895, 5451, '3193', 'İbn Abbas', [['كان المشركون يحبون', 'ثم ظهرت الروم بعد']], 'Müşrikler Farsların Rumları yenmesini isterdi, çünkü ikisi de putperestti. Müslümanlar ise Rumların yenmesini isterdi, çünkü onlar Ehl-i kitaptı. Bunu Ebû Bekir’e söylediler; o da Resûlullah’a aktardı. Resûlullah “Onlar yenecekler” dedi. Ebû Bekir bunu müşriklere söyleyince “Aramızda bir süre belirle; biz haklı çıkarsak bize şu, siz haklı çıkarsanız size şu olsun” dediler. Beş yıl dedi, Rumlar o sürede yenemedi. Durumu Peygamber’e anlatınca “Süreyi 10’un altına kadar uzatsaydın ya” dedi (râvi “on” kelimesini tahminle ekler). Saîd der ki: Bıd‘, 10’dan azdır. Sonra Rumlar yendi.'],
  ['rum-niyar-tirmizi-3194', 7895, 5452, '3194', 'Niyâr b. Mükrem el-Eslemî', [['فكانت فارس يوم نزلت', 'ناس كثير']], 'Bu ayet indiği gün Farslar Rumlara üstündü. Müslümanlar Rumların üstün gelmesini isterdi, çünkü ikisi de kitap ehliydi. Kureyş ise Farsların üstün gelmesini isterdi, çünkü ikisi de ne kitap ehliydi ne de dirilişe inanırdı. Ayet inince Ebû Bekir çıkıp Mekke’nin her yanında bu ayetleri yüksek sesle okudu. Kureyş’ten bazıları “Arkadaşın Rumların Farsları birkaç yıl içinde yeneceğini söylüyor. Bahse girelim mi?” dedi. O da “Olur” dedi; bahis henüz yasaklanmamıştı. “Bıd‘ üç ile dokuz yıl arasıdır; ortada bir süre belirle” dediler ve altı yılda anlaştılar. Altı yıl geçti, Rumlar yenemedi; müşrikler ortaya konanı aldı. Yedinci yıl girince Rumlar Farsları yendi. Müslümanlar Ebû Bekir’i altı yıl dediği için kınadı, çünkü ayet “birkaç yıl içinde” diyordu. O sırada çok kişi Müslüman oldu.'],
];
const h = [];
for (const [id, kitap, sayfa, numara, ravi, parcalar, tr] of H) {
  const r = await shamela(kitap, sayfa);
  try { h.push({ id, kitap, numara, numaralandirma: kitap === 1681 ? 'Sultâniyye baskısının Shamela nüshasındaki numara' : 'Beşşâr Avvâd Ma‘rûf neşrindeki numara (Shamela)', bolum: r.baslik.split(' - ')[3]?.trim(), ravi, url: `https://shamela.ws/book/${kitap}/${sayfa}`, ozgun_metin: parcalar.map(([a, b]) => kes(r.metin, a, b)).join(' […] '), turkce_aktarim: tr, dogrulama: 'sayfadan-kopyalandi' }); }
  catch (x) { console.error('!!', id, x.message); process.exitCode = 1; }
}
writeFileSync(new URL('./hadisler.json', import.meta.url), JSON.stringify({ konu: 'peygamberligin-delilleri', kayitlar: h }, null, 1));
for (const k of h) console.log(k.id, '|', k.bolum, '|', k.ozgun_metin.replace(/[\u064B-\u0652]/g, '').slice(0, 1200));
