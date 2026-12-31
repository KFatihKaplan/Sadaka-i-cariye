// İBADET ARAÇLARININ ORTAK TARAYICI YARDIMCILARI: seçili konum, günün vakitleri, sıradaki vakit,
// özel günlere kalan gün, hicrî tarih. Hiçbir şey sunucuya gitmez; konum yalnız bu cihazda (localStorage) saklanır.

import { VAKIT_SIRASI, vakitTarihi, vakitleriHesapla, type HesapOlculeri, type VakitKimligi } from './vakit-hesabi';

export interface Konum {
  ad: string;
  enlem: number;
  boylam: number;
  /** Saat dilimi; il seçildiyse Türkiye saati, cihaz konumunda boş (cihazın saati kullanılır). */
  dilim?: string;
}
export interface Vakit {
  kimlik: VakitKimligi;
  zaman: Date | null;
}

const ANAHTAR = 'ibadet-konum';
export const TURKIYE = 'Europe/Istanbul';
/** Gökbilimde doğuş ve batış için kullanılan standart değer: ışığın kırılması (34′) + güneşin yarıçapı (16′). */
const STANDART_UFUK = 0.833;

export function konumOku(): Konum | null {
  try {
    const k = JSON.parse(localStorage.getItem(ANAHTAR) ?? 'null') as Konum | null;
    return k && typeof k.enlem === 'number' && typeof k.boylam === 'number' ? k : null;
  } catch {
    return null;
  }
}
export function konumYaz(konum: Konum): void {
  try {
    localStorage.setItem(ANAHTAR, JSON.stringify(konum));
  } catch {
    /* gizli sekmede saklanamayabilir; sayfa yine çalışır */
  }
}

/** Konu verisindeki ölçüleri hesap için hazırlar; zorunlu sayılardan biri yoksa null (hesap yapılmaz). */
export function olcuHazirla(h: Record<string, unknown> | null | undefined): HesapOlculeri | null {
  if (!h) return null;
  const sayi = (x: unknown) => (typeof x === 'number' && Number.isFinite(x) ? x : null);
  const fecrAcisi = sayi(h.fecrAcisi);
  const yatsiAcisi = sayi(h.yatsiAcisi);
  const ikindiGolgeKati = sayi(h.ikindiGolgeKati);
  if (fecrAcisi === null || yatsiAcisi === null || ikindiGolgeKati === null) return null;
  return { fecrAcisi, yatsiAcisi, ikindiGolgeKati, ufukAcisi: sayi(h.ufukAcisi) ?? STANDART_UFUK, temkinDakika: (h.temkinDakika as HesapOlculeri['temkinDakika']) ?? null };
}

/** Bir anın, verilen saat dilimindeki takvim günü. */
export function takvimGunu(an: Date, dilim?: string): { yil: number; ay: number; gun: number } {
  const p = new Intl.DateTimeFormat('en-CA', { timeZone: dilim, year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(an);
  const al = (tur: string) => Number(p.find((x) => x.type === tur)!.value);
  return { yil: al('year'), ay: al('month'), gun: al('day') };
}

export function gununVakitleri(gun: { yil: number; ay: number; gun: number }, konum: Konum, olcu: HesapOlculeri): Vakit[] {
  const v = vakitleriHesapla(gun.yil, gun.ay, gun.gun, konum.enlem, konum.boylam, olcu);
  return VAKIT_SIRASI.map((kimlik) => ({ kimlik, zaman: v[kimlik] === null ? null : vakitTarihi(gun.yil, gun.ay, gun.gun, v[kimlik]!) }));
}

/** Bugünün vakitleri ve sıradaki vakit (yatsıdan sonra ertesi günün imsakı). */
export function vakitDurumu(simdi: Date, konum: Konum, olcu: HesapOlculeri): { bugun: Vakit[]; siradaki: Vakit | null } {
  const gun = takvimGunu(simdi, konum.dilim);
  const bugun = gununVakitleri(gun, konum, olcu);
  let siradaki = bugun.find((v) => v.zaman && v.zaman.getTime() > simdi.getTime()) ?? null;
  if (!siradaki) {
    const yarin = takvimGunu(new Date(Date.UTC(gun.yil, gun.ay - 1, gun.gun + 1, 12)), 'UTC');
    siradaki = gununVakitleri(yarin, konum, olcu)[0] ?? null;
  }
  return { bugun, siradaki };
}

export const saatYaz = (an: Date | null, dilim?: string) =>
  an ? new Intl.DateTimeFormat('tr-TR', { timeZone: dilim, hour: '2-digit', minute: '2-digit', hour12: false }).format(an).replace(':', '.') : '–';

/** "1 sa 18 dk" */
export function kalanYaz(ms: number): string {
  const dk = Math.max(0, Math.ceil(ms / 60000));
  const sa = Math.floor(dk / 60);
  return sa > 0 ? `${sa} sa ${dk % 60} dk` : `${dk} dk`;
}
/** "01.18.24" */
export function sayacYaz(ms: number): string {
  const sn = Math.max(0, Math.floor(ms / 1000));
  const iki = (n: number) => String(n).padStart(2, '0');
  return `${iki(Math.floor(sn / 3600))}.${iki(Math.floor((sn % 3600) / 60))}.${iki(sn % 60)}`;
}

// ---------------------------------------------------------------- ÖZEL GÜNLER
const GUN_MS = 86400000;
const gunSayisi = (t: string) => Math.round(Date.UTC(Number(t.slice(0, 4)), Number(t.slice(5, 7)) - 1, Number(t.slice(8, 10))) / GUN_MS);
/** "YYYY-AA-GG" tarihine bugünden kaç gün var (geçmişse eksi). Bugün, cihazın takvim günüdür. */
export function gunFarki(tarih: string, simdi: Date): number {
  const b = takvimGunu(simdi);
  return gunSayisi(tarih) - Math.round(Date.UTC(b.yil, b.ay - 1, b.gun) / GUN_MS);
}
export const tarihYaz = (tarih: string, secenek: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'long', year: 'numeric', weekday: 'long' }) =>
  new Intl.DateTimeFormat('tr-TR', { ...secenek, timeZone: 'UTC' }).format(new Date(tarih + 'T12:00:00Z'));
export const kalanGunYaz = (fark: number) => (fark === 0 ? 'bugün' : fark === 1 ? 'yarın' : fark > 0 ? `${fark} gün sonra` : `${-fark} gün önce`);

export interface AyBaslangici {
  hicriYil: number;
  ay: number;
  tarih: string;
}
/** Bugünün hicrî tarihi: kaynaktan alınan ay başlangıçlarına göre. Liste bugünü kapsamıyorsa null. */
export function hicriTarih(baslangiclar: AyBaslangici[], aylar: string[], simdi: Date): { metin: string; ay: number; gun: number; yil: number } | null {
  const sirali = [...baslangiclar].sort((a, b) => a.tarih.localeCompare(b.tarih));
  let secili: AyBaslangici | null = null;
  for (const b of sirali) if (gunFarki(b.tarih, simdi) <= 0) secili = b;
  if (!secili) return null;
  const gun = 1 - gunFarki(secili.tarih, simdi);
  if (gun > 30) return null; // sonraki ayın başlangıcı listede yok
  return { metin: `${gun} ${aylar[secili.ay - 1] ?? ''} ${secili.hicriYil}`.replace(/\s+/g, ' '), ay: secili.ay, gun, yil: secili.hicriYil };
}
