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
- **Üslup (31.12.2026 kararı):** hedef okur İslam'a mesafeli, meraklı genç; çoğu yalnız Özet'e göz gezdirir. Özet ve Açıklama en güçlü kaynaklı delille, kendinden emin ve sıcak bir dille başlar; kendi delilimizi küçülten “bu neyi kanıtlamaz” paragrafları anlatımın ortasında durmaz, “İtirazlar ve cevaplar”a ya da Derin'e iner. Sınır değişmez: kaynakta olmayan yazılmaz, zayıf rivayet sahih gibi sunulmaz, görüş ayrılığı silinmez (yalnız yeri değişir), kesinlik kaynağın desteklediği kadardır.
- `durum` alanını (içerikte ve `meal-ayarlari.json`'da) asla `onayli` yapma; bunu yalnız kullanıcı yapar (içeriği ilahiyatçı annesi onaylar).
- Peygamber ve sahabe tasviri yok; görseller soyut ve geometrik.
- Lisansı doğrulanıp `LISANSLAR.md`'ye yazılmamış metin, ses, font, görsel eklenmez. Telif riski olan hiçbir şey kullanılmaz.

## Verilmiş kararlar
- Arapça metin: Tanzil (Uthmani), değiştirmeden, kaynak notu ve bağlantıyla.
- Yazı tipleri: Amiri Quran (Arapça), Literata (okuma), Inter (arayüz); hepsi SIL OFL.
- Geniş ekran (1.1.2027, kullanıcı isteği): içerik ortada sıkışmaz; `--icerik-genislik` 1600 px, konu sayfasında 1600 px ve üstünde sağda yapışkan “Bu sayfada” sütunu, sözlük iki sütun. Yeni sayfa da 1920 px genişlikte denenir.
- Tasarım: iki görünüm birlikte yaşar (A "Kâğıt ve Mürekkep", B "Çini"), açık/koyu temayla; kullanıcı Ayarlar sayfasından seçer. Yeni bileşen dördünde de (A/B × açık/koyu) kontrol edilir.
- Meal: yalnız telifsiz. İkisi de tam metin olarak kullanılır (İzmirli ilk gösterilen, Elmalılı özgün; dipnotsuz); okur düğmeyle aralarında geçer, altında künye ve kaynağa bağlantı durur. **`durum` onayı kullanıcıda.** Ayrıntı `LISANSLAR.md`'de. Tanzil'deki "Elmalılı" ve sadeleştirilmiş sürümler kullanılmaz. Elmalılı'nın dijital metninde satır düşmüş ayetler var (31.12.2026 karşılaştırması); bunlar `meal-ayarlari.json` → `notlar` ile işaretlidir, telifli neşirden tamamlanmaz.
- Çağdaş kaynaklardan kısa alıntılar şimdilik kalır (kullanıcı bir bilene soracak); dökümü `KULLANILAN-KAYNAKLAR.md`.
- Konu sayfasında Derin katman kapalı gelir, tıklanınca açılır.
- Kitaplık: 604 sayfalık Kur'an okuyucu (sayfa düzeni Tanzil metadata; sayfa görüntüsü ve KFGQPC yok), kelime testi, ayet notları (yalnız konu dosyalarındaki kaynaklı metinden derlenir). Ertelenenler: her kelimenin açıklaması, bütün ayetlerin iniş sebebi.
- Ses: doğrulanmış serbest kayıt yok; oynatıcı gizli kalır.
- Hadis Türkçesi: sitenin kendi anlam aktarımı (`ceviriTuru: editor-meali`).
- Kullanılmaz: Quran.com / Quran Foundation verisi, KFGQPC Hafs yazı tipi, telifli tenkitli neşirlerin metni (yalnız karşılaştırma için bakılır).
- Yayın: GitHub Pages, herkese açık depo; iş akışı derlenen siteyi `gh-pages` dalına gönderir, Pages o dalı yayımlar (ayarda dal `gh-pages` olmalı). **31.12.2026 kararı:** onay süreci bitene kadar site önizleme modunda yayımlanır (`PUBLIC_ICERIK_MODU=onizleme`; iş akışında): taslaklar “onaylanmadı” bandıyla görünür, sayfalar `noindex`tir, bağlantı paylaşılmaz. `durum` onayı yine yalnız kullanıcıda.
- İbadet ve uygulama sayfaları (namaz, zekât, vakitler vb.) **Hanefî mezhebine göre** yazılır; dört mezhep ayrı ayrı anlatılmaz, sayfada “Hanefî mezhebine göre” notu durur (31.12.2026 kararı).

## Kod
- Astro + TypeScript strict, statik çıktı. Sunucu, veritabanı, üyelik yok.
- Yeni bağımlılık eklemeden önce gerekçesini söyle ve onay al.
- Renk, boşluk, yazı boyutu yalnız `src/styles/belirtecler.css` içinden.
- Ayet yalnız `AyetBlogu`, hadis yalnız `HadisKarti`, atıf yalnız `Atif` ile gösterilir.
- İçeriğe yalnız `src/lib/icerik.ts` üzerinden ulaş (yayın süzgeci orada); iç bağlantılarda `src/lib/yollar.ts`.
- Animasyon hafif olur ve `prefers-reduced-motion`'a uyar; ses kendiliğinden çalmaz.
- Adlandırma: içerik alanları ve dosya adları Türkçe, ASCII harflerle.

## Nerede ne var
- `src/content/konular/*.md` konu · `hadisler/*.yaml` hadis · `kaynaklar/*.yaml` eser künyesi (dosya adı = kimlik) · `sozluk/*.yaml` terim (`editorNotu` okura gösterilmez, `DOGRULAMA.md`'de listelenir) · şema `src/content.config.ts`
- `src/components/gorsel/*.astro`: konuya özel etkileşimli görseller. Konu dosyasında `gorsel: { tur: ozel, bilesen: Ad, ad, veri }`; bileşen `{ veri, konu }` alır, dinî/olgusal metin bileşene gömülmez, `veri`den gelir.
- İbadet bölümü: `src/pages/ibadet/` (giriş + konu şablonu) · araçlar `src/components/gorsel/{NamazVakitleri,RamazanKaymasi,DiniGunler,ZekatHesabi,FarzHaritasi,NamazAdimlari}.astro` · “Bugün” şeridi `src/components/ibadet/BugunSeridi.astro` (ana sayfada da durur; veriyi namaz-vakitleri ve kandiller konularının `gorsel.veri`sinden alır) · tarayıcı betikleri `src/scripts/vakit-hesabi.ts` (güneş konumundan vakit; dış kitaplık yok) ve `src/scripts/ibadet.ts` (konum, sıradaki vakit, hicrî tarih) · il koordinatları `src/data/sehirler.json` (GeoNames, CC BY 4.0) · `gorsel.yer: ust` bileşeni başlığın hemen altına koyar · veri sözleşmeleri `arastirma/IBADET-TARIFI.md`
- Sözlük kaydında `ornek` ve `nerede` alanları açıklayıcı kutuyu doldurur (“Kısaca / Bir örnekle / Nerede karşına çıkar?”); `ornek` yalnız tanımı somutlaştırır, yeni hüküm içermez.
- `src/data/kuran/`: `quran-uthmani.txt` (Tanzil), `sayfalar.json` (Tanzil metadata: sayfa, cüz, sure), `meal-tam/<meal>.json` (betik üretir; site bunu okur), `meal-ayarlari.json` (elle: seçili meal, durum, düzeltmeler, notlar), `meal.json` (eski, ayet ayet alınan; site artık okumaz)
- `src/pages/kitaplik/`: `kuran/[sayfa].astro` okuyucu · `kuran/index.astro` sure fihristi · `kelime-testi.astro` · tarayıcı betiği `src/scripts/okuyucu.ts` · veri `src/lib/kuran.ts` (mushaf), `ayet-notlari.ts`, `kelime-verisi.ts`
- `KULLANILAN-KAYNAKLAR.md`: telif açısından “kimden ne kadar yararlandık” dökümü (betik üretir)
- `arastirma/<konu>/`: ajanların kaynaklardan kopyaladığı JSON'lar + içerik dosyalarını üreten `uret.mjs` (`indirilen/` ve `goruntuler/` depoya girmez)
- `arastirma/AJAN-TARIFI.md`: konu ajanlarının ortak tarifi · `RAPORLAR.json`: ajan raporları · `RAPORLAR-IBADET.json`: ibadet konularının raporları · `IBADET-TARIFI.md`: ibadet ajanlarının ek tarifi ve araçların veri sözleşmeleri · `sozluk-ornekleri.json`: eski terimlerin örnek cümleleri · `RAPORLAR-USLUP.json`: üslup düzeltmesi raporları (`uslup-raporlari-al.mjs` workflow günlüğünden çıkarır) · `sozluk-uret.mjs`, `dogrulama-listesi.mjs`: raporlardan sözlüğü ve `DOGRULAMA.md`'yi üretir
- `INCELEME-REHBERI.md`: onaylayacak kişi için okunaklı giriş (site nedir, kaynaklar, nasıl teyit edilir, konu konu özet; `node scripts/inceleme-rehberi.mjs` üretir)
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
- `node scripts/meal-tam-al.mjs` iki mealin tamamını alır/yeniden üretir (indirilenler `arastirma/meal/indirilen/` içinde saklanır) · `node scripts/kuran-metni-al.mjs` Tanzil metnini, `node scripts/sayfa-verisi-al.mjs` sayfa verisini yeniler
- `node scripts/kaynak-ozeti.mjs` `KULLANILAN-KAYNAKLAR.md`'yi yeniler · `node scripts/sehir-verisi-al.mjs` il koordinatlarını GeoNames'ten yeniler · `node scripts/vakit-sinama.mjs` vakit hesabını konu dosyasındaki Diyanet saatleriyle karşılaştırır (1.1.2027: 48 vakitte en büyük fark 1 dk)
- `node arastirma/sozluk-uret.mjs --yaz` sözlüğü raporlardan üretir (**üzerine yazar**; ardından `node arastirma/ibadet-sozluk.mjs --yaz` çalıştır: ibadet terimlerini ekler, `ornek`/`nerede` alanlarını geri koyar, var olan tanıma dokunmaz) · `node arastirma/dogrulama-listesi.mjs` `DOGRULAMA.md`'yi yeniler
- `node arastirma/<konu>/uret.mjs --yaz` içerik dosyalarını üretir (**üzerine yazar**; elle düzeltme yapıldıktan sonra çalıştırma)
- `node scripts/ekran-goruntusu.mjs <isler.json>` Edge ile ekran görüntüsü (ek paket gerekmez)
- Git Bash'te alt yol denemesi yaparken `MSYS_NO_PATHCONV=1` kullan (yoksa `/depo-adi` Windows yoluna çevrilir).
