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

Ayet sonlarındaki numara işaretleri yalnız gösterim içindir; kaynak metne dahil değildir. Kitaplık okuyucusunda sure başındaki besmele (Tanzil dosyasında 1. ayetin başında yazılıdır) ayrı satırda gösterilir; metnin kendisi değişmez.

### Sure, sayfa ve cüz bilgisi

| | |
|---|---|
| Kaynak | [Tanzil Project, Quran Metadata](https://tanzil.net/res/text/metadata/quran-data.js) (sürüm 1.0) |
| Lisans | Creative Commons Attribution 3.0 (dosyanın başındaki bildirim: “Copyright (C) 2008-2009 Tanzil.info · License: Creative Commons Attribution 3.0”) |
| Sitede | `src/data/kuran/sayfalar.json` (`scripts/sayfa-verisi-al.mjs` üretir; bildirim dosyada saklanır): 604 sayfanın ve 30 cüzün başladığı ayetler, surelerin ayet sayısı, iniş sırası, Arapça adı ve Mekkî/Medenî bilgisi |
| Kullanım | Kitaplık'taki Kur'an okuyucusunun sayfa düzeni. Sayfa görüntüsü ya da Medine mushafının yazı tipi (KFGQPC) kullanılmaz; satırlar Amiri Quran ile akar, bu yüzden satır sonları basılı mushafla aynı değildir |
| Doğrulama | 31.12.2026 (dosya indirilip lisans satırı okundu) |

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
| Risk değerlendirmesi | 1927 metni: güvenli. Sitedeki dijital metin: düşük risk (hangi baskıya dayandığı doğrulanana kadar) | Düşük risk. Tam metin kullanılıyor (site sahibinin 31.12.2026 kararı) |
| Dijital metnin alındığı yer | [kuranmeali.com](https://www.kuranmeali.com/) | [kuranmeali.com](https://www.kuranmeali.com/) |
| Karşılaştırma | Beş ayette Eren Yayınları baskısının taramasıyla kelime kelime aynı. 1927 ve 1932 baskılarına ulaşılamadı; Eren baskısının dili sadeleştirip sadeleştirmediği bilinmiyor | 2021 tenkitli neşirle (Türkiye Yazma Eserler Kurumu; ilk baskı ile üç yazma nüshayı karşılaştırır) 70 ayette karşılaştırıldı: 56'sında fark yok ya da yalnız imlâ düzeyinde, 13'ünde kelime farkı var. Metin özgün mealdir; ilk baskının kendine özgü okuyuşlarını taşır. **Dijital metinde en az 26 ayette satır düşmüştür** (aşağıya bakın). Tenkitli neşir telifli olduğundan metin ondan alınmadı |
| Dikkat | Mâide 91'de “ve namazdan” ifadesinin karşılığı yok (Eren baskısında da yok) | Dili ağır; yanında açıklama gerekir |

**Site sahibinin kararı (31.12.2026):** iki mealin de **tamamı** kullanılır; okur her ayette ve Kitaplık okuyucusunda düğmeyle ikisi arasında geçer, her mealin altında künyesi ve kaynağa bağlantı durur. Elmalılı için yalnız **özgün** metin, dipnotsuz ve yayınevi eklemeleri olmadan alınır (sadeleştirilmiş sürümler işleme eserdir ve teliflidir; kullanılmaz). ABD'deki belirsizlik bilinerek kabul edildi.

Depoda iki mealin tam metni tutulur: `src/data/kuran/meal-tam/izmirli.json` ve `elmalili.json` (6.236'şar ayet; 31.12.2026'da kuranmeali.com'un sayfa görünümünden `scripts/meal-tam-al.mjs` ile alındı). Konu sayfalarında daha önce ayet ayet alınmış 86 ayetin metni, tam metindeki karşılıklarıyla birebir aynı çıktı.

kuranmeali.com'un “Sık Sorulan Sorular” sayfasındaki izin cümlesi (31.12.2026'da okundu, https://www.kuranmeali.com/sss.php): “Sitenizdeki mealleri kendi hazırladığımız sitede kullanabilir miyiz? Tabi ki. Sitemizde yayınladığımız mealler müelliflerinin izniyle yayınlandığı için sizlerin de kullanmanızda bir sakınca yok. En güzeli ise Kullandığınız mealin müellifine bilgi vermenizdir.” Aynı sitenin ana sayfası, telifinden haberdar olmadıkları “bir-iki meal” için hak sahibi isterse kaldıracaklarını da yazar; bu yüzden bu cümle tek başına dayanak değildir, asıl dayanak koruma süresinin dolmuş olmasıdır.

Metne yapılan işlemler (`scripts/meal-tam-al.mjs`; konu ayetleri için eski betik `scripts/meal-al.mjs` aynı kuralları uygular): kaynak bazı ayetleri tek cümlede birlikte çevirmiştir (İzmirli'de 502, Elmalılı'da 36 ayet böyledir); bunlar “3–4” gibi aralıkla gösterilir ve metin bir kez basılır. Kaynağın tutarsız olduğu iki yer kuralla çözüldü ve betik çıktısında NOT olarak yazılır: İzmirli Yûsuf 44-46 (bir satırın numarası kaynakta “44, 45.” diye yazılmış; 44. ayetin kendi satırı korundu, 45-46 birlikte), Elmalılı Hicr 14-15 (15. ayetin sayfa görünümünde satırı yok; karşılaştırma sayfasında 14. ayetle aynı metin). Ayrıca: HTML etiketleri ve kaynağın dipnot işaretleri çıkarıldı; bir dizgi bozukluğu gerekçesiyle düzeltildi (`meal-ayarlari.json` içindeki `duzeltmeler`); İzmirli metninde kaynağın kesme işareti yerine kullandığı eğik çizgi kesmeye çevrildi (“Allah/a” → “Allah'a”; `kesmeYerine` ayarı); kaynağın birlikte çevirdiği ayetlerin başındaki “88, 89.” gibi numaralar metinden ayrılıp not olarak gösterildi. Kaynaktaki ham metin `meal.json` içinde `ham` alanında aynen saklanır. Alınma tarihi: 31.12.2026.

Telif araştırmasının ayrıntısı ve kaynakları: `arastirma/lisans/meal-telif.json` (hukuki görüş değildir).

**Elmalılı dijital metnindeki eksikler (31.12.2026 karşılaştırması):** dijital metinde şu ayetlerde kelime ya da cümle parçası düşmüş görünüyor: 2:286, 4:109, 4:141, 5:5, 5:48, 5:49, 5:64, 6:4, 8:60, 9:64, 9:79, 10:4, 10:95, 14:36, 16:38, 17:12, 20:130, 22:17, 22:50, 23:14, 23:34, 24:3, 28:6, 37:54, 41:38, 89:20 (ör. 5:5'te Ehl-i kitabın yemeğiyle ilgili bölüm, 28:6'da Hâmân'ın adı yok). Eksik kaynak sitenin kendisindedir; indirme betiğinden gelmez. Tenkitli neşre göre 2:224, 22:5, 26:94 ve 26:151'deki eksikler ilk baskıda da vardır. Bu 30 ayet sitede ayetin altında notla işaretlidir (`meal-ayarlari.json` → `notlar`). **1.1.2027 tamamlaması:** 26 ayetin 23'ünde düşen bölüm eski baskı taramalarından eklendi (`meal-ayarlari.json` → `duzeltmeler`, `tamamlama: true`): 11 ayette eski baskıların Google Books dizinindeki metin parçalarından (özgün imlâ), 12 ayette Yenda Yayınları baskısının archive.org'daki taramasından (kelimeler aynı, imlâ kısmen yenileştirilmiş: iyman→iman, halâl→helâl; eklenen bölüm o baskının imlâsıyla durur, elle değiştirilmedi). 10:94-95'te ayet sınırı da düzeltildi. Eklenen her bölüm 2021 tenkitli neşriyle karşılaştırıldı (kelimeler örtüşüyor); telifli neşirden metin alınmadı. Tamamlanan ayetlerin altında “tamamlandı, ilk baskıyla karşılaştırılmalı” notu durur. Açık kalanlar: 24:3 (bulunan baskıda bir kelime tenkitli neşirle uyuşmuyor), 14:36 (ek yeri eşleştirilemedi); 37:54 eksik değilmiş (not kaldırıldı). İki kaynağın kaydında da lisans bilgisi yok; metnin yazarı 1942'de vefat etmiştir. Kesin doğrulama için ilk baskının (1935-1938) basılı nüshasına bakılmalıdır. Ayrıntı: `arastirma/lisans/elmalili-tamamlama.json`. Liste tam olmayabilir: yaklaşık 110 ayet otomatik taramada eşleştirilemedi. Ayrıntı ve cilt/sayfa yerleri: `arastirma/lisans/elmalili-karsilastirma.json`.

Açık kalanlar: (0) Elmalılı'daki eksik ayetlerin ilk baskıdan tamamlanması, (1) mealin `durum` onayı (site sahibi verir; onaysız meal canlıda görünmez), (2) iki mealin basılı eski bir nüshayla daha geniş karşılaştırılması (kuranmeali.com metninin hangi baskıya dayandığı bilinmiyor; şimdiye kadar İzmirli 5, Elmalılı 70 ayette karşılaştırıldı), (3) İzmirli'nin dijital metninde yer yer dizgi kusurları var (ör. “Yusuf u”); tek tek düzeltilmedi.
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
- **Site sahibinin kararı (31.12.2026):** bu kısa alıntılar şimdilik kalır; telif açısından sorun olup olmadığı bir bilene sorulacak. Sorulacak kişiye verilecek tam döküm (hangi kaynaktan kaç alıntı, kaç harf): `KULLANILAN-KAYNAKLAR.md` (`node scripts/kaynak-ozeti.mjs` üretir).
- Şerhu'l-Makāsıd alıntıları OpenITI'nin GitHub deposundaki dijital metinden, Tehâfütü't-Tehâfüt alıntıları OpenITI/DARE metninden, Hume alıntıları Project Gutenberg'den alındı. OpenITI deposunun lisansı doğrulanmadı; siteye yalnız kısa alıntılar girdi.

## Türetilmiş veri ve görseller

- “Kelime sayıları” sayfasındaki sayımlar ve ayet listeleri depodaki Tanzil metninden betikle üretildi (`arastirma/kelime-sayilari/say.mjs`). Listede tek tek kelimeler gösterilir; kelimelerden yalnız durak işaretleri çıkarılmıştır ve bu, görselin altında yazar. Karşılaştırma için kullanılan Quranic Arabic Corpus (GPL v3) verisi depoda yoktur.
- Nüfus grafiği Pew raporundaki sayılardan yeniden çizildi; Pew'in grafiği kopyalanmadı.
- Bütün etkileşimli görseller (`src/components/gorsel/`) bu site için yazılmış HTML/CSS/SVG'dir; dış görsel, simge seti, yazı tipi ya da kütüphane içermez. Canlı tasviri yoktur.

## İbadet bölümünün verileri

| Veri | Kaynak | Lisans / durum | Nerede |
|---|---|---|---|
| 81 il merkezinin enlem ve boylamı | GeoNames, `https://download.geonames.org/export/dump/TR.zip` (alındığı gün: 31.12.2026) | **Creative Commons Attribution 4.0** (indirilen `readme.txt` dosyasında yazıyor). Atıf şartı: kaynak adı ve bağlantı “Lisanslar” sayfasında ve veri dosyasının başında durur. | `src/data/sehirler.json` (`scripts/sehir-verisi-al.mjs` üretir) |
| Namaz vakti hesabı | Sitenin kendi kodu (`src/scripts/vakit-hesabi.ts`): güneşin konumundan, bilinen gökbilim formülleriyle hesaplar. Dış kitaplık ya da dış servis kullanılmaz. | Kendi kodumuz. Ölçüler (imsak 18°, yatsı 17°, ikindi bir misli) Diyanet'in açıklamalarından, konu dosyasında atıflı. **Temkin dakikaları resmî belgeden değildir:** açık kaynaklı Adhan kitaplığının Diyanet ayarındaki dört sayıdır (kod alınmadı, yalnız sayılar kaynak gösterilerek kullanıldı; kitaplığın lisansı ayrıca doğrulanmadı). Güneşin doğuş/batış açısı (0,833°) için resmî Diyanet belgesi bulunamadı; gökbilimdeki standart değer kullanıldı. | `src/content/konular/namaz-vakitleri.md` → `gorsel.veri.hesap` |
| Diyanet'in ilan ettiği vakitler (4 şehir × 2 gün) | `namazvakitleri.diyanet.gov.tr` | Site “her hakkı saklıdır” der; açık lisans yoktur. Yalnız hesabı sınamak için **8 günlük örnek** alındı (48 saat değeri), kaynağı gösterildi. Yıllık tablolar depoya girmez. Sayfa “hesaplanan vakit” der ve resmî vakit için Diyanet'e bağlantı verir. | aynı dosya → `gorsel.veri.karsilastirma` |
| Dinî günlerin ve Ramazan başlangıçlarının miladî tarihleri | Diyanet, `vakithesaplama.diyanet.gov.tr` (yıl yıl sayfalar) | Açık lisans yoktur. Yalnız **tarihler** (olgu) alındı; her kayıtta kaynak adresi durur. Kullanım şartı ayrıca sorulmadı: sorulacaklar listesinde. | `kandiller-ve-ozel-gunler.md`, `ramazan-neden-geri-gider.md` → `gorsel.veri` |
| Namazda okunanların Arapçası | Klasik eserlerin shamela.ws nüshaları (araçla kopyalandı); Kur'an bölümleri Tanzil metninden referansla | Klasik metinler telifsiz; okunuş ve anlam sitenin kendi yazımı | `namaz-nasil-kilinir.md` |

Zekât hesabı fiyat çekmez: gram fiyatını okur yazar; yazılanlar saklanmaz ve hiçbir yere gönderilmez. Konum da cihazdan çıkmaz (seçilen şehir yalnız tarayıcıda saklanır).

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
