// Araştırma kayıtlarını üretir: indirilen Shamela sayfalarından alıntıları çapalarla (harekesiz eşleme) kopyalar.
// Arapça elle yazılmaz; aşağıdaki çapalar yalnız aramada kullanılır. node kaydet.mjs
import { writeFileSync } from 'node:fs';import { dirname, join } from 'node:path';import { fileURLToPath } from 'node:url';
import { sayfa } from './getir.mjs';
const BURASI = dirname(fileURLToPath(import.meta.url));
const HAREKE=/[\u064B-\u065F\u0670\u0640]/;
function kes(metin,bas,son,id){const h=[];let y='';for(let i=0;i<metin.length;i++)if(!HAREKE.test(metin[i])){y+=metin[i];h.push(i)}
 const a=y.indexOf(bas);if(a<0)throw Error(`${id}: baş çapası yok: ${bas}`);const b=son?y.indexOf(son,a):y.length-1;if(b<0)throw Error(`${id}: son çapası yok: ${son}`);
 const bitis=son?b+son.length:y.length;return metin.slice(h[a],bitis<h.length?h[bitis]:metin.length).trim()}
async function kayit(id,eser,yer,k,s,parcalar,ek){const sonuc=[];for(const [b,e,ss] of parcalar)sonuc.push(kes((await sayfa(k,ss??s)).metin,b,e,id));
 const ozgun=sonuc.join(' […] ').replace(/⦗[٠-٩]+⦘\s*/g,'');return{id,eser,cilt_sayfa:yer,url:`https://shamela.ws/book/${k}/${s}`,ozgun_metin:ozgun,dogrulama:'sayfadan-kopyalandi (betikle)',...ek}}
const T=(...a)=>kayit(...a);
const tefsir=[
 await T('taberi-17-32','taberi','c. 14, s. 581',7798,10042,[['وقضى أيضا','نار جهنم']],{turkce_aktarim:'Allah zinaya yaklaşmamanızı da hükmetti; zina çirkin bir iştir. Yolu kötü bir yoldur, çünkü Allah’a isyan edenlerin yoludur ve sahibini cehenneme götürür.'}),
 await T('ibn-kesir-17-32','ibn-kesir','c. 5, s. 72',8473,2483,[['يقول تعالى ناهيا عباده عن الزنا','طريقا ومسلكا']],{turkce_aktarim:'Allah kullarını zinadan ve ona yaklaşmaktan, yani sebeplerine ve ona götüren şeylere bulaşmaktan meneder.'}),
 await T('kurtubi-17-32','kurtubi','c. 10, s. 253',20855,3970,[['قال العلماء: قوله تعالى','لا تدنوا من الزنى'],['والزنى من الكبائر','بحليلة الجار']],{turkce_aktarim:'Âlimler dedi ki: “Zinaya yaklaşmayın” sözü “zina etmeyin” demekten daha güçlüdür; zinanın yakınına varmayın demektir. Zina büyük günahlardandır; bunda ve çirkinliğinde görüş ayrılığı yoktur, hele komşunun eşiyle olursa.'}),
 await T('kurtubi-17-32-nesep','kurtubi','c. 10, s. 253-254',20855,3970,[['وينشأ عنه','ولد الغير'],['واتخاذه ابنا','باختلاط المياه',3971]],{turkce_aktarim:'Bundan başkasının çocuğunu kullanma, onu oğul edinme, miras ve neseplerin karışması gibi sonuçlar doğar.'}),
 await T('razi-kaffal-17-32','razi','c. 20, s. 331',23635,3575,[['قال القفال: إذا قيل','وساء سبيلا']],{turkce_aktarim:'Kaffâl: İnsana “buna yaklaşma” denmesi “bunu yapma” denmesinden daha pekiştiricidir. Sonra Allah bu yasağı, onun çirkin bir iş ve kötü bir yol olmasıyla gerekçelendirdi.'}),
 await T('razi-17-32-husn-kubuh','razi','c. 20, s. 331',23635,3575,[['واعلم أن الناس قد اختلفوا','ليس الأمر كذلك']],{turkce_aktarim:'Bir emir veya yasağın, o şeyin kendisine ait bir yön sebebiyle verildiği söylenebilir mi? Aklın iyiyi ve kötüyü bilebileceğini savunanlar evet, bunu reddedenler hayır der.'}),
 await T('razi-17-32-mefsedetler','razi','c. 20, s. 332',23635,3576,[['الزنا اشتمل على أنواع من المفاسد','وخراب العالم'],['وثانيها','والمقاتلة'],['وخامسها','ترتيب المنزل']],{turkce_aktarim:'Zina türlü zararlar taşır: nesep karışır, kişi çocuğun kendisinden olduğunu bilmez, onu yetiştirmez, çocuklar sahipsiz kalır; meşru bir bağ olmayınca kavga ve çatışma çıkar; eşlik yalnız şehvet değil, bir evi birlikte kurmaktır.'}),
 await T('ibn-kesir-24-30','ibn-kesir','c. 6, s. 41',8473,2947,[['هذا أمر من الله تعالى','بصره عنه سريعا']],{turkce_aktarim:'Bu, müminlere haram olan şeyden gözlerini sakınma emridir. Kasıt olmadan bakış düşerse hemen çevrilmelidir.'}),
 await T('ibn-kayyim-25-68','ed-da-ved-deva','s. 151',158,145,[['فقرن الزنى','والعمل الصالح']],{turkce_aktarim:'Allah zinayı şirk ve cana kıymayla birlikte andı; kul bunun gereğini tövbe, iman ve salih amelle kaldırmadıkça karşılığını kat kat azapta kalmak yaptı.'}),
 await T('vahidi-25-68','vahidi','s. 335',11314,332,[['أن ناسا من أهل الشرك','غفورا رحيما}']],{turkce_aktarim:'Şirk ehlinden çok adam öldürmüş ve çok zina etmiş kimseler “Söylediğin ve çağırdığın şey güzel; yaptıklarımızın bir kefareti olduğunu bize bildirsen” dediler; bunun üzerine Furkān 68-70 indi.'}),
];
const fikih=[
 await T('mugni-haram','el-mugni','c. 9, s. 34',8463,3948,[['الزنى حرام','وساء سبيلا']],{turkce_aktarim:'Zina haramdır ve büyük günahlardandır.'}),
 await T('ibn-rusd-tanim','bidayetul-muctehid','c. 4, s. 215',21739,903,[['فأما الزنى فهو','علماء الإسلام']],{turkce_aktarim:'Zina; nikâh, nikâh şüphesi ve mülk-i yemin dışında gerçekleşen her cinsel ilişkidir. Bunda genel olarak ittifak vardır.'}),
 await T('ibn-rusd-bekar','bidayetul-muctehid','c. 4, s. 219',21739,906,[['وأما الأبكار','ولا تغرب المرأة']],{turkce_aktarim:'Bekârın cezasının yüz değnek olduğunda icmâ vardır; sürgünde ayrılık vardır.'}),
 await T('ibn-rusd-recm','bidayetul-muctehid','c. 4, s. 218',21739,905,[['فإن المسلمين أجمعوا','أحاديث الرجم']],{turkce_aktarim:'Evlenmiş olanın cezasının recm olduğunda, heva ehlinden bir grup dışında, Müslümanlar icmâ etmiştir; cumhur bunu recm hadislerine dayandırır.'}),
 await T('mugni-recm-harici','el-mugni','c. 9, s. 35',8463,3949,[['وهذا قول عامة أهل العلم','للبكر والثيب']],{turkce_aktarim:'Recm, ilim ehlinin genelinin görüşüdür; Hâricîler dışında bir muhalif bilmiyoruz; onlar değneğin bekâr için de evli için de geçerli olduğunu söyledi.'}),
 await T('mugni-surgun','el-mugni','c. 9, s. 42',8463,3956,[['وإذا زنى الحر البكر','وغرب عاما']],{turkce_aktarim:'Hür bekâr zina ederse yüz değnek vurulur ve bir yıl sürgün edilir.'}),
 await T('ibn-rusd-dort-sahit','bidayetul-muctehid','c. 4, s. 223',21739,910,[['فإن العلماء اتفقوا','تكون بمعاينة'],['والظاهر من الشرع','سائر الحدود']],{turkce_aktarim:'Zinanın ispatı için dört âdil şahit şarttır. Şeriatın bu cezanın ispatını diğer hadlerden daha sıkı tutmak istediği görülür.'}),
 await T('mugni-imam','el-mugni','c. 9, s. 52',8463,3966,[['الأصل تفويض الحد','الإمام']],{turkce_aktarim:'Asıl olan, had cezasının devlet başkanına bırakılmasıdır.',notlar:'Bağlam: efendinin köleye had uygulaması tartışması; asıl kural olarak söylenir.'}),
 await T('mugni-mukrehe','el-mugni','c. 9, s. 59',8463,3973,[['ولا حد على مكرهة','استكرهوا عليه']],{turkce_aktarim:'Zorlanan kadına ceza yoktur; bunda bir muhalif bilmiyoruz.'}),
 await T('nevevi-mecazi-zina','serhu-sahihi-muslim','c. 16, s. 206',1711,3697,[['معنى الحديث أن','وإن قارب ذلك']],{turkce_aktarim:'Kimi gerçek zinaya düşer; kiminin “zina”sı ise mecazîdir: harama bakmak, dinlemek, dokunmak, bunun için yürümek, konuşmak veya kalpte kurmak. Son organ bunu ya gerçekleştirir ya gerçekleştirmez.'}),
 await T('ibn-kayyim-zincir','ed-da-ved-deva','s. 153',158,147,[['والنظر أصل عامة الحوادث','ألم ما بعده']],{turkce_aktarim:'Bakış hatırayı, o düşünceyi, o şehveti, o iradeyi doğurur; güçlenip kesin karara dönüşür ve bir engel çıkmadıkça fiil gerçekleşir. “Gözü sakınmaya sabretmek, sonrasının acısına sabretmekten kolaydır.”'}),
 await T('ibn-kayyim-dort-kapi','ed-da-ved-deva','s. 152',158,146,[['من حفظ هذه الأربعة','الأبواب الأربعة']],{turkce_aktarim:'Şu dördünü koruyan dinini korur: bakışlar, akla gelenler, sözler, adımlar. İnsan bu dört kapıda kendi kapıcısı olmalıdır.'}),
 await T('ibn-kayyim-hatira','ed-da-ved-deva','s. 154',158,148,[['وأما الخطرات','وقهر هواه'],['ولا تزال الخطرات','منى باطلة']],{turkce_aktarim:'Akla gelenleri gözeten nefsinin dizginini eline alır. Bunlar kalpte dönüp durdukça boş kuruntulara dönüşür.'}),
];
const hadisler=[
 await T('zinanin-payi-muslim-2657','muslim','2657',1727,6689,[['حدثنا إسحاق بن منصور','الفرج ويكذبه']],{ravi:'Ebû Hüreyre'}),
 await T('genc-izin-ahmed-22211','ahmed','22211',25794,18395,[['حدثنا يزيد بن هارون','يلتفت إلى شيء']],{ravi:'Ebû Ümâme el-Bâhilî'}),
 await T('en-buyuk-gunah-buhari-4761','buhari','4761',1681,7029,[['حدثنا مسدد','إلا بالحق']],{ravi:'Abdullah b. Mes‘ûd'}),
 await T('gencler-evlilik-buhari-5066','buhari','5066',1681,7549,[['حدثنا عمر بن حفص','له وجاء']],{ravi:'Abdullah b. Mes‘ûd'}),
 await T('bas-basa-buhari-5233','buhari','5233',1681,7814,[['حدثنا علي بن عبد الله','مع امرأتك']],{ravi:'İbn Abbas'}),
 await T('maiz-don-tevbe-et-muslim-1695','muslim','1695',1727,4371,[['عن سليمان بن بريدة','فرجع غير بعيد']],{ravi:'Büreyde'}),
];
hadisler.push(await T('icinden-gecen-buhari-5269','buhari','5269',1681,7873,[['حدثنا مسلم بن إبراهيم','أو تتكلم']],{ravi:'Ebû Hüreyre'}));
// Bab adı elle yazılmaz: sayfa başlığından alınır.
for(const h of hadisler){const [,kk,ss]=h.url.match(/(\d+)\/(\d+)$/);const b=(await sayfa(kk,ss)).cs.split(' - ');h.bolum=b[b.length-2]}
const veri=[
 {id:'who-gunluk',eser:'dso-cybe-bilgi-notu',cilt_sayfa:'“Key facts” ve “Prevention of STIs” bölümleri (erişim: 31 Aralık 2026)',url:'https://www.who.int/news-room/fact-sheets/detail/sexually-transmitted-infections-(stis)',ozgun_metin:'More than 1 million curable sexually transmitted infections (STIs) are acquired every day worldwide in people 15–49 years old, the majority of which are asymptomatic.',dogrulama:'sayfadan-kopyalandi'},
 {id:'who-korunma',eser:'dso-cybe-bilgi-notu',cilt_sayfa:'“Prevention of STIs” bölümü (erişim: 31 Aralık 2026)',url:'https://www.who.int/news-room/fact-sheets/detail/sexually-transmitted-infections-(stis)',ozgun_metin:'Although highly effective, condoms do not fully offer protection for STIs that cause extra-genital ulcers (i.e., syphilis or genital herpes).',dogrulama:'sayfadan-kopyalandi'},
 {id:'whisman',eser:'whisman-2016',cilt_sayfa:'c. 55, sy. 4, s. 713-723 (özet)',url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC4919212/',ozgun_metin:'discovering a partner affair was associated with a higher prevalence of past-year MDE and a lower level of marital adjustment',dogrulama:'özet, Europe PMC API’sinden okundu; tam metin okunmadı'},
 {id:'smith',eser:'smith-wolfinger-2024',cilt_sayfa:'c. 45, sy. 3, s. 674-696 (özet)',url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC10989935/',ozgun_metin:'Premarital sex predicts divorce, but we do not know why.',dogrulama:'özet, Europe PMC API’sinden okundu; tam metin okunamadı (site engeli)'},
];
const yaz=(ad,o)=>writeFileSync(join(BURASI,ad),JSON.stringify(o,null,2)+'\n');
yaz('tefsirler.json',{konu:'zina',kayitlar:tefsir});yaz('fikih.json',{konu:'zina',kayitlar:fikih});yaz('hadisler.json',{konu:'zina',kayitlar:hadisler});yaz('veri.json',{konu:'zina',kayitlar:veri,bulunamayanlar:['İsrâ 32 için iniş olayı: Vâhidî, Esbâbü’n-nüzûl, İsrâ bölümünde (shamela 11314/284-294) kayıt yok.','Elmalılı, İsrâ 32: archive.org kopyasında yalnız meal satırı görüldü, ayrı açıklama bulunamadı; alıntılanmadı.','sunnah.com robot denetimi verdiği için kullanılmadı; hadisler Shamela’daki baskılardan alındı.','Smith–Wolfinger 2024 ve Whisman 2016 tam metinleri açılamadı.']});
for(const k of [...tefsir,...fikih,...hadisler])console.log(k.id,'|',k.ozgun_metin.length,k.ozgun_metin.slice(0,50),'…',k.ozgun_metin.slice(-60));
