---
name: tasarim-onizleme
description: Yeni bir tasarım, sayfa düzeni veya görsel (zaman çizgisi, domino, ağaç) siteye işlenmeden önce maket hazırlayıp ekran görüntüleriyle kullanıcıya göstermek için kullan. Ekran görüntüsü alma veya görsel doğrulama gerektiğinde de kullan.
---

# Tasarım önizlemesi

Kural: kullanıcı önizlemeyi görüp onaylamadan tasarım siteye işlenmez.

## Adımlar
1. Maketi `tasarim-onizleme/maket/` içinde düz HTML + CSS olarak yaz. Renk ve biçimler CSS değişkeni olsun; onaylanınca `src/styles/belirtecler.css`'e taşınır.
2. Dinî içerik yazma: metinler `[YER TUTUCU]` / `[KAYNAK GEREKLİ]` olur. Arapça ayet gerekiyorsa Tanzil dosyasından betikle al (bkz. `maket/ornek-ayet.js`), elle yazma.
3. İş listesini (`tasarim-onizleme/isler.json`) güncelle ve çalıştır:
   `node scripts/ekran-goruntusu.mjs tasarim-onizleme/isler.json`
4. Görüntülerden birkaçını Read ile aç ve gözle kontrol et (taşma, yanlış sayaç, kesilen metin, Arapça harekeler).
5. Yeni renk çifti varsa kontrastı ölç; metin için en az 4,5:1 (WCAG AA).
6. `tasarim-onizleme/index.html` galerisine ekle; kullanıcıya bu dosyanın yolunu ver ve seçimini bekle.

## İş listesi biçimi
```json
{ "dosya": "tasarim-onizleme/maket/konu.html", "sorgu": "?tasarim=a&tema=koyu&cekim=1",
  "cikti": "tasarim-onizleme/goruntuler/ad.png",
  "genislik": 390, "yukseklik": 844, "olcek": 2, "mobil": true, "tamSayfa": true }
```
- Telefon: 390×844, `olcek: 2`, `mobil: true`. Masaüstü: 1280×800, `olcek: 1`.
- Çalışan bir site için `dosya` yerine `"url": "http://localhost:4321/..."` ver.
- `"tema": "dark"` tarayıcının `prefers-color-scheme` değerini taklit eder.
- `tamSayfa` pencereyi içerik boyuna uzatır; sabit (fixed) menü de tam boy çıkar.

## Bilinen tuzaklar
- İç içe listelerde sayaç ve kutu stilleri alt listeye sızar: `.liste > li` yaz.
- Amiri Quran için satır yüksekliği en az 2,4 olmalı, yoksa harekeler üst satıra değer.
- Dört öğeli ızgara 3 sütunda yetim kalır; `minmax(200px, 1fr)` ile dört sütun sığdır.
- Betik Edge'i `C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe` altında arar; farklıysa `EDGE_YOLU` ortam değişkeni.
- Çalışan sitede tasarım ve tema `localStorage` ile seçilir: işe `"onBetik": "localStorage.setItem('gorunum-tasarim','b');localStorage.setItem('gorunum-tema','koyu')"` ekle. Sayfa yüklendikten sonra bir şey yapmak (kaydırmak, menüyü açmak) için `"sonBetik"`.
- Tam sayfa görüntü 16.000 pikseli aşarsa alt kısım tekrarlanır; uzun sayfayı bölüm bölüm çek.
- `[hidden]` verilen bir öğeye bileşen stilinde `display` yazarsan gizlenmez; `.ad[hidden] { display: none; }` ekle (ana sayfadaki boş arama kutusu böyle görünmüştü).
- SVG içinde hareket eden bir işaretin (ör. güneş) geçtiği yola sabit yazı koyma; yazıyı işaretin yarıçapı kadar içeri al.
