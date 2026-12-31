// Alıntıları indirilen sayfalardan keser; Arapça elle yazılmaz (arama anahtarları harekesizdir, kesilen metin sayfadandır).
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { shamela } from './al.mjs';
import { duz } from './duz.mjs';
const B = dirname(fileURLToPath(import.meta.url));
const SIL = /[\u064B-\u065F\u0670\u0640]/;
function kes(metin, bas, son) {
  const h = []; let y = '';
  const t = metin.replace(/\s+/g, ' ').replace(/[‘’]/g, '’');
  for (let i = 0; i < t.length; i++) if (!SIL.test(t[i])) { h.push(i); y += t[i].replace(/[أإآٱ]/, 'ا').replace('ى', 'ي'); }
  const n = (s) => s.replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/[‘’]/g, '’');
  const a = y.indexOf(n(bas)); if (a < 0) throw new Error('baş yok: ' + bas);
  const b = y.indexOf(n(son), a); if (b < 0) throw new Error('son yok: ' + son);
  let e = h[b + n(son).length - 1] + 1; while (e < t.length && SIL.test(t[e])) e++;
  return t.slice(h[a], e).trim();
}
const S = async (k, p, ...parca) => { const m = (await shamela(k, p)).metin; const c = []; for (let i = 0; i < parca.length; i += 2) c.push(kes(m, parca[i], parca[i + 1])); return c.join(' […] '); };
const T = (dosya, a, b) => { const h = readFileSync(join(B, 'indirilen', dosya), 'utf8'); return kes(dosya.endsWith('.html') ? duz(h) : h, a, b); };
const G = 'sayfadan betikle kopyalandı', sh = (k, p) => `https://shamela.ws/book/${k}/${p}`;
const F = 'https://kurul.diyanet.gov.tr/tr/fetva/';
const KIT = 'https://webdosya.diyanet.gov.tr/ramazan/UserFiles/00000000-0000-0000-0000-000000000000/2017/5/26/0de9ef51-1b0a-4602-bfda-ef68727b299b.pdf';
const HI = 'https://webdosya.diyanet.gov.tr/ramazan/UserFiles/00000000-0000-0000-0000-000000000000/2025/2/21/48cbe41d-2e3e-41cb-898d-ce5e581f6e1f.pdf';
const alinti = [
  // el-Hidâye
  ['hid-farz', 'el-hidaye', 'c. 1, s. 95', 11820, 133, 'الزكاة واجبة على الحر', 'وعليه إجماع الأمة'],
  ['hid-havl', 'el-hidaye', 'c. 1, s. 95', 11820, 133, 'ولا بد من الحول', 'حتى يحول عليه الحول'],
  ['hid-borc', 'el-hidaye', 'c. 1, s. 95', 11820, 133, 'ومن كان عليه دين يحيط', 'فلا زكاة عليه', 'وإن كان ماله أكثر من دينه', 'لفراغه عن الحاجة'],
  ['hid-havaic', 'el-hidaye', 'c. 1, s. 96', 11820, 134, 'وليس في دور السكنى', 'وآلات المحترفين لما قلنا'],
  ['hid-alacak', 'el-hidaye', 'c. 1, s. 96', 11820, 134, 'ولو كان الدين على مقر مليء', 'بواسطة التحصيل'],
  ['hid-niyet', 'el-hidaye', 'c. 1, s. 96', 11820, 134, 'ولا يجوز أداء الزكاة إلا بنية', 'فكان من شرطها النية'],
  ['hid-mustefad', 'el-hidaye', 'c. 1, s. 100', 11820, 143, 'ومن كان له نصاب فاستفاد', 'ضمه إليه وزكاه به'],
  ['hid-gumus', 'el-hidaye', 'c. 1, s. 102', 11820, 145, 'ليس فيما دون مائتي درهم صدقة', 'نصف مثقال'],
  ['hid-altin', 'el-hidaye', 'c. 1, s. 102', 11820, 146, 'ليس فيما دون عشرين مثقالا', 'لما روينا'],
  ['hid-taki', 'el-hidaye', 'c. 1, s. 103', 11820, 147, 'وفي تبر الذهب والفضة', 'هو المعتبر بخلاف الثياب'],
  ['hid-ticaret', 'el-hidaye', 'c. 1, s. 103', 11820, 148, 'الزكاة واجبة في عروض التجارة', 'نصابا من الورق أو الذهب'],
  ['hid-enfa', 'el-hidaye', 'c. 1, s. 103', 11820, 148, 'يقومها بما هو أنفع للمساكين', 'بما يبلغ نصابا'],
  ['hid-ikiuc', 'el-hidaye', 'c. 1, s. 103', 11820, 148, 'وإذا كان النصاب كاملا في طرفي', 'لا يسقط الزكاة', 'بخلاف ما لو هلك الكل', 'يبطل حكم الحول'],
  ['hid-ekle', 'el-hidaye', 'c. 1, s. 103', 11820, 148, 'وتضم قيمة العروض', 'من حيث الثمنية'],
  ['hid-sekiz', 'el-hidaye', 'c. 1, s. 110', 11820, 159, 'الأصل فيه قوله تعالى', 'وأغنى عنهم'],
  ['hid-cami', 'el-hidaye', 'c. 1, s. 111', 11820, 160, 'ولا يبنى بها مسجد', 'وهو الركن'],
  ['hid-usul', 'el-hidaye', 'c. 1, s. 111', 11820, 160, 'ولا يدفع المزكي زكاته', 'لأن منافع الأملاك بينهم متصلة', 'ولا إلى امرأته', 'وقالا: تدفع إليه'],
  ['hid-tek-sinif', 'el-hidaye', 'c. 1, s. 111', 11820, 160, 'فهذه جهات الزكاة', 'على صنف واحد'],
  ['hid-zengin', 'el-hidaye', 'c. 1, s. 112', 11820, 161, 'ولا يجوز دفع الزكاة إلى من يملك نصابا', 'شرط الوجوب'],
  ['hid-erken', 'el-hidaye', 'c. 1, s. 101', 11820, 144, 'وإن قدم الزكاة على الحول', 'لأنه أدى بعد سبب الوجوب'],
  ['hid-gayrimuslim', 'el-hidaye', 'c. 1, s. 111', 11820, 160, 'ولا يجوز أن يدفع الزكاة إلى ذمي', 'ما سوى ذلك من الصدقة'],
  ['hid-tek-kisi', 'el-hidaye', 'c. 1, s. 112', 11820, 161, 'ويكره أن يدفع إلى واحد', 'وإن دفع جاز'],
  ['hid-akraba', 'el-hidaye', 'c. 1, s. 112-113', 11820, 161, 'ويكره نقل الزكاة من بلد', 'إلى قرابته'],
  // Bedâi'
  ['bed-beden-sukru', 'bedaius-sanai', 'c. 2, s. 11', 8183, 334, 'فكان شكرها شكر نعمة البدن', 'من الصلاة والصوم'],
  ['bed-delil', 'bedaius-sanai', 'c. 2, s. 2', 8183, 325, 'فالدليل على فرضيتها الكتاب', 'والحق المعلوم هو الزكاة'],
  ['bed-kenz', 'bedaius-sanai', 'c. 2, s. 2', 8183, 325, 'فكل مال لم تؤد زكاته', 'فهو كنز'],
  ['bed-icma', 'bedaius-sanai', 'c. 2, s. 3', 8183, 326, 'وأما الإجماع فلأن الأمة', 'أجمعت على فرضيتها'],
  ['bed-hikmet-zayif', 'bedaius-sanai', 'c. 2, s. 3', 8183, 326, 'أن أداء الزكاة من باب إعانة', 'وإقدار العاجز'],
  ['bed-hikmet-nefs', 'bedaius-sanai', 'c. 2, s. 3', 8183, 326, 'أن الزكاة تطهر نفس المؤدي', 'فتتعود السماحة'],
  ['bed-hikmet-sukur', 'bedaius-sanai', 'c. 2, s. 3', 8183, 326, 'وأداء الزكاة إلى الفقير', 'من باب شكر النعمة'],
  ['bed-borc', 'bedaius-sanai', 'c. 2, s. 6', 8183, 329, 'أن لا يكون عليه دين مطالب', 'حالا كان أو مؤجلا'],
  ['bed-osman', 'bedaius-sanai', 'c. 2, s. 6', 8183, 329, 'فمن كان له مال وعليه دين', 'بقية ماله'],
  ['bed-nami', 'bedaius-sanai', 'c. 2, s. 11', 8183, 334, 'كون المال ناميا', 'بالإسامة'],
  ['bed-havaic', 'bedaius-sanai', 'c. 2, s. 11', 8183, 334, 'كون المال فاضلا عن الحاجة', 'عن طيب النفس'],
  ['bed-para', 'bedaius-sanai', 'c. 2, s. 11', 8183, 334, 'الإعداد للتجارة في الأثمان', 'ثابت بأصل الخلقة'],
  ['bed-taki', 'bedaius-sanai', 'c. 2, s. 17', 8183, 340, 'ولأن الحلي مال فاضل', 'للفقراء'],
  ['bed-taki-karsi', 'bedaius-sanai', 'c. 2, s. 17', 8183, 340, 'لم يصح لأحد شيء', 'على أن المسألة مختلفة بين الصحابة'],
  ['bed-gumus-oran', 'bedaius-sanai', 'c. 2, s. 18', 8183, 341, 'وأما مقدار الواجب فيها', 'لا تعرف إلا توقيفا'],
  ['bed-altin', 'bedaius-sanai', 'c. 2, s. 18', 8183, 341, 'فأما إذا كان له ذهب مفرد', 'ففيه نصف مثقال'],
  ['bed-ticaret', 'bedaius-sanai', 'c. 2, s. 20', 8183, 343, 'وأما أموال التجارة فتقدير', 'ولا زكاة فيها أصلا'],
  ['bed-olcu', 'bedaius-sanai', 'c. 2, s. 21', 8183, 344, 'أنه يقومها بأنفع النقدين', 'للفقراء', 'وعن أبي يوسف أنه يقومها بما اشتراها به', 'فإن اشتراها بالدراهم', 'وعند محمد يقومها', 'وإن شاء بالدنانير'],
  // İbnü'l-Münzir
  ['icma-nisap', 'el-icma', 's. 46, madde 98-99', 12445, 44, 'وأجمعوا أن في مائتي', 'أن الزكاة تجب فيه'],
  ['icma-havl', 'el-icma', 's. 47, madde 103', 12445, 45, 'وأجمعوا على أن المال إذا حال', 'أن الزكاة تجب فيه'],
  ['icma-ticaret', 'el-icma', 's. 48, madde 115', 12445, 46, 'وأجمعوا على أن في العروض', 'إذا حال عليها الحول'],
];
const tr = [
  ['para-kisa', 'diyk-zekat-fetvalari', '“Paraların ve ticaret mallarının nisabında ölçü alınacak altının ayarı ne olmalıdır?”, 31.08.2022', 'f-para.html', F + 'paralarin-ve-ticaret-mallarinin-nisabinda-olcu-alinacak/0193c42d-a386-73f7-24dc-00d42e692045', 'Günümüzde tedavüldeki para, ticaret eşyası', 'altını ölçü almaktadır.'],
  ['altin-ayar', 'diyk-zekat-fetvalari', '“Altının nisabı ve birbirinden farklı ayarlardaki altınların zekâtında hangi ölçü esas alınır?”, 31.08.2022', 'f-altin.html', F + 'altinin-nisabi-ve-birbirinden-farkli-ayarlardaki-altinlarin/0193c42d-a374-7008-53e8-21cae4812f96', 'farklı ayarlardaki altınlar bir arada', 'zekât verilmesi gerekir.'],
  ['altin-hanefi', 'diyk-zekat-fetvalari', '“Altının nisabı ve birbirinden farklı ayarlardaki altınların zekâtında hangi ölçü esas alınır?”, 31.08.2022', 'f-altin.html', F + 'altinin-nisabi-ve-birbirinden-farkli-ayarlardaki-altinlarin/0193c42d-a374-7008-53e8-21cae4812f96', 'Günümüzde Hanefî mezhebine uyarak', 'mümkündür.'],
  ['gumus', 'diyk-zekat-fetvalari', '“Gümüşün zekât nisabı nedir?”, 07.09.2022', 'f-gumus.html', F + 'gumusun-zekat-nisabi-nedir/9c22f45d-4481-4f4b-0859-08dd1c135351', 'Gümüşün zekât nisabında da altın', 'değeri ölçü alınır.'],
  ['maas', 'diyk-zekat-fetvalari', '“Maaş ve ücret gibi gelirlerin zekâtı nasıl hesaplanır ve ne zaman verilir?”, 26.11.2025', 'f-maas.html', F + 'maas-ve-ucret-gibi-gelirlerin-zekati-nasil-hesaplanir-ve-ne/019b7485-db53-7b9e-969c-c981d3fb6081', 'Nisaba ulaştığı gün zekât yılı', '(% 2,5) verilir.'],
  ['hikmet-toplum', 'diyk-zekat-fetvalari', '“Zekâtın farz kılınmasındaki hikmetler nelerdir?”, 15.03.2023', 'f-hikmet.html', F + 'zekatin-farz-kilinmasindaki-hikmetler-nelerdir/0e93c1fb-33e9-460e-08a4-08dd1c135351', 'Zekât sayesinde, toplum olarak', 'engel olunur.'],
  ['kit-nisap', 'diyk-zekat-sss', 's. 3, soru 1', 'dib.txt', KIT, 'Nisap, zekâtla yükümlü olmak', '40 adettir.'],
  ['kit-sart', 'diyk-zekat-sss', 's. 3, soru 2', 'dib.txt', KIT, 'Bir kimseye zekâtın farz olması için', 'sahip olması gerekir.'],
  ['kit-havl', 'diyk-zekat-sss', 's. 3, soru 2', 'dib.txt', KIT, 'üzerinden bir kameri yılın geçmesi', 'itibar edilmez.'],
  ['kit-temlik', 'diyk-zekat-sss', 's. 3, soru 2', 'dib.txt', KIT, 'Yemek hazırlayıp yedirmek', 'verilmiş olmaz.'],
  ['kit-havaic', 'diyk-zekat-sss', 's. 4, soru 5', 'dib.txt', KIT, 'Bunlar, barınma, nafaka', 'ayrılan paradır.'],
  ['kit-ticaret', 'diyk-zekat-sss', 's. 5, soru 7', 'dib.txt', KIT, 'satıldığı takdirde elde edilecek', 'esas alınır.'],
  ['kit-taki', 'diyk-zekat-sss', 's. 5, soru 10', 'dib.txt', KIT, 'Altın ve gümüşten yapılmış ziynet', 'Hanefîlere göre zekâta tâbidir.'],
  ['kit-borc', 'diyk-zekat-sss', 's. 7, soru 16', 'dib.txt', KIT, 'o zekât yılına ait olan', 'yıllık bir ibadettir.'],
  ['kit-borc-vadeli', 'diyk-zekat-sss', 's. 7, soru 16', 'dib.txt', KIT, 'Ancak Hanefîlerden bir kısım', 'olan borçlar düşülmez.'],
  ['kit-taki-diger', 'diyk-zekat-sss', 's. 5, soru 10', 'dib.txt', KIT, 'Altın ve gümüş dışındaki maden', 'zekâta tâbi değildir.'],
  ['kit-ayar', 'diyk-zekat-sss', 's. 5, soru 11', 'dib.txt', KIT, 'farklı ayarda da olsa sahip olunan', 'zekâta tâbidir.'],
  ['hi-81', 'hadislerle-islam', 's. 466', 'dib2.txt', HI, 'Yirmi dinarın (81 gr. altın)', '(81 gr. altın)'],
  ['kit-alacak', 'diyk-zekat-sss', 's. 7-8, soru 17', 'dib.txt', KIT, 'İnkâr edilen veya geri alınma', 'vermesi gerekmez.'],
  ['kit-kime', 'diyk-zekat-sss', 's. 11, soru 25', 'dib.txt', KIT, 'Fakir ve miskin, temel ihtiyaçları', 'kimsedir.'],
  ['kit-kurum', 'diyk-zekat-sss', 's. 13, soru 32', 'dib.txt', KIT, 'Buna göre hayır kurumu', 'emanet edilebilir.'],
  ['kit-vergi', 'diyk-zekat-sss', 's. 14, soru 36', 'dib.txt', KIT, 'Vergi bir vatandaşlık görevidir', 'dinî bir yükümlülüktür.'],
  ['kit-osur', 'diyk-zekat-sss', 's. 9, soru 21', 'dib.txt', KIT, 'Kural olarak, sulanması masrafsız', 'olarak verilir.'],
  ['kit-ramazan', 'diyk-zekat-sss', 's. 14, soru 38', 'dib.txt', KIT, 'Bunun için belli bir kamerî ayı', 'gerek yoktur.'],
  ['hi-gumus', 'hadislerle-islam', 's. 465', 'dib2.txt', HI, 'Beş ukıyyeden', 'gümüşte'],
  ['hi-esas', 'hadislerle-islam', 's. 470', 'dib2.txt', HI, 'altının ekonomik değerini', 'daha isabetlidir.'],
];
const had = [
  ['muaz-zekat-buhari-1395', 'buhari', '1395', 'Buhârî (Şâmile 1681)', 1681, 2247, 'باب وجوب الزكاة', ['أن النبي ﷺ', 'على فقرائهم']],
  ['nisap-bes-ukiyye-buhari-1405', 'buhari', '1405', '', 1681, 2260, '', ['ليس فيما دون خمس أواق', 'خمس أوسق صدقة']],
  ['ebu-bekir-zekat-mektubu-buhari-1454', 'buhari', '1454', '', 1681, 2341, '', ['أن أبا بكر', 'ومن سئل فوقها فلا يعط', 'وفي الرقة ربع العشر', 'إلا أن يشاء ربها']],
  ['zekati-vermeyen-buhari-1403', 'buhari', '1403', '', 1681, 2257, '', ['من آتاه الله مالا', 'أنا كنزك']],
  ['sadaka-eksiltmez-muslim-2588', 'muslim', '2588', '', 1727, 6527, '', ['ما نقصت صدقة', 'إلا رفعه الله']],
  ['ticaret-mali-ebu-davud-1562', 'ebu-davud', '1562', '', 117359, 1282, '', ['أما بعد فإن رسول الله', 'نعد للبيع']],
  ['bilezik-zekati-ebu-davud-1563', 'ebu-davud', '1563', '', 117359, 1285, '', ['أن امرأة أتت', 'هما لله ولرسوله']],
  ['yirmi-dinar-havl-ebu-davud-1573', 'ebu-davud', '1573', '', 117359, 1296, '', ['فإذا كانت لك مئتا درهم', 'ففيها نصف دينار', 'وليس في مال زكاة', 'يحول عليه الحول']],
];
const kayitlar = [], hadisler = [];
for (const [id, eser, yer, k, p, ...c] of alinti) kayitlar.push({ id, eser, cilt_sayfa: yer, url: sh(k, p), dil: 'ar', ozgun_metin: await S(k, p, ...c), dogrulama: G });
for (const [id, eser, yer, d, url, a, b] of tr) kayitlar.push({ id, eser, cilt_sayfa: yer, url, dil: 'tr', ozgun_metin: T(d, a, b).replace(/(\p{Ll})- (?=\p{Ll})/gu, '$1'), dogrulama: G });
for (const [id, eser, numara, , k, p, , c] of had) hadisler.push({ id, eser, numara, url: sh(k, p), ozgun_metin: await S(k, p, ...c), dogrulama: G });
writeFileSync(join(B, 'alintilar.json'), JSON.stringify({ kayitlar }, null, 1));
writeFileSync(join(B, 'hadisler.json'), JSON.stringify({ kayitlar: hadisler }, null, 1));
for (const x of [...kayitlar, ...hadisler]) console.log(x.id, '|', x.ozgun_metin);
