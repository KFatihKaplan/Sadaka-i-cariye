---
name: konu-ekle
description: Siteye yeni bir soru/konu (ör. faiz, teyemmüm, oruç, miras) eklerken kullan. Araştırmadan içerik dosyalarının üretilmesine ve doğrulamaya kadar bütün adımları ve tuzakları içerir.
---

# Yeni konu ekleme

Hedef: kullanıcıya **kaynaklı, dolu bir taslak** teslim etmek; ona yalnız doğrulama kalsın. `durum` hep `taslak` kalır.
Örnek alınacak tamamlanmış konu: `arastirma/icki-yasagi/` → `src/content/konular/icki-yasagi.md`.

## Adımlar
1. **Kapsamı belirle (kendin):** sorunun cümlesi, ilgili ayetler, hangi müfessir/fıkıh eserlerine bakılacağı, görselin türü (`zaman-cizgisi`, `domino`, `agac`, `yok`).
2. **Araştır (ajanlarla, paralel):** `kaynak-dogrula` becerisindeki yöntemle 3 Opus ajanı: (a) hadisler ve iniş olayı rivayetleri, (b) tefsirler, (c) fıkıh/mezhep görüşleri. Çıktı `arastirma/<konu>/{hadisler,tefsirler,fikih}.json`. Aynı anda birkaç konu araştırılabilir.
3. **Meal:** konu dosyası yazıldıktan sonra `node scripts/meal-al.mjs` eksik ayetleri alır. Yeni sure kullanılıyorsa `src/lib/kuran.ts` içindeki `SURE_ADLARI`'na ekle.
4. **Türkçe metni yaz (kendin):** `arastirma/icki-yasagi/uret.mjs` dosyasını `arastirma/<konu>/uret.mjs` olarak kopyala; metinleri değiştir. Arapça alıntı, cilt/sayfa ve bağlantı `atif('tefsir', id)` gibi yardımcılarla JSON'dan gelir, elle yazılmaz. Ortak araçlar: `scripts/lib/icerik-yaz.mjs`.
5. **Üret ve denetle:** `node arastirma/<konu>/uret.mjs --yaz` → `npm run denetle` → `npm run kontrol` → `npm run build` (canlı çıktıda taslak görünmemeli).
6. **Gözle bak:** `npm run dev` + `tasarim-onizleme` becerisindeki ekran görüntüsü yöntemi; A/B × açık/koyu, telefon ve masaüstü.
7. **Rapor:** ilahiyatçının özellikle bakması gereken yerleri (ihtilaflı rivayet, dizgi farkı, kaynaklar arası çelişki, bulunamayanlar) kullanıcıya listele.

## Yazım kuralları
- Her cümle bir atıfla desteklenebilmeli; desteklenmiyorsa yazma ya da `[KAYNAK GEREKLİ]` koy.
- “Taradığımız sayfalarda…”, “…'nin aktardığına göre” gibi sınırı belli ifadeler kullan; kaynağın söylemediğini genelleme.
- Yaygın anlatım kaynaklarda farklıysa (içkide “dört aşama” gibi) bunu açıkça yaz.
- Rivayet tartışmalıysa `inisOlayi.not` veya hadisin `not` alanında belirt; zayıfsa `zayifRivayet: true`.
- Hadis çevirisi “X anlatıyor: …” diye başlar (râvi künyede ayrıca görünür); `ceviriTuru: editor-meali`.
- Zaman çizgisi için `ozet` tek cümle; ayrıntı `aciklama` + `aciklamaAtiflari` alanında.
- Eser künyesi `src/content/kaynaklar/<kimlik>.yaml` (dosya adı = kimlik). Var olan kimliği yeniden kullan; aynı eseri iki adla açma.

## Tuzaklar
- `uret.mjs --yaz` dosyaların **üzerine yazar**. Kullanıcı içeriği elle düzeltmeye başladıysa betiği çalıştırma; düzeltmeyi doğrudan içerik dosyasında yap.
- Konu onaylıyken dayandığı hadis veya meal onaysızsa derleme durur (bilerek).
- `ilgili` en çok 3 konu alır; boş bırakılırsa ortak etiketlerle tamamlanır.
