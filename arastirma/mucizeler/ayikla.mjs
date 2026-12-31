// Alıntıları indirilen sayfalardan betikle ayıklar (Arapça elle yazılmaz): node ayikla.mjs
// Her tanım: [id, eser, kitap, sayfa, "baş kelimeler", "son kelimeler"]; eşleşme harekesiz yapılır, metin olduğu gibi kopyalanır.
import { writeFileSync } from 'node:fs';
import { shamela } from './al.mjs';
const sil = /[\u064B-\u0652\u0670\u0640\u200c-\u200f«»"“”]/;
const esle = (m) => { let s = '', h = []; for (let i = 0; i < m.length; i++) { let c = m[i]; if (sil.test(c)) continue; if (/[أإآٱ]/.test(c)) c = 'ا'; if (c === 'ى') c = 'ي'; if (/\s/.test(c)) { if (s.endsWith(' ')) continue; c = ' '; } s += c; h.push(i); } return { s, h }; };
const kes = (metin, bas, son) => {
  const { s, h } = esle(metin); const b = esle(bas).s.trim(), e = esle(son).s.trim();
  const i = s.indexOf(b); if (i < 0) throw new Error('baş yok: ' + bas);
  const j = s.indexOf(e, i); if (j < 0) throw new Error('son yok: ' + son);
  let z = h[j + e.length - 1] + 1; while (z < metin.length && /[\u064B-\u0652\u0670]/.test(metin[z])) z++;
  return metin.slice(h[i], z).replace(/⦗[^⦘]*⦘/g, '').replace(/\s+/g, ' ').trim();
};
const T = [
  // tefsirler
  ['ik-kamer', 'ibn-kesir', 8473, 3970, 'قد كان هذا في زمان', 'المعجزات الباهرات'],
  ['ik-isra-beden', 'ibn-kesir', 8473, 2454, 'فالأكثرون من العلماء على أنه أسري', 'يقظة لا مناما'],
  ['ik-isra-ruh', 'ibn-kesir', 8473, 2455, 'وقال آخرون: بل أسري', 'لا بجسده'],
  ['ik-isra-59', 'ibn-kesir', 8473, 2501, 'سأل أهل مكة النبي', 'لا بل استأن بهم'],
  ['ik-ankebut-51', 'ibn-kesir', 8473, 3192, 'وقد جاءهم بالكتاب العزيز', 'معارضة سورة منه'],
  ['ik-ankebut-50', 'ibn-kesir', 8473, 3192, 'فإنه لو علم أنكم تهتدون', 'فلا يجيبكم إلى ذلك'],
  ['ik-isra-88', 'ibn-kesir', 8473, 2528, 'فأخبر أنه لو اجتمعت', 'وتظافروا'],
  ['ik-enfal-17', 'ibn-kesir', 8473, 1829, 'في شأن القبضة من التراب', 'ما شغله عن حاله'],
  ['ik-enfal-17-dedi', 'ibn-kesir', 8473, 1830, 'أنها نزلت في رمية', 'يوم حنين أيضا'],
  ['ik-rum', 'ibn-kesir', 8473, 3208, 'ثم كان غلب الروم', 'الثلاث إلى التسع'],
  ['ku-kamer-ihtilaf', 'kurtubi', 20855, 6393, 'وقال قوم: لم يقع انشقاق', 'والناس في الآيات سواء'],
  ['ku-kamer-tercih', 'kurtubi', 20855, 6393, 'وقد ثبت بنقل الآحاد العدول', 'آية ليلية'],
  ['ra-kamer', 'razi', 23635, 5366, 'وقال بعض المفسرين المراد سينشق', 'وهو بعيد'],
  ['ra-kamer-tarih', 'razi', 23635, 5366, 'وأما المؤرخون فتركوه', 'وأقوى مثبت له'],
  ['ra-isra', 'razi', 23635, 3537, 'فالأكثرون من طوائف المسلمين', 'وعن معاوية'],
  ['ra-59', 'razi', 23635, 3603, 'أنه تعالى لو أظهر تلك المعجزات القاهرة', 'وما أظهر تلك المعجزات القاهرة'],
  // Fethu'l-bârî
  ['fb-meshur', 'fethul-bari', 1673, 3776, 'وأشهر معجزات النبي', 'فعجزوا'],
  ['fb-kalici', 'fethul-bari', 1673, 3776, 'ومن أظهر معجزات القرآن', 'مع استمرار الإعجاز'],
  ['fb-mecmu', 'fethul-bari', 1673, 3776, 'ومجموع ذلك يفيد القطع', 'وردت مورد الآحاد'],
  ['fb-dereceler', 'fethul-bari', 1673, 3786, 'والذي أقول إنها كلها مشتهرة', 'ولا من وجه ضعيف'],
  ['fb-kamer-cumhur', 'fethul-bari', 1673, 4014, 'لكن ذهب بعض أهل العلم من القدماء', 'وحذيفة وغيرهما'],
  ['fb-hattabi', 'fethul-bari', 1673, 4013, 'لأنه شيء طلبه خاص', 'ومستكنين بالأبنية'],
  ['fb-kayit-yok', 'fethul-bari', 1673, 4014, 'ولكن لم ينقل عن أحد من أهل الأرض', 'أوضح'],
  ['fb-hikmet', 'fethul-bari', 1673, 4013, 'أن معجزة كل نبي كانت', 'وزيادة الأفهام'],
  // Şifâ
  ['si-tanim', 'es-sifa', 1753, 260, 'أن معنى تسميتنا', 'عن الإتيان بمثلها'],
  ['si-mecmu', 'es-sifa', 1753, 262, 'قد جرى على يديه', 'فيبلغها جميعها'],
  ['si-sukut', 'es-sifa', 1753, 264, 'ولم يؤثر عن أحد من الصحابة مخالفة', 'والمداهنة في كذب'],
  ['si-kamer', 'es-sifa', 1753, 291, 'إذ ليس القمر في حد واحد', 'من أقطار الأرض'],
  ['si-gunes', 'es-sifa', 1753, 292, 'وهذان الحديثان ثابتان', 'ثقات'],
  // zayıf ve uydurma
  ['bi-orumcek', 'el-bidaye', 4445, 2169, 'وهذا إسناد حسن', 'على فم الغار'],
  ['bi-guvercin', 'el-bidaye', 4445, 2172, 'وهذا حديث غريب جدا', 'من هذا الوجه'],
  ['el-guvercin', 'silsile-daife', 12762, 1684, 'ليلة الغار أمر الله', 'منكر.'],
  ['el-orumcek', 'silsile-daife', 12762, 1686, 'وهذا إسناد ضعيف', 'والأخرى: ضعف الخفاف'],
  ['bi-gunes', 'el-bidaye', 4445, 4746, 'هذا الحديث ضعيف ومنكر من جميع طرقه', 'ومتروك'],
  ['bi-gunes-mevzu', 'el-bidaye', 4445, 4761, 'وممن صرح بأنه موضوع', 'العباس بن تيمية'],
  ['sm-gunes', 'es-sifa', 1753, 292, 'قال ابن الجوزى في الموضوعات', 'بلا شك'],
  ['fb-gunes', 'fethul-bari', 1673, 3416, 'وقد أخطأ ابن الجوزي', 'في زعم وضعه'],
  ['se-gunes', 'el-makasidul-hasene', 23177, 337, 'رد الشمس على علي', 'وصاحب الشفاء'],
  ['el-gunes', 'silsile-daife', 12762, 1374, 'اللهم إن عبدك عليا', 'موضوع.'],
  ['ze-kisra', 'tarihul-islam', 35100, 828, 'هذا حديث منكر غريب', 'هذا حديث منكر غريب'],
  ['by-keler', 'el-bidaye', 4445, 4913, 'قال البيهقي: وروي في ذلك', 'على هذا السلمي'],
  ['su-keler', 'menahilus-safa', 95829, 126, 'وقال ابن دحية', 'موضوع'],
  ['su-golge', 'menahilus-safa', 95829, 38, 'وأخرج الحكيم الترمذي', 'ولا قمر'],
  ['se-ceylan', 'el-makasidul-hasene', 23177, 231, 'تسليم الغزالة', 'بعضها ببعض'],
  ['cv-yafur', 'el-mevduat', 882, 291, 'هذا حديث موضوع فلعن', 'ولا يجوز الاحتجاج بمحمد بن مزيد'],
  ['bi-yafur', 'el-bidaye', 4445, 4914, 'وقد أنكره غير واحد', 'الحفاظ الكبار'],
  // hadisler
  ['h-guvercin', 'silsile-daife', 12762, 1684, 'ليلة الغار أمر الله', 'فأفرجا كل ما ترون'],
  ['h-vahiy-4981', 'buhari', 1681, 7426, 'مَا مِنَ الْأَنْبِيَاءِ', 'يوم القيامة'],
  ['h-kamer-3636', 'buhari', 1681, 5557, 'انشق القمر على عهد', 'اشهدوا'],
  ['h-su-3576', 'buhari', 1681, 5499, 'عطش الناس يوم الحديبية', 'خمس عشرة مائة'],
  ['h-kutuk-3584', 'buhari', 1681, 5507, 'كان يقوم يوم الجمعة', 'من الذكر عندها'],
  ['h-yemek-4101', 'buhari', 1681, 6124, 'إنا يوم الخندق نحفر', 'أصابتهم مجاعة'],
  ['h-yagmur-1013', 'buhari', 1681, 1647, 'أن رجلا دخل يوم الجمعة', 'نمشي في الشمس'],
  ['h-tesbih-3579', 'buhari', 1681, 5502, 'كنا نعد الآيات بركة', 'وهو يؤكل'],
  ['h-kudus-3886', 'buhari', 1681, 5876, 'لما كذبني قريش', 'وأنا أنظر إليه'],
  ['h-tas-2277', 'muslim', 1727, 5873, 'إني لأعرف حجرا بمكة', 'لأعرفه الآن'],
  ['h-bedir-1779', 'muslim', 1727, 4562, 'فقال رسول الله صلى الله عليه وسلم (هذا', 'موضع يد رسول الله صلى الله عليه وسلم'],
  ['h-orumcek-3251', 'ahmed', 25794, 2309, 'تشاورت قريش ليلة بمكة', 'ثلاث ليال'],
  ['h-gunes', 'es-sifa', 1753, 292, 'كان يوحى إليه', 'في خيبر'],
  ['h-yafur', 'el-mevduat', 882, 291, 'فكلم النبي', 'سميتك يعفور'],
  ['ar-orumcek', 'ahmed', 25794, 2309, 'إسناده ضعيف، عثمان', 'عثمان المشاهد'],
];
const rak = (s) => s;
const k = [];
for (const [id, eser, kitap, sayfa, bas, son] of T) {
  try {
    const r = await shamela(kitap, sayfa);
    const c = /ج(\d+)/.exec(r.baslik)?.[1], s = /ص(\d+)/.exec(r.baslik)?.[1];
    k.push({ id, eser, cilt_sayfa: (c ? `c. ${c}, ` : '') + `s. ${s}`, url: `https://shamela.ws/book/${kitap}/${sayfa}`, bab: r.baslik.split(' - ').slice(-2)[0], ozgun_metin: kes(r.metin, bas, son), dogrulama: 'sayfadan betikle kopyalandı' });
  } catch (e) { console.log('HATA', id, e.message); }
}
writeFileSync('alintilar.json', JSON.stringify({ kayitlar: k, bulunamayanlar: ['TDV İslâm Ansiklopedisi “mûcize” maddesi: site 403 verdi, kullanılmadı', 'NASA (SSERVI) “Ay ikiye ayrıldı mı” cevabı: sayfa boş geldi, doğrulanamadı', 'sunnah.com: 403; hadisler shamela.ws nüshalarından alındı'] }, null, 2));
for (const x of k) console.log(x.id, x.cilt_sayfa, x.ozgun_metin.length, x.ozgun_metin.slice(0, 50), '…', x.ozgun_metin.slice(-40));
