// Kur'an metni ve meal buradan okunur. Metinler elle yazılmaz:
// - Arapça: scripts/kuran-metni-al.mjs ile Tanzil'den indirilen dosya (değiştirilmeden).
// - Meal: scripts/meal-tam-al.mjs ile alınan tam metin (meal-tam/<meal>.json) + elle tutulan ayarlar (meal-ayarlari.json).
// - Sayfa, cüz ve sure bilgisi: scripts/sayfa-verisi-al.mjs ile Tanzil metadata dosyasından (sayfalar.json).

import ham from '../data/kuran/quran-uthmani.txt?raw';
import ayarVerisi from '../data/kuran/meal-ayarlari.json';
import sayfaVerisi from '../data/kuran/sayfalar.json';
import sureVerisi from '../data/kuran/sure-adlari.json';

const arapca = new Map<string, string>();
for (const satir of ham.split(/\r?\n/)) {
  const eslesme = /^(\d+)\|(\d+)\|(.+)$/.exec(satir);
  if (eslesme) arapca.set(`${eslesme[1]}:${eslesme[2]}`, eslesme[3]!);
}

/** Surelerin Türkçe adları: scripts/sure-adlari-al.mjs ile alınır. */
const SURELER = sureVerisi.sureler as Record<string, { ad: string; ayetSayisi: number }>;
export const SURE_SAYISI = 114;
/** Surenin Türkçe adı ("Bakara"). */
export const sureAdi = (sure: number): string => SURELER[String(sure)]?.ad ?? (() => { throw new Error(`Geçersiz sure numarası: ${sure}`); })();
export const sureAyetSayisi = (sure: number): number => SURELER[String(sure)]!.ayetSayisi;

// ---------------------------------------------------------------- MEAL
export interface MealBilgisi {
  kimlik: string;
  ad: string;
  /** Seçim düğmesinde görünen kısa ad ("İzmirli"). */
  kisaAd: string;
  kunye: string;
  adres: string;
  /** "onayli" olmayan meal canlı sitede gösterilmez. */
  durum: string;
  dogrulama: string;
}
export interface MealMetni {
  metin: string;
  /** Bu ayetin mealine dair uyarı (eksik ifade, farklı bölümleme…). */
  not?: string;
  /** Kaynak bu ayeti başka ayetlerle tek cümlede çevirmişse ayet aralığı: "88–89". Metin hepsinde aynıdır. */
  birlikte?: string;
  /** Yalnız elle düşülen not (ör. dijital metinde eksik bölüm); okuyucuda ayetin altında gösterilir. */
  uyari?: string;
}

const ayarlar = ayarVerisi as {
  secili: string;
  mealler: Record<string, Omit<MealBilgisi, 'kimlik'>>;
  notlar: { meal: string; ayet: string; not: string }[];
};
// Her mealin tam metni ayrı dosyadadır: meal-tam/<kimlik>.json → { ayetler: { "2:219": { m: metin, b?: "88–89" } } }
const mealDosyalari = import.meta.glob<{ default: { ayetler: Record<string, { m: string; b?: string }> } }>('../data/kuran/meal-tam/*.json', { eager: true });
const metinler: Record<string, Record<string, { m: string; b?: string }>> = {};
for (const [dosyaYolu, modul] of Object.entries(mealDosyalari)) metinler[dosyaYolu.replace(/^.*\/|\.json$/g, '')] = modul.default.ayetler;

const bilgi = (kimlik: string): MealBilgisi => ({ kimlik, ...ayarlar.mealler[kimlik]! });
/** Sitede gösterilen meal. */
export const SECILI_MEAL: MealBilgisi | undefined = ayarlar.mealler[ayarlar.secili] ? bilgi(ayarlar.secili) : undefined;
/** Bütün mealler; seçili olan başta. Okur ikisi arasında geçebilir. */
export const MEALLER: MealBilgisi[] = Object.keys(ayarlar.mealler)
  .sort((a, b) => Number(b === ayarlar.secili) - Number(a === ayarlar.secili))
  .map(bilgi);
/** Bir ayetin, mealin alındığı sitedeki sayfası (okur kaynağa gidip karşılaştırabilsin). */
export const mealKaynakAdresi = (sure: number, ayet: number) => `https://www.kuranmeali.com/AyetKarsilastirma.php?sure=${sure}&ayet=${ayet}`;

export function mealMetni(kimlik: string, anahtar: string): MealMetni | undefined {
  const kayit = metinler[kimlik]?.[anahtar];
  if (!kayit) return undefined;
  const uyari = ayarlar.notlar.find((n) => n.meal === kimlik && n.ayet === anahtar)?.not;
  const not = [kayit.b && `Bu mealde ${kayit.b}. ayetler birlikte çevrilmiştir.`, uyari].filter(Boolean).join(' ');
  return { metin: kayit.m, ...(not && { not }), ...(kayit.b && { birlikte: kayit.b }), ...(uyari && { uyari }) };
}

// ---------------------------------------------------------------- AYET
export interface Ayet {
  sure: number;
  ayet: number;
  anahtar: string;
  arapca: string;
}

// Tanzil dosyası, surelerin ilk ayetinin başına besmeleyi de yazar (Fâtiha'da besmele 1. ayetin kendisidir;
// Tevbe'de besmele yoktur). Besmele o ayetin parçası olmadığı için tek ayet gösterirken ayrılır.
// Ayetin kendi metnine dokunulmaz: yalnız baştaki dört kelime, Fâtiha 1 ile aynıysa atlanır
// (Tîn ve Kadr'de ilk harf şeddelidir; karşılaştırmada şedde yok sayılır).
const SEDDE = /\u0651/g;
const BESMELE = (arapca.get('1:1') ?? '').replace(SEDDE, '');
function besmelesiz(sure: number, ayet: number, metin: string): string {
  if (ayet !== 1 || sure === 1 || !BESMELE) return metin;
  const kelimeler = metin.split(' ');
  if (kelimeler.slice(0, 4).join(' ').replace(SEDDE, '') !== BESMELE) return metin;
  return kelimeler.slice(4).join(' ');
}

/** "2:219" veya "5:90-91" biçimindeki referansı ayetlere çevirir. Bulunamazsa derleme durur. */
export function ayetleriGetir(ref: string): Ayet[] {
  const eslesme = /^(\d+):(\d+)(?:-(\d+))?$/.exec(ref);
  if (!eslesme) throw new Error(`Geçersiz ayet referansı: "${ref}"`);
  const sure = Number(eslesme[1]);
  const ilk = Number(eslesme[2]);
  const son = Number(eslesme[3] ?? eslesme[2]);
  const sonuc: Ayet[] = [];
  for (let ayet = ilk; ayet <= son; ayet++) {
    const anahtar = `${sure}:${ayet}`;
    const metin = arapca.get(anahtar);
    if (!metin) throw new Error(`Ayet bulunamadı: ${anahtar}`);
    sonuc.push({ sure, ayet, anahtar, arapca: besmelesiz(sure, ayet, metin) });
  }
  return sonuc;
}

/** "5:90-91" → "Mâide 90-91" */
export function ayetAdi(ref: string): string {
  const [sure, ayetler] = ref.split(':');
  const ad = SURELER[String(Number(sure))]?.ad;
  if (!ad) throw new Error(`Geçersiz sure numarası: ${sure}`);
  return `${ad} ${ayetler}`;
}

// ---------------------------------------------------------------- MUSHAF (sayfa sayfa okuma)
const mushaf = sayfaVerisi as unknown as {
  sureler: { ayetSayisi: number; inisSirasi: number; arapcaAd: string; donem: 'mekki' | 'medeni' }[];
  sayfalar: [number, number][];
  cuzler: [number, number][];
  secdeler: string[];
};
export const SAYFA_SAYISI = mushaf.sayfalar.length;
export const sureBilgisi = (sure: number) => mushaf.sureler[sure - 1]!;

// Her ayetin sırası (1..6236) ve sayfası
const sira = new Map<string, number>();
{
  let n = 0;
  for (let sure = 1; sure <= SURE_SAYISI; sure++) for (let ayet = 1; ayet <= mushaf.sureler[sure - 1]!.ayetSayisi; ayet++) sira.set(`${sure}:${ayet}`, ++n);
}
const sayfaBaslari = mushaf.sayfalar.map(([sure, ayet]) => sira.get(`${sure}:${ayet}`)!);
const cuzBaslari = mushaf.cuzler.map(([sure, ayet]) => sira.get(`${sure}:${ayet}`)!);
const sonuncu = (baslar: number[], n: number) => { let i = 0; while (i + 1 < baslar.length && baslar[i + 1]! <= n) i++; return i + 1; };

/** Ayetin bulunduğu mushaf sayfası (1..604). */
export function ayetinSayfasi(sure: number, ayet: number): number {
  const n = sira.get(`${sure}:${ayet}`);
  if (!n) throw new Error(`Ayet bulunamadı: ${sure}:${ayet}`);
  return sonuncu(sayfaBaslari, n);
}

export interface SayfaAyeti extends Ayet {
  /** Sure bu ayetle başlıyorsa sure başlığı çizilir. */
  sureBasi: boolean;
  /** Sure başındaki besmele (Tanzil dosyasında 1. ayetin başında yazılıdır; ayrı satırda gösterilir). */
  besmele?: string;
  secde: boolean;
}
export interface MushafSayfasi {
  no: number;
  cuz: number;
  ayetler: SayfaAyeti[];
  /** Sayfada geçen sureler, sırayla. */
  sureler: number[];
}
/** Bir mushaf sayfasındaki ayetler. */
export function mushafSayfasi(no: number): MushafSayfasi {
  if (no < 1 || no > SAYFA_SAYISI) throw new Error(`Geçersiz sayfa: ${no}`);
  const ilk = sayfaBaslari[no - 1]!;
  const son = no < SAYFA_SAYISI ? sayfaBaslari[no]! - 1 : sira.size;
  const ayetler: SayfaAyeti[] = [];
  for (const [anahtar, n] of sira) {
    if (n < ilk || n > son) continue;
    const [sure, ayet] = anahtar.split(':').map(Number) as [number, number];
    const ham = arapca.get(anahtar)!;
    const metin = besmelesiz(sure, ayet, ham);
    ayetler.push({
      sure, ayet, anahtar, arapca: metin, sureBasi: ayet === 1, secde: mushaf.secdeler.includes(anahtar),
      ...(metin !== ham && { besmele: ham.split(' ').slice(0, 4).join(' ') }),
    });
  }
  return { no, cuz: sonuncu(cuzBaslari, ilk), ayetler, sureler: [...new Set(ayetler.map((a) => a.sure))] };
}
