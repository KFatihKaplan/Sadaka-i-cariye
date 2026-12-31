// İbadet maketleri için ortak ayar: site adı ve yeni menü (maket.js'ten önce yüklenir).
window.MAKET_ADI = 'Arayan Bulur';
window.MAKET_MENU = [
  ['Ana sayfa', 'yildiz', 'anasayfa.html'],
  ['Sorular', 'sorular', 'konu.html'],
  ['İbadet', 'ibadet', 'ibadet.html'],
  ['Kitaplık', 'kitaplik', '#'],
  ['Kelam', 'kelam', '#'],
  ['Hadis Usulü', 'agac', '#'],
];
// Alt sayfalar da menüde "İbadet"i seçili göstersin.
document.addEventListener('DOMContentLoaded', () => {
  if (/(vakitler|gunler|zekat|namaz)\.html$/.test(location.pathname)) {
    document.querySelectorAll('.menu a').forEach((a) => { if (a.textContent.trim() === 'İbadet') a.setAttribute('aria-current', 'page'); });
  }
});
