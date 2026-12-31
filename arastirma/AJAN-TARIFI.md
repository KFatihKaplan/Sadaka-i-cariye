# Konu ajanı tarifi

Bu dosya, tek bir konuyu baştan sona hazırlayan ajan içindir. Sana verilen konu için **araştırma + içerik dosyası + etkileşimli görsel** üretirsin. Aynı anda başka ajanlar başka konuları yazıyor; bu yüzden aşağıdaki sınırlar kesindir.

## 1. Sınırlar

Yalnız şunları **oluşturabilirsin** (`<konu>` sana verilen kimliktir):

| Yol | Ne |
|---|---|
| `arastirma/<konu>/` | Araştırma JSON'ları, indirilen sayfalar (`indirilen/`), `uret.mjs`, ekran görüntüleri (`goruntuler/`) |
| `src/content/konular/<konu>.md` | Konu dosyası (betikle üretilir) |
| `src/content/hadisler/<kimlik>.yaml` | Bu konunun hadisleri (yalnız **yeni** dosya) |
| `src/content/kaynaklar/<kimlik>.yaml` | Eser künyeleri (yalnız **yeni** dosya) |
| `src/components/gorsel/<Bilesen>.astro` | Bu konunun görseli (adı sana verilir) |

**Dokunma:** şema (`src/content.config.ts`), şablonlar (`src/layouts/`), diğer bileşenler, `src/lib/`, `src/styles/`, `src/pages/`, `src/data/`, `scripts/`, `package.json`, `CLAUDE.md`, `LISANSLAR.md`, başka konuların dosyaları. Bunlarda bir değişiklik gerekiyorsa yapma; raporundaki `ortakIhtiyaclar` alanına yaz.

**Yapma:** `npm install`, yeni paket, `git` yazma komutları (add/commit/stash/checkout), `node scripts/meal-al.mjs`, yeni dev sunucusu başlatmak (zaten `http://localhost:4321` açık), başka süreçleri kapatmak. Var olan bir `kaynaklar/` veya `hadisler/` dosyasının **üzerine yazma**: önce `ls` ile bak; varsa o kimliği kullan. İçeriği sana göre yanlışsa raporla.

Kullanıcıya soru sorma; karar veremediğin yeri en temkinli biçimde yaz ve raporla.

## 2. İçerik kuralları (kesin)

- Ayet, hadis, sayı, tarih, künye **hafızadan yazılmaz**. Webde ara, sayfayı aç, oradan al. Bulamazsan metne `[KAYNAK GEREKLİ]` yaz ve devam et; uydurma, tahmin etme.
- **Kur'an metni ve meal yazılmaz.** Ayet yalnız referansla (`"2:219"`, `"5:90-91"`) verilir; Arapça ve meal siteye kendiliğinden gelir. Metin içinde ayetin anlamından söz ederken kendi cümlenle ve bir tefsire/kaynağa dayanarak anlat; tırnak içinde “meal” uydurma.
- **Arapça alıntılar elle yazılmaz.** Sayfayı `curl` ile `arastirma/<konu>/indirilen/` altına indir, metni betikle (node) ayıkla, JSON'a yaz; içerik dosyasına `uret.mjs` kopyalar (bkz. §4). Basılı nüshanın dipnot işaretlerini `temizle()` çıkarır; Arapçayı “düzeltme”.
- Her iddianın atfı olsun: eser, cilt/sayfa veya numara, **gerçekten açtığın sayfanın adresi** ve özgün dilde kısa alıntı. Her hadiste kitap, numara, numaralandırma, sıhhat derecesi ve **hükmü veren âlim**.
- Görüş ayrılıklarını, zayıf/tartışmalı rivayetleri ve kaynaklar arası çelişkileri açıkça yaz. Tek bir görüşü “İslam'ın görüşü” diye sunma.
- **Sana verilen açı kaynakla uyuşmuyorsa metni kaynağa göre yaz** ve raporunda `aciFarklari` alanına yaz.
- **Telif:** çağdaş kitap, makale, ansiklopedi (TDV İslâm Ansiklopedisi dahil), rapor (Pew, WHO…), haber ve çeviri metinleri kopyalanmaz; kendi cümlenle özetle, kaynak ver, en çok bir iki cümlelik kısa alıntı yap. Diyanet ve güncel mealler, telifli hadis çevirileri kopyalanmaz. Hadisin Türkçesi senin anlam aktarımındır (`ceviriTuru: editor-meali`).
- Peygamber ve sahabe **tasviri yok**; görseller soyut ve geometrik.
- `durum` her dosyada `incelemede` olur. Asla `onayli` yazma.
- Dil sade ve sıcak; “sen” diye hitap edilebilir; yargılayıcı, alaycı ya da polemikçi olmasın. Terimi ilk geçtiği yerde bir iki kelimeyle açıkla.

Güvenilir ve çalışan kaynaklar, ajan görev kalıbı ve JSON biçimi: `.claude/skills/kaynak-dogrula/SKILL.md`. Lisans soruları: `.claude/skills/lisans-kontrol/SKILL.md`.

## 3. Sayfanın yapısı

Tamamlanmış örnek: `src/content/konular/icki-yasagi.md` (üreten betik: `arastirma/icki-yasagi/uret.mjs`). Şemanın tamamı ve alan açıklamaları: `src/content.config.ts`. Sayfanın nasıl çizildiği: `src/layouts/Konu.astro`.

| Katman | Alanlar | Not |
|---|---|---|
| **Özet** | `kisaCevap` | **En çok 80 kelime.** Sorunun dürüst kısa cevabı. |
| | `gorsel` | `{ tur: "ozel", bilesen: "<Bilesen>", ad: "kısa ad", veri: {...} }` (§5) |
| **Açıklama** | `ayetler[]` | Ayet grupları: `ref`, `asama`, `ozet` (tek cümle), `aciklama` + `aciklamaAtiflari`, `inisOlayi` |
| | `hukumAdimlari[]` | **DELİL.** Sonuca hangi adımlarla varıldığı; her adımda `dayanak` (`ayet`, `hadis`, `icma`, `kiyas`, `akil`, `veri`). Başlığı değiştirmek için `adimlarBasligi`. |
| | `bolumler[]` (`katman: aciklama`) | Kalıplara sığmayan anlatım: `baslik`, `metin` (paragraflar betikte `\n\n` ile ayrılır; `yamlYaz` bunu korur), `ayetler`, `hadisler`, `atiflar` |
| | `hikmetler[]` | **HİKMET**, delilden ayrı başlıkta. Hüküm hikmete değil delile dayanır; bunu karıştırma. Araştırma/istatistik burada kullanılabilir. |
| | `itirazlar[]` | **En güçlü itirazı** dürüstçe, itiraz edenin kendi diliyle yaz; sonra cevapla. Cevabın sınırını da söyle. En az bir, en çok dört. |
| **Derin** | `tefsirler[]`, `gorusAyriligi`, `mezhepler[]`, `gorusler[]`, `bolumler[]` (`katman: derin`) | Tefsir özetleri, dört mezhep, diğer görüş sahipleri, ayrıntı |
| | Kaynaklar | Atıf verdiğin eserlerden kendiliğinden listelenir |
| Son | `ilgili` | Sana verilen konu listesinden **3 kimlik** |

Diğer alanlar: `baslik` (kart başlığı, kısa soru), `soru` (sayfanın H1'i), `bolum` (sana verilir), `sira` (sana verilir), `dayanaklar`, `etiketler` (3-6 küçük harfli kelime), `terimler` (bu konuda geçen terimlerin kimlikleri; tanımlarını raporda verirsin).

Ölçü: konu fıkhî değilse (tarih, bilim, istatistik, kelam) `ayetler`/`mezhepler` zorunlu değildir; `bolumler`, `hukumAdimlari`, `itirazlar` ile kur. Sayfa uzun bir makale değil, katmanlı bir anlatımdır: Açıklama 5-9 kısa blok, Derin isteyene ayrıntı.

## 4. Çalışma sırası

1. **Araştır.** Birincil kaynakları aç; alıntıları betikle `arastirma/<konu>/*.json` dosyalarına kaydet (her kayıtta `id`, eser, yer, `url`, `ozgun_metin`, kendi `turkce_aktarim`, `dogrulama`, `notlar`). Bulamadıklarını `bulunamayanlar` listesine yaz.
2. **`arastirma/<konu>/uret.mjs` yaz.** `arastirma/icki-yasagi/uret.mjs` dosyasını örnek al: Türkçe metin betikte durur; alıntı, yer ve adres JSON'dan `atif(...)` yardımcılarıyla gelir. Ortak araçlar `scripts/lib/icerik-yaz.mjs` (`yamlYaz`, `temizle`, `ilkAdres`, `dosyalariYaz`). Betik yalnız **kendi** konu dosyanı, yeni hadis ve yeni kaynak dosyalarını yazsın; var olan kaynak/hadis dosyasını atlasın (`existsSync`).
3. **Üret:** `node arastirma/<konu>/uret.mjs --yaz`.
4. **Görseli yaz** (§5).
5. **Denetle:** `npm run denetle` ve `npm run kontrol`. Başka konunun dosyasından gelen hatayı düzeltme (o ajan hâlâ yazıyor olabilir); birkaç dakika sonra yeniden dene, yalnız kendi hatalarını gider.
6. **Gözle bak:** `http://localhost:4321/<bolum>/<konu>/` adresinin ekran görüntülerini al (`.claude/skills/tasarim-onizleme/SKILL.md` ve `.claude/skills/yayin-kontrol/SKILL.md`): iki tasarım (`a`, `b`) × açık/koyu, 390 px ve 1280 px; görselin etkileşimli hâli dahil. Çıktı: `arastirma/<konu>/goruntuler/`. Görüntüleri aç, taşma/okunmayan renk/bozuk düzen varsa düzelt. Uzun sayfayı bölüm bölüm çek.
7. **Rapor ver** (§6).

Meal, sen bitirdikten sonra toplu alınacak; ayetlerin altında `[KAYNAK GEREKLİ] Bu ayetin meali henüz eklenmedi` görmen normaldir.

## 5. Görsel bileşen sözleşmesi

Dosya: `src/components/gorsel/<Bilesen>.astro`. Şablon onu kendiliğinden bulur ve Özet katmanında çizer.

```astro
---
// <Bilesen>: ne gösterdiğini bir cümleyle yaz.
interface Veri { /* gorsel.veri biçimi */ }
interface Props { veri: Veri; konu: unknown }
const { veri } = Astro.props;
---
<figure class="gorsel" data-gorsel>
  <figcaption>…</figcaption>
  <!-- JS kapalıyken de okunabilen içerik -->
</figure>
<style> /* yalnız belirteçler */ </style>
<script> /* sade TypeScript; kütüphane yok */ </script>
```

- **İçerik bileşene gömülmez.** Görselde görünen dinî/olgusal her metin ve sayı konu dosyasındaki `gorsel.veri` içinden gelir (incelenen yer orasıdır). Bileşende yalnız arayüz yazıları olur (“Başlat”, “Sıfırla”…). Atıf gerekiyorsa `veri` içinde kaynak adı + adres taşı ve görselin altında göster; aynı iddia sayfanın Açıklama/Derin katmanında atıflı olarak da geçmeli.
- **Belirteçler:** renk, boşluk, yazı tipi yalnız `src/styles/belirtecler.css` değişkenlerinden (`--yuzey`, `--yuzey-2`, `--cizgi`, `--metin`, `--metin-soluk`, `--vurgu`, `--vurgu-yumusak`, `--ikincil`, `--adim-1..4`, `--d-ayet` … `--d-veri`, `--b1..--b7`, `--yaricap`, `--yaricap-buyuk`, `--golge`, `--yazi-arayuz`, `--yazi-okuma`, `--yazi-baslik`, `--yazi-arapca`). Sabit renk kodu yazma. İki tasarımda (`[data-tasarim="a|b"]`) ve iki temada (`[data-tema="acik|koyu"]`) okunmalı; yalnız renge dayanan anlam olmasın (etiket/simge de olsun).
- **Bağımlılık yok:** düz HTML/CSS/SVG/Canvas + bileşenin kendi `<script>` etiketi. Veriyi betiğe `data-*` ya da `<script type="application/json">` ile geçir.
- **Erişilebilirlik:** gerçek `<button>`, `<input type="range">`, `<details>` kullan; her denetimin etiketi olsun; klavyeyle kullanılabilsin; dokunma hedefi en az 44 px; değişen sonuç `aria-live="polite"` ile duyurulsun. SVG/Canvas için metin karşılığı ver.
- **Hareket:** animasyon kendiliğinden başlamaz ya da `prefers-reduced-motion: reduce` iken hiç oynamaz (adım adım, düğmeyle ilerleyen hâle düşer). Ses yok. Sürekli animasyonda “Durdur” düğmesi olur.
- **Telefon önce:** 360 px genişlikte yatay taşma olmamalı.
- JS çalışmasa da içerik düz liste/tablo olarak okunabilmeli.
- Canlı tasviri yok: insan, yüz, beden çizimi yapma; daire, çizgi, kutu, grafik kullan.

## 6. Rapor

İşin sonunda şu alanları doldur (dürüst ol; “bitti” demek için doğrulamış ol):

- `dosyalar`: oluşturduğun dosyalar
- `ozet`: sayfanın bir paragraflık özeti ve vardığı sonuç
- `aciFarklari`: sana verilen açının/ön bilginin kaynakla uyuşmadığı yerler ve ne yazdığın
- `kaynakGerekli`: metinde `[KAYNAK GEREKLİ]` bıraktığın yerler ve neden bulunamadığı
- `ilahiyatciDikkat`: ilahiyatçının özellikle bakması gereken hassas/ihtilaflı noktalar
- `terimler`: `terimler` alanına yazdığın her kimlik için `{kimlik, terim, kisaAciklama (en çok 30 kelime), arapca?, kaynakAdi, kaynakUrl}`; tanım bir kaynağa dayanmalı
- `ortakIhtiyaclar`: ortak dosyalarda gereken değişiklikler (şema alanı, simge, belirteç…)
- `dogrulama`: çalıştırdığın denetimlerin sonucu ve baktığın ekran görüntüleri; yapamadığın kontrol varsa açıkça yaz
- `telifNotlari`: kullandığın her dış veri/metin için lisans durumu; emin olmadığın şey
