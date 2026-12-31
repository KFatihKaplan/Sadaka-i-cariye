---
name: kaynak-dogrula
description: Ayet iniş olayı, hadis, tefsir veya fıkıh bilgisini birincil kaynaktan bulup birebir alıntıyla kaydetmek gerektiğinde kullan. Araştırma ajanlarına verilecek görev tarifini, güvenilir siteleri ve JSON biçimini içerir.
---

# Kaynaktan doğrulama

Kural: hiçbir dinî bilgi hafızadan yazılmaz. Ajan sayfayı açar, metni **araçla kopyalar**, adresiyle kaydeder. Bulamadığını “bulunamadı” diye yazar.

## Çalışan kaynaklar
| Ne için | Site | Not |
|---|---|---|
| Tefsir, fıkıh, esbâb-ı nüzûl (Arapça) | `shamela.ws/book/<kitap>/<sayfa>` | Cilt/sayfa basılı nüshaya uyar; baskı künyesi kitap sayfasında |
| Hadis metni, numara, hüküm | `sunnah.com/<kitap>:<numara>` | Elbânî hükümleri burada; Arnaût hükmü için shamela'daki tahkikli baskı |
| Hadis metni (sunnah.com engellerse) | shamela: Buhârî `book/1681`, Müslim `book/1727`, Ebû Dâvûd (Arnaût tahkiki) `book/117359` | Hadis numarasıyla sayfayı bul; baskıyı ve numaralandırmayı kayda yaz |
| Elmalılı tefsiri (Türkçe) | `archive.org/details/Elmalili-Tefsiri` | Metin kopyası; ş/ğ/ı/İ bozuk çıkar, betikle düzelt |
| Meal adayları | `kuranmeali.com/AyetKarsilastirma.php?sure=&ayet=` | `scripts/meal-al.mjs` alır |

31.12.2026 itibarıyla otomatik isteği engelleyenler: `sunnah.com` (bir süre sonra bot doğrulaması / 403), `islamansiklopedisi.org.tr` (403), Pew web sayfaları (403; rapor PDF'leri açılıyor). Engel aşılmaya çalışılmaz; başka kaynağa geçilir ve raporda yazılır.

Çalışmayanlar: `dorar.net` (403), `quran.ksu.edu.sa` (bağlanamıyor), Kral Fehd Kompleksi sitesi. Vikikaynak'ta İzmirli/Elmalılı yok.

## Ajan görev tarifi (özet)
- Görev: şu ayet/konu için şu soruların cevabını şu eserlerde bul.
- Her kayıt için: eser kimliği, cilt/sayfa veya hadis numarası (hangi numaralandırma), sayfanın adresi, **özgün metin (araçla kopyalanmış, kısaltılan yer `[…]`)**, kendi Türkçe aktarımın, doğrulama notu (sayfadan kopyalandı / kısmen / ikinci elden), uyarılar.
- Hadiste ayrıca: râvi, bölüm adı, sıhhat derecesi ve **hükmü veren âlim**; senet tartışması varsa yaz.
- Farklı rivayetleri ve görüş ayrılıklarını ayrı kayıt olarak ver; birini seçip diğerini atma.
- Bulamadıklarını `bulunamayanlar` listesine neden bulunamadığıyla yaz. Uydurma, tahmin etme.
- Çıktıyı geçerli JSON olarak `arastirma/<konu>/<dosya>.json`'a yaz; sonunda JSON'un ayrıştığını doğrula.

## JSON biçimi (uret.mjs bunları bekler)
- `hadisler.json` → `kayitlar[]`: `id, tur, ayet, eser, yazar, bolum, numara, numaralandirma, ravi, ozgun_metin, sihhat, hukmu_veren, url[], turkce_aktarim, dogrulama, notlar`
- `tefsirler.json` → `eserler[]` + `kayitlar[]`: `id, eser, ayet, soru, cilt_sayfa, url, ozgun_metin, turkce_aktarim, dogrulama, notlar`
- `fikih.json` → `eserler[]` (`id, yazar, vefat, eser, baski, kaynak_url`) + `kayitlar[]`: `id, eser, mezhep, nokta, cilt_sayfa, url, ozgun_metin, turkce_aktarim, dogrulama, notlar`

## Benim denetimim (ajandan sonra)
- Özetleri oku; çelişen, “tahmin”, “ikinci elden” notlu kayıtları siteye alma ya da uyarısıyla al.
- Birkaç kaydı adresinden açıp alıntıyla karşılaştır (örnekleme).
- Arapça metni asla elle düzeltme; dizgi farkı varsa notla belirt. Basılı nüshanın dipnot işaretlerini `temizle()` çıkarır.
- Ajanın Türkçe aktarımı ham maddedir; sitedeki cümleyi kendin yaz ve alıntıya dayandığını kontrol et.
