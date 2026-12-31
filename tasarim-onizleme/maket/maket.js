// TASARIM MAKETİ betiği: adresteki ?tasarim=a|b&tema=acik|koyu değerlerini uygular,
// ortak kabuğu (menü, üst çubuk) ve simgeleri sayfaya ekler. Site koduna taşınmaz.
(function () {
  const sorgu = new URLSearchParams(location.search);
  const tasarim = sorgu.get('tasarim') === 'b' ? 'b' : 'a';
  const tema = sorgu.get('tema') === 'koyu' ? 'koyu' : 'acik';
  const kok = document.documentElement;
  kok.dataset.tasarim = tasarim;
  kok.dataset.tema = tema;
  if (sorgu.has('cekim')) kok.dataset.cekim = '1';

  const SITE_ADI = window.MAKET_ADI || 'Delil'; // geçici ad

  const yollar = {
    ayet: '<path d="M4 5.5c2.5-1 5.5-1 8 .5 2.5-1.5 5.5-1.5 8-.5V18c-2.5-1-5.5-1-8 .5-2.5-1.5-5.5-1.5-8-.5z"/><path d="M12 6v12.5"/>',
    hadis: '<path d="M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1 1"/><path d="M14 10a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1-1"/>',
    icma: '<circle cx="9" cy="9.5" r="4.5"/><circle cx="15" cy="9.5" r="4.5"/><circle cx="12" cy="15" r="4.5"/>',
    kiyas: '<path d="M12 4v16M7 20h10M5 8h14"/><path d="M5 8l-2.5 6a2.7 2.7 0 0 0 5 0zM19 8l-2.5 6a2.7 2.7 0 0 0 5 0z"/>',
    ara: '<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/>',
    karistir: '<path d="M4 7h3c5 0 5 10 10 10h3M17 14l3 3-3 3"/><path d="M4 17h3c1.6 0 2.7-1 3.6-2.4M20 7h-3c-1.6 0-2.7 1-3.6 2.4M17 4l3 3-3 3"/>',
    ok: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    oynat: '<path d="M8 5.5v13l11-6.5z"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    ay: '<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',
    gunes: '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4"/>',
    yildiz: '<rect x="6" y="6" width="12" height="12"/><rect x="6" y="6" width="12" height="12" transform="rotate(45 12 12)"/>',
    sorular: '<circle cx="12" cy="12" r="8.5"/><path d="M9.6 9.6a2.5 2.5 0 1 1 3.6 2.2c-.8.5-1.2 1-1.2 1.9"/><path d="M12 16.6v.1"/>',
    kitaplik: '<path d="M5 4.5h3.5v15H5zM10.2 4.5h3.5v15h-3.5zM15.6 6l3.3-.9 3 13.6-3.3.9z"/>',
    kelam: '<circle cx="6" cy="6.5" r="2.5"/><circle cx="18" cy="6.5" r="2.5"/><circle cx="12" cy="18" r="2.5"/><path d="M8.5 6.5h7M7.2 8.7l3.6 7.1M16.8 8.7l-3.6 7.1"/>',
    agac: '<path d="M12 20.5V10M12 10L6 4.5M12 10l6-5.5M12 15l-5-2.5M12 15l5-2.5"/>',
    zaman: '<path d="M3 12h18"/><circle cx="6" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="18" cy="12" r="2"/>',
    domino: '<rect x="4" y="5" width="5" height="14" rx="1"/><rect x="12" y="6" width="5" height="14" rx="1" transform="rotate(14 14.5 13)"/>',
    taslak: '<path d="M12 4l9 16H3z"/><path d="M12 10v5M12 17.5v.1"/>',
    ibadet: '<path d="M6 20V11a6 6 0 0 1 12 0v9"/><path d="M4 20h16M12 5V3"/>',
    saat: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3.5 2"/>',
    takvim: '<rect x="4" y="5.5" width="16" height="14" rx="2"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4"/>',
    kelime: '<path d="M5 5.5h14v10H11l-4 3.5v-3.5H5z"/><path d="M9 9.5h6M9 12.5h4"/>',
    konum: '<path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
  };
  const ikon = (ad) => `<svg class="ikon" viewBox="0 0 24 24" aria-hidden="true">${yollar[ad] || ''}</svg>`;

  const bag = (sayfa, degisen = {}) => {
    const s = new URLSearchParams({ tasarim, tema, ...degisen });
    return `${sayfa}?${s}`;
  };
  const buSayfa = location.pathname.split('/').pop() || 'anasayfa.html';

  const menuOgeleri = window.MAKET_MENU || [
    ['Ana sayfa', 'yildiz', 'anasayfa.html'],
    ['Sorular', 'sorular', 'konu.html'],
    ['Kitaplık', 'kitaplik', '#'],
    ['Kelam', 'kelam', '#'],
    ['Hadis Usulü', 'agac', '#'],
  ];
  const menu = `<ul class="menu">${menuOgeleri
    .map(([ad, simge, sayfa]) => {
      const secili = sayfa === buSayfa ? ' aria-current="page"' : '';
      const adres = sayfa === '#' ? '#' : bag(sayfa);
      return `<li><a href="${adres}"${secili}>${ikon(simge)}${ad}</a></li>`;
    })
    .join('')}</ul>`;
  const marka = `<a class="marka" href="${bag('anasayfa.html')}">${ikon('yildiz')}${SITE_ADI}</a>`;
  const temaAdi = tema === 'koyu' ? 'Açık tema' : 'Koyu tema';
  const temaBag = bag(buSayfa, { tema: tema === 'koyu' ? 'acik' : 'koyu' });

  document.addEventListener('DOMContentLoaded', () => {
    document.body.insertAdjacentHTML(
      'afterbegin',
      `<header class="ust-cubuk">
         <button class="simge-dugme" type="button" aria-label="Menüyü aç">${ikon('menu')}</button>
         ${marka}
         <a class="simge-dugme" href="${temaBag}" aria-label="${temaAdi}">${ikon(tema === 'koyu' ? 'gunes' : 'ay')}</a>
       </header>
       <aside class="yan-menu" aria-label="Site menüsü">
         ${marka}
         <nav>${menu}</nav>
         <div class="menu-alt">
           <a class="tema-dugme" href="${temaBag}">${ikon(tema === 'koyu' ? 'gunes' : 'ay')}${temaAdi}</a>
           <span>Ücretsiz ve reklamsız.</span>
         </div>
       </aside>
       <nav class="maket-cubugu" aria-label="Maket seçenekleri">
         <a href="${bag(buSayfa, { tasarim: 'a' })}"${tasarim === 'a' ? ' aria-current="true"' : ''}>A · Kâğıt</a>
         <a href="${bag(buSayfa, { tasarim: 'b' })}"${tasarim === 'b' ? ' aria-current="true"' : ''}>B · Çini</a>
         <a href="${temaBag}">${temaAdi}</a>
       </nav>`
    );

    // data-ikon="ad" taşıyan öğelerin başına simge ekle
    document.querySelectorAll('[data-ikon]').forEach((el) => el.insertAdjacentHTML('afterbegin', ikon(el.dataset.ikon)));
    // Maket içi bağlantılar seçili tasarımı ve temayı korur
    document.querySelectorAll('a[data-sayfa]').forEach((a) => (a.href = bag(a.dataset.sayfa)));
    // Arapça ayet: Tanzil'den betikle alınan metin, elle yazılmaz
    const ayet = window.ORNEK_AYET;
    document.querySelectorAll('[data-ornek-ayet]').forEach((el) => {
      el.textContent = ayet ? ayet.metin : '[KAYNAK GEREKLİ]';
    });
  });
})();
