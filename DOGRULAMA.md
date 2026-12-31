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
- Sözlükteki kısa tanımların bir kısmı hazır bir sözlük tanımı değil, kaynağın kullanımından çıkarılmıştır; böyle olanlar tanımda belirtilmiştir.
- Meal henüz seçilip onaylanmadı (şimdilik İzmirli gösteriliyor; ayrıntı `LISANSLAR.md`).

## 1. İçki neden aşama aşama yasaklandı?

Sayfa: `/sorular/icki-yasagi/` · Dosya: `src/content/konular/icki-yasagi.md` · Sayfadaki `[KAYNAK GEREKLİ]` işareti: 0

Bu konu ilk örnek olarak ayrı yürütüldü; ajan raporu yoktur. Görüş ayrılıkları ve zayıf rivayetler sayfanın kendisinde işaretlidir.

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

## 5. Sınır dörtken Peygamberimizin neden dokuz eşi vardı?

Sayfa: `/sorular/peygamberin-evlilikleri/` · Dosya: `src/content/konular/peygamberin-evlilikleri.md` · Sayfadaki `[KAYNAK GEREKLİ]` işareti: 3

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

