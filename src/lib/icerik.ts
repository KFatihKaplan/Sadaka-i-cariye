// YAYIN SÜZGECİ
// Canlı derlemeye yalnız "onayli" içerik girer. Yerelde (npm run dev) her şey görünür.
// Bütün sayfalar içeriğe bu dosya üzerinden ulaşır; doğrudan getCollection çağrılmaz.

import { getCollection, getEntry, type CollectionEntry } from 'astro:content';
import type { BolumKimligi } from '../site';

export type Konu = CollectionEntry<'konular'>;
export type Hadis = CollectionEntry<'hadisler'>;
export type Kaynak = CollectionEntry<'kaynaklar'>;
export type Terim = CollectionEntry<'sozluk'>;

/** Doldurulmamış yerleri işaretleyen kalıplar. Onaylı içerikte bulunamazlar. */
const YER_TUTUCU = /\[(KAYNAK GEREKLİ|YER TUTUCU)\]/;

/** Taslaklar görünür mü? Yerelde evet; canlı derlemede hayır. */
export const taslaklarGorunur = !import.meta.env.PROD || import.meta.env.PUBLIC_ICERIK_MODU === 'onizleme';

const gorunur = (durum: string) => taslaklarGorunur || durum === 'onayli';

function onayliDenetimi(tur: string, id: string, veri: { durum: string }, govde = '') {
  if (veri.durum === 'onayli' && YER_TUTUCU.test(JSON.stringify(veri) + govde)) {
    throw new Error(`${tur}/${id}: "onayli" içerikte [KAYNAK GEREKLİ] veya [YER TUTUCU] bulunamaz.`);
  }
}

export async function konulariGetir(bolum?: BolumKimligi): Promise<Konu[]> {
  const hepsi = await getCollection('konular');
  for (const konu of hepsi) onayliDenetimi('konular', konu.id, konu.data, konu.body);
  return hepsi
    .filter((konu) => gorunur(konu.data.durum) && (!bolum || konu.data.bolum === bolum))
    .sort((a, b) => a.data.sira - b.data.sira || a.data.baslik.localeCompare(b.data.baslik, 'tr'));
}

export function konuYolu(konu: Konu): string {
  return `/${konu.data.bolum}/${konu.id}/`;
}

/** Bir konunun atıf verdiği hadisi getirir. Onaylı konu, onaylanmamış hadise dayanamaz. */
export async function hadisGetir(ref: { collection: 'hadisler'; id: string }, konu: Konu): Promise<Hadis> {
  const hadis = await getEntry(ref);
  if (!hadis) throw new Error(`konular/${konu.id}: "${ref.id}" adlı hadis kaydı bulunamadı.`);
  onayliDenetimi('hadisler', hadis.id, hadis.data);
  if (konu.data.durum === 'onayli' && hadis.data.durum !== 'onayli') {
    throw new Error(`konular/${konu.id}: onaylı konu, onaylanmamış "${hadis.id}" hadisine dayanamaz.`);
  }
  return hadis;
}

export async function kaynakGetir(ref: { collection: 'kaynaklar'; id: string }, nerede: string): Promise<Kaynak> {
  const kaynak = await getEntry(ref);
  if (!kaynak) throw new Error(`${nerede}: "${ref.id}" adlı kaynak yok (src/content/kaynaklar/${ref.id}.yaml bekleniyor).`);
  return kaynak;
}

/** Ortak sözlük: görünür terimler, alfabe sırasıyla. */
export async function sozluguGetir(): Promise<Terim[]> {
  const hepsi = await getCollection('sozluk');
  for (const terim of hepsi) onayliDenetimi('sozluk', terim.id, terim.data);
  return hepsi.filter((terim) => gorunur(terim.data.durum)).sort((a, b) => a.data.terim.localeCompare(b.data.terim, 'tr'));
}

/** Sayfa sonundaki "ilgili üç soru": önce elle seçilenler, sonra ortak etiketliler, sonra aynı bölüm. */
export function ilgiliSorular(konu: Konu, hepsi: Konu[], adet = 3): Konu[] {
  const digerleri = hepsi.filter((k) => k.id !== konu.id);
  const secilen = konu.data.ilgili.map((kimlik) => digerleri.find((k) => k.id === kimlik)).filter((k): k is Konu => Boolean(k));
  const ortakEtiket = (k: Konu) => k.data.etiketler.filter((e) => konu.data.etiketler.includes(e)).length;
  const kalan = digerleri
    .filter((k) => !secilen.includes(k))
    .sort((a, b) => ortakEtiket(b) - ortakEtiket(a) || Number(b.data.bolum === konu.data.bolum) - Number(a.data.bolum === konu.data.bolum));
  return [...secilen, ...kalan].slice(0, adet);
}
