// NAMAZ VAKTİ HESABI: güneşin konumundan altı vakti hesaplar. Sunucu yok; hesap tarayıcıda yapılır.
// Ölçüler (açılar, ihtiyat payları, ikindi gölge katı) bu dosyada DEĞİL, konu dosyasındaki kaynaklı
// veridedir (namaz-vakitleri → gorsel.veri.hesap); burası yalnız gökbilim hesabını yapar.
// Güneş konumu: ABD Deniz Gözlemevi'nin yaklaşık formülleri (yaklaşık 1 yay dakikası doğruluk).

export const VAKIT_SIRASI = ['imsak', 'gunes', 'ogle', 'ikindi', 'aksam', 'yatsi'] as const;
export type VakitKimligi = (typeof VAKIT_SIRASI)[number];

export interface HesapOlculeri {
  /** İmsakta güneş merkezinin ufkun altındaki derecesi. */
  fecrAcisi: number;
  yatsiAcisi: number;
  /** Doğuş ve batışta güneş merkezinin ufkun altındaki derecesi (kırılma + yarıçap). */
  ufukAcisi: number;
  /** İkindi: gölge, cismin boyunun kaç katı (+ öğle gölgesi) olunca. */
  ikindiGolgeKati: number;
  /** İhtiyat (temkin) payları, dakika; erken alınan eksi. */
  temkinDakika?: Partial<Record<VakitKimligi, number | null>> | null;
}

const RAD = Math.PI / 180;
const sin = (d: number) => Math.sin(d * RAD);
const cos = (d: number) => Math.cos(d * RAD);
const tan = (d: number) => Math.tan(d * RAD);
const asin = (x: number) => Math.asin(x) / RAD;
const acos = (x: number) => Math.acos(x) / RAD;
const atan2 = (y: number, x: number) => Math.atan2(y, x) / RAD;
const acot = (x: number) => Math.atan(1 / x) / RAD;
const mod = (a: number, n: number) => ((a % n) + n) % n;

/** Miladî tarihin (UTC gece yarısı) Jülyen günü. */
function julyenGunu(yil: number, ay: number, gun: number): number {
  if (ay <= 2) { yil -= 1; ay += 12; }
  const a = Math.floor(yil / 100);
  const b = 2 - a + Math.floor(a / 4);
  return Math.floor(365.25 * (yil + 4716)) + Math.floor(30.6001 * (ay + 1)) + gun + b - 1524.5;
}

/** Güneşin dik açıklığı (derece) ve zaman denklemi (saat). */
function gunes(jd: number): { egim: number; denklem: number } {
  const d = jd - 2451545.0;
  const g = mod(357.529 + 0.98560028 * d, 360);
  const q = mod(280.459 + 0.98564736 * d, 360);
  const l = mod(q + 1.915 * sin(g) + 0.02 * sin(2 * g), 360);
  const e = 23.439 - 0.00000036 * d;
  const ra = mod(atan2(cos(e) * sin(l), cos(l)), 360) / 15;
  return { egim: asin(sin(e) * sin(l)), denklem: q / 15 - mod(ra, 24) };
}

/**
 * Verilen gün ve konum için altı vakti hesaplar.
 * Dönen değerler o günün UTC gece yarısından itibaren saattir (ör. 10.25 = 10:15 UTC); hesaplanamayan vakit (güneşin
 * o açıya inmediği yüksek enlemler) null döner.
 */
export function vakitleriHesapla(yil: number, ay: number, gun: number, enlem: number, boylam: number, olcu: HesapOlculeri): Record<VakitKimligi, number | null> {
  const jd = julyenGunu(yil, ay, gun) - boylam / (15 * 24);
  const ogleVakti = (t: number) => mod(12 - gunes(jd + t).denklem, 24);
  /** Güneşin ufka göre "yukseklik" derecesinde olduğu an; yon -1: öğleden önce, +1: sonra. */
  const aciVakti = (yukseklik: number, t: number, yon: -1 | 1): number | null => {
    const { egim } = gunes(jd + t);
    const x = (sin(yukseklik) - sin(egim) * sin(enlem)) / (cos(egim) * cos(enlem));
    if (x < -1 || x > 1) return null;
    return ogleVakti(t) + (yon * acos(x)) / 15;
  };
  const ikindiVakti = (t: number): number | null => {
    const { egim } = gunes(jd + t);
    return aciVakti(acot(olcu.ikindiGolgeKati + tan(Math.abs(enlem - egim))), t, 1);
  };
  // İlk tahminler (gün kesri), sonra iki tur yineleme: güneşin konumu vaktin kendisinde hesaplanır.
  let v: Record<VakitKimligi, number | null> = { imsak: 5, gunes: 6, ogle: 12, ikindi: 13, aksam: 18, yatsi: 18 };
  for (let tur = 0; tur < 2; tur++) {
    const k = (ad: VakitKimligi) => (v[ad] ?? 12) / 24;
    v = {
      imsak: aciVakti(-olcu.fecrAcisi, k('imsak'), -1),
      gunes: aciVakti(-olcu.ufukAcisi, k('gunes'), -1),
      ogle: ogleVakti(k('ogle')),
      ikindi: ikindiVakti(k('ikindi')),
      aksam: aciVakti(-olcu.ufukAcisi, k('aksam'), 1),
      yatsi: aciVakti(-olcu.yatsiAcisi, k('yatsi'), 1),
    };
  }
  // Yerel güneş saatinden UTC'ye: boylam farkı; ardından ihtiyat payı.
  const sonuc = {} as Record<VakitKimligi, number | null>;
  for (const ad of VAKIT_SIRASI) {
    const deger = v[ad];
    sonuc[ad] = deger === null ? null : deger - boylam / 15 + (olcu.temkinDakika?.[ad] ?? 0) / 60;
  }
  return sonuc;
}

/** UTC saatini (ör. 10.25) o günün Date nesnesine çevirir; dakikaya yuvarlar. */
export function vakitTarihi(yil: number, ay: number, gun: number, utcSaat: number): Date {
  return new Date(Date.UTC(yil, ay - 1, gun) + Math.round(utcSaat * 60) * 60000);
}
