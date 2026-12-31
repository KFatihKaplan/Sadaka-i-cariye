// GÖRÜNÜM AYARLARI (tarayıcıda çalışır)
// Ziyaretçinin seçtiği tasarım (a: Kâğıt ve Mürekkep, b: Çini) ve tema (sistem / açık / koyu)
// tarayıcının yerel deposunda saklanır; sunucu veya üyelik gerekmez.
// İlk boyamada titreme olmaması için aynı mantığın küçük bir kopyası Temel.astro'nun <head> kısmındadır.

export type Tasarim = 'a' | 'b';
export type TemaSecimi = 'sistem' | 'acik' | 'koyu';

const TASARIM_ANAHTARI = 'gorunum-tasarim';
const TEMA_ANAHTARI = 'gorunum-tema';
const kok = document.documentElement;
const sistemKoyu = matchMedia('(prefers-color-scheme: dark)');

function oku(anahtar: string): string | null {
  try {
    return localStorage.getItem(anahtar);
  } catch {
    return null; // gizli gezinme vb. durumlarda depo kapalı olabilir
  }
}
function yaz(anahtar: string, deger: string) {
  try {
    localStorage.setItem(anahtar, deger);
  } catch {
    // Depo kapalıysa seçim yalnız bu sayfa için geçerli olur.
  }
}

export function tasarimSecimi(): Tasarim {
  return oku(TASARIM_ANAHTARI) === 'b' ? 'b' : 'a';
}
export function temaSecimi(): TemaSecimi {
  const deger = oku(TEMA_ANAHTARI);
  return deger === 'acik' || deger === 'koyu' ? deger : 'sistem';
}

function uygula(tasarim: Tasarim, tema: TemaSecimi) {
  kok.dataset.tasarim = tasarim;
  kok.dataset.tema = tema === 'sistem' ? (sistemKoyu.matches ? 'koyu' : 'acik') : tema;
}

export function tasarimAyarla(tasarim: Tasarim) {
  yaz(TASARIM_ANAHTARI, tasarim);
  uygula(tasarim, temaSecimi());
}
export function temaAyarla(tema: TemaSecimi) {
  yaz(TEMA_ANAHTARI, tema);
  uygula(tasarimSecimi(), tema);
  document.dispatchEvent(new CustomEvent('tema-degisti'));
}

// Sistem teması değişirse ve seçim "sistem" ise sayfa da değişir.
sistemKoyu.addEventListener('change', () => uygula(tasarimSecimi(), temaSecimi()));

// Hızlı tema düğmeleri (menüde ve üst çubukta): açık ↔ koyu
for (const dugme of document.querySelectorAll('[data-tema-dugmesi]')) {
  dugme.addEventListener('click', () => temaAyarla(kok.dataset.tema === 'koyu' ? 'acik' : 'koyu'));
}
