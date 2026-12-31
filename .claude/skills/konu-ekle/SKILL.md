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

## Konu bittikten sonra (ortak işler)
Ajan yalnız kendi konu dosyalarını yazar; şunlar tek elden yapılır:
1. Ajan raporunu `arastirma/RAPORLAR.json`'a ekle (konu kimliği → rapor).
2. `node arastirma/sozluk-uret.mjs --yaz`: rapordaki terimlerden sözlük dosyaları. Aynı terimi iki konu tanımladıysa hangisinin alınacağı betikteki `SECIM` tablosunda; kaynağı künyelerde olmayan terim `[KAYNAK GEREKLİ]` ile yazılır.
3. `node scripts/meal-al.mjs`: yeni ayetlerin meali. Çıktıdaki `SORUN` satırlarına bak; kaynağın birlikte çevirdiği ayetler (`birlikte`) sayfada tek kez gösterilir.
4. `node arastirma/dogrulama-listesi.mjs`: `DOGRULAMA.md`.
5. `npm run denetle` (ilgili soru ve terim uyarıları sıfır olmalı), `npm run kontrol`, `npm run build`.
6. Ölçüm: `scripts/ekran-goruntusu.mjs` işine `"olc": true` ve bir `sonBetik` verilirse betiğin döndürdüğü değer yazdırılır (360 px taşma, eksik işareti sayısı, tıklama sonucu); `cikti` yoksa görüntü alınmaz.

## Şablonun konuya göre değişen yerleri
- `adimlarBasligi`: delil bölümünün başlığı (varsayılan “Delil: hükme nasıl varıldı?”).
- `hikmetBasligi`, `hikmetNotu`: fıkhî hüküm olmayan ya da hassas konularda (kelam, tarih, mürted) hikmet başlığını ve altındaki notu değiştirir.
- Ayet kutusunun başlığı: ayette `asama` varsa “Bu ayet ne getirdi?”, yoksa “Bu ayet ne söylüyor?”.
- `gorusAyriligi` mezhep görüşü olmadan da kullanılabilir; başlık o zaman “Görüş ayrılığı” olur.
- Uzun metinlerde paragraf arası satır sonuyla verilir (bölüm, hikmet, itiraz cevabı, ayet açıklaması, hadis çevirisi).

## Üslup ve katman kuralı (31.12.2026)

- Hedef okur: İslam'a mesafeli, meraklı genç; çoğu yalnız Özet'i okur. Özet (en çok 80 kelime) sayfadaki en güçlü kaynaklı delille, kendinden emin bir dille başlar; “tek başına kanıtlamaz”, “tartışmalıdır” gibi çekinceler Özet'e girmez (çekince olmadan cümle yanlış oluyorsa girer).
- Açıklama'da en güçlü delil üstte durur. Kendi delilimizi küçülten “bu ne söylemez” paragrafı anlatımın ortasına konmaz: itiraz + güçlü cevap olarak “İtirazlar ve cevaplar”a ya da Derin'e yazılır; aynı çekince iki yerde tekrar edilmez.
- Derin katman sayfada kapalı gelir (tıklanınca açılır): görüş ayrılıkları, zayıf rivayetler, ayrıntı sayılar burada durur. Hiçbiri silinmez.
- Sınır: kaynakta olmayan yazılmaz; zayıf rivayet sahih gibi sunulmaz; çoğunluk/azınlık görüşü olduğundan farklı gösterilmez; kesinlik kaynağın desteklediği kadardır. İstenen vurgu kaynakla desteklenmiyorsa kaynağa göre yazılır ve raporlanır.
- Var olan bir konunun üslubunu düzeltirken: metin `arastirma/<konu>/uret.mjs` içinde değiştirilir ve `--yaz` ile yeniden üretilir; önce `git diff` ile konu dosyasında elle düzeltme olup olmadığına bakılır.
- Konuda geçen ayetler Kitaplık okuyucusunda kendiliğinden “konu” notu olarak görünür (`src/lib/ayet-notlari.ts`): `ayetler[].ozet` ve `inisOlayi.metin` oraya aynen taşınır; bu yüzden ikisi de tek başına okunduğunda anlaşılır olmalı.

## İbadet bölümüne konu eklerken

- Ajan tarifi `arastirma/AJAN-TARIFI.md` + `arastirma/IBADET-TARIFI.md` (Hanefî esası, `bolum: ibadet`, araçların `gorsel.veri` sözleşmeleri). Araç bileşenini ajan yazmaz; veriyi sözleşmeye göre doldurur.
- Rapor `arastirma/RAPORLAR-IBADET.json` dizisine eklenir; terimlerde `ornek` ve `nerede` de istenir. Sonra: `node arastirma/ibadet-sozluk.mjs --yaz`, `node arastirma/dogrulama-listesi.mjs`, `node scripts/kaynak-ozeti.mjs`.
- Giriş sayfasındaki kartın simgesi `src/pages/ibadet/index.astro` içindeki `SIMGE` eşlemesinden gelir.
- Ajanların kaynaktan indirdiği düz metinler (`arastirma/<konu>/*.txt`) depoya girmez.
