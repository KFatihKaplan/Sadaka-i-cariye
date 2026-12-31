// İÇERİK ÜRETİM ARAÇLARI
// arastirma/<konu>/uret.mjs betikleri bunu kullanır: araştırma JSON'larındaki Arapça alıntıları
// elle yazmadan içerik dosyalarına (YAML) aktarmak için küçük, bağımlılıksız yardımcılar.

import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

/** Basılı nüshanın dipnot işaretlerini ((١), (٢)…) alıntıdan çıkarır; metnin kendisine dokunmaz. */
export const temizle = (metin) => metin.replace(/\s*\([٠-٩]+\)/g, '').replace(/\s+/g, ' ').trim();
export const ilkAdres = (url) => (Array.isArray(url) ? url[0] : url);

/**
 * Sözlük tanımının sonundaki editör notunu ("(Tanım editöre ait; …)" gibi) tanımdan ayırır.
 * Not okura gösterilmez; `editorNotu` alanına yazılır ve DOGRULAMA.md'de listelenir.
 */
export function notuAyir(aciklama) {
  const es = /\s*\(([^()]*(?:Tanım|sözlük tanımı)[^()]*)\)\s*$/.exec(aciklama);
  if (!es) return { tanim: aciklama.trim(), not: undefined };
  return { tanim: aciklama.slice(0, es.index).trim(), not: es[1].trim() };
}

// ---- YAML yazıcı: kısa metin çift tırnakla, uzun metin katlamalı (>-), Arapça tek satırda.
const B = (n) => '  '.repeat(n);
function sar(metin, genislik = 100) {
  const satirlar = [];
  let satir = '';
  for (const kelime of metin.split(' ')) {
    if (satir && (satir + ' ' + kelime).length > genislik) {
      satirlar.push(satir);
      satir = kelime;
    } else satir = satir ? `${satir} ${kelime}` : kelime;
  }
  if (satir) satirlar.push(satir);
  return satirlar;
}
function skaler(deger, n) {
  if (typeof deger !== 'string') return String(deger);
  // Paragraflar (satır sonuyla ayrılmış) korunur: katlamalı blokta boş satır = paragraf sonu.
  const paragraflar = deger.split(/\n+/).map((p) => p.replace(/\s+/g, ' ').trim()).filter(Boolean);
  if (paragraflar.length === 1 && paragraflar[0].length <= 90) return JSON.stringify(paragraflar[0]);
  const satirlar = paragraflar.map((p) => {
    const arapca = (p.match(/[\u0600-\u06FF]/g) ?? []).length > p.length / 2;
    return (arapca ? [p] : sar(p)).map((satir) => B(n) + satir).join('\n');
  });
  return '>-\n' + satirlar.join('\n\n');
}
export function yamlYaz(deger, n = 0) {
  if (Array.isArray(deger)) {
    return deger
      .map((oge) => {
        if (oge === null || typeof oge !== 'object') return `${B(n)}- ${skaler(oge, n + 1)}`;
        return yamlYaz(oge, n + 1).replace(B(n + 1), `${B(n)}- `);
      })
      .join('\n');
  }
  return Object.entries(deger)
    .filter(([, v]) => v !== undefined)
    .map(([k, v]) => {
      if (Array.isArray(v)) {
        if (v.length === 0) return `${B(n)}${k}: []`;
        if (v.every((x) => typeof x === 'string' && x.length < 40)) return `${B(n)}${k}: [${v.map((x) => JSON.stringify(x)).join(', ')}]`;
        return `${B(n)}${k}:\n${yamlYaz(v, n + 1)}`;
      }
      if (v !== null && typeof v === 'object') return `${B(n)}${k}:\n${yamlYaz(v, n + 1)}`;
      return `${B(n)}${k}: ${skaler(v, n + 1)}`;
    })
    .join('\n');
}


/** { 'yol/dosya': 'içerik' } eşlemesini yazar. Güvenlik için yalnız --yaz verilirse diske dokunur. */
export function dosyalariYaz(kok, dosyalar) {
  if (!process.argv.includes('--yaz')) {
    console.log('Yazılacak dosyalar (yazmak için --yaz ekleyin):\n' + Object.keys(dosyalar).map((d) => '  ' + d).join('\n'));
    return;
  }
  for (const [yol, icerik] of Object.entries(dosyalar)) {
    mkdirSync(dirname(join(kok, yol)), { recursive: true });
    writeFileSync(join(kok, yol), icerik, 'utf8');
    console.log('✓', yol);
  }
}
