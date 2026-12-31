// İndirilmiş sayfalardan Arapça alıntıları (harekeli asıl metniyle) kesip JSON'a yazar. Başlangıç ve bitiş
// sözcükleri harekesiz verilir; metnin kendisi sayfadan kopyalanır, elle yazılmaz.
import { writeFileSync } from 'node:fs';
import { shamela, yalin } from './al.mjs';
const E = {
  bidaye: ['bidayetul-muctehid', 21739], hidaye: ['el-hidaye', 11820], umm: ['el-umm', 1655], mudevvene: ['el-mudevvene', 587], mugni: ['el-mugni', 8463],
  kafi: ['el-kafi', 7367], cessas: ['cessas', 7370], risale: ['er-risale', 8180], insaf: ['el-insaf-dihlevi', 422], intika: ['el-intika', 6733],
  cami: ['camiu-beyanil-ilm', 22367], fetava: ['mecmuul-fetava', 7289], ilam: ['ilamul-muvakkiin', 17798], daife: ['silsile-daife', 12762], makasid: ['el-makasidul-hasene', 23177],
  kurtubi: ['kurtubi', 20855], buhari: ['buhari', 1681], muslim: ['muslim', 1727],
};
const K = [
  ['buhari-946', 'buhari', 1543, 'عن ابن عمر قال', 'واحدا منهم»'],
  ['buhari-7352', 'buhari', 10935, 'عن عمرو بن العاص : انه سمع', 'فله اجر»'],
  ['buhari-382', 'buhari', 650, 'عن عائشة زوج النبي', 'ليس فيها مصابيح»'],
  ['muslim-274', 'muslim', 582, 'ان النبي صلي الله عليه وسلم توضا', 'وعلي الخفين'],
  ['muslim-1770', 'muslim', 4542, 'نادي فينا رسول الله', 'من الفريقين'],
  // Usul: ihtilafın sebepleri
  ['bidaye-istirak', 'bidaye', 4, 'والثاني الاشتراك الذي في الالفاظ', 'وعلي الحيض'],
  ['bidaye-alti-sebep', 'bidaye', 4, 'واما اسباب الاختلاف بالجنس فستة', 'الطرق الاربع'],
  ['bidaye-tearuz', 'bidaye', 4, 'والسادس: التعارض', 'بعضها مع بعض'],
  ['risale-iki-ihtilaf', 'risale', 645, 'الاختلاف من وجهين احدهما محرم', 'يضيق الخلاق (٦) في المنصوص'],
  ['risale-ayet-delili', 'risale', 646, 'فذم الاختلاف فيما', 'وغيرها'],
  ['risale-iki-anlam', 'risale', 649, 'فقال هذا مذهب فكيف', 'للمعنيين عندك'],
  ['fetava-kasten-degil', 'fetava', 10056, 'وليعلم انه ليس احد من الائمة', 'ذلك الحكم منسوخ'],
  ['fetava-ulasmadi', 'fetava', 10057, 'السبب الاول: الا يكون الحديث', 'عالما بموجبه'],
  ['kurtubi-furu', 'kurtubi', 1502, 'وليس فيه دليل علي تحريم الاختلاف', 'الائتلاف والجمع'],
  // Tarih
  ['insaf-dagildilar', 'insaf', 10, 'ثم انهم تفرقوا في البلاد', 'حفظه او استنبطه'],
  ['insaf-sehir-imamlari', 'insaf', 19, 'فعند ذلك صار لكل عالم', 'ومكحول بالشام'],
  ['insaf-belde-tercihi', 'insaf', 24, 'وانه اذا اختلفت مذاهب الصحابة', 'المناسبة لها'],
  ['insaf-malik-medine', 'insaf', 25, 'وقد اشتهر عن مالك', 'اهل المدينة'],
  ['insaf-ebu-hanife-ibrahim', 'insaf', 27, 'وكان ابو حنيفة رضي الله عنه الزمهم', 'التخريج علي مذهبه'],
  ['insaf-ebu-yusuf-kadi', 'insaf', 27, 'وكان اشهر اصحابه ذكرا ابو يوسف', 'وما وراء النهر'],
  ['insaf-mezhep-adi', 'insaf', 28, 'فتوجه اصحاب ابي حنيفة', 'مذهب ابي حنيفة'],
  ['insaf-safii-mursel', 'insaf', 29, 'فقرر الا ياخذ بالمرسل', 'في كتب الاصول'],
  ['insaf-safii-usul', 'insaf', 29, 'ومنها انه لم تكن قواعد الجمع', 'اصول الفقه'],
  ['insaf-ilk-iki-asir', 'insaf', 56, 'اعلم ان الناس كانوا', 'واحد بعينه'],
  ['insaf-ikiyuzden-sonra', 'insaf', 58, 'وبعد المئتين ظهر فيهم', 'بعينه'],
  ['insaf-kadilik', 'insaf', 61, 'فما عندي ان الامتناع', 'الي البدعة|ونسب اليه البدعة'],
  ['insaf-taklit-cevazi', 'insaf', 85, 'ان هذه المذاهب الاربعة المدونة', 'لا يخفي'],
  ['insaf-ibn-hazm', 'insaf', 85, 'فما ذهب اليه ابن حزم', 'بلا برهان'],
  ['insaf-arkasinda-namaz', 'insaf', 97, 'مع هذا فكان', 'لا سرا ولا جهرا'],
  ['insaf-ahmed-namaz', 'insaf', 98, 'فقيل له فان كان الامام', 'وسعيد بن المسيب'],
  ['intika-mansur', 'intika', 34, 'فقلت يا امير المؤمنين لا تفعل هذا', 'لامرت به'],
  ['intika-ebu-hanife-usul', 'intika', 133, 'سمعته يقول اخذ بكتاب الله', 'الي قول غيرهم'],
  ['ilam-safii-duvar', 'ilam', 1408, 'وتواتر عنه انه قال', 'الحائط'],
  ['ilam-ahmed-nas', 'ilam', 357, 'فتاويه مبنية علي خمسة اصول', 'من خالفه'],
  ['ilam-ahmed-sahabe', 'ilam', 361, 'الاصل الثاني من اصول', 'الي غيرها'],
  ['ilam-ahmed-kiyas', 'ilam', 366, 'فاذا لم يكن عند الامام احمد', 'فاستعمله للضرورة'],
  ['cami-iki-gorus', 'cami', 1130, 'اختلف الفقهاء في هذا الباب علي قولين', 'لم يسعه اتباعه'],
  ['cami-malik-tevsia', 'cami', 1141, 'سمعت مالكا، والليث', 'خطا وصواب'],
  ['cami-hak-bir', 'cami', 1145, 'سئل مالك عمن اخذ بحديث', 'والصواب الا واحد'],
  ['daife-57', 'daife', 152, 'اختلاف امتي رحمة', 'لا اصل له'],
  ['daife-subki', 'daife', 152, 'ونقل المناوي عن السبكي', 'ولا موضوع'],
  ['makasid-39', 'makasid', 48, 'وكثر السؤال عنه', 'له اصلا عنده'],
  ['insaf-ibn-hazm-cevap', 'insaf', 87, 'انما يتم فيمن له ضرب', 'ليس بمنسوخ'],
  ['insaf-izz-taassup', 'insaf', 88, 'الي ان ظهرت هذه المذاهب', 'كانه نبي ارسل'],
  // Baş meshi
  ['bidaye-mesh-ihtilaf', 'bidaye', 11, 'اتفق العلماء علي ان مسح الراس', 'فحده بالربع'],
  ['bidaye-mesh-sebep', 'bidaye', 11, 'واصل هذا الاختلاف الاشتراك الذي في الباء', 'في كلام العرب'],
  ['bidaye-mesh-ba', 'bidaye', 11, 'فمن راها زائدة اوجب', 'اوجب مسح بعضه'],
  ['hidaye-mesh', 'hidaye', 11, 'والمفروض في مسح الراس', 'فالتحق بيانا به'],
  ['umm-mesh', 'umm', 26, 'وكان معقولا في الاية', 'من راسه اجزاه'],
  ['mudevvene-mesh', 'mudevvene', 12, 'المراة في مسح الراس بمنزلة الرجل', 'راسها كلها'],
  ['kafi-mesh', 'kafi', 35, 'فمنهم من قال: لا يجزئ مسح بعض', 'اجاز مسح بعضه'],
  ['mugni-mesh-rivayet', 'mugni', 91, 'الا ان الظاهر عن احمد', 'مقدم راسها'],
  ['mugni-mesh-ba', 'mugni', 91, 'والباء للالصاق', 'فيتناول الجميع'],
  ['mugni-mesh-beyan', 'mugni', 91, 'لما توضا مسح راسه كله', 'للمسح المامور به'],
  // Dokunma
  ['bidaye-lems-sebep', 'bidaye', 36, 'وسبب اختلافهم في هذه المسالة', 'عن الجماع'],
  ['bidaye-lems-tercih', 'bidaye', 36, 'والذي اعتقده ان اللمس', 'وان كان مجازا'],
  ['bidaye-lems-kabul', 'bidaye', 36, 'انه قبل بعض نسائه', 'وصححه الكوفيون'],
  ['cessas-lems-ihtilaf', 'cessas', 1764, 'فان السلف قد تنازعوا', 'كناية عن الجماع"'],
  ['cessas-lems-kiraat', 'cessas', 1769, 'والاصل في المفاعلة انها بين اثنين', 'منهما جميعا'],
  ['umm-lems-delil', 'umm', 14, 'فاشبهت الملامسة ان تكون', 'غير الجنابة'],
  ['umm-lems-hukum', 'umm', 15, 'بينه وبينها بشهوة', 'ووجب عليها'],
  ['mudevvene-lems', 'mudevvene', 9, 'فاذا مست المراة الرجل للذة', 'فعليه الوضوء'],
  ['mugni-lems-meshur', 'mugni', 139, 'المشهور من مذهب احمد', 'لغير شهوة'],
  ['mugni-lems-ayak', 'mugni', 140, 'واللمس لغير شهوة لا ينقض', 'لم يفعله'],
  // Kurû'
  ['bidaye-kuru-ihtilaf', 'bidaye', 565, 'واختلفوا من هذه الاية في الاقراء', 'هي الدم نفسه'],
  ['bidaye-kuru-sebep', 'bidaye', 566, 'وسبب الخلاف: اشتراك اسم القرء', 'وعلي الاطهار'],
  ['bidaye-kuru-fark', 'bidaye', 566, 'من راي انها الاطهار راي', 'حتي تنقضي الحيضة الثالثة'],
  ['bidaye-kuru-hadis', 'bidaye', 567, 'وقوله - عليه الصلاة والسلام -: «فتلك العدة', 'متصلا بالعدة'],
  ['bidaye-kuru-tercih', 'bidaye', 567, 'ومذهب الحنفية اظهر', 'من متساوية'],
  ['hidaye-kuru', 'hidaye', 366, 'والاقراء الحيض عندنا', 'وهو المقصود'],
  ['risale-kuru-sahabe', 'risale', 647, 'فقالت عائشة', 'الحيضة الثالثة'],
  ['kafi-kuru', 'kafi', 583, 'فعدتها ثلاثة قروء', 'من الطهر'],
  ['mugni-kuru', 'mugni', 3477, 'قال القاضي: الصحيح عن احمد', 'الاقراء الحيض'],
  ['risale-amr', 'risale', 579, 'فتذكر', 'فله اجر'],
  ['intika-ikinci', 'intika', 34, 'قال مالك فقلت له يا امير المؤمنين قد رسخ', 'عسير'],
  ['insaf-harun', 'insaf', 26, 'وتحكي نسبة هذه القصة', 'اختلفوا في الفروع'],
  ['insaf-muharrec-usul', 'insaf', 76, 'واعلم اني وجدت', 'مخرجة علي قولهم'],
  ['cami-kimden', 'cami', 1130, 'هذا قول يروي معناه', 'والقاسم بن محمد'],
  ['cami-cogunluk', 'cami', 1130, 'وهذا مذهب ضعيف', 'واهل النظر'],
  ['mugni-mesh-red', 'mugni', 91, 'الباء للتبعيض " غير صحيح', 'اهل العربية ذلك'],
  ['mugni-mesh-sarik', 'mugni', 91, 'وحديث المغيرة يدل', 'نقول به'],
  ['bidaye-mesh-inkar', 'bidaye', 11, 'ولا معني لانكار هذا', 'من النحويين'],
  ['bidaye-lems-hanefi', 'bidaye', 36, 'ونفي قوم ايجاب الوضوء', 'ابي حنيفة'],
  ['bidaye-lems-lezzet', 'bidaye', 36, 'ومن اشترط اللذة فانما', 'وربما لمسته'],
  ['bidaye-kuru-kimler', 'bidaye', 565, 'وممن قال: ان الاقراء هي الاطهار', 'فابو حنيفة'],
];
const kayitlar = [];
for (const [id, eser, sayfa, bas, son] of K) {
  const [kimlik, kitap] = E[eser];
  const { baslik, metin } = await shamela(kitap, sayfa);
  const asil = metin.replace(/⦗[^⦘]*⦘/g, ' ').replace(/\s+/g, ' ');
  // Harekesiz metindeki her harfin asıl metindeki yerini tut.
  let sade = ''; const yer = [];
  [...asil].reduce((i, h) => { const y = yalin(h); if (y) { for (const c of y) { sade += c; yer.push(i); } } return i + h.length; }, 0);
  const b = sade.indexOf(yalin(bas));
  if (b < 0) { console.log('✗ BAŞ', id); continue; }
  let e = -1, uz = 0;
  for (const s of son.split('|')) { const j = sade.indexOf(yalin(s), b); if (j >= 0) { e = j; uz = yalin(s).length; break; } }
  if (e < 0) { console.log('✗ SON', id); continue; }
  const bitis = e + uz < yer.length ? yer[e + uz] : asil.length;
  // er-Risâle: Ahmed Şâkir baskısının paragraf numaraları (١٦٧٤ -) metne ait değildir.
  let ozgun = asil.slice(yer[b], bitis).replace(/\s*[٠-٩]{4} - (\([٠-٩]+\) )?/g, " ").trim();
  if ((ozgun.match(/"/g) ?? []).length % 2) ozgun = ozgun.replace(/"(?!.*")/, "");
  if (ozgun.split("«").length < ozgun.split("»").length + 0) ozgun = ozgun.replace("»", "");
  if (ozgun.split("«").length > ozgun.split("»").length) ozgun = ozgun.replace("«", "");
  const m = /(?:ج(\d+) - )?ص(\d+)/.exec(baslik);
  kayitlar.push({ id, eser: kimlik, yer: `${m[1] ? `c. ${m[1]}, ` : ''}s. ${m[2]}`, url: `https://shamela.ws/book/${kitap}/${sayfa}`, ozgun_metin: ozgun, dogrulama: 'sayfadan betikle kopyalandı' });
  if (ozgun.length > 900) console.log('UZUN', id, ozgun.length);
}
writeFileSync(new URL('./alintilar.json', import.meta.url), JSON.stringify({ kayitlar }, null, 1));
console.log(kayitlar.length, '/', K.length);
for (const k of kayitlar) console.log(k.id, '|', k.yer, '|', yalin(k.ozgun_metin));
