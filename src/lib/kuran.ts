// Kur'an metni ve meal buradan okunur. Metinler elle yazılmaz:
// - Arapça: scripts/kuran-metni-al.mjs ile Tanzil'den indirilen dosya (değiştirilmeden).
// - Meal: scripts/meal-al.mjs ile alınan metin (meal.json) + elle tutulan ayarlar (meal-ayarlari.json).

import ham from '../data/kuran/quran-uthmani.txt?raw';
import ayarVerisi from '../data/kuran/meal-ayarlari.json';
import mealVerisi from '../data/kuran/meal.json';

const arapca = new Map<string, string>();
for (const satir of ham.split(/\r?\n/)) {
  const eslesme = /^(\d+)\|(\d+)\|(.+)$/.exec(satir);
  if (eslesme) arapca.set(`${eslesme[1]}:${eslesme[2]}`, eslesme[3]!);
}

/** Sitede geçen surelerin Türkçe adları. Yeni sure kullanılınca buraya eklenir. */
const SURE_ADLARI: Record<number, string> = { 2: 'Bakara', 4: 'Nisâ', 5: 'Mâide', 16: 'Nahl' };

// ---------------------------------------------------------------- MEAL
export interface MealBilgisi {
  kimlik: string;
  ad: string;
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
}

const ayarlar = ayarVerisi as {
  secili: string;
  mealler: Record<string, Omit<MealBilgisi, 'kimlik'>>;
  notlar: { meal: string; ayet: string; not: string }[];
};
const metinler = (mealVerisi as { mealler?: Record<string, Record<string, { metin: string }>> }).mealler ?? {};

const bilgi = (kimlik: string): MealBilgisi => ({ kimlik, ...ayarlar.mealler[kimlik]! });
/** Sitede gösterilen meal. */
export const SECILI_MEAL: MealBilgisi | undefined = ayarlar.mealler[ayarlar.secili] ? bilgi(ayarlar.secili) : undefined;
/** Seçilmemiş adaylar; yalnız yerelde, karşılaştırma için gösterilir. */
export const DIGER_MEALLER: MealBilgisi[] = Object.keys(ayarlar.mealler)
  .filter((kimlik) => kimlik !== ayarlar.secili)
  .map(bilgi);

export function mealMetni(kimlik: string, anahtar: string): MealMetni | undefined {
  const kayit = metinler[kimlik]?.[anahtar];
  if (!kayit) return undefined;
  const not = ayarlar.notlar.find((n) => n.meal === kimlik && n.ayet === anahtar)?.not;
  return { metin: kayit.metin, ...(not && { not }) };
}

// ---------------------------------------------------------------- AYET
export interface Ayet {
  sure: number;
  ayet: number;
  anahtar: string;
  arapca: string;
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
    sonuc.push({ sure, ayet, anahtar, arapca: metin });
  }
  return sonuc;
}

/** "5:90-91" → "Mâide 90-91" */
export function ayetAdi(ref: string): string {
  const [sure, ayetler] = ref.split(':');
  const ad = SURE_ADLARI[Number(sure)];
  if (!ad) throw new Error(`${sure}. surenin adı src/lib/kuran.ts içindeki SURE_ADLARI listesinde yok.`);
  return `${ad} ${ayetler}`;
}
