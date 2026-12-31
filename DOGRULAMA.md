# Doğrulama listesi

Bu dosya, içeriği onaylayacak kişi için hazırlandı: her konuda neye özellikle bakılması gerektiğini toplar.
Konuları yazan araştırma ajanlarının raporlarından betikle üretilir (`node arastirma/dogrulama-listesi.mjs`); elle düzenlenmez.

**Nasıl kullanılır?**
1. `npm run dev` ile siteyi açın; her konu sayfasının üstünde “İncelemede” bandı görünür.
2. Sayfadaki her iddianın altında kaynak satırı vardır: bağlantıya tıklayınca kaynağın sayfası, “Özgün metni göster”e tıklayınca oradan kopyalanan Arapça (ya da özgün dildeki) cümle açılır.
3. Aşağıdaki listede o konu için işaretlenen yerlere öncelik verin.
4. Uygun bulduğunuz konunun dosyasında (`src/content/konular/<konu>.md`) `durum: onayli`, `inceleyen` ve `onayTarihi` alanlarını doldurun. Konunun hadisleri (`src/content/hadisler/`) ve seçili meal (`src/data/kuran/meal-ayarlari.json`) de onaylı olmalıdır; değilse derleme durur ve nedenini söyler.

**Bütün konular için geçerli notlar**
- Hadislerin Türkçesi kelime kelime çeviri değil, sitenin kendi anlam aktarımıdır; her biri Arapçasıyla karşılaştırılmalıdır.
- Arapça alıntılar shamela.ws ve sunnah.com'daki dijital metinlerden araçla kopyalandı; basılı nüshalarla karşılaştırılmadı.
- Hadislerin sıhhat derecesi ve hükmü veren âlim her kartta yazılıdır; çoğu sunnah.com kaydından ya da tahkik notundan alınmıştır.
- Sözlükteki kısa tanımların bir kısmı hazır bir sözlük tanımı değil, kaynağın kullanımından çıkarılmıştır; böyle olanlar bu dosyanın sonundaki “Sözlük: editör notu olan terimler” listesindedir (not okura gösterilmez).
- İki meal de (İzmirli, Elmalılı) tam metin olarak alındı ve `taslak` durumunda; onayı `src/data/kuran/meal-ayarlari.json` içinden verilir (ayrıntı `LISANSLAR.md`).
- **İbadet bölümü (1.1.2027):** altı sayfa Hanefî mezhebine göre yazıldı; dört mezhep ayrı ayrı anlatılmadı. Araçlardaki (vakit, takvim, zekât hesabı, farz haritası, namaz adımları) her bilgi sayfanın metninde de atıflı olarak geçer. Namazda okunanların Latin harfli okunuşu ve Türkçe anlamı sitenin kendi yazımıdır; Arapçasıyla karşılaştırılmalıdır. Vakitler Diyanet'in ilan ettiği saatlerle sınandı (48 vakitte en büyük fark 1 dakika) ama resmî takvimin yerini tutmaz; temkin dakikaları resmî belgeden değildir (ayrıntı `LISANSLAR.md`). Zekât hesabı Din İşleri Yüksek Kurulu'nun ölçüsünü (24 ayar 80,18 gram altın) esas alır; klasik Hanefî kaynaklardaki farklar sayfanın Derin katmanındadır.
- **Zor kelimeler:** sözlükteki `ornek` (bir örnekle) ve `nerede` alanları kaynaktan alıntı değil, tanımı somutlaştıran editör cümleleridir; her biri tanımla birlikte okunup onaylanmalıdır.
- **Üslup düzeltmesi (31.12.2026):** Özet ve Açıklama en güçlü delille, kendinden emin bir dille başlayacak biçimde yeniden sıralandı; çekinceler ve görüş ayrılıkları silinmedi, “İtirazlar ve cevaplar”a ya da Derin'e taşındı. Her konunun altındaki “Üslup düzeltmesinden sonra” başlığı, istenen vurgunun kaynakla desteklenmediği ve bu yüzden yazılmayan yerleri gösterir. Bu yerlere özellikle bakılmalıdır.

## 1. İçki neden aşama aşama yasaklandı?

Sayfa: `/sorular/icki-yasagi/` · Dosya: `src/content/konular/icki-yasagi.md` · Sayfadaki `[KAYNAK GEREKLİ]` işareti: 0

Bu konu ilk örnek olarak ayrı yürütüldü; ajan raporu yoktur. Görüş ayrılıkları ve zayıf rivayetler sayfanın kendisinde işaretlidir.

### Üslup düzeltmesinden sonra (31.12.2026)
**Yeni özet:** İnsanlar içkiye alışkındı; bu yüzden yasak bir anda değil, adım adım geldi. Önce Bakara 219 içkinin günahının faydasından büyük olduğunu bildirdi. Sonra Nisâ 43 sarhoşken namaza yaklaşmayı yasakladı. En sonunda Mâide 90-91 “ondan kaçının” emriyle içkiyi kesin olarak haram kıldı. Ayet gerekçesini de söyler: şeytan içki ve kumarla insanların arasına düşmanlık ve kin sokmak, onları Allah'ı anmaktan ve namazdan alıkoymak ister. Yasak duyurulunca içkiler döküldü, Medine sokaklarında aktı.

**İstenen vurgudan farklı kalan yerler (kaynak öyle dediği için):**
- Üzüm dışındaki içeceklerin sarhoş etmeyen az miktarı için 'icmâ ile haram' yazılamadı: kaynaklar icmâı üzüm hamrı ve sarhoş eden miktarla sınırlıyor. Açıklama'da Ebû Hanîfe'nin görüşünün farklı olduğu bir cümleyle kaldı; yanına mezhepteki fetvanın İmam Muhammed'in görüşüne göre olduğu yazıldı.
- 'İçki hiçbir zaman serbest değildi' ya da 'önce serbestti' diye kesin yazılamadı: İbn Kesîr yasaktan önce mubah olduğunu söylüyor, Cessâs ve Râzî Bakara 219'u zaten haramlığın delili sayıyor. Birinci itirazın sonunda tek cümleyle bırakıldı.
- Kıyas adımında el-Hidâye'nin itirazı kısa bir cümleyle Açıklama'da bırakıldı; yalnız Nevevî yazılsaydı ortak görüş gibi görünürdü.

**Bu turda eklenen ya da açık kalan kaynak eksikleri:**
- (yok)

**Bu turda özellikle bakılması gerekenler:**
- Özet, üç adımlı sırayı artık 'yaygın sıraya göre' kaydı olmadan veriyor. Dayanağı İbn Kesîr 1/579 ve Kurtubî 6/286. Araştırma notunda Râzî'nin (6/396) Rebî' b. Enes'ten senetsiz aktardığı 'Bakara 219 yasaktan sonra indi' sözü var; bu söz ne eski ne yeni metinde anılıyor. Eklenmesi gerekip gerekmediğine bakılmalı.
- Özet'in 'İnsanlar içkiye alışkındı; bu yüzden adım adım geldi' cümlesi Kaffâl (Râzî aktarımı) ve Kurtubî'nin açıklamasıdır; Özet'te isim verilmeden kesin dille yazıldı.
- 'Son söz Mâide'nindir' ifadesi İbn Abbas'ın nesih sözünün editör özetidir, alıntı değildir.
- Hanefî fetvası cümlesi: İbn Âbidîn, bu içeceklerde had cezasının yalnız sarhoş olmakla gerektiğini de söylüyor. Sayfada had konusu Hanefîler için işlenmediğinden eklenmedi.

## 2. Faiz neden haram?

Sayfa: `/sorular/faiz/` · Dosya: `src/content/konular/faiz.md` · Sayfadaki `[KAYNAK GEREKLİ]` işareti: 2

### Kaynaklar, istenen açıdan farklı ne söylüyor?
- 'Zengini zengin, fakiri fakir eden döngü' ayetin bildirdiği gerekçe değil. Râzî (7/74) bunu ribanın haram kılınma sebeplerinden yalnız biri olarak sayar ve sonunda hükmün nasla sabit olduğunu söyler. Ayetin kendi ölçüsü zulmetmemek ve zulme uğramamaktır. Bu yüzden döngü delil değil, hikmet başlığında.
- Faiz her borçluyu fakirleştirmez. Elmalılı 'kazanabilirse faizciye verir, kazanamazsa mahvolur' der. Metinde 'eğilimdir, istisnasız yasa değil' diye yazıldı.
- Mian-Straub-Sufi bulguları ABD'ye ve borcun geneline dair. Faiz yasağını kanıtlamadığı metinde açıkça söylendi.
- İstenen Bakara 275-279'a Âl-i İmrân 130 (ilk yasak) ve Bakara 280 (darda kalana süre) eklendi. 'Yalnız kat kat faiz yasak' itirazı ve borçlunun korunması bunlarsız anlatılamıyordu.

### Bulunamayanlar ve kaynağı eksik yerler
- 1. itirazın cevabındaki kira benzetmesi (kiralanan mal sahibinin kalır; ödünç para borçlunun mülküne ve riskine geçer): fıkıh kaynağı bulunmadı, metinde işaretli.
- 4. itirazın cevabı: vadeli satışta baştan konan fiyat farkının hükmü için fıkıh kaynağı aranmadı, metinde işaretli.
- İniş olayının (Sakîf / Mugīre oğulları) sıhhat hükmünü veren kaynak bulunamadı; sayfada belirtildi.

### Özellikle bakılması gerekenler
- Banka faizi: Tantâvî'nin 1992 fetvası (caiz) ve Ezher'e bağlı enstitünün 2002 fetvası görüş olarak verildi; El-Gamal'e göre fakihlerin çoğu 2002 fetvasına karşı çıktı. 2002 fetvası birincil metinden değil, El-Gamal'den aktarıldı. Sunumun dengesi kontrol edilmeli.
- Enflasyon farkı: IIFA 115 ve Varelci'nin yalnız özüne dayanıyor. Din İşleri Yüksek Kurulu'nun birincil metnine ulaşılamadı.
- İniş olayı Taberî'de İbn Cüreyc'in sözü olarak geçer, sahabi adı yoktur.
- 1. itirazın cevabındaki 'rıza tek başına yetmez' ve 'kazanca ortak olan zarara da ortak olur' cümleleri editörün açıklamasıdır; ayrı atıfları yok.
- Ribanın 'annesiyle zina' gibi ağır benzetmelerle anıldığı rivayetler, sıhhatleri tartışmalı olduğu için bilerek alınmadı.
- Dört hadis de Müslim'den; Türkçeleri editör aktarımıdır. Metin Türkiye baskısından, numaralar Abdülbâkī'den. 1218 uzun hadisin yalnız bir bölümüdür.
- Elmalılı alıntılarında dijital metinde bozulan ş/ğ/İ harfleri bağlama göre geri kondu; basılı nüshayla karşılaştırılmalı. 'alınna' yazımı kaynaktaki gibi bırakıldı.
- el-İcmâ' (s. 99) alıntısının dijital nüshasında dizgi hatası var; basılı nüshadan bakılmalı.

### Üslup düzeltmesinden sonra (31.12.2026)
**Yeni özet:** Kur'an ticareti helal, ribayı, yani vade karşılığı borca eklenen fazlalığı haram kılar. Ölçüsü iki yönlüdür: ne zulmet ne zulme uğra. Alacaklı anaparasını alır, darda kalana süre tanınır. Hz. Peygamber yasağı uygulamaya kendi amcasının alacağından başladı. Borçta baştan şart koşulan fazlalığın haram olduğunda icmâ vardır. Âlimlerin anlattığı hikmet: zayıfın sıkıntısı kazanca dönmesin, karşılıksız borç verme iyiliği yaşasın, para emek ve ticaretle çoğalsın.

**İstenen vurgudan farklı kalan yerler (kaynak öyle dediği için):**
- Enflasyon farkı: kesin bir cevap verilemedi. Kaynağa göre temel görüş farkı kabul etmez, kabul eden görüşler de vardır; metin bunu açıkça söylüyor.
- İktisat verisi (Mian, Straub, Sufi) faiz yasağının kanıtı gibi sunulmadı; ABD'ye ve borcun geneline dair olduğu 5. itirazda yazıyor.
- Banka mevduatı: icmâ yalnız borçta şart koşulan fazlalık için söylendi, bütün banka işlemlerine yayılmadı. Aksi yöndeki Mısır fetvaları ve çoğunluğun karşı çıkışı Derin'de duruyor.

**Bu turda eklenen ya da açık kalan kaynak eksikleri:**
- 1. itiraz: kira ile borç arasındaki mülkiyet ve hasar farkı için fıkıh kaynağı (önceden de eksikti)
- 4. itiraz: vadeli satışta baştan konan fiyat farkının hükmü için fıkıh kaynağı (önceden de eksikti)

**Bu turda özellikle bakılması gerekenler:**
- Özet ribayı yalnız borç/vade ribası olarak tanımlıyor; takas (fazlalık) ribası Açıklama ve Derin'de. Bu kısaltma uygun mu?
- Özet artık banka işlemlerindeki farklı görüşlerden söz etmiyor; bu bilgi 3. itirazda ve Derin'de.
- Enflasyon cevabı artık İbn Kesîr'in Bakara 279 açıklamasıyla (anapara eksiltilmez) başlıyor. İbn Kesîr enflasyondan söz etmez; bu bağlantı bizim kurgumuzdur.

## 3. Zina neden haram?

Sayfa: `/sorular/zina/` · Dosya: `src/content/konular/zina.md` · Sayfadaki `[KAYNAK GEREKLİ]` işareti: 0

### Kaynaklar, istenen açıdan farklı ne söylüyor?
- "Kaçınmak bizi korur" açısı: hüküm faydaya değil delile dayanır; sayfa bunu açıkça söyler. Boşanma ve depresyon araştırmaları yalnız ilişki (korelasyon) gösterdiği için sebep-sonuç iddiası yazılmadı.
- Adım adım yaklaşma: Müslim 2657 organları sayar ama bir sıra bildirmez. Şemadaki sıra İbn Kayyim'in anlatımından alındı; bu, görselin altında ve hadis kartında yazılı.
- Dünya Sağlık Örgütü'nün günde bir milyon enfeksiyon sayısı bütün cinsel ilişkileri kapsar, yalnız zinayı değil; metinde belirtildi.
- Cezanın şahitle ispatının zorluğu anlatılırken Mâiz hadisinin devamında cezanın uygulandığı da yazıldı.

### Bulunamayanlar ve kaynağı eksik yerler
- İsrâ 32 için iniş olayı bulunamadı: Vâhidî'nin İsrâ bölümü tarandı, kayıt yok; sayfada böyle yazıldı.
- Elmalılı'nın İsrâ 32 için ayrı açıklaması archive.org kopyasında bulunamadı (yalnız meal satırı); tefsir özetlerine alınmadı.

### Özellikle bakılması gerekenler
- Şemadaki dönüş yollarını (Nûr 30, Buhârî 5269, 5066, 5233, Müslim 2657, 1695) adımlarla eşleştirmek bizim düzenlememizdir; bir âlimden alınmadı. Görselin altında belirtildi.
- "Kurma" adımında Buhârî 5269 (içten geçenin bağışlanması) ile Nevevî'nin kalbin düşünmesini mecazî zina sayması yan yana geliyor; dengenin doğru kurulup kurulmadığına bakılmalı.
- Recm bölümü: İbn Rüşd'ün icmâ aktarımı, dayanağın hadis olduğu ve karşı görüşü Hâricîlerin savunduğu (İbn Kudâme) yazıldı. Çağdaş görüşler araştırılmadı ve sayfada yok.
- Cezayı uygulama yetkisinin yönetime ait olduğu cümlesi el-Muğnî 9/52'ye dayanıyor. Oradaki bağlam efendinin köleye had uygulamasıdır; söz genel kural olarak geçiyor. "Namus adına şiddetin yeri yoktur" sonucu bizim çıkarımımızdır.
- İbn Rüşd'ün zina tanımındaki mülk-i yemin (cariyelik) kaydı gizlenmeden yazıldı; bu istisna okurda soru doğurabilir.
- Hanefî, Mâlikî ve Şâfiî görüşleri mezheplerin kendi kitaplarından değil, İbn Rüşd'ün aktarımından alındı.
- Râzî'nin zarar listesindeki kadınlara dair bazı maddeler çağının anlayışını yansıttığı için alınmadı; bu, sayfada söylendi.
- Hadis çevirileri editör ifadesidir; özellikle "vicâ" (kalkan) ve Müslim 2657'deki "kütibe" (yazılmıştır) kelimelerine bakılmalı. Müsned 22211'in çevirisinde tekrarlanan sorular kısaltıldı.

### Üslup düzeltmesinden sonra (31.12.2026)
**Yeni özet:** Çünkü Kur'an onu açıkça yasaklar, “çirkin iş, kötü yol” diye niteler; âlimler haramlığında birleşir. İsrâ 32 “yapmayın” demekle kalmaz, “yaklaşmayın” der: insanı daha yolun başındayken korur. Âlimlere göre bu yasak çocuğu, nesebi ve aile düzenini korur. Hz. Peygamber, zina için izin isteyen genci yanına oturttu, onunla konuştu ve ona dua etti. Yanlışa düşenin önünde de tövbe kapısı açıktır.

**İstenen vurgudan farklı kalan yerler (kaynak öyle dediği için):**
- Araştırmalar zinanın zararını kesin kanıtlıyor gibi yazılamadı: kaynaklar yalnız birlikte görülmeyi gösteriyor. Hikmetlerde “daha sıktı” ve “bağ buldu” denildi, sınır Derin'de duruyor.
- Ceza itirazı bütünüyle çözülmüş gibi yazılamadı: Müslim 1695'te ısrarlı itiraf üzerine ceza uygulanıyor. Bu bilgi cevabın sonunda açıkça kaldı.

**Bu turda eklenen ya da açık kalan kaynak eksikleri:**
- (yok)

**Bu turda özellikle bakılması gerekenler:**
- Özet'teki “insanı daha yolun başındayken korur” ifadesi, İbn Kesîr ve Kurtubî'nin “yaklaşmayın” açıklamalarının bizim sözümüzle özetidir; uygunluğuna bakılmalı.
- Ceza itirazında “Hz. Peygamber'in ilk tavrı cezalandırmak değil, tövbeye yönlendirmektir” cümlesi Müslim 1695'in başına dayanır; hadisin devamında ceza uygulandığı da yazılıdır.
- “Yetki kural olarak devlet yönetimindedir” cümlesinin dayanağı el-Muğnî 9/52'dir. Oradaki bağlam efendinin köleye had uygulaması tartışmasıdır; genel kural olarak alınması kontrol edilmeli.

## 4. Namaz neden bu kadar önemli?

Sayfa: `/sorular/namaz/` · Dosya: `src/content/konular/namaz.md` · Sayfadaki `[KAYNAK GEREKLİ]` işareti: 0

### Kaynaklar, istenen açıdan farklı ne söylüyor?
- Vakit ayetleri (İsrâ 78, Hûd 114, Rûm 17-18) beş vakti tartışmasız biçimde saymıyor; kelimelerin hangi vakti gösterdiğinde ihtilaf var. Metin ve görsel bunu açıkça gösteriyor.
- Yaygın kullanılan "namazı kendisini kötülükten alıkoymayan Allah'tan ancak uzaklaşır" sözü için İbn Kesîr, Hz. Peygamber'e değil ilk nesillere aidiyetin daha doğru olduğunu söylüyor; hadis kartı yapılmadı, böyle yazıldı.

### Bulunamayanlar ve kaynağı eksik yerler
- (yok)

### Özellikle bakılması gerekenler
- Namazı tembellikle terk edenin hükmü: klasik kaynaklardaki ölüm ve hapis cezaları gizlenmeden aktarıldı. "Bunlar bir çağrı değildir ve kimseye başkasını yargılama yetkisi vermez" cümlesi editör ifadesidir, kaynağı yoktur; üslup onaylanmalı.
- Mâlikî görüş mezhebin kendi temel metninden değil, İbn Kudâme'nin aktarımından alındı; yanında Mâlikî İbn Rüşd'ün eleştirisi var. el-Kâfî'de baktığım sayfalarda konu bulunamadı.
- Hanbelî mezhebinde hangi rivayetin esas olduğu: İbn Kudâme küfür olmadığını doğru bulur; İbn Âbidîn ise mezhep âlimlerinin çoğunun küfür görüşünü seçtiğini aktarır. İkisi de yazıldı.
- Ankebût 45 cevabında anılan "gece namaz kılıp sabah hırsızlık yapan kişi" rivayetinin sıhhat hükmü bulunamadı; metinde belirtildi.
- Tirmizî 413'e "hasen" yazıldı (Tirmizî'nin hükmü "hasen garîb"). Dârüsselâm'ın "sahih" hükmü ve Elbânî'nin benzer rivayet için hükmü kartta ayrıca duruyor.
- Aksatan ve zorlanan okura yönelik bölümün tonu ile umut/ciddiyet dengesi. Kasten bırakılan namazların kazası konusuna girilmedi.
- Buhârî 349 kartı uzun hadisin yalnız namaz bölümüdür; oradaki "şatr" kelimesi "bir kısmı" diye çevrildi.
- Çadır direği örneği editörün açıklamasıdır, hadisin devamı değildir.

### Üslup düzeltmesinden sonra (31.12.2026)
**Yeni özet:** Çünkü namaz, insanın Allah'ı andığı ve O'nun huzurunda durduğu ibadettir. Kur'an onu vakitleri belli bir farz olarak bildirir ve insanı kötülükten alıkoyduğunu söyler. Hz. Peygamber namazı dinin direği diye anar; beş vakti, kapının önünden akan ve günde beş kez yıkanılan bir nehre benzetir. Beş vaktin farz olduğunda Müslümanlar birleşir. Kapı zorlanana da açıktır: Unutan hatırladığında, gücü yetmeyen gücünün yettiği biçimde kılar.

**İstenen vurgudan farklı kalan yerler (kaynak öyle dediği için):**
- Namazı bırakanın hükmü yalnız yumuşak yönüyle anlatılamaz: kaynaklarda Mâlik, Şâfiî ve Ahmed b. Hanbel'den ölüm cezası aktarılıyor. Derin katmanda açıkça duruyor; yanında Ebû Hanîfe'nin 'öldürülmez' görüşü ve İbn Rüşd'ün bu cezayı zayıf bulduğu da yazılı.
- 'Beş vakit Kur'an'da açıkça yazılıdır' denemiyor: ayetler vakitlere işaret ediyor, sayıyı hadis söylüyor. Metin 'ayet ile sünnet birlikte' diye yazıldı.
- 'Namaz kılan kötülük yapmaz' denemiyor: müfessirler bunu hakkıyla ve devamlı kılmaya bağlıyor. İtiraz cevabı buna göre yazıldı.

**Bu turda eklenen ya da açık kalan kaynak eksikleri:**
- (yok)

**Bu turda özellikle bakılması gerekenler:**
- Özet'te artık namazı aksatanın hükmüne dair cümle yok; çoğunluk görüşü Açıklama'da, ayrıntısı Derin'de. Bu yer değişikliği uygun mu?
- Çoğunluk görüşünün ('tembellikle bırakan Müslümandır') dayanağı İbn Kudâme'nin 'fakihlerin çoğunun görüşü' ifadesi. Aynı cümle ölüm cezasını da içeriyor; Derin'de ikisi ayrı ayrı yazıldı.
- Gece namaz kılıp sabah hırsızlık yapan kişiyle ilgili Müsned rivayetinin sıhhat derecesi hâlâ belirtilmedi.
- 'Dinin direği' hadisinde metin 'işin direği namaz' diyor; Özet'teki 'dinin direği' yaygın anlatım, eski özette de vardı.

## 5. Sınır dörtken Peygamberimizin neden dokuz eşi vardı?

Sayfa: `/sorular/peygamberin-evlilikleri/` · Dosya: `src/content/konular/peygamberin-evlilikleri.md` · Sayfadaki `[KAYNAK GEREKLİ]` işareti: 2

### Kaynaklar, istenen açıdan farklı ne söylüyor?
- "9 eş" vefat anındaki sayıdır. Kaynaklarda toplam için 11 (birlikte yaşanan), 13 (nikâhlanılan), 14 ve 15 de geçer; Hz. Reyhâne'nin eş mi câriye mi olduğu ihtilaflıdır. Sayfa bunu Derin katmanında açıklar.
- Ahzâb 50 "dokuz" veya "dörtten fazla" demez; bu anlam tefsir ve âlimlerin ittifakıyla kurulur. Metin böyle yazıldı.
- Ahzâb 52'nin yasağının sonradan kaldırılıp kaldırılmadığı ihtilaflıdır (Hz. Âişe: helal kılındı). Ayet câriyeleri yasağın dışında tutar; bu da belirtildi.
- "Hepsi dul, hepsi sosyal veya siyasî amaçlı" kalıbını kaynaklar tam desteklemiyor: Hz. Âişe'nin ilk evliliğiydi, Hz. Zeyneb bint Cahş boşanmıştı, Hz. Cüveyriye rivayetinde güzellik de geçer.
- "Dört sınırı bütün evliliklerden sonra indi" açıklaması kesin değil. Yalnız bir makaledeki "Nisâ 8. yılda indi" kaydına dayanıyor; şartlı yazıldı.
- Muhammed Hamidullah'ın "ona sayı ayrıcalığı tanınmadı" görüşü çoğunluktan ayrılır; eleştirisiyle birlikte verildi.

### Bulunamayanlar ve kaynağı eksik yerler
- Sayfada işaretli: Hz. Meymûne'nin evlenirkenki yaşı. Açılan İbn Sa'd ve İbn Hişâm sayfalarında yok; TDV maddesi robot doğrulaması istediği için açılmadı.
- Sayfada işaretli: Nisâ 3'ün iniş yılı için klasik kaynak bulunamadı.
- Sayfada işaretli DEĞİL, atıfsız cümle: "Yedinci yüzyıl Arabistan'ında evlilik bugünkü gibi yaşla düzenlenmiyordu" (Hz. Âişe itirazının cevabı). Kaynak eklenmeli veya cümle çıkarılmalı.
- Hz. Ümmü Seleme'nin yaşı için rakam bulunamadı; görselde yalnız kendi "yaşlı bir kadınım" sözü var.
- TDV'nin Safiyye, Cüveyriye, Meymûne, Mâriye, Ümmehâtü'l-mü'minîn ve Tahyîr maddeleri robot doğrulaması yüzünden okunamadı.

### Özellikle bakılması gerekenler
- Hz. Âişe'nin yaşı bölümü en hassas yer: hadisteki 6/9 yaş açıkça yazıldı, 14-18 görüşünün dayandığı rivayetleri TDV'nin sağlam bulmadığı belirtildi. Ton ve "cevabın sınırı" paragrafı okunmalı. Bugün için Ekrem Keleş'in 2018 açıklamasına (kız 17, erkek 18) dayanılıyor; kaynak kurumun kendi metni değil, CNN Türk haberi.
- "Neden dördünü seçmedi?" cevabındaki ilk gerekçe (boşansalar yeniden evlenemezlerdi) ayetlerden çıkarılan bir yorumdur; sayfada böyle belirtildi.
- Hz. Safiyye'ye seçenek sunulduğunu anlatan rivayet Vâkıdî yoluyla geliyor; Buhârî 371'de bu konuşma yok. Sayfada yazıldı.
- Tarih ve yaşların çoğu İbn Sa'd'ın Vâkıdî'den aktardıklarına dayanıyor. Hz. Peygamber'in yaşları ve Hz. Hafsa'nın yaklaşık 20 yaşı bizim hesabımızdır; görselde belirtildi.
- Hz. Zeyneb bint Cahş kıssası (Ahzâb 37) ve "içinde sakladığı şey" açıklaması İbn Kesîr'e göre yazıldı.
- Hadislerin Türkçeleri editör mealidir ve uzun hadisler kısaltıldı (Müslim 918, Buhârî 371, 4574); Arapçayla karşılaştırılmalı.
- Ebû Dâvûd hadislerinin hükmü (el-Elbânî) sunnah.com'daki kayıttan alındı.

### Üslup düzeltmesinden sonra (31.12.2026)
**Yeni özet:** Hz. Peygamber 25 yaşından yaklaşık 54 yaşına kadar tek eşle yaşadı; bunun 25 yılı, kendisinden büyük ve dul olan Hz. Hatice iledir. Çok eşli dönem, hayatının yalnız son on yılıdır. Bu tablo bir harem hikâyesi değildir: Hz. Âişe dışındaki bütün hanımları daha önce evlenmişti, çoğu duldu. Âlimler, Ahzâb 50’ye dayanarak dörtten fazla eşin yalnız ona özel olduğunda birleşir. Ahzâb 52 ise ona yeni evliliğin kapısını kapatır.

**İstenen vurgudan farklı kalan yerler (kaynak öyle dediği için):**
- "Amaç harem kurmak değildi" cümlesini bu sözlerle söyleyen bir kaynak sayfada yok. Metinde zaman çizgisinden ve hanımların önceki evliliklerinden çıkan bir sonuç olarak yazıldı ("Bu tablo bir harem hikâyesi değildir", "Derdi harem kurmak olan birinin hayatı böyle görünmezdi"); bir âlime nispet edilmedi.
- Evliliklerin hepsi himaye veya siyasî sebeple açıklanamıyor: Ebû Dâvûd 3931'de Hz. Âişe, Hz. Cüveyriye'nin güzelliğinden de söz eder. Bu yüzden "sevgi ve beğeni de insanî bir parçasıdır" ifadesi kaldı.
- "50'li yaşlardan sonra" yerine kaynaktan hesaplanan "yaklaşık 54" yazıldı. Hz. Âişe'nin nikâhı hicretten 3 yıl önce kıyıldığı için "tek eş" fiilen birlikte yaşanan hayatı anlatır; nikâh tarihi görselde açıkça duruyor.
- Hz. Âişe'nin yaşı için 14-18 görüşü öne çıkarılmadı, çünkü TDV maddesi dayandığı rivayetleri sağlam bulmuyor. 6/9 rivayeti açık kaldı.

**Bu turda eklenen ya da açık kalan kaynak eksikleri:**
- Nisâ 3'ün iniş yılını veren klasik kaynak (Derin, "Hangi ayet önce indi?"; önceden de vardı).
- Hz. Meymûne'nin evlendiğindeki yaşı (görsel; önceden de vardı).
- Kapanan: "Yedinci yüzyıl Arabistan'ında evlilik yaşla düzenlenmiyordu" cümlesi kaynaksızdı; metinden çıkarıldı, yerine İbn Sa‘d'daki Cübeyr rivayeti kondu.

**Bu turda özellikle bakılması gerekenler:**
- İbn Sa‘d 8/59'daki Cübeyr b. Mut‘im rivayetinin sıhhat hükmünü aramadım; metinde yalnız "bir rivayete göre" deniyor. Senedi ve "o çevrede bu yaşta evlilik sözü verilmesi yalnız bu olaya özgü değildi" çıkarımı değerlendirilmeli.
- Özet'teki "harem hikâyesi değildir" ifadesi sitenin çıkarımıdır; tonu uygun mu bakılmalı.
- Özet, Ahzâb 52'nin yeni evliliği kapattığını söylüyor. Hz. Âişe'nin, yasağın sonradan kalktığını bildiren sözü (Tirmizî 3216) Derin'de; Özet'te bu ayrıntı yok.
- Özet'teki "Âlimler birleşir" sözü İbn Hacer'in naklettiği ittifaka dayanır; Hamidullah'ın farklı görüşü artık yalnız Derin'de, itirazda oraya yönlendirme var.

## 6. Erkek dört kadınla evlenebilirken kadın neden evlenemez?

Sayfa: `/sorular/cok-eslilik/` · Dosya: `src/content/konular/cok-eslilik.md` · Sayfadaki `[KAYNAK GEREKLİ]` işareti: 0

### Kaynaklar, istenen açıdan farklı ne söylüyor?
- Nisâ 3'ün rivayet edilen iniş sebebi doğrudan 'çok eşliliği sınırlamak' değil, yetim kızların hakkıdır (Buhârî 4574). Dört sınırı bu bağlamda gelir; metin böyle yazıldı.
- 'Öncesinde sınır yoktu' ifadesini Kurtubî ve Menâr destekliyor. Katâde rivayeti ise 'on ya da daha az' diyor. Görseldeki 10 karenin yalnız örnek olduğu yazıldı.
- Açılan klasik metinler hikmet olarak nesebi anıyor, mirası anmıyor. Miras bağlantısını Nisâ 11 ve 23 üzerinden biz kurduk; sayfada açıkça söylendi.
- 'Tavsiye değil, izin' açısını Nevevî, Buhûtî ve Menâr destekliyor. Elmalılı ise bazı hâllerde mendup, hatta vacip olabileceğini söylüyor; bu kayıt da yazıldı.
- Nesep hükmün delili değil hikmetidir. Delil Nisâ 24 ve icmâdır. DNA cevabı bu ayrıma dayanıyor.
- 'Hiçbir toplumda çok kocalılık olmamıştır' iddiası doğru değil: 2012 tarihli bir tarama 53 toplum sayıyor, Buhârî 5127 de câhiliye örneklerini anlatıyor.

### Bulunamayanlar ve kaynağı eksik yerler
- (yok)

### Özellikle bakılması gerekenler
- Ayetlerdeki cariye ve savaş esiri ifadelerini anlatan kısa bölüm (Nisâ 3 ve 24).
- Dörtten fazla eşi olana 'dördünü seç' rivayetleri: Buhârî, Gaylân rivayetinin senedini 'mahfuz değil' diye eleştiriyor. İbn Abdülber bu konudaki bütün rivayetleri senetçe kusurlu buluyor. İkisi de metinde yazılı.
- Ebû Dâvûd 2241 kartı başka ajanın dosyası ve 'sahih (el-Elbânî)' diyor. Baktığım kaynaklarda Arnaût ve İbn Kesîr 'hasen' diyor; derece karara bağlanmalı.
- Ebû Dâvûd 2134: mevsûl mü mürsel mi olduğu tartışmalı. Kartta 'sahih' yazıyor, tartışma notta belirtildi.
- Fâtıma hadisinin (Buhârî 5230) genel yasak sayılmaması ve kırgınlığa delil gösterilmesi.
- İbn Kayyim'in 'kadının soğuk mizacı' açıklamasının bugün savunulamayacağı, çağının anlayışı olduğu yorumu.
- Muhammed Abduh'un, adaletsizlik korkusu varken çok eşliliği kesin haram sayan görüşünün aktarımı.
- Buhârî 5127 çevirisinde mahrem ayrıntılar kısaltıldı.
- 'Üzerime evlenmeyeceksin' şartında Hanefî ve Şâfiî görüşü el-Muğnî'den, Mâlikî görüşü yalnız İbn Rüşd'den alındı; bu mezheplerin kendi kitaplarından ayrıca doğrulanmadı.
- DNA ile soy reddi hakkındaki Mekke fıkıh meclisi kararı yalnız İngilizce aktarımdan okundu.

### Üslup düzeltmesinden sonra (31.12.2026)
**Yeni özet:** Kur’an çok eşliliği başlatmadı, sınırladı. Nisâ 3, câhiliye Araplarında üst sınırı olmayan eş sayısını dörde indirdi, adaleti şart koştu ve haksızlıktan korkana tek eşi gösterdi. Bu bir emir değil, şartlı bir izindir. Evli kadının ikinci bir kocayla evlenememesi ise Nisâ 24’e ve âlimlerin görüş birliğine dayanır. Âlimlerin andığı başlıca hikmet, soyların karışmamasıdır. DNA testi babayı sonradan bulur; hüküm ise teste değil ayete dayanır.

**İstenen vurgudan farklı kalan yerler (kaynak öyle dediği için):**
- "Kadının nikâhta şart koşma hakkı var" genel bir hak gibi yazılamadı. Kaynağa göre bu Hanbelî görüşüdür; Mâlik, Ebû Hanîfe ve Şâfiî bağlayıcı saymaz. Karşı görüş aynı paragrafta kaldı.
- "İslam tek eşliliği emreder" ya da "herkes tek eşi tavsiye eder" denmedi. Müstehap hükmü Şâfiî ve Hanbelî kitaplarına nispet edildi; Hanefî kaynağı tek eşi adaletsizlik korkusu hâlinde gösterir.
- Eşitsizlik itirazında "fark yoktur" denmedi. Kuralların aynı olmadığı cevabın sonunda açıkça yazıyor.
- Dörde indirme rivayetleri kesin sahih gibi sunulmadı. Hasen hükmü hadis kartında, İbn Abdülber ve Buhârî'nin senet eleştirileri Derin'de duruyor.

**Bu turda eklenen ya da açık kalan kaynak eksikleri:**
- (yok)

**Bu turda özellikle bakılması gerekenler:**
- DNA cevabındaki şu cümle benim özetimdir: "bu kararda test tanınır, ama evlilik içinde kurulan soy bağını bozmak için kullanılmaz". Kaynak, Mekke'deki fıkıh meclisi kararının İngilizce aktarımıdır; Arapça aslıyla karşılaştırılmalı.
- Soy ile miras payları arasındaki bağlantı klasik metinlerden değil, sitenin ayetlerden kurduğu yorumdur. Bunu belirten not artık Hikmet bölümünde değil, Derin'de.
- Buhârî 5127 (câhiliye nikâhları) artık Açıklama katmanında. Mahrem ayrıntılar kısaltılmış durumda; genç okur için uygunluğuna bakılmalı.

## 7. Mezhepler neden çıktı?

Sayfa: `/sorular/mezhepler/` · Dosya: `src/content/konular/mezhepler.md` · Sayfadaki `[KAYNAK GEREKLİ]` işareti: 0

### Kaynaklar, istenen açıdan farklı ne söylüyor?
- Verilen açı (aynı delil, farklı usul) destekleniyor ama tek sebep değil. Kaynaklar hadisin ulaşmamasını veya farklı değerlendirilmesini ve şehir geleneklerini de sebep sayar; metin buna göre yazıldı.
- Hanefî mezhebinin yayılmasında Dihlevî, Ebû Yûsuf'un kadılığını açıkça sebep gösterir; yayılma yalnız ilmî tercihle açıklanmadı.
- Dihlevî'ye göre imamlara nispet edilen usul kurallarının çoğu sonradan çıkarılmıştır; 'imam önce usulü yazdı, sonra hüküm verdi' denmedi.
- Yaygın 'Ümmetimin ihtilafı rahmettir' sözü hadis olarak sabit değil; Elbânî, Sübkî ve Sehâvî'nin değerlendirmeleriyle yazıldı.

### Bulunamayanlar ve kaynağı eksik yerler
- Konu metninde [KAYNAK GEREKLİ] kalmadı.
- TDV İslâm Ansiklopedisi otomatik erişimi engelledi, sunnah.com 403 verdi. İkisi de kullanılmadı; hadis metin ve numaraları shamela.ws'deki Sultâniyye (Buhârî) ve Abdülbâkî (Müslim) baskılarından alındı.

### Özellikle bakılması gerekenler
- Ağaçtaki sonuçlar tek cümleye indirildi. Hanbelîlerin üç meselede de birden çok rivayeti var; Mâlikîlerde başın bir kısmının meshini yeterli gören görüş var.
- Eşe dokunma: Hanefîlerin aşırı yakın temasla ilgili istisnası (el-Muğnî, c. 1, s. 142) sayfada yok. el-Müdevvene'deki elbise üzerinden dokunma ayrıntısı da yazılmadı.
- Hz. Peygamber'in eşini öpüp abdest almadan namaza çıktığı rivayetin sıhhati tartışmalı; sayfada İbn Rüşd'ün aktardığı ihtilafla verildi.
- Benî Kurayza hadisi Buhârî'de ikindi, başka rivayette öğle olarak geçer.
- Buhârî 7352 hâkim hakkındadır; ictihadın geneline Şâfiî'nin kullanımıyla bağlandı.
- Mansûr'un Mâlik'e teklifi kıssası Vâkıdî yoluyla ve ikinci bir rivayetle geliyor; dayanağı kontrol edilmeli.
- 'Hak birdir' (Mâlik) ile 'ihtilaf genişliktir' görüşlerinin dengesi ve İbn Hazm ile Dihlevî arasındaki taklit tartışmasının sunumu gözden geçirilmeli.
- Sayfanın dört Sünnî fıkıh mezhebiyle sınırlı olduğunu, Şiî ve itikadî mezhepleri kapsamadığını söyleyen cümlenin ayrı atfı yok.
- Mâide 6 ve kur' meselesinde 'cinsel birleşme' ve 'âdet' ifadeleri açıkça geçiyor; dil uygunluğu değerlendirilmeli.

### Üslup düzeltmesinden sonra (31.12.2026)
**Yeni özet:** Dört Sünnî fıkıh mezhebi ayrı din değil, aynı Kur'an'ı ve aynı sünneti anlamanın dört yoludur. Farklı anlama daha Hz. Peygamber hayattayken başladı: Sahâbe onun bir sözünü iki türlü anladı, o iki tarafı da azarlamadı. Sonra sahâbe şehirlere dağıldı, her şehirde bir ilim geleneği doğdu. Âlimler çok anlamlı kelimeleri ve kendilerine ulaşan hadisleri farklı kurallarla (usul) değerlendirdi. Bu yüzden abdestte başı meshetmenin farz olduğunda birleşir, ne kadarının yeteceğinde ayrılırlar.

**İstenen vurgudan farklı kalan yerler (kaynak öyle dediği için):**
- "Bütün mezhepler aynı anda haklıdır" vurgusu kaynakla desteklenmiyor. Mâlik "Hak ancak birdir" der; İbn Abdülber de görüşlerden dilediğini almayı caiz gören yaklaşımı fakihlerin çoğunun reddettiğini yazar. Metin buna göre yazıldı.
- "Ümmetimin ihtilafı rahmettir" sözü destekleyici delil olarak kullanılmadı. Hz. Peygamber'e ait olduğu gösterilemediği için Derin katmandaki açıklamasıyla kaldı.
- Mâlik'in Muvatta' teklifini reddetmesi kesin olay gibi sunulmadı; Vâkıdî yoluyla geldiği anlatımda belirtiliyor.

**Bu turda eklenen ya da açık kalan kaynak eksikleri:**
- (yok)

**Bu turda özellikle bakılması gerekenler:**
- 3. itirazda eski metin, ihtilafı rahmet sayan görüşü İbn Abdülber'in "kendisi zayıf bulur" diyordu. Eldeki alıntı ise görüşü bir grup ilim ehlinin zayıf bulduğunu, fakihlerin çoğunun da reddettiğini söylüyor; cümle buna göre düzeltildi. Kontrol edilmesi iyi olur.
- 2. itirazda eski "İmamların kendileri de..." genellemesi, elde yalnız Şâfiî'nin sözü olduğu için Şâfiî ile sınırlandı. "Mezhebe uymak delili anlama emeğine güvenmektir" cümlesi önceki taslaktan kalan editör açıklamasıdır, doğrudan bir alıntı değildir.
- Dihlevî'den: Ebû Hanîfe, öğrencileri ve Şâfiî'nin, besmeleyi gizli ya da açık okumayan Medine imamlarının arkasında namaz kıldığı ifadesi (el-İnsâf, s. 109) aslıyla karşılaştırılmalı.

## 8. Mürted öldürülür mü?

Sayfa: `/sorular/murted/` · Dosya: `src/content/konular/murted.md` · Sayfadaki `[KAYNAK GEREKLİ]` işareti: 1

### Kaynaklar, istenen açıdan farklı ne söylüyor?
- Hanefîlerin savaş gerekçesi, savaşmayan erkeğin bırakıldığı anlamına gelmiyor. Dönüşünde direnen erkek yine öldürülür (Serahsî 10/110-111). Savaşamayacak durumdakiler için mezhep içinde iki görüş var.
- Kadın istisnası serbest bırakmak değil. Kâsânî (7/135), Müslüman oluncaya ya da ölünceye kadar hapsedileceğini yazar; Kerhî buna dayak ekler.
- "Hiç Müslüman olmamış ateist mürted değildir" kaynaklarda destekleniyor (İbn Kudâme 9/3). Müslüman ailede doğup sonra inanmayanın durumu ise ayrı tartışılıyor; sayfaya eklendi.
- İbn Teymiyye'nin "yalın / saldırılı dönme" ayrımı, tövbenin cezayı düşürüp düşürmediği hakkında. Yalın dönen de direnirse öldürülür der; ayrım çağdaş görüşe delil gibi sunulmadı.
- Ebû Dâvûd 4353'teki "savaş açarak çıkan" ifadesini Arnaût tek râvinin alışılmadık aktarımı sayıyor. Kesin delil gibi sunulmadı.
- "Hz. Peygamber yalnız dinden döndü diye kimseyi öldürtmedi" sözü tartışmalı. Lehte ve aleyhte rivayetler birlikte verildi.
- İbn Hacer, hadisteki "topluluğu terk eden" ifadesini ayrı şart değil, dinden dönmenin açıklaması sayıyor (12/201).
- Reşîd Rızâ, Kur'an'da öldürme hükmü bulunmadığını yazarken sahih hadisin ve çoğunluğun öldürme yönünde olduğunu kabul ediyor. İki yönü de aktarıldı.
- Çağdaş görüşün "kimseyle savaşmıyorsa ceza sebebi oluşmaz" sonucu, Dârü'l-İftâ metninin açık cümlesi değil, açıklamasından çıkan sonuç. Kartta böyle belirtildi.

### Bulunamayanlar ve kaynağı eksik yerler
- Hz. Ömer'in "onları hapsederdim" rivayetinin (Abdürrezzâk 9/344, no. 19895) sıhhat hükmü. Sayfada [KAYNAK GEREKLİ] yazıyor.
- Din İşleri Yüksek Kurulu'nun resmî kararına ulaşılamadı. Yalnız üye Mustafa Irmaklı'nın kişisel makalesi kullanıldı ve sayfada bu belirtildi.
- Şeltût'un kitabı doğrudan açılmadı. Sözü Mısır Dârü'l-İftâsı'nın 4435 no.lu yazısından aktarıldı ve sayfada belirtildi.
- TDV İslâm Ansiklopedisi, sunnah.com ve Pew 403 verdi, kullanılmadı. Bugün bu cezayı uygulayan ülkelerin sayısı bu yüzden yazılmadı.
- "icma" terimi için açılmış bir tanım kaynağı yok.

### Özellikle bakılması gerekenler
- Sayfanın genel dengesi ve üç itirazın cevapları. İlk itirazda "İki tarafın da cevaplaması gereken bir soru kalır" denerek soru açık bırakıldı.
- "Bazı eski metinler, izinsiz davranan kişiye kısas gerekmediğini söyler" cümlesi. Hemen ardından bunun izin olmadığı ve bugün cinayet sayıldığı yazıyor; kalıp kalmayacağına ilahiyatçı karar vermeli.
- Bakara 256 hakkındaki görüşler: İbn Kesîr, Taberî ve hükmünün kaldırıldığı görüşünün aktarımı.
- İbn Abbas'ın mürted kadın hakkındaki görüşü iki farklı biçimde aktarılıyor (Fethu'l-kadîr 6/72, Fethu'l-Bârî 12/272).
- Nehaî ve Sevrî'nin "sürekli tövbeye çağrılır" sözünün kapsamı. İbn Kudâme "hiç öldürmemek" diye anlar, İbn Hacer tekrar tekrar dönenlerle sınırlar. Nehaî'nin kadın hakkındaki görüşü de aktarımlarda farklı.
- Hadis Türkçeleri sitenin kendi ifadesi; özellikle Buhârî 6922, 6878 ve Ebû Dâvûd 4353.
- Ebû Dâvûd 4353'ün derecesi "belirtilmemiş" bırakıldı, yanına Arnaût'un notu yazıldı.
- Şablondaki sabit "Hikmeti: bu hüküm neyi gözetir?" başlığı bu konuda cezayı savunuyor gibi okunabilir.

### Üslup düzeltmesinden sonra (31.12.2026)
**Yeni özet:** Hiç Müslüman olmamış biri, ateist de olsa başka dinden de olsa, mürted değildir; bu hüküm onunla ilgili değildir. Kur’an dinden dönen için dünyada bir ceza bildirmez ve dinde zorlama olmadığını söyler. Hiç kimse kendi başına ceza veremez. Hanefîlere göre inkârın karşılığı ahirettedir; dünyadaki ceza savaş tehlikesiyle ilgilidir. Eski Ezher şeyhi Şeltût ve Mısır Dârü’l-İftâsı cezayı inanç değiştirmeye değil, savaşa ve ihanete bağlar. Klasik dört mezhep ise dönüp çağrıya rağmen direnen erkek için ölüm hükmü vermiştir; delilleri ve şartları aşağıdadır.

**İstenen vurgudan farklı kalan yerler (kaynak öyle dediği için):**
- SIRA: 'Önce Kim mürted sayılır, sonra Kur'an' istenmişti; sayfada Kur'an ayetleri önce, 'Kim mürted sayılır' hemen ardından geliyor. Şablon (dokunamadığım Konu.astro) ayetleri hep en üstte çiziyor. Ayetleri bölüm içine taşısaydım Kur'an sayfalarındaki ayet notları (özet ve iniş olayı) kaybolurdu. Tam sıra isteniyorsa şablonda küçük bir değişiklik gerekir.
- 'İstisnai' kelimesini kullanmadım. Kaynaklar dört mezhebin hükmünü istisna diye nitelemiyor; desteklediği kadarını yazdım: hüküm şartlara bağlıdır.
- 'Biz seni öldürmek istemiyoruz' tonu sitenin kendi hükmü olarak yazılmadı. Cezayı savaşa ve ihanete bağlayan görüş adlarıyla verildi (Şeltût, Mısır Dârü'l-İftâsı, Irmaklı); Karadâvî ayrı tutuldu, çünkü çoğunluk görüşünü koruyor. Kaynak (İnce) klasik görüşü savunan geniş kesimler olduğunu söylediği için 'bu, bütün âlimlerin görüşü değildir' cümlesi Açıklama'da kaldı.
- Hanefî ilkesi Özet'te öne çıktı, ama Hanefîler direnen erkek için ölüm hükmünü korur. Bu, Özet'in son cümlesinde ('dört mezhep'), Hanefî bölümünün son cümlesinde ve Derin'de açıkça yazıyor; ilke 'Hanefîlere göre ceza yok' anlamına gelecek biçimde sunulmadı.
- 'Hz. Peygamber yalnız dinden döndü diye kimseyi öldürtmedi' kesin bir olgu olarak yazılmadı; İnce'nin tespiti ve Dârü'l-İftâ'nın örnekleri olarak, sahiplerine bağlanarak verildi. Muâz rivayeti buna karşı delil olarak 3. itirazda duruyor; elimde ona cevap veren bir kaynak olmadığı için cevap üretmedim.
- Müslüman ailede doğup inanmadığını söyleyen kişi (hedef okurun muhtemel durumu) için 'bu hüküm seni ilgilendirmez' denmedi. Özet yalnız 'hiç Müslüman olmamış' kişiyi dışarıda tutuyor; Kâsânî'nin bu kişi için ölüm değil hapis öngördüğü tek cümleyle Açıklama'da kaldı.
- Özet'te 'bugün âlimler ve kurumlar' yerine iki ad yazdım (Şeltût, Mısır Dârü'l-İftâsı); sayfadaki kaynaklar daha geniş bir genellemeyi desteklemiyor.

**Bu turda eklenen ya da açık kalan kaynak eksikleri:**
- Derin, 'Hz. Ömer'den gelen farklı bir rivayet': Abdürrezzâk'taki rivayetin sıhhati hakkında bir âlimin hükmü bulunamadı. Eskiden de vardı; Dârü'l-İftâ aynı rivayeti Beyhakî'ye atıfla aktarıyor ama o da sıhhat hükmü vermiyor.

**Bu turda özellikle bakılması gerekenler:**
- Özet'teki 'Kur'an dinden dönen için dünyada bir ceza bildirmez' cümlesi kesin dille yazıldı. Dayanağı Reşîd Rızâ (Menâr 5/266) ve Irmaklı. Karşı not Derin'de: Serahsî, Fetih 16'yı hükmün aslı olarak gösteriyor ve ayetin mürtedler hakkında olduğunun söylendiğini aktarıyor. Bu kesinlik uygun mu?
- Yeni 'Hz. Peygamber döneminde ne oldu?' bölümü: Mısır Dârü'l-İftâsı'na göre Hz. Peygamber Abdullah b. Übey'i ve kendisine ağır sözler söyleyenleri öldürtmedi ve bu sözler söyleyeni kesin olarak dinden çıkarır. Bu, kurumun değerlendirmesi olarak aktarıldı; münafıkların mürted sayılıp sayılmayacağı tartışmaya açık bir çıkarımdır.
- Aynı bölümde İbn Teymiyye'nin listesi (tövbesi kabul edilenler; dönmesine cinayet, mal alma, hakaret ya da iftira ekleyenler) cezanın yalnız dönmek için olmadığına destek olarak kullanıldı. Bu çıkarım Dârü'l-İftâ'nındır; İbn Teymiyye'nin kendi hükmü yalın dönen için de ölümdür. Metinde tek cümleyle belirtildi, ayrıntısı Derin'de.
- 3. itiraz yeniden kuruldu. Muâz rivayeti (Buhârî 6923) için yalnız olgular yazıldı: sahih, çoğunluğun delili, Yemen'de uygulandı, Ebû Dâvûd 4356'ya göre yirmi gece kadar davet edildi. Yeterli ve doğru mu?
- 'Kim mürted sayılır' bölümünde Nahl 106 gösteriliyor; ayet baskı altındakini ayırmakla birlikte gönlünü inkâra açanlar için azaptan söz eder. Bağlam uygun mu?
- Bakara 256'nın açıklamasında yalnız İbn Kesîr, Dârü'l-İftâ ve Şeltût kaldı; Taberî'nin sınırlaması ve Kurtubî'nin aktardığı nesh görüşü Derin'e ve 1. itiraza indi. Bu ayrım yanıltıcı bulunursa tek cümle geri alınabilir.
- 'Bugün böyle bir eylemin adı cinayettir' ve 'Soru sormak dönmek değildir' cümleleri sitenin kendi ifadesidir (eskiden de vardı).
- Görselde kart sırası değişti: Hanefîler ve çağdaş görüş, klasik çoğunluktan önce. 'Klasik çoğunluk' etiketi ve giriş cümlesindeki uyarı duruyor; yine de çoğunluğu geri plana itiyor görünüp görünmediğine bakılmalı.
- Dârü'l-İftâ'dan 'mürtedin öldürülmesi bugün yaşanan hayatta uygulanmamaktadır' cümlesi kurumun kendi ifadesi olarak aktarıldı; bütün ülkeler için bir olgu iddiası olarak okunmamalı. Ülke yasalarına dair veri sayfada yok (Pew açılamamıştı).

## 9. Deve idrarı meselesi nedir?

Sayfa: `/sorular/deve-idrari/` · Dosya: `src/content/konular/deve-idrari.md` · Sayfadaki `[KAYNAK GEREKLİ]` işareti: 0

### Kaynaklar, istenen açıdan farklı ne söylüyor?
- Dünya Sağlık Örgütü'nün uyarısı iki farklı kapsamda geçiyor. Aralık 2025 salgın duyurusu genel olarak 'people should avoid' der; Aralık 2026 bilgi notu aynı uyarıyı ağır hastalık riski yüksek olanlar için yapar. İkisi de ayrı ayrı yazıldı.
- MERS'in idrarla bulaştığı kanıtlanmış değil. Örgüt 'possibly indirectly' der; 2019 tarihli bir araştırma mektubu enfekte develerin idrarında virüs RNA'sı bulamadığını bildirir. Sayfa uyarının ihtiyata dayandığını açıkça söyler.
- 'Yalnız süt içtiler' savunması kaynaklarla uyuşmuyor. Kâsânî, Katâde'nin yalnız sütü zikrettiğini söyler; oysa Buhârî 5686'daki Katâde rivayetinde süt ve idrar birlikte geçer. Bu çelişki Hanefî görüşünde belirtildi.

### Bulunamayanlar ve kaynağı eksik yerler
- Bulunamadı, metne yazılmadı: Diyanet / Din İşleri Yüksek Kurulu'nun bu konudaki bir kararı.
- İbn Sînâ'nın el-Kānûn metni açılamadı; sözü İbn Kayyim'in nakliyle verildi ve bu metinde belirtildi.
- Farag ve ark. 2019 mektubunun tam metni açılamadı; yalnız başlık ve künye sayfasına dayanıldı.

### Özellikle bakılması gerekenler
- Peygamberimizin tıp tavsiyelerinin vahiy olup olmadığı: İbn Haldûn (vahiy değil, âdet) ile İbn Kayyim (vahiyden) karşı karşıya verildi. Birinci itirazın cevabı İbn Haldûn'un görüşüyle başlıyor; denge kontrol edilmeli.
- Hanefî görüşü: Ebû Hanîfe tedavide izin vermez, Ebû Yûsuf tedavi için verir, Muhammed mutlak caiz görür. Reddü'l-muhtâr'da fetvanın ilk ikisinin necislik görüşüne göre olduğu da yazar; sayfaya alınmadı, eklenmesi değerlendirilebilir.
- Ahmed 2677 ('deve idrarında şifa vardır') tartışmalı: Arnaût bu isnadı zayıf, rivayeti hasen li-gayrihî sayar; Elbânî zayıf sayar. Elbânî'nin hükmü Arnaût'un naklinden alındı, kendi eserinden doğrulanmadı.
- Olayın sonundaki ağır ceza (kısas mı, neshedilmiş mi) Derin katmanında kısaca anlatıldı; hassas bir bölüm. Susuz bırakılma tartışmasına ayrıca girilmedi, yalnız hadis metninde geçiyor.
- 'Temiz sayılması sağlığa zararsız olduğunu göstermez', 'hadis bugünün hastasına reçete olmaz' ve 'bu ölçü bizi hekime götürür' cümleleri sitenin çıkarımıdır. Yalnız sonuncusu metinde sitenin yorumu olarak işaretlendi.

### Üslup düzeltmesinden sonra (31.12.2026)
**Yeni özet:** Medine'de hastalanan küçük bir göçebe grup Hz. Peygamber'den süt istedi. O da onları develerin yanına gönderdi; süt ve idrar içmelerini söyledi. Sahih hadise göre iyileştiler. Deve idrarı o çağda bilinen bir ilaçtı. Hadis bir hasta grubunun tedavisini anlatır; herkese içme emri vermez. Bugün ise içilmemeli: Dünya Sağlık Örgütü, MERS virüsü nedeniyle deve idrarından kaçınılmasını istiyor; izlenen kanser hastalarında da yarar görülmedi.

**İstenen vurgudan farklı kalan yerler (kaynak öyle dediği için):**
- Sağlık uyarısı Özet'te bilerek bırakıldı: iyileşme ve ilaç cümleleri uyarısız okunursa bugün de içilebileceği sanılabilir.
- İyileşme yalnız 'hadise göre' diye yazıldı; idrarın iyileştirdiği iddia edilmedi, çünkü kaynaklar neyin iyileştirdiğini göstermiyor.
- 'Bu tavsiye vahiy değil, dönemin âdetiydi' kesin hüküm olarak yazılmadı: bu İbn Haldûn'un görüşü, İbn Kayyim tersini savunuyor.
- 'O kişilere özeldi' görüşü Ebû Hanîfe'ye bağlı bırakıldı; İbnü'l-Münzir bunu reddediyor.

**Bu turda eklenen ya da açık kalan kaynak eksikleri:**
- (yok)

**Bu turda özellikle bakılması gerekenler:**
- Özet'teki 'herkese içme emri vermez' cümlesi hadisin metninden yapılan betimlemedir; doğrudan bir âlim alıntısına dayanmıyor. Uygunluğuna bakılmalı.
- 'Peygamberimizin tıp tavsiyeleri vahiy midir?' konusunda İbn Haldûn ve İbn Kayyim görüşlerinin dengesi kontrol edilmeli.
- Mâlikî ve Hanbelîlerin temiz sayma görüşü ile mezhep ayrılığı artık Özet'te yok, Açıklama ve Derin'de var; bu yerleşim uygun mu?

## 10. Teyemmüm nereden geliyor?

Sayfa: `/sorular/teyemmum/` · Dosya: `src/content/konular/teyemmum.md` · Sayfadaki `[KAYNAK GEREKLİ]` işareti: 0

### Kaynaklar, istenen açıdan farklı ne söylüyor?
- Tarif 'Nisâ 43, Mâide 6, iniş olayı' diyordu. Olayda hangi ayetin indiği tartışmalı: İbn Hacer (Buhârî 4608'e dayanarak) Mâide 6, Kurtubî Nisâ 43 der; İbn Kesîr Nisâ 43'ün önce indiğini savunur; Ebû Bekir İbnü'l-Arabî kararsız kalır. Taraf tutulmadı; özette ve Derin'de belirtildi.
- Olayın kesin yılı veya gazvesi verilmedi. 'Benî Mustalik gazvesi' görüşü, ona yöneltilen itirazlarla birlikte yazıldı.
- Yaygın bilinen 'iki vuruş, dirseğe kadar' hadislerinin senedini İbn Kesîr, Ahmed ve Arnaût zayıf buluyor. Bu açıkça yazıldı; görüşün kıyas ve dil dayanakları da verildi.

### Bulunamayanlar ve kaynağı eksik yerler
- (yok)

### Özellikle bakılması gerekenler
- Nisâ 43 / Mâide 6 iniş sırası tartışmasının anlatımı.
- Mâlikî görüş: el-Kâfî iki vuruş ve dirseği tarif eder, tek vuruşu yeterli sayar, bilekte kalmada mezhep içi ihtilaf verir. İbn Rüşd Mâlik'ten 'farz eller, dirsek müstehap' görüşünü nakleder. Görselde bilek-dirsek arası bu yüzden çizgili gösterildi. İbn Kudâme Mâlik'i tek vuruş diyenler arasında sayıyor.
- Mezhep görüşleri tek birer temel metne (el-Hidâye, Minhâc, el-Kâfî, el-Muğnî) dayanıyor; bugünkü fetvaya esas görüşle karşılaştırılmalı.
- Niyet adımında Hanefî için 'Farz', diğer üçü için 'Gerekli' yazıldı; terim tercihi gözden geçirilmeli.
- Hadis Türkçeleri benim anlam aktarımım. 4608 ve Ebû Dâvûd 334'te geçen ayet parçaları meal yazmamak için yalnız anlamıyla anıldı. 336 ve 338'de parantez içi ekler başka rivayetlerden geliyor.
- Ebû Dâvûd 337'deki sert ifade ('Allah da onların canını alsın') harfî çevrildi.
- Hz. Ömer ve İbn Mes'ûd'un cünübün teyemmümünü kabul etmediği bilgisi sayfada yer alıyor.
- İtiraz cevabındaki 'Mümin burada emre güvendiği için uyar' ve 'Dirseğe kadar mesh eden, elleri farz sayan görüşü de yerine getirmiş olur' cümleleri editör ifadesidir, doğrudan atfı yok.
- Kurtubî'nin aktardığı Abdurrahman b. Avf iniş görüşü için baktığım sayfada sened yoktu; bu metinde belirtildi.

### Üslup düzeltmesinden sonra (31.12.2026)
**Yeni özet:** Teyemmümün kaynağı Kur'an'dır: Nisâ 43 ve Mâide 6, su bulunamadığında temiz toprağa yönelip yüzü ve elleri mesh etmeyi (el gezdirmeyi) bildirir. Mâide 6 amacı da söyler: Allah kullarına darlık değil, temizlik ve nimet diler. Su yoksa namaz bırakılmaz, yolu değişir. Teyemmüm ayeti, Hz. Âişe'nin kaybolan gerdanlığı aranırken susuz kalınan bir yolculukta indi (Buhârî 334). Nasıl yapılacağını Hz. Peygamber uygulayarak öğretti; ümmet caiz olduğunda birleşti.

**İstenen vurgudan farklı kalan yerler (kaynak öyle dediği için):**
- “Neden toprak?” sorusuna kaynaklarda kesin bir gerekçe yok. Râzî bunu saf kulluk ya da hikmeti bilinmeyen bir emir sayar, İbn Kayyim yalnız hikmet yorumu yapar. Bu yüzden Özet'te kesin bir gerekçe verilmedi; bu durum 1. itirazın sonunda tek cümleyle yazılı.
- İtiraz 2'de rivayetin kurgu olmadığı kesin dille söylenmedi, çünkü sayfadaki kaynaklar bunu ispatlamıyor. Metin rivayetin içeriğini gösteriyor, asıl soruyu peygamberliğin delilleri konusuna bırakıyor.

**Bu turda eklenen ya da açık kalan kaynak eksikleri:**
- (yok)

**Bu turda özellikle bakılması gerekenler:**
- Özet'te “ümmet caiz olduğunda birleşti” deniyor (İbn Kudâme'nin genel icmâ ifadesi). Hz. Ömer ve İbn Mes‘ûd'un teyemmümün gusül yerine geçmesi hakkındaki farklı görüşü Özet'te yok, “Görüşler” kısmında duruyor. Bu yeterli mi?
- Özet, “teyemmüm ayeti”nin hangisi olduğunun ihtilaflı olduğunu söylemiyor; bu bilgi Nisâ 43'ün iniş notunda ve Derin bölümünde.
- Özet'teki “Su yoksa namaz bırakılmaz, yolu değişir” cümlesi Hikmet bölümündeki Buhârî 335'e dayanıyor. Özet'te yanında atıf yok.

## 11. Oruç neden farz?

Sayfa: `/sorular/oruc/` · Dosya: `src/content/konular/oruc.md` · Sayfadaki `[KAYNAK GEREKLİ]` işareti: 0

### Kaynaklar, istenen açıdan farklı ne söylüyor?
- “Hükmün gelişimi” çoğunluğun anlatımıdır, tek görüş değildir. İbn Abbas (Buhârî 4505) fidye cümlesinin neshedilmediğini, yaşlılar hakkında olduğunu söyler. Hem görselin altında hem Derin'de yazıldı.
- “Önce ayda üç gün oruç farzdı, sonra ramazan geldi” anlatısı yaygındır, ama Taberî bunu destekleyen kesin bir haber bulunmadığını söyler. Metinde “tartışmalı” diye geçer.
- Bakara 186 hüküm getirmez (dua ayeti); görselde ayrı aşama yapılmadı, Açıklama'da “araya giren yakınlık” olarak anlatıldı.
- Sağlık faydası hikmet olarak sunulmadı: Araştırma kilo ve yağ azalmasının geçici olduğunu, diyabetlilerde ise ağır kan şekeri düşmesinin ramazanda arttığını gösteriyor.

### Bulunamayanlar ve kaynağı eksik yerler
- Aşamalar arasında ne kadar süre geçtiği ve ramazandan önce hasta/yaşlı için hüküm olup olmadığı bulunamadı; metinde ve görselde “bulamadık” diye açıkça yazıldı.
- TDV İslâm Ansiklopedisi 403 döndürdü, kullanılmadı. Farz kılınma tarihi (hicretten bir buçuk yıl sonra, şâban) yalnız ed-Dürrü'l-muhtâr/İbn Âbidîn'e dayanıyor.

### Özellikle bakılması gerekenler
- Bakara 184'te nesih mi tahsis mi: Taberî, İbn Abbas ve Kurtubî'nin uzlaştırması doğru aktarıldı mı?
- Ebû Dâvûd 507 (Muâz rivayeti): Arnaût senedi zayıf, hadisi benzer rivayetle sahih sayıyor. Kartta “sahih” derecesi bu notla verildi; derece yerinde mi?
- Birinci itirazda Râzî'nin, el-Esamm'ın görüşünü “zayıf değil” saydığı yazıldı (c. 5, s. 249). Râzî çoğunluğun başka görüşte olduğunu da belirtir.
- Kurtubî'nin hasta hakkındaki sözü (“zararla tutabilenin tutmaması daha iyidir”) ile diğer mezheplerin ölçüleri aynı değildir; sayfada ayrıntıya girilmedi.
- Gebe ve emziren için dört mezhep görüşü ile İbn Ömer/İbn Abbas'ın “yalnız fidye” görüşü. Mâlikî görüş İbn Abdülber ve İbn Rüşd'den verildi.
- Buhârî 1946 çevirisindeki “(bu hâliyle)” ayracı bizim eklememizdir.
- Buhârî 4508'deki “kendilerine yenik düşme” ifadesi yumuşatılmış anlam aktarımıdır. Hz. Ömer'in adının geçtiği rivayetler sayfaya alınmadı.
- Kays b. Sırma'nın adı rivayetlerde farklı geçiyor; not olarak yazıldı.

### Üslup düzeltmesinden sonra (31.12.2026)
**Yeni özet:** Çünkü Kur'an orucu açıkça emreder ve amacını da söyler: takva, yani Allah bilinciyle kendini tutabilmek. Hz. Peygamber onu İslam'ın beş esası arasında sayar; farz olduğunda Müslümanlar görüş birliği içindedir. Aynı ayetler Allah'ın kolaylık istediğini de bildirir: Hasta ve yolcu orucu erteler, gücü yetmeyen yaşlı tutmaz. Oruç gündüze aittir; geceleri yemek, içmek ve eşle birliktelik serbesttir.

**İstenen vurgudan farklı kalan yerler (kaynak öyle dediği için):**
- Fidye itirazında Râzî'nin karşı görüşü zayıf bulmadığı bilgisi cevapta kaldı; artık başta değil, sona doğru geçiyor. Silinseydi itiraz olduğundan zayıf görünürdü.
- "Oruç sağlıklıdır" vurgusu yapılmadı: eldeki çalışma yalnız kilo ve vücut yapısını inceliyor, diyabet araştırması ise gerçek risk gösteriyor. Bu risk bilgisi ve "doktorunla konuş" uyarısı bilerek korundu.
- Râzî'nin "hiçbir ümmet oruçsuz kalmadı" sözü kesin yargı olarak değil, "yer verdiği bir açıklamaya göre" diye yazıldı; çünkü eldeki alıntı bunun Râzî'nin kendi tercihi olduğunu göstermiyor.

**Bu turda eklenen ya da açık kalan kaynak eksikleri:**
- (yok)

**Bu turda özellikle bakılması gerekenler:**
- Râzî c. 5, s. 239'daki "Âdem'den beri hiçbir ümmet oruçsuz bırakılmadı" sözü Râzî'nin kendi görüşü mü, aktardığı bir görüş mü? Sayfanın bağlamından kontrol edilmeli.
- İbn Kudâme'nin c. 3, s. 151'deki sözü yoksul doyurmaya da gücü yetmeyen hakkındadır. "Oruç kimseyi gücünün üstünde zorlamaz" cümlesi ona ve Kurtubî'nin hasta hükmüne dayanan bir genellemedir; ifadenin uygunluğuna bakılmalı.

## 12. Mirasta paylar neden farklı?

Sayfa: `/sorular/miras/` · Dosya: `src/content/konular/miras.md` · Sayfadaki `[KAYNAK GEREKLİ]` işareti: 0

### Kaynaklar, istenen açıdan farklı ne söylüyor?
- Ayet, farkın gerekçesi olarak nafakayı anmıyor; bu âlimlerin hikmet açıklamasıdır ve metinde açıkça böyle yazıldı.
- 'Kadın 30'dan çok durumda eşit ya da fazla, yalnız 4'te az alır' sayımı Salâhuddin Sultan'a ait; yalnız IslamOnline aktarımından görüldü, asıl çalışma görülmedi. Sayfa durum sayısının sıklık olmadığını, aynı derecedeki oğul-kız ve karı-kocada oranın 2:1 olduğunu söylüyor.
- Kadının fazla aldığı örneklerin çoğu farklı yakınlık derecelerini karşılaştırıyor (kız ile amca gibi); bu da yazıldı.
- Câbir hadisinin (Buhârî 4577) Nisâ 11'in iniş sebebi olmasına İbn Kesîr itiraz ediyor, Nisâ 176'ya daha uygun buluyor.
- Avl çözümü ayette yok, sahâbe içtihadıdır; açıkça yazıldı.
- Kullanıcının notu 'kadının erkekle eşit veya fazla aldığı' yerinde kesikti; o yönde tamamlandı. İstenen ayetlere Nisâ 7 eklendi.

### Bulunamayanlar ve kaynağı eksik yerler
- (yok)

### Özellikle bakılması gerekenler
- Görseldeki dokuz paylaşım ve özellikle koca-anne-baba örneği: çoğunluk ile İbn Abbas görüşü ve İbn Kudâme'nin 'icma olmasaydı delil İbn Abbas'la olurdu' anlamındaki sözü.
- Avl anlatımı ve İbn Abbas'ın karşı görüşü.
- Red ve müşterike (öz kardeşlerin ana bir kardeşlere ortak olması) hakkındaki dört mezhep özeti; Şâfiîlerde sonraki âlimlerin fetvası.
- 'Mirasçılar rızayla diledikleri gibi, dolayısıyla eşit de bölüşebilir': ilk kısım Diyanet'in 6 Aralık 2024 hutbesinden, 'eşit de' çıkarımı bize ait.
- 'Fıkıhta yük hâlâ erkekte' cevabı ve bu cevabın sınırının yazılış biçimi.
- 'Savunmayacağımız gerekçeler' bölümü: Râzî'nin kadının aklı ve malı kullanması hakkındaki sözlerine mesafe konuyor.
- Bağışta eşitlik (Din İşleri Yüksek Kurulu) ile İbn Kudâme'nin 2:1 tercihi yan yana verildi.
- Tirmizî 2092 yalnız İbn Akîl yoluyla geliyor; Tirmizî hasen-sahih diyor, Arnaût isnadı hasen sayılmaya elverişli buluyor. Ebû Dâvûd 2891'deki isim hatası notta belirtildi.
- Hadislerin Türkçesi sitenin kendi ifadesidir; Arapçasıyla karşılaştırılmalı.
- Elmalılı alıntılarında OCR bozuklukları elle düzeltildi; basılı nüshayla karşılaştırılmalı.
- Ahmed 14798, Müslim 1623 ve İbn Mâce 2720 numaraları ikinci elden (Arnaût notu ve Diyanet sayfası).
- Tunus 2018 tasarısı ve Türk Medenî Kanunu ile dinî payların farkı anlatılıyor; üslup kontrol edilmeli.

### Üslup düzeltmesinden sonra (31.12.2026)
**Yeni özet:** Câhiliye düzeninde mirası yetişkin erkekler alırdı; Kur’an kadına da kız çocuğuna da kesin pay verdi. Payı yalnız cinsiyet belirlemez; yakınlık ve kuşak da belirler: anne babayla eşit, kız amcasından fazla alabilir. Oğul ise kızın iki katını alır. Müfessirler bunu en çok geçim yüküyle açıklar: evin geçimi ve mehir erkeğin borcudur, kadının malı kendisinde kalır.

**İstenen vurgudan farklı kalan yerler (kaynak öyle dediği için):**
- Oğul-kız oranı (ikiye bir) Özet'te açıkça kaldı; ayetin kendi hükmü olduğu için yumuşatılmadı.
- Geçim yükü ayetin gerekçesi olarak değil, müfessirlerin açıklaması olarak yazıldı; Nisâ 11 nafakayı anmıyor.
- “Kadının eşit ya da fazla aldığı otuzdan çok durum” sayımı ana delil yapılmadı; durum saymak sıklık ölçmez. Yalnız itiraz bölümünde duruyor.
- Mısır'daki yüzde 95,5 oranı ikinci elden olduğu için anlatımda da “bir hukuk dergisinin aktardığı araştırmaya göre” kaydıyla bırakıldı.

**Bu turda eklenen ya da açık kalan kaynak eksikleri:**
- (yok)

**Bu turda özellikle bakılması gerekenler:**
- Birinci itirazın cevabı: “hikmetin bir olayda görünmemesi hükmü kaldırmaz” cümlesi önceki taslaktan geliyor ve doğrudan bir usul eserine atıflı değil; kontrol edilmeli.
- “Kadın katkı yapıyorsa kendi rızasıyla yapıyordur” cümlesi de önceki taslaktan; atıf yalnız zengin eşin nafakasını gösteriyor.
- “Bugün pek çok kadının derdi payın yarım olması değil, hiç gelmemesidir” cümlesi önceki taslaktan; dayanağı yalnız Mısır oranı ve Diyanet hutbesi.
- Özet'teki “kız amcasından fazla alabilir” örneği Tirmizî 2092'ye (hasen-sahih) dayanıyor.

## 13. Kur'an'ın Tevrat ve İncil'den farkı ne?

Sayfa: `/sorular/kuranin-korunmasi/` · Dosya: `src/content/konular/kuranin-korunmasi.md` · Sayfadaki `[KAYNAK GEREKLİ]` işareti: 0

### Kaynaklar, istenen açıdan farklı ne söylüyor?
- Birmingham tarihi doğrulandı: %95,4 olasılıkla 568-645. Parşömen yalnız iki yapraktır, 18-20. surelerden bölümler içerir. Üniversite, sonucun hayvanın ölüm tarihini verdiğini ve mürekkebin tarihlenmediğini ayrıca belirtiyor; sayfaya yazıldı.
- “Tevrat ve İncil tamamen bozuldu, Kur'an'da tek harf fark yok” gibi bir karşıtlık kaynaklarla uyuşmuyor, kullanılmadı. İbn Hacer tahrif konusunda dört görüş sayar ve “hepsi değişti” görüşünü aşırı bulur. Kumran tomarlarının birçoğu da bin yıl sonraki İbranice metne çok yakındır.
- Hz. Osman'ın mushafları arasında bazı farklar bulunduğu TDV'de geçiyor. San'a alt metni de Sadeghi-Bergmann'a göre Osmanî metin geleneğinden değil. İkisi de açıkça yazıldı.
- Karbon sonuçları tartışmalı: Shoemaker aynı yaprak için birbirinden çok uzak laboratuvar sonuçları aktarıyor. Karşı açıklamayla birlikte itiraz olarak verildi.
- Râzî, ekleme yapıldığını savunana karşı Hicr 9'u delil getirmeyi döngüsel ve zayıf bulur. Bu yüzden ayet tarihî delil gibi değil, inanç dayanağı olarak sunuldu.

### Bulunamayanlar ve kaynağı eksik yerler
- (yok)

### Özellikle bakılması gerekenler
- Tahrifin kapsamı: İbn Hacer'in saydığı dört görüşün ve İbn Teymiyye'ye nispet edilen görüşün (İbn Hacer aktarımı) sunumu.
- İbn Abbas'a nispet edilen iki söz birbirine ters: Buhârî 7523 ve “kimse lafzı yok edemez” cümlesi. İbn Hacer ikincisinin Buhârî'nin kendi sözü olabileceğini söyler.
- “Hepsi uydurma demek İslamî bir ölçü değildir” cümlesi ve Mâide 47 itirazına verilen cevap.
- Yedi harf ve kıraat farklarının kısa anlatımı; “hiçbir nüshada tek harf fark yoktur demek doğru olmaz” cümlesi.
- İbn Mes'ûd'un tavrı yalnız TDV özetine dayanıyor; birincil rivayetler ayrıca açılmadı.
- Nakledilen iki şahit rivayetlerinin bir kısmı kopuk senetli; sayfada belirtildi.
- Hz. Ali'nin Hz. Osman'ı onayladığı rivayetin “sahih senet” hükmü Süyûtî'ye aittir.
- Görselde Hz. İsa ve Hz. Musa için verilen yıllar Britannica'dandır. “MS 30” ansiklopedinin vefat yılıdır; satırda vefattan söz edilmedi, “dönemi” dendi.

### Üslup düzeltmesinden sonra (31.12.2026)
**Yeni özet:** Kur'an, Hz. Peygamber hayattayken ezberlendi ve yazıldı; vefatından sonraki yirmi yıl içinde tek metin olarak çoğaltıldı. Bunun izi elimizde: Parşömeni karbon-14 ile 7. yüzyıla tarihlenen Kur'an sayfaları ve hicrî 1.–2. yüzyıla tarihlenen, metnin neredeyse tamamını içeren nüshalar bugün dünyanın kütüphane ve müzelerinde duruyor. Bugünkü İnciller ise Hz. İsa'dan sonra başkalarınca yazıldı. İbranice Kutsal Kitap'ın bugüne ulaşan en eski tam nüshası MS 1010 tarihlidir. Müslümanlar Tevrat ve İncil'in aslının da Allah'tan geldiğine inanır.

**İstenen vurgudan farklı kalan yerler (kaynak öyle dediği için):**
- İstenen: "hicrî ilk yüzyıla tarihlenen, bazıları metnin tamamına yakınını içeren nüshalar". Kaynaklar bunu bu hâliyle desteklemiyor: tama yakın nüshaların (Topkapı H.S. 44/32, TİEM 457, Kahire, Topkapı Medine) hiçbiri karbonla tarihlenmemiş. Corpus Coranicum bunları 8. yüzyıla / 700-800'e koyuyor; Altıkulaç'ın aktarılan görüşü hicrî 1. yüzyılın ikinci yarısı ya da 2. yüzyılın ilk yarısı. Yazdığım: karbon-14 ile 7. yüzyıla tarihlenen sayfalar VE hicrî 1.-2. yüzyıla tarihlenen neredeyse tam nüshalar. "Kime göre" bilgisi Açıklama'da ve Derin'de duruyor.
- İstenen: yüzlerce nüsha. JSON'da doğrulanan sayılar: Marx-Jocham'a göre yalnız Avrupa koleksiyonlarında 2000'den fazla varak; Islamic Awareness'in kendi sayımıyla elli yazma. "Yüzlerce nüsha" ifadesini kullanmadım; bu iki sayıyı kaynağıyla verdim.
- İstenen: "hangi tarihî metinde böyle bir nüsha örneği var" yönünde üstünlük vurgusu. Böyle bir cümleyi yalnız Islamic Awareness (Müslüman savunma sitesi) kuruyor; bağımsız karşılaştırmalı çalışma bulunamadı. Açıklama'da üstünlük cümlesi kurmadım, tarihleri yan yana koydum; sitenin cümlesini Derin'de adıyla ve niteliğiyle aktardım.
- Karşılaştırmada veri iki yerde Kur'an lehine değil, gizlemedim. Birincisi: el yazması SAYISINDA Yeni Ahit çok önde (Yunanca beş binlerde, Latince on bin dolayı). İkincisi: Yeni Ahit'in en eski küçük parçası yazılışından çok uzak değil; bu yüzden "öteki metinlerde yüzyıllar" genellemesini Yeni Ahit için yapmadım, tam nüshalar için "iki üç yüzyıl" yazdım. Kur'an'ın farkını süreyle ve metnin tekdüzeliğiyle ifade ettim.
- Platon, Herodotos ve Tacitus karşılaştırmaya alınmadı: bu nüshaların "en eski" olduğu açılan sayfalardan doğrulanamamıştı. Rigveda yalnız Derin'de, sözlü aktarım örneği olarak geçiyor (1464, o koleksiyondaki en eski tarihli nüsha).
- Topkapı ve TİEM mushaflarının Hz. Osman'ın kendi nüshası olduğu kaynaklarca kabul edilmiyor (Müneccid, Altıkulaç, Corpus Coranicum). Bunu yazdım; hemen ardından kaynaklı olumlu bilgi geliyor: ondan çoğaltılmış olabilirler ve Altıkulaç'a göre basit kâtip hataları dışında bugünkü mushafla örtüşüyorlar.
- San'a palimpsesti "bugünkü metinle aynı" örneği olarak sunulmadı: Marx-Jocham alt metinde kayda değer farklar olduğunu söylüyor. Görselde ve Derin'de bu belirtildi, itiraz ve cevabı yerinde kaldı.
- "%100 kesin" türü bir ifade kaynaklardan çıkmıyor. Sinai'nin dili "varsayılan görüş" ve "yüksek ihtimal"; metinde de öyle. Vefattan sonraki ilk on yıl için çekincesi Derin'de.
- Açıklama katmanı şablon gereği hâlâ iki ayet kutusuyla (Hicr 9, Mâide 48) açılıyor; en güçlü tarihî delil ancak "Delil" adımlarının başında gelebildi. Sırayı değiştirmek ortak şablonu ya da ayetlerin bölümlere taşınmasını gerektirir; dokunmadım.

**Bu turda eklenen ya da açık kalan kaynak eksikleri:**
- (yok)

**Bu turda özellikle bakılması gerekenler:**
- Islamic Awareness Müslüman savunma amaçlı bir site. Yüzde hesapları (%22, %26, %41, %86, %87, %90'dan fazla, %96) ve Meşhed, DAM 01-29.1, DAM 01-25.1, Kayrevan, Chester Beatty karbon sonuçları yalnız onun aktarımıyla kayıtlı. Metinde her yerde "Islamic Awareness'in aktardığına göre / hesabına göre" diye geçiyor; birincil yayınlar açılmadı.
- Altıkulaç'ın görüşleri ikinci elden (Hikem 4/1 kitap incelemesi, IQSA blog yazısı, Islamic Awareness); kitabın kendisi açılamadı. Hikem incelemesi Kahire Mushafı için "hicrî I. asrın ilk yarısı" diyor, öteki aktarımlar "ikinci yarısı"; çelişki Derin'de yazılı.
- Marx-Jocham'ın "2000'den fazla varak" sayısı için "erken parçalar" nitelemesi alıntının kendisinde değil, araştırma kaydının notunda (dipnot 61: yaklaşık MS 750'ye kadar). PDF'ten doğrulanmalı.
- Leningrad Kodeksi için açılan kaynak (USC) 1010 diyor; yaygın anlatımda 1008/1009 geçer. Özet'te ve görselde 1010 yazıyor.
- Karbon aralıkları iki kalibrasyonla dolaşıyor. Açıklama'da üniversitelerin duyurduğu rakamlar (Birmingham 568-645, Tübingen 649-675), Berlin 4313 için Corpus Coranicum'un rakamı (605-651) var; Derin'de Corpus Coranicum'un yeni hesabı (578-646, 648-674) açıklanıyor.
- Karşılaştırma bölümündeki süre cümleleri ("yüzyıllar, çoğunda bin yılı aşkın", Yeni Ahit için "iki üç yüzyıl", Kur'an için "on yıllar") kaynak cümlesi değil, kaynaklı tarihlerden yapılan hesap. İlyada'nın 1200 yılı ve İbranice Kutsal Kitap'ın "bin yılı hayli aşar" ifadesi ise kaynağın kendi sözü.
- "Beş ayrı delil, tek sonuç" çerçevesi sayfanın kendi sentezi; her kalemi ayrı ayrı kaynaklı, ama "beş yol aynı yere çıkar" cümlesini bir kaynak bu biçimde söylemiyor.
- Avesta için "eski İran dini Mazdeizm'in kutsal kitabı" tanımı Encyclopaedia Iranica maddesindeki ifadelerden derlendi; ayrıca bir sözlük kaynağına dayanmıyor.
- Sinai makalelerinin alıntıları yayıncıdan değil, bir üniversite ders sitesindeki kopyadan okundu ve atıf adresi o kopyayı gösteriyor. Sayfa numaraları o kopyaya göre. Adresin DOI ile değiştirilip değiştirilmeyeceğine site sahibi karar vermeli.
- Corpus Coranicum atıflarının adresi API kaydı (ham veri sayfası); alıntı orada görünüyor ama okur için uygun değil. Araştırma notlarında okur sayfası adresleri de var, istenirse onlara çevrilebilir.
- Şema alıntı dili olarak yalnız ar/tr/en tanıyor; Almanca (Corpus Coranicum, WiBiLex) alıntılar "en" diye işaretlendi. Görünümü etkilemiyor, ama ortak şemaya "de" eklenmesi gerekebilir.
- CSNTM'nin (Yeni Ahit el yazmaları merkezi) "anlamlı farklar son derece nadir" sözü karşı tarafın kabulü olarak kullanıldı. Yazarı Kur'an uzmanı değil; aynı yazı bunu Hz. Osman'ın imhasına bağlıyor ve bu da metinde yazılı.
- Râzî'nin Hicr 9'daki iki görüşü ayet kutusundan Derin'deki tefsir özetine taşındı; ifadenin yerinde durduğu kontrol edilmeli.

## 14. İslam 2035'te en kalabalık din mi olacak?

Sayfa: `/sorular/musluman-nufusu/` · Dosya: `src/content/konular/musluman-nufusu.md` · Sayfadaki `[KAYNAK GEREKLİ]` işareti: 0

### Kaynaklar, istenen açıdan farklı ne söylüyor?
- Verilen 2,57 / 2,52 milyar rakamı doğru: Pew raporunun PDF'inde, s. 6'daki grafikte aynen yazıyor. Ancak bunlar bugünün değil, 2035'in projeksiyonu. 2020 tahmini 2,02 milyar Müslüman ve 2,27 milyar Hristiyan. Sayfa bunu açıkça ayırıyor.
- "Ana etken doğurganlık" büyük ölçüde doğru, ama kaynak daha ayrıntılı. Pew iki etken sayıyor: genç nüfus ve yüksek doğurganlık. Aynı ülkedeki dinlerin doğurganlığı eşit olsaydı bile Müslümanlar 2040'ta, yalnız beş yıl geç, öne geçerdi. Metin buna göre yazıldı.
- Rapora göre din değiştirmenin Müslüman nüfusa net etkisi 2020-2070 arasında eksi 7,7 milyon. "İnsanlar Müslüman olduğu için birinci oluyor" izlenimi verilmedi, tersi açıkça yazıldı.
- Pew'in 2015 raporu eşitliği 2070 civarında bekliyordu. Projeksiyonun değişebildiğini göstermek için eklendi. Pew iki raporun doğrudan karşılaştırılamayacağını söylüyor; bu da yazıldı.
- Konuda fıkhî hüküm olmadığı için şablonun hikmetler alanı kullanılmadı, çünkü sabit başlığı "bu hüküm neyi gözetir?". Delil bölümü "Delil: bu sonuca nasıl varılıyor?" oldu, hikmet ise "Hikmet: bu sayıya nasıl bakmalı?" adıyla ayrı bir bölüm.

### Bulunamayanlar ve kaynağı eksik yerler
- 2035 için dünya nüfusundaki yüzde paylar raporda verilmiyor; sayfaya yazılmadı.

### Özellikle bakılması gerekenler
- En'âm 116: Taberî ayeti, o dönemde müşriklerin kendi putları için kestiklerini yemeye çağırması bağlamında açıklar. "Bir görüşün değeri taraftar sayısıyla değil deliliyle ölçülür" çıkarımı sayfanın kendi yorumudur; uygunluğuna bakılmalı.
- Müslim 220: "Sayı ölçü olsaydı o peygamberin haksız olması gerekirdi" cümlesi bizim çıkarımımızdır, bir şârihten alınmadı. Hadisin yalnız baş tarafı verildi.
- Ebû Dâvûd 4297 (sel köpüğü): Arnaût "hasen hadis, bu senedi zayıf" diyor. Sevbân'ın kendi sözü olarak aktarıldığı rivayetler de var; notta yazıldı.
- Ebû Dâvûd 2050: Arnaût yalnız "senedi güçlü" dediği için derece "belirtilmemiş" bırakıldı. Hadiste çocuğu olmayan kadınla evlenmenin uygun görülmemesi geçiyor; çocuğu olmayan okurlar için hassas, bir açıklama gerekebilir.
- Huneyn: On iki bin sayısı "rivayete göre" diye verildi. "Sayımız azlıktan yenilmez" sözünün kime ait olduğu kaynaklarda ihtilaflı; sayfada bu söze yer verilmedi.
- "Çok olacağız, peki nasıl insanlar olacağız?" cümlesi sitenin kendi vaaz tonundaki yorumudur.

### Üslup düzeltmesinden sonra (31.12.2026)
**Yeni özet:** Evet. Pew Araştırma Merkezi'nin Kasım 2026 projeksiyonuna göre Müslümanlar 2035'e kadar dünyanın en kalabalık dinî topluluğu olacak: 2,57 milyar Müslüman, 2,52 milyar Hristiyan. Büyümenin kaynağı doğumlar ve genç nüfus. Rapora göre Müslüman yetiştirilenlerin %99'u da yetişkinken kendini Müslüman saymaya devam ediyor. Kur'an ise insanı kalabalığa değil, hakikate uymaya çağırır.

**İstenen vurgudan farklı kalan yerler (kaynak öyle dediği için):**
- Özet'te "projeksiyonuna göre" ifadesi bırakıldı; o olmadan gelecek hakkındaki cümle kesin bilgi gibi okunur ve yanlış olurdu.
- Kaynak, büyümeyi İslam'a geçişlerle açıklamıyor: din değiştirmenin net etkisi eksi 7,7 milyon. Bu yüzden Özet'te büyümenin kaynağı doğumlar ve genç nüfus olarak yazıldı; net kayıp ilk itirazın cevabında açıkça duruyor.
- %99 oranı Pew'in anketlere dayalı tahminidir. Güvenilir veri olmayan yerlerde çıkış olmadığının varsayıldığı notu ilk itirazın sonunda duruyor, Özet'te yok.

**Bu turda eklenen ya da açık kalan kaynak eksikleri:**
- (yok)

**Bu turda özellikle bakılması gerekenler:**
- "Kur'an insanı kalabalığa değil, hakikate uymaya çağırır" cümlesi Taberî'nin 6:116 tefsirine dayanan bir özetlemedir; ifade uygun mu bakılmalı.
- "Tek başına kalmak, onu peygamber olmaktan çıkarmamıştır" cümlesi Müslim 220 hadisinden sitenin çıkarımıdır, bir şerhten alınmadı.
- Ebû Dâvûd 2050 için "çokluğa sevinmeyi öğretiyor" ifadesi sitenin yorumudur; bir şerhle desteklenmesi iyi olur.

## 15. Kur'an'daki kelime sayıları: hangisi tutuyor?

Sayfa: `/sorular/kelime-sayilari/` · Dosya: `src/content/konular/kelime-sayilari.md` · Sayfadaki `[KAYNAK GEREKLİ]` işareti: 0

### Kaynaklar, istenen açıdan farklı ne söylüyor?
- Verilen ön sayımın hepsi doğrulandı: erkek 24, kadın 24, ay 12, gün 445, gündüz 57, gece 92.
- Ön bilgide olmayan bulgu: 'kadın 24' sayısının 13'ü zamir ekli biçim ('karısı', 'karım' gibi). Günü 365 yapan kural bu ekleri dışarıda bırakır; aynı kuralla kadın 11 olur. Sayfanın ana argümanı bu tutarsızlık.
- 365 tamamen uydurma değil: 'zamir eki almamış tekil, yevmeizin hariç' kuralı tam 365 veriyor. İkil ve çoğullar da iddia edildiği gibi 30. Sayfada açıkça teslim edildi.
- Kullanıcının listesine dört kelime eklendi: melek/şeytan ve dünya/âhiret. Bunlar iddiaların en iyi tutan örnekleri; yalnız tutmayanları göstermek adil olmazdı.
- Hüküm konusu olmadığı için 'Hikmet' alanı boş bırakıldı (şablon başlığı 'bu hüküm neyi gözetir?' uymuyor). Yerine 'Neden bu kadar titiz olalım?' bölümü var; delil ayrı başlıkta.

### Bulunamayanlar ve kaynağı eksik yerler
- İkinci elden bilgiler (sayfada belirtildi): Abdürrezzâk Nevfel'in kitabı açılamadı, görüşü Gânim Kaddûrî'nin makalesinden; Fehd er-Rûmî ve Eşref Katane'nin eleştirileri İslamQA'daki alıntıdan.
- TDV İslâm Ansiklopedisi'nin i'câz maddesi açılamadı (site 403 verdi); kullanılmadı.
- Diyanet'in kelime sayılarıyla ilgili resmî bir görüşü tek bir aramada bulunamadı; sayfada böyle bir iddia yok.

### Özellikle bakılması gerekenler
- Sonuç cümlesinin tonu: 'kesin bir mucize delili olarak sunulmamalı'. Sayı uyumunu delil sayanların görüşü (Nevfel, kısmen Gânim Kaddûrî) de sayfada var; denge uygun mu?
- Bakara 239 ve Hac 27'deki 'ricâl', 'yaya' anlamıyla ayrıldı (Kurtubî 3/223, 12/38). Kurtubî 'râcil veya racül'ün çoğulu diyor; ayırma kararı bizim.
- Enfâl 42'deki 'dünyâ' (vadinin yakın yamacı) ve Sâd 7'deki 'âhire' (son din) 115'er sayısının içinde. Anlama göre ayıklama yapılmadı, yalnız not düşüldü. Sâd 7 için Kurtubî başka yorumlar da aktarıyor.
- Kurtubî'nin on i'câz yönünün onuncusu 'tenâsüb' (uyum); sayfa bunu genel bir ilke diye yorumluyor ve sayı eşitliğinden söz etmediğini söylüyor.
- '365 bu takvimin yılı değildir' çıkarımı Kurtubî'nin 'Arap ayları otuzu aşmaz' sözünden bizim hesabımız (en çok 360).
- Sayılar yalnız Hafs rivayetine dayanan Tanzil yazımı üzerinden; diğer kıraatler incelenmedi, sayfada bu sınır yazılı değil.

### Üslup düzeltmesinden sonra (31.12.2026)
**Yeni özet:** Evet, bu sayılar metinde var. “Gün” ek almamış tekil hâliyle tam 365, “ay” tekil olarak 12 kez geçer. Tekil “erkek” ve “kadın” 24'er, “dünya” ve “âhiret” 115'er kezdir. “Melek” ve “şeytan” bütün biçimleriyle 88'er kez geçer. Kural değişince sayı da değişir: “gün”ün bütün tekilleri 445 eder. Her çift de eşit değildir: gündüz 57, gece 92. Aşağıda kuralı seç, ayet ayet kendin say.

**İstenen vurgudan farklı kalan yerler (kaynak öyle dediği için):**
- Özet'te iki kısa çekince kaldı: sayının kurala göre değiştiği (gün 445) ve gündüz-gece eşitsizliği. Bunlar olmadan 'Evet' cevabı bütün listeler tek kuralla tutuyormuş gibi anlaşılır ve yanlış olurdu.
- Sayılar 'mucize delili' olarak sunulmadı. Kaynaklar bu konuda ayrılıyor: Nevfel delil sayıyor, Gânim Kaddûrî doğruluk işareti sayıyor; Hâlidî ile İslamQA'daki cevap i'câz saymıyor. Metin 'sayılar metinde var' diyor, 'bu bir mucizedir' demiyor.
- 365 ile 'kadın 24' aynı kuralla çıkmıyor (365 kuralıyla kadın 11); melek-şeytan 88 üçüncü bir kural istiyor. Bu, 1. itirazda ve Derin'de açıkça yazılı.

**Bu turda eklenen ya da açık kalan kaynak eksikleri:**
- (yok)

**Bu turda özellikle bakılması gerekenler:**
- Kelime sayısındaki uyumun nasıl adlandırılacağı (latîfe, doğruluk işareti veya i'câz) ihtilaflı. Sayfa kesin mucize demiyor; Derin'deki 'Hoş bir incelik mi, i'câz mı?' bölümüne ve görüşler listesine bakılmalı.
- Nevfel'in kitabına doğrudan ulaşılamadı; görüşü Gânim Kaddûrî'nin aktarımıyla veriliyor (bu not sayfada duruyor).

## 16. Evrende düzen mi var, kaos mu?

Sayfa: `/kelam/duzen-ve-kaos/` · Dosya: `src/content/konular/duzen-ve-kaos.md` · Sayfadaki `[KAYNAK GEREKLİ]` işareti: 0

### Kaynaklar, istenen açıdan farklı ne söylüyor?
- 'Her yerde aynı fizik yasaları' kesin hüküm olarak yazılmadı, 'bugüne kadar baktığımız yerlerde aynı görünüyor' dendi. Subaru ve Oklo verisi değişim göstermiyor. Webb 2011 ise 4,2 sigma düzeyinde yöne bağlı değişim işareti bildirmiş, 2017 çalışması eski verinin büyük olasılıkla ayar bozulmasından etkilendiğini söylemiş, 2020 çalışması yöne bağlı değişimi 3,7 sigma ile açık bırakmış. Üçü de sayfada var.
- Göklerdeki düzen değişmez diye sunulmadı: Güneş sistemi de kaotiktir ve 2.501 benzetimin %1'inde Merkür'ün yörüngesi çarpışmaya yol açabilecek kadar basıklaşıyor.
- Nizam delili 'Allah'ın varlığının kesin ispatı' diye yazılmadı. Gazzâlî ve Râzî'nin açılan metinleri düzenden kudret ve ilim sonucunu çıkarıyor; metin buna göre kuruldu.
- Mülk 3-4 fizik yasalarının haberi gibi sunulmadı; tefsirlerin bunu söylemediği açıkça yazıldı.

### Bulunamayanlar ve kaynağı eksik yerler
- TDV İslâm Ansiklopedisi 403 döndürdü (nizam delili, isbât-ı vâcib, inâyet, âdetullah, illiyyet, gâiyyet maddeleri); içeriği görülmediği için hiç kullanılmadı.
- İbn Rüşd'ün el-Keşf'inin kendi baskısı bulunamadı. İnâyet ve ihtirâ delili, İbn Teymiyye'nin Der'u teâruz'undaki alıntıdan (Arapça Vikikaynak, baskısı belirsiz) verildi; sayfada da böyle yazıyor.
- Lorenz 1963 makalesinin yayıncı sayfası 403 verdi. Bu bilgi Stanford Felsefe Ansiklopedisi üzerinden atıflandı.

### Özellikle bakılması gerekenler
- Gazzâlî (ateş fail değildir, birliktelik zorunlu değildir) ile İbn Rüşd (sebepleri kaldıran aklı kaldırır) arasındaki tartışmanın özeti dengeli mi? 'İki görüşe göre de bilimsel açıklama ile yaratma rakip olmak zorunda değildir' cümlesi editör yorumudur.
- Mâtürîdî kaynaklara bakılmadı; kelam tarafı Gazzâlî, Râzî ve İbn Rüşd ile sınırlı. İstenirse Kitâbü't-Tevhîd'den bir görüş eklenebilir.
- 'Düzen tek başına Yaratıcı'nın birliğini ve vahyi ispatlamaz' cümlesi ve 'kelam kitapları bunlar için ayrı deliller kurar' ifadesi (ikincisi atıfsızdır).
- Delilin 4. adımı (kaos delili bozmaz) ve hikmet bölümündeki 'yasayı bilmek yarını bilmek değildir' çıkarımı bize aittir; metinde 'bizim çıkarımımız' diye belirtildi.
- Evrim itirazına verilen cevap: evrimin dinle ilişkisi hakkında hüküm verilmedi, ayrı konu olduğu söylendi.
- Kötülük meselesine yalnız değinildi, cevabın sınırlı olduğu yazıldı.

### Üslup düzeltmesinden sonra (31.12.2026)
**Yeni özet:** Evrende düzen var ve bilimdeki “kaos” bunu bozmaz. Çünkü bilimde kaos kuralsızlık değildir: Yasaya uyan bir sistemin, başlangıçtaki küçücük farkı hızla büyütmesidir. “Evren kaos, öyleyse yaratıcı yok” itirazı kelimeyi bambaşka bir anlamda kullanır. Ölçebildiğimiz kadarıyla doğa, çok uzak gökadalarda da aynı yasalarla işler. Gazzâlî ve Râzî gibi kelam âlimleri bu düzenden, bilen ve kudretli bir Yaratıcı'ya ulaşır (nizam delili): Düzgün bir yazı nasıl yazanın bilgisini gösterirse, düzenli evren de Yapan'ını gösterir.

**İstenen vurgudan farklı kalan yerler (kaynak öyle dediği için):**
- İstenen ana vurgu kaynakla destekleniyor: Stanford Felsefe Ansiklopedisi (Bishop, Chaos §1.1.1) kaotik davranışın her zaman belirlenimci olduğunu söylüyor. Ancak kaynak Yaratıcı tartışmasına girmiyor; 'itiraz kelimeyi başka anlamda kullanıyor' ve 'kaos delili bozmaz' cümleleri sitenin çıkarımı. Derin'de 'Kaos delili bozmaz' için bu açıkça yazıyor.
- Özet'te 'Ölçebildiğimiz kadarıyla' ifadesi bilerek kaldı. 2011 ve 2020 çalışmaları yöne bağlı çok küçük bir değişim ihtimalini açık bıraktığı için, bu ifade olmadan cümle kaynağın dediğini aşardı.
- Hildebrand ve Metcalf'ın 'ilahî irade' açıklaması lehteki sonucu onlara atfedilerek yazıldı. Aynı kaynak bu varlığın klasik anlamdaki Tanrı olmak zorunda olmadığını söylüyor; bu Derin'de belirtildi.

**Bu turda eklenen ya da açık kalan kaynak eksikleri:**
- (yok)

**Bu turda özellikle bakılması gerekenler:**
- Yâsîn 40 açıklamasının son cümlesi değişti: 'Düzen vardır; onu kuran da, dilediğinde kaldıracak olan da Allah'tır.' Kurtubî'nin naklinden bizim çıkarımımızdır, uygunluğuna bakılsın.
- Çağdaş felsefecilerin 'ilahî irade' (divine voluntarism) açıklamasının nizam delilini desteklemek için kullanılması uygun mu?
- 'Kelam kitapları birlik, kusursuzluk ve vahiy için ayrı deliller kurar' cümlesi önceki taslaktan geliyor ve o yerde ayrı bir atfı yok.

## 17. Hz. Muhammed’in peygamberliği akılla nasıl temellendirilir?

Sayfa: `/kelam/peygamberligin-delilleri/` · Dosya: `src/content/konular/peygamberligin-delilleri.md` · Sayfadaki `[KAYNAK GEREKLİ]` işareti: 0

### Kaynaklar, istenen açıdan farklı ne söylüyor?
- Reddettiği teklifler: Mal, liderlik ve krallık teklifleri yalnız İbn Hişâm'daki kopuk senetli rivayetlerden okundu (ilkinde 'bana anlatıldı', ikincisinde adı verilmeyen 'bir ilim ehli'). Kesin bilgi gibi yazılmadı, zayıflığı hem metinde hem kartta söylendi. Asıl dayanak İsrâ 73-74 ve Sâd 86 yapıldı.
- 'Güneşi sağ elime, ayı sol elime verseler' sözü delil olarak kullanılmadı. Elbânî senedini zayıf ve mu'dal sayar (Silsiletü'd-daîfe 909), benzer anlamda başka bir lafzı hasen bulur. Derin bölümünde anlatıldı.
- Fetihten sonraki sade hayat: 'Hiçbir geliri yoktu' denemez. Buhârî 2904'e göre Nadîroğulları'nın malları ona ayrılmıştı. Metin 'imkânsızlıktan değil, seçimdendi' diye kuruldu.
- Rûm 2-4: 'Tam 3-9 yılda gerçekleşti' denmedi. Süre hangi yenilgi ile hangi zaferin sayıldığına bağlı: 614-622 arası 8, 619-627 arası 8, ama 614-627 arası 13 yıl. Zaferin Bedir'e mi Hudeybiye'ye mi rastladığı da tartışmalı. Farklı okuyuş, Tesei'nin 'olaydan sonra oluştu' görüşü ve Silverstein'ın temkinli tutumu da yazıldı.
- Zorluk, sade hayat ve ibadet delilleri samimiyeti gösterir, doğruluğu tek başına ispatlamaz. Sayfa bunu açıkça söyler; tarif edilen açıdan daha temkinlidir.
- Kullanıcının listesine iki delil eklendi: doğruluk ünü (Yûnus 16, Safâ tepesi, Herakleios) ve güneş tutulması (Buhârî 1060).

### Bulunamayanlar ve kaynağı eksik yerler
- (yok)

### Özellikle bakılması gerekenler
- Kartların altındaki 'Bu delil hangi açıklamayı zayıflatır?' ölçüsü benim değerlendirmem, kaynaktan alınmadı; sayfada da böyle yazıyor. Uygun olup olmadığına bakılmalı.
- Genel çerçeve: 'Bu, matematikteki gibi zorlayıcı bir ispat değildir' ve 'hiçbir kart tek başına ispat değildir' ifadeleri kelam açısından onay ister. Râzî, Kur'an mucizesi için 'kesin delil' der.
- İsrâ 73-74: Taberî, Hz. Peygamber'in müşriklere az kalsın yaklaşacağını söyleyen rivayetler aktarır. İsmet (peygamberlerin korunmuşluğu) konusuyla ilgili olduğu için Tefsir özetlerindeki ifade dikkatle okunmalı.
- Aynı ayette 'kendi kitabını yazan birinden beklenen dil bu değildir' cümlesi bizim çıkarımımız; metinde böyle belirtildi.
- İlk vahiyden sonraki 'Kendim için korktum' sözü ve İbn Teymiyye'nin bunu yorumlayışı.
- Rûm 2-5: 'yendi / yenilecekler' okuyuşu, Bedir-Hudeybiye ihtilafı, yıl hesapları ve Tesei'nin iddiasına verilen cevap.
- Hz. Ebû Bekir'in bahse girmesi: 'o zaman yasaklanmamıştı' kaydıyla verildi (Tirmizî 3194'ün kendi ifadesi).
- Gece namazının yalnız ona farz olduğu görüşü ihtilaflıdır; 'âlimlerin bir kısmı' diye yazıldı.
- Hadislerin Türkçesi benim anlam aktarımım. Özellikle Buhârî 3231, 7 ve Tirmizî 3193 Arapçasıyla karşılaştırılmalı.

### Üslup düzeltmesinden sonra (31.12.2026)
**Yeni özet:** Hayatı ve getirdiği Kur’an ile. Kureyş ona “Senden doğruluktan başka bir şey görmedik” dedi. Davası için ağır bedel ödedi. Fetihlerden sonra bile sade yaşadı; vefatında zırhı rehindeydi. Geceleri ayakları çatlayıncaya kadar namaz kıldı. Yalancı ya da çıkarcı biri böyle yaşamaz. Yanılmış da değildi: Kur’an’ın benzeri getirilemedi, yenilmiş Rumların yeniden kazanacağı haberi gerçekleşti. Gazzâlî’nin dediği gibi, peygamber hâllerinden tanınır. Bu işaretlerin hepsi aynı sonucu gösterir: O, doğru söylüyordu.

**İstenen vurgudan farklı kalan yerler (kaynak öyle dediği için):**
- Rûm haberi 'tam şu yılda, dokuz yıl içinde gerçekleşti' diye yazılamadı: 614'ten 627'ye on üç yıl eder ve âlimler zaferin yılında ayrılır. Metin haberin gerçekleştiğini net söylüyor, yıl hesabı Derin'de.
- Kureyş'in mal ve krallık teklifi kesin olay gibi sunulmadı: İbn Hişâm'daki senetler kopuk. Açıklama'da 'senedi kopuk bir rivayete göre' ifadesi bilerek kaldı.
- Zorluk, sadelik ve ibadetin peygamberliği tek başına kanıtladığı yazılmadı; bunlar samimiyeti gösterir. Bu kayıt ilk itirazın cevabında duruyor.

**Bu turda eklenen ya da açık kalan kaynak eksikleri:**
- (yok)

**Bu turda özellikle bakılması gerekenler:**
- Özet'teki 'Yalancı ya da çıkarcı biri böyle yaşamaz', 'Yanılmış da değildi' ve 'O, doğru söylüyordu' cümleleri kaynaktan alıntı değil, delillerden sayfanın çıkardığı sonuçtur; ifadenin gücü uygun mu bakılmalı.
- İsrâ 73-74 açıklamasındaki 'Kendi kitabını yazan biri kendisiyle böyle konuşmaz' cümlesi sitenin çıkarımıdır (metinde işaretli).
- Rûm iniş olayına eklenen 'yedinci yılda yendi' bilgisi yalnız Tirmizî 3194'e dayanır (hasen-sahih-garîb); beş yıl diyen rivayet ve Bedir günü rivayeti Derin'de.
- Özet'teki 'peygamber hâllerinden tanınır' sözü, Gazzâlî'nin el-Münkız s. 185'teki ifadesinin özetidir.

## 18. Peygamberimizin mucizeleri

Sayfa: `/kelam/mucizeler/` · Dosya: `src/content/konular/mucizeler.md` · Sayfadaki `[KAYNAK GEREKLİ]` işareti: 0

### Kaynaklar, istenen açıdan farklı ne söylüyor?
- Ay'ın yarılması yalnız 'Kur'an'da geçen' diye yazılamadı; hadisi sahih, ama Kamer 1'in yorumunda ihtilaf aktarılıyor (Kurtubî, Mâverdî'nin 'henüz olmadı' görüşünü cumhura nispet ettiğini nakleder; İbn Kesîr ittifak ve tevatürden söz eder). İkisi de yazıldı.
- 'Zayıf rivayet' tek grup olarak kaynaklara uymadı; 'zayıf/tartışmalı' ve 'uydurma denilen' diye ikiye ayrıldı.
- Mağaradaki örümcek ağı için tek hüküm yok: İbn Kesîr hasen, Arnaût ve Elbânî zayıf der.
- Güneşin geri dönmesi çok ihtilaflı: Tahâvî ve Kādî İyâz sabit sayar, İbn Hacer 'uydurma' hükmünü hatalı bulur; İbnü'l-Cevzî, Mizzî, İbn Teymiyye ve Elbânî uydurma, İbn Kesîr zayıf-münker der.
- Ceylan anlatısında 'selam verme' kısmının senedi yok; konuşması hakkında ise Sehâvî'ye göre birbirini güçlendiren rivayetler var. Tek hükümle verilmedi.

### Bulunamayanlar ve kaynağı eksik yerler
- Ay yüzeyindeki yarıkların mucizeye delil sayılması hakkındaki NASA/SSERVI açıklaması doğrulanamadı (sayfa boş geldi); metinde güvenilir kaynak bulunamadığı söylendi.
- TDV İslâm Ansiklopedisi 'mûcize' maddesine ve sunnah.com'a erişilemedi (403); kullanılmadılar.

### Özellikle bakılması gerekenler
- Kamer 1'in yorum ihtilafının sunuluşu.
- İsrâ'nın beden/ruh ihtilafı ve Hz. Âişe ile Muâviye'ye nispet edilen görüş.
- Güneşin dönmesi rivayeti: Hz. Ali'yle ilgili olduğu için hassas, ihtilafın dili kontrol edilmeli.
- Gölgesinin olmaması rivayetine 'çok zayıf' demek benim sınıflamam; Süyûtî yalnız râvi için 'uydurmacı, yalancı' der.
- Kisrâ'nın sarayı rivayeti: Zehebî 'münker garip' der.
- Abduh, Reşîd Rızâ ve Seyyid Ahmed Han'ın görüşleri ikinci elden aktarıldı (Ali Bakkal 2025, s. 27 ve sonuç).
- Hadislerin Türkçesi editör aktarımı; Hendek ve yağmur hadisleri özetlenerek verildi, Arapçayla karşılaştırılmalı.
- Konuşan merkep (Ya'fûr) rivayetinin uydurma uyarısıyla da olsa sayfada durması uygun mu?
- Alıntılar shamela.ws dijital nüshalarından; basılı nüshayla karşılaştırılmadı.

### Üslup düzeltmesinden sonra (31.12.2026)
**Yeni özet:** Peygamberimizin en büyük mucizesi Kur'an'dır: Araplara benzerini getirmeleri için meydan okudu, getiremediler. Bu mucize bugün de elimizdedir. Kur'an ayrıca gece yolculuğunu anar, yenilen Rumların galip geleceğini önceden haber verir. Ay'ın yarılması, suyun parmaklarının arasından kaynaması, az yemeğin kalabalığı doyurması ve hurma kütüğünün inlemesi sahih hadislerle gelir. Hadis âlimleri her anlatıyı tek tek tartmış, sağlamını zayıfından ayırmıştır.

**İstenen vurgudan farklı kalan yerler (kaynak öyle dediği için):**
- Ay'ın yarılması için 'bütün âlimler birleşir' diye kesin yazılmadı. İbn Kesîr ittifak olduğunu söyler, ama Kurtubî farklı yorumu ve Mâverdî'nin bu yorumu çoğunluğa nispet ettiğini aktarır. Özet'te olay ayete değil sahih hadise bağlandı.
- Hurma kütüğü ve Ay'ın yarılması için 'kesin bilgi verir' hükmü, İbn Hacer'in kaydıyla (rivayet yollarını inceleyen hadis âlimleri için) yazıldı; herkes için kesin denmedi.
- Ay'ın yarılması için başka ülkelerden kayıt ya da bilimsel doğrulama iddia edilmedi. İbn Hacer böyle bir aktarım olmadığını yazar; bu, itirazda tek cümle, Derin'de ayrıntılı duruyor.

**Bu turda eklenen ya da açık kalan kaynak eksikleri:**
- (yok)

**Bu turda özellikle bakılması gerekenler:**
- Kamer 1-2 açıklaması artık 'Ay, Peygamberimiz zamanında yarıldı' diye başlıyor; farklı yorum bir cümleyle anılıp Derin'e yönlendiriliyor. Bu denge uygun mu?
- Üçüncü delil adımındaki 'Haberlerin toplamı da kesin bilgi verir' ifadesi İbn Hacer (Fethu'l-bârî, c. 6, s. 582) ve Kādî İyâz'a (eş-Şifâ, c. 1, s. 254) dayanıyor; ifade gücü kontrol edilmeli.
- Birinci itirazın cevabı 'Hayır' diye başlıyor ve hissî mucizeyi kabul etmeyen Abduh ile Reşîd Rızâ'yı ad vermeden anıp Derin'deki Görüşler'e yönlendiriyor.

## 19. Teselsül nedir?

Sayfa: `/kelam/teselsul/` · Dosya: `src/content/konular/teselsul.md` · Sayfadaki `[KAYNAK GEREKLİ]` işareti: 0

### Kaynaklar, istenen açıdan farklı ne söylüyor?
- Domino tarifi (“ilk taş yokken hiçbir taş devrilmez”) kelamcıların iddiasını gösterir, onu ispatlamaz. Çağdaş felsefede buna karşı “ezelden beri devriliyorsa ilk taşa gerek yok” denir (SEP §8.3). Görselin altına benzetmenin ispat olmadığı yazıldı, itiraz ayrıca ele alındı.
- Domino zaman sırasını çağrıştırır. Râzî'nin delili ise zamana değil muhtaçlığa dayanır. Bu fark görselin notunda ve dördüncü itirazda belirtildi.
- Teselsülün imkânsızlığı her türü için ittifaklı değildir. İbn Teymiyye'ye göre faillerin zincirinde ittifak, olayların zincirinde iki meşhur görüş vardır. Bugünkü felsefede faillerin zincirini mümkün görenler de olduğu not edildi.
- Klasik burhân-ı tatbîk kesin delil gibi sunulmadı. Teftâzânî onu kendisi tartışmaya açık bırakır (Şerhu'l-Makāsıd c. 1, s. 168-169). Hume'un itirazının benzerini de “on adam” örneğiyle ondan önce yazmıştır (s. 167).
- Tûr 35 “sonsuz zincir” ihtimalini anmaz. “Teselsül” kelimesinin ayette geçmediği ve ifadenin başka tefsirleri bulunduğu yazıldı.
- Konu fıkhî olmadığı için hazır “Hikmeti: bu hüküm neyi gözetir?” başlığı uymuyordu. Hikmet, “duzen-ve-kaos” sayfasındaki gibi ayrı bir Açıklama bölümü oldu.

### Bulunamayanlar ve kaynağı eksik yerler
- (yok)

### Özellikle bakılması gerekenler
- “İki ayrı teselsül” bölümü: İbn Teymiyye'nin olaylar zinciri (havâdis lâ evvele lehâ) hakkındaki görüşü ile İbn Hacer'in buna yönelik sert ifadesi (Fethu'l-bârî 13/410) yan yana veriliyor. Dengesi kontrol edilmeli.
- İkinci itiraz: Teftâzânî'nin “on adam” itirazını orada cevapsız bıraktığı yazıldı. Bu, s. 165-169'un okunmasına dayanır; eserin başka yerinde cevap verip vermediği taranmadı.
- Gazzâlî'nin Tehâfüt'teki sözleri filozoflara karşı tartışma (ilzam) içindir. s. 155-156'daki iki alıntı filozofların ağzındandır ve metinde böyle belirtildi.
- Buhârî 4854: Süfyân, “kalbim neredeyse uçacaktı” kısmını Zührî'den kendisi işitmediğini söyler; hadis notunda yazıldı.
- Buhârî 3191 ile “O'ndan önce hiçbir şey yoktu” lafızlı öteki rivayetin farkı İbn Hacer üzerinden özetlendi.
- Görseldeki ilk taş için “Allah'ı resmetmez; Râzî'ye göre var eden zincirin dışındadır” notu yeterli mi, bakılmalı.
- Özetteki “Kelam âlimleri bunu imkânsız görür” genel ifadesi ile “Bekârın eşi kim?” benzetmesi uygun mu? Benzetme editörün kendisine aittir.

### Üslup düzeltmesinden sonra (31.12.2026)
**Yeni özet:** Teselsül, sebepler zincirinin geriye doğru hiç bitmeden uzamasıdır. Kelam âlimlerinin cevabı nettir: Böyle bir zincir olamaz. Her halka varlığını bir öncekinden ödünç alıyorsa, varlığı ödünç almadan veren biri gerekir. O, hiçbir şeye muhtaç olmayan Allah'tır; Kur'an O'nu “el-Evvel” diye anar: O'ndan önce hiçbir şey yoktur. “Allah'ı kim yarattı?” sorusu da burada çözülür: Yokken var olanın bir sebebi olur; Allah ise hep vardı.

**İstenen vurgudan farklı kalan yerler (kaynak öyle dediği için):**
- Özet'teki kesinlik kaynağın desteklediği kadar: 'Kelam âlimlerinin cevabı nettir' dendi, 'herkes kabul eder' denmedi. Sayfadaki Stanford maddesi delilin her adımını tartışmalı sayıyor; bu bilgi Görüşler'de duruyor.
- Delil tek başına 'sebepsiz, zorunlu bir varlık' sonucuna ulaştırır; bunun Allah olduğu ek delil ister (Gazzâlî'nin aktardığı filozoflar ve Stanford maddesi). Özet bu varlığı doğrudan Allah olarak anıyor; ayrım yeni 4. itirazda açıkça yazılı.
- İbn Teymiyye'nin 'akıl sahipleri birleşti' sözü bugünün felsefesi için geçerli olmadığından Açıklama'ya yalnız kendi hükmü alındı; 'birleşti' ifadesi, uyarısıyla birlikte Derin'de kaldı.

**Bu turda eklenen ya da açık kalan kaynak eksikleri:**
- (yok)

**Bu turda özellikle bakılması gerekenler:**
- Özet'te delilin sonucu doğrudan Allah olarak anılıyor ve 57:3 ile bağlanıyor; bu geçiş uygun mu?
- 3. itirazın cevabında 'varlığını kendinden alıyor görünmez' ifadesi, kelamcının cevabı olarak 'varlığını kendinden almaz' biçiminde kesinleştirildi; bakılması iyi olur.

## 20. Hadis çeşitleri

Sayfa: `/hadis-usulu/hadis-cesitleri/` · Dosya: `src/content/konular/hadis-cesitleri.md` · Sayfadaki `[KAYNAK GEREKLİ]` işareti: 1

### Kaynaklar, istenen açıdan farklı ne söylüyor?
- Her tür için hadis örneği istenmişti, ama kaynaklar bazı türlerde hadis metni vermiyor. Metrûkta Süyûtî yalnız zincir örneği veriyor. Râvisinde eksiklik olan türde Serahsî yalnız râvi türlerini sayıyor. Fıkıhla tanınan sahâbî türünde Serahsî isim listesi veriyor. Hanefî mütevâtirinde örnek, rek'at sayıları ve zekât miktarları. İlk ikisi kartta açıkça yazıldı; sonuncularda kaynağın verdiği örnek olduğu gibi kullanıldı.
- "Hanefî" ve "Ehl-i hadis" tek ses değil. Kerhî râvide fakihlik şartı aramıyor. Ebû Yûsuf ile Muhammed taze hurma hadisiyle amel ediyor. Sayfa bunu görüş ayrılığı olarak yazıyor.
- "Meşhur" iki gelenekte farklı şey demek: hadisçide yol sayısı, Hanefîde güç derecesi. Ayrı bölümde anlatıldı.
- Niyet hadisi yaygın olarak meşhur, hatta mütevâtir sanılır. İbn Hacer ve Süyûtî'ye göre ilk basamaklarında tek râvilidir, bu yüzden garîb örneği yapıldı.
- Kahkaha hadisini mürsel diye niteleyen İbn Kudâme'dir. Serahsî el-Mebsût'ta onu Zeyd b. Hâlid adıyla anıyor. Kartta belirtildi.
- Bazı eşleştirmeler kaynağın değil sitenin seçimi: sahih örneği (Buhârî 2139, 'en sahih sened' zincirinden), merfû, mevkûf, maktû' ve kudsî örnekleri, Hanefî mürselindeki kahkaha örneği. Hz. Âişe örneği ise kaynakta başka bir tartışmada geçiyor. Sayfada yalnız sahih örneğinin seçimi ile Hz. Âişe örneğinin bağlamı açıkça belirtildi.

### Bulunamayanlar ve kaynağı eksik yerler
- 3. itirazın cevabı: Abdülazîz el-Buhârî, arz rivayetini İmam Buhârî'nin "kitabında" andığını söylüyor ama kitabın adını vermiyor. Başka kaynaktan doğrulanamadı; metinde [KAYNAK GEREKLİ] duruyor.

### Özellikle bakılması gerekenler
- Ebû Hüreyre'nin "ezberiyle tanınan, fıkhı az" sınıfında anılması. Serahsî'nin "maâzallah" kaydı, Kerhî'nin farklı görüşü ve onun fakih olduğu savunması birlikte verildi; ton kontrol edilmeli.
- Mess-i zeker (Büsre), şahit ve yemin, taze hurma, musarrât: Sahih sayılan ya da Buhârî/Müslim'de geçen hadislerle Hanefîlerin neden amel etmediği anlatılıyor.
- Arz (hadisi Kur'an'a sunma) rivayeti: Şâfiî'nin reddi ve Yahya b. Maîn'e nispet edilen "zındıklar uydurdu" sözü.
- Hüküm etiketleri (Delil olur, Şarta bağlı, Bu hâliyle delil olmaz, Sağlamlık bildirmez) sitenin sadeleştirmesidir. Özellikle mürsel, muallak, müdelles ve mestûr için uygunluğuna bakılmalı.
- Kudsî hadis tarifi yalnız Cürcânî'den; başka tarifler incelenmedi.
- Hucurât 6'nın iniş olayı (Velîd b. Ukbe rivayeti) hassas olduğu için bilerek yazılmadı.
- Teşehhüd hadisinin son cümlesi: Arnaût isnadı sahih sayıyor ama cümlenin kime ait olduğunun tartışmalı olduğunu belirtiyor. Kartta sıhhat "sahih", ayrıntı notta.
- Mess-i zeker kartında "hasen-sahih" hükmü Tirmizî'den, el-Muğnî aracılığıyla alındı; Tirmizî'nin kendi sayfasından alınmadı. Taze hurma kartında da Tirmizî'nin hükmü Arnaût'un dipnotundan geliyor.
- Hadislerin Türkçesi sitenin kendi anlam aktarımıdır. Buhârî 15'te anlam için parantez içinde "(tam)" eklendi ve notta belirtildi.

### Üslup düzeltmesinden sonra (31.12.2026)
**Yeni özet:** Kur'an, güvenilmez kişinin haberini araştırmayı ister. Hadis âlimleri de, Hz. Peygamber'e söylemediği bir söz yüklenmesin diye haberleri tek tek sınadı. Beş soru sordular: Râviler dürüst mü? Bellekleri sağlam mı? Zincir kopuksuz mu? Daha güçlü rivayete aykırılık var mı? Gizli kusur var mı? Hepsinden geçen hadis sahihtir. Belleği bir derece hafif râvininki hasendir; ikisi de delildir. Bu şartları taşımayan zayıftır. Hanefî usulcüler bir soru daha ekler: Haber Kur'an'la ve yaygın sünnetle uyuşuyor mu?

**İstenen vurgudan farklı kalan yerler (kaynak öyle dediği için):**
- Sahih hadis için 'kesin bilgi verir' denemedi: Serahsî'ye göre dürüst tek kişinin haberi amel için delildir ama kesin bilgi vermez; İbn Hacer de sahihliği güçlü kanaate dayandırır. Metinde 'delildir' ve 'âlimlerin çoğuna göre amel vaciptir' yazıldı, sınır 1. itirazın sonunda tek cümleyle duruyor.
- Hadisi Kur'an'la karşılaştırmayı isteyen rivayet güçlü delil gibi sunulmadı: Şâfiî zincirini kopuk, râvisini bilinmeyen biri sayar. Cevap, Hanefîlerin aklî gerekçesiyle başlatıldı.

**Bu turda eklenen ya da açık kalan kaynak eksikleri:**
- Abdülazîz el-Buhârî, hadis imamı Buhârî'nin 'Kur'an'la karşılaştırın' rivayetini 'kitabında' andığını söyler; hangi kitap olduğu doğrulanamadı. Not artık Derin bölümde.

**Bu turda özellikle bakılması gerekenler:**
- Özet'teki sahih, hasen, zayıf tanımları kısaltılmış hâldedir; tanım olarak yeterli mi bakılmalı.
- Delil adımındaki 'amel etmenin âlimlerin çoğuna göre vacip olması' İbn Hacer'in Nüzhe s. 51'deki 'inde'l-cumhûr' ifadesine dayanır.
- 2. itirazın cevabındaki 'ölçüler sonuca göre değil önceden bellidir' savunması Serahsî'nin ölçü tarifinden (c. 1, s. 368) çıkarılmıştır; ifade olarak onun sözü değildir. Taslakta önceden de vardı.

## İbadet 1. Namaz vakitleri

Sayfa: `/ibadet/namaz-vakitleri/` · Dosya: `src/content/konular/namaz-vakitleri.md` · Sayfadaki `[KAYNAK GEREKLİ]` işareti: 0

### Kaynaklar, istenen açıdan farklı ne söylüyor?
- İkindi: Diyanet takvimi iki imamın görüşünü (gölge bir misli) alıyor. İbn Âbidîn ise iki misli görüşünü zâhirü'r-rivâye ve sahih sayıyor, bir misliyle fetva verildiği sözüne ikindi için katılmıyor. Derin'de iki taraf da yazıldı, ayrıca İbn Âbidîn'in aktardığı ihtiyat yolu eklendi.
- Temkin: dakikaları tek tek veren resmî belge bulunamadı. İkinci elden bir metin 1981 kararıyla temkinin 4 dakikaya indirildiğini yazıyor; 2027 takviminde ise öğlede 5 dakika ölçülüyor. Metinde bu uyuşmazlık yazıldı.
- Diyanet kaynakları kendi içinde tam örtüşmüyor. Vakit Hesaplama sözlüğünün “Temkin Vakti” maddesi imsaktan pay çıkarıldığını, yatsıya eklendiğini söylüyor. 2013 basın açıklaması imsakta temkinin 1982'de kaldırıldığını yazıyor. 2027 tablolarında ikisinde de pay 0 çıkıyor. Bu çelişki sayfada yazmıyor, yalnız burada.
- Cibrîl hadisi: açtığım Tirmizî baskısında (Şâkir) hüküm “hasen”; aynı yerde Buhârî'nin Câbir rivayetini bu konuda en sahih saydığı aktarılıyor. Bir arama özetinde “hasen sahih” denildiğini gördüm ama kaynağını açmadım; açtığım metne uydum.
- Yatsının sonu: Müslim 612 gece yarısını söylüyor, Hanefî kaynakları vaktin tan yerine kadar sürdüğünü yazıyor. İkisi de belirtildi.

### Bulunamayanlar ve kaynağı eksik yerler
- Sayfa metninde [KAYNAK GEREKLİ] kalmadı.
- gorsel.veri.hesap.ufukAcisi = null: güneş doğuşu ve batışı için ufuk açısını yazan resmî Diyanet belgesi bulunamadı. 0,833° ile yapılan hesap 1460 resmî günü yuvarlama payı içinde tutuyor; bileşende bu değer kullanılabilir ama kaynağı resmî değildir.
- temkinDakika resmî belgeden değildir. Güneş −7, öğle +5, ikindi +4, akşam +7 değerleri açık kaynaklı Adhan 4.4.4 kitaplığındandır; ben de Diyanet'in 2027 tablolarıyla sınadım. Yalnız imsaktaki 0 resmî açıklamaya dayanıyor; yatsıdaki 0 ise Adhan'da pay verilmemesine ve ölçüme dayanıyor. “Yalnız resmî belge” kuralı kesin uygulanacaksa bu alan null yapılmalı.
- Din İşleri Yüksek Kurulu'nun 21.01.1981 tarihli ve 6 sayılı kararının aslı bulunamadı; sorularlaislamiyet.com üzerinden ikinci elden aktarıldı ve metinde böyle yazıldı.
- TDV İslâm Ansiklopedisi'nin “vakit” ve “mîkat” sayfaları 403 döndü, kullanılmadı. sunnah.com birkaç istekten sonra 403 verdi; yeni hadisler shamela.ws baskılarından alındı.

### Özellikle bakılması gerekenler
- İkindide Ebû Hanîfe ile iki öğrencisinin farkı ve mezhepte hangisiyle fetva verildiği: ed-Dürrü'l-muhtâr'daki Feyz nakli ile İbn Âbidîn'in itirazı doğru yansıtılmış mı? “Diyanet takvimine göre ikindi kılanın namazı iki imamın görüşüne göre vaktindedir” cümlesi benim çıkarımımdır.
- Kâsânî'nin, Cibrîl hadisindeki “ikinci gün öğleyi dünkü ikindi vaktinde kıldı” ayrıntısını mensuh sayması.
- Yatsı vaktinin oluşmadığı yerler: mezhepte sahih sayılan iki görüş ve “ilkinin ek desteği var” ifadesi (Reddü'l-muhtâr, c. 1, s. 362-365).
- Müslim 2937 Deccâl hadisidir; yalnız vakitle ilgili bölümü alındı. Kartta bu not duruyor.
- Mekruh vakitler çok kısa anlatıldı. Hidâye'deki kaza, cenaze namazı ve tilavet secdesi ayrıntıları yazılmadı.
- “Güvendiğin tek bir takvimi seç ve ona uy” tavsiyesi editör cümlesidir, kaynaklı değildir.
- Üçüncü hikmet (“saati ve aleti olmayan da vaktini gökten okuyabilir”) sitenin çıkarımıdır; metinde çıkarım olarak yazıldı.
- Hadislerin Türkçesi kendi anlam aktarımımızdır; Müslim 614 ve Tirmizî 149 Arapçasıyla karşılaştırılmalı.
- İmsakta 18°/19° ve temkin tartışması canlıdır. Bazı takvim kuruluşları Diyanet'in 1983 sonrası vakitlerini yanlış sayar. İtirazlarda bu yalnız Diyanet'in anlatımıyla ve kısaca geçiyor.

## İbadet 2. Ramazan neden geri gider?

Sayfa: `/ibadet/ramazan-neden-geri-gider/` · Dosya: `src/content/konular/ramazan-neden-geri-gider.md` · Sayfadaki `[KAYNAK GEREKLİ]` işareti: 0

### Kaynaklar, istenen açıdan farklı ne söylüyor?
- Nesî yalnız 'ay ekleme' diye anlatılamaz. Taberî'nin İbn Abbas'tan aktardığı rivayet ve Kurtubî, Muharrem'in dokunulmazlığının Safer'e kaydırılmasından söz eder. Yıla on üçüncü ay eklenmesini Râzî açıkça anlatır; Cessâs bu eklemeyi (kebîse) Farslara nispet eder. İki açıklama da 'Görüş ayrılığı' bölümünde yazıldı.
- Kayma tam 11 gün değil. Diyanet listelerinde yıldan yıla 10, 11 veya 12 gün çıkıyor; metinde böyle yazıldı.
- 'Ay takvimi mevsimlere uymuyor' itirazının haklı yanı kaynakta var: Râzî, ibadeti ay yılına bağlamanın dünya işlerini zorlaştırdığını söyler. İtirazın cevabında bu kabul edildi.
- Hikmet tahmin değil, Hanefî kaynakta açıkça geçiyor (Cessâs, c. 3, s. 142). 'Adalet, yani kimseye hep uzun yaz günleri düşmemesi' gerekçesi okunan metinlerde bulunmadığı için yazılmadı.

### Bulunamayanlar ve kaynağı eksik yerler
- Metinde [KAYNAK GEREKLİ] yok, görsel verisinde null değer yok.
- 2015-2021 Ramazan başlangıçları alınamadı: Diyanet'in yıl sayfaları boş geldi, 1900-2027 sorgu formu da sonuç vermedi. Dizi bu yüzden 2022'de başlıyor; en az 12 yıl koşulu karşılanıyor.
- TDV İslâm Ansiklopedisi (takvim, nesî, ramazan), Britannica ve sunnah.com 403 döndürdü. Bu eserlere atıf verilmedi.

### Özellikle bakılması gerekenler
- Hilalin hesapla belirlenmesi: İbn Âbidîn'in şerh ettiği metinde hesapçıların sözüne itibar edilmez, Diyanet ise görülebilirliği hesaplayarak takvim yapar. Derin katmanda ikisi de yazıldı; ifadenin dengesine bakılmalı.
- 'Diyanet görmeyi ölçü alıp nerede görülebileceğini hesapla belirler' cümlesi Diyanet açıklamasının bizim özetimizdir.
- İhtilâf-ı metâli' alıntısı (Dürrü'l-muhtâr metni, Reddü'l-muhtâr c. 2, s. 393) aynı cümlede hilalin gündüz görülmesini de anıyor. Sayfada yalnız doğuş yerleri kısmı kullanıldı.
- 'Hesap yapmayız' hadisini (Buhârî 1913) hesaba karşı delil sayan söz, İbn Âbidîn'in aktardığı Şâfiî Remlî fetvasındandır; metinde böyle belirtildi.
- Ashâb-ı Kehf'in 300/309 yılını güneş ve ay yılıyla açıklamak İbn Kesîr'in yorumudur; Katâde'nin farklı görüşü de yazıldı.
- Tevbe 37 nesîyi 'küfürde ileri gitmek' diye niteler; açıklamada bu sertlik işlenmedi, yalnız ayetin nesîyi reddettiği söylendi.
- Kurtubî'nin 'şehr' kelimesi açıklaması 'Herkesin görebildiği takvim' hikmetine dayanak yapıldı. Kurtubî burada kelimenin kökünü anlatıyor; hikmet cümlesi ve 'başını kaldırman yeter' ifadesi bize ait.
- Taberî'deki İbn Abbas rivayetinin (nesî) ve Katâde haberinin (hilaller) senetleri ayrıca incelenmedi.
- Buhârî 4406'da Arapça metin yalnız 'Cumâdâ' der; çeviride Cemâziyelâhir yazıldı ve notta belirtildi.

## İbadet 3. Kandiller ve özel günler

Sayfa: `/ibadet/kandiller-ve-ozel-gunler/` · Dosya: `src/content/konular/kandiller-ve-ozel-gunler.md` · Sayfadaki `[KAYNAK GEREKLİ]` işareti: 0

### Kaynaklar, istenen açıdan farklı ne söylüyor?
- Verilen adres (dinigunler.php?yil=2027) boş sayfa döndürüyor. Diyanet'in 2027 listesi icerik.php?icerik=154, 2028 listesi icerik.php?icerik=185 adresinde.
- 2027'de Miraç (4 Ocak ve 24 Aralık), 2028'de Berat (11 Ocak ve 30 Aralık) iki kez geliyor; sayfada yazıldı.
- 'Berat hadisi zayıf' ya da 'sahih' demek yerine kaynağa göre ayrıldı: İbn Mâce 1390 şahitleriyle hasen (bu isnadı zayıf), 1388 (gecesini namazla, gündüzünü oruçla geçirin) isnadı çok çürük.
- Duhân 3-4'teki mübarek gece Berat değil Kadir Gecesi olarak yazıldı (İbn Kesîr; İbn Receb çoğunluğun görüşü der). Merâkı'l-felâh'ın farklı ifadesi de verildi.
- Mevlidi ilk kutlayan konusunda kaynaklar çelişiyor: Süyûtî Erbil hükümdarını (Gökbörü) ilk sayar, Makrîzî Fâtımîlerin mevlid törenini anlatır. İkisi de yazıldı.
- Miraç'ın 27 Recep'e yerleştirilmesini İbn Kesîr ve İbn Receb sahih bulmaz; 27 Recep 'anma günü' olarak yazıldı.
- Hicrî yılbaşı hicretin yıl dönümü değildir; Muharrem'in seçilme gerekçesi ayrıca açıklandı.

### Bulunamayanlar ve kaynağı eksik yerler
- Metinde [KAYNAK GEREKLİ] bırakılmadı.
- Aşure tatlısının Hz. Nuh'un gemisine dayandırılması için kökeni gösteren bir kaynak açamadım; sayfaya yazmadım. (Geminin o gün Cûdî'ye oturduğu rivayeti Letâif s. 103'te Müsned'den nakledilir; sıhhat hükmünü bulamadığım için o da alınmadı.)
- TDV İslâm Ansiklopedisi 403 verdi, açılamadı ve kaynak gösterilmedi. 'Kandil' adının tarihi için Din İşleri Yüksek Kurulu fetvası ve Halide Aslan'ın makalesi kullanıldı.
- sunnah.com 403 verdi; yeni hadislerin metni ve numaraları shamela.ws nüshalarından alındı. Elbânî hükümlerine bakılamadı; Ebû Dâvûd ve İbn Mâce hükümleri Arnaût tahkikinden.
- Regaib için veride hicri.gun null: gün her yıl değişir, 'not' alanında ilk cuma gecesi olduğu yazılı.

### Özellikle bakılması gerekenler
- İbn Mâce 1388: Din İşleri Yüksek Kurulu'nun kandil fetvası bu hadisi zayıflığını belirtmeden delil gösteriyor; Arnaût isnadını 'son derece çürük' sayıyor. Sayfa zayıf diye yazdı. Bu ifade uygun mu?
- Hanefî metni bu gecelerde mescitte toplanıp nafile kılmayı mekruh sayıyor (Reddü'l-muhtâr c. 2, s. 26). Bugünkü camilerdeki kandil programlarıyla ilişkisi hassas; Derin katmanda duruyor.
- Berat: 'mendup' hükmü, Hicaz âlimlerinin itirazı ve 'kader o gece yazılır' inancının ele alınışı.
- Mevlid ve Regaib için 'sonradan benimsenen gelenek' dili ve bid'at itirazına verilen cevap.
- Aşure: dokuzuncu ya da on birinci günle birlikte tutmak 'sünnet', tek başına tutmak 'tenzîhen mekruh' yazıldı. Tevsia (aileye bol harcama) rivayetinde İbnü'l-İz ile Süyûtî/İbn Âbidîn ihtilafı var.
- Aşure günü ile Kerbelâ'nın birlikte anılışı ve Makrîzî'nin iki tarafı da eleştiren ifadesi.
- Müslim 1348 ve İbn Mâce 1388/1390'daki 'yaklaşır', 'iner', 'bakar' ifadelerinin çevirisi. Metne '(rahmetiyle)' ve 'rahmetle' eklendi; Arapçasında yok.
- Teşrik tekbiri 'vacip' ve fetvanın iki öğrencinin görüşüne göre olduğu; bayram orucunun tahrîmen mekruh oluşu.
- Ramazan'ın başlangıcında hesap ve hilal konusu kısa geçildi; ayrıntı ramazan-neden-geri-gider sayfasına bırakıldı.
- Hadis Türkçeleri benim anlam aktarımımdır; tek tek bakılmalı.

## İbadet 4. Zekât hesabı

Sayfa: `/ibadet/zekat/` · Dosya: `src/content/konular/zekat.md` · Sayfadaki `[KAYNAK GEREKLİ]` işareti: 0

### Kaynaklar, istenen açıdan farklı ne söylüyor?
- Klasik Hanefî kaynaklarda nakit ve ticaret malının ölçüsü tek değil: Ebû Hanîfe'den gelen bir rivayet yoksula yararlı olanı (bugün gümüşü) esas alır, el-Asl rivayeti seçim hakkı tanır, Ebû Yûsuf ve İmam Muhammed'in ölçüleri farklıdır. Kurul yalnız altını alır. Hesapta esas: altin; ayrılık Derin'de.
- 24 ayar şartı klasik Hanefî görüş değildir: klasik görüş ayara bakmadan toplam ağırlığı sayar. Kurul'un 2022 fetvası 24 ayar değerini esas alır, 2017 kitapçığı ağırlığı. Yeni fetva esas alındı, fark Derin'de yazıldı.
- Borç: Kâsânî'ye göre vadeli borç da düşülür; Kurul yalnız o zekât yılında ödenecek borçları düşürür. Hesapta Kurul'un ölçüsü, farkı Derin'de.
- Gümüş için 561,2 yerine 561 gram yazıldı: açtığım Diyanet metni (Hadislerle İslâm, s. 465) 561 diyor. 561,2 rakamını yalnız ikinci elden bir sitenin arama özetinde gördüm.
- Kurul, gümüşün kendi nisabında bile altın değerini ölçü alır (07.09.2022). gumusGram bu yüzden hesapta sınır olarak değil, bilgi olarak kullanılmalı.

### Bulunamayanlar ve kaynağı eksik yerler
- (yok)

### Özellikle bakılması gerekenler
- Nakit ve ticaret malında yalnız altının esas alınması; Derin'deki 'gümüş ölçüsünü geçen ihtiyaten verebilir, dayanağı vardır' cümlesi benim çıkarımımdır.
- Takı: bilezik hadisini Arnaût hasen, İbnü'l-Kattân sahih sayar; Tirmizî bu konuda sahih rivayet olmadığını söyler. İtirazda Kâsânî'nin aynı yöndeki aktarımı da yazıldı.
- Ebû Dâvûd 1573 (20 dinar ve bir yıl şartı): Arnaût isnadı hasen sayar, Ebû Dâvûd bazı râvilerin Hz. Ali'nin sözü olarak aktardığını belirtir.
- Ebû Dâvûd 1562 (ticaret malı) senedi zayıf; hüküm İbnü'l-Münzir'in icmâ aktarımıyla desteklendi.
- Ticaret malının değeri: kitapçık 7. ve 13. soruda 'zekâtın verileceği tarihteki maliyet değeri', yatırımlık taşınmazda (12. soru) 'piyasa değeri' der. Hesapta 'satınca kazanacağın kârı eklemeden bugünkü değeri' yazıldı.
- Ayetteki sekiz sınıfın Türkçe karşılıkları ve müellefe-i kulûb payının Hanefîlerce kalktığı bilgisi (el-Hidâye).
- Zekât verilmeyenler: el-Hidâye'nin Hâşimoğulları (seyyidler) hükmü metne alınmadı; eklenip eklenmeyeceğine karar verilmeli.
- Kadının yoksul kocasına zekâtı: Ebû Hanîfe ile iki öğrencisinin ayrılığı yazıldı; Diyanet kitapçığı eşe verilmeyeceğini söyler.
- Yoksul akrabaya (kardeş vb.) zekât, el-Hidâye'nin akrabaya nakil cümlesinden çıkarıldı; kardeşi adıyla anan bir kaynak alıntısı yok.
- Vergi itirazının cevabındaki 'ödenen vergi artık elinde değildir, zekâtı istenmez' cümlesi benim açıklamamdır, doğrudan kaynağı yok.
- Hadislerin Türkçesi bana ait anlam aktarımıdır. Buhârî 1403'teki yılan tasvirinin çevirisine bakılmalı.

## İbadet 5. 32 farz

Sayfa: `/ibadet/otuz-iki-farz/` · Dosya: `src/content/konular/otuz-iki-farz.md` · Sayfadaki `[KAYNAK GEREKLİ]` işareti: 0

### Kaynaklar, istenen açıdan farklı ne söylüyor?
- Klasik Hanefî kitapları listedeki sayıları hep aynı vermiyor. el-Hidâye namazda altı farz sayar; Nûru'l-îzâh namazın geçerliliği için 27 şey, gusülde 11 farz sayar. “12” ve toplam “32” ilmihal düzenlemesidir; sayfada böyle yazıldı.
- “6 rükün” de tek biçim değil. İftitah tekbiri el-Hidâye'de altı farzın içinde sayılır ama Hanefîlere göre şarttır. Kâsânî'nin altı rüknünde tekbir yok, yerine rükünden rükne geçiş var. Nûru'l-îzâh dört rükün sayar, son oturuşu “denilmiştir” diye ekler. Harita ilmihal sırasını izler, ayrıntı Derin'dedir.
- Teyemmümün “iki farzı” el-Hidâye'deki iki ayrı cümlenin özetidir. Nûru'l-îzâh niyeti ve iki vuruşu şart, yüz ve kol meshini rükün sayar. Derin'de yazıldı.
- “32”nin bir hadiste geçmediğini aynen söyleyen bir kaynak cümlesi bulmadım. Kaynak (Şengün 2018, s. 10), listeyi kimin ve nasıl sistemleştirdiğinin bilinmediğini söylüyor. “Ayette ya da hadiste geçmez” cümlesi bana ait bir çıkarımdır.
- Bakara 285 ve Nisâ 136 kaderi saymaz; kader maddesinin delili olarak yalnız Cibrîl hadisi gösterildi.

### Bulunamayanlar ve kaynağı eksik yerler
- Metinde [KAYNAK GEREKLİ] bırakılan yer yok.
- TDV İslâm Ansiklopedisi otomatik isteği engelledi (403), kullanılmadı. Diyanet İlmihali'nde 32 farz listesi doğrulanmadı; listenin dağılımı Şengün 2018 ve Kablander 2024 makalelerinden alındı.
- Haritada dört maddenin delil.kaynak alanı boş: Meleklere iman, Kadere iman, Kelime-i şehadet (doğrudan ayet ya da hadisle verildi). İlk üç dışında her maddede eser adı ve adres var.

### Özellikle bakılması gerekenler
- Son oturuşun delili: Ebû Dâvûd 970'teki son cümlenin Hz. Peygamber'e mi İbn Mes'ûd'a mı ait olduğu tartışmalı. Derin'de ve hadis kartında yazılı; anlatım uygun mu?
- Farzı inkâr edenin dinden çıkacağı, terk edenin günahkâr olacağı cümlesi Serahsî'den alındı; genç okur için tonuna bakılmalı.
- “Farz namazda gücü yetenin ayakta durması” ve “Kıraat: Kur'an'dan bir miktar okumak” gibi madde açıklamaları sadeleştirilmiş özettir; miktar ve istisnalar namaz sayfasına bırakıldı.
- Örtünme maddesinde erkek ve kadın için sınırlar yazılmadı, yalnız “örtülmesi gereken yerler” dendi.
- Ağzı çalkalama ve burna su çekmenin gusülde farz oluşu el-Hidâye'nin Mâide 6 yorumuna dayandırıldı. el-Hidâye'nin zikrettiği “ikisi cünüplükte farzdır” rivayetinin sıhhatini araştırmadım, delil olarak kullanmadım. Buhârî 259 uygulamayı gösterir, tek başına farzlığı değil.
- el-Fıkhu'l-ekber'in Ebû Hanîfe'ye aidiyeti “nispet edilen” diye yazıldı.
- Müslim 8 kısaltıldı; çevirinin başındaki parantez hadisin girişinin özetidir.
- Hadislerin Türkçesi ve alıntı aktarımları editör aktarımıdır; Ebû Dâvûd 61 için “hasen li-gayrihî” hükmü Arnaût'undur (senedi tek başına zayıf bulur).
- “İslam'ın şartları: söz, namaz, mal, beden ve yolculukla yapılan ibadet” benzetmesi editöre aittir.

## İbadet 6. Namaz nasıl kılınır?

Sayfa: `/ibadet/namaz-nasil-kilinir/` · Dosya: `src/content/konular/namaz-nasil-kilinir.md` · Sayfadaki `[KAYNAK GEREKLİ]` işareti: 0

### Kaynaklar, istenen açıdan farklı ne söylüyor?
- Ta'dîl-i erkân mezhep içinde tek hükümle geçmiyor. Rükû ve secdedeki sükûnet için en doğru görüş vâcip (İbn Âbidîn, el-İhtiyâr), Ebû Yûsuf'a göre farz. Rükûdan doğrulma ve iki secde arası oturuş için mezhepte meşhur olan ise sünnet; İbnü'l-Hümâm ve sonrakiler vâcip der. Görselde bu iki adım 'vacip' işaretlendi, ayrılık adımda ve gorusAyriligi'nda yazıldı.
- 'En az üç tesbih' sayısını veren Tirmizî 261'in senedi kopuk (Tirmizî söylüyor); zayıf diye işaretlendi, uygulamanın yerleşik olduğu ayrıca yazıldı.
- Elleri göbek altında bağlama hükmünün dayandığı Hz. Ali rivayetinin isnadı Arnaût'a göre zayıf; Derin katmanda açıkça yazıldı.
- Kadın-erkek kılınış farkları için gösterilen hadisi Beyhakî kopuk (munkatı) sayıyor, iki bitişik rivayeti de zayıf. Buhârî de Ümmü'd-Derdâ'nın erkek gibi oturduğunu not ediyor. Hüküm kesin bir hadise değil, örtünme gerekçesine ve mezhep uygulamasına bağlanarak anlatıldı.
- Dille niyet: İmam Muhammed'den 'sünnet' diye aktarılıyor, ama Merâkı'l-felâh bunun Hz. Peygamber'in sünneti olmadığını söylüyor; 'şart değil, yardım ediyorsa söylenebilir' diye yazıldı.

### Bulunamayanlar ve kaynağı eksik yerler
- Metinde [KAYNAK GEREKLİ] bırakılan yer yok.
- Açılamayan kaynaklar: sunnah.com ve TDV İslâm Ansiklopedisi 403 döndürdü. Elbânî hükümleri ve TDV maddeleri kullanılmadı; hükümler Tirmizî'den ve Arnaût dipnotlarından alındı.
- Kadın secdesi rivayeti Ebû Dâvûd'un Merâsîl'inden değil, Beyhakî'nin aynı senetle aktarımından alındı; Merâsîl ayrıca açılmadı.

### Özellikle bakılması gerekenler
- Bütün okunuşlar (Latin harfli) ve Türkçe anlamlar benim yazımım; Sübhâneke, Fâtiha, Kevser, İhlâs, Tahiyyât, Salli-Bârik ve Rabbenâ harf harf kontrol edilmeli.
- Rükûdan doğrulma ve iki secde arası oturuşun 'vâcip' işaretlenmesi uygun mu, yoksa meşhur görüşe göre 'sünnet' mi denmeli?
- İkinci rekâtın 'Rükû ve doğrulmak' ile 'İki secde' adımları birleşik; tek hüküm (farz) taşıyorlar, doğrulma ve oturuşun ayrı hükmü yalnız birinci rekâtta görünüyor.
- Besmele ayrı (1:1, sünnet), Fâtiha 1:2-7 (vâcip) olarak ayrıldı.
- Tek başına kılanın 'Semiallâhü' ile 'Rabbenâ'nın ikisini de söylemesi el-Hidâye'nin 'en doğru' dediği görüşe göre yazıldı; el-İhtiyâr başka rivayetlere daha çok âlimin uyduğunu söylüyor.
- Secdede ayağın yere değmesinin farz oluşu İbn Âbidîn'in 'meşhur' dediği rivayet; vâcip ve sünnet rivayetleri de var.
- İki secde arasında sünnet bir zikir olmadığı ve secdede tesbihten başka duanın nafileye bırakıldığı yazıldı; bugünkü öğretimle uyumuna bakılmalı.
- Selam: vâcip olan yalnız 'es-selâm' sözü, devamı ve iki yana dönmek sünnet diye yazıldı (Merâkı'l-felâh).
- Başka dilde kılma itirazının cevabı: Ebû Hanîfe'nin iki öğrencisinin görüşüne döndüğü rivayeti el-Hidâye'den aktarıldı.
- İbn Mes'ûd'un 'yalnız ilk tekbirde el kaldırdı' rivayeti: Tirmizî hasen diyor, zayıf sayanlar var; kartta 'hasen' yazıldı.
- Sübhâneke rivayeti (Ebû Dâvûd 776) Arnaût'a göre 'sahih li-gayrihî'; kartta 'sahih' seçildi, tartışma notta.

## Sözlük: editör notu olan terimler

Bu notlar sitede okura gösterilmez; tanım onaylanırken göz önünde tutulmalıdır. Dosyalar: `src/content/sozluk/<kimlik>.yaml`.

- **Hades** (`hades`): Tanım editöre ait; kaynak yalnız küçük-büyük hades ayrımını ve teyemmümle ilişkisini gösterir.
- **Hamr** (`hamr`): İçki konusundaki kaynaklardan çıkarıldı; hazır bir sözlük tanımı değildir.
- **İllet** (`illet`): tanımın kaynağı eksik; sayfada `[KAYNAK GEREKLİ]` işareti duruyor.
- **İlmihal** (`ilmihal`): Tanım editöre ait; kaynak bu türü inceler.
- **Mesh** (`mesh`): Tanım editöre ait; kaynak teyemmümdeki kullanımı gösterir.
- **Mevzû (uydurma)** (`mevzu`): Tanım, arama sonucundaki kısmi metinden özetlendi; tam sayfa okunmalı.
- **Münker** (`munker`): Tanım, arama sonucundaki kısmi metinden özetlendi; bazı âlimler terimi daha geniş kullanabilir, kontrol edilmeli.
- **Ruhsat** (`ruhsat`): Tanım bu kullanıma dayanır; usul kitabından alınmadı.
- **Tedrîc** (`tedric`): Kurtubî’nin kullanımından çıkarıldı; hazır bir sözlük tanımı değildir.
