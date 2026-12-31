// KUR'AN'DA KELİME SAYIMI
// Temel metin: src/data/kuran/quran-uthmani.txt (Tanzil, CC BY 3.0, değiştirilmeden).
// Yöntem: metin boşluklardan kelimelere bölünür; durak ve yazım işaretleri atılır; harekeli yazılış
// aşağıdaki açık kurallarla eşlenir. Hiçbir sayı elle girilmez.
//
// Kullanım:  node arastirma/kelime-sayilari/say.mjs            sayar, denetler, sonuc.json yazar
//   MORFOLOJI=<yol> node ...say.mjs   → Quranic Arabic Corpus türevi (GPL; depoda tutulmaz) ile de karşılaştırır
import { existsSync, readFileSync, writeFileSync } from 'node:fs';

const yol = (y) => new URL(y, import.meta.url);
const ayetler = readFileSync(yol('../../src/data/kuran/quran-uthmani.txt'), 'utf8')
  .split(/\r?\n/).map((s) => /^(\d+)\|(\d+)\|(.+)$/.exec(s)).filter(Boolean)
  .map(([, s, a, m]) => ({ ref: `${s}:${a}`, metin: m }));
if (ayetler.length !== 6236) throw new Error(`Ayet sayısı ${ayetler.length}`);

// Durak işaretleri (gösterimde de atılır); sonra eşleme için küçük yazım işaretleri ve uzatma çizgisi
const duraksiz = (k) => k.replace(/[\u06D6-\u06DC\u06DE\u06E9]/g, '');
/** Eşleme biçimi: üstün elif → elif, hemze taşıyıcıları → hemze, küçük işaretler atılır, şedde atılır. */
const esle = (k) => duraksiz(k).replace(/[\u06DF-\u06E8\u06EA-\u06ED\u0640\u0651\u0653]/g, '').replace(/ٱ/g, 'ا');
const sade = (k) => esle(k).replace(/[\u064B-\u065F]/g, '').replace(/\u0670/g, 'ا').replace(/[أإآ]/g, 'ا').replace(/[\u0654\u0655]/g, '');
const ZAMIR = '(?:ه|ها|هم|هما|هن|ك|كم|كما|كن|نا|ي|ى)';
const ON = '(?:و|ف)?(?:ب|ل|ك)?(?:ال|ل)?'; // ön ekler: ve/fe, bi/li/ke, harf-i tarif
const tam = (govde, son = '') => (k) => new RegExp(`^${ON}${govde}${son}$`).test(sade(k));

const YAYA = new Set(['2:239', '22:27']); // “yaya olarak” anlamındaki ricâl (Kurtubî 3/223, 12/38)
const recul = (k) => /ر\u064Eج\u064F/.test(esle(k)); // racul (adam); ricl (ayak) ve racil (yaya asker) değil
const rical = (k) => /ر\u0650ج\u064Eال/.test(esle(k));

// Her kelime için: tur → eşleme kuralı
const kurallar = {
  gun: {
    yalin: tam('يوم', 'ا?'), zamirli: tam('يوم', ZAMIR), yevmeizin: tam('يوم[ئى]ذ'),
    ikil: tam('يومين'), cogul: tam('(?:ايام|اييام|ايىام|ايىم)', 'ا?'),
  },
  ay: { yalin: tam('شهر', 'ا?'), ikil: tam('شهرين'), cogul: tam('(?:اشهر|شهور)') },
  erkek: {
    yalin: (k) => recul(k) && tam('رجل', 'ا?')(k), ikil: (k) => recul(k) && tam('رجل(?:ين|ان)')(k),
    cogul: (k, r) => rical(k) && !YAYA.has(r), yaya: (k, r) => rical(k) && YAYA.has(r),
  },
  kadin: {
    yalin: tam('امرا[ةت]'), zamirli: tam('امرات', ZAMIR), ikil: tam('امرات(?:ان|ين)'),
    cogul: (k) => /ن\u0650س\u064E(?:ا|\u0670)[ءئؤ\u0654]/.test(esle(k)) || /ن\u0650س\u0652و\u064Eة/.test(esle(k)),
  },
  gunduz: { yalin: tam('نهار', 'ا?') },
  // Mushaf yazımında “el-leyl” tek lamla yazılır; bu yüzden ayrıca eşlenir.
  gece: { yalin: (k) => tam('ليل', 'ا?')(k) || /^(?:و|ف)?(?:ب|ك)?اليل$/.test(sade(k)), leyle: tam('ليلة'), zamirli: tam('ليل', 'ها'), cogul: tam('ليال', '[يى]?') },
  melek: {
    yalin: (k) => /م\u064Eل\u064Eك[\u064B-\u0650\u0652]*ا?$/.test(esle(k)) && tam('ملك', 'ا?')(k),
    ikil: (k) => /م\u064Eل\u064Eك\u064E/.test(esle(k)) && tam('ملكين')(k),
    cogul: (k) => /ملا?[ئى]ك/.test(sade(k)) && /م\u064Eل\u064E\u0670/.test(esle(k)),
  },
  seytan: { yalin: tam('شيطان', 'ا?'), cogul: tam('شياطين', '(?:هم)?') },
  dunya: { yalin: tam('دنيا') },
  ahiret: { yalin: (k) => /خ\u0650ر\u064Eة/.test(esle(k)) && tam('اخرة')(k.replace(/[ـ\u0654ء]/g, '')) },
};

const sonuc = {};
for (const [kelime, turler] of Object.entries(kurallar)) {
  sonuc[kelime] = [];
  for (const [tur, kural] of Object.entries(turler)) {
    const gruplar = new Map();
    for (const { ref, metin } of ayetler) for (const ham of metin.split(/\s+/)) {
      if (!kural(ham, ref)) continue;
      const bicim = duraksiz(ham);
      gruplar.set(bicim, [...(gruplar.get(bicim) ?? []), ref]);
    }
    const bicimler = [...gruplar].map(([bicim, ref]) => ({ bicim, ayetler: ref })).sort((a, b) => b.ayetler.length - a.ayetler.length);
    sonuc[kelime].push({ tur, sayi: bicimler.reduce((t, b) => t + b.ayetler.length, 0), bicimler });
  }
}
const n = (k, ...t) => sonuc[k].filter((g) => !t.length || t.includes(g.tur)).reduce((x, g) => x + g.sayi, 0);
for (const k in sonuc) console.log(k.padEnd(8), sonuc[k].map((g) => `${g.tur} ${g.sayi}`).join(' · '));

// ---- Denetim 1: Tanzil'in sade (harekesiz) metninde bağımsız tarama
const d1 = yol('./indirilen/quran-simple-clean.txt');
if (existsSync(d1)) {
  const kel = readFileSync(d1, 'utf8').split(/\r?\n/).filter((s) => /^\d/.test(s)).flatMap((s) => s.split('|')[2].split(' '));
  const c = (re) => kel.filter((k) => re.test(k)).length;
  const e = '^(?:و|ف)?(?:ب|ل|ك)?(?:ال|ل)?';
  const karsi = [
    ['gün, hepsi', c(new RegExp(e + '(?:يوم(?:ا|ين|كم|هم|ئذ)?|أياما?)$')), n('gun')],
    ['gün, yalın', c(new RegExp(e + 'يوما?$')), n('gun', 'yalin')],
    ['ay, hepsi', c(new RegExp(e + '(?:شهر(?:ا|ين)?|أشهر|شهور)$')), n('ay')],
    ['kadın, tekil+ikil', c(new RegExp(e + 'امرأ(?:ة|ت|ته|تك|تي|تان|تين)$')), n('kadin', 'yalin', 'zamirli', 'ikil')],
    ['kadın, çoğul', c(new RegExp(e + '(?:نساء(?:نا|كم|هم)?|نسائ(?:كم|هم|هن)|نساؤكم|نسوة)$')), n('kadin', 'cogul')],
    ['gündüz', c(new RegExp(e + 'نهارا?$')), n('gunduz')],
    ['gece, hepsi', c(/^(?:و|ف)?(?:ب|ك)?(?:ال)?(?:ليلا?|ليلة|ليلها|ليال[يى]?)$/), n('gece')],
    ['melek, çoğul', c(/ملائك/), n('melek', 'cogul')],
    ['şeytan, hepsi', c(/شيطان|شياطين/), n('seytan')],
    ['dünya', c(/دنيا$/), n('dunya')], ['âhiret', c(/آخرة$/), n('ahiret')],
  ];
  for (const [ad, a, b] of karsi) console.log(a === b ? '✓' : '✗', 'sade metin', ad, a, b);
}
// ---- Denetim 2: morfoloji verisi (yalnız karşılaştırma)
if (process.env.MORFOLOJI) {
  const kume = new Map();
  for (const s of readFileSync(process.env.MORFOLOJI, 'utf8').split(/\r?\n/)) {
    const [yer, , , e] = s.split('\t'); if (!e) continue;
    const [su, ay] = yer.split(':'); const l = /LEM:([^|]+)/.exec(e)?.[1];
    const kok = /ROOT:([^|]+)/.exec(e)?.[1];
    let k = { 'يوم': 'gun', 'شهر': 'ay', 'نسو': 'kadin' }[kok];
    if (l === 'رَجُل' || l === 'رِجال') k = 'erkek'; if (l === 'امْرَأَت') k = 'kadin'; if (l === 'نَهار') k = 'gunduz';
    if (kok === 'ليل') k = 'gece'; if (l === 'مَلَك') k = 'melek'; if (l === 'شَيْطان') k = 'seytan';
    if (/^(ال)?دُنْيا/.test(l ?? '') || (kok === 'دنو' && /F/.test(e) && /دُّ?نْيَا/.test(s))) k = 'dunya';
    if (l === 'آخِر' && /\|FS/.test(e)) k = 'ahiret';
    if (k) kume.set(k, [...(kume.get(k) ?? []), `${su}:${ay}`]);
  }
  for (const k in sonuc) {
    const say = (l) => l.reduce((m, r) => m.set(r, (m.get(r) ?? 0) + 1), new Map());
    const a = say(sonuc[k].flatMap((g) => g.bicimler.flatMap((b) => b.ayetler))), b = say(kume.get(k) ?? []);
    const fark = [...new Set([...a.keys(), ...b.keys()])].filter((r) => a.get(r) !== b.get(r));
    console.log(fark.length ? '✗' : '✓', 'morfoloji', k, n(k), (kume.get(k) ?? []).length, fark.slice(0, 12).join(' '));
  }
}
writeFileSync(yol('./sonuc.json'), JSON.stringify(sonuc, null, 1), 'utf8');

// ---- Eşitlik ne kadar olağan? Harekesiz yazılışı aynı olan kelimelerden kaçı tam 12 / 24 kez geçiyor?
const siklik = new Map();
for (const { metin } of ayetler) for (const k of metin.split(/\s+/)) { const s = sade(k); if (s) siklik.set(s, (siklik.get(s) ?? 0) + 1); }
const kacKelime = (x) => [...siklik.values()].filter((v) => v === x).length;
const esitlik = { farkliBicim: siklik.size, tam12: kacKelime(12), tam24: kacKelime(24) };
console.log('Farklı yazılış', esitlik);
writeFileSync(yol('./esitlik.json'), JSON.stringify(esitlik), 'utf8');
