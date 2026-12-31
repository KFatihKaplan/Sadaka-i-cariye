// node ara.mjs <kitap> <ilkId> <sonId> <düzenli ifade (harekesiz)> [en çok uzunluk]
import { metin, sayfa, yer } from './shamela.mjs';
const [, , k, a, b, r, n = 2500] = process.argv;
const sade = (t) => t.replace(/[\u064B-\u065F\u0670\u0640]/g, '');
const re = new RegExp(r);
const idler = Array.from({ length: b - a + 1 }, (_, i) => Number(a) + i);
const sonuc = {};
await Promise.all(Array.from({ length: 6 }, async () => { while (idler.length) { const i = idler.shift(); try { const h = await sayfa(k, i); if (h) sonuc[i] = [yer(h), metin(h)]; } catch (e) { console.log(String(e)); } } }));
for (const i of Object.keys(sonuc)) { const [y, t] = sonuc[i]; const uy = t.split('\n').filter((p) => re.test(sade(p))); if (uy.length) console.log(`### ${k}/${i} ${y}\n` + uy.map((u) => { const s = Math.max(0, u.search(/./)); return u.slice(s, s + Number(n)); }).join('\n')); }
