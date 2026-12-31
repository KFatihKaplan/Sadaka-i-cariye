// AYET NOTLARI: Kitaplık okuyucusunda bir ayetin yanında "bu ayet hangi konuda, neye delil olarak geçiyor,
// nasıl indi" bilgisini gösterir. Notlar yeni yazılmaz; konu dosyalarındaki (src/content/konular) kaynaklı
// metinlerden derlenir. Yayın süzgeci icerik.ts'tedir: canlıda yalnız onaylı konuların notu görünür.

import { konulariGetir, konuYolu } from './icerik';

export interface AyetNotu {
  /** Konunun sorusu (sayfa başlığı). */
  soru: string;
  /** Konu sayfasında bu ayetin (ya da geçtiği bölümün) adresi. */
  adres: string;
  /** Ayetin o konuda ne söylediği (konu dosyasındaki tek cümlelik özet). */
  ozet?: string;
  /** Konu dosyasındaki iniş olayı anlatımı. */
  inis?: string;
  /** İniş rivayeti zayıf ya da tartışmalıysa. */
  zayif?: boolean;
  /** Ayet bir anlatım bölümünde geçiyorsa bölümün başlığı. */
  bolum?: string;
}

const ac = (ref: string): string[] => {
  const e = /^(\d+):(\d+)(?:-(\d+))?$/.exec(ref);
  if (!e) return [];
  const liste: string[] = [];
  for (let a = Number(e[2]); a <= Number(e[3] ?? e[2]); a++) liste.push(`${Number(e[1])}:${a}`);
  return liste;
};

let onbellek: Promise<Map<string, AyetNotu[]>> | undefined;
/** "2:219" → o ayetin geçtiği konulardaki notlar. */
export function ayetNotlari(): Promise<Map<string, AyetNotu[]>> {
  onbellek ??= (async () => {
    const notlar = new Map<string, AyetNotu[]>();
    const ekle = (anahtar: string, not: AyetNotu) => {
      const liste = notlar.get(anahtar) ?? [];
      // Aynı konu aynı ayeti hem ayet listesinde hem bir bölümde anıyorsa ayrıntılı olan kalır.
      const ayni = liste.find((n) => n.soru === not.soru);
      if (ayni) { if (!ayni.ozet && not.ozet) Object.assign(ayni, not); }
      else liste.push(not);
      notlar.set(anahtar, liste);
    };
    for (const konu of await konulariGetir()) {
      const v = konu.data;
      for (const a of v.ayetler) {
        const adres = `${konuYolu(konu)}#ayet-${a.ref.replace(/:/g, '-')}`;
        for (const anahtar of ac(a.ref)) {
          ekle(anahtar, { soru: v.soru, adres, ...(a.ozet && { ozet: a.ozet }), ...(a.inisOlayi && { inis: a.inisOlayi.metin, zayif: a.inisOlayi.zayifRivayet }) });
        }
      }
      for (const b of v.bolumler) for (const ref of b.ayetler) for (const anahtar of ac(ref)) ekle(anahtar, { soru: v.soru, adres: konuYolu(konu), bolum: b.baslik });
    }
    return notlar;
  })();
  return onbellek;
}
