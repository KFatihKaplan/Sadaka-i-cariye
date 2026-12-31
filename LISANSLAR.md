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
| ABD'de (GitHub sunucuları) | 1927'de yayımlanan eserler 2023'ten beri kamu malı sayılıyor | **Belirsiz:** 1935-1938 baskısı için ABD'de koruma 2030'ların başına kadar sürüyor olabilir |
| Dijital metnin alındığı yer | [kuranmeali.com](https://www.kuranmeali.com/) | [kuranmeali.com](https://www.kuranmeali.com/) |
| Karşılaştırma | Beş ayette Eren Yayınları baskısının taramasıyla kelime kelime aynı. 1927 ve 1932 baskılarına ulaşılamadı; Eren baskısının dili sadeleştirip sadeleştirmediği bilinmiyor | İlk baskıyı esas alan 2021 tenkitli neşirle (Türkiye Yazma Eserler Kurumu) dört ayette karşılaştırıldı: kelimeler aynı, farklar imlâ düzeyinde. Nahl 67 karşılaştırılmadı. Tenkitli neşir telifli olduğundan metin ondan alınmadı |
| Dikkat | Mâide 91'de “ve namazdan” ifadesinin karşılığı yok (Eren baskısında da yok) | Dili ağır; yanında açıklama gerekir |

Metne yapılan işlemler (`scripts/meal-al.mjs`): HTML etiketleri ve kaynağın dipnot işaretleri çıkarıldı; iki dizgi bozukluğu gerekçesiyle düzeltildi (`meal-ayarlari.json` içindeki `duzeltmeler`). Kaynaktaki ham metin `meal.json` içinde `ham` alanında saklanır. Alınma tarihi: 31.12.2026.

Açık kalanlar: (1) hangi mealin kullanılacağı, (2) seçilen mealin basılı eski bir nüshayla karşılaştırılması, (3) Elmalılı seçilirse ABD'deki belirsizliğin kabul edilip edilmeyeceği.
<!-- /MEAL-DURUMU -->

## Hadis, tefsir ve fıkıh metinleri

- Arapça alıntılar, yazarları yüzyıllar önce vefat etmiş klasik eserlerdendir (kamu malı). Her alıntının yanında eser, cilt/sayfa ve metnin alındığı adres yazar.
- Bu eserlerin Türkçe çevirileri teliflidir ve kullanılmaz. Türkçe ifadeler sitenin kendi anlam aktarımıdır; kelime kelime çeviri değildir.
- Tefsir ve fıkıh eserleri kendi cümlelerimizle özetlenir; kısa alıntılar kaynak gösterilerek verilir.
- Arapça metinler [shamela.ws](https://shamela.ws) ve [sunnah.com](https://sunnah.com) üzerindeki dijital kopyalardan araçla kopyalanmıştır; basılı nüshalarla karşılaştırılmamıştır. Alıntılarda basılı nüshanın dipnot işaretleri çıkarılmış, atlanan yerler `[…]` ile gösterilmiştir.
- Elmalılı'nın *Hak Dini Kur'an Dili* tefsirinden yalnız kısa Türkçe alıntılar verilir (kaynak: archive.org'daki dijital metin kopyası; basılı nüshayla karşılaştırılmadı).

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
