// Çift sarkaç benzetimi (tablo sayıları için). Bileşendeki betikle aynı denklem ve aynı ayarlar:
// eşit kütle, eşit ve 1 m uzunlukta kütlesiz kollar, sürtünme yok, g = 9,81; 4. derece Runge-Kutta, adım 1/1000 s.
export const G = 9.81, ADIM = 1 / 1000;
export function turev([a, b, wa, wb]) {
  const d = a - b, p = 3 - Math.cos(2 * d), s = Math.sin(d), c = Math.cos(d);
  return [wa, wb, (-3 * G * Math.sin(a) - G * Math.sin(a - 2 * b) - 2 * s * (wb * wb + wa * wa * c)) / p, (2 * s * (2 * wa * wa + 2 * G * Math.cos(a) + wb * wb * c)) / p];
}
export function ilerle(x, h = ADIM) {
  const ek = (k, m) => x.map((v, i) => v + k[i] * m);
  const k1 = turev(x), k2 = turev(ek(k1, h / 2)), k3 = turev(ek(k2, h / 2)), k4 = turev(ek(k3, h));
  return x.map((v, i) => v + (h / 6) * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]));
}
export const uc = ([a, b]) => [Math.sin(a) + Math.sin(b), Math.cos(a) + Math.cos(b)];
export const enerji = ([a, b, wa, wb]) => wa * wa + wb * wb / 2 + wa * wb * Math.cos(a - b) - G * (2 * Math.cos(a) + Math.cos(b));
const rad = Math.PI / 180;
export function uzaklik(aci, fark, saniye, h = ADIM) {
  let A = [aci * rad, aci * rad, 0, 0], B = [(aci + fark) * rad, (aci + fark) * rad, 0, 0];
  const E0 = enerji(A), cikti = []; let ayri = null, sapma = 0, enCok = 0;
  const n = Math.round(saniye / h), birSn = Math.round(1 / h);
  for (let i = 0; i <= n; i++) {
    const [p, q] = [uc(A), uc(B)], d = Math.hypot(p[0] - q[0], p[1] - q[1]) * 100;
    if (i % birSn === 0) cikti.push(d);
    enCok = Math.max(enCok, d);
    if (ayri === null && d > 50) ayri = i * h;
    sapma = Math.max(sapma, Math.abs((enerji(A) - E0) / (3 * G)));
    A = ilerle(A, h); B = ilerle(B, h);
  }
  return { cikti, ayri, sapma, enCok };
}
if (process.argv.includes('--dene'))
  for (const aci of [15, 30, 60, 90, 120, 150]) for (const f of [0.001, 0.01, 0.1, 1]) for (const h of [1 / 1000, 1 / 2000]) {
    const r = uzaklik(aci, f, 30, h);
    console.log(aci, f, 1 / h, 'ayrı', r.ayri?.toFixed(2), 'E', r.sapma.toExponential(1), [0, 2, 4, 6, 8, 10, 12, 15, 20, 30].map((t) => r.cikti[t].toFixed(2)).join(' '));
  }
