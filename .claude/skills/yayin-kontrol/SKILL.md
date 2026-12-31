---
name: yayin-kontrol
description: Bir aşamayı bitirmeden, kayıt (commit) atmadan veya yayından önce sitenin sağlam olduğunu doğrulamak için kullan. Denetim, derleme, onay kuralları, ekran görüntüsü ve Lighthouse sırasını içerir.
---

# Yayın öncesi kontrol

Sırayla çalıştır; biri kırmızıysa devam etme.

1. `npm run denetle` — içerik durumu; onaylıda yer tutucu/eksik onay bilgisi varsa hata.
2. `npm run kontrol` — `astro check`: 0 hata, 0 uyarı beklenir.
3. `npm run build` — canlı derleme. Kontrol: `dist/` içinde taslak konunun sayfası **olmamalı** (`grep -rl "<taslak başlık>" dist`).
4. Onay kuralları (şema veya süzgeç değiştiyse): geçici `src/content/konular/deneme-onay.md` ile üç deneme, sonra dosyayı sil:
   - onaylı + `[KAYNAK GEREKLİ]` → derleme durmalı
   - onaylı + `inceleyen`/`onayTarihi` yok → durmalı
   - onaylı + ayet var + seçili meal onaysız → durmalı
5. Görsel kontrol: `npm run dev` açıkken `scripts/ekran-goruntusu.mjs` ile A/B × açık/koyu, 390 ve 1280 px. Tasarım/tema seçimi için iş tanımına
   `"onBetik": "localStorage.setItem('gorunum-tasarim','b');localStorage.setItem('gorunum-tema','koyu')"` ekle; bir bölüme gitmek veya menüyü açmak için `sonBetik`.
6. Lighthouse (erişilebilirlik ve SEO ≥ 95): `npx astro preview --port 4322` + 
   `CHROME_PATH="C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe" npx lighthouse http://localhost:4322/ --chrome-flags="--headless=new" --only-categories=accessibility,seo`.
   SEO'yu **canlı derlemede** ölç: önizleme modunda (`PUBLIC_ICERIK_MODU=onizleme`) sayfalar bilerek `noindex` olur ve puan 66 çıkar.
7. Başlattığın sunucuları kapat.

## Bilinen tuzaklar
- Tam sayfa görüntü 16.000 pikseli aşarsa alt kısım tekrarlanır (tarayıcı sınırı); uzun sayfayı bölüm bölüm çek.
- Dosya kaydettikten hemen sonra çekim “target navigated or closed” hatası verebilir (dev sunucusu sayfayı yeniliyor); birkaç saniye bekleyip yinele.
- Görüntülerdeki alt ortadaki koyu çubuk Astro'nun geliştirme araç çubuğudur; sitede yoktur.
- Git Bash `/depo-adi` gibi değerleri Windows yoluna çevirir; alt yol denemesinde `MSYS_NO_PATHCONV=1`.
- `npm audit`: svgo zincirindeki uyarılar Astro'nun derleme zamanı bağımlılığından gelir; `npm audit fix --force` Astro'yu eski sürüme düşürür, **çalıştırma**.

## Kitaplık (okuyucu ve kelime testi) için ek kontroller

- Canlı derlemede (`npm run build`) `dist/kitaplik/kuran/<sayfa>/index.html` içinde `data-meal-metni` bulunmamalı (meal `onayli` değilse), `dist/kitaplik/kelime-verisi.json` boş olmalı (konu onaylı değilse), HTML'de “TASLAK” geçmemeli.
- Kelime işaretlemesi sayımla tutmalı: `/kitaplik/kelime-verisi.json` içindeki her ayet için, okuyucuda gösterilen metinde (sure başı besmelesi ayrılmış hâliyle) eşleşen kelime sayısı `kez` değerine eşit olmalı. 31.12.2026'da 3.621 ayet×kural denetiminde fark 0 çıktı. Sayım betiği ya da `besmelesiz()` değişirse yeniden denetle.
- 360 px'te taşma ölçümü: `/kitaplik/kuran/48/` (en uzun ayet), `/kitaplik/kuran/604/`, `/kitaplik/kuran/`, `/kitaplik/kelime-testi/`.
- Ekran görüntüsü betiğinde art arda okuyucu sayfaları tek iş dosyasında “Inspected target navigated or closed” hatası verebiliyor; her sayfayı ayrı iş dosyasıyla çek.
- `node scripts/meal-tam-al.mjs` çıktısında `SORUN` satırı 0 olmalı; `NOT` satırları kaynağın tutarsız olduğu ve kuralla çözülen yerlerdir (LISANSLAR.md'de yazılı).
