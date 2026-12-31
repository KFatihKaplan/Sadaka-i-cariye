# Lisanslar ve kaynaklar

Bu sitede kullanılan her dış malzemenin kaynağı ve lisansı burada tutulur. Lisansı doğrulanmamış hiçbir metin, ses, yazı tipi veya görsel eklenmez. Bu sayfa hukuki görüş değildir; lisans sayfaları belirtilen tarihte açılıp okunarak kaydedilmiştir.

## Kur'an metni

| | |
|---|---|
| Kaynak | [Tanzil Project](https://tanzil.net) — Uthmani metni, sürüm 1.1 |
| Lisans | Creative Commons Attribution 3.0; [lisans metni](https://tanzil.net/docs/Text_License) |
| Şartlar | Birebir kopyalanabilir, **değiştirilemez**; kaynak açıkça gösterilmeli ve tanzil.net'e bağlantı verilmeli; telif bildirimi dosyada korunmalı |
| Sitede | `src/data/kuran/quran-uthmani.txt` (telif bildirimiyle, değiştirilmeden). İndirme tarihi ve sağlama toplamı `src/data/kuran/KAYNAK.json` içinde |
| Doğrulama | 31.12.2026 |

Ayet sonlarındaki numara işaretleri yalnız gösterim içindir; kaynak metne dahil değildir.

## Yazı tipleri

| Yazı tipi | Kullanım | Lisans | Kaynak | Not |
|---|---|---|---|---|
| Amiri Quran | Arapça metin | [SIL OFL 1.1](OFL-AmiriQuran.txt) | [aliftype/amiri](https://github.com/aliftype/amiri) | Tam dosya, değiştirilmedi |
| Literata | Okuma metni | [SIL OFL 1.1](OFL-Literata.txt) | [googlefonts/literata](https://github.com/googlefonts/literata) | Fontsource'un latin ve latin-ext alt kümeleri |
| Inter | Arayüz | [SIL OFL 1.1](OFL-Inter.txt) | [rsms/inter](https://github.com/rsms/inter) | Fontsource'un latin ve latin-ext alt kümeleri |

Doğrulama: 31.12.2026. Üç yazı tipinde de ayrılmış ad (Reserved Font Name) yoktur; lisans metinleri siteyle birlikte dağıtılır.

## Türkçe meal

Yalnız telif süresi dolmuş mealler kullanılır (Türk hukukunda eser sahibinin ölümünden 70 yıl sonra).

<!-- MEAL-DURUMU -->
**Durum: taslak.** İki aday da henüz onaylanmadı; onaylanmamış meal canlı sitede gösterilmez (derleme durur). Seçim ve onay site sahibine aittir: `src/data/kuran/meal-ayarlari.json`.

| | İzmirli İsmail Hakkı (şu an seçili) | Elmalılı M. Hamdi Yazır, özgün meal |
|---|---|---|
| Vefat | 1946 | 1942 |
| İlk baskı | *Meânî-i Kur'ân*, İstanbul 1927 (Osmanlıca); Latin harfli 1932 | *Hak Dini Kur'an Dili*, İstanbul 1935-1938 |
| Türkiye'de | Koruma süresi 2016 sonunda doldu | Koruma süresi 2012 sonunda doldu |
| ABD'de (GitHub sunucuları) | 1927 baskısı kamu malı (95 yıl 2022 sonunda doldu). Latin harfli sonraki baskılarda (1931-1932) yeni ifade varsa o kısımlar en geç 2027 sonuna kadar korunuyor olabilir | **Kesin değil.** Eser 1 Ocak 1996'da Türkiye'de korunmuyorduysa ABD'de de kamu malıdır (daha güçlü görünen okuma; araştırmanın çıkarımı). Korunuyorduysa koruma cilt cilt biter: 1. cilt 2030, 2-6. ciltler 2031, 7-9. ciltler 2033 sonu |
| Hak sahibi | Yazar ve mirasçıları | Yazar ve mirasçıları. Diyanet'in 1925 sözleşmesindeki hakkı ilk baskıyla sınırlı görünüyor |
| Risk değerlendirmesi | 1927 metni: güvenli. Sitedeki dijital metin: düşük risk (hangi baskıya dayandığı doğrulanana kadar) | Düşük risk; yalnız konularda geçen ayetlerin mealini atıfla kullanmak riski daha da azaltır |
| Dijital metnin alındığı yer | [kuranmeali.com](https://www.kuranmeali.com/) | [kuranmeali.com](https://www.kuranmeali.com/) |
| Karşılaştırma | Beş ayette Eren Yayınları baskısının taramasıyla kelime kelime aynı. 1927 ve 1932 baskılarına ulaşılamadı; Eren baskısının dili sadeleştirip sadeleştirmediği bilinmiyor | İlk baskıyı esas alan 2021 tenkitli neşirle (Türkiye Yazma Eserler Kurumu) dört ayette karşılaştırıldı: kelimeler aynı, farklar imlâ düzeyinde. Nahl 67 karşılaştırılmadı. Tenkitli neşir telifli olduğundan metin ondan alınmadı |
| Dikkat | Mâide 91'de “ve namazdan” ifadesinin karşılığı yok (Eren baskısında da yok) | Dili ağır; yanında açıklama gerekir |

Depoda mealin tamamı değil, yalnız konularda geçen ayetlerin meali tutulur (31.12.2026 itibarıyla 85 ayet).

Metne yapılan işlemler (`scripts/meal-al.mjs`): HTML etiketleri ve kaynağın dipnot işaretleri çıkarıldı; bir dizgi bozukluğu gerekçesiyle düzeltildi (`meal-ayarlari.json` içindeki `duzeltmeler`); İzmirli metninde kaynağın kesme işareti yerine kullandığı eğik çizgi kesmeye çevrildi (“Allah/a” → “Allah'a”; `kesmeYerine` ayarı); kaynağın birlikte çevirdiği ayetlerin başındaki “88, 89.” gibi numaralar metinden ayrılıp not olarak gösterildi. Kaynaktaki ham metin `meal.json` içinde `ham` alanında aynen saklanır. Alınma tarihi: 31.12.2026.

Telif araştırmasının ayrıntısı ve kaynakları: `arastirma/lisans/meal-telif.json` (hukuki görüş değildir).

Açık kalanlar: (1) hangi mealin kullanılacağı, (2) seçilen mealin basılı eski bir nüshayla karşılaştırılması (kuranmeali.com metninin hangi baskıya dayandığı bilinmiyor), (3) Elmalılı seçilirse ABD'deki belirsizliğin kabul edilip edilmeyeceği, (4) kuranmeali.com'un kullanım şartları ayrıca incelenmedi.
<!-- /MEAL-DURUMU -->

## Hadis, tefsir ve fıkıh metinleri

- Arapça alıntılar, yazarları yüzyıllar önce vefat etmiş klasik eserlerdendir (kamu malı). Her alıntının yanında eser, cilt/sayfa ve metnin alındığı adres yazar.
- Bu eserlerin Türkçe çevirileri teliflidir ve kullanılmaz. Türkçe ifadeler sitenin kendi anlam aktarımıdır; kelime kelime çeviri değildir.
- Tefsir ve fıkıh eserleri kendi cümlelerimizle özetlenir; kısa alıntılar kaynak gösterilerek verilir.
- Arapça metinler [shamela.ws](https://shamela.ws) ve [sunnah.com](https://sunnah.com) üzerindeki dijital kopyalardan araçla kopyalanmıştır; basılı nüshalarla karşılaştırılmamıştır. Alıntılarda basılı nüshanın dipnot işaretleri çıkarılmış, atlanan yerler `[…]` ile gösterilmiştir.
- Elmalılı'nın *Hak Dini Kur'an Dili* tefsirinden yalnız kısa Türkçe alıntılar verilir (kaynak: archive.org'daki dijital metin kopyası; basılı nüshayla karşılaştırılmadı).

## Çağdaş kaynaklardan kısa alıntılar

Konu sayfalarında çağdaş (telifli olabilecek) kaynaklar kendi cümlelerimizle özetlenir; “Özgün metni göster” altında yalnız bir iki cümlelik, kaynağı ve bağlantısı verilen alıntı bulunur. Hiçbirinden görsel, tablo ya da uzun metin alınmamıştır. Bu kaynakların kullanım koşulları tek tek incelenmedi; kısa alıntı, Türk hukukundaki iktibas serbestisine (FSEK m. 35) ve kaynak gösterme ilkesine dayanır.

- Raporlar ve kurum sayfaları: Dünya Sağlık Örgütü bilgi notları, Pew Research Center raporları (2015, 2026), Human Rights Watch, Diyanet ve Din İşleri Yüksek Kurulu, Mısır Dârü'l-İftâsı, Uluslararası İslam Fıkıh Akademisi, üniversite ve müze sayfaları (Birmingham, Tübingen, British Library).
- Ansiklopediler: TDV İslâm Ansiklopedisi, Stanford Encyclopedia of Philosophy, Britannica, TÜBİTAK Ansiklopedi.
- Akademik makale ve kitaplar: her biri `src/content/kaynaklar/` içinde künyesiyle durur. Açık lisanslı olduğu görülenler: Smith–Wolfinger 2024 (CC BY), EMHJ 2023 deve idrarı makalesi (CC BY-NC-SA 3.0 IGO). Diğerleri telifli kabul edildi.
- Çağdaş hadis âlimlerinin (el-Elbânî, Şuayb el-Arnaût) tahkik notları kopyalanmaz; yalnız verdikleri hüküm aktarılır.
- Pew sayfasında alıntı sayısı fazladır (yaklaşık 25 kısa parça); istenirse azaltılabilir.
- Şerhu'l-Makāsıd alıntıları OpenITI'nin GitHub deposundaki dijital metinden, Tehâfütü't-Tehâfüt alıntıları OpenITI/DARE metninden, Hume alıntıları Project Gutenberg'den alındı. OpenITI deposunun lisansı doğrulanmadı; siteye yalnız kısa alıntılar girdi.

## Türetilmiş veri ve görseller

- “Kelime sayıları” sayfasındaki sayımlar ve ayet listeleri depodaki Tanzil metninden betikle üretildi (`arastirma/kelime-sayilari/say.mjs`). Listede tek tek kelimeler gösterilir; kelimelerden yalnız durak işaretleri çıkarılmıştır ve bu, görselin altında yazar. Karşılaştırma için kullanılan Quranic Arabic Corpus (GPL v3) verisi depoda yoktur.
- Nüfus grafiği Pew raporundaki sayılardan yeniden çizildi; Pew'in grafiği kopyalanmadı.
- Bütün etkileşimli görseller (`src/components/gorsel/`) bu site için yazılmış HTML/CSS/SVG'dir; dış görsel, simge seti, yazı tipi ya da kütüphane içermez. Canlı tasviri yoktur.

## Depoya girmeyenler

Araştırma sırasında indirilen sayfalar, PDF'ler ve ekran görüntüleri (`arastirma/*/indirilen/`, `arastirma/*/goruntuler/`) telifli olabileceği için `.gitignore` ile depo dışında tutulur.

## Ses

Lisansı doğrulanmış, serbestçe yayımlanabilen bir Kur'an tilaveti kaydı bulunamadı; sitede ses yoktur.

## Kullanılmayanlar

| Malzeme | Neden |
|---|---|
| Quran.com / Quran Foundation verisi ve ses dosyaları | Şartları, içeriği herkese açık depoda tutmayı ve yeniden barındırmayı yasaklıyor |
| KFGQPC Uthmanic Script HAFS yazı tipi | İzinsiz çoğaltma yasak |
| Tanzil'deki "Elmalılı" meali | Özgün metin değil; sadeleştirilmiş sürümler ayrıca teliflidir |
| Diyanet ve diğer güncel mealler | Telif koruması sürüyor |

## Sitenin kendi içeriği

Sitenin kodu ve kendi yazdığı metinler için lisans henüz seçilmedi.
