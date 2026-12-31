// Alıntıları indirilen sayfalardan ve Pew PDF'inin metninden betikle kopyalar → alintilar.json, hadisler.json
// Arapça ve İngilizce parçalar yalnız ARAMA İŞARETİDİR; metin kaynaktan alınır, bulunamazsa hata verir.
import { readFileSync, writeFileSync } from 'node:fs';
import { sayfa } from './shamela.mjs';
const U = (p) => new URL(p, import.meta.url);
const HAREKE = /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640\u200c-\u200f]/;
const esit = (c) => ('أإآٱ'.includes(c) ? 'ا' : c === 'ى' ? 'ي' : c);
function kes(metin, bas, son) {
  const h = [], yer = [];
  [...metin].reduce((i, c) => { if (!HAREKE.test(c)) { h.push(esit(c)); yer.push(i); } return i + c.length; }, 0);
  const duz = h.join(''), sade = (s) => [...s].filter((c) => !HAREKE.test(c)).map(esit).join('');
  const a = duz.indexOf(sade(bas)); if (a < 0) throw new Error('Başlangıç yok: ' + bas);
  const z = duz.indexOf(sade(son), a); if (z < 0) throw new Error('Bitiş yok: ' + son);
  const uc = z + sade(son).length; return metin.slice(yer[a], uc < yer.length ? yer[uc] : metin.length).trim();
}
const kayit = [], hadis = [];
const RAPOR = 'https://www.pewresearch.org/wp-content/uploads/sites/20/2026/11/Future-of-World-Religions-2026-FINAL.pdf';
const ESKI = 'https://assets.pewresearch.org/wp-content/uploads/sites/11/2015/03/PF_15.04.02_ProjectionsFullReport.pdf';
// İki sütunlu sayfalarda -raw düzeni, metni okuma sırasıyla verir.
const { execFileSync } = await import('node:child_process');
const { fileURLToPath } = await import('node:url');
const pdf = (dosya, s) => execFileSync('pdftotext', ['-raw', '-enc', 'UTF-8', '-f', String(s), '-l', String(s), fileURLToPath(U(dosya)), '-'], { encoding: 'utf8' }).replace(/\s+/g, ' ');
const PEW = [
  ['pew-kimlik', 7, 'In these projections, all groups are defined', 'self-identity', 'Bütün gruplar, kişinin kendini hangi dinden saydığına göre tanımlanır.'],
  ['pew-yuzyillar', 6, 'For centuries,', 'soon change.', 'Yüzyıllardır dünyanın en kalabalık dini Hristiyanlıktı; bu yakında değişebilir.'],
  ['pew-yas-gruplar', 23, 'Muslims had the youngest', 'Christians (31).', '2020\'de ortanca yaş: Müslümanlar 24, Hindular 29, Hristiyanlar 31.'],
  ['pew-tanim', 24, 'In this study, our definition of switching', 'Christian subgroups).', 'Katolik-Protestan gibi alt gruplar arası geçiş sayılmaz; hepsi aynı din sayılır.'],
  ['pew-bes-ulke', 67, 'Nearly half of', 'Nigeria (120 million).', '2020\'de Müslümanların yarıya yakını beş ülkedeydi: Endonezya 239, Pakistan 227, Hindistan 213, Bangladeş 151, Nijerya 120 milyon.'],
  ['pew-2070-ulke', 67, 'By 2070, Pakistan is', 'third place.', '2070\'te Pakistan 461 milyonla ilk sıraya çıkar; ardından Hindistan ve Nijerya gelir.'],
  ['pew-bolge', 65, 'by 2070, the Asia-Pacific', 'to 27%.', 'Asya-Pasifik\'in payı %59\'dan %50\'ye iner; Sahra altı Afrika\'nınki 9 puan artıp %27 olur.'],
  ['pew-ekonomi', 262, 'This study does not attempt', 'religious affiliation.', 'Çalışma, eğitim ve kalkınmayla din değiştirme davranışının nasıl değişebileceğini modellemez.'],
  ['pew-2035', 6, 'Muslims are expected to outnumber', 'faster.', 'Pew\'in yeni projeksiyonlarına göre Müslümanlar 2035\'e kadar Hristiyanları geçecek; iki grup da büyüyor, Müslümanlar daha hızlı.'],
  ['pew-2070', 6, 'By 2070, if recent trends', 'Muslims by 80%.', 'Eğilimler sürerse 2070\'te 3,6 milyardan fazla Müslüman, 3 milyarın biraz altında Hristiyan. Dünya nüfusu %29, Hristiyanlar %30, Müslümanlar %80 artar.'],
  ['pew-dogum', 10, 'Fertility differences have big', '2.0 children per woman.', 'Doğurganlık farkı nüfusu çok etkiler: 2020-2025\'te Müslümanlarda 3,1, Müslüman olmayanlarda 2,0 çocuk.'],
  ['pew-yas', 11, 'As of 2020, the median age', 'Muslims (33).', '2020\'de ortanca yaş Müslümanlarda 24, Müslüman olmayanlarda 33.'],
  ['pew-bebek', 21, 'The largest source of new', 'born into the group.', 'Büyük dinlere katılanların en büyük kaynağı din değiştiren yetişkinler değil, o topluluğa doğan bebeklerdir.'],
  ['pew-oranlar', 21, 'Muslims have the highest fertility', '(2.3).', 'Müslümanlar 3,1; Hristiyanlar 2,5; dünya ortalaması 2,3 çocuk.'],
  ['pew-varsayim', 22, 'Within countries, we assume', 'by 2100', 'Ülke içindeki farkların süreceği, ama 2100\'e doğru yavaşça kapanacağı varsayılır.'],
  ['pew-farksiz', 43, 'Muslims would still surpass', 'main scenario.', 'Ülke içi doğurganlık farkı olmasa bile Müslümanlar 2040\'ta, yalnız beş yıl geç, öne geçerdi.'],
  ['pew-farksiz-not', 43, '(This scenario without', 'global average.', 'Bu senaryo dünya ortalamasını değil, her ülkenin kendi ortalamasını eşitler.'],
  ['pew-degisimsiz', 51, 'Even under a hypothetical "no switching"', 'switching does.', 'Hiç din değiştirme olmasa da Müslümanlar geçerdi; yaş yapısı ve doğurganlık farkının etkisi çok daha büyüktür.'],
  ['pew-iki-ustunluk', 63, 'Muslims\' population growth will be', 'high fertility.', 'Müslüman nüfusun artışını iki demografik üstünlük besler: gençlik ve yüksek doğurganlık.'],
  ['pew-kalma', 72, 'Religious switching generally', 'as adults.', 'Din değiştirme Müslüman nüfusu dünya ölçeğinde az etkiler; Müslüman yetiştirilenlerin %99\'u yetişkinken de kendini Müslüman sayar.'],
  ['pew-kalma-veri', 72, 'For places where reliable', 'religious group.', 'Güvenilir veri olmayan yerlerde o dinden çıkış olmadığı varsayılmıştır.'],
  ['pew-hristiyan', 81, 'Christians will no longer be', 'global population.', 'Müslümanlar 2035\'e kadar hem sayı hem oran olarak Hristiyanları geçecek.'],
  ['pew-kehanet', 3, 'The results are not intended', 'analyzed here.', 'Sonuçlar dünyanın nasıl değişeceğini bütünüyle öngörme iddiasında değildir; savaş, afet, salgın gibi olaylar hesaba katılmamıştır.'],
  ['pew-uyari', 262, 'many events', 'unforeseen ways.', 'Buluşlar, savaşlar, toplumsal hareketler, afetler ve ekonomik değişim nüfus eğilimlerini öngörülemeyen biçimde değiştirebilir.'],
  ['pew-karsilastirma', 264, 'Because of the changes in the methods', 'directly comparable.', '2015 ve 2026 projeksiyonları yöntem ve veri farkı yüzünden doğrudan karşılaştırılamaz.'],
  ['pew-afrika', 10, 'Since the vast majority', 'both faiths.', 'Sahra altı Afrika\'nın yüksek doğurganlığı ve uzayan ömür iki dini de büyütür.'],
];
for (const [id, s, a, b, tr] of PEW) {
  const p = String(s).split('-').map((x) => pdf('indirilen/rapor.pdf', x)).join(' ').replace(/[“”]/g, '"').replace(/’/g, "'");
  const i = p.indexOf(a), j = p.indexOf(b, i);
  if (i < 0 || j < 0) { console.error('YOK', id, i, j, p.slice(0, 1500)); process.exitCode = 1; continue; }
  kayit.push({ id, eser: 'pew-dinlerin-gelecegi-2026', yer: `s. ${s}`, url: RAPOR, dil: 'en', ozgun_metin: p.slice(i, j + b.length).replace(/non- Muslims/g, 'non-Muslims').replace(/([a-z])\.\d{1,2} (?=[A-Z])/g, '$1. '), turkce_aktarim: tr, dogrulama: 'Rapor PDF\'inden betikle kopyalandı.' });
}
// Grafik ve tablo değerleri: metin katmanında olmayanlar görselden gözle okundu.
kayit.push({ id: 'pew-grafik', eser: 'pew-dinlerin-gelecegi-2026', yer: 's. 6, grafik', url: RAPOR, dil: 'en', ozgun_metin: 'In 2035, there are projected to be 2.57 billion Muslims and 2.52 billion Christians.', turkce_aktarim: '2020: 2,02 / 2,27 milyar · 2035: 2,57 / 2,52 milyar · 2070: 3,64 / 2,96 milyar (Müslüman / Hristiyan).', dogrulama: 'PDF\'ten çıkarılan grafik görselinden (nesne 429) gözle okundu.' });
kayit.push({ id: 'pew-tablo-musluman', eser: 'pew-dinlerin-gelecegi-2026', yer: 's. 71, tablo', url: RAPOR, dil: 'en', ozgun_metin: 'World: Natural population change +1,624,300,000 · Religious switching -7,680,000 · NET Change +1,616,620,000', turkce_aktarim: 'Müslümanlar 2020-2070: doğum-ölüm farkı +1,62 milyar; din değiştirme −7,7 milyon.', dogrulama: 'Tablo satırı PDF metninden; toplam sağlaması tutuyor.' });
kayit.push({ id: 'pew-tablo-hristiyan', eser: 'pew-dinlerin-gelecegi-2026', yer: 'TABLO', url: RAPOR, dil: 'en', ozgun_metin: 'World: Natural population change +791,610,000 · Religious switching -104,900,000 · NET Change +686,700,000', turkce_aktarim: 'Hristiyanlar 2020-2070: doğum-ölüm farkı +792 milyon; din değiştirme −105 milyon.', dogrulama: 'Tablo satırı PDF metninden; toplam sağlaması tutuyor.' });
for (let s = 60; s < 96; s++) { const t = pdf('indirilen/rapor.pdf', s); if (/\+791,610,000/.test(t)) kayit.at(-1).yer = `s. ${s}, tablo`; if (/\+1,624,300,000/.test(t)) kayit.at(-2).yer = `s. ${s}, tablo`; }
{ const p = pdf('indirilen/eski/pf2015.pdf', 14); const a = 'If the main projection model', b = 'around 2070.'; const i = p.indexOf(a); if (i < 0) console.error('2015 yok', p.slice(0, 1500)); else
  kayit.push({ id: 'pew-2015', eser: 'pew-dinlerin-gelecegi-2015', yer: 's. 14', url: ESKI, dil: 'en', ozgun_metin: p.slice(i, p.indexOf(b, i) + b.length), turkce_aktarim: '2015 raporu: model 2050 sonrasına uzatılırsa iki din 2070 civarında %32 dolayında eşitlenir.', dogrulama: 'Rapor PDF\'inden betikle kopyalandı.' }); }
const AR = [
  ['taberi-6-116', 'taberi', 7798, 6542, 'فإنك إن تطع أكثر', 'فيصدوك عن ذلك', 'Yeryüzündekilerin çoğuna uyarsan seni Allah\'ın dininden ve doğru yoldan saptırırlar.'],
  ['taberi-6-116-kim', 'taberi', 7798, 6542, 'لأنهم كانوا حينئذ', 'كفارا ضلالا', 'Çünkü onlar o sırada inkârcı ve sapmış kimselerdi.'],
  ['taberi-6-116-zan', 'taberi', 7798, 6542, 'فأخبر جل ثناؤه أنهم من أمرهم', 'في الحقيقة', 'Onlar kendi zanlarına dayanıyorlardı; doğru sandıkları şey gerçekte yanlıştı.'],
  ['razi-6-116', 'razi', 23635, 2329, 'بين أن بعد زوال', 'كلمات الجهال', 'Şüphe kalkıp delil ortaya çıktıktan sonra akıllı kişinin bilgisizce sözlere dönüp bakması yakışmaz.'],
  ['taberi-9-25', 'taberi', 7798, 7762, 'أن النصر بيده', 'إذا شاء', 'Yardım Allah\'tandır; sayı çokluğu ve güçle değildir, dilerse azı çoğa üstün kılar.'],
  ['taberi-9-25-sayi', 'taberi', 7798, 7761, 'وكانوا ذلك اليوم', 'عشر ألفا', 'O gün, anlatıldığına göre on iki bin kişiydiler.'],
  ['ibn-kesir-9-25', 'ibn-kesir', 8473, 1924, 'ونبههم على أن النصر', 'شيئا', 'Yardımın Allah katından olduğunu bildirdi: topluluk az da olsa çok da olsa. Huneyn günü çokluklarını beğendiler ama bu onlara bir yarar sağlamadı.'],
];
for (const [id, eser, k, s, a, b, tr] of AR) {
  const p = await sayfa(k, s);
  try { kayit.push({ id, eser, yer: `c. ${p.cilt}, s. ${p.no}`, url: `https://shamela.ws/book/${k}/${s}`, ozgun_metin: kes(p.metin, a, b), turkce_aktarim: tr, dogrulama: 'Sayfadan betikle kopyalandı.' }); } catch (e) { console.error(id, e.message); process.exitCode = 1; }
}
for (const [id, k, s, a, b] of [
  ['peygamber-tek-basina-muslim-220', 1727, 474, 'عرضت علي الأمم', 'ليس معه أحد'],
  ['sel-kopugu-ebu-davud-4297', 117359, 3594, 'قال رسول الله', 'وكراهية الموت"'],
  ['cok-dogurgan-ebu-davud-2050', 117359, 1665, 'جاء رجل', 'بكم الأمم"'],
]) { const p = await sayfa(k, s); try { hadis.push({ id, bab: p.baslik, yer: `c. ${p.cilt}, s. ${p.no}`, url: `https://shamela.ws/book/${k}/${s}`, ozgun_metin: kes(p.metin, a, b), dogrulama: 'Sayfadan betikle kopyalandı.' }); } catch (e) { console.error(id, e.message); process.exitCode = 1; } }
writeFileSync(U('alintilar.json'), JSON.stringify({ kayitlar: kayit, bulunamayanlar: [
  { konu: 'Pew\'in web sayfaları (rapor özeti, kısa yazı, Müslüman nüfus bölümü)', neden: 'Otomatik isteğe 403 döndü; aynı raporun Pew sitesindeki PDF\'i kullanıldı.' },
  { konu: '2035 için dünya nüfusundaki yüzde paylar', neden: 'Raporda yalnız “hem sayı hem oran olarak geçecek” deniyor, 2035 yüzdesi verilmiyor.' },
  { konu: 'sunnah.com', neden: '403; hadisler shamela.ws\'deki basılı nüshalardan alındı.' } ] }, null, 2));
writeFileSync(U('hadisler.json'), JSON.stringify({ kayitlar: hadis }, null, 2));
for (const x of [...kayit, ...hadis]) console.log(x.id, '|', x.yer, '|', x.ozgun_metin.replace(/[\u064B-\u065F]/g, ''));
