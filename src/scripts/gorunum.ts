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

// ---------------------------------------------------------------- MEAL SEÇİMİ
// Ayetlerin altındaki ve okuyucudaki "İzmirli / Elmalılı" düğmeleri. Seçim bütün sayfalarda geçerlidir.
const MEAL_ANAHTARI = 'gorunum-meal';
/** Seçili mealin kimliği; seçim yoksa sayfadaki ilk düğmenin meali (sitenin varsayılanı). */
export function mealSecimi(): string | undefined {
  return kok.dataset.meal ?? document.querySelector<HTMLElement>('[data-meal-sec]')?.dataset.mealSec;
}
function mealDugmeleriniIsaretle() {
  const secili = mealSecimi();
  for (const dugme of document.querySelectorAll<HTMLElement>('[data-meal-sec]')) dugme.setAttribute('aria-pressed', String(dugme.dataset.mealSec === secili));
}
export function mealAyarla(kimlik: string) {
  yaz(MEAL_ANAHTARI, kimlik);
  kok.dataset.meal = kimlik;
  mealDugmeleriniIsaretle();
  document.dispatchEvent(new CustomEvent('meal-degisti'));
}
document.addEventListener('click', (olay) => {
  const dugme = (olay.target as Element).closest<HTMLElement>('[data-meal-sec]');
  if (dugme?.dataset.mealSec) mealAyarla(dugme.dataset.mealSec);
});
mealDugmeleriniIsaretle();
