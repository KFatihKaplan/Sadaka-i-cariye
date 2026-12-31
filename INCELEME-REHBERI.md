# İnceleme rehberi

Bu rehber, sitenin içeriğini okuyup onaylayacak kişi için yazıldı. Önce siteyi tanıtır, sonra hangi kaynakların
kullanıldığını ve bir bilginin kaynağından nasıl teyit edileceğini anlatır; en sonda konu konu neye bakılacağını listeler.

Sayılar, başlıklar, özetler ve kaynak adları içerik dosyalarından betikle çekildi (`node scripts/inceleme-rehberi.mjs`, son üretim: 2026-12-31).

**Site adresi:** https://kfatihkaplan.github.io/Sadaka-i-cariye/

## 1. Kısaca

- **Arayan Bulur** (geçici ad), Kur'an, kelam, hadis usulü ve ibadet konularını sade bir dille ve görsellerle anlatan, ücretsiz ve reklamsız bir sitedir. Üyelik, izleme, gelir yoktur; sadaka-i câriye niyetiyle hazırlanıyor.
- Hedef okur İslam'a mesafeli, meraklı gençtir. Bu yüzden her konu bir soruyla başlar, kısa bir özetle cevap verir, isteyen aşağıya inip delilleri ve ayrıntıyı okur.
- Şu an sitede **26 konu**, **214 hadis kaydı**, **165 terim**, **194 ayrı kaynak künyesi**, 604 sayfalık Kur'an okuyucu ve iki tam meal var.
- **Hiçbir içerik henüz onaylanmadı.** Her sayfanın üstünde “onaylanmadı” bandı durur; site arama motorlarına kapalıdır ve bağlantısı paylaşılmamaktadır. Onayı yalnız inceleyen kişi verir.

## 2. İçerik nasıl hazırlandı? (açıkça bilinmesi gereken)

- Metinleri bir **yapay zekâ** (Claude) hazırladı. Çalışma kuralı şuydu: hiçbir ayet, hadis, meal, tefsir ya da kaynak bilgisi ezberden yazılmaz; kaynağın internetteki sayfası açılır, oradaki cümle bulunur, sitede o cümleye dayanan anlatım yazılır.
- Arapça alıntılar elle yazılmadı: kaynak sayfasından araçla kopyalanıp dosyalara aktarıldı. Kur'an metni de böyle: Tanzil'den bütün olarak alındı, değiştirilmedi.
- Kaynağı bulunamayan yerlere `[KAYNAK GEREKLİ]` işareti kondu; bu işaretler sayfada görünür.
- **Sınırı:** bu taslağı bugüne kadar hiçbir uzman okumadı. Yapay zekâ kaynağı yanlış anlamış, bir cümleyi bağlamından koparmış ya da Türkçeye eksik aktarmış olabilir. Sitedeki her atıfın yanına özgün cümlenin konmasının sebebi budur: teyit edecek kişi iddiayı kaynağın kendi cümlesiyle yan yana görsün.
- Arapça alıntılar dijital nüshalardan (çoğu shamela.ws, hadislerin bir kısmı sunnah.com) alındı; **basılı nüshalarla karşılaştırılmadı**.

## 3. Sitede neler var?

| Bölüm | Ne var | Adres |
|---|---|---|
| Ana sayfa | Öne çıkan soru, arama, “Beni şaşırt”, bugünün namaz vakti ve hicrî tarih | https://kfatihkaplan.github.io/Sadaka-i-cariye/ |
| Sorular | 15 konu: içki, faiz, miras, çok eşlilik, mürted gibi sık sorulanlar | https://kfatihkaplan.github.io/Sadaka-i-cariye/sorular/ |
| Kelam | 4 konu: Allah'ın varlığı, peygamberlik, Kur'an'ın korunması | https://kfatihkaplan.github.io/Sadaka-i-cariye/kelam/ |
| Hadis usulü | 1 konu: hadis çeşitleri ağacı | https://kfatihkaplan.github.io/Sadaka-i-cariye/hadis-usulu/ |
| İbadet | 6 konu ve araçlar: namaz vakitleri, özel günler, zekât hesabı, 32 farz, namaz nasıl kılınır (Hanefî mezhebine göre) | https://kfatihkaplan.github.io/Sadaka-i-cariye/ibadet/ |
| Kur'an okuyucu | 604 sayfa, Arapça metin ve iki meal; ayet notları | https://kfatihkaplan.github.io/Sadaka-i-cariye/kitaplik/kuran/1/ |
| Kelime testi | “Şu kelime Kur'an'da kaç kez geçer?” iddialarını okurun kendisinin sayabildiği araç | https://kfatihkaplan.github.io/Sadaka-i-cariye/kitaplik/kelime-testi/ |
| Zor kelimeler | 165 terim: kısaca ne demek, bir örnek, nerede geçer | https://kfatihkaplan.github.io/Sadaka-i-cariye/sozluk/ |
| Lisanslar | Kullanılan her dış kaynağın lisansı | https://kfatihkaplan.github.io/Sadaka-i-cariye/lisanslar/ |

**Bir konu sayfasının düzeni:** Özet (en çok 80 kelime) → Açıklama (ayetler, hadisler, hükme varış adımları; hükmün **delili** ile **hikmeti** ayrı başlıkta) → İtirazlar ve cevaplar → Derin (tefsir özetleri, mezhep görüşleri, ayrıntı; kapalı gelir, tıklanınca açılır) → Kaynaklar.

**Üslup hakkında bir not:** Özet ve Açıklama en güçlü delille, kendinden emin bir dille başlar. Çekinceler, görüş ayrılıkları ve zayıf rivayetler **silinmedi**; “İtirazlar ve cevaplar”a ya da Derin katmana taşındı. Sayfayı incelerken bu bölümlere de bakılması gerekir.

## 4. Bir bilgi nasıl teyit edilir?

1. Sitede konu sayfasını açın. Her iddianın altında bir **kaynak satırı** vardır: eser adı, cilt ve sayfa (hadiste kitap ve numara).
2. Kaynak satırındaki **bağlantıya** tıklayın: kaynağın o sayfası yeni sekmede açılır (çoğunlukla shamela.ws).
3. **“Özgün metni göster”**e tıklayın: o sayfadan kopyalanan Arapça (ya da özgün dildeki) cümle açılır. Sitedeki Türkçe anlatım bu cümleye dayanıyor mu, ona bakın.
4. Hadis kartlarında kitap, numara, **sıhhat derecesi** ve o hükmü kimin verdiği yazılıdır. Türkçesi kelime kelime çeviri değil, sitenin kendi anlam aktarımıdır; Arapçasıyla karşılaştırılmalıdır.
5. Ayetlerde Arapça metin Tanzil'den, meal İzmirli ya da Elmalılı'dandır (düğmeyle değişir); ikisi de sitenin yazdığı metin değildir.
6. Bir yanlış gördüğünüzde **sayfanın adını ve cümleyi** not edin; düzeltme o cümlenin geçtiği dosyada yapılır.

Uygun bulunan konu için dosyada `durum: onayli`, `inceleyen` ve `onayTarihi` alanları doldurulur (bunu site sahibi yapar). Bir konunun onaylanması için o konunun hadisleri ve seçili meal de onaylı olmalıdır; değilse site derlenmez ve nedenini söyler.

## 5. Hangi kaynaklar kullanıldı?

Bütün dökümler iki dosyadadır: [KULLANILAN-KAYNAKLAR.md](https://github.com/KFatihKaplan/Sadaka-i-cariye/blob/main/KULLANILAN-KAYNAKLAR.md) (kimden ne kadar alıntı yapıldı) ve [LISANSLAR.md](https://github.com/KFatihKaplan/Sadaka-i-cariye/blob/main/LISANSLAR.md) (her kaynağın lisansı).

### Kur'an metni ve mealler
- **Arapça metin:** Tanzil Project, Uthmani metin (tanzil.net); değiştirilmeden, bütün olarak.
- **Meal 1 (ilk gösterilen):** İsmail Hakkı İzmirli (ö. 1946), *Meânî-i Kur'ân*.
- **Meal 2:** Elmalılı M. Hamdi Yazır (ö. 1942), *Hak Dini Kur'an Dili*'ndeki özgün meal (sadeleştirilmiş sürüm değil).
- İki mealin dijital metni kuranmeali.com'dan alındı; hangi baskıdan geldiği kesin değildir. Elmalılı'nın dijital metninde satırı düşmüş ayetler bulundu; 31 ayet notla işaretlidir. Mealler de onay bekliyor.

### Hadisler
- 214 hadis kaydı var. Kitaplara göre: Buhârî, Sahîh 124 · Müslim b. el-Haccâc, Sahîh 36 · Ebû Dâvûd es-Sicistânî, Sünen 33 · Tirmizî, Sünen (el-Câmiu's-sahîh) 12 · Ahmed b. Hanbel, Müsned 4 · İbn Mâce, Sünen 2 · Kādî İyâz, eş-Şifâ bi-ta‘rîfi hukūkı’l-Mustafâ 1 · İbnü'l-Cevzî, el-Mevzûât 1 · Muhammed Nâsırüddin el-Elbânî, Silsiletü'l-ehâdîsi'd-daîfe ve'l-mevdûa 1.
- Sıhhat derecesine göre: sahih 180 · hasen 15 · zayıf 9 · hasen-sahih 7 · derecesi belirtilmemiş 2 · mevzû (uydurma) 1.
- Derece ve hükmü veren âlim her kartta yazılıdır; çoğu sunnah.com kaydından ya da neşrin tahkik notundan alındı.

### Kaynak künyeleri (tür olarak)
- Fıkıh: 39
- Bilim: 35
- Diğer: 32
- Tarih: 29
- Hadis: 15
- Rapor ve istatistik: 12
- Kelam: 11
- Usul: 9
- Tefsir: 8
- Siyer: 4

### En çok başvurulan 30 eser
| Eser | Tür | Atıf sayısı | Kaç konuda |
|---|---|--:|--:|
| [İbn Kesîr, Tefsîru'l-Kur'âni'l-azîm](https://shamela.ws/book/8473) | Tefsir | 166 | 21 |
| [Kurtubî, el-Câmi' li-ahkâmi'l-Kur'ân](https://shamela.ws/book/20855) | Tefsir | 128 | 19 |
| [el-Mergînânî, el-Hidâye fî şerhi Bidâyeti'l-mübtedî](https://shamela.ws/book/11820) | Fıkıh | 113 | 14 |
| [İbn Kudâme, el-Muğnî](https://shamela.ws/book/8463) | Fıkıh | 105 | 13 |
| [Fahreddin er-Râzî, Mefâtîhu'l-gayb (et-Tefsîru'l-kebîr)](https://shamela.ws/book/23635) | Tefsir | 89 | 14 |
| [İbn Rüşd el-Hafîd, Bidâyetü'l-müctehid ve nihâyetü'l-muktesıd](https://shamela.ws/book/21739) | Fıkıh | 71 | 11 |
| [Taberî, Câmiu'l-beyân an te'vîli âyi'l-Kur'ân](https://shamela.ws/book/7798) | Tefsir | 70 | 12 |
| [İbn Hacer el-Askalânî, Fethu’l-bârî bi-şerhi’l-Buhârî](https://shamela.ws/book/1673) | Hadis | 67 | 8 |
| [Kâsânî, Bedâi'u's-sanâi' fî tertîbi'ş-şerâi'](https://shamela.ws/book/8183) | Fıkıh | 56 | 7 |
| [İbn Âbidîn, Reddü'l-muhtâr ale'd-Dürri'l-muhtâr (Hâşiyetü İbn Âbidîn)](https://shamela.ws/book/21613) | Fıkıh | 49 | 8 |
| [İbn Hacer el-Askalânî, Nüzhetü'n-nazar fî tavdîhi Nuhbeti'l-fiker](https://shamela.ws/book/1565) | Usul | 41 | 1 |
| [Serahsî, Usûlü's-Serahsî](https://shamela.ws/book/6301) | Usul | 40 | 2 |
| [Hasan b. Ammâr eş-Şürünbülâlî, Merâkı'l-felâh şerhu Nûri'l-îzâh](https://shamela.ws/book/412) | Fıkıh | 33 | 1 |
| [Abdullah b. Mahmûd el-Mevsılî, el-İhtiyâr li-ta'lîli'l-Muhtâr](https://shamela.ws/book/1066) | Fıkıh | 32 | 1 |
| [Elmalılı Muhammed Hamdi Yazır, Hak Dini Kur'an Dili](https://archive.org/details/Elmalili-Tefsiri) | Tefsir | 31 | 4 |
| [Pew Research Center (Conrad Hackett ve diğerleri), The Future of World Religions: Population Growth Projections, 2020-2070](https://www.pewresearch.org/wp-content/uploads/sites/20/2026/11/Future-of-World-Religions-2026-FINAL.pdf) | Rapor ve istatistik | 29 | 1 |
| [Corpus Coranicum (Berlin-Brandenburg Bilimler Akademisi), Manuscripta Coranica: Kur'an el yazmaları kataloğu](https://corpuscoranicum.de/) | Bilim | 23 | 1 |
| [Islamic Awareness, The Qur'anic Manuscripts (nüsha sayfaları)](https://www.islamic-awareness.org/quran/text/mss/) | Bilim | 23 | 1 |
| [Türkiye Diyanet Vakfı, TDV İslâm Ansiklopedisi](https://islamansiklopedisi.org.tr/) | Diğer | 22 | 2 |
| [Şah Veliyyullah ed-Dihlevî, el-İnsâf fî beyâni esbâbi'l-ihtilâf](https://shamela.ws/book/422) | Usul | 20 | 1 |
| [Diyanet İşleri Başkanlığı, Vakit Hesaplama sitesi (dinî günler listeleri ve sıkça sorulanlar)](https://vakithesaplama.diyanet.gov.tr/) | Diğer | 19 | 3 |
| [Cessâs, Ahkâmü'l-Kur'ân](https://shamela.ws/book/7370) | Tefsir | 18 | 5 |
| [İbnü'l-Münzir, el-İcmâ'](https://shamela.ws/book/12445) | Fıkıh | 18 | 5 |
| [Mısır Dârü’l-İftâsı, Fetvalar](https://www.dar-alifta.org/) | Fıkıh | 18 | 2 |
| [İbn Kesîr, el-Bidâye ve'n-nihâye](https://shamela.ws/book/4445) | Tarih | 18 | 2 |
| [Din İşleri Yüksek Kurulu, Zekât Sıkça Sorulanlar](https://webdosya.diyanet.gov.tr/ramazan/UserFiles/00000000-0000-0000-0000-000000000000/2017/5/26/0de9ef51-1b0a-4602-bfda-ef68727b299b.pdf) | Fıkıh | 18 | 1 |
| [İbn Sa‘d, et-Tabakātü’l-kübrâ](https://shamela.ws/book/9351) | Tarih | 17 | 1 |
| [İbnü's-Salâh, Ma'rifetü envâi ulûmi'l-hadîs (Mukaddime)](https://shamela.ws/book/22870) | Usul | 17 | 1 |
| [Gazzâlî, el-İktisâd fi'l-i'tikâd](https://shamela.ws/book/9217) | Kelam | 15 | 2 |
| [İbn Abdülber, el-Kâfî fî fıkhi ehli'l-Medîne](https://shamela.ws/book/7367) | Fıkıh | 14 | 4 |

Çağdaş yazar ve kurumlardan (Din İşleri Yüksek Kurulu fetvaları, akademik makaleler, istatistik raporları gibi) yalnız **kısa alıntı** ve bağlantı alındı; tam listesi KULLANILAN-KAYNAKLAR.md'dedir.

## 6. Sahih ya da hasen olmayan rivayetler

Sitede bu rivayetler sahih gibi sunulmaz; kartında derecesi yazar. Yine de her birinin neden ve nerede kullanıldığına bakılması iyi olur.

| Kaynak ve numara | Derece | Hükmü veren | Geçtiği konu |
|---|---|---|---|
| İbn Mâce, Sünen 1388 | zayıf | Şuayb el-Arnaût (Sünen tahkiki): isnadı son derece çürük; İbn Receb (Letâifü’l-meârif): isnadı zayıf | Kandiller ve özel günler |
| Ebû Dâvûd es-Sicistânî, Sünen 2050 | derecesi belirtilmemiş | Şuayb el-Arnaût: “senedi güçlü” (isnâduhû kavî); İbn Hibbân'ın Sahîh'inde de yer alır | İslam 2035'te en kalabalık din mi olacak? |
| Kādî İyâz, eş-Şifâ bi-ta‘rîfi hukūkı’l-Mustafâ c. 1, s. 284 (Tahâvî’den naklen) | zayıf | İbn Kesîr (el-Bidâye, c. 8, s. 569): bütün yollarıyla zayıf ve münker. İbnü'l-Cevzî, Mizzî, İbn Teymiyye ve Elbânî: uydurma. Tahâvî ve Kādî İyâz: sabit | Peygamberimizin mucizeleri |
| Ebû Dâvûd es-Sicistânî, Sünen 330 | zayıf | Şuayb el-Arnaût: isnadı zayıf (râvi Muhammed b. Sâbit el-Abdî) | Teyemmüm nereden geliyor? |
| İbnü'l-Cevzî, el-Mevzûât c. 1, s. 294 | mevzû (uydurma) | İbnü'l-Cevzî: uydurma. İbn Hibbân: aslı yok. İbn Kesîr: büyük hadis hâfızlarından birçoğu reddetmiştir | Peygamberimizin mucizeleri |
| Muhammed Nâsırüddin el-Elbânî, Silsiletü'l-ehâdîsi'd-daîfe ve'l-mevdûa 1128 | zayıf | el-Elbânî: münker. İbn Kesîr (el-Bidâye, c. 4, s. 454): “bu yoldan çok garip” | Peygamberimizin mucizeleri |
| Ahmed b. Hanbel, Müsned 3251 | zayıf | Şuayb el-Arnaût (Müsned tahkiki): isnadı zayıf. İbn Kesîr ise (el-Bidâye, c. 4, s. 451) “isnadı hasen” der | Peygamberimizin mucizeleri |
| Ebû Dâvûd es-Sicistânî, Sünen 689 | zayıf | Şuayb el-Arnaût (Sünen dipnotu, c. 2, s. 23): ıztırab ve râvinin bilinmemesi sebebiyle isnadı zayıf | Hadis çeşitleri |
| Ebû Dâvûd es-Sicistânî, Sünen 4353 | derecesi belirtilmemiş | Şuayb el-Arnaût: İbn Mes’ûd hadisinin lafzıyla sahih; bu senedin râvileri güvenilir, ama “savaşarak çıkan” ifadesini İbrahim b. Tahmân tek başına, alışılmadık biçimde aktarmıştır | Mürted öldürülür mü? |
| Ebû Dâvûd es-Sicistânî, Sünen 1562 | zayıf | Şuayb el-Arnaût (Sünen tahkiki): isnadı zayıf | Zekât hesabı |
| Tirmizî, Sünen (el-Câmiu's-sahîh) 261 | zayıf | Tirmizî: isnadı bitişik değil; Avn b. Abdullah, İbn Mes'ûd ile görüşmemiştir | Namaz nasıl kılınır? |
| Tirmizî, Sünen (el-Câmiu's-sahîh) 641 | zayıf | Tirmizî (Sünen, c. 2, s. 25): isnadında söz var, râvi Müsennâ b. es-Sabbâh zayıf sayılıyor | Hadis çeşitleri |

## 7. Bütün konular için geçerli, bilinen eksikler

- Hadislerin Türkçesi ve namazda okunanların Latin harfli okunuşu ile anlamı sitenin kendi yazımıdır.
- Zor kelimelerdeki “bir örnekle” ve “nerede karşına çıkar” satırları kaynaktan alıntı değil, tanımı somutlaştıran editör cümleleridir. 9 terimin tanımı hazır bir sözlük tanımı değildir ya da kaynağı eksiktir: Hades, Hamr, İllet, İlmihal, Mesh, Mevzû (uydurma), Münker, Ruhsat, Tedrîc (ayrıntı DOGRULAMA.md'nin sonunda).
- Namaz vakitleri güneşin konumundan hesaplanır ve Diyanet'in ilan ettiği saatlerle sınandı (48 vakitte en büyük fark 1 dakika); resmî takvimin yerini tutmaz. İmsak ve yatsı açıları Diyanet'in açıklamasından, temkin dakikaları ise resmî olmayan bir kaynaktandır.
- Özel günlerin tarihleri Diyanet'in ilan ettiği takvimden alındı.
- İbadet sayfaları yalnız Hanefî mezhebine göre yazıldı; dört mezhep ayrı ayrı anlatılmadı.
- Her kelimenin açıklaması ve bütün ayetlerin iniş sebebi yoktur; ayet notları yalnız konu sayfalarındaki kaynaklı metinden derlenir.
- Kur'an tilaveti (ses) yoktur: kullanım hakkı doğrulanmış bir kayıt bulunamadı.

## 8. Konu konu: ne anlatıyor, neye dayanıyor, önce neye bakılmalı?

Her konunun tam kontrol listesi [DOGRULAMA.md](https://github.com/KFatihKaplan/Sadaka-i-cariye/blob/main/DOGRULAMA.md) dosyasında aynı başlıkla durur; aşağıda her konudan ilk üç madde verildi. Maddeler konuyu hazırlayan yapay zekânın kendi notlarıdır; “benim çıkarımım” diyen odur, yani o cümle kaynakta birebir yoktur.

### Sorular

#### İçki neden aşama aşama yasaklandı?

- **Soru:** İçki yasağına hangi ayetlerle, hangi sırayla varıldı?
- **Sayfa:** https://kfatihkaplan.github.io/Sadaka-i-cariye/sorular/icki-yasagi/
- **Sitedeki özet:** İnsanlar içkiye alışkındı; bu yüzden yasak bir anda değil, adım adım geldi. Önce Bakara 219 içkinin günahının faydasından büyük olduğunu bildirdi. Sonra Nisâ 43 sarhoşken namaza yaklaşmayı yasakladı. En sonunda Mâide 90-91 “ondan kaçının” emriyle içkiyi kesin olarak haram kıldı. Ayet gerekçesini de söyler: şeytan içki ve kumarla insanların arasına düşmanlık ve kin sokmak, onları Allah'ı anmaktan ve namazdan alıkoymak ister. Yasak duyurulunca içkiler döküldü, Medine sokaklarında aktı.
- **Dayanak:** 4 ayet referansı · 7 hadis (Ebû Dâvûd es-Sicistânî, Sünen 4, Müslim b. el-Haccâc, Sahîh 2, Buhârî, Sahîh 1)
- **En çok başvurulan kaynaklar:** Taberî, Câmiu'l-beyân an te'vîli âyi'l-Kur'ân (15); İbn Kesîr, Tefsîru'l-Kur'âni'l-azîm (13); Kurtubî, el-Câmi' li-ahkâmi'l-Kur'ân (12); Elmalılı Muhammed Hamdi Yazır, Hak Dini Kur'an Dili (7); Fahreddin er-Râzî, Mefâtîhu'l-gayb (et-Tefsîru'l-kebîr) (7); Cessâs, Ahkâmü'l-Kur'ân (6)
- **Önce bakılacaklar:** bu konu ilk örnek olarak ayrı yürütüldü; ajan raporu yoktur. Görüş ayrılıkları ve zayıf rivayetler sayfanın kendisinde işaretlidir.

#### Faiz neden haram?

- **Soru:** Faiz neden haram kılındı?
- **Sayfa:** https://kfatihkaplan.github.io/Sadaka-i-cariye/sorular/faiz/
- **Sitedeki özet:** Kur'an ticareti helal, ribayı, yani vade karşılığı borca eklenen fazlalığı haram kılar. Ölçüsü iki yönlüdür: ne zulmet ne zulme uğra. Alacaklı anaparasını alır, darda kalana süre tanınır. Hz. Peygamber yasağı uygulamaya kendi amcasının alacağından başladı. Borçta baştan şart koşulan fazlalığın haram olduğunda icmâ vardır. Âlimlerin anlattığı hikmet: zayıfın sıkıntısı kazanca dönmesin, karşılıksız borç verme iyiliği yaşasın, para emek ve ticaretle çoğalsın.
- **Dayanak:** 3 ayet referansı · 4 hadis (Müslim b. el-Haccâc, Sahîh 4) · sayfada 2 yerde `[KAYNAK GEREKLİ]` işareti var
- **En çok başvurulan kaynaklar:** Fahreddin er-Râzî, Mefâtîhu'l-gayb (et-Tefsîru'l-kebîr) (14); Elmalılı Muhammed Hamdi Yazır, Hak Dini Kur'an Dili (12); Kurtubî, el-Câmi' li-ahkâmi'l-Kur'ân (10); Taberî, Câmiu'l-beyân an te'vîli âyi'l-Kur'ân (8); İbn Kesîr, Tefsîru'l-Kur'âni'l-azîm (6); İbn Rüşd el-Hafîd, Bidâyetü'l-müctehid ve nihâyetü'l-muktesıd (5)
- **Önce bakılacaklar** (8 maddeden ilk 3):
  - Banka faizi: Tantâvî'nin 1992 fetvası (caiz) ve Ezher'e bağlı enstitünün 2002 fetvası görüş olarak verildi; El-Gamal'e göre fakihlerin çoğu 2002 fetvasına karşı çıktı. 2002 fetvası birincil metinden değil, El-Gamal'den aktarıldı. Sunumun dengesi kontrol edilmeli.
  - Enflasyon farkı: IIFA 115 ve Varelci'nin yalnız özüne dayanıyor. Din İşleri Yüksek Kurulu'nun birincil metnine ulaşılamadı.
  - İniş olayı Taberî'de İbn Cüreyc'in sözü olarak geçer, sahabi adı yoktur.

#### Zina neden haram?

- **Soru:** Zina neden haram, ondan uzak durmak bizi nasıl korur?
- **Sayfa:** https://kfatihkaplan.github.io/Sadaka-i-cariye/sorular/zina/
- **Sitedeki özet:** Çünkü Kur'an onu açıkça yasaklar, “çirkin iş, kötü yol” diye niteler; âlimler haramlığında birleşir. İsrâ 32 “yapmayın” demekle kalmaz, “yaklaşmayın” der: insanı daha yolun başındayken korur. Âlimlere göre bu yasak çocuğu, nesebi ve aile düzenini korur. Hz. Peygamber, zina için izin isteyen genci yanına oturttu, onunla konuştu ve ona dua etti. Yanlışa düşenin önünde de tövbe kapısı açıktır.
- **Dayanak:** 3 ayet referansı · 7 hadis (Buhârî, Sahîh 4, Müslim b. el-Haccâc, Sahîh 2, Ahmed b. Hanbel, Müsned 1)
- **En çok başvurulan kaynaklar:** İbn Rüşd el-Hafîd, Bidâyetü'l-müctehid ve nihâyetü'l-muktesıd (8); Fahreddin er-Râzî, Mefâtîhu'l-gayb (et-Tefsîru'l-kebîr) (7); İbn Kudâme, el-Muğnî (6); Kurtubî, el-Câmi' li-ahkâmi'l-Kur'ân (5); İbn Kayyim el-Cevziyye, ed-Dâ' ve'd-devâ' (el-Cevâbü'l-kâfî) (5); İbn Kesîr, Tefsîru'l-Kur'âni'l-azîm (3)
- **Önce bakılacaklar** (8 maddeden ilk 3):
  - Şemadaki dönüş yollarını (Nûr 30, Buhârî 5269, 5066, 5233, Müslim 2657, 1695) adımlarla eşleştirmek bizim düzenlememizdir; bir âlimden alınmadı. Görselin altında belirtildi.
  - "Kurma" adımında Buhârî 5269 (içten geçenin bağışlanması) ile Nevevî'nin kalbin düşünmesini mecazî zina sayması yan yana geliyor; dengenin doğru kurulup kurulmadığına bakılmalı.
  - Recm bölümü: İbn Rüşd'ün icmâ aktarımı, dayanağın hadis olduğu ve karşı görüşü Hâricîlerin savunduğu (İbn Kudâme) yazıldı. Çağdaş görüşler araştırılmadı ve sayfada yok.

#### Namaz neden bu kadar önemli?

- **Soru:** Namaz neden bu kadar önemli?
- **Sayfa:** https://kfatihkaplan.github.io/Sadaka-i-cariye/sorular/namaz/
- **Sitedeki özet:** Çünkü namaz, insanın Allah'ı andığı ve O'nun huzurunda durduğu ibadettir. Kur'an onu vakitleri belli bir farz olarak bildirir ve insanı kötülükten alıkoyduğunu söyler. Hz. Peygamber namazı dinin direği diye anar; beş vakti, kapının önünden akan ve günde beş kez yıkanılan bir nehre benzetir. Beş vaktin farz olduğunda Müslümanlar birleşir. Kapı zorlanana da açıktır: Unutan hatırladığında, gücü yetmeyen gücünün yettiği biçimde kılar.
- **Dayanak:** 6 ayet referansı · 9 hadis (Buhârî, Sahîh 4, Müslim b. el-Haccâc, Sahîh 2, Tirmizî, Sünen (el-Câmiu's-sahîh) 2, Ebû Dâvûd es-Sicistânî, Sünen 1)
- **En çok başvurulan kaynaklar:** İbn Kesîr, Tefsîru'l-Kur'âni'l-azîm (17); Kurtubî, el-Câmi' li-ahkâmi'l-Kur'ân (16); İbn Kudâme, el-Muğnî (14); Taberî, Câmiu'l-beyân an te'vîli âyi'l-Kur'ân (7); Fahreddin er-Râzî, Mefâtîhu'l-gayb (et-Tefsîru'l-kebîr) (6); İbn Rüşd el-Hafîd, Bidâyetü'l-müctehid ve nihâyetü'l-muktesıd (4)
- **Önce bakılacaklar** (8 maddeden ilk 3):
  - Namazı tembellikle terk edenin hükmü: klasik kaynaklardaki ölüm ve hapis cezaları gizlenmeden aktarıldı. "Bunlar bir çağrı değildir ve kimseye başkasını yargılama yetkisi vermez" cümlesi editör ifadesidir, kaynağı yoktur; üslup onaylanmalı.
  - Mâlikî görüş mezhebin kendi temel metninden değil, İbn Kudâme'nin aktarımından alındı; yanında Mâlikî İbn Rüşd'ün eleştirisi var. el-Kâfî'de baktığım sayfalarda konu bulunamadı.
  - Hanbelî mezhebinde hangi rivayetin esas olduğu: İbn Kudâme küfür olmadığını doğru bulur; İbn Âbidîn ise mezhep âlimlerinin çoğunun küfür görüşünü seçtiğini aktarır. İkisi de yazıldı.

#### Sınır dörtken Peygamberimizin neden dokuz eşi vardı?

- **Soru:** Sınır dörtken Peygamberimizin neden dokuz eşi vardı?
- **Sayfa:** https://kfatihkaplan.github.io/Sadaka-i-cariye/sorular/peygamberin-evlilikleri/
- **Sitedeki özet:** Hz. Peygamber 25 yaşından yaklaşık 54 yaşına kadar tek eşle yaşadı; bunun 25 yılı, kendisinden büyük ve dul olan Hz. Hatice iledir. Çok eşli dönem, hayatının yalnız son on yılıdır. Bu tablo bir harem hikâyesi değildir: Hz. Âişe dışındaki bütün hanımları daha önce evlenmişti, çoğu duldu. Âlimler, Ahzâb 50’ye dayanarak dörtten fazla eşin yalnız ona özel olduğunda birleşir. Ahzâb 52 ise ona yeni evliliğin kapısını kapatır.
- **Dayanak:** 4 ayet referansı · 16 hadis (Buhârî, Sahîh 10, Ebû Dâvûd es-Sicistânî, Sünen 3, Müslim b. el-Haccâc, Sahîh 2, Tirmizî, Sünen (el-Câmiu's-sahîh) 1) · sayfada 2 yerde `[KAYNAK GEREKLİ]` işareti var
- **En çok başvurulan kaynaklar:** İbn Sa‘d, et-Tabakātü’l-kübrâ (17); İbn Kesîr, Tefsîru'l-Kur'âni'l-azîm (15); Türkiye Diyanet Vakfı, TDV İslâm Ansiklopedisi (10); İbn Hacer el-Askalânî, Fethu’l-bârî bi-şerhi’l-Buhârî (7); Kurtubî, el-Câmi' li-ahkâmi'l-Kur'ân (7); İbn Hişâm, es-Sîretü’n-nebeviyye (5)
- **Önce bakılacaklar** (7 maddeden ilk 3):
  - Hz. Âişe'nin yaşı bölümü en hassas yer: hadisteki 6/9 yaş açıkça yazıldı, 14-18 görüşünün dayandığı rivayetleri TDV'nin sağlam bulmadığı belirtildi. Ton ve "cevabın sınırı" paragrafı okunmalı. Bugün için Ekrem Keleş'in 2018 açıklamasına (kız 17, erkek 18) dayanılıyor; kaynak kurumun kendi metni değil, CNN Türk haberi.
  - "Neden dördünü seçmedi?" cevabındaki ilk gerekçe (boşansalar yeniden evlenemezlerdi) ayetlerden çıkarılan bir yorumdur; sayfada böyle belirtildi.
  - Hz. Safiyye'ye seçenek sunulduğunu anlatan rivayet Vâkıdî yoluyla geliyor; Buhârî 371'de bu konuşma yok. Sayfada yazıldı.

#### Erkek dört kadınla evlenebilirken kadın neden evlenemez?

- **Soru:** Erkek dört kadınla evlenebilirken kadın neden birden çok erkekle evlenemez?
- **Sayfa:** https://kfatihkaplan.github.io/Sadaka-i-cariye/sorular/cok-eslilik/
- **Sitedeki özet:** Kur’an çok eşliliği başlatmadı, sınırladı. Nisâ 3, câhiliye Araplarında üst sınırı olmayan eş sayısını dörde indirdi, adaleti şart koştu ve haksızlıktan korkana tek eşi gösterdi. Bu bir emir değil, şartlı bir izindir. Evli kadının ikinci bir kocayla evlenememesi ise Nisâ 24’e ve âlimlerin görüş birliğine dayanır. Âlimlerin andığı başlıca hikmet, soyların karışmamasıdır. DNA testi babayı sonradan bulur; hüküm ise teste değil ayete dayanır.
- **Dayanak:** 3 ayet referansı · 6 hadis (Buhârî, Sahîh 3, Ebû Dâvûd es-Sicistânî, Sünen 3)
- **En çok başvurulan kaynaklar:** İbn Kesîr, Tefsîru'l-Kur'âni'l-azîm (9); İbn Kudâme, el-Muğnî (8); Kurtubî, el-Câmi' li-ahkâmi'l-Kur'ân (7); Muhammed Reşîd Rızâ (Muhammed Abduh’un dersleriyle), Tefsîrü'l-Menâr (7); Elmalılı Muhammed Hamdi Yazır, Hak Dini Kur'an Dili (6); Taberî, Câmiu'l-beyân an te'vîli âyi'l-Kur'ân (4)
- **Önce bakılacaklar** (10 maddeden ilk 3):
  - Ayetlerdeki cariye ve savaş esiri ifadelerini anlatan kısa bölüm (Nisâ 3 ve 24).
  - Dörtten fazla eşi olana 'dördünü seç' rivayetleri: Buhârî, Gaylân rivayetinin senedini 'mahfuz değil' diye eleştiriyor. İbn Abdülber bu konudaki bütün rivayetleri senetçe kusurlu buluyor. İkisi de metinde yazılı.
  - Ebû Dâvûd 2241 kartı başka ajanın dosyası ve 'sahih (el-Elbânî)' diyor. Baktığım kaynaklarda Arnaût ve İbn Kesîr 'hasen' diyor; derece karara bağlanmalı.

#### Mezhepler neden çıktı?

- **Soru:** Kur'an bir, Peygamber bir; mezhepler neden çıktı?
- **Sayfa:** https://kfatihkaplan.github.io/Sadaka-i-cariye/sorular/mezhepler/
- **Sitedeki özet:** Dört Sünnî fıkıh mezhebi ayrı din değil, aynı Kur'an'ı ve aynı sünneti anlamanın dört yoludur. Farklı anlama daha Hz. Peygamber hayattayken başladı: Sahâbe onun bir sözünü iki türlü anladı, o iki tarafı da azarlamadı. Sonra sahâbe şehirlere dağıldı, her şehirde bir ilim geleneği doğdu. Âlimler çok anlamlı kelimeleri ve kendilerine ulaşan hadisleri farklı kurallarla (usul) değerlendirdi. Bu yüzden abdestte başı meshetmenin farz olduğunda birleşir, ne kadarının yeteceğinde ayrılırlar.
- **Dayanak:** 3 ayet referansı · 4 hadis (Buhârî, Sahîh 3, Müslim b. el-Haccâc, Sahîh 1)
- **En çok başvurulan kaynaklar:** Şah Veliyyullah ed-Dihlevî, el-İnsâf fî beyâni esbâbi'l-ihtilâf (20); İbn Rüşd el-Hafîd, Bidâyetü'l-müctehid ve nihâyetü'l-muktesıd (13); İbn Abdülber, Câmiu beyâni'l-ilm ve fazlih (8); Şâfiî, er-Risâle (6); İbn Kudâme, el-Muğnî (6); İbn Abdülber, el-İntikâ fî fezâili's-selâseti'l-eimmeti'l-fukahâ (4)
- **Önce bakılacaklar** (9 maddeden ilk 3):
  - Ağaçtaki sonuçlar tek cümleye indirildi. Hanbelîlerin üç meselede de birden çok rivayeti var; Mâlikîlerde başın bir kısmının meshini yeterli gören görüş var.
  - Eşe dokunma: Hanefîlerin aşırı yakın temasla ilgili istisnası (el-Muğnî, c. 1, s. 142) sayfada yok. el-Müdevvene'deki elbise üzerinden dokunma ayrıntısı da yazılmadı.
  - Hz. Peygamber'in eşini öpüp abdest almadan namaza çıktığı rivayetin sıhhati tartışmalı; sayfada İbn Rüşd'ün aktardığı ihtilafla verildi.

#### Mürted öldürülür mü?

- **Soru:** Dinden dönen (mürted) öldürülür mü?
- **Sayfa:** https://kfatihkaplan.github.io/Sadaka-i-cariye/sorular/murted/
- **Sitedeki özet:** Hiç Müslüman olmamış biri, ateist de olsa başka dinden de olsa, mürted değildir; bu hüküm onunla ilgili değildir. Kur’an dinden dönen için dünyada bir ceza bildirmez ve dinde zorlama olmadığını söyler. Hiç kimse kendi başına ceza veremez. Hanefîlere göre inkârın karşılığı ahirettedir; dünyadaki ceza savaş tehlikesiyle ilgilidir. Eski Ezher şeyhi Şeltût ve Mısır Dârü’l-İftâsı cezayı inanç değiştirmeye değil, savaşa ve ihanete bağlar. Klasik dört mezhep ise dönüp çağrıya rağmen direnen erkek için ölüm hükmü vermiştir; delilleri ve şartları aşağıdadır.
- **Dayanak:** 3 ayet referansı · 8 hadis (Buhârî, Sahîh 6, Ebû Dâvûd es-Sicistânî, Sünen 2; sahih ya da hasen olmayan: 1) · sayfada 1 yerde `[KAYNAK GEREKLİ]` işareti var
- **En çok başvurulan kaynaklar:** Mısır Dârü’l-İftâsı, Fetvalar (17); İbn Kudâme, el-Muğnî (16); Kâsânî, Bedâi'u's-sanâi' fî tertîbi'ş-şerâi' (10); Serahsî, el-Mebsût (10); Yûsuf el-Karadâvî (IslamOnline aktarımı), er-Ridde ve ukûbetü’l-mürted (8); İbnü'l-Hümâm, Fethu'l-kadîr (el-Hidâye şerhi) (7)
- **Önce bakılacaklar** (8 maddeden ilk 3):
  - Sayfanın genel dengesi ve üç itirazın cevapları. İlk itirazda "İki tarafın da cevaplaması gereken bir soru kalır" denerek soru açık bırakıldı.
  - "Bazı eski metinler, izinsiz davranan kişiye kısas gerekmediğini söyler" cümlesi. Hemen ardından bunun izin olmadığı ve bugün cinayet sayıldığı yazıyor; kalıp kalmayacağına ilahiyatçı karar vermeli.
  - Bakara 256 hakkındaki görüşler: İbn Kesîr, Taberî ve hükmünün kaldırıldığı görüşünün aktarımı.

#### Deve idrarı meselesi nedir?

- **Soru:** Peygamberimiz deve idrarı içmeyi neden önerdi, bugün içilir mi?
- **Sayfa:** https://kfatihkaplan.github.io/Sadaka-i-cariye/sorular/deve-idrari/
- **Sitedeki özet:** Medine'de hastalanan küçük bir göçebe grup Hz. Peygamber'den süt istedi. O da onları develerin yanına gönderdi; süt ve idrar içmelerini söyledi. Sahih hadise göre iyileştiler. Deve idrarı o çağda bilinen bir ilaçtı. Hadis bir hasta grubunun tedavisini anlatır; herkese içme emri vermez. Bugün ise içilmemeli: Dünya Sağlık Örgütü, MERS virüsü nedeniyle deve idrarından kaçınılmasını istiyor; izlenen kanser hastalarında da yarar görülmedi.
- **Dayanak:** 0 ayet referansı · 5 hadis (Buhârî, Sahîh 3, Ahmed b. Hanbel, Müsned 1, Müslim b. el-Haccâc, Sahîh 1)
- **En çok başvurulan kaynaklar:** İbn Hacer el-Askalânî, Fethu’l-bârî bi-şerhi’l-Buhârî (10); en-Nevevî, el-Mecmû' şerhu'l-Mühezzeb (9); Kâsânî, Bedâi'u's-sanâi' fî tertîbi'ş-şerâi' (5); İbn Kayyim el-Cevziyye, Zâdü'l-meâd fî hedyi hayri'l-ibâd (5); İbn Kudâme, el-Muğnî (4); Dünya Sağlık Örgütü (WHO), Middle East respiratory syndrome (MERS) – bilgi notu (4)
- **Önce bakılacaklar** (5 maddeden ilk 3):
  - Peygamberimizin tıp tavsiyelerinin vahiy olup olmadığı: İbn Haldûn (vahiy değil, âdet) ile İbn Kayyim (vahiyden) karşı karşıya verildi. Birinci itirazın cevabı İbn Haldûn'un görüşüyle başlıyor; denge kontrol edilmeli.
  - Hanefî görüşü: Ebû Hanîfe tedavide izin vermez, Ebû Yûsuf tedavi için verir, Muhammed mutlak caiz görür. Reddü'l-muhtâr'da fetvanın ilk ikisinin necislik görüşüne göre olduğu da yazar; sayfaya alınmadı, eklenmesi değerlendirilebilir.
  - Ahmed 2677 ('deve idrarında şifa vardır') tartışmalı: Arnaût bu isnadı zayıf, rivayeti hasen li-gayrihî sayar; Elbânî zayıf sayar. Elbânî'nin hükmü Arnaût'un naklinden alındı, kendi eserinden doğrulanmadı.

#### Teyemmüm nereden geliyor?

- **Soru:** Teyemmüm nereden geliyor, su yokken neden toprak?
- **Sayfa:** https://kfatihkaplan.github.io/Sadaka-i-cariye/sorular/teyemmum/
- **Sitedeki özet:** Teyemmümün kaynağı Kur'an'dır: Nisâ 43 ve Mâide 6, su bulunamadığında temiz toprağa yönelip yüzü ve elleri mesh etmeyi (el gezdirmeyi) bildirir. Mâide 6 amacı da söyler: Allah kullarına darlık değil, temizlik ve nimet diler. Su yoksa namaz bırakılmaz, yolu değişir. Teyemmüm ayeti, Hz. Âişe'nin kaybolan gerdanlığı aranırken susuz kalınan bir yolculukta indi (Buhârî 334). Nasıl yapılacağını Hz. Peygamber uygulayarak öğretti; ümmet caiz olduğunda birleşti.
- **Dayanak:** 2 ayet referansı · 9 hadis (Buhârî, Sahîh 6, Ebû Dâvûd es-Sicistânî, Sünen 3; sahih ya da hasen olmayan: 1)
- **En çok başvurulan kaynaklar:** İbn Kudâme, el-Muğnî (14); İbn Rüşd el-Hafîd, Bidâyetü'l-müctehid ve nihâyetü'l-muktesıd (10); İbn Abdülber, el-Kâfî fî fıkhi ehli'l-Medîne (9); İbn Hacer el-Askalânî, Fethu’l-bârî bi-şerhi’l-Buhârî (8); İbn Kesîr, Tefsîru'l-Kur'âni'l-azîm (7); Kurtubî, el-Câmi' li-ahkâmi'l-Kur'ân (7)
- **Önce bakılacaklar** (9 maddeden ilk 3):
  - Nisâ 43 / Mâide 6 iniş sırası tartışmasının anlatımı.
  - Mâlikî görüş: el-Kâfî iki vuruş ve dirseği tarif eder, tek vuruşu yeterli sayar, bilekte kalmada mezhep içi ihtilaf verir. İbn Rüşd Mâlik'ten 'farz eller, dirsek müstehap' görüşünü nakleder. Görselde bilek-dirsek arası bu yüzden çizgili gösterildi. İbn Kudâme Mâlik'i tek vuruş diyenler arasında sayıyor.
  - Mezhep görüşleri tek birer temel metne (el-Hidâye, Minhâc, el-Kâfî, el-Muğnî) dayanıyor; bugünkü fetvaya esas görüşle karşılaştırılmalı.

#### Oruç neden farz?

- **Soru:** Oruç neden farz?
- **Sayfa:** https://kfatihkaplan.github.io/Sadaka-i-cariye/sorular/oruc/
- **Sitedeki özet:** Çünkü Kur'an orucu açıkça emreder ve amacını da söyler: takva, yani Allah bilinciyle kendini tutabilmek. Hz. Peygamber onu İslam'ın beş esası arasında sayar; farz olduğunda Müslümanlar görüş birliği içindedir. Aynı ayetler Allah'ın kolaylık istediğini de bildirir: Hasta ve yolcu orucu erteler, gücü yetmeyen yaşlı tutmaz. Oruç gündüze aittir; geceleri yemek, içmek ve eşle birliktelik serbesttir.
- **Dayanak:** 5 ayet referansı · 12 hadis (Buhârî, Sahîh 10, Müslim b. el-Haccâc, Sahîh 1, Ebû Dâvûd es-Sicistânî, Sünen 1)
- **En çok başvurulan kaynaklar:** Fahreddin er-Râzî, Mefâtîhu'l-gayb (et-Tefsîru'l-kebîr) (13); İbn Kesîr, Tefsîru'l-Kur'âni'l-azîm (12); Kurtubî, el-Câmi' li-ahkâmi'l-Kur'ân (11); Taberî, Câmiu'l-beyân an te'vîli âyi'l-Kur'ân (10); İbn Kudâme, el-Muğnî (7); İbn Rüşd el-Hafîd, Bidâyetü'l-müctehid ve nihâyetü'l-muktesıd (4)
- **Önce bakılacaklar** (8 maddeden ilk 3):
  - Bakara 184'te nesih mi tahsis mi: Taberî, İbn Abbas ve Kurtubî'nin uzlaştırması doğru aktarıldı mı?
  - Ebû Dâvûd 507 (Muâz rivayeti): Arnaût senedi zayıf, hadisi benzer rivayetle sahih sayıyor. Kartta “sahih” derecesi bu notla verildi; derece yerinde mi?
  - Birinci itirazda Râzî'nin, el-Esamm'ın görüşünü “zayıf değil” saydığı yazıldı (c. 5, s. 249). Râzî çoğunluğun başka görüşte olduğunu da belirtir.

#### Mirasta paylar neden farklı?

- **Soru:** Mirasta kadının ve erkeğin payı neden farklı?
- **Sayfa:** https://kfatihkaplan.github.io/Sadaka-i-cariye/sorular/miras/
- **Sitedeki özet:** Câhiliye düzeninde mirası yetişkin erkekler alırdı; Kur’an kadına da kız çocuğuna da kesin pay verdi. Payı yalnız cinsiyet belirlemez; yakınlık ve kuşak da belirler: anne babayla eşit, kız amcasından fazla alabilir. Oğul ise kızın iki katını alır. Müfessirler bunu en çok geçim yüküyle açıklar: evin geçimi ve mehir erkeğin borcudur, kadının malı kendisinde kalır.
- **Dayanak:** 4 ayet referansı · 6 hadis (Buhârî, Sahîh 5, Tirmizî, Sünen (el-Câmiu's-sahîh) 1)
- **En çok başvurulan kaynaklar:** İbn Rüşd el-Hafîd, Bidâyetü'l-müctehid ve nihâyetü'l-muktesıd (18); İbn Kudâme, el-Muğnî (18); İbnü'l-Münzir, el-İcmâ' (8); İbn Kesîr, Tefsîru'l-Kur'âni'l-azîm (6); Elmalılı Muhammed Hamdi Yazır, Hak Dini Kur'an Dili (6); Kurtubî, el-Câmi' li-ahkâmi'l-Kur'ân (5)
- **Önce bakılacaklar** (12 maddeden ilk 3):
  - Görseldeki dokuz paylaşım ve özellikle koca-anne-baba örneği: çoğunluk ile İbn Abbas görüşü ve İbn Kudâme'nin 'icma olmasaydı delil İbn Abbas'la olurdu' anlamındaki sözü.
  - Avl anlatımı ve İbn Abbas'ın karşı görüşü.
  - Red ve müşterike (öz kardeşlerin ana bir kardeşlere ortak olması) hakkındaki dört mezhep özeti; Şâfiîlerde sonraki âlimlerin fetvası.

#### Kur'an'ın Tevrat ve İncil'den farkı ne?

- **Soru:** Kur'an'ın Tevrat ve İncil'den farkı ne? Bugüne nasıl ulaştı?
- **Sayfa:** https://kfatihkaplan.github.io/Sadaka-i-cariye/sorular/kuranin-korunmasi/
- **Sitedeki özet:** Kur'an, Hz. Peygamber hayattayken ezberlendi ve yazıldı; vefatından sonraki yirmi yıl içinde tek metin olarak çoğaltıldı. Bunun izi elimizde: Parşömeni karbon-14 ile 7. yüzyıla tarihlenen Kur'an sayfaları ve hicrî 1.–2. yüzyıla tarihlenen, metnin neredeyse tamamını içeren nüshalar bugün dünyanın kütüphane ve müzelerinde duruyor. Bugünkü İnciller ise Hz. İsa'dan sonra başkalarınca yazıldı. İbranice Kutsal Kitap'ın bugüne ulaşan en eski tam nüshası MS 1010 tarihlidir. Müslümanlar Tevrat ve İncil'in aslının da Allah'tan geldiğine inanır.
- **Dayanak:** 2 ayet referansı · 7 hadis (Buhârî, Sahîh 7)
- **En çok başvurulan kaynaklar:** Corpus Coranicum (Berlin-Brandenburg Bilimler Akademisi), Manuscripta Coranica: Kur'an el yazmaları kataloğu (23); Islamic Awareness, The Qur'anic Manuscripts (nüsha sayfaları) (23); Türkiye Diyanet Vakfı, TDV İslâm Ansiklopedisi (12); İbn Hacer el-Askalânî, Fethu’l-bârî bi-şerhi’l-Buhârî (9); Michael Josef Marx, Tobias J. Jocham, Radiocarbon (14C) Dating of Qurʾān Manuscripts (8); Süyûtî, el-İtkân fî ulûmi'l-Kur'ân (8)
- **Önce bakılacaklar** (8 maddeden ilk 3):
  - Tahrifin kapsamı: İbn Hacer'in saydığı dört görüşün ve İbn Teymiyye'ye nispet edilen görüşün (İbn Hacer aktarımı) sunumu.
  - İbn Abbas'a nispet edilen iki söz birbirine ters: Buhârî 7523 ve “kimse lafzı yok edemez” cümlesi. İbn Hacer ikincisinin Buhârî'nin kendi sözü olabileceğini söyler.
  - “Hepsi uydurma demek İslamî bir ölçü değildir” cümlesi ve Mâide 47 itirazına verilen cevap.

#### İslam 2035'te en kalabalık din mi olacak?

- **Soru:** İslam 2035'te en kalabalık din mi olacak?
- **Sayfa:** https://kfatihkaplan.github.io/Sadaka-i-cariye/sorular/musluman-nufusu/
- **Sitedeki özet:** Evet. Pew Araştırma Merkezi'nin Kasım 2026 projeksiyonuna göre Müslümanlar 2035'e kadar dünyanın en kalabalık dinî topluluğu olacak: 2,57 milyar Müslüman, 2,52 milyar Hristiyan. Büyümenin kaynağı doğumlar ve genç nüfus. Rapora göre Müslüman yetiştirilenlerin %99'u da yetişkinken kendini Müslüman saymaya devam ediyor. Kur'an ise insanı kalabalığa değil, hakikate uymaya çağırır.
- **Dayanak:** 0 ayet referansı · 3 hadis (Ebû Dâvûd es-Sicistânî, Sünen 2, Müslim b. el-Haccâc, Sahîh 1; sahih ya da hasen olmayan: 1)
- **En çok başvurulan kaynaklar:** Pew Research Center (Conrad Hackett ve diğerleri), The Future of World Religions: Population Growth Projections, 2020-2070 (29); Taberî, Câmiu'l-beyân an te'vîli âyi'l-Kur'ân (3); Pew Research Center, The Future of World Religions: Population Growth Projections, 2010-2050 (2); İbn Kesîr, Tefsîru'l-Kur'âni'l-azîm (1); Fahreddin er-Râzî, Mefâtîhu'l-gayb (et-Tefsîru'l-kebîr) (1)
- **Önce bakılacaklar** (6 maddeden ilk 3):
  - En'âm 116: Taberî ayeti, o dönemde müşriklerin kendi putları için kestiklerini yemeye çağırması bağlamında açıklar. "Bir görüşün değeri taraftar sayısıyla değil deliliyle ölçülür" çıkarımı sayfanın kendi yorumudur; uygunluğuna bakılmalı.
  - Müslim 220: "Sayı ölçü olsaydı o peygamberin haksız olması gerekirdi" cümlesi bizim çıkarımımızdır, bir şârihten alınmadı. Hadisin yalnız baş tarafı verildi.
  - Ebû Dâvûd 4297 (sel köpüğü): Arnaût "hasen hadis, bu senedi zayıf" diyor. Sevbân'ın kendi sözü olarak aktarıldığı rivayetler de var; notta yazıldı.

#### Kur'an'daki kelime sayıları: hangisi tutuyor?

- **Soru:** Kur'an'da “gün” 365, “ay” 12 kez mi geçiyor? Kelime sayıları tutuyor mu?
- **Sayfa:** https://kfatihkaplan.github.io/Sadaka-i-cariye/sorular/kelime-sayilari/
- **Sitedeki özet:** Evet, bu sayılar metinde var. “Gün” ek almamış tekil hâliyle tam 365, “ay” tekil olarak 12 kez geçer. Tekil “erkek” ve “kadın” 24'er, “dünya” ve “âhiret” 115'er kezdir. “Melek” ve “şeytan” bütün biçimleriyle 88'er kez geçer. Kural değişince sayı da değişir: “gün”ün bütün tekilleri 445 eder. Her çift de eşit değildir: gündüz 57, gece 92. Aşağıda kuralı seç, ayet ayet kendin say.
- **Dayanak:** 0 ayet referansı · 0 hadis
- **En çok başvurulan kaynaklar:** Kurtubî, el-Câmi' li-ahkâmi'l-Kur'ân (13); Tanzil Project, Tanzil Quran Text (Uthmani, sürüm 1.1) (8); Gânim Kaddûrî el-Hamed (çev. Halil Salamoğlu), Kur'an-ı Kerim'in Sayı İ'cazı: Tevehhüm mü Gerçek mi? (8); İslamQA, Kelime havle'l-i'câzi'l-adedî fi'l-Kur'ân (Soru 69741) (6); Sorularla İslamiyet, Mucizeler Kaynağı Kur'ân-ı Kerim'in Matematiksel Mucizesi (4); Osman Nuri Topbaş, Cihan Semâmızda Bâkî Kalan Hoş Sedâlar'dan: Kur'an-ı Kerim'de Kelime Sayılarının Mucizevi Uyumu (2)
- **Önce bakılacaklar** (6 maddeden ilk 3):
  - Sonuç cümlesinin tonu: 'kesin bir mucize delili olarak sunulmamalı'. Sayı uyumunu delil sayanların görüşü (Nevfel, kısmen Gânim Kaddûrî) de sayfada var; denge uygun mu?
  - Bakara 239 ve Hac 27'deki 'ricâl', 'yaya' anlamıyla ayrıldı (Kurtubî 3/223, 12/38). Kurtubî 'râcil veya racül'ün çoğulu diyor; ayırma kararı bizim.
  - Enfâl 42'deki 'dünyâ' (vadinin yakın yamacı) ve Sâd 7'deki 'âhire' (son din) 115'er sayısının içinde. Anlama göre ayıklama yapılmadı, yalnız not düşüldü. Sâd 7 için Kurtubî başka yorumlar da aktarıyor.

### Kelam

#### Evrende düzen mi var, kaos mu?

- **Soru:** Evrende düzen mi var, kaos mu?
- **Sayfa:** https://kfatihkaplan.github.io/Sadaka-i-cariye/kelam/duzen-ve-kaos/
- **Sitedeki özet:** Evrende düzen var ve bilimdeki “kaos” bunu bozmaz. Çünkü bilimde kaos kuralsızlık değildir: Yasaya uyan bir sistemin, başlangıçtaki küçücük farkı hızla büyütmesidir. “Evren kaos, öyleyse yaratıcı yok” itirazı kelimeyi bambaşka bir anlamda kullanır. Ölçebildiğimiz kadarıyla doğa, çok uzak gökadalarda da aynı yasalarla işler. Gazzâlî ve Râzî gibi kelam âlimleri bu düzenden, bilen ve kudretli bir Yaratıcı'ya ulaşır (nizam delili): Düzgün bir yazı nasıl yazanın bilgisini gösterirse, düzenli evren de Yapan'ını gösterir.
- **Dayanak:** 2 ayet referansı · 0 hadis
- **En çok başvurulan kaynaklar:** Fahreddin er-Râzî, Mefâtîhu'l-gayb (et-Tefsîru'l-kebîr) (6); David Hume, Dialogues Concerning Natural Religion (6); Del Ratzsch, Jeffrey Koperski, Teleological Arguments for God’s Existence (5); Kurtubî, el-Câmi' li-ahkâmi'l-Kur'ân (4); Gazzâlî, el-İktisâd fi'l-i'tikâd (4); Robert Bishop, Chaos (3)
- **Önce bakılacaklar** (6 maddeden ilk 3):
  - Gazzâlî (ateş fail değildir, birliktelik zorunlu değildir) ile İbn Rüşd (sebepleri kaldıran aklı kaldırır) arasındaki tartışmanın özeti dengeli mi? 'İki görüşe göre de bilimsel açıklama ile yaratma rakip olmak zorunda değildir' cümlesi editör yorumudur.
  - Mâtürîdî kaynaklara bakılmadı; kelam tarafı Gazzâlî, Râzî ve İbn Rüşd ile sınırlı. İstenirse Kitâbü't-Tevhîd'den bir görüş eklenebilir.
  - 'Düzen tek başına Yaratıcı'nın birliğini ve vahyi ispatlamaz' cümlesi ve 'kelam kitapları bunlar için ayrı deliller kurar' ifadesi (ikincisi atıfsızdır).

#### Hz. Muhammed’in peygamberliği akılla nasıl temellendirilir?

- **Soru:** Hz. Muhammed’in peygamberliği akılla nasıl temellendirilir?
- **Sayfa:** https://kfatihkaplan.github.io/Sadaka-i-cariye/kelam/peygamberligin-delilleri/
- **Sitedeki özet:** Hayatı ve getirdiği Kur’an ile. Kureyş ona “Senden doğruluktan başka bir şey görmedik” dedi. Davası için ağır bedel ödedi. Fetihlerden sonra bile sade yaşadı; vefatında zırhı rehindeydi. Geceleri ayakları çatlayıncaya kadar namaz kıldı. Yalancı ya da çıkarcı biri böyle yaşamaz. Yanılmış da değildi: Kur’an’ın benzeri getirilemedi, yenilmiş Rumların yeniden kazanacağı haberi gerçekleşti. Gazzâlî’nin dediği gibi, peygamber hâllerinden tanınır. Bu işaretlerin hepsi aynı sonucu gösterir: O, doğru söylüyordu.
- **Dayanak:** 3 ayet referansı · 16 hadis (Buhârî, Sahîh 14, Tirmizî, Sünen (el-Câmiu's-sahîh) 2)
- **En çok başvurulan kaynaklar:** İbn Kesîr, Tefsîru'l-Kur'âni'l-azîm (12); Taberî, Câmiu'l-beyân an te'vîli âyi'l-Kur'ân (9); İbn Teymiyye, Şerhu’l-Akīdeti’l-İsfahâniyye (8); A. A. Vasiliev, A History of the Byzantine Empire (7); Fahreddin er-Râzî, Meâlimü usûli’d-dîn (6); İbn Hişâm, es-Sîretü’n-nebeviyye (5)
- **Önce bakılacaklar** (9 maddeden ilk 3):
  - Kartların altındaki 'Bu delil hangi açıklamayı zayıflatır?' ölçüsü benim değerlendirmem, kaynaktan alınmadı; sayfada da böyle yazıyor. Uygun olup olmadığına bakılmalı.
  - Genel çerçeve: 'Bu, matematikteki gibi zorlayıcı bir ispat değildir' ve 'hiçbir kart tek başına ispat değildir' ifadeleri kelam açısından onay ister. Râzî, Kur'an mucizesi için 'kesin delil' der.
  - İsrâ 73-74: Taberî, Hz. Peygamber'in müşriklere az kalsın yaklaşacağını söyleyen rivayetler aktarır. İsmet (peygamberlerin korunmuşluğu) konusuyla ilgili olduğu için Tefsir özetlerindeki ifade dikkatle okunmalı.

#### Peygamberimizin mucizeleri

- **Soru:** Peygamberimizin mucizelerinden hangileri sağlam kaynağa dayanır?
- **Sayfa:** https://kfatihkaplan.github.io/Sadaka-i-cariye/kelam/mucizeler/
- **Sitedeki özet:** Peygamberimizin en büyük mucizesi Kur'an'dır: Araplara benzerini getirmeleri için meydan okudu, getiremediler. Bu mucize bugün de elimizdedir. Kur'an ayrıca gece yolculuğunu anar, yenilen Rumların galip geleceğini önceden haber verir. Ay'ın yarılması, suyun parmaklarının arasından kaynaması, az yemeğin kalabalığı doyurması ve hurma kütüğünün inlemesi sahih hadislerle gelir. Hadis âlimleri her anlatıyı tek tek tartmış, sağlamını zayıfından ayırmıştır.
- **Dayanak:** 5 ayet referansı · 14 hadis (Buhârî, Sahîh 8, Müslim b. el-Haccâc, Sahîh 2, Ahmed b. Hanbel, Müsned 1, Muhammed Nâsırüddin el-Elbânî, Silsiletü'l-ehâdîsi'd-daîfe ve'l-mevdûa 1, Kādî İyâz, eş-Şifâ bi-ta‘rîfi hukūkı’l-Mustafâ 1, İbnü'l-Cevzî, el-Mevzûât 1; sahih ya da hasen olmayan: 4)
- **En çok başvurulan kaynaklar:** İbn Hacer el-Askalânî, Fethu’l-bârî bi-şerhi’l-Buhârî (19); İbn Kesîr, Tefsîru'l-Kur'âni'l-azîm (16); Fahreddin er-Râzî, Mefâtîhu'l-gayb (et-Tefsîru'l-kebîr) (9); İbn Kesîr, el-Bidâye ve'n-nihâye (8); Kādî İyâz, eş-Şifâ bi-ta‘rîfi hukūkı’l-Mustafâ (7); Ali Bakkal, Hz. Peygamber’in Hissî Mûcizesi Var Mı? (6)
- **Önce bakılacaklar** (9 maddeden ilk 3):
  - Kamer 1'in yorum ihtilafının sunuluşu.
  - İsrâ'nın beden/ruh ihtilafı ve Hz. Âişe ile Muâviye'ye nispet edilen görüş.
  - Güneşin dönmesi rivayeti: Hz. Ali'yle ilgili olduğu için hassas, ihtilafın dili kontrol edilmeli.

#### Teselsül nedir?

- **Soru:** Teselsül nedir? Sebepler zinciri sonsuza kadar geriye gidebilir mi?
- **Sayfa:** https://kfatihkaplan.github.io/Sadaka-i-cariye/kelam/teselsul/
- **Sitedeki özet:** Teselsül, sebepler zincirinin geriye doğru hiç bitmeden uzamasıdır. Kelam âlimlerinin cevabı nettir: Böyle bir zincir olamaz. Her halka varlığını bir öncekinden ödünç alıyorsa, varlığı ödünç almadan veren biri gerekir. O, hiçbir şeye muhtaç olmayan Allah'tır; Kur'an O'nu “el-Evvel” diye anar: O'ndan önce hiçbir şey yoktur. “Allah'ı kim yarattı?” sorusu da burada çözülür: Yokken var olanın bir sebebi olur; Allah ise hep vardı.
- **Dayanak:** 2 ayet referansı · 3 hadis (Buhârî, Sahîh 3)
- **En çok başvurulan kaynaklar:** Bruce Reichenbach, Cosmological Argument (12); Gazzâlî, el-İktisâd fi'l-i'tikâd (11); Fahreddin er-Râzî, Meâlimü usûli’d-dîn (8); Sa‘düddîn et-Teftâzânî, Şerhu'l-Makāsıd (8); Kurtubî, el-Câmi' li-ahkâmi'l-Kur'ân (7); İbn Teymiyye, Der'u teâruzi'l-akl ve'n-nakl (6)
- **Önce bakılacaklar** (7 maddeden ilk 3):
  - “İki ayrı teselsül” bölümü: İbn Teymiyye'nin olaylar zinciri (havâdis lâ evvele lehâ) hakkındaki görüşü ile İbn Hacer'in buna yönelik sert ifadesi (Fethu'l-bârî 13/410) yan yana veriliyor. Dengesi kontrol edilmeli.
  - İkinci itiraz: Teftâzânî'nin “on adam” itirazını orada cevapsız bıraktığı yazıldı. Bu, s. 165-169'un okunmasına dayanır; eserin başka yerinde cevap verip vermediği taranmadı.
  - Gazzâlî'nin Tehâfüt'teki sözleri filozoflara karşı tartışma (ilzam) içindir. s. 155-156'daki iki alıntı filozofların ağzındandır ve metinde böyle belirtildi.

### Hadis usulü

#### Hadis çeşitleri

- **Soru:** Hadisler neden sahih, hasen, zayıf diye ayrılır?
- **Sayfa:** https://kfatihkaplan.github.io/Sadaka-i-cariye/hadis-usulu/hadis-cesitleri/
- **Sitedeki özet:** Kur'an, güvenilmez kişinin haberini araştırmayı ister. Hadis âlimleri de, Hz. Peygamber'e söylemediği bir söz yüklenmesin diye haberleri tek tek sınadı. Beş soru sordular: Râviler dürüst mü? Bellekleri sağlam mı? Zincir kopuksuz mu? Daha güçlü rivayete aykırılık var mı? Gizli kusur var mı? Hepsinden geçen hadis sahihtir. Belleği bir derece hafif râvininki hasendir; ikisi de delildir. Bu şartları taşımayan zayıftır. Hanefî usulcüler bir soru daha ekler: Haber Kur'an'la ve yaygın sünnetle uyuşuyor mu?
- **Dayanak:** 1 ayet referansı · 24 hadis (Buhârî, Sahîh 11, Ebû Dâvûd es-Sicistânî, Sünen 6, Müslim b. el-Haccâc, Sahîh 4, Tirmizî, Sünen (el-Câmiu's-sahîh) 3; sahih ya da hasen olmayan: 2) · sayfada 1 yerde `[KAYNAK GEREKLİ]` işareti var
- **En çok başvurulan kaynaklar:** İbn Hacer el-Askalânî, Nüzhetü'n-nazar fî tavdîhi Nuhbeti'l-fiker (41); Serahsî, Usûlü's-Serahsî (32); İbnü's-Salâh, Ma'rifetü envâi ulûmi'l-hadîs (Mukaddime) (17); Abdülazîz el-Buhârî, Keşfü'l-esrâr an Usûli Fahri'l-İslâm el-Pezdevî (14); Müslim b. el-Haccâc, Sahîh (5); Şâfiî, er-Risâle (4)
- **Önce bakılacaklar** (9 maddeden ilk 3):
  - Ebû Hüreyre'nin "ezberiyle tanınan, fıkhı az" sınıfında anılması. Serahsî'nin "maâzallah" kaydı, Kerhî'nin farklı görüşü ve onun fakih olduğu savunması birlikte verildi; ton kontrol edilmeli.
  - Mess-i zeker (Büsre), şahit ve yemin, taze hurma, musarrât: Sahih sayılan ya da Buhârî/Müslim'de geçen hadislerle Hanefîlerin neden amel etmediği anlatılıyor.
  - Arz (hadisi Kur'an'a sunma) rivayeti: Şâfiî'nin reddi ve Yahya b. Maîn'e nispet edilen "zındıklar uydurdu" sözü.

### İbadet

#### Namaz vakitleri

- **Soru:** Namaz vakitleri neye göre belirlenir?
- **Sayfa:** https://kfatihkaplan.github.io/Sadaka-i-cariye/ibadet/namaz-vakitleri/
- **Sitedeki özet:** Güneşe göre. Tan yeri ağarınca sabah, güneş tepe noktasını geçince öğle, gölgeler uzayınca ikindi, güneş batınca akşam, ufuktaki son aydınlık kaybolunca yatsı girer. Kur'an bu vakitlere işaret eder; Hz. Peygamber başlangıç ve bitişlerini iki gün üst üste kılarak göstermiştir. Takvimdeki saatler, bu gök olaylarının bulunduğun yer için hesaplanmış hâlidir. Bu yüzden ezan her şehirde başka saatte okunur ve her gün biraz kayar.
- **Dayanak:** 4 ayet referansı · 5 hadis (Müslim b. el-Haccâc, Sahîh 3, Tirmizî, Sünen (el-Câmiu's-sahîh) 1, Buhârî, Sahîh 1)
- **En çok başvurulan kaynaklar:** el-Mergînânî, el-Hidâye fî şerhi Bidâyeti'l-mübtedî (17); İbn Âbidîn, Reddü'l-muhtâr ale'd-Dürri'l-muhtâr (Hâşiyetü İbn Âbidîn) (9); Kâsânî, Bedâi'u's-sanâi' fî tertîbi'ş-şerâi' (7); T.C. Diyanet İşleri Başkanlığı, İmsak vakti hakkında basın açıklaması (17 Temmuz 2013) (7); Kurtubî, el-Câmi' li-ahkâmi'l-Kur'ân (6); İbn Kesîr, Tefsîru'l-Kur'âni'l-azîm (4)
- **Önce bakılacaklar** (9 maddeden ilk 3):
  - İkindide Ebû Hanîfe ile iki öğrencisinin farkı ve mezhepte hangisiyle fetva verildiği: ed-Dürrü'l-muhtâr'daki Feyz nakli ile İbn Âbidîn'in itirazı doğru yansıtılmış mı? “Diyanet takvimine göre ikindi kılanın namazı iki imamın görüşüne göre vaktindedir” cümlesi benim çıkarımımdır.
  - Kâsânî'nin, Cibrîl hadisindeki “ikinci gün öğleyi dünkü ikindi vaktinde kıldı” ayrıntısını mensuh sayması.
  - Yatsı vaktinin oluşmadığı yerler: mezhepte sahih sayılan iki görüş ve “ilkinin ek desteği var” ifadesi (Reddü'l-muhtâr, c. 1, s. 362-365).

#### Ramazan neden geri gider?

- **Soru:** Ramazan neden her yıl yaklaşık on bir gün erken gelir?
- **Sayfa:** https://kfatihkaplan.github.io/Sadaka-i-cariye/ibadet/ramazan-neden-geri-gider/
- **Sitedeki özet:** Çünkü Ramazan güneşe değil aya bağlıdır. On iki ay yaklaşık 354 gün, mevsimlerin yılı ise 365 gün sürer; aradaki on bir gün Ramazan'ı her yıl öne çeker. Bu bir takvim hatası değil: Kur'an hilalleri vakit ölçüsü sayar, yılı on iki ay olarak bildirir ve bu düzenle oynamayı reddeder. Sonuç güzeldir: Ramazan yaklaşık otuz üç yılda bütün mevsimleri dolaşır.
- **Dayanak:** 4 ayet referansı · 4 hadis (Buhârî, Sahîh 4)
- **En çok başvurulan kaynaklar:** Cessâs, Ahkâmü'l-Kur'ân (8); Fahreddin er-Râzî, Mefâtîhu'l-gayb (et-Tefsîru'l-kebîr) (8); Diyanet İşleri Başkanlığı, Vakit Hesaplama sitesi (dinî günler listeleri ve sıkça sorulanlar) (8); İbn Kesîr, Tefsîru'l-Kur'âni'l-azîm (7); L. E. Doggett, Calendars (Explanatory Supplement to the Astronomical Almanac, ed. P. K. Seidelmann) (5); İbn Âbidîn, Reddü'l-muhtâr ale'd-Dürri'l-muhtâr (Hâşiyetü İbn Âbidîn) (5)
- **Önce bakılacaklar** (9 maddeden ilk 3):
  - Hilalin hesapla belirlenmesi: İbn Âbidîn'in şerh ettiği metinde hesapçıların sözüne itibar edilmez, Diyanet ise görülebilirliği hesaplayarak takvim yapar. Derin katmanda ikisi de yazıldı; ifadenin dengesine bakılmalı.
  - 'Diyanet görmeyi ölçü alıp nerede görülebileceğini hesapla belirler' cümlesi Diyanet açıklamasının bizim özetimizdir.
  - İhtilâf-ı metâli' alıntısı (Dürrü'l-muhtâr metni, Reddü'l-muhtâr c. 2, s. 393) aynı cümlede hilalin gündüz görülmesini de anıyor. Sayfada yalnız doğuş yerleri kısmı kullanıldı.

#### Kandiller ve özel günler

- **Soru:** Kandiller ve özel günler ne anlama gelir?
- **Sayfa:** https://kfatihkaplan.github.io/Sadaka-i-cariye/ibadet/kandiller-ve-ozel-gunler/
- **Sitedeki özet:** Kur’an, Kadir Gecesi’ni bin aydan hayırlı bir gece olarak anar. Ramazan ve Kurban bayramları ile arefe ve aşure orucu hadislerle sabittir. Miraç gecesi, beş vakit namazın farz kılındığı yolculuğu hatırlatır. Berat bağışlanmaya, Regaib Ramazan’a hazırlığa, Mevlid Peygamber sevgisine vesiledir. “Kandil” adı, Osmanlı’da bu gecelerde camilerin kandillerle aydınlatılmasından gelir. Kandillere özel bir namaz yoktur; dua, tövbe, Kur’an ve nafile namazla değerlendirilir.
- **Dayanak:** 0 ayet referansı · 20 hadis (Buhârî, Sahîh 12, Müslim b. el-Haccâc, Sahîh 5, İbn Mâce, Sünen 2, Ebû Dâvûd es-Sicistânî, Sünen 1; sahih ya da hasen olmayan: 1)
- **En çok başvurulan kaynaklar:** İbn Âbidîn, Reddü'l-muhtâr ale'd-Dürri'l-muhtâr (Hâşiyetü İbn Âbidîn) (19); İbn Kesîr, Tefsîru'l-Kur'âni'l-azîm (18); Din İşleri Yüksek Kurulu, Mübarek gün ve geceler ile kandillere dair fetvalar (13); İbn Kesîr, el-Bidâye ve'n-nihâye (10); İbn Receb el-Hanbelî, Letâifü'l-meârif fîmâ li-mevâsimi'l-âm mine'l-vezâif (9); Diyanet İşleri Başkanlığı, Vakit Hesaplama sitesi (dinî günler listeleri ve sıkça sorulanlar) (8)
- **Önce bakılacaklar** (10 maddeden ilk 3):
  - İbn Mâce 1388: Din İşleri Yüksek Kurulu'nun kandil fetvası bu hadisi zayıflığını belirtmeden delil gösteriyor; Arnaût isnadını 'son derece çürük' sayıyor. Sayfa zayıf diye yazdı. Bu ifade uygun mu?
  - Hanefî metni bu gecelerde mescitte toplanıp nafile kılmayı mekruh sayıyor (Reddü'l-muhtâr c. 2, s. 26). Bugünkü camilerdeki kandil programlarıyla ilişkisi hassas; Derin katmanda duruyor.
  - Berat: 'mendup' hükmü, Hicaz âlimlerinin itirazı ve 'kader o gece yazılır' inancının ele alınışı.

#### Zekât hesabı

- **Soru:** Zekât kime düşer, ne kadar verilir?
- **Sayfa:** https://kfatihkaplan.github.io/Sadaka-i-cariye/ibadet/zekat/
- **Sitedeki özet:** Zekât, malının içindeki yoksul payıdır; Kur'an onu namazla yan yana emreder. Temel ihtiyaçların ve borçların çıktıktan sonra elinde 24 ayar 80,18 gram altın değerinde para, altın, gümüş ya da ticaret malı varsa ve üzerinden bir kamerî yıl geçtiyse, kırkta birini (% 2,5) verirsin. Oturduğun ev, bindiğin araba, giydiğin elbise hesaba girmez. Hanefî mezhebine göre altın takılar girer. Zekât, başta yoksullar, ayette sayılan kimselere verilir.
- **Dayanak:** 4 ayet referansı · 9 hadis (Buhârî, Sahîh 5, Ebû Dâvûd es-Sicistânî, Sünen 3, Müslim b. el-Haccâc, Sahîh 1; sahih ya da hasen olmayan: 1)
- **En çok başvurulan kaynaklar:** el-Mergînânî, el-Hidâye fî şerhi Bidâyeti'l-mübtedî (26); Kâsânî, Bedâi'u's-sanâi' fî tertîbi'ş-şerâi' (24); Din İşleri Yüksek Kurulu, Zekât Sıkça Sorulanlar (18); Din İşleri Yüksek Kurulu, Zekât ve sadaka hakkındaki fetvalar (6); İbnü'l-Münzir, el-İcmâ' (5); Diyanet İşleri Başkanlığı, Hadislerle İslâm, “Zekâta tabi mallar ve zekât nisabı” bölümü (3)
- **Önce bakılacaklar** (11 maddeden ilk 3):
  - Nakit ve ticaret malında yalnız altının esas alınması; Derin'deki 'gümüş ölçüsünü geçen ihtiyaten verebilir, dayanağı vardır' cümlesi benim çıkarımımdır.
  - Takı: bilezik hadisini Arnaût hasen, İbnü'l-Kattân sahih sayar; Tirmizî bu konuda sahih rivayet olmadığını söyler. İtirazda Kâsânî'nin aynı yöndeki aktarımı da yazıldı.
  - Ebû Dâvûd 1573 (20 dinar ve bir yıl şartı): Arnaût isnadı hasen sayar, Ebû Dâvûd bazı râvilerin Hz. Ali'nin sözü olarak aktardığını belirtir.

#### 32 farz

- **Soru:** 32 farz nedir, nereden gelir?
- **Sayfa:** https://kfatihkaplan.github.io/Sadaka-i-cariye/ibadet/otuz-iki-farz/
- **Sitedeki özet:** 32 farz, dinin temelini akılda tutmak için ilmihal geleneğinde yapılmış bir listedir: imanın 6, İslam’ın 5, abdestin 4, guslün 3, teyemmümün 2 ve namazın 12 farzı. Liste sonradan düzenlendi; içindekiler ise ayet ve hadislerden gelir. İmanı ve İslam’ı Hz. Peygamber Cibrîl hadisinde tek tek saydı (Müslim 8). Abdestin dört farzı tek ayette toplanır: Mâide 6. Liste dinin tamamı değil, ilk basamağıdır.
- **Dayanak:** 0 ayet referansı · 9 hadis (Buhârî, Sahîh 4, Müslim b. el-Haccâc, Sahîh 3, Ebû Dâvûd es-Sicistânî, Sünen 2)
- **En çok başvurulan kaynaklar:** el-Mergînânî, el-Hidâye fî şerhi Bidâyeti'l-mübtedî (21); Necdet Şengün, Aydın Karacasulu Yemez-zâde Süleyman Rüşdî'nin Otuz İki ve Elli Dört Farz Manzûmeleri (8); Şürünbülâlî, Nûru'l-îzâh ve necâtü'l-ervâh (8); Serahsî, Usûlü's-Serahsî (8); Kâsânî, Bedâi'u's-sanâi' fî tertîbi'ş-şerâi' (4); İbn Kesîr, Tefsîru'l-Kur'âni'l-azîm (2)
- **Önce bakılacaklar** (9 maddeden ilk 3):
  - Son oturuşun delili: Ebû Dâvûd 970'teki son cümlenin Hz. Peygamber'e mi İbn Mes'ûd'a mı ait olduğu tartışmalı. Derin'de ve hadis kartında yazılı; anlatım uygun mu?
  - Farzı inkâr edenin dinden çıkacağı, terk edenin günahkâr olacağı cümlesi Serahsî'den alındı; genç okur için tonuna bakılmalı.
  - “Farz namazda gücü yetenin ayakta durması” ve “Kıraat: Kur'an'dan bir miktar okumak” gibi madde açıklamaları sadeleştirilmiş özettir; miktar ve istisnalar namaz sayfasına bırakıldı.

#### Namaz nasıl kılınır?

- **Soru:** Namaz adım adım nasıl kılınır?
- **Sayfa:** https://kfatihkaplan.github.io/Sadaka-i-cariye/ibadet/namaz-nasil-kilinir/
- **Sitedeki özet:** Abdest al, kıbleye dön, niyet et ve “Allâhü ekber” diyerek başla. Ayakta Fâtiha ile bir sûre oku; rükûa eğil, doğrul, iki kez secde et. Bu bir rekâttır. İkincisini de aynı biçimde kıl, otur, Tahiyyât'ı oku ve iki yana selam ver. Hz. Peygamber “Beni nasıl kılarken gördüyseniz öyle kılın” dedi. Namazını aceleyle kılana da sükûneti öğretti: Her duruşta bedenin yatışsın. Aşağıda sabahın iki rekât farzı, Hanefî mezhebine göre adım adım.
- **Dayanak:** 6 ayet referansı · 25 hadis (Buhârî, Sahîh 14, Müslim b. el-Haccâc, Sahîh 4, Ebû Dâvûd es-Sicistânî, Sünen 4, Tirmizî, Sünen (el-Câmiu's-sahîh) 2, Ahmed b. Hanbel, Müsned 1; sahih ya da hasen olmayan: 1)
- **En çok başvurulan kaynaklar:** Hasan b. Ammâr eş-Şürünbülâlî, Merâkı'l-felâh şerhu Nûri'l-îzâh (33); Abdullah b. Mahmûd el-Mevsılî, el-İhtiyâr li-ta'lîli'l-Muhtâr (32); el-Mergînânî, el-Hidâye fî şerhi Bidâyeti'l-mübtedî (20); İbn Âbidîn, Reddü'l-muhtâr ale'd-Dürri'l-muhtâr (Hâşiyetü İbn Âbidîn) (6); İbn Kesîr, Tefsîru'l-Kur'âni'l-azîm (4); Ebû Dâvûd es-Sicistânî, Sünen (4)
- **Önce bakılacaklar** (11 maddeden ilk 3):
  - Bütün okunuşlar (Latin harfli) ve Türkçe anlamlar benim yazımım; Sübhâneke, Fâtiha, Kevser, İhlâs, Tahiyyât, Salli-Bârik ve Rabbenâ harf harf kontrol edilmeli.
  - Rükûdan doğrulma ve iki secde arası oturuşun 'vâcip' işaretlenmesi uygun mu, yoksa meşhur görüşe göre 'sünnet' mi denmeli?
  - İkinci rekâtın 'Rükû ve doğrulmak' ile 'İki secde' adımları birleşik; tek hüküm (farz) taşıyorlar, doğrulma ve oturuşun ayrı hükmü yalnız birinci rekâtta görünüyor.

