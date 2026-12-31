// İndirilen sayfalardan alıntıları ayıklar → alintilar.json (Arapça elle yazılmaz; başlangıç/bitiş sözcükleriyle bulunur).
import { readFileSync, writeFileSync } from 'node:fs';
const oku = (d) => readFileSync(new URL(`./indirilen/${d}`, import.meta.url), 'utf8').replace(/<br[^>]*>|<\/p>/g, ' ').replace(/<[^>]*>/g, '').replace(/&nbsp;/g, ' ').replace(/&quot;/g, '"').replace(/\s+/g, ' ');
const HAREKE = /[\u064B-\u065F\u0670]/;
/** Harekesiz aranan iki sözcük dizisi arasını özgün harekeli hâliyle döndürür. */
function arasi(metin, bas, son) {
  let s = ''; const yer = [];
  [...metin].forEach((c) => { if (!HAREKE.test(c)) { s += c; } yer.push(s.length); });
  const a = s.indexOf(bas); const b = s.indexOf(son, a);
  if (a < 0 || b < 0) throw new Error(`Bulunamadı: ${bas} … ${son}`);
  const h = [...metin]; const ilk = yer.findIndex((y) => y === a + 1); let bit = yer.findIndex((y) => y === b + son.length);
  while (HAREKE.test(h[bit + 1] ?? '')) bit++;
  return h.slice(ilk, bit + 1).join('').trim();
}
const S = (k, p) => ({ d: `s-${k}-${p}.html`, url: `https://shamela.ws/book/${k}/${p}` });
const istek = [
  ['itkan-kelime-sayisi', 'el-itkan', 'c. 1, s. 242', S(11728, 235), 'وعد قوم كلمات القرآن', 'اعتبر أحد الجوائز'],
  ['itkan-sehavi', 'el-itkan', 'c. 1, s. 242', S(11728, 235), 'لا أعلم لعدد الكلمات', 'لا يمكن فيه ذلك'],
  ['kurtubi-tehaddi', 'kurtubi', 'c. 1, s. 76', S(20855, 82), 'وجه التحدي في القرآن', 'فصاحة ألفاظه'],
  ['kurtubi-on-yon', 'kurtubi', 'c. 1, s. 73', S(20855, 79), 'ووجوه إعجاز القرآن', 'وفي غيرها'],
  ['kurtubi-on-yon-son', 'kurtubi', 'c. 1, s. 75', S(20855, 81), 'ومنها: التناسب في جميع', 'من غير اختلاف'],
  ['kurtubi-2-23', 'kurtubi', 'c. 1, s. 232', S(20855, 238), 'ائتوا مقصور', 'عجزهم عنه'],
  ['kurtubi-2-239', 'kurtubi', 'c. 3, s. 223', S(20855, 1131), 'والرجال جمع راجل', 'ومشى على قدميه'],
  ['kurtubi-22-27', 'kurtubi', 'c. 12, s. 38', S(20855, 4528), 'رجالا" جمع راجل', 'وصحاب'],
  ['kurtubi-9-36', 'kurtubi', 'c. 8, s. 133', S(20855, 3075), 'هذه الآية تدل على أن الواجب', 'التي تعرفها العرب'],
  ['kurtubi-9-36-otuz', 'kurtubi', 'c. 8, s. 133', S(20855, 3075), 'وشهور العرب لا تزيد على ثلاثين', 'ما ينقص'],
  ['kurtubi-8-42', 'kurtubi', 'c. 8, s. 21', S(20855, 2963), 'فالدنيا كانت مما يلي المدينة', 'مما يلي مكة'],
  ['kurtubi-38-7', 'kurtubi', 'c. 15, s. 152', S(20855, 5693), 'يعنون ملة عيسى', 'وهي آخر الملل'],
  ['islamqa-latife', 'islamqa-sayisal-icaz', 'Soru 69741', { d: 'islamqa-ar.html', url: 'https://islamqa.info/ar/answers/69741' }, 'ولم يفرقوا بين " اللطيفة', 'فأين الإعجاز في هذا'],
  ['islamqa-rumi', 'islamqa-sayisal-icaz', "Soru 69741; er-Rûmî'nin İttihâcâtü't-tefsîr (2/699-700) adlı eserinden naklen", { d: 'islamqa-ar.html', url: 'https://islamqa.info/ar/answers/69741' }, 'إن لفظ اليوم ورد', 'لاختلف الحساب عليه'],
  ['islamqa-katane', 'islamqa-sayisal-icaz', "Soru 69741; Eşref Katane'nin kitabından (s. 197) naklen", { d: 'islamqa-ar.html', url: 'https://islamqa.info/ar/answers/69741' }, 'وأن هذه الكتب تقوم', 'المحددة سلفا'],
];
const cikti = {};
for (const [id, kaynak, yer, { d, url }, bas, son] of istek) cikti[id] = { kaynak, yer, url, ozgun_metin: arasi(oku(d), bas, son), dil: 'ar', dogrulama: 'sayfadan betikle kopyalandı' };
const duz = (id, kaynak, yer, url, d, dil, metin) => {
  const h = oku(d).replace(/ - /g, ' - ');
  if (!h.includes(metin)) throw new Error('Metin sayfada yok: ' + id);
  cikti[id] = { kaynak, yer, url, ozgun_metin: metin, dil, dogrulama: 'sayfada birebir bulunduğu betikle denetlendi' };
};
duz('mckay', 'mckay-1999', 'Özet (abstract)', 'https://users.cecs.anu.edu.au/~bdm/codes/statsci/', 'mbbk.html', 'en', 'their result merely reflects on the choices made in designing their experiment and collecting the data for it');
duz('gelman', 'gelman-loken-2013', 's. 1', 'http://www.stat.columbia.edu/~gelman/research/unpublished/p_hacking.pdf', 'gl.txt', 'en', "it's easy to find a p < .05 comparison even if nothing is going on, if you look hard enough");
duz('islamweb', 'islamweb-349954', 'Fetva 349954', 'https://islamweb.net/en/fatwa/349954', 'iw.html', 'en', "The word ‘day’ is mentioned in the Quran with the definite article (al) and without it and as part of an adverbial phrase more than 400 times.");
writeFileSync(new URL('./alintilar.json', import.meta.url), JSON.stringify({ kayitlar: cikti, bulunamayanlar: ["Abdürrezzâk Nevfel, el-İ'câzü'l-adedî li'l-Kur'âni'l-Kerîm: kitabın kendisi açılamadı; bilgiler ikinci elden (Gânim Kaddûrî'nin makalesi, er-Rûmî'nin nakli).", "Fehd er-Rûmî, İttihâcâtü't-tefsîr 2/699-700: kitabın kendisi açılamadı; İslamQA nakli.", 'TDV İslâm Ansiklopedisi “i‘câzü’l-Kur’ân” maddesi: site 403 verdi.'] }, null, 1));
for (const [k, v] of Object.entries(cikti)) console.log(k, '|', v.ozgun_metin.slice(0, 330));
