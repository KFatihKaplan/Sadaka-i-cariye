// Shamela'da basılı cilt/sayfanın adresini bulur: node bul.mjs <kitap> <cilt> <sayfa> [adet]
import { shamela } from './al.mjs';
const [, , k, c, s, n] = process.argv;
const oku = async (p) => { for (let q = p; q < p + 6; q++) { try { const b = (await shamela(k, q)).baslik; const m = [/ج(\d+)/.exec(b)?.[1], /ص(\d+)/.exec(b)?.[1]]; if (m[1]) return [+(m[0] ?? 1), +m[1], q]; } catch (e) { if (!/404/.test(e.message)) throw e; return [1e9, 0, q]; } } return [1e9, 0, p]; };
let lo = 1, hi = 16000;
while (lo < hi) { const o = (lo + hi) >> 1; const [a, b] = await oku(o); if (a < +c || (a === +c && b < +s)) lo = o + 1; else hi = o; }
for (let p = lo; p < lo + +(n ?? 1); p++) { const r = await shamela(k, p); console.log(`\n#### ${k}/${p} ${r.baslik}\n${r.metin}`); }
