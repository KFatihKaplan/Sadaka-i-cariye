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

## İbadet bölümü için ek kontroller

- `node scripts/vakit-sinama.mjs`: tarayıcıdaki vakit hesabını konu dosyasındaki Diyanet saatleriyle karşılaştırır; en büyük fark 1 dakikayı geçmemeli (1.1.2027: 48 vakitte en büyük 1 dk, ortalama 0,25 dk). Ölçü ya da formül değişirse yeniden çalıştır; sayfadaki “N vakitle karşılaştırıldı” notu derlemede kendiliğinden güncellenir.
- Yayına giden derlemeyi alt yoluyla dene: `MSYS_NO_PATHCONV=1 ALT_YOL=/Sadaka-i-cariye PUBLIC_ICERIK_MODU=onizleme npx astro build --outDir dist-onizleme`, sonra aynı ortam değişkenleriyle `npx astro preview --outDir dist-onizleme --port 4322`. Kontrol: her sayfada `noindex`, alt yolsuz `href`/`src` yok, kırık bağlantı ve çapa 0; “Bugün” şeridi ve araçlar dolu geliyor. İş bitince `dist-onizleme/` silinir (depoya girmez).
- Araçlar JS'siz de okunmalı: `FarzHaritasi` ve `NamazAdimlari` JS yokken bütün başlıkları alt alta gösterir; `ZekatHesabi` elle hesap yolunu yazar.
- Şema ya da sözlük dosyaları değiştiyse geliştirme sunucusunu yeniden başlat; eski sunucu yeni terimleri göstermeyebilir. Önizleme sunucusuyla aynı anda başlatma: içerik ayarı zaman aşımına uğruyor (“Content config not loaded”) ve sayfalar eski veriyle geliyor.
- `.github/workflows/yayin.yml` değiştiyse göndermeden önce YAML'ı doğrula: `node -e "require('yaml').parse(require('fs').readFileSync('.github/workflows/yayin.yml','utf8'))"`. Adım adında `: ` (iki nokta + boşluk) varsa tırnağa al; yoksa GitHub “Invalid workflow file” der ve hiçbir iş başlamaz (1.1.2027'de oldu).
- Gönderimden sonra çalışmayı denetle: `curl -s "https://api.github.com/repos/<sahip>/<depo>/actions/runs?per_page=1"` ve `/actions/runs/<id>/jobs`. Listede iki tür çalışma görünür: bizim “Yayın” (derler, `gh-pages` dalına gönderir) ve GitHub'ın “pages build and deployment”ı (o dalı yayımlar). İkincisi `main` dalından çalışıp hata veriyorsa depo ayarlarında Pages dalı `gh-pages` yerine `main` seçilmiştir (bunu yalnız depo sahibi değiştirebilir).
- Yayın yolu (1.1.2027): site `gh-pages` dalından yayımlanır; iş akışı her gönderimde o dalı tek kayıtla yeniler. Elle göndermek gerekirse: alt yollu önizleme derlemesi (`MSYS_NO_PATHCONV=1` **şart**; unutulunca bütün stil yolları `/C:/Program Files/Git/...` oldu ve canlıya öyle gitti), içine `.nojekyll`, sonra o klasörde `git init -b gh-pages` + `git push --force <depo> gh-pages`. Gönderdikten sonra canlı ana sayfadaki `_astro` bağlantılarını `curl` ile tek tek dene.
