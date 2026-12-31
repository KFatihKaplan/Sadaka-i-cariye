---
# Bu içerik İNCELEMEDEDİR. Kaynaklarıyla karşılaştırılıp onaylanmadan "durum: onayli" yapılmamalıdır.
baslik: "İslam 2035'te en kalabalık din mi olacak?"
soru: "İslam 2035'te en kalabalık din mi olacak?"
bolum: "sorular"
sira: 14
durum: "incelemede"
kisaCevap: >-
  Pew Araştırma Merkezi'nin Kasım 2026 projeksiyonuna göre evet: 2035'te 2,57 milyar Müslüman, 2,52
  milyar Hristiyan bekleniyor. Bu bir kehanet değil, bugünkü eğilimler sürerse çıkacak sonuç. Ana
  sebep din değiştirme değil, doğumlar: Müslümanlar daha genç ve ortalama daha çok çocuk sahibi. Fakat
  kalabalık olmak bir dinin doğru olduğunu göstermez. Kur'an da çoğunluğu hakikatin ölçüsü saymaz.
gorsel:
  tur: "ozel"
  bilesen: "NufusGrafigi"
  ad: "Nüfus grafiği ve “ya şöyle olsaydı?”"
  veri:
    baslik: "İki din, elli yıl"
    gruplar: ["Müslümanlar", "Hristiyanlar"]
    sayi:
      sekme: "Kaç kişi?"
      giris: "Bir yıl seç, iki sayıyı karşılaştır."
      birim: "milyar"
      noktalar:
        - yil: 2020
          tur: "tahmin"
          degerler:
            - 2.02
            - 2.27
          cumle: "2020'de Hristiyanlar yaklaşık 250 milyon kişi daha kalabalıktı."
        - yil: 2035
          tur: "projeksiyon"
          degerler:
            - 2.57
            - 2.52
          cumle: "2035'te Müslümanların yaklaşık 50 milyon farkla öne geçmiş olması bekleniyor."
        - yil: 2070
          tur: "projeksiyon"
          degerler:
            - 3.64
            - 2.96
          cumle: "2070'te fark yaklaşık 680 milyona çıkabilir. Tahmin uzadıkça belirsizlik artar."
      not: >-
        2020 değerleri nüfus sayımı ve araştırmalara dayalı tahmin, sonrakiler projeksiyondur. Üç nokta düz
        çizgiyle birleştirildi; çizgilerin kesiştiği yer kesin yıl olarak okunmamalı.
    neden:
      sekme: "Neden?"
      giris: "Fark daha çok doğumlardan ve genç nüfustan geliyor."
      olcumler:
        - ad: "Kadın başına çocuk (2020-2025)"
          satirlar:
            - ad: "Müslümanlar"
              deger: 3.1
              yazi: "3,1"
            - ad: "Hristiyanlar"
              deger: 2.5
              yazi: "2,5"
        - ad: "Ortanca yaş (2020)"
          satirlar:
            - ad: "Müslümanlar"
              deger: 24
              yazi: "24"
            - ad: "Hristiyanlar"
              deger: 31
              yazi: "31"
        - ad: "Müslümanlar: 2020-2070 değişiminin kaynağı"
          satirlar:
            - ad: "Doğumlar eksi ölümler"
              deger: 1624.3
              yazi: "+1,62 milyar"
            - ad: "Din değiştirme (net)"
              deger: 7.68
              yazi: "−7,7 milyon"
        - ad: "Hristiyanlar: 2020-2070 değişiminin kaynağı"
          satirlar:
            - ad: "Doğumlar eksi ölümler"
              deger: 791.61
              yazi: "+792 milyon"
            - ad: "Din değiştirme (net)"
              deger: 104.9
              yazi: "−105 milyon"
      not: "Son iki kutuda çubuklar aynı ölçektedir. Eksi değerler taralı çizildi."
    senaryo:
      sekme: "Ya şöyle olsaydı?"
      giris: "Varsayım değişince Müslümanların öne geçme zamanı da değişiyor."
      ilkYil: 2030
      sonYil: 2075
      satirlar:
        - ad: "Bugünkü eğilimler sürerse"
          yil: 2035
          yazi: "2035'e kadar"
          aciklama: "Raporun ana senaryosu."
        - ad: "Aynı ülkedeki dinlerin doğurganlığı eşit olsaydı"
          yil: 2040
          yazi: "2040'a kadar"
          aciklama: "Yalnız beş yıl gecikirdi. Ülkeler arasındaki fark ve genç nüfus yine etkili."
        - ad: "Hiç kimse din değiştirmeseydi"
          yazi: "Yine öne geçerdi"
          aciklama: "Rapor bu senaryo için yıl vermiyor."
        - ad: "Pew'in 2015'teki eski projeksiyonu"
          yil: 2070
          yazi: "2070 civarı"
          aciklama: >-
            O gün eşitlik bu kadar geç bekleniyordu. Veri ve yöntem değişti; iki rapor doğrudan
            karşılaştırılamaz.
      not: "Son satır, projeksiyonların yeni veriyle ne kadar değişebildiğini gösterir."
    kaynaklar:
      - ad: "Pew Research Center, 18 Kasım 2026 (s. 6, 21, 23, 43, 51, 71, 89)"
        url: >-
          https://www.pewresearch.org/wp-content/uploads/sites/20/2026/11/Future-of-World-Religions-2026-FINAL.pdf
      - ad: "Pew Research Center, 2 Nisan 2015 (s. 14)"
        url: >-
          https://assets.pewresearch.org/wp-content/uploads/sites/11/2015/03/PF_15.04.02_ProjectionsFullReport.pdf
dayanaklar: ["veri", "ayet", "hadis"]
adimlarBasligi: "Delil: bu sonuca nasıl varılıyor?"
hukumAdimlari:
  - metin: >-
      Başlangıç noktası 2020. Nüfus sayımları ve araştırmalardan her dinin büyüklüğü ve yaş dağılımı
      tahmin edildi: yaklaşık 2,02 milyar Müslüman, 2,27 milyar Hristiyan.
    dayanak: "veri"
    atiflar:
      - kaynak: "pew-dinlerin-gelecegi-2026"
        yer: "s. 6, grafik"
        url: >-
          https://www.pewresearch.org/wp-content/uploads/sites/20/2026/11/Future-of-World-Religions-2026-FINAL.pdf
        alinti: "In 2035, there are projected to be 2.57 billion Muslims and 2.52 billion Christians."
        alintiDili: "en"
  - metin: >-
      Doğurganlık farkı eklendi. 2020-2025 döneminde kadın başına ortalama çocuk sayısı Müslümanlarda 3,1,
      Hristiyanlarda 2,5, dünya genelinde 2,3. Model bu farkın sonsuza dek sürmesini beklemiyor; ülke
      içinde yavaş yavaş kapanacağını varsayıyor.
    dayanak: "veri"
    atiflar:
      - kaynak: "pew-dinlerin-gelecegi-2026"
        yer: "s. 21"
        url: >-
          https://www.pewresearch.org/wp-content/uploads/sites/20/2026/11/Future-of-World-Religions-2026-FINAL.pdf
        alinti: >-
          Muslims have the highest fertility rate, at 3.1 children per woman (as of 2020-2025), followed by
          Christians (2.5), while the Jewish fertility rate matches the global average (2.3).
        alintiDili: "en"
      - kaynak: "pew-dinlerin-gelecegi-2026"
        yer: "s. 22"
        url: >-
          https://www.pewresearch.org/wp-content/uploads/sites/20/2026/11/Future-of-World-Religions-2026-FINAL.pdf
        alinti: >-
          Within countries, we assume that differences in fertility rates between religious groups will
          continue, with two caveats. First, differences between groups are scaled to expected change in
          country-level fertility. Second, our model includes an additional assumption that these differences
          will slowly decrease, moving toward convergence by 2100
        alintiDili: "en"
  - metin: >-
      Yaş farkı eklendi. Ortanca yaş, nüfusu tam ortadan ikiye bölen yaştır. 2020'de Müslümanlarda 24,
      Hristiyanlarda 31'di. Genç bir toplulukta anne baba olma çağına girecek daha çok insan vardır.
    dayanak: "veri"
    atiflar:
      - kaynak: "pew-dinlerin-gelecegi-2026"
        yer: "s. 23"
        url: >-
          https://www.pewresearch.org/wp-content/uploads/sites/20/2026/11/Future-of-World-Religions-2026-FINAL.pdf
        alinti: >-
          Muslims had the youngest median age in 2020, at 24, followed by Hindus (29) and Christians (31).
        alintiDili: "en"
  - metin: >-
      Sonuç: Müslümanların 2035'e kadar hem sayıca hem dünya nüfusundaki pay olarak Hristiyanları geçmesi
      bekleniyor. İki topluluk da büyüyor; biri diğerini eritmiyor.
    dayanak: "veri"
    atiflar:
      - kaynak: "pew-dinlerin-gelecegi-2026"
        yer: "s. 81"
        url: >-
          https://www.pewresearch.org/wp-content/uploads/sites/20/2026/11/Future-of-World-Religions-2026-FINAL.pdf
        alinti: >-
          Christians will no longer be the world's largest religious group; by 2035, Muslims will exceed
          Christians both in absolute number and as a percentage of the global population.
        alintiDili: "en"
      - kaynak: "pew-dinlerin-gelecegi-2026"
        yer: "s. 6"
        url: >-
          https://www.pewresearch.org/wp-content/uploads/sites/20/2026/11/Future-of-World-Religions-2026-FINAL.pdf
        alinti: >-
          Muslims are expected to outnumber Christians by 2035, according to new projections from Pew Research
          Center. Both religious groups are growing in size, but Muslims are growing faster.
        alintiDili: "en"
bolumler:
  - baslik: "Asıl etken doğurganlık mı?"
    metin: >-
      Büyük ölçüde evet. Rapora göre büyük dinlere yeni katılanların en büyük kaynağı, din değiştiren
      yetişkinler değil, o topluluğun içine doğan bebekler.

      Ama işin bir inceliği var. Araştırmacılar “aynı ülkede yaşayan bütün dinlerin doğurganlığı eşit
      olsaydı ne olurdu?” diye de hesapladı. Müslümanlar yine öne geçiyor, yalnız beş yıl geç: 2040'ta.
      Çünkü bu hesap yalnız ülke içindeki farkı siliyor; doğurganlık asıl ülkeden ülkeye çok değişiyor.
      Müslüman nüfus da daha genç. Yani en doğru cümle şu: büyümenin kaynağı doğumlar; doğumları artıran
      da hem çocuk sayısı hem gençlik.
    atiflar:
      - kaynak: "pew-dinlerin-gelecegi-2026"
        yer: "s. 21"
        url: >-
          https://www.pewresearch.org/wp-content/uploads/sites/20/2026/11/Future-of-World-Religions-2026-FINAL.pdf
        alinti: >-
          The largest source of new members of major religions is not adults who convert to the faith, but
          babies who are born into the group.
        alintiDili: "en"
      - kaynak: "pew-dinlerin-gelecegi-2026"
        yer: "s. 43"
        url: >-
          https://www.pewresearch.org/wp-content/uploads/sites/20/2026/11/Future-of-World-Religions-2026-FINAL.pdf
        alinti: >-
          Muslims would still surpass Christians as the largest religious group by 2040 – just five years
          later than is projected in the main scenario. […] (This scenario without fertility differences would
          not substantially change the global religious landscape because it models what would happen if every
          group within a country had the same fertility as the national average, rather than if every group
          worldwide had the same fertility as the global average.
        alintiDili: "en"
      - kaynak: "pew-dinlerin-gelecegi-2026"
        yer: "s. 63"
        url: >-
          https://www.pewresearch.org/wp-content/uploads/sites/20/2026/11/Future-of-World-Religions-2026-FINAL.pdf
        alinti: >-
          Muslims' population growth will be fueled by their dual demographic advantages of relative youth and
          high fertility.
        alintiDili: "en"
  - baslik: "Kalabalık olmak haklı olmak mıdır?"
    metin: >-
      Hayır. Yüzyıllardır dünyanın en kalabalık dini Hristiyanlıktı. Sayı doğruluğun ölçüsü olsaydı,
      hakikat nüfus sayımıyla el değiştirirdi.

      Kur'an da Hz. Peygamber'i, yeryüzündekilerin çoğuna uymanın insanı yoldan saptırabileceği konusunda
      uyarır. Taberî'ye göre ayetin sebebi, o gün çoğunluğun yanlış inançta olması ve bilgiye değil zanna
      dayanmasıydı. Buradan “çoğunluk hep yanılır” sonucu da çıkmaz. Çıkan şu: Bir görüşün değeri taraftar
      sayısıyla değil, deliliyle ölçülür.

      Bir hadiste de yanında hiç kimse olmayan peygamberden söz edilir. Sayı ölçü olsaydı o peygamberin
      haksız olması gerekirdi.
    ayetler: ["6:116"]
    hadisler: ["peygamber-tek-basina-muslim-220"]
    atiflar:
      - kaynak: "pew-dinlerin-gelecegi-2026"
        yer: "s. 6"
        url: >-
          https://www.pewresearch.org/wp-content/uploads/sites/20/2026/11/Future-of-World-Religions-2026-FINAL.pdf
        alinti: "For centuries, Christianity has been the world's largest religion. That may soon change."
        alintiDili: "en"
      - kaynak: "taberi"
        yer: "c. 9, s. 509"
        url: "https://shamela.ws/book/7798/6542"
        alinti: >-
          فإنك إن تُطِعْ أكثر مِن في الأَرضِ يُضِلُّوكَ عن دينِ اللهِ وَمَحَجَّةِ الحقِّ والصوابِ، فيَصُدُّوك عن ذلك […] لأنهم كانوا حينَئذٍ كفارًا ضُلَّالًا […] فأَخْبَر جلَّ ثناؤُه أنهم مِن أمرِهم على ظنٍّ عندَ أنفسِهم، وحِسْبانِ على صحةِ عزمٍ عليه، وإن كان خطأً في الحقيقةِ
  - baslik: "Hikmet: bu sayıya nasıl bakmalı?"
    metin: >-
      Kur'an, Müslümanların kendi çokluklarını beğendiği bir günü hatırlatır. Huneyn'de rivayete göre on
      iki bin kişiydiler; kalabalık hoşlarına gitmişti, ama işe yaramadı ve önce bozguna uğradılar. İbn
      Kesîr bu ayetten şunu çıkarır: Yardım Allah'tandır, topluluk az da olsa çok da olsa.

      Başka bir hadis daha da çarpıcıdır: Sayıca çok, ama selin sürüklediği çerçöp kadar etkisiz bir
      topluluktan söz eder. Bu yüzden 2035 haberi övünme sebebi değil, belki bir sorudur: Çok olacağız,
      peki nasıl insanlar olacağız?
    ayetler: ["9:25"]
    hadisler: ["sel-kopugu-ebu-davud-4297"]
    atiflar:
      - kaynak: "ibn-kesir"
        yer: "c. 4, s. 125"
        url: "https://shamela.ws/book/8473/1924"
        alinti: >-
          ونبههم على أن النصر من عنده، سواء قل الجمع أو كثر، فإن يوم حُنين أعجبتهم كثرتهم، ومع هذا ما أجدى ذلك عنهم شيئا
      - kaynak: "taberi"
        yer: "c. 11, s. 386"
        url: "https://shamela.ws/book/7798/7761"
        alinti: "وكانوا ذلك اليومَ، فيما ذُكِر لنا، اثْنَى عشَرَ ألفًا"
      - kaynak: "taberi"
        yer: "c. 11, s. 387"
        url: "https://shamela.ws/book/7798/7762"
        alinti: >-
          أن النصرَ بيدِه ومِن عندِه، وأنه ليس بكثرةِ العددِ وشِدَّةِ البَطْشِ، وأنه يَنْصُرُ القليلَ على الكثيرِ إذا شاءَ
  - katman: "derin"
    baslik: "Projeksiyon ne kadar güvenilir?"
    metin: >-
      Pew sonucu “şöyle olacak” diye değil, “eğilimler sürerse şöyle olur” diye sunuyor. Savaş, salgın,
      afet ya da büyük bir toplumsal değişim hesapta yok. Eğitim ve kalkınma arttıkça insanların dinle
      bağının nasıl değişeceği de modellenmiyor.

      Daha açık bir uyarı: Aynı kurum 2015'te iki dinin ancak 2070 civarında eşitleneceğini hesaplamıştı.
      Yeni raporda bu tarih 2035'e indi. Pew, kullanılan veri ve yöntem değiştiği için iki raporun
      doğrudan karşılaştırılamayacağını söylüyor. Yine de bu fark, kesin konuşmamak için iyi bir sebep.
    atiflar:
      - kaynak: "pew-dinlerin-gelecegi-2026"
        yer: "s. 3"
        url: >-
          https://www.pewresearch.org/wp-content/uploads/sites/20/2026/11/Future-of-World-Religions-2026-FINAL.pdf
        alinti: >-
          The results are not intended to predict all the ways the world could change. There are many events
          that could affect religious group populations (including wars, natural disasters, epidemics, and
          changes in economic or social circumstances) that are not analyzed here.
        alintiDili: "en"
      - kaynak: "pew-dinlerin-gelecegi-2026"
        yer: "s. 262"
        url: >-
          https://www.pewresearch.org/wp-content/uploads/sites/20/2026/11/Future-of-World-Religions-2026-FINAL.pdf
        alinti: >-
          many events – scientific discoveries, armed conflicts, social movements, political upheavals,
          natural disasters and changing economic conditions, to name just a few – can shift demographic
          trends in unforeseen ways. […] This study does not attempt to model how religious switching patterns
          may change in the future as countries experience changes in education, urbanization, political
          governance and economic development. It is uncertain how economic growth might impact levels of
          religious affiliation.
        alintiDili: "en"
      - kaynak: "pew-dinlerin-gelecegi-2015"
        yer: "s. 14"
        url: >-
          https://assets.pewresearch.org/wp-content/uploads/sites/11/2015/03/PF_15.04.02_ProjectionsFullReport.pdf
        alinti: >-
          If the main projection model is extended beyond 2050, the Muslim share of the world’s population
          would equal the Christian share, at roughly 32% each, around 2070.
        alintiDili: "en"
      - kaynak: "pew-dinlerin-gelecegi-2026"
        yer: "s. 264"
        url: >-
          https://www.pewresearch.org/wp-content/uploads/sites/20/2026/11/Future-of-World-Religions-2026-FINAL.pdf
        alinti: >-
          Because of the changes in the methods and data used in the religion projections published in 2015
          and those published in 2026, the results of the two studies are not directly comparable.
        alintiDili: "en"
  - katman: "derin"
    baslik: "Müslümanlar nerede yaşıyor, nerede yaşayacak?"
    metin: >-
      2020'de Müslümanların yarıya yakını beş ülkedeydi: Endonezya (239 milyon), Pakistan (227), Hindistan
      (213), Bangladeş (151) ve Nijerya (120). 2070'te Pakistan'ın 461 milyonla ilk sıraya çıkması, onu
      Hindistan ve Nijerya'nın izlemesi bekleniyor.

      Ağırlık Afrika'ya kayıyor. Sahra altı Afrika'nın dünya Müslümanları içindeki payının 9 puan artıp
      %27'ye çıkması, Asya-Pasifik'in payının ise %59'dan %50'ye inmesi öngörülüyor. Aynı bölge Hristiyan
      nüfusu da büyütüyor.
    atiflar:
      - kaynak: "pew-dinlerin-gelecegi-2026"
        yer: "s. 67"
        url: >-
          https://www.pewresearch.org/wp-content/uploads/sites/20/2026/11/Future-of-World-Religions-2026-FINAL.pdf
        alinti: >-
          Nearly half of the world's Muslims lived in just five countries in 2020. Indonesia had the largest
          Muslim population (239 million), followed by Pakistan (227 million), India (213 million), Bangladesh
          (151 million) and Nigeria (120 million). […] By 2070, Pakistan is projected to surpass Indonesia as
          the country with the most Muslims (461 million, or 13% of the global total). India will follow with
          334 million Muslims, while Nigeria is expected to climb to third place.
        alintiDili: "en"
      - kaynak: "pew-dinlerin-gelecegi-2026"
        yer: "s. 65"
        url: >-
          https://www.pewresearch.org/wp-content/uploads/sites/20/2026/11/Future-of-World-Religions-2026-FINAL.pdf
        alinti: >-
          by 2070, the Asia-Pacific region is projected to hold a smaller share of the global Muslim
          population (50%) than in 2020 (59%). Meanwhile, the portion of the world's Muslims living in
          sub-Saharan Africa is expected to grow by 9 percentage points, to 27%.
        alintiDili: "en"
      - kaynak: "pew-dinlerin-gelecegi-2026"
        yer: "s. 10"
        url: >-
          https://www.pewresearch.org/wp-content/uploads/sites/20/2026/11/Future-of-World-Religions-2026-FINAL.pdf
        alinti: >-
          Since the vast majority of people who currently live there are either Christians or Muslims, the
          region's high fertility and rising life expectancy will boost the global numbers of both faiths.
        alintiDili: "en"
  - katman: "derin"
    baslik: "2070'e bakınca"
    metin: >-
      Eğilimler sürerse 2070'te yaklaşık 3,64 milyar Müslüman ve 2,96 milyar Hristiyan olacak. Elli yılda
      Müslümanların %80, Hristiyanların %30, dünya nüfusunun %29 artması bekleniyor.

      Sayılırken mezhep ayrımı yapılmıyor: Bütün Hristiyan toplulukları tek grup, bütün Müslümanlar da tek
      grup. Ölçü, kişinin kendini hangi dinden saydığıdır; ne kadar inandığı ya da ibadet ettiği değil.
    atiflar:
      - kaynak: "pew-dinlerin-gelecegi-2026"
        yer: "s. 6"
        url: >-
          https://www.pewresearch.org/wp-content/uploads/sites/20/2026/11/Future-of-World-Religions-2026-FINAL.pdf
        alinti: >-
          By 2070, if recent trends continue, there will be more than 3.6 billion Muslims and just under 3
          billion Christians worldwide. The world's total population is projected to increase by 29% between
          2020 and 2070. Muslims and Christians are the only religious groups analyzed here that are expected
          to keep pace, with Christians growing by 30% and Muslims by 80%.
        alintiDili: "en"
      - kaynak: "pew-dinlerin-gelecegi-2026"
        yer: "s. 7"
        url: >-
          https://www.pewresearch.org/wp-content/uploads/sites/20/2026/11/Future-of-World-Religions-2026-FINAL.pdf
        alinti: "In these projections, all groups are defined by religious self-identity"
        alintiDili: "en"
      - kaynak: "pew-dinlerin-gelecegi-2026"
        yer: "s. 24"
        url: >-
          https://www.pewresearch.org/wp-content/uploads/sites/20/2026/11/Future-of-World-Religions-2026-FINAL.pdf
        alinti: >-
          In this study, our definition of switching includes changes between broad religious categories (such
          as from Buddhist to Christian, or from Hindu to religiously unaffiliated) but does not include
          changes within the same category (such as from Protestant to Catholic, both of which are Christian
          subgroups).
        alintiDili: "en"
itirazlar:
  - itiraz: >-
      Bu büyüme İslam'ın ikna gücünü değil, doğum oranını gösterir. Hatta rapora göre Müslümanlıktan
      ayrılanlar, katılanlardan biraz fazla. O hâlde övünülecek bir şey yok.
    cevap: >-
      İlk kısmı doğru. Rapor 2020-2070 arasında doğum ve ölümlerin Müslüman nüfusa net 1,62 milyar kişi
      ekleyeceğini, din değiştirmenin ise net 7,7 milyon eksilteceğini hesaplıyor. “İnsanlar akın akın
      Müslüman olduğu için birinci oluyor” demek bu veriye uymaz.

      Ama tersi de çıkmaz. Net kayıp, toplam artışın binde beşi bile değil. Müslüman yetiştirilenlerin
      %99'u yetişkinken de kendini Müslüman sayıyor. Burada da bir sınır var: Güvenilir veri bulunmayan
      yerlerde İslam'dan çıkış olmadığı varsayılmış, yani gerçek kayıp daha yüksek olabilir.

      Doğumla büyümek İslam'a özgü de değil; rapor bunu büyük dinlerin geneli için söylüyor. Nüfus verisi
      bir dinin ne doğruluğunu ne yanlışlığını gösterir. O soru delillerle konuşulur.
    atiflar:
      - kaynak: "pew-dinlerin-gelecegi-2026"
        yer: "s. 71, tablo"
        url: >-
          https://www.pewresearch.org/wp-content/uploads/sites/20/2026/11/Future-of-World-Religions-2026-FINAL.pdf
        alinti: >-
          World: Natural population change +1,624,300,000 · Religious switching -7,680,000 · NET Change
          +1,616,620,000
        alintiDili: "en"
      - kaynak: "pew-dinlerin-gelecegi-2026"
        yer: "s. 72"
        url: >-
          https://www.pewresearch.org/wp-content/uploads/sites/20/2026/11/Future-of-World-Religions-2026-FINAL.pdf
        alinti: >-
          Religious switching generally has little impact on the global Muslim population, because almost all
          Muslims identify with the religion for life. Based on recent surveys, we estimate that 99% of people
          who were raised Muslim still identify with Islam as adults. […] For places where reliable data on
          religious switching is not available for a religious group, we assume no switching out of that
          religious group.
        alintiDili: "en"
      - kaynak: "pew-dinlerin-gelecegi-2026"
        yer: "s. 21"
        url: >-
          https://www.pewresearch.org/wp-content/uploads/sites/20/2026/11/Future-of-World-Religions-2026-FINAL.pdf
        alinti: >-
          The largest source of new members of major religions is not adults who convert to the faith, but
          babies who are born into the group.
        alintiDili: "en"
  - itiraz: >-
      Peygamberimiz ümmetinin çokluğuyla övüneceğini söylemişti. Demek ki sayı önemlidir; birinci olmak da
      İslam'ın hak din olduğunu gösterir.
    cevap: >-
      Hadis var ve senedi güçlü bulunmuş. Fakat evlilik ve çocuk sahibi olmaya teşvik bağlamında
      söylenmiş; “çok olan haklıdır” demiyor. Çokluğa sevinmek başka, çokluğu delil saymak başka.

      Yukarıdaki iki hadis de bu ayrımı gösterir: Biri hiç takipçisi olmayan peygamberden, diğeri çok
      olduğu hâlde ağırlığı olmayan bir topluluktan söz eder. Râzî de 6:116'yı açıklarken, delil ortaya
      çıktıktan sonra akıllı kişinin bilgisizce sözlere aldırmaması gerektiğini söyler.
    hadisler: ["cok-dogurgan-ebu-davud-2050"]
    atiflar:
      - kaynak: "razi"
        yer: "c. 13, s. 126"
        url: "https://shamela.ws/book/23635/2329"
        alinti: >-
          بَيَّنَ أَنَّ بَعْدَ زَوَالِ الشُّبْهَةِ وَظُهُورِ الْحُجَّةِ لَا يَنْبَغِي أَنْ يَلْتَفِتَ الْعَاقِلُ إِلَى كَلِمَاتِ الْجُهَّالِ
terimler: ["projeksiyon", "dogurganlik-hizi", "ortanca-yas"]
ilgili: ["peygamberligin-delilleri", "kelime-sayilari", "mezhepler"]
etiketler: ["nüfus", "istatistik", "dünya dinleri", "çoğunluk", "gelecek"]
---
