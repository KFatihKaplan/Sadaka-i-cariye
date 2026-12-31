# Proje kuralları

**Arayan Bulur** (geçici ad): ücretsiz, reklamsız, Türkçe Kur'an / kelam / hadis usulü eğitim sitesi (sadaka-i câriye niyetiyle).
Kullanıcıyla Türkçe konuş; kıdemli geliştirici değil, önemli teknik kararların nedenini kısaca açıkla.

## İçerik (kesin)
- Ayet, hadis, meal, tefsir, kaynak bilgisini hafızadan yazma, uydurma. Eksik yere `[KAYNAK GEREKLİ]` koy.
- İçerik boş bırakılmaz: telifsiz kaynaklar açılıp okunarak **kaynaklı taslak** yazılır; kullanıcıya yalnız doğrulama işi kalmalı. Her iddianın yanında eser, cilt/sayfa, bağlantı ve özgün dildeki alıntı durur.
- Arapça Kur'an metni ve meal elle yazılmaz; kaynaktan betikle alınır ve `src/data/kuran/` dosyalarından referansla gelir. Arapça hadis/tefsir alıntıları da araştırma JSON'undan betikle kopyalanır.
- Her iddiada atıf; her hadiste kitap, numara, sıhhat derecesi ve hükmü veren.
- Konu sayfası: özet en çok 80 kelime; hükmün **delili** ile **hikmeti** ayrı başlıkta; en güçlü itiraz dürüstçe yazılıp cevaplanır; kaynak istenen açıyı desteklemiyorsa metin kaynağa göre yazılır ve raporlanır.
- Görüş ayrılıklarını, zayıf/tartışmalı rivayetleri ve kaynaklar arasındaki çelişkileri açıkça belirt; yaygın anlatım kaynaklarda farklıysa bunu yaz.
- `durum` alanını (içerikte ve `meal-ayarlari.json`'da) asla `onayli` yapma; bunu yalnız kullanıcı yapar (içeriği ilahiyatçı annesi onaylar).
- Peygamber ve sahabe tasviri yok; görseller soyut ve geometrik.
- Lisansı doğrulanıp `LISANSLAR.md`'ye yazılmamış metin, ses, font, görsel eklenmez. Telif riski olan hiçbir şey kullanılmaz.

## Verilmiş kararlar
- Arapça metin: Tanzil (Uthmani), değiştirmeden, kaynak notu ve bağlantıyla.
- Yazı tipleri: Amiri Quran (Arapça), Literata (okuma), Inter (arayüz); hepsi SIL OFL.
- Tasarım: iki görünüm birlikte yaşar (A "Kâğıt ve Mürekkep", B "Çini"), açık/koyu temayla; kullanıcı Ayarlar sayfasından seçer. Yeni bileşen dördünde de (A/B × açık/koyu) kontrol edilir.
- Meal: yalnız telifsiz. İki aday taslak olarak duruyor (İzmirli seçili, Elmalılı özgün); **seçim ve onay kullanıcıda**. Ayrıntı ve açık sorular `LISANSLAR.md`'de. Tanzil'deki "Elmalılı" kullanılmaz.
- Ses: doğrulanmış serbest kayıt yok; oynatıcı gizli kalır.
- Hadis Türkçesi: sitenin kendi anlam aktarımı (`ceviriTuru: editor-meali`).
- Kullanılmaz: Quran.com / Quran Foundation verisi, KFGQPC Hafs yazı tipi, telifli tenkitli neşirlerin metni (yalnız karşılaştırma için bakılır).
- Yayın: GitHub Pages, herkese açık depo. Taslaklar yalnız yerelde görünür.

## Kod
- Astro + TypeScript strict, statik çıktı. Sunucu, veritabanı, üyelik yok.
- Yeni bağımlılık eklemeden önce gerekçesini söyle ve onay al.
- Renk, boşluk, yazı boyutu yalnız `src/styles/belirtecler.css` içinden.
- Ayet yalnız `AyetBlogu`, hadis yalnız `HadisKarti`, atıf yalnız `Atif` ile gösterilir.
- İçeriğe yalnız `src/lib/icerik.ts` üzerinden ulaş (yayın süzgeci orada); iç bağlantılarda `src/lib/yollar.ts`.
- Animasyon hafif olur ve `prefers-reduced-motion`'a uyar; ses kendiliğinden çalmaz.
- Adlandırma: içerik alanları ve dosya adları Türkçe, ASCII harflerle.

## Nerede ne var
- `src/content/konular/*.md` konu · `hadisler/*.yaml` hadis · `kaynaklar/*.yaml` eser künyesi (dosya adı = kimlik) · `sozluk/*.yaml` terim · şema `src/content.config.ts`
- `src/components/gorsel/*.astro`: konuya özel etkileşimli görseller. Konu dosyasında `gorsel: { tur: ozel, bilesen: Ad, ad, veri }`; bileşen `{ veri, konu }` alır, dinî/olgusal metin bileşene gömülmez, `veri`den gelir.
- `src/data/kuran/`: `quran-uthmani.txt` (Tanzil), `meal.json` (betik üretir), `meal-ayarlari.json` (elle: seçili meal, durum, düzeltmeler, notlar)
- `arastirma/<konu>/`: ajanların kaynaklardan kopyaladığı JSON'lar + içerik dosyalarını üreten `uret.mjs` (`indirilen/` ve `goruntuler/` depoya girmez)
- `arastirma/AJAN-TARIFI.md`: konu ajanlarının ortak tarifi · `RAPORLAR.json`: ajan raporları · `sozluk-uret.mjs`, `dogrulama-listesi.mjs`: raporlardan sözlüğü ve `DOGRULAMA.md`'yi üretir
- `DOGRULAMA.md`: onaylayacak kişi için konu konu bakılacaklar listesi (betik üretir)
- `tasarim-onizleme/`: maketler ve ekran görüntüleri (yayına girmez)

## Çalışma düzeni
- Aşama aşama ilerle; her aşama sonunda dur ve onay bekle. Uzun işlerde ara ara kısa durum bilgisi ver.
- Her aşamadan önce kullanılacak teknolojiyi ve nedenini kısaca açıkla.
- Tasarım veya görsel değişikliğinden önce `tasarim-onizleme/` içinde ekran görüntülü önizleme göster; onaysız siteye işleme.
- Çok konulu işlerde konu başına bir ajan, aynı anda en çok 6 (Workflow aracı). Ajan yalnız kendi içerik dosyalarını ve kendi görsel bileşenini yazar; şema, şablon, sözlük, menü gibi ortak dosyalara dokunmaz, ihtiyacını raporlar. Ortak dosyalar, sözlük, meal ve bağlantılar ajanlar bitince tek elden güncellenir.
- Bağımsız basit işleri Opus ajanlarına böl; mimari, tasarım ve mantık kararlarını kendin ver. Ajanlar dinî içeriği hafızadan yazamaz; yalnız açtıkları sayfadan kopyalar.
- Tekrarlanan işler için `.claude/skills/` içindeki tarifleri kullan ve güncelle: `konu-ekle`, `kaynak-dogrula`, `lisans-kontrol`, `yayin-kontrol`, `tasarim-onizleme`.

## Komutlar
- `npm run dev` taslaklar görünür · `npm run build` yalnız onaylı · `npm run denetle` içerik durumu · `npm run kontrol` tür denetimi
- `node scripts/meal-al.mjs` konulardaki ayetlerin mealini alır · `node scripts/kuran-metni-al.mjs` Tanzil metnini yeniler
- `node arastirma/sozluk-uret.mjs --yaz` sözlüğü raporlardan üretir (**üzerine yazar**) · `node arastirma/dogrulama-listesi.mjs` `DOGRULAMA.md`'yi yeniler
- `node arastirma/<konu>/uret.mjs --yaz` içerik dosyalarını üretir (**üzerine yazar**; elle düzeltme yapıldıktan sonra çalıştırma)
- `node scripts/ekran-goruntusu.mjs <isler.json>` Edge ile ekran görüntüsü (ek paket gerekmez)
- Git Bash'te alt yol denemesi yaparken `MSYS_NO_PATHCONV=1` kullan (yoksa `/depo-adi` Windows yoluna çevrilir).
