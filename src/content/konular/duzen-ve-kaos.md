---
# Bu içerik İNCELEMEDEDİR. Kaynaklarıyla karşılaştırılıp onaylanmadan "durum: onayli" yapılmamalıdır.
baslik: "Evrende düzen mi var, kaos mu?"
soru: "Evrende düzen mi var, kaos mu?"
bolum: "kelam"
durum: "incelemede"
sira: 16
kisaCevap: >-
  Evrende düzen var ve bilimdeki “kaos” bunu bozmaz. Çünkü bilimde kaos kuralsızlık değildir: Yasaya
  uyan bir sistemin, başlangıçtaki küçücük farkı hızla büyütmesidir. “Evren kaos, öyleyse yaratıcı
  yok” itirazı kelimeyi bambaşka bir anlamda kullanır. Ölçebildiğimiz kadarıyla doğa, çok uzak
  gökadalarda da aynı yasalarla işler. Gazzâlî ve Râzî gibi kelam âlimleri bu düzenden, bilen ve
  kudretli bir Yaratıcı'ya ulaşır (nizam delili): Düzgün bir yazı nasıl yazanın bilgisini gösterirse,
  düzenli evren de Yapan'ını gösterir.
gorsel:
  tur: "ozel"
  bilesen: "CiftSarkac"
  ad: "Çift sarkaç deneyi"
  veri:
    baslik: "Aynı kural, başka son: iki çift sarkaç"
    aciklama: >-
      Bilimdeki kaos kuralsızlık değildir; burada kendin görebilirsin. Ucuna ikinci bir sarkaç bağlanmış
      iki sarkaç aynı yerden bırakılıyor; ikisi de hiç şaşmadan aynı hareket kuralına uyuyor. Tek fark,
      birinin gözle görülmeyecek kadar farklı bir açıyla başlaması. Başlat ve ne zaman ayrıldıklarına bak.
      Sonra farkı “Yok” yap ya da açıyı küçült.
    adlar: ["Birinci sarkaç", "İkinci sarkaç (açısı biraz fazla)"]
    sure: 20
    esik: 50
    acilar:
      - deger: 15
        ad: "Küçük (15°)"
      - deger: 60
        ad: "Orta (60°)"
      - deger: 120
        ad: "Büyük (120°)"
    farklar:
      - deger: 0
        ad: "Yok"
      - deger: 0.01
        ad: "0,01°"
      - deger: 0.1
        ad: "0,1°"
      - deger: 1
        ad: "1°"
    ilk:
      aci: 120
      fark: 0.1
    iletiler:
      hazir: "Sarkaçlar bırakılmayı bekliyor; şimdilik üst üste görünüyorlar."
      suruyor: "Sarkaçlar hareket ediyor; uçları henüz yarım metreden fazla ayrılmadı."
      ayni: "Fark yoktu, 20 saniye boyunca hiç ayrılmadılar: aynı başlangıç, aynı kural, aynı son."
      birlikte: >-
        20 saniye boyunca birlikte kaldılar; uçları en çok {cm} cm uzaklaştı. Bu ayarda küçük fark küçük
        kalıyor.
      ayrildi: >-
        {sn} saniye sonra uçları yarım metreden fazla ayrıldı. Kural değişmedi; başlangıçtaki küçük fark
        büyüdü.
    tablo:
      baslik: "Tablo: 120° açıyla bırakılınca uçlar arası uzaklık (cm)"
      sutunlar: ["Süre", "Fark yok", "0,01° fark", "0,1° fark", "1° fark"]
      satirlar:
        - - "0 sn"
          - "0"
          - "< 0,1"
          - "0,3"
          - "3,5"
        - - "2 sn"
          - "0"
          - "< 0,1"
          - "0,5"
          - "5,4"
        - - "4 sn"
          - "0"
          - "0,3"
          - "2,9"
          - "26"
        - - "6 sn"
          - "0"
          - "0,9"
          - "8,5"
          - "28"
        - - "8 sn"
          - "0"
          - "44"
          - "81"
          - "130"
        - - "10 sn"
          - "0"
          - "150"
          - "104"
          - "67"
    notlar:
      - >-
        Bu, sürtünmesiz ve kolları 1 metre olan ideal bir sarkacın bilgisayar benzetimidir. 120° ile
        bırakıldığında uçların yarım metre ayrılması 0,01° farkla 7,7 saniye, 0,1° farkla 6,9 saniye, 1°
        farkla 6,2 saniye sürer. 15° ile bırakıldığında 1° fark bile 20 saniyede en çok 3,9 cm açar.
      - >-
        Benzetimin sınırı: Büyük açıda yaklaşık 12-15 saniyeden sonra bilgisayarın yuvarlama ve adım
        hataları da büyür. Yani son saniyelerde gördüğün yol, gerçek bir sarkacın izleyeceği yol değildir.
        Kaosun anlattığı da tam budur.
    kaynaklar:
      - ad: "Shinbrot ve diğerleri, Chaos in a double pendulum (1992)"
        url: "https://doi.org/10.1119/1.16860"
      - ad: "Bishop, Chaos (Stanford Felsefe Ansiklopedisi)"
        url: "https://plato.stanford.edu/entries/chaos/"
dayanaklar: ["ayet", "akil", "veri"]
ayetler:
  - ref: "67:3-4"
    asama: "Yaratılışta uyumsuzluk ara"
    ozet: "İnsanı göğe tekrar tekrar bakıp bir kusur aramaya çağırır."
    aciklama: >-
      Ayetteki “tefâvüt” kelimesini Râzî parçaların birbirine uymaması diye açıklar. Kurtubî'ye göre anlam
      şudur: Şekilleri ve nitelikleri farklı olsa da yaratılışta eğrilik, çelişki ve uyumsuzluk
      göremezsin. Yani ayet her şeyin tıpatıp aynı olduğunu değil, farklı şeylerin birbirine uyduğunu
      söyler.
    aciklamaAtiflari:
      - kaynak: "razi"
        yer: "c. 30, s. 581"
        url: "https://shamela.ws/book/23635/5656"
        alinti: >-
          حَقِيقَةُ التَّفَاوُتِ عَدَمُ التَّنَاسُبِ كَأَنَّ بَعْضَ الشَّيْءِ يَفُوتُ بَعْضَهُ وَلَا يُلَائِمُهُ
      - kaynak: "kurtubi"
        yer: "c. 18, s. 208"
        url: "https://shamela.ws/book/20855/6784"
        alinti: >-
          وَالْمَعْنَى: مَا تَرَى فِي خَلْقِ الرَّحْمَنِ مِنَ اعْوِجَاجٍ وَلَا تَنَاقُضٍ وَلَا تَبَايُنٍ- بَلْ هِيَ مُسْتَقِيمَةٌ مُسْتَوِيَةٌ دَالَّةٌ عَلَى خَالِقِهَا- وَإِنِ اخْتَلَفَتْ صُوَرُهُ وَصِفَاتُهُ. وَقِيلَ: الْمُرَادُ بِذَلِكَ السَّمَوَاتُ خَاصَّةً، أَيْ مَا تَرَى فِي خَلْقِ السَّمَوَاتِ مِنْ عَيْبٍ
  - ref: "36:40"
    asama: "Her birinin kendi yolu var"
    ozet: "Güneş, ay, gece ve gündüz birbirinin alanına girmez."
    aciklama: >-
      Kurtubî'nin aktardığı bir açıklamaya göre güneşin de ayın da kendi alanı vardır; Allah kurduğu bu
      düzeni kaldırıncaya kadar biri diğerinin alanına girmez. Düzen vardır; onu kuran da, dilediğinde
      kaldıracak olan da Allah'tır.
    aciklamaAtiflari:
      - kaynak: "kurtubi"
        yer: "c. 15, s. 32"
        url: "https://shamela.ws/book/20855/5573"
        alinti: >-
          أَيْ لِكُلٍ وَاحِدٍ مِنْهُمَا سُلْطَانٌ عَلَى حِيَالِهِ، فَلَا يَدْخُلُ أَحَدُهُمَا عَلَى الْآخَرِ فَيُذْهِبُ سُلْطَانَهُ، إِلَى أَنْ يُبْطِلَ اللَّهُ مَا دَبَّرَ مِنْ ذَلِكَ
bolumler:
  - baslik: "Bilimde kaos ne demek?"
    katman: "aciklama"
    metin: >-
      Kaotik bir sistemin denklemi bellidir; aynı başlangıçtan hep aynı sonuç çıkar. Buna belirlenimcilik
      (determinizm) denir. Stanford Felsefe Ansiklopedisi bunu kesin bir dille söyler: Kaotik davranış her
      zaman belirlenimcidir. Karışıklık, “belirlenmiş olmak” ile “öngörülebilir olmak” aynı sanıldığı için
      doğar.

      Peki neden öngöremiyoruz? Çünkü başlangıçtaki ufacık bir fark hızla büyür ve biz hiçbir şeyi sonsuz
      hassaslıkla ölçemeyiz. Eksik olan evrenin kuralı değil, bizim bilgimizdir. Edward Lorenz 1963'te bir
      hava modelinin başlangıçtaki küçük değişikliklere aşırı duyarlı olabileceğini gösterdi.

      Kaosun kendisi bile ölçülebilir. Gerçek bir çift sarkaçla yapılan deneyde belirsizliğin katlanarak
      büyüdüğü ölçüldü; bulunan hıza göre fark yaklaşık her onda bir saniyede ikiye katlanıyordu. Aynı
      denklemle çalışan bilgisayar benzetimi de yaklaşık aynı değeri verdi. Yani sarkacın “başına
      buyrukluğu” bile hesaplanabiliyor.

      Güneş sistemi de bu anlamda kaotiktir: Gezegenlerin yeri birkaç on milyon yıldan ötesi için kesin
      hesaplanamaz. Ama gezegenler o zaman da yasasız kalmaz; değişen, bizim ne kadar uzağı
      görebildiğimizdir.
    atiflar:
      - kaynak: "bishop-chaos"
        yer: "§1.1.1"
        url: "https://plato.stanford.edu/entries/chaos/"
        alinti: >-
          Although some popularized discussions of chaos claim it invalidates determinism, chaotic behavior is
          always deterministic. Much of the confusion over chaos and determinism derives from equating
          determinism with predictability.
        alintiDili: "en"
      - kaynak: "bishop-chaos"
        yer: "§1.2"
        url: "https://plato.stanford.edu/entries/chaos/"
        alinti: >-
          His pioneering work demonstrated that a meteorological model could exhibit exquisite sensitive
          dependence on small changes in initial conditions.
        alintiDili: "en"
      - kaynak: "shinbrot-1992"
        yer: "s. 491-499, özet"
        url: "https://doi.org/10.1119/1.16860"
        alinti: >-
          For typical initial conditions, the proposed experiment exhibits a growth of uncertainties which is
          exponential with exponent λ=7.5±1.5 s−1. Numerical simulations performed on an idealized model give
          good agreement, with the value λ=7.9±0.4 s−1. The exponents are positive, as expected for a chaotic
          system.
        alintiDili: "en"
      - kaynak: "laskar-2013"
        yer: "özet"
        url: "https://arxiv.org/abs/1209.5996"
        alinti: >-
          we know now that the motion of the planets in the Solar System is chaotic, which prohibits any
          accurate prediction of their trajectories beyond a few tens of millions of years.
        alintiDili: "en"
  - baslik: "Uzak gökadalarda da aynı yasalar"
    katman: "aciklama"
    metin: >-
      Yasaların her yerde aynı olup olmadığını sınamanın bir yolu, doğanın temel sayılarını uzakta ve
      geçmişte ölçmektir. Örneğin “ince yapı sabiti” elektromanyetik kuvvetin şiddetini belirler. Uzak bir
      gök cisminden gelen ışık, yolda geçtiği gaz bulutlarının izini taşır; bu izden sayının orada ve o
      zamanda kaç olduğu hesaplanır.

      Subaru teleskobuyla yapılan ölçümlerde, milyonda birkaçlık hata payı içinde hiçbir değişim
      görülmedi. Oklo'da 1,8 milyar yıl önce çalışmış doğal nükleer reaktörün izlerinden de değişimin
      milyarda yaklaşık 10'dan küçük olduğu sonucu çıkarıldı. Yöne bağlı çok küçük bir değişim arayan
      çalışmalar ve tartışması Derin bölümündedir.
    atiflar:
      - kaynak: "murphy-cooksey-2017"
        yer: "özet"
        url: "https://arxiv.org/abs/1708.00014"
        alinti: >-
          A blinded analysis of the metallic ions in 6 intervening absorption systems in two Subaru quasar
          spectra provides no evidence for α variation, with a weighted mean of Δα/α=3.0±2.8 (stat)±2.0 (sys)
          parts per million
        alintiDili: "en"
      - kaynak: "davis-hamdan-2015"
        yer: "özet"
        url: "https://arxiv.org/abs/1510.00856"
        alinti: >-
          we conclude that the relative change in α since the Oklo reactors were last active (redshift z≈
          0.14) is less than ~10 parts per billion.
        alintiDili: "en"
  - baslik: "Hikmet: düzen ne işe yarar?"
    katman: "aciklama"
    metin: >-
      Delil “Bu düzen kimi gösterir?” diye sorar; hikmet ise “Bu düzenin bize faydası ne?” diye. İkisi
      ayrı sorulardır. Kurtubî, gece ile gündüzün art arda gelmesini insanların yararıyla açıklar: Yılları
      sayarız, gece dinlenir, gündüz çalışırız.

      İbn Kesîr de Âl-i İmrân 191'de övülen düşünmeyi, göklerde ve yerde Yaratan'ın büyüklüğünü, bilgisini
      ve rahmetini gösteren hikmetleri anlamak diye açıklar. Kaosun payına da bir ders düşer (bu bizim
      çıkarımımız): Yasayı bilmek, yarını bilmek değildir. Bu da insanı hem araştırmaya hem tevazuya
      çağırır.
    atiflar:
      - kaynak: "kurtubi"
        yer: "c. 15, s. 33"
        url: "https://shamela.ws/book/20855/5574"
        alinti: >-
          وَإِنَّمَا هَذَا التَّعَاقُبُ الْآنَ لِتَتِمَّ مَصَالِحُ الْعِبَادِ " لِتَعْلَمُوا عَدَدَ السِّنِينَ وَالْحِسابَ" [يونس: ٥] وَيَكُونَ اللَّيْلُ لِلْإِجْمَامِ وَالِاسْتِرَاحَةِ، وَالنَّهَارُ لِلتَّصَرُّفِ
      - kaynak: "ibn-kesir"
        yer: "c. 2, s. 184"
        url: "https://shamela.ws/book/8473/967"
        alinti: "أي: يفهمون ما فيهما من الحكَم الدالة على عظمة الخالق وقدرته، وعلمه وحكمته، واختياره ورحمته"
  - baslik: "Yasa mı yapıyor, Allah mı?"
    katman: "derin"
    metin: >-
      “Bunu yer çekimi yapıyor” demek, Allah'a yer bırakmamak mıdır? Şöyle düşünülebilir: Yasa bir fail
      değil, işleyişin tarifidir. Gazzâlî bunu ileri bir noktaya taşır: Yanmayı yapan ateş değil,
      Allah'tır; ateşle yanmanın birlikteliği kendiliğinden zorunlu değildir; Allah onları art arda
      yarattığı için böyledir.

      İbn Rüşd buna itiraz eder: Akıl, varlıkları sebepleriyle kavramaktan başka bir şey değildir;
      sebepleri kaldıran aklı da kaldırmış olur. Ona göre eserdeki sağlamlığın, yapanın bilgisini
      göstermesi bile eşyanın değişmez özellikleri bulunmasına bağlıdır.

      İki görüş de düzenin varlığını kabul eder ve Allah'a dayandırır. Ayrıldıkları yer, düzenin nasıl
      işlediğidir. İkisine göre de bilimsel açıklama ile yaratma aynı sorunun iki rakip cevabı olmak
      zorunda değildir.
    atiflar:
      - kaynak: "tehafutul-felasife"
        yer: "s. 237 (17. mesele)"
        url: "https://shamela.ws/book/11055/145"
        alinti: "الاقتران بين ما يعتقد في العادة سبباً وما يعتقد مسبباً ليس ضرورياً عندنا"
      - kaynak: "tehafutul-felasife"
        yer: "s. 237 (17. mesele)"
        url: "https://shamela.ws/book/11055/145"
        alinti: >-
          وإن اقترانها لما سبق من تقدير الله سبحانه يخلقها على التساوق لا لكونه ضرورياً في نفسه غير قابل للفرق
      - kaynak: "tehafutul-felasife"
        yer: "s. 238 (17. mesele)"
        url: "https://shamela.ws/book/11055/146"
        alinti: >-
          فاعل الاحتراق بخلق السواد في القطن والتفرق في أجزائه وجعله حراقاً أو رماداً هو الله إما بواسطة الملائكة أو بغير واسطة، فأما النار وهي جماد فلا فعل لها
      - kaynak: "tehafutut-tehafut"
        yer: "s. 521-522"
        url: >-
          https://github.com/OpenITI/0600AH/blob/master/data/0595IbnRushdHafid/0595IbnRushdHafid.TahafudTahafud/0595IbnRushdHafid.TahafudTahafud.DARE00025-ara1
        alinti: >-
          مثل ما يقولون ان الاتقان فى الموجود يدل على كون الفاعل عاقلا وكون الموجود مقصودا به غاية ما يدل على ان الفاعل له عالم به والعقل ليس هو شىء أكثر من ادراكه الموجودات باسبابها وبه يفترق من سائر القوى المدركة فمن رفع الاسباب فقد رفع العقل
  - baslik: "Doğanın sabitleri gerçekten hiç değişmiyor mu?"
    katman: "derin"
    metin: >-
      2011'de bir ekip, ince yapı sabitinin gökyüzünün bir yönünden ötekine çok az değiştiğine dair işaret
      bulduğunu yazdı; ölçüm hatası olabileceğini de ekledi. Daha sonraki bir çalışma, eski verilerin
      büyük olasılıkla ayar bozulmalarından etkilendiğini söyledi. 2020'deki bir çalışma ise zamanla
      değişim bulmadı, ama yöne bağlı değişim ihtimalini açık bıraktı.

      En doğru cümle şu: Bugüne kadar baktığımız yerlerde yasalar aynı görünüyor.
    atiflar:
      - kaynak: "webb-2011"
        yer: "özet"
        url: "https://arxiv.org/abs/1008.3907"
        alinti: >-
          Although the pattern could be due to as yet undetected systematic effects, with the systematics as
          presently understood the combined dataset fits a spatial dipole, significant at the 4.2-sigma level
        alintiDili: "en"
      - kaynak: "murphy-cooksey-2017"
        yer: "özet"
        url: "https://arxiv.org/abs/1708.00014"
        alinti: >-
          Previous, large samples of quasar absorption spectra have indicated some evidence for relative
          variations in the fine-structure constant (Δα/α) across the sky. However, they were likely affected
          by long-range distortions of the wavelength calibration, so it is important to establish a
          statistical sample of more reliable results, from multiple telescopes.
        alintiDili: "en"
      - kaynak: "wilczynska-2020"
        yer: "özet"
        url: "https://arxiv.org/abs/2003.07627"
        alinti: >-
          we find no evidence for a temporal change from the 4 new very high redshift measurements. When the 4
          new measurements are combined with a large existing sample of lower redshift measurements, a new
          limit on possible spatial variation of da/a is marginally preferred over a no-variation model at the
          3.7 sigma level.
        alintiDili: "en"
  - baslik: "Güneş sistemi ne kadar kararlı?"
    katman: "derin"
    metin: >-
      Beş milyar yıllık 2.501 benzetimin yüzde birinde Merkür'ün yörüngesi, Venüs'le veya Güneş'le
      çarpışabilecek kadar basıklaştı. Demek ki göklerdeki düzen, “hiçbir şey asla değişmez” demek
      değildir; değişimin de yasayla olmasıdır.
    atiflar:
      - kaynak: "laskar-gastineau-2009"
        yer: "s. 817-819, özet"
        url: "https://www.nature.com/articles/nature08096"
        alinti: >-
          In a set of 2,501 orbits with initial conditions that are in agreement with our present knowledge of
          the parameters of the Solar System, we found, as in previous studies, that one per cent of the
          solutions lead to a large increase in Mercury’s eccentricity—an increase large enough to allow
          collisions with Venus or the Sun.
        alintiDili: "en"
  - baslik: "Delilin kapsamı ve süren tartışmalar"
    katman: "derin"
    metin: >-
      Nizam delili kudret ve bilgi sahibi bir Yapan'a götürür; Gazzâlî ve Râzî de ondan bu sonucu çıkarır.
      Kaos teorisi ise bir fizik ve matematik konusudur: Allah'ın ne varlığını ne yokluğunu ispatlar.
      “Kaos delili bozmaz” cümlesi bizim çıkarımımızdır.

      Delile yöneltilen en güçlü itiraz Hume'unkidir ve tartışma bugün de sürüyor. Çağdaş felsefede
      düzenliliğin açıklama istediğini savunanlar olduğu gibi, onun açıklama gerektirmeyen bir temel olgu
      olabileceğini söyleyenler de vardır. Açıklama isteyenlerden Hildebrand ile Metcalf'ın “ilahî irade”
      dediği varlık da klasik anlamdaki Tanrı olmak zorunda değildir.

      İki aşırılıktan da kaçınmak gerekir. “Bu evrenin tesadüfen oluşma ihtimali şu kadar sıfırlı bir
      sayıdır” demek doğru olmaz; evrenler için böyle bir olasılığın anlamlı biçimde tanımlanıp
      tanımlanamayacağı tartışmalıdır. Mülk 3-4'ü modern bir fizik yasasının haberi gibi okumak da burada
      verilen tefsirlerin söylediğinden fazlasını söylemek olur.
    atiflar:
      - kaynak: "el-iktisad"
        yer: "s. 51"
        url: "https://shamela.ws/book/9217/43"
        alinti: >-
          ندعي أن محدث العالم قادر، لأن العالم فعل محكم مرتب متقن منظوم مشتمل على أنواع من العجائب والآيات، وذلك يدل على القدرة. ونرتب القياس فنقول: كل فعل محكم فهو صادر من فاعل قادر، والعالم فعل محكم فهو إذاً صادر من فاعل قادر، ففي أي الأصلين النزاع؟ فإن قيل فلم قلتم أن العالم فعل محكم، قلنا: عنينا بكونه محكماً ترتبه ونظامه وتناسبه، فمن نظر في أعضاء نفسه الظاهرة والباطنة ظهر له من عجائب الاتقان ما يطول حصره، فهذا أصل تدرك معرفته بالحس والمشاهدة فلا يسع جحده
      - kaynak: "razi"
        yer: "c. 30, s. 582"
        url: "https://shamela.ws/book/23635/5657"
        alinti: >-
          اعْلَمْ أَنَّ وَجْهَ الِاسْتِدْلَالِ بِهَذَا عَلَى كَمَالِ عِلْمِ اللَّهِ تَعَالَى هُوَ أَنَّ الحس دل أن هذه السموات السَّبْعَ، أَجْسَامٌ مَخْلُوقَةٌ عَلَى وَجْهِ الْإِحْكَامِ وَالْإِتْقَانِ، وَكُلُّ فَاعِلٍ كَانَ فِعْلُهُ مُحْكَمًا مُتْقَنًا فَإِنَّهُ لَا بُدَّ وَأَنْ يَكُونَ عَالِمًا، فَدَلَّ هَذِهِ الدَّلَالَةُ عَلَى كَوْنِهِ تَعَالَى عَالِمًا بِالْمَعْلُومَاتِ فَقَوْلُهُ: مَا تَرى فِي خَلْقِ الرَّحْمنِ مِنْ تَفاوُتٍ إِشَارَةٌ إِلَى كَوْنِهَا مُحْكَمَةً مُتْقَنَةً
      - kaynak: "sep-teleolojik"
        yer: "§4.2"
        url: "https://plato.stanford.edu/entries/teleological-arguments/"
        alinti: >-
          If laws are primitive, nothing about them favors regularity. A primitive law is a priori much more
          likely to make the world less regular than more.
        alintiDili: "en"
      - kaynak: "sep-teleolojik"
        yer: "§4.2"
        url: "https://plato.stanford.edu/entries/teleological-arguments/"
        alinti: >-
          Since regularities are far more likely under divine voluntarism than under its rivals, they conclude
          that there is a strong prima facie case that it explains regularities better than its leading
          competitors.
        alintiDili: "en"
      - kaynak: "sep-ince-ayar"
        yer: "§2"
        url: "https://plato.stanford.edu/entries/fine-tuning/"
        alinti: >-
          It is controversial, however, whether this idea can coherently be fleshed out in terms of any
          philosophical account of probability.
        alintiDili: "en"
adimlarBasligi: "Delil: düzenden Yaratıcı'ya nasıl varılır?"
hukumAdimlari:
  - metin: >-
      Evrende uyum ve düzen vardır. Gazzâlî “muhkem” derken tertip, nizam ve uyumu kastettiğini söyler;
      bunun gözlemle bilindiğini, insanın kendi organlarına bakmasının yeteceğini belirtir.
    dayanak: "veri"
    atiflar:
      - kaynak: "el-iktisad"
        yer: "s. 51"
        url: "https://shamela.ws/book/9217/43"
        alinti: >-
          ندعي أن محدث العالم قادر، لأن العالم فعل محكم مرتب متقن منظوم مشتمل على أنواع من العجائب والآيات، وذلك يدل على القدرة. ونرتب القياس فنقول: كل فعل محكم فهو صادر من فاعل قادر، والعالم فعل محكم فهو إذاً صادر من فاعل قادر، ففي أي الأصلين النزاع؟ فإن قيل فلم قلتم أن العالم فعل محكم، قلنا: عنينا بكونه محكماً ترتبه ونظامه وتناسبه، فمن نظر في أعضاء نفسه الظاهرة والباطنة ظهر له من عجائب الاتقان ما يطول حصره، فهذا أصل تدرك معرفته بالحس والمشاهدة فلا يسع جحده
  - metin: >-
      Düzenli iş, bilgi ve kudret ister. Gazzâlî'nin örneği yazıdır: Düzgün satırlar gören birinin, onları
      yazanın yazı bilip bilmediğinden kuşku duyması akla uymaz.
    dayanak: "akil"
    atiflar:
      - kaynak: "el-iktisad"
        yer: "s. 60"
        url: "https://shamela.ws/book/9217/52"
        alinti: >-
          فإن من رأى خطوطاً منظومة تصدر على الاتساق من كاتب ثم استراب في كونه عالماً بصنعة الكتابة كان سفيهاً في استرابته
  - metin: >-
      Kur'an da göğe bakmaya çağırır. Râzî, Mülk 3'ten aynı sonucu çıkarır: Gökler sağlam ve düzenli
      yaratılmıştır; işi böyle olan her fail bilendir; öyleyse Allah her şeyi bilir.
    dayanak: "ayet"
    atiflar:
      - kaynak: "razi"
        yer: "c. 30, s. 582"
        url: "https://shamela.ws/book/23635/5657"
        alinti: >-
          اعْلَمْ أَنَّ وَجْهَ الِاسْتِدْلَالِ بِهَذَا عَلَى كَمَالِ عِلْمِ اللَّهِ تَعَالَى هُوَ أَنَّ الحس دل أن هذه السموات السَّبْعَ، أَجْسَامٌ مَخْلُوقَةٌ عَلَى وَجْهِ الْإِحْكَامِ وَالْإِتْقَانِ، وَكُلُّ فَاعِلٍ كَانَ فِعْلُهُ مُحْكَمًا مُتْقَنًا فَإِنَّهُ لَا بُدَّ وَأَنْ يَكُونَ عَالِمًا، فَدَلَّ هَذِهِ الدَّلَالَةُ عَلَى كَوْنِهِ تَعَالَى عَالِمًا بِالْمَعْلُومَاتِ فَقَوْلُهُ: مَا تَرى فِي خَلْقِ الرَّحْمنِ مِنْ تَفاوُتٍ إِشَارَةٌ إِلَى كَوْنِهَا مُحْكَمَةً مُتْقَنَةً
  - metin: >-
      Kaos bu delili bozmaz, çünkü kaotik hareket de yasaya uyar. Delil “her şey öngörülebilir” demez;
      “işleyiş kurallıdır” der. Kaos teorisi de tam olarak kurallı sistemleri inceler.
    dayanak: "akil"
    atiflar:
      - kaynak: "bishop-chaos"
        yer: "§1.1.1"
        url: "https://plato.stanford.edu/entries/chaos/"
        alinti: >-
          Although some popularized discussions of chaos claim it invalidates determinism, chaotic behavior is
          always deterministic. Much of the confusion over chaos and determinism derives from equating
          determinism with predictability.
        alintiDili: "en"
itirazlar:
  - itiraz: >-
      Evren bir ev ya da saat değil. Evlerin yapıldığını gördük, ama hiç evren yapıldığını görmedik. Belki
      madde, düzenin kaynağını kendi içinde taşıyor. Tasarlandıysa bile neden tek ve kusursuz bir Tanrı?
      Belki acemice denenmiş nice dünyadan biri bu, belki de birkaç ilahın ortak işi. (David Hume'un
      itirazı)
    cevap: >-
      Delil “evren saate benziyor” cümlesine mecbur değildir. Soru şudur: Neden kuralsızlık değil de
      kurallı bir işleyiş var? “Yasalar öyle, işte o kadar” demek düzeni açıklamak değil, açıklamayı orada
      bırakmaktır. Çağdaş felsefeciler Hildebrand ile Metcalf'a göre yasalar böyle temel sayılırsa,
      onlarda düzenliliği kayıran bir şey kalmaz. İkisi, düzenliliği ilahî iradeyle açıklamanın başlıca
      rakiplerinden daha güçlü göründüğü sonucuna varır.

      Maddenin düzeni kendi içinde taşıdığını söylemek de soruyu bitirmez: Bu kurallı madde neden var?

      Cevabın sınırı şudur: Düzen tek başına Yaratıcı'nın birliğini, kusursuzluğunu veya vahyi ispatlamaz;
      kelam kitapları bunlar için ayrı deliller kurar.
    atiflar:
      - kaynak: "hume-diyaloglar"
        yer: "V. bölüm"
        url: "https://www.gutenberg.org/ebooks/4583"
        alinti: >-
          Many worlds might have been botched and bungled, throughout an eternity, ere this system was struck
          out; much labour lost, many fruitless trials made; and a slow, but continued improvement carried on
          during infinite ages in the art of world-making.
        alintiDili: "en"
      - kaynak: "hume-diyaloglar"
        yer: "V. bölüm"
        url: "https://www.gutenberg.org/ebooks/4583"
        alinti: "why may not several deities combine in contriving and framing a world?"
        alintiDili: "en"
      - kaynak: "hume-diyaloglar"
        yer: "II. bölüm"
        url: "https://www.gutenberg.org/ebooks/4583"
        alinti: >-
          matter may contain the source or spring of order originally within itself, as well as mind does;
        alintiDili: "en"
      - kaynak: "sep-teleolojik"
        yer: "§4.2"
        url: "https://plato.stanford.edu/entries/teleological-arguments/"
        alinti: >-
          If laws are primitive, nothing about them favors regularity. A primitive law is a priori much more
          likely to make the world less regular than more.
        alintiDili: "en"
      - kaynak: "sep-teleolojik"
        yer: "§4.2"
        url: "https://plato.stanford.edu/entries/teleological-arguments/"
        alinti: >-
          Since regularities are far more likely under divine voluntarism than under its rivals, they conclude
          that there is a strong prima facie case that it explains regularities better than its leading
          competitors.
        alintiDili: "en"
  - itiraz: >-
      Canlılardaki düzeni evrim açıklıyor. Doğal seçilim, tasarlanmış gibi duran organları tasarımcıya
      ihtiyaç duymadan ortaya çıkarabiliyor.
    cevap: >-
      Doğal seçilimin işlemesi için de kararlı yasalar gerekir. Nizam delili tam da bu yasaları sorar:
      Canlıları ortaya çıkarabilen bu kurallı işleyiş nereden geliyor? Delil bilinmeyene değil, bilinene
      dayanır; bilim yeni bir yasa buldukça düzen kaybolmaz, daha iyi görünür.

      “Bilim şunu açıklayamıyor, demek ki Allah yaptı” demek ise başka bir şeydir; bilim boşluğu
      doldurdukça o söz küçülür. Cevabın sınırı şudur: Organlardaki uyum, artık yüzyıllar önceki kadar
      doğrudan bir delil sayılmıyor. Evrimin dinle ilişkisi ayrı bir konudur.
    atiflar:
      - kaynak: "sep-teleolojik"
        yer: "§3"
        url: "https://plato.stanford.edu/entries/teleological-arguments/"
        alinti: >-
          design arguments depending upon specific biological gaps would be weakened—perhaps fatally.
        alintiDili: "en"
  - itiraz: >-
      Belki sayısız evren var ve biz doğal olarak yaşama uygun olanındayız. Uygun olmasaydı bu soruyu
      soracak kimse de olmazdı.
    cevap: >-
      Evrenleri üreten bir işleyiş varsa onun da bir yasası vardır ve aynı soru onun için sorulur: Bu
      kurallı işleyiş neden var? Yani çoklu evren, soruyu cevaplamaz; bir basamak geriye taşır.

      Ayrıca çarpıcı bir sonuca bakıp “Demek ki çok deneme yapılmış” demenin bir akıl yürütme hatası
      olduğunu savunanlar vardır; Ian Hacking buna ters kumarbaz yanılgısı der. Çoklu evren ciddiye
      alınan, ama tartışmalı bir fikirdir.
    atiflar:
      - kaynak: "sep-ince-ayar"
        yer: "§4.3"
        url: "https://plato.stanford.edu/entries/fine-tuning/"
        alinti: >-
          The inverse gambler's fallacy, identified by Ian Hacking (1987), consists in inferring from an event
          with a remarkable outcome that there have likely been many more events of the same type in the past,
          most with less remarkable outcomes.
        alintiDili: "en"
  - itiraz: >-
      Depremler, hastalıklar, çarpışan gök cisimleri var. Bu nasıl kusursuz düzen? Hume'un kitabında
      söylendiği gibi, makinenin işçiliği pek de iyi görünmüyor.
    cevap: >-
      Nizam delili “Her şey insanın rahatına göre ayarlıdır” demez; işleyişin kurallı olduğunu söyler.
      Deprem de, çarpışma da aynı yasalarla olur. Kaffâl, Mülk 3'teki uyumun Yapan'ın hikmetini göstermede
      de olabileceğini, yani yaratılışın boşuna olmadığını belirtir.

      Bu, acının neden var olduğunu açıklamaz; kötülük meselesi başlı başına bir sorudur ve acı çeken
      birine “Ama evren düzenli” demek cevap olmaz.
    atiflar:
      - kaynak: "hume-diyaloglar"
        yer: "XI. bölüm"
        url: "https://www.gutenberg.org/ebooks/4583"
        alinti: >-
          the inaccurate workmanship of all the springs and principles of the great machine of nature.
        alintiDili: "en"
      - kaynak: "razi"
        yer: "c. 30, s. 582"
        url: "https://shamela.ws/book/23635/5657"
        alinti: >-
          قَالَ الْقَفَّالُ: وَيُحْتَمَلُ أَنْ يَكُونَ الْمَعْنَى: مَا تَرَى فِي خَلْقِ الرَّحْمَنِ مِنْ تَفَاوُتٍ فِي الدَّلَالَةِ عَلَى حِكْمَةِ صَانِعِهَا وَأَنَّهُ لَمْ يَخْلُقْهَا عَبَثًا
tefsirler:
  - mufessir: "Fahreddin er-Râzî (ö. h. 606) · Mefâtîhu'l-gayb"
    ozet: >-
      Mülk 3'ün ilk yarısını kudret, “uyumsuzluk göremezsin” kısmını ilim delili olarak okur: Sağlam ve
      düzenli iş yapan, bilen biri olmak zorundadır. Kaffâl'den ikinci bir ihtimal daha aktarır: Uyum,
      yaratılışın Yapan'ın hikmetini göstermesindedir.
    atiflar:
      - kaynak: "razi"
        yer: "c. 30, s. 582"
        url: "https://shamela.ws/book/23635/5657"
        alinti: >-
          اعْلَمْ أَنَّ وَجْهَ الِاسْتِدْلَالِ بِهَذَا عَلَى كَمَالِ عِلْمِ اللَّهِ تَعَالَى هُوَ أَنَّ الحس دل أن هذه السموات السَّبْعَ، أَجْسَامٌ مَخْلُوقَةٌ عَلَى وَجْهِ الْإِحْكَامِ وَالْإِتْقَانِ، وَكُلُّ فَاعِلٍ كَانَ فِعْلُهُ مُحْكَمًا مُتْقَنًا فَإِنَّهُ لَا بُدَّ وَأَنْ يَكُونَ عَالِمًا، فَدَلَّ هَذِهِ الدَّلَالَةُ عَلَى كَوْنِهِ تَعَالَى عَالِمًا بِالْمَعْلُومَاتِ فَقَوْلُهُ: مَا تَرى فِي خَلْقِ الرَّحْمنِ مِنْ تَفاوُتٍ إِشَارَةٌ إِلَى كَوْنِهَا مُحْكَمَةً مُتْقَنَةً
      - kaynak: "razi"
        yer: "c. 30, s. 582"
        url: "https://shamela.ws/book/23635/5657"
        alinti: >-
          قَالَ الْقَفَّالُ: وَيُحْتَمَلُ أَنْ يَكُونَ الْمَعْنَى: مَا تَرَى فِي خَلْقِ الرَّحْمَنِ مِنْ تَفَاوُتٍ فِي الدَّلَالَةِ عَلَى حِكْمَةِ صَانِعِهَا وَأَنَّهُ لَمْ يَخْلُقْهَا عَبَثًا
  - mufessir: "Kurtubî (ö. h. 671) · el-Câmi' li-ahkâmi'l-Kur'ân"
    ozet: >-
      Yaratılışta eğrilik ve çelişki bulunmadığını, şekiller farklı olsa da bütünün düzgün olduğunu ve
      yaratanını gösterdiğini söyler. “Bundan yalnız gökler kastedilmiştir” görüşünü de aktarır.
    atiflar:
      - kaynak: "kurtubi"
        yer: "c. 18, s. 208"
        url: "https://shamela.ws/book/20855/6784"
        alinti: >-
          وَالْمَعْنَى: مَا تَرَى فِي خَلْقِ الرَّحْمَنِ مِنَ اعْوِجَاجٍ وَلَا تَنَاقُضٍ وَلَا تَبَايُنٍ- بَلْ هِيَ مُسْتَقِيمَةٌ مُسْتَوِيَةٌ دَالَّةٌ عَلَى خَالِقِهَا- وَإِنِ اخْتَلَفَتْ صُوَرُهُ وَصِفَاتُهُ. وَقِيلَ: الْمُرَادُ بِذَلِكَ السَّمَوَاتُ خَاصَّةً، أَيْ مَا تَرَى فِي خَلْقِ السَّمَوَاتِ مِنْ عَيْبٍ
  - mufessir: "İbn Kesîr (ö. h. 774) · Tefsîru'l-Kur'âni'l-azîm"
    ozet: >-
      Âl-i İmrân 191'deki tefekkürü, göklerde ve yerde Yaratan'ın büyüklüğünü, kudretini, ilmini,
      hikmetini, iradesini ve rahmetini gösteren hikmetleri kavramak diye açıklar.
    atiflar:
      - kaynak: "ibn-kesir"
        yer: "c. 2, s. 184"
        url: "https://shamela.ws/book/8473/967"
        alinti: "أي: يفهمون ما فيهما من الحكَم الدالة على عظمة الخالق وقدرته، وعلمه وحكمته، واختياره ورحمته"
gorusler:
  - sahip: "Gazzâlî (ö. h. 505)"
    gorus: >-
      Delili kısa bir kıyasla kurar: Her sağlam ve düzenli iş, kudretli bir failden çıkar; âlem böyle bir
      iştir; öyleyse kudretli bir failden çıkmıştır. İkinci öncülü gözleme, birincisini aklın apaçık
      bilgisine dayandırır.
    atiflar:
      - kaynak: "el-iktisad"
        yer: "s. 51"
        url: "https://shamela.ws/book/9217/43"
        alinti: >-
          ندعي أن محدث العالم قادر، لأن العالم فعل محكم مرتب متقن منظوم مشتمل على أنواع من العجائب والآيات، وذلك يدل على القدرة. ونرتب القياس فنقول: كل فعل محكم فهو صادر من فاعل قادر، والعالم فعل محكم فهو إذاً صادر من فاعل قادر، ففي أي الأصلين النزاع؟ فإن قيل فلم قلتم أن العالم فعل محكم، قلنا: عنينا بكونه محكماً ترتبه ونظامه وتناسبه، فمن نظر في أعضاء نفسه الظاهرة والباطنة ظهر له من عجائب الاتقان ما يطول حصره، فهذا أصل تدرك معرفته بالحس والمشاهدة فلا يسع جحده
  - sahip: "İbn Rüşd (ö. h. 595)"
    gorus: >-
      Kur'an'ın gösterdiği iki yol olduğunu söyler. İnâyet delili, varlıkların insanın hayatına
      uygunluğundan; ihtirâ delili, cansız maddede hayatın, algının ve aklın ortaya çıkarılmasından
      hareket eder. Ona göre bu uygunluk tesadüfle olamaz; bunu isteyen bir fail gerekir. Bu görüş burada
      İbn Rüşd'ün kendi kitabından değil, İbn Teymiyye'nin ondan yaptığı alıntıdan verilmiştir.
    atiflar:
      - kaynak: "der-u-tearuz"
        yer: "İbn Rüşd'ün el-Keşf'inden nakil (Vikikaynak, bölüm 49)"
        url: >-
          https://ar.wikisource.org/wiki/%D8%AF%D8%B1%D8%A1_%D8%AA%D8%B9%D8%A7%D8%B1%D8%B6_%D8%A7%D9%84%D8%B9%D9%82%D9%84_%D9%88%D8%A7%D9%84%D9%86%D9%82%D9%84/49
        alinti: >-
          الطرق الشرعية التي نبه الكتاب عليها ودعا الكل من بابها إذا استقرئ الكتاب وجدت تنحصر في جنسين: أحدهما طرق الوقوف على العناية بالإنسان وخلق جميع الموجودات من أجله وتسمى هذه دليل العناية والطريق الثانية: ما يظهر من اختراع جواهر الأشياء الموجودات مثل اختراع الحياة في الجماد والإدراكات الخمسة والعقل ولنسم هذا دليل الاختراع
      - kaynak: "der-u-tearuz"
        yer: "İbn Rüşd'ün el-Keşf'inden nakil (Vikikaynak, bölüm 49)"
        url: >-
          https://ar.wikisource.org/wiki/%D8%AF%D8%B1%D8%A1_%D8%AA%D8%B9%D8%A7%D8%B1%D8%B6_%D8%A7%D9%84%D8%B9%D9%82%D9%84_%D9%88%D8%A7%D9%84%D9%86%D9%82%D9%84/49
        alinti: >-
          أما الطريق الأولى فتبنى على أصلين: أحدهما: أن جميع الموجودات التي ها هنا موافقة لوجود الإنسان والأصل الثاني: أن هذه الموافقة هي ضرورة من قبل فاعل قاصد لذك مريد إذ ليس يمكن أن تكون هذه الموافقة بالاتفاق
  - sahip: "David Hume (ö. 1776)"
    gorus: >-
      Diyaloglar'ında konuşturduğu Philon, düzenin zihinden geldiği kadar maddenin kendisinden de
      gelebileceğini, benzetmenin zayıf olduğunu ve sonucun tek Tanrı'ya götürmediğini savunur.
    atiflar:
      - kaynak: "hume-diyaloglar"
        yer: "II. bölüm"
        url: "https://www.gutenberg.org/ebooks/4583"
        alinti: >-
          matter may contain the source or spring of order originally within itself, as well as mind does;
        alintiDili: "en"
      - kaynak: "hume-diyaloglar"
        yer: "V. bölüm"
        url: "https://www.gutenberg.org/ebooks/4583"
        alinti: "why may not several deities combine in contriving and framing a world?"
        alintiDili: "en"
terimler: ["nizam-delili", "inayet-delili", "kaos", "determinizm"]
ilgili: ["teselsul", "mucizeler", "peygamberligin-delilleri"]
etiketler: ["kelam", "nizam delili", "kaos", "evren", "bilim"]
---

Gündelik dilde kaos “karmakarışık, kuralsız” demektir. Bilimde ise kaos, **kurallı bir sistemin başlangıç koşullarına aşırı duyarlı olmasıdır**. Yukarıda büyük açıyla bırakılan sarkaçlar böyledir: Kuralları hiç değişmez, yalnız küçücük bir fark hızla büyür.

“Evren kaos, öyleyse düzen de yaratıcı da yok” diyen itiraz bu iki anlamı karıştırır. Bilimin “kaotik” dediği sistem düzensiz değil, yasaya uyan bir sistemdir. Stanford Felsefe Ansiklopedisi'nin [kaos maddesi](https://plato.stanford.edu/entries/chaos/) de kaotik davranışın her zaman belirlenimci olduğunu, yani aynı başlangıçtan hep aynı sonucun çıktığını söyler.
