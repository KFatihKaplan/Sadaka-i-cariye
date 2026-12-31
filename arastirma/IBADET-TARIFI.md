# İbadet bölümü: konu ajanı için ek tarif

Önce `arastirma/AJAN-TARIFI.md` dosyasını oku; oradaki sınırlar ve içerik kuralları aynen geçerlidir. Bu dosya yalnız **farkları** yazar.

## Farklar

1. **Bölüm:** `bolum: "ibadet"`. Sayfa `http://localhost:4321/ibadet/<konu>/` adresinde açılır.
2. **Hanefî esası (site sahibinin kararı):** hükümler **Hanefî mezhebine göre** yazılır; dört mezhep ayrı ayrı anlatılmaz. `mezhepler[]` alanını boş bırak ya da yalnız `hanefi` yaz. Hanefî kaynakları: el-Hidâye, Bedâiu's-sanâi‘ (Kâsânî), el-İhtiyâr, el-Mebsût (Serahsî), Merâkı'l-felâh / Nûru'l-îzâh, Reddü'l-muhtâr (İbn Âbidîn); çağdaş özet için Diyanet İlmihali ve TDV İslâm Ansiklopedisi (kopyalama; kendi cümlenle özetle). Uygulamayı değiştiren bir **mezhep içi** ayrılık varsa (ör. Ebû Hanîfe ile iki öğrencisi) bir iki cümleyle yaz. Öteki mezheplerle fark okuru yanıltacak kadar büyükse tek cümleyle “öteki mezheplerde ayrıntı farklıdır” de, anlatma.
3. **Görsel bileşeni SEN YAZMIYORSUN.** Bileşeni (hesap makinesi, vakit aracı, takvim, adım gösterici) ana oturum yazıyor; o sırada sayfa yarım görünebilir, `npm run kontrol` başka dosyalardan hata verebilir. `src/components/gorsel/` altına dokunma. Senin işin `gorsel.veri` alanını aşağıdaki **sözleşmeye harfiyen** uygun doldurmak. Alan adlarını değiştirme, ekleme yapacaksan raporda `ortakIhtiyaclar`a yaz. Kaynakta bulamadığın sayı için `null` yaz ve raporla; tahmin etme.
4. **Denetim:** `node arastirma/<konu>/uret.mjs --yaz` ve `npm run denetle` yeter. AJAN-TARIFI §4'teki 4. ve 6. adımı (görsel yazma, ekran görüntüsü) atla. Sayfanın açıldığını `curl -s -o /dev/null -w "%{http_code}" http://localhost:4321/ibadet/<konu>/` ile bir kez dene; 500 dönerse hata iletisine bak: kendi içerik dosyandan geliyorsa düzelt, bileşenden geliyorsa raporla.
5. **Üslup:** hedef okur namaza, zekâta yeni başlayan ya da mesafeli genç. Özet ve Açıklama en güçlü delille, kendinden emin ve sıcak bir dille başlar; çekinceler “İtirazlar ve cevaplar”a ya da Derin'e iner. Sınır aynı: kaynakta olmayan yazılmaz, zayıf rivayet sahih gibi sunulmaz.
6. **Terimler (açıklayıcı kutu):** raporundaki `terimler` listesinde her terim için ek iki alan ver: `ornek` (günlük hayattan, terimi somutlaştıran **bir** cümle; yeni bir hüküm içermez, tanımın örneğidir) ve `nerede` (okurun bu kelimeyle nerede karşılaşacağı, kısa). Kaynağı `kaynakKimlik` (src/content/kaynaklar/ içindeki dosya adı), `kaynakYer`, `kaynakUrl` olarak ver. Zor her kelimeyi al: okur “nisap”, “havl”, “ta‘dîl-i erkân”, “temkin” gibi kelimeleri bilmiyor.
7. **Görseldeki atıf:** `veri` içinde `kaynak: { ad, url }` taşıyan her bilgi, sayfanın Açıklama ya da Derin katmanında atıflı (özgün alıntısıyla) olarak da geçmeli.

## `gorsel.veri` sözleşmeleri

Her konuda: `gorsel: { tur: "ozel", bilesen: "<aşağıdaki ad>", yer: "<ust|ozet>", ad: "kısa ad", veri: {...} }`.
**Aşağıdaki örneklerde geçen sayılar, tarihler ve saatler yalnız biçimi gösterir; hiçbirini kopyalama. Her değeri açtığın kaynaktan al.**
`kaynak` her yerde `{ ad: "Eser, yer", url: "açtığın sayfa" }` biçimindedir. Tarihler `"YYYY-AA-GG"`, saatler `"SS:DD"`.

### namaz-vakitleri → `NamazVakitleri`, `yer: "ust"`
```yaml
veri:
  aciklama: "Bir iki cümle giriş"
  vakitler:                # tam bu altı kimlik, bu sırayla
    - kimlik: imsak        # imsak | gunes | ogle | ikindi | aksam | yatsi
      ad: "İmsak"
      tanim: "Vakit güneşin hangi durumuyla başlar (bir iki cümle)"
      kaynak: { ad, url }
  hesap:                   # Diyanet'in vakit hesabında kullandığı ölçüler (resmî belgeden)
    fecrAcisi: 18          # imsakta güneş merkezinin ufkun altındaki derecesi (pozitif sayı)
    yatsiAcisi: 17
    ufukAcisi: 0.833       # doğuş/batışta güneş merkezinin ufkun altındaki derecesi; belgede yoksa null
    ikindiGolgeKati: 1     # ikindi: gölge, cismin boyunun kaç katı (+ zeval gölgesi) olunca; Diyanet takviminde hangisi
    temkinDakika: { imsak: 0, gunes: 0, ogle: 0, ikindi: 0, aksam: 0, yatsi: 0 }   # ihtiyat payı, işaretiyle (erken alınan eksi)
    not: "İkindi için Ebû Hanîfe'nin ve iki öğrencisinin görüşü; Diyanet'in hangisini aldığı; yüksek enlemler"
    kaynak: { ad, url }
  resmiAdres: "https://namazvakitleri.diyanet.gov.tr/"
  karsilastirma:           # hesabı sınamak için Diyanet'in ilan ettiği vakitler: en az 4 şehir (İstanbul, Ankara, Erzurum, İzmir) × 2 tarih (kış, yaz)
    - sehir: "İstanbul"
      tarih: "2027-01-05"
      vakitler: { imsak: "06:49", gunes: "08:19", ogle: "13:15", ikindi: "15:38", aksam: "18:01", yatsi: "19:26" }
      kaynakUrl: "…"
```
İpucu: `namazvakitleri.diyanet.gov.tr/tr-TR/9541/istanbul-icin-namaz-vakti` (ilçe sayfaları aylık tablo verir). Hesap ölçüleri için Diyanet'in “namaz vakitlerinin hesaplanması” açıklamaları ve Din İşleri Yüksek Kurulu kararları.

### ramazan-neden-geri-gider → `RamazanKaymasi`, `yer: "ozet"`
```yaml
veri:
  aciklama: "…"
  gunesYili: { gun: 365.24, kaynak: { ad, url } }
  ayYili: { gun: 354.37, kaynak: { ad, url } }
  fark: { gun: 11, metin: "Bir cümle" }
  devir: { yil: 33, metin: "Ramazan bütün mevsimleri kaç yılda dolaşır", kaynak: { ad, url } }
  baslangiclar:            # Ramazan'ın ilk gününün miladî tarihi; ardışık en az 12 yıl (geçmiş ve gelecek); Diyanet takvimine göre
    - { hicri: 1447, tarih: "2026-02-19", kaynakUrl: "…" }
```

### kandiller-ve-ozel-gunler → `DiniGunler`, `yer: "ust"`
```yaml
veri:
  aciklama: "…"
  hicriAylar: ["Muharrem", "Safer", …]       # 12 ad, sırasıyla (kaynaktan)
  gunler:
    - kimlik: "mirac-kandili"                # küçük harf, tireli
      ad: "Miraç Kandili"
      tur: kandil                            # kandil | bayram | gun
      hicri: { ay: 7, gun: 27, gece: true, not: "varsa: ör. Receb'in ilk cuma gecesi" }
      kisaca: "Ne anlama gelir; bir iki cümle"
      sabitlik: "Neyin sağlam delili var, neyin yok; bir cümle (ör. olay Kur'an'da geçer; bu geceye özel namaz rivayetleri zayıftır). Kaynağa göre."
      bolum: "Miraç Kandili"                 # bolumler[] içindeki ilgili bölümün başlığıyla BİREBİR aynı
  tarihler:                                   # Diyanet'in ilan ettiği miladî tarihler; içinde bulunduğumuz yıl (2027) ve bulabildiğin sonraki yıl(lar)
    - yil: 2027
      kaynak: { ad, url }
      gunler: { "mirac-kandili": "2027-01-04" }   # kandilde gecenin başladığı akşamın tarihi; bayramda 1. gün; kimlikler yukarıdakilerle aynı
  ayBaslangiclari:                            # hicrî ayların ilk gününün miladî tarihi (bugünün hicrî tarihini göstermek için); Diyanet takviminden, bulabildiğin kadar
    - { hicriYil: 1448, ay: 8, tarih: "2027-01-10" }
```
Günler: Mevlid, Regaib, Miraç, Berat kandilleri; Kadir Gecesi; Ramazan başlangıcı; Ramazan Bayramı; Arefe ve Kurban Bayramı; Hicrî yılbaşı; Aşure. Her gün için `bolumler[]` içinde aynı başlıkla kısa bir bölüm yaz: ne anlama gelir, önemi, bir iki ayet (`ayetler`) ve hadis (`hadisler`), rivayetlerin sıhhati. Olayın kendisi ile “o geceye özel ibadet” rivayetlerini ayrı değerlendir. Bugünkü tarih: 1 Ocak 2027. İpucu: `vakithesaplama.diyanet.gov.tr/dinigunler.php?yil=2027`.

### zekat → `ZekatHesabi`, `yer: "ust"`
```yaml
veri:
  aciklama: "…"
  nisap:
    altinGram: 80.18       # kaynaktaki gram karşılığı
    gumusGram: 561.2
    esas: altin            # altin | gumus: nakit ve ticaret malında hangi ölçü esas alınır (kaynağa göre; ayrılık varsa metinde yaz)
    metin: "Nisap nedir; bir iki cümle"
    kaynak: { ad, url }
  oran: { pay: 1, payda: 40, metin: "…", kaynak: { ad, url } }
  kalemler:                # tam bu altı kimlik, bu sırayla; ad ve açıklamayı sen yaz
    - { kimlik: nakit, ad: "Nakit ve banka", aciklama: "…" }
    - { kimlik: altin, ad: "Altın", aciklama: "Takı dahil mi? Hanefî'ye göre; kaynaklı", kaynak: { ad, url } }
    - { kimlik: gumus, ad: "Gümüş", aciklama: "…" }
    - { kimlik: ticaret-mali, ad: "Ticaret malı", aciklama: "…" }
    - { kimlik: alacak, ad: "Alacaklar", aciklama: "…" }
    - { kimlik: borc, ad: "Borçlar", aciklama: "Hangi borç düşülür; kaynaklı" }
  haricler: { metin: "Zekâta girmeyen temel ihtiyaçlar", maddeler: ["Oturulan ev", "…"], kaynak: { ad, url } }
  sartlar:                 # hesap sonucunun yanında onay kutusu olarak görünür
    - { metin: "…", kaynak: { ad, url } }
  uyari: "Bu bir hesap yardımcısıdır, fetva değildir…"
```
Sayfada ayrıca: zekâtın delili (ayet, hadis), kimlere verilir (Tevbe 60), hikmeti ayrı başlıkta, itirazlar.

### otuz-iki-farz → `FarzHaritasi`, `yer: "ozet"`
```yaml
veri:
  aciklama: "…"
  sayimNotu: "“32 farz” sayımının nereden geldiği (ilmihal geleneği); kaynağa göre"
  gruplar:                 # tam bu altı kimlik, bu sırayla
    - kimlik: iman         # iman | islam | abdest | gusul | teyemmum | namaz
      ad: "İmanın şartları"
      maddeler:
        - ad: "Allah'a iman"
          aciklama: "Bir cümle"
          altGrup: "yalnız namazda: “Namazın dışındaki farzlar (şartlar)” ya da “Namazın içindeki farzlar (rükünler)”"
          delil: { tur: ayet, metin: "Bakara 285", ayet: "2:285" }    # tur: ayet | hadis | icma; hadis ise `hadis: "<hadis kimliği>"`; gerekirse kaynak: { ad, url }
```
`delil.ayet` verdiğin her ayet `ayetler[]` ya da bir `bolumler[].ayetler` içinde de geçmeli; `delil.hadis` verdiğin her hadisin kaydı olmalı.

### namaz-nasil-kilinir → `NamazAdimlari`, `yer: "ozet"`
```yaml
veri:
  aciklama: "…"
  ornekNamaz: "Sabah namazının iki rekât farzı"     # anlatılan örnek namaz
  adimlar:
    - kimlik: "ruku-1"
      ad: "Rükû"
      rekat: 1                 # 0: namazdan önce (niyet vb.), 1, 2
      durus: ruku              # ayakta | tekbir | ruku | dogrulma | secde | oturus | selam
      hukum: farz              # bu adımın hükmü: farz | vacip | sunnet
      neYapilir: "İki üç sade cümle"
      kaynak: { ad, url }
      okunanlar:
        - ad: "Rükû tesbihi"
          hukum: sunnet
          arapca: "kaynaktan betikle kopyalanmış metin"   # Kur'an'dan ise bunun yerine  ayet: "1:1-7"  (metin siteden gelir)
          okunus: "Latin harfleriyle okunuşu (senin yazımın; raporda ilahiyatçıya not düş)"
          anlam: "Türkçe anlamı (kendi aktarımın)"
          kaynak: { ad, url }
      ozenli:                  # “daha özenli kılmak isteyene”: hadislerden ayrıntı
        - metin: "Ayrıntı ve Hanefî mezhebindeki hükmü"
          hadis: "<hadis kimliği>"    # varsa; kaydı src/content/hadisler/ içinde olmalı
          kaynak: { ad, url }
```
Adımlar niyetten selama kadar sırayla; ikinci rekât ayrı adımlar olarak yazılır (kısa tut, “birinci rekâttaki gibi” de). Namazını yanlış kılan kişiye öğretilen hadis (ta‘dîl-i erkân) gibi temel rivayetleri kullan; her hadiste kitap, numara, sıhhat ve hükmü veren.
