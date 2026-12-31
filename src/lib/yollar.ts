// Site GitHub Pages'te bir alt yolda (/depo-adi/) yayımlanır.
// İç bağlantılar bu yardımcıdan geçmezse canlıda kırılır.

const taban = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Site içi yol üretir. Örn: yol('/sorular/') → '/depo-adi/sorular/' */
export function yol(hedef: string): string {
  return `${taban}/${hedef.replace(/^\//, '')}`;
}

/** Verilen yol şu anki sayfa mı (veya onun altında mı)? Menüde seçili öğeyi bulmak için. */
export function suankiMi(suanki: string, hedef: string): boolean {
  const tam = yol(hedef);
  return hedef === '/' ? suanki === tam : suanki.startsWith(tam);
}

/** Konu sayfasındaki bölüm başlığının çapa kimliği: "Miraç Kandili" → "b-mirac-kandili" (görseller bölüme bağlantı verir). */
export const bolumCapasi = (baslik: string): string =>
  'b-' + baslik.toLocaleLowerCase('tr').replace(/ı/g, 'i').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
