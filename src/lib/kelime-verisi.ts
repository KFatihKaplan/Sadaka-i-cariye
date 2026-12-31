// KELİME TESTİ VERİSİ: "kelime sayıları" konusundaki sayım sonuçlarını (konu dosyasının gorsel.veri alanı;
// arastirma/kelime-sayilari/say.mjs üretir) Kitaplık okuyucusunun kullanacağı biçime çevirir.
// Burada sayım yapılmaz, sayı değiştirilmez; yalnız her geçişe mushaf sayfası eklenir.
// Konu yayın süzgecinden geçmezse (canlıda onaylı değilse) veri boş döner.

import { konulariGetir } from './icerik';
import { ayetinSayfasi } from './kuran';

export interface KelimeVerisi {
  turler: { id: string; ad: string }[];
  kurallar: { id: string; ad: string; aciklama: string; turler: string[] }[];
  kelimeler: {
    id: string; ad: string; okunus: string; iddia?: number; iddiaKaynak?: { ad: string; url: string };
    /** y: [sure, ayet, mushaf sayfası, o ayette kaç kez] */
    gruplar: { tur: string; bicimler: { b: string; y: [number, number, number, number][] }[] }[];
  }[];
  /** Sayımın anlatıldığı konu sayfası. */
  konuAdresi?: string;
  kaynakNotu?: string;
}
interface HamVeri {
  turler: KelimeVerisi['turler'];
  kurallar: KelimeVerisi['kurallar'];
  kelimeler: { id: string; ad: string; okunus: string; iddia?: number; iddiaKaynak?: { ad: string; url: string }; gruplar: { tur: string; bicimler: { b: string; a: string }[] }[] }[];
  kaynakNotu?: string;
}

export async function kelimeVerisi(): Promise<KelimeVerisi> {
  const konu = (await konulariGetir()).find((k) => k.id === 'kelime-sayilari');
  const ham = konu?.data.gorsel.tur === 'ozel' ? (konu.data.gorsel.veri as HamVeri | undefined) : undefined;
  if (!konu || !ham?.kelimeler) return { turler: [], kurallar: [], kelimeler: [] };
  return {
    turler: ham.turler,
    kurallar: ham.kurallar,
    kelimeler: ham.kelimeler.map((k) => ({
      id: k.id, ad: k.ad, okunus: k.okunus, ...(k.iddia !== undefined && { iddia: k.iddia }), ...(k.iddiaKaynak && { iddiaKaynak: k.iddiaKaynak }),
      gruplar: k.gruplar.map((g) => ({
        tur: g.tur,
        bicimler: g.bicimler.map((b) => ({
          b: b.b,
          y: b.a.trim().split(/\s+/).map((r) => {
            const [ref, kez] = r.split('x');
            const [sure, ayet] = ref!.split(':').map(Number) as [number, number];
            return [sure, ayet, ayetinSayfasi(sure, ayet), Number(kez ?? 1)] as [number, number, number, number];
          }),
        })),
      })),
    })),
    konuAdresi: `/${konu.data.bolum}/${konu.id}/`,
    ...(ham.kaynakNotu && { kaynakNotu: ham.kaynakNotu }),
  };
}
