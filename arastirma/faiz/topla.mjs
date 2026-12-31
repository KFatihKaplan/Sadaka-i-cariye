// Araştırma kayıtlarını üretir: alıntılar indirilen sayfalardan başlangıç/bitiş ibaresiyle ayıklanır, elle yazılmaz.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { sayfa } from './getir.mjs';
const B = dirname(fileURLToPath(import.meta.url));
const KIT = { kurtubi: 20855, taberi: 7798, razi: 23635, 'ibn-kesir': 8473, cessas: 7370, 'bidayetul-muctehid': 21739, 'el-mugni': 8463, 'el-hidaye': 11820, 'el-icma': 12445, 'minhacut-talibin': 12096, muslim: 711 };
const rakam = (s) => s.replace(/[٠-٩]/g, (c) => '٠١٢٣٤٥٦٧٨٩'.indexOf(c));
async function ham(kitap, no) {
  const { baslik } = await sayfa(kitap, no);
  const h = readFileSync(join(B, 'indirilen', `s-${kitap}-${no}.html`), 'utf8');
  let p = h.split(/<div class="nass[^>]*>/)[1].split(/<\/div>/)[0].replace(/<p class="hamesh"[\s\S]*?<\/p>/g, '');
  p = p.replace(/<sup[^>]*>[\s\S]*?<\/sup>/g, '').replace(/<\/p>/g, ' ').replace(/<[^>]+>/g, '').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&')
    .replace(/\s*[(«][٠-٩]+[)»]/g, '').replace(/⦗[٠-٩]+⦘/g, '').replace(/\s*\/\s*/g, ' ').replace(/\s+/g, ' ').trim();
  const c = baslik.match(/ج(\d+)/)?.[1], s = baslik.match(/ص(\d+)/)?.[1];
  return { p, yer: c ? `${c}/${s}` : `s. ${s}` };
}
const HAREKE = /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/;
const harf = (c) => ('أإآٱ'.includes(c) ? 'ا' : c === 'ى' ? 'ي' : c === 'ة' ? 'ه' : c);
function kes(metin, bas, son) {
  let y = ''; const k = [];
  for (let i = 0; i < metin.length; i++) if (!HAREKE.test(metin[i])) { y += harf(metin[i]); k.push(i); }
  const a = y.indexOf(bas); if (a < 0) throw new Error('başlangıç yok: ' + bas);
  const b = y.indexOf(son, a); if (b < 0) throw new Error('bitiş yok: ' + son);
  let e = b + son.length < k.length ? k[b + son.length] : metin.length;
  while (e < metin.length && /[﴾}»"\]]/.test(metin[e])) e++;
  return metin.slice(k[a], e).trim();
}
async function kayit([id, eser, parcalar, soru, aktarim, not = '']) {
  const cikti = [], yerler = [], url = [];
  for (const [no, bas, son, birlesik] of parcalar) {
    const { p, yer } = await ham(KIT[eser], no);
    cikti.push((birlesik ? '' : cikti.length ? '[…] ' : '') + kes(p, bas, son));
    if (!yerler.includes(yer)) yerler.push(yer);
    const u = `https://shamela.ws/book/${KIT[eser]}/${no}`; if (!url.includes(u)) url.push(u);
  }
  return { id, eser, soru, cilt_sayfa: yerler.join('; '), url, ozgun_metin: cikti.join(' '), turkce_aktarim: aktarim, dogrulama: 'sayfadan-kopyalandi', notlar: not };
}
const T = [
  ['kurtubi-ribanin-anlami', 'kurtubi', [[1256, 'والربا الذي عليه عرف الشرع', 'محرم باتفاق الامه']], 'Riba nedir?', 'Şeriatın örfünde riba iki şeydir: vadenin (nesâ) haramlığı ve fazlalık. Çoğu, Arapların borçluya “Öder misin, artırır mısın?” demesidir; borçlu malın sayısını artırır, alacaklı beklerdi. Bunların hepsi ümmetin ittifakıyla haramdır.'],
  ['kurtubi-beyi-riba-gibi', 'kurtubi', [[1264, 'اي انما الزياده عند حلول الاجل', 'انظر الي الميسره']], '2:275 “alışveriş de riba gibidir” sözü', 'Vade dolunca eklenen fazlayı akdin başındaki bedel gibi saydılar; Araplar ribanın başka türünü bilmezdi. Allah bunu haram kıldı, sözlerini reddetti ve ödeyemeyene genişliğe kadar süre verileceğini açıkladı.'],
  ['kurtubi-hikmet', 'kurtubi', [[1267, 'قال جعفر بن محمد', 'ليتقارض الناس'], [1267, 'وقال بعض الناس: حرمه الله', 'مهلكه للناس']], 'Hikmet', 'Ca’fer es-Sâdık: Allah ribayı insanlar birbirine borç versin diye haram kıldı. Bazıları: malları telef edip insanları helake götürdüğü için haram kıldı.'],
  ['kurtubi-mahk', 'kurtubi', [[1270, 'يعني في الدنيا اي يذهب بركته', 'يعني في الاخره']], '2:276', 'Dünyada bereketini giderir, çok olsa bile. Ahirette olduğu da söylenmiştir.'],
  ['kurtubi-buyuk-gunah', 'kurtubi', [[1272, 'دلت هذه الايه علي ان اكل الربا', 'ولا خلاف في ذلك']], '2:279', 'Ayet ribayı yemenin ve onunla iş görmenin büyük günahlardan olduğunu gösterir; bunda görüş ayrılığı yoktur.'],
  ['kurtubi-zulum', 'kurtubi', [[1273, 'فردهم تعالي مع التوبه', 'فتذهب اموالكم']], '2:279', 'Tevbe ile birlikte onları anaparalarına döndürdü: riba alarak zulmetmezsiniz, anaparanızdan bir şey tutularak zulme de uğramazsınız.'],
  ['kurtubi-kat-kat', 'kurtubi', [[1545, 'اشاره الي تكرار التضعيف', 'حاله التضعيف خاصه']], '3:130', '“Kat kat” ifadesi, katlamanın yıldan yıla tekrarına işarettir; yaptıklarının çirkinliğini göstermek için özellikle bu hal anılmıştır.'],
  ['taberi-vadeyi-uzat', 'taberi', [[3160, 'وذلك ان الذين كانوا ياكلون الربا', 'فكذبهم الله في قيلهم']], '2:275', 'Cahiliyede vade dolunca borçlu “vadeyi uzat, malını artırayım” derdi. “Bu riba, helal değil” denince “alışverişin başında da artırsak, vade dolunca da artırsak bizce birdir” derlerdi; Allah onları yalanladı.'],
  ['taberi-ticaret-kari', 'taberi', [[3160, 'الارباح في التجاره والشراء', 'وتاخيره دينه عليه']], '2:275', 'Ticaret, alım ve satımdaki kârları helal kıldı; ribayı, yani vadeyi uzatmaya karşılık alacaklının aldığı fazlayı haram kıldı.'],
  ['taberi-mahk', 'taberi', [[3162, 'ينقص الله الربا فيذهبه', 'فيذهبه'], [3162, 'يضاعف اجرها لربها', 'وينميها له']], '2:276', 'Allah ribayı eksiltir ve giderir; sadakaların ecrini ise kat kat artırır.'],
  ['taberi-kalani-birakin', 'taberi', [[3166, 'اتركوا طلب ما بقي لكم', 'قبل ان تربوا عليها']], '2:278', 'Anaparalarınızın üstünde kalan fazlayı istemeyi bırakın.'],
  ['taberi-sakif', 'taberi', [[3167, 'كانت ثقيف قد صالحت', 'فاذنوا بحرب من الله ورسوله']], '2:278-279 iniş olayı', 'İbn Cüreyc: Sakîf’ten Amr b. Umeyr oğulları, Mugīre oğullarından cahiliyeden kalan ribayı istedi; onlar İslam’da ödemeyi reddetti. Mekke valisi Attâb b. Esîd durumu Resûlullah’a yazdı, bu ayetler indi.', 'Taberî bunu İbn Cüreyc’in sözü olarak verir; senedinde sahabi adı geçmez.'],
  ['taberi-yuz-ikiyuz-dortyuz', 'taberi', [[3888, 'انما كان الربا في الجاهليه', 'تكون مائه'], [3889, 'فيجعلها الي قابل مائتين', 'او يقضيه', true]], '3:130', 'İbn Zeyd babasından (Zeyd b. Eslem): Cahiliyede riba katlamada ve hayvanın yaşındaydı. Vade dolunca “Öder misin, artırır mısın?” derdi. Parada, borçlunun elinde yoksa ertesi yıl ikiye katlardı: yüz ise iki yüz, yine yoksa dört yüz; ödeyinceye kadar her yıl katlardı.'],
  ['razi-nesie-ribasi', 'razi', [[1219, 'اما ربا النسيئه فهو الامر', 'يتعاملون به']], 'Riba nedir?', 'Nesîe ribası cahiliyede bilinen ribadır: her ay belli bir miktar almak üzere mal verir, anapara baki kalırdı. Vade dolunca anaparayı ister, borçlu ödeyemezse hem borcu hem vadeyi artırırlardı.'],
  ['razi-karsiliksiz-mal', 'razi', [[1221, 'الربا يقتضي اخذ مال الانسان', 'من غير عوض محرما']], 'Hikmet 1', 'Riba, insanın malını karşılıksız almayı gerektirir; insanın malının büyük bir dokunulmazlığı vardır.'],
  ['razi-itiraz-firsat', 'razi', [[1221, 'لم لا يجوز ان يكون لبقاء', 'لا ينفك عن نوع ضرر']], 'İtiraz: paranın kullanımının karşılığı', 'İtiraz: Para borçluda kaldığı sürece sahibi onunla ticaret yapıp kazanabilirdi; fazlalık bunun karşılığı olamaz mı? Cevap: Bu kazanç vehmî bir şeydir, olabilir de olmayabilir de; alınan fazlalık ise kesindir. Kesin olanı vehmî olan için vermek bir tür zarardan uzak değildir.'],
  ['razi-calisma', 'razi', [[1221, 'الله تعالي انما حرم الربا من حيث', 'والصناعات والعمارات']], 'Hikmet 2', 'Riba insanları kazanç yollarıyla uğraşmaktan alıkoyar; oysa dünyanın düzeni ancak ticaret, meslek, sanat ve imarla yürür.'],
  ['razi-iyilik', 'razi', [[1221, 'انه يفضي الي انقطاع المعروف', 'والمعروف والاحسان']], 'Hikmet 3', 'Riba, insanlar arasında borç vererek iyilik etmenin kesilmesine yol açar.'],
  ['razi-zengin-fakir', 'razi', [[1221, 'ان الغالب ان المقرض يكون غنيا', 'برحمه الرحيم']], 'Hikmet 4', 'Çoğunlukla borç veren zengin, borç alan fakirdir. Ribaya izin vermek, zengine zayıf fakirden fazladan mal alma imkânı vermektir; bu Rahîm olanın rahmetine uymaz.'],
  ['razi-nass-yeter', 'razi', [[1221, 'ان حرمه الربا قد ثبتت بالنص', 'لا نعلم الوجه فيه']], 'Delil–hikmet farkı', 'Ribanın haramlığı nas ile sabittir; bütün yükümlülüklerin hikmetinin insanlarca bilinmesi gerekmez. Gerekçesini bilmesek de haram olduğuna kesin hükmetmek gerekir.'],
  ['ibn-kesir-anapara', 'ibn-kesir', [[766, 'اي: باخذ الزياده', 'ولا نقص منه']], '2:279', 'Fazlayı alarak zulmetmezsiniz; anaparanız düşürülerek zulme de uğramazsınız. Verdiğiniz ne ise eksiksiz, fazlasız sizindir.'],
  ['ibn-kesir-son-inenler', 'ibn-kesir', [[760, 'عن ابن عباس قال: اخر ما نزل', 'ايه الربا']], 'İniş zamanı', 'İbn Abbas: Resûlullah’a en son inen, riba ayetidir (Buhârî 4544).'],
  ['ibn-kesir-sakif', 'ibn-kesir', [[765, 'وقد ذكر زيد بن اسلم', 'فنزلت هذه الايه']], '2:278-279 iniş olayı', 'Zeyd b. Eslem, İbn Cüreyc, Mukâtil b. Hayyân ve Süddî bu ayetlerin Sakîf’ten Amr b. Umeyr oğulları ile Mahzûm’dan Mugīre oğulları hakkında indiğini zikreder.'],
  ['ibn-kesir-mana-suret', 'ibn-kesir', [[761, 'قالوا: وما يشهد عليه ويكتب', 'لا بصورته']], 'Görünüşte meşru akit', 'Ribaya ancak dışı meşru bir akit gibi gösterilip içi bozuk olduğunda şahitlik edilir ve yazılır; itibar akdin görünüşüne değil anlamınadır.'],
  ['razi-ibn-abbas', 'razi', [[1219, 'المروي عن ابن عباس انه كان لا يحرم', 'انه رجع عنه']], 'İbn Abbas’ın görüşü', 'İbn Abbas’ın yalnız ilk türü (nesîe ribasını) haram saydığı, sonra bundan döndüğü rivayet edilir.'],
  ['cessas-vade-bedeli', 'cessas', [[719, 'انه معلوم ان ربا الجاهليه', 'حظر ان يؤخذ للاجل عوض']], 'Riba nedir?', 'Cahiliye ribası, şart koşulan fazlalıkla verilen vadeli borçtu; fazlalık vadenin bedeliydi. Allah bunu iptal edip haram kıldı; vade için bedel alınmasını yasakladı.'],
  ['cessas-kat-kat', 'cessas', [[987, 'وفي هذا دلاله علي ان المخصوص بالذكر', 'وحرم الربا']], '3:130', 'Âl-i İmrân 130’da “kat kat” kaydının geçmesi, kat kat olmayanın helal olduğunu göstermez; riba bu nitelikte olsa da olmasa da yasaktır. Öyle olsaydı bile “Allah ribayı haram kıldı” sözüyle bu delalet kalkmış olurdu.'],
];
const F = [
  ['ibn-munzir-icma', 'el-icma', '', [[99, 'واجمعوا علي ان السلف اذا شرط', 'اخذه الزياده ربا']], 'Şartlı fazlalık', 'Borç verenin, ödünç alana hediye veya fazlalık şart koşup bunun üzerine borç vermesi hâlinde alınan fazlalığın riba olduğunda icmâ etmişlerdir.', 'Dijital nüshada “عشر السلف” biçiminde bir dizgi hatası var; metin değiştirilmedi. Aynı söz el-Muğnî 4/240’ta düzgün geçer.'],
  ['mugni-sartli-fazlalik', 'el-mugni', 'hanbeli', [[1703, 'وكل قرض شرط فيه ان يزيده', 'اخرجه عن موضوعه']], 'Şartlı fazlalık', 'Fazla ödenmesi şart koşulan her borç ihtilafsız haramdır; İbnü’l-Münzir icmâ nakleder. Çünkü borç bir yardım ve yakınlık akdidir; fazlalık şartı onu amacından çıkarır.'],
  ['mugni-gonullu', 'el-mugni', 'hanbeli', [[1705, 'ان النبي - صلي الله عليه وسلم - استسلف بكرا', 'خيركم احسنكم قضاء']], 'Şartsız fazlalık', 'Hz. Peygamber genç bir deve ödünç almış, daha iyisini vermiş ve “En hayırlınız, borcunu en güzel ödeyendir” buyurmuştur.'],
  ['bidaye-cahiliye', 'bidayetul-muctehid', '', [[605, 'صنف متفق عليه', 'العباس بن عبد المطلب']], 'Cahiliye ribası', 'Zimmetteki borçta riba iki türdür; üzerinde ittifak edileni cahiliye ribasıdır: fazlasıyla borç verir ve “bana süre ver, sana artırayım” derlerdi.'],
  ['bidaye-ibn-abbas', 'bidayetul-muctehid', '', [[605, 'واما الربا في البيع فان العلماء اجمعوا', 'لا ربا الا في النسيئه']], 'İbn Abbas’ın görüşü', 'Alışverişte ribanın vade ve fazlalık olarak iki tür olduğunda icmâ vardır; İbn Abbas’tan fazlalık ribasını kabul etmediği rivayeti hariç.'],
  ['bidaye-zahiri', 'bidayetul-muctehid', '', [[606, 'فقال قوم منهم اهل الظاهر', 'وان ما عداها لا يمتنع'], [607, 'اما قوم نفوا القياس في الشرع', 'وهم الظاهريه']], 'Kıyası reddedenler', 'Zâhirîlere göre fazlalık yasağı yalnız bu altı maldadır; çünkü kıyası kabul etmezler.'],
  ['bidaye-adalet', 'bidayetul-muctehid', '', [[608, 'انه يظهر من الشرع ان المقصود', 'مقاربه التساوي']], 'Amaç', 'Ribanın haram kılınmasıyla amaçlanan, ondaki büyük aldanmadır (gabn); alışverişte adalet, eşitliğe yaklaşmaktır.'],
  ['bidaye-maliki-illet', 'bidayetul-muctehid', 'maliki', [[606, 'فالذي استقر عليه حذاق المالكيه', 'فالصنف الواحد من المدخر المقتات'], [606, 'واما العله عندهم في منع التفاضل', 'وقيما للمتلفات']], 'İllet', 'Mâlikîlerin yerleşik görüşü: dört yiyecekte illet, aynı cinsten olup saklanabilir temel gıda olmak; altın ve gümüşte ise aynı cinsten olup değer ölçüsü (para) olmaktır.'],
  ['bidaye-safii-illet', 'bidayetul-muctehid', 'safii', [[607, 'واما الشافعيه: فعله منع', 'مع اتفاق الصنف الواحد']], 'İllet', 'Şâfiîlere göre dört yiyecekte illet, aynı cinsten yiyecek olmaktır.'],
  ['hidaye-illet', 'el-hidaye', 'hanefi', [[636, 'الربا محرم في كل مكيل', 'فالعله عندنا الكيل'], [637, 'مع الجنس والوزن مع الجنس', 'والوزن مع الجنس', true]], 'İllet', 'Riba, kendi cinsiyle fazlalıklı satılan her ölçülen veya tartılan malda haramdır; bizde illet, cins birliğiyle birlikte ölçü veya tartıdır.'],
  ['minhac-yiyecek', 'minhacut-talibin', 'safii', [[115, 'اذا بيع الطعام بالطعام', 'واشترط الحلول والتقابض'], [115, 'والنقد بالنقد كطعام بطعام', 'كطعام بطعام']], 'İllet', 'Yiyecek yiyecekle satılırken aynı cinstense peşinlik, eşitlik ve karşılıklı teslim şarttır; cinsler farklıysa fazlalık caizdir ama peşinlik ve teslim şarttır. Para da para karşılığında böyledir.'],
  ['mugni-illet', 'el-mugni', 'hanbeli', [[1468, 'فروي عن احمد في ذلك ثلاث روايات', 'مكيل جنس']], 'İllet', 'Ahmed b. Hanbel’den üç rivayet vardır; en meşhuruna göre altın ve gümüşte illet aynı cinsten tartılan, dört malda aynı cinsten ölçülen mal olmaktır.'],
];
const H = [
  ['riba-yiyene-lanet-muslim-1598', 4843, 'حدثنا', 'هم سواء', '1598', 'كتاب البيوع', 'Câbir b. Abdullah', 'Câbir anlatıyor: Resûlullah (s.a.v.) ribayı yiyene, yedirene, yazana ve ona şahitlik eden iki kişiye lanet etti ve “Onlar eşittir” buyurdu.'],
  ['alti-mal-muslim-1587', 4809, 'حدثنا', 'اذا كان يدا بيد', '1587', 'كتاب البيوع', 'Ubâde b. Sâmit', 'Ubâde b. Sâmit anlatıyor: Resûlullah (s.a.v.) buyurdu ki: “Altın altınla, gümüş gümüşle, buğday buğdayla, arpa arpayla, hurma hurmayla, tuz tuzla; misli misline, eşit ve peşin (değiştirilir). Bu cinsler farklı olursa, peşin olmak şartıyla dilediğiniz gibi satın.”'],
  ['bilal-hurma-muslim-1594', 4832, 'حدثنا', 'ثم اشتر به', '1594', 'كتاب البيوع', 'Ebû Saîd el-Hudrî', 'Ebû Saîd anlatıyor: Bilâl (iyi cins) bernî hurması getirdi. Resûlullah (s.a.v.) “Bu nereden?” diye sordu. Bilâl, “Elimizde kalitesiz hurma vardı; Peygamber yesin diye onun iki ölçeğini bunun bir ölçeğine sattım” dedi. Resûlullah şöyle buyurdu: “Eyvah! Bu, ribanın ta kendisi. Böyle yapma; hurma almak istediğinde elindekini ayrı bir satışla sat, sonra onun bedeliyle al.”'],
  ['cahiliye-ribasi-kaldirildi-muslim-1218', 3495, 'ان دماءكم واموالكم', 'فانه موضوع كله', '1218', 'كتاب الحج', 'Câbir b. Abdullah', 'Câbir, Vedâ haccını anlatırken Resûlullah’ın (s.a.v.) Arafat’taki hutbesini aktarır: “Kanlarınız ve mallarınız; bu gününüzün, bu ayınızın, bu beldenizin haramlığı gibi birbirinize haramdır. Bilin ki cahiliye işlerinden her şey ayaklarımın altındadır, kaldırılmıştır. […] Cahiliye ribası da kaldırılmıştır. Kaldırdığım ilk riba, bizim ribamız, Abbas b. Abdülmuttalib’in ribasıdır; onun tamamı kaldırılmıştır.”'],
];
const tefsir = []; for (const t of T) { try { tefsir.push(await kayit(t)); } catch (e) { console.error('✗', t[0], e.message); } }
const fikih = []; for (const [id, eser, mezhep, p, nokta, akt, not] of F) { try { const k = await kayit([id, eser, p, nokta, akt, not]); fikih.push({ ...k, mezhep, nokta }); } catch (e) { console.error('✗', id, e.message); } }
const hadis = [];
for (const [id, no, bas, son, numara, bolum, ravi, akt] of H) {
  try {
    const { p, yer } = await ham(711, no);
    hadis.push({ id, eser: 'muslim', bolum, numara, numaralandirma: `Muhammed Fuâd Abdülbâkī numarası; metin ve yer: et-Tab'a et-Türkiyye (âmire), ${yer}`, ravi, ozgun_metin: kes(p, bas, son).replace(/^\([٠-٩]+\)\s*/, ''), sihhat: 'sahih', hukmu_veren: "Müslim'in Sahîh'inde yer alır", url: [`https://shamela.ws/book/711/${no}`], turkce_aktarim: akt, dogrulama: 'sayfadan-kopyalandi', notlar: '' });
  } catch (e) { console.error('✗', id, e.message); }
}
// Elmalılı: PDF metninde ş/ğ/Ş/İ harfleri kayıptır (U+FFFD). Aynı dosyanın djvu metninde ş "§" olarak ayrışır;
// kayıp harfler aşağıdaki sıralı listelerle geri konur ve sayı tutmazsa betik durur.
const elm = readFileSync(join(B, 'indirilen', 'elm-pdf.txt'), 'utf8').replace(/\s+/g, ' ');
const E = [
  ['elm-cahiliye-borcu', 's. 953', 'Her hangi bir borçta', 'mislini bulurdu.', 'ğğ', 'Vade gelip borçlu veremezse “artır” derdi; vade yenilendikçe borç artar, arta arta aslının bir veya birkaç mislini bulurdu.'],
  ['elm-bugunku-faiz', 's. 953', 'Cihanın bu günkü faiz', 'tebdil etmez.', 'şşğşğ', 'Bugünkü dünya faiz işlemleri de mahiyetçe cahiliye âdetinden başka bir şey değildir; oranın ve şeklin değişmesi işlemin mahiyetini değiştirmez.'],
  ['elm-ticaret-farki', 's. 952', 'On kuru', 'bedelsiz verilmi� bir ziyadedir.', 'şşşğşşğğşğğğşşş', 'On kuruşa alınanı on bire satmak kârdır; borçta alınan fazla ise karşılıksız bir ziyadedir.'],
  ['elm-hayal-hakikat', 's. 958', 'Alınan fazı görünür', 'bir hayaldır.', 'şşş', 'Alınan fazla belli bir maldır; karşılığı sayılan şey ise “olabilirdi” denen bir hayaldir.'],
  ['elm-kazanamazsa', 's. 959', 'O zavallı fakir de', 'mahvolur gider.', '', 'Zavallı borçlu “belki kazanırım” umuduyla alır; kazanabilirse faizciye verir, kazanamazsa mahvolur.'],
  ['elm-servet-inhisar', 's. 955', 'Fakat riba devam ettikçe', 'fakr azalmayacaktır.', '', 'Riba sürdükçe servetler tekelden kurtulmayacak, fakirlik azalmayacaktır.'],
  ['elm-faizci', 's. 956', 'Fâizci riba almak için', 'münhasır olur.', 'ğş', 'Faizci hep bir muhtaç gözetir; bedelsiz fazla, muhtacın emeğini karşılıksız alır ve sıkıntısını artırır.'],
];
E.push(['elm-inis-zamani', 's. 955', 'Ahkâmı riba, bı', 'müsadif bulunmu�tur.', 'şş', 'Riba hükümleri peygamberliğin son yıllarında, Mekke’nin fethi sıralarında indi; genel uygulaması Vedâ haccında ilan edildi.'], ['elm-inis-sirasi', 's. 955', 'ba\'dehü bu âyetler', 'gayei tekâmüldür.', '', 'Önce Âl-i İmrân’daki ayet, sonra bu ayetler indi; bu, ribanın kaldırılmasının bir olgunlaşma hedefi olduğunu gösterir.']);
const elmalili = [];
for (const [id, yer, bas, son, harfler, oz] of E) {
  const a = elm.indexOf(bas); const b = elm.indexOf(son, a);
  if (a < 0 || b < 0) { console.error('✗', id, a, b); continue; }
  let m = elm.slice(a, b + son.length); const n = (m.match(/\uFFFD/g) ?? []).length;
  if (n !== harfler.length) { console.error('✗', id, `kayıp harf ${n} ≠ ${harfler.length}:`, m); continue; }
  let i = 0; m = m.replace(/\uFFFD/g, () => harfler[i++]);
  elmalili.push({ id, ayet: '2:275', cilt_sayfa: yer, url: 'https://archive.org/download/Elmalili-Tefsiri/2-Bakara.pdf', ozgun_metin: m, ozet: oz, dogrulama: 'sayfadan-kopyalandi', notlar: 'PDF’de kayıp ş/ğ harfleri betikte sırayla geri kondu; basılı nüshayla karşılaştırılmadı.' });
}
// Çağdaş kaynaklar: kısa alıntının indirilen sayfada birebir bulunduğu denetlenir.
const duz = (f) => readFileSync(join(B, 'indirilen', f), 'utf8').replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ');
const C = [
  ['iifa-10', 'iifa', 'Karar no. 10 (10/2), Cidde, 1985', 'https://iifa-aifi.org/en/32234.html', 'iifa10.html', 'en', 'the increase (or interest) on loan at the inception of its agreement are both forms of usury, which are therefore prohibited in Shariah.', 'Vadesi gelmiş borca süre karşılığı eklenen fazlalık da, baştan şart koşulan faiz de ribadır ve haramdır.'],
  ['iifa-115-misli', 'iifa', 'Karar no. 115 (9/12), Riyad, 2000 (42 (4/5) sayılı kararı teyit eder)', 'https://iifa-aifi.org/en/32605.html', 'iifa115.html', 'en', 'debts must be settled in an identical resource, and fixed debts, whatever their origin, are not permissible to be tied to the level of prices.', 'Borç aynı para birimiyle misliyle ödenir; fiyat endeksine bağlanamaz.'],
  ['iifa-115-onlem', 'iifa', 'Karar no. 115 (9/12), Riyad, 2000', 'https://iifa-aifi.org/en/32605.html', 'iifa115.html', 'en', 'It is permissible for both parties, and as a precautionary measure against an expected inflation, to make the debt in terms of a medium other than the currency that will decline in value.', 'Enflasyona önlem olarak borç baştan altın, gümüş, mal veya daha istikrarlı bir para cinsinden kurulabilir.'],
  ['nber-saving-glut', 'mian-straub-sufi-saving-glut', 'özet', 'https://www.nber.org/papers/w26941', 'nber.html', 'en', 'this glut financed much of the rise in middle-class borrowing before 2008 and the expansion of federal debt thereafter.', 'ABD’de 1980’lerden beri en zengin %1’in tasarrufu hızla arttı; bu birikim, 2008 öncesinde orta sınıfın artan borçlanmasının büyük bölümünü finanse etti.'],
  ['qje-indebted-demand', 'mian-straub-sufi-indebted-demand', 's. 2243 (özet)', 'https://econpapers.repec.org/RePEc:oup:qjecon:v:136:y:2021:i:4:p:2243-2307.', 'mian2.html', 'en', 'large debt burdens lower aggregate demand', 'Büyük borç yükleri toplam talebi düşürür.'],
  ['gamal-fetva', 'el-gamal-islamic-finance', 's. 9', 'https://assets.cambridge.org/97805218/64145/excerpt/9780521864145_excerpt.pdf', 'cam.txt', 'en', 'most jurists, including all those involved in the area of Islamic finance, vehemently opposed the fatwa.', 'Ezher’e bağlı enstitünün Aralık 2002 fetvası, getirisi önceden belirlenen banka mevduatını yatırım vekâleti sayıp caiz gördü; fakihlerin çoğu şiddetle karşı çıktı.'],
  ['gamal-fakir-toplum', 'el-gamal-islamic-finance', 's. 10', 'https://assets.cambridge.org/97805218/64145/excerpt/9780521864145_excerpt.pdf', 'cam.txt', 'en', 'In societies with pervasive poverty, the cooperative charitable lending rule provides transfers from fortunate individuals born with wealth to those less fortunate.', 'Glaeser ve Scheinkman eski faiz yasaklarını bir tür önceden yapılmış sosyal sigorta diye açıklar: yoksulluğun yaygın olduğu toplumda karşılıksız borç kuralı imkânı olandan olmayana aktarım sağlar.'],
  ['tantavi-1992', 'darul-ifta-misir', 'fetva no. 6472, 16 Ocak 1992 (Muhammed Seyyid Tantâvî)', 'https://www.dar-alifta.org/ar/Fatwa/Details/17085/', 'ifta.html', 'ar', 'وهو راضٍ كل الرضا بما تعطيه له هذه الجهة من أرباح، فإننا لا نرى بأسًا في ذلك، والأرباح حلال إن شاء الله تعالى', 'Kişi bankayı, parasını meşru yollarla işletmesi için vekil kılma niyetiyle hareket ediyor ve verilen kâra razı oluyorsa bunda sakınca görmeyiz.'],
  ['varelci-enflasyon', 'varelci-enflasyon-farki', 'öz', 'https://dergipark.org.tr/tr/pub/ihad/article/1271031', 'varelci.html', 'tr', 'enflasyon farkını ödemeyi kabul etmeyen temel görüşün yanı sıra enflasyon farkının ödenmesini kabul eden bazı görüşler yer almıştır.', 'Mezheplerde temel görüş enflasyon farkını kabul etmemektir; ancak akitten sonra ortaya çıkan enflasyon için farkı kabul eden görüşler de vardır.'],
  ["gamal-iktisat-itirazi", "el-gamal-islamic-finance", "s. 9", "https://assets.cambridge.org/97805218/64145/excerpt/9780521864145_excerpt.pdf", "cam.txt", "en", "economists and economically oriented lawyers often view these laws as inefficient and anomalous.", "İktisatçılar ve iktisadi yaklaşımı benimseyen hukukçular faiz sınırlamalarını çoğu kez verimsiz ve tuhaf bulur."],
];
const cagdas = [];
for (const [id, eser, yer, url, dosya, dil, alinti, akt] of C) {
  if (!duz(dosya).includes(alinti)) { console.error('✗ alıntı sayfada yok', id); continue; }
  cagdas.push({ id, eser, cilt_sayfa: yer, url, dil, ozgun_metin: alinti, turkce_aktarim: akt, dogrulama: 'sayfadan-kopyalandi' });
}
const yaz = (ad, v) => writeFileSync(join(B, ad), JSON.stringify(v, null, 2) + '\n');
yaz('hadisler.json', { kayitlar: hadis, bulunamayanlar: ['sunnah.com otomatik erişime kapalıydı (Cloudflare denetimi); hadis metinleri shamela.ws üzerindeki Müslim baskısından alındı.'] });
yaz('tefsirler.json', { eserler: Object.keys(KIT), kayitlar: tefsir, elmalili_tefsir: elmalili });
yaz('fikih.json', { kayitlar: fikih });
yaz('cagdas.json', { kayitlar: cagdas, bulunamayanlar: ['UNCTAD, TDV İslâm Ansiklopedisi, Fordham makalesinin tam metni ve sunnah.com otomatik erişime kapalıydı; bunlara dayanan iddia yazılmadı.', 'Din İşleri Yüksek Kurulu’nun faiz/enflasyon farkı kararının birincil metnine ulaşılamadı.'] });
console.log(cagdas.length, hadis.length, tefsir.length, fikih.length, elmalili.length);
if (process.argv.includes('--goster')) for (const k of [...hadis, ...tefsir, ...fikih, ...elmalili]) console.log(`\n${k.id} [${k.cilt_sayfa ?? k.numaralandirma}]\n${k.ozgun_metin}`);
