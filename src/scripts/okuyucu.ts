// KUR'AN OKUYUCU (tarayıcıda çalışır): sayfa çevirme, görünüm seçimi, ayet eşleştirme, ayet notları
// ve "kelime testi" işaretlemesi. Betik çalışmasa da sayfa okunur; bağlantılarla çevrilir.

import type { KelimeVerisi } from '../lib/kelime-verisi';

const kok = document.querySelector<HTMLElement>('[data-okuyucu]')!;
const kitap = kok.querySelector<HTMLElement>('[data-kitap]')!;
const sayfaNo = Number(kok.dataset.sayfa);
const sonSayfa = Number(kok.dataset.son);
const taban = kok.dataset.taban!;
const parametreler = new URLSearchParams(location.search);
const kelimeKimligi = parametreler.get('k');
const kuralKimligi = parametreler.get('kr');
/** Kelime testi açıkken sayfa değiştirince seçim korunur. */
const ek = kelimeKimligi ? `?k=${encodeURIComponent(kelimeKimligi)}&kr=${encodeURIComponent(kuralKimligi ?? '')}` : '';
const sayfaAdresi = (n: number, capa = '') => `${taban}${n}/${ek}${capa}`;
const azHareket = matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------------------------------------------------------------- SAYFA ÇEVİRME
function git(n: number, capa = '') {
  if (n >= 1 && n <= sonSayfa && n !== sayfaNo) location.href = sayfaAdresi(n, capa);
}
if (ek) for (const b of kok.querySelectorAll<HTMLAnchorElement>('[data-sonraki], [data-onceki]')) b.href += ek;

// Mushaf sağdan sola açılır: sol ok sonraki sayfa, sağ ok önceki sayfa.
document.addEventListener('keydown', (olay) => {
  if (olay.altKey || olay.ctrlKey || olay.metaKey || olay.shiftKey) return;
  if ((olay.target as Element).closest('input, select, textarea, [popover]')) return;
  if (olay.key === 'ArrowLeft') git(sayfaNo + 1);
  else if (olay.key === 'ArrowRight') git(sayfaNo - 1);
});
// Telefonda yana kaydırma (parmak sağa: sonraki sayfa; kâğıt mushafta sayfa çevirir gibi).
let baslangic: { x: number; y: number } | undefined;
kitap.addEventListener('touchstart', (olay) => { const d = olay.changedTouches[0]!; baslangic = { x: d.clientX, y: d.clientY }; }, { passive: true });
kitap.addEventListener('touchend', (olay) => {
  if (!baslangic || getSelection()?.toString()) return;
  const d = olay.changedTouches[0]!;
  const dx = d.clientX - baslangic.x, dy = d.clientY - baslangic.y;
  baslangic = undefined;
  if (Math.abs(dx) > 70 && Math.abs(dy) < 40) git(sayfaNo + (dx > 0 ? 1 : -1));
}, { passive: true });

kok.querySelector<HTMLFormElement>('[data-sayfaya-git]')?.addEventListener('submit', (olay) => {
  olay.preventDefault();
  git(Number(new FormData(olay.target as HTMLFormElement).get('sayfa')));
});
kok.querySelector<HTMLSelectElement>('[data-sureye-git]')?.addEventListener('change', (olay) => {
  const [n, capa] = (olay.target as HTMLSelectElement).value.split('#');
  if (Number(n) === sayfaNo) location.hash = capa!;
  else git(Number(n), `#${capa}`);
});

// ---------------------------------------------------------------- GÖRÜNÜM (ikisi / Arapça / meal)
const GORUNUM_ANAHTARI = 'okuyucu-gorunum';
function gorunumAyarla(deger: string, kaydet = true) {
  if (!['ikisi', 'arapca', 'meal'].includes(deger)) return;
  kitap.dataset.gorunum = deger;
  for (const d of kok.querySelectorAll<HTMLElement>('[data-gorunum-sec]')) d.setAttribute('aria-pressed', String(d.dataset.gorunumSec === deger));
  if (kaydet) try { localStorage.setItem(GORUNUM_ANAHTARI, deger); } catch { /* depo kapalı */ }
}
if (kok.querySelector('[data-gorunum-sec]')) {
  try { gorunumAyarla(localStorage.getItem(GORUNUM_ANAHTARI) ?? 'ikisi', false); } catch { /* depo kapalı */ }
  for (const d of kok.querySelectorAll<HTMLElement>('[data-gorunum-sec]')) d.addEventListener('click', () => gorunumAyarla(d.dataset.gorunumSec!));
}

// ---------------------------------------------------------------- AYET EŞLEŞTİRME
// Arapça ayetin ya da mealin üstüne gelince karşılığı da işaretlenir.
function vurgula(anahtar: string | undefined, acik: boolean) {
  if (!anahtar) return;
  for (const oge of kok.querySelectorAll(`[data-a="${anahtar}"]`)) oge.classList.toggle('vurgulu', acik);
}
for (const tur of ['mouseover', 'focusin'] as const) kitap.addEventListener(tur, (olay) => vurgula((olay.target as Element).closest<HTMLElement>('[data-a]')?.dataset.a, true));
for (const tur of ['mouseout', 'focusout'] as const) kitap.addEventListener(tur, (olay) => vurgula((olay.target as Element).closest<HTMLElement>('[data-a]')?.dataset.a, false));

// ---------------------------------------------------------------- AYET NOTLARI
// Düğmeye dokununca açılır (tarayıcının Popover özelliği). Fareyle üstünde beklenince de açılır.
let bekleyen: number | undefined;
for (const dugme of kok.querySelectorAll<HTMLElement>('[data-not-dugmesi]')) {
  const kutu = document.getElementById(dugme.getAttribute('popovertarget') ?? '');
  if (!kutu || !('showPopover' in kutu)) continue;
  dugme.addEventListener('mouseenter', () => { bekleyen = window.setTimeout(() => { if (!kutu.matches(':popover-open')) kutu.showPopover(); }, 600); });
  dugme.addEventListener('mouseleave', () => clearTimeout(bekleyen));
}

// ---------------------------------------------------------------- KELİME TESTİ
// Adres ?k=gun&kr=a ile gelmişse: o kelimenin, o sayma kuralına giren geçişleri bu sayfada işaretlenir.
// Sayım verisi konu sayfasındaki sayım betiğinin çıktısıdır; burada yalnız gösterilir.
const DURAK = /[\u06D6-\u06DC\u06DE\u06E9]/g; // sayım betiğindeki "duraksiz" ile aynı
async function kelimeTesti() {
  const cubuk = kok.querySelector<HTMLElement>('[data-kelime-cubugu]')!;
  let veri: KelimeVerisi;
  try {
    const yanit = await fetch(kok.dataset.kelimeVerisi!);
    if (!yanit.ok) return;
    veri = await yanit.json();
  } catch { return; }
  const kelime = veri.kelimeler.find((k) => k.id === kelimeKimligi);
  const kural = veri.kurallar.find((k) => k.id === kuralKimligi) ?? veri.kurallar[0];
  if (!kelime || !kural) return;

  // Kurala giren geçişler: [sure, ayet, sayfa, kaç kez, biçim], mushaf sırasıyla
  const gecisler = kelime.gruplar.filter((g) => kural.turler.includes(g.tur)).flatMap((g) => g.bicimler.flatMap((b) => b.y.map((y) => ({ sure: y[0], ayet: y[1], sayfa: y[2], kez: y[3], bicim: b.b }))));
  gecisler.sort((a, b) => a.sure - b.sure || a.ayet - b.ayet);
  const toplam = gecisler.reduce((t, g) => t + g.kez, 0);
  const onceki = gecisler.filter((g) => g.sayfa < sayfaNo).reduce((t, g) => t + g.kez, 0);
  const burada = gecisler.filter((g) => g.sayfa === sayfaNo);

  // Bu sayfadaki kelimeleri işaretle
  const isaretler: HTMLElement[] = [];
  const bicimler = new Map<string, Set<string>>();
  for (const g of burada) bicimler.set(`${g.sure}:${g.ayet}`, (bicimler.get(`${g.sure}:${g.ayet}`) ?? new Set()).add(g.bicim));
  for (const [anahtar, kume] of bicimler) {
    const metin = kok.querySelector<HTMLElement>(`.ayet[data-a="${anahtar}"] [data-m]`);
    if (!metin) continue;
    const kelimeler = metin.textContent!.split(' ');
    metin.textContent = '';
    kelimeler.forEach((k, sira) => {
      if (sira) metin.append(' ');
      if (kume.has(k.replace(DURAK, ''))) {
        const isaret = document.createElement('mark');
        isaret.textContent = k;
        metin.append(isaret);
        isaretler.push(isaret);
      } else metin.append(k);
    });
  }
  isaretler.forEach((isaret, sira) => { isaret.title = `${kelime.ad}: ${onceki + sira + 1}. geçiş (toplam ${toplam})`; });

  const sayfalar = [...new Set(gecisler.map((g) => g.sayfa))].sort((a, b) => a - b);
  const sonrakiYer = sayfalar.find((s) => s > sayfaNo);
  const oncekiYer = [...sayfalar].reverse().find((s) => s < sayfaNo);
  const beklenen = burada.reduce((t, g) => t + g.kez, 0);
  const aralik = isaretler.length === 0 ? '' : isaretler.length === 1 ? `${onceki + 1}.` : `${onceki + 1}.–${onceki + isaretler.length}.`;

  cubuk.hidden = false;
  cubuk.innerHTML = '';
  const yazi = document.createElement('span');
  const guclu = (metin: string, sinif = '') => { const s = document.createElement('strong'); s.textContent = metin; if (sinif) s.className = sinif; return s; };
  yazi.append(guclu(`${kelime.ad} (${kelime.okunus})`), ` · ${kural.ad} · `);
  if (isaretler.length) yazi.append('bu sayfada ', guclu(String(isaretler.length), 'sayi'), ` yerde (${aralik}) · toplam `, guclu(String(toplam), 'sayi'));
  else yazi.append('bu sayfada geçmiyor · toplam ', guclu(String(toplam), 'sayi'));
  if (isaretler.length !== beklenen) yazi.append(` · Uyarı: sayım ${beklenen} diyor, sayfada ${isaretler.length} işaretlendi.`);
  cubuk.append(yazi);

  const gez = document.createElement('span');
  gez.className = 'gez';
  const baglanti = (metin: string, href: string) => { const a = document.createElement('a'); a.textContent = metin; a.href = href; return a; };
  if (sonrakiYer) gez.append(baglanti(`‹ Sonraki yer (s. ${sonrakiYer})`, sayfaAdresi(sonrakiYer, '#kelime')));
  if (oncekiYer) gez.append(baglanti(`Önceki yer (s. ${oncekiYer}) ›`, sayfaAdresi(oncekiYer, '#kelime')));
  gez.append(baglanti('Listeye dön', `${kok.dataset.kelimeTesti}?k=${encodeURIComponent(kelime.id)}&kr=${encodeURIComponent(kural.id)}`));
  gez.append(baglanti('Kapat', `${taban}${sayfaNo}/`));
  cubuk.append(gez);

  // Listeden belirli bir ayete gelindiyse o ayetteki, değilse sayfadaki ilk işaret öne çıkar.
  const hedefAyet = /^#a-(\d+)-(\d+)$/.exec(location.hash);
  const ilk = (hedefAyet && isaretler.find((i) => i.closest(`[data-a="${hedefAyet[1]}:${hedefAyet[2]}"]`))) || isaretler[0];
  if (ilk) {
    ilk.classList.add('sirada');
    ilk.scrollIntoView({ block: 'center', behavior: azHareket ? 'auto' : 'smooth' });
  }
}
if (kelimeKimligi) void kelimeTesti();
