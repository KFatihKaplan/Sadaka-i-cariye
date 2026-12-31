# Arayan Bulur

Kur'an, kelam ve hadis usulünü sade ve görsel biçimde anlatan, ücretsiz ve reklamsız Türkçe bir eğitim sitesi. Çıkış sorusu: *Bildiğimiz hükümlere hangi ayetten, hangi olaydan varılıyor?* Sadaka-i câriye niyetiyle hazırlanır.

## İlkeler

- **Kaynaksız cümle yok.** Her iddianın yanında eser, cilt/sayfa, bağlantı ve özgün dildeki alıntı durur. Hadislerde kitap, numara, sıhhat derecesi ve bu hükmü veren âlim yazar.
- **Onaysız içerik yayımlanmaz.** Her içeriğin bir durumu vardır: `taslak`, `incelemede`, `onayli`. Canlı siteye yalnız bir ilahiyatçının onayladığı (`onayli`) içerik girer.
- **Telifli malzeme yok.** Kullanılan her metin, yazı tipi ve verinin lisansı [LISANSLAR.md](LISANSLAR.md) dosyasındadır.
- Görüş ayrılıkları ve zayıf rivayetler açıkça belirtilir. Canlı tasviri yoktur; görseller soyut ve geometriktir.

## Çalıştırma

Node.js 22.23 veya üstü gerekir.

```
npm install
npm run dev        # http://localhost:4321 — taslaklar "TASLAK" bandıyla görünür
npm run denetle    # içeriklerin durumu ve doldurulmamış yerler
npm run kontrol    # tür denetimi
npm run build      # canlı derleme: yalnız onaylı içerik
```

## İçerik nasıl onaylanır?

1. `npm run dev` ile siteyi aç; taslak konuyu oku. Her “Kaynak” satırındaki bağlantı eseri açar, “Özgün metni göster” alıntıyı gösterir.
2. Düzeltme gerekiyorsa ilgili dosyayı düzelt: konu `src/content/konular/`, hadis `src/content/hadisler/`, eser künyesi `src/content/kaynaklar/`.
3. Uygun bulunan dosyanın başındaki alanları şöyle değiştir:
   ```yaml
   durum: onayli
   inceleyen: "Adı Soyadı"
   onayTarihi: 2027-01-15
   ```
   Bir konu onaylanırken dayandığı hadislerin ve gösterdiği mealin (`src/data/kuran/meal-ayarlari.json`) de onaylanmış olması gerekir; değilse derleme hangi dosyanın eksik olduğunu söyleyerek durur.
4. Değişiklik GitHub'a gönderilince site kendiliğinden yeniden yayımlanır.

## Klasörler

| Klasör | İçerik |
|---|---|
| `src/content/` | Konular, hadisler, eser künyeleri, sözlük (şema: `src/content.config.ts`) |
| `src/data/kuran/` | Tanzil'den alınan Arapça metin ve meal verisi (elle yazılmaz) |
| `src/components/`, `src/layouts/`, `src/pages/` | Sitenin bileşenleri ve sayfaları |
| `src/styles/belirtecler.css` | İki görünümün (Kâğıt ve Mürekkep, Çini) ve açık/koyu temanın renk ve ölçüleri |
| `scripts/` | Kur'an metni ve meal alma, içerik denetimi, ekran görüntüsü betikleri |
| `arastirma/` | Kaynaklardan kopyalanan alıntılar ve içerik dosyalarını üreten betikler |
| `tasarim-onizleme/` | Tasarım maketleri (yayına girmez) |

## İçeriği inceleyecek kişi için

Önce [INCELEME-REHBERI.md](INCELEME-REHBERI.md): site nedir, hangi kaynaklar kullanıldı, bir bilgi nasıl teyit edilir, konu konu özet. Ayrıntılı kontrol listesi [DOGRULAMA.md](DOGRULAMA.md), kaynak dökümü [KULLANILAN-KAYNAKLAR.md](KULLANILAN-KAYNAKLAR.md).

## Yayın

`main` dalına gönderilen her değişiklik GitHub Actions ile derlenir ve derlenen site `gh-pages` dalına gönderilir; GitHub Pages o dalı yayımlar (`.github/workflows/yayin.yml`). Depo ayarı: Settings → Pages → “Deploy from a branch”, dal `gh-pages`, klasör `/ (root)`.

## Kaynaklar ve lisanslar

Kur'an metni: [Tanzil Project](https://tanzil.net). Tüm kaynaklar ve lisansları: [LISANSLAR.md](LISANSLAR.md).
