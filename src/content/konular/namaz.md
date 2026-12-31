---
# Bu içerik İNCELEMEDEDİR. Kaynaklarıyla karşılaştırılıp onaylanmadan "durum: onayli" yapılmamalıdır.
baslik: "Namaz neden bu kadar önemli?"
soru: "Namaz neden bu kadar önemli?"
bolum: "sorular"
sira: 4
durum: "incelemede"
kisaCevap: >-
  Çünkü namaz, insanın Allah'ı andığı ve O'nun huzurunda durduğu ibadettir. Kur'an onu vakitleri belli
  bir farz olarak bildirir ve insanı kötülükten alıkoyduğunu söyler. Hz. Peygamber namazı dinin direği
  diye anar; beş vakti, kapının önünden akan ve günde beş kez yıkanılan bir nehre benzetir. Beş vaktin
  farz olduğunda Müslümanlar birleşir. Kapı zorlanana da açıktır: Unutan hatırladığında, gücü yetmeyen
  gücünün yettiği biçimde kılar.
gorsel:
  tur: "ozel"
  bilesen: "GunDairesi"
  ad: "24 saatlik gün dairesi"
  veri:
    baslik: "Beş vakit günü nasıl böler?"
    uyari: >-
      Örnek bir gün: Güneş 06.00'da doğuyor, 18.00'de batıyor; diğer saatler de örnektir. Gerçek vakitler
      bulunduğun yere ve mevsime göre her gün değişir, bu çizim vakit hesabı için kullanılmaz.
    baslangic: 780
    vakitler:
      - id: "sabah"
        ad: "Sabah"
        basla: 270
        bitir: 360
        baslar: "Tan yeri ağarınca (fecr-i sâdık)"
        biter: "Güneş doğunca"
      - id: "ogle"
        ad: "Öğle"
        basla: 720
        bitir: 930
        baslar: "Güneş tepe noktasından kayınca (zevâl)"
        biter: "İkindi vakti girince"
      - id: "ikindi"
        ad: "İkindi"
        basla: 930
        bitir: 1080
        baslar: "Gölge belli bir boya ulaşınca (mezheplere göre bir veya iki misli)"
        biter: "Güneş batınca"
      - id: "aksam"
        ad: "Akşam"
        basla: 1080
        bitir: 1170
        baslar: "Güneş batınca"
        biter: "Batı ufkundaki aydınlık (şafak) kaybolunca"
      - id: "yatsi"
        ad: "Yatsı"
        basla: 1170
        bitir: 270
        baslar: "Şafak kaybolunca"
        biter: "Tan yeri ağarınca; gece yarısından sonraya bırakmamak öğütlenir"
    bosluk: "Güneş doğduktan öğleye kadar farz namaz vakti yoktur."
    isaretler:
      ust: "Güneş tepede"
      alt: "Gece yarısı"
      sol: "Doğuş"
      sag: "Batış"
    ayetler:
      - ref: "17:78"
        ad: "İsrâ 78"
        hedef: "#ayet-17-78"
        vakitler: ["sabah", "aksam", "yatsi"]
        gorusle: ["ogle", "ikindi"]
        not: >-
          Ayetteki “dulûk” güneşin tepeden kayması sayılırsa beş vakit de ayete girer. Batması sayılırsa öğle
          ve ikindi dışarıda kalır.
      - ref: "11:114"
        ad: "Hûd 114"
        hedef: "#ayet-11-114"
        vakitler: ["sabah", "aksam", "yatsi"]
        gorusle: ["ogle", "ikindi"]
        not: >-
          “Gündüzün iki ucu” Mücâhid'e göre sabah ile öğle-ikindidir. İbn Abbas ve Hasan-ı Basrî'ye göre sabah
          ve akşamdır.
      - ref: "30:17-18"
        ad: "Rûm 17-18"
        hedef: "#ayet-30-17-18"
        vakitler: ["sabah", "ogle", "ikindi", "aksam"]
        gorusle: ["yatsi"]
        not: >-
          İbn Abbas'tan gelen bir rivayete göre beş vaktin beşi de buradadır. Ondan gelen diğer rivayette
          yatsı başka ayetlerden çıkarılır.
    kaynaklar:
      - ad: "Müslim, no. 612d"
        url: "https://sunnah.com/muslim:612d"
      - ad: "el-Hidâye, c. 1, s. 40"
        url: "https://shamela.ws/book/11820/46"
      - ad: "Minhâcü't-tâlibîn, s. 21"
        url: "https://shamela.ws/book/12096/21"
      - ad: "Kurtubî, c. 14, s. 14"
        url: "https://shamela.ws/book/20855/5193"
      - ad: "Râzî, c. 21, s. 383"
        url: "https://shamela.ws/book/23635/3625"
dayanaklar: ["ayet", "hadis", "icma"]
ayetler:
  - ref: "20:14"
    asama: "Niçin?"
    ozet: "Namaz, Allah'ı anmak içindir."
    aciklama: >-
      Bu sözler Hz. Mûsâ'ya söylenir ve namazı doğrudan Allah'ı anmaya bağlar. Kurtubî iki anlam aktarır:
      “Namazda beni anasın diye” ve “namaz sayesinde ben seni anayım diye.” Ona göre ayet namazın
      değerinin büyüklüğünü gösterir; çünkü namaz Allah'a yakarış ve O'nun huzurunda duruştur.
    aciklamaAtiflari:
      - kaynak: "kurtubi"
        yer: "c. 11, s. 177"
        url: "https://shamela.ws/book/20855/4316"
        alinti: >-
          فَقِيلَ: يَحْتَمِلُ أَنْ يُرِيدَ لِتَذْكُرَنِي فِيهَا، أَوْ يُرِيدَ لِأَذْكُرَكَ بِالْمَدْحِ فِي عِلِّيِّينَ بِهَا […] وَهَذَا تَنْبِيهٌ عَلَى عِظَمِ قَدْرِ الصَّلَاةِ إِذْ هِيَ تَضَرُّعٌ إِلَى اللَّهِ تَعَالَى، وَقِيَامٌ بَيْنَ يَدَيْهِ، وَعَلَى هَذَا فَالصَّلَاةُ هِيَ الذِّكْرُ
  - ref: "29:45"
    asama: "Hayata etkisi"
    ozet: "Namaz çirkin işlerden ve kötülükten alıkoyar."
    aciklama: >-
      Taberî'ye göre namaz, içinde olanı alıkoyar; onunla meşgul olan kötülükle meşgul olamaz. Namaza
      “uymak” da onu hakkıyla kılmaktır ve bunda kötülükten caydıran bir güç vardır. İbn Kesîr namaza
      devam etmenin zamanla kötülüğü bırakmaya götürdüğünü söyler.
    aciklamaAtiflari:
      - kaynak: "taberi"
        yer: "c. 18, s. 410"
        url: "https://shamela.ws/book/7798/12508"
        alinti: >-
          تنهى من كان فيها، فتَحُولُ بينَه وبينَ إتيانِ الفواحشِ؛ لأن شُغْلَه بها يقطَعُه عن الشغلِ بالمنكرِ […] وذلك أن طاعتَه لها إقامتُه إيَّاها بحدودِها، وفي طاعتِه لها مُزْدَجَرٌ عن الفحشاءِ والمنكرِ
      - kaynak: "ibn-kesir"
        yer: "c. 6, s. 280"
        url: "https://shamela.ws/book/8473/3185"
        alinti: "أن الصلاة تشتمل على شيئين: على ترك الفواحش والمنكرات، أي: إن مواظبتها تحمل على ترك ذلك"
  - ref: "4:103"
    asama: "Vakitli bir farz"
    ozet: "Namaz, vakti belirlenmiş bir farzdır."
    aciklama: >-
      Ayet savaş sırasında kılınan “korku namazı”nın ardından gelir. Taberî'ye göre anlamı şudur: Namaz
      müminlere farzdır, Allah onu yerine getirecekleri vakti belirlemiş ve bildirmiştir. İlk nesillerden
      Zeyd b. Eslem bunu “bir vakit geçtikçe başka bir vakit gelir” diye anlatır.
    aciklamaAtiflari:
      - kaynak: "taberi"
        yer: "c. 7, s. 452"
        url: "https://shamela.ws/book/7798/5017"
        alinti: "إنما هو كانت على المؤمنين فرضًا، وقَّت لهم وقتَ وُجوبِ أدائه، فبيَّن ذلك لهم"
      - kaynak: "taberi"
        yer: "c. 7, s. 451"
        url: "https://shamela.ws/book/7798/5016"
        alinti: "كلما مضَى وقتٌ جاء وقتٌ آخرُ"
  - ref: "17:78"
    asama: "Günün içinde nereye?"
    ozet: "Gün ortasından gece karanlığına ve sabaha uzanan vakitler."
    aciklama: >-
      Kurtubî, müfessirlerin bu ayetin farz namazlara işaret ettiğinde birleştiğini söyler. İbn Kesîr'e
      göre beş vakit de ayetin içindedir: Güneşin kaymasından gece karanlığına kadar öğle, ikindi, akşam
      ve yatsı; “fecir Kur'an'ı” ise sabah namazı. Râzî de “dulûk” kelimesinin güneşin tepeden kayması
      olarak anlaşılmasını savunur; böylece ayet beş vakti kapsar. Diğer yorum Derin katmanındadır.
    aciklamaAtiflari:
      - kaynak: "kurtubi"
        yer: "c. 10, s. 303"
        url: "https://shamela.ws/book/20855/4020"
        alinti: "بِإِجْمَاعٍ مِنَ الْمُفَسِّرِينَ إِشَارَةٌ إِلَى الصَّلَوَاتِ الْمَفْرُوضَةِ"
      - kaynak: "ibn-kesir"
        yer: "c. 5, s. 102"
        url: "https://shamela.ws/book/8473/2513"
        alinti: >-
          فعلى هذا تكون هذه الآية دخل فيها أوقات الصلاة الخمسة فمن قوله: (لِدُلُوكِ الشَّمْسِ إِلَى غَسَقِ اللَّيْلِ) وهو: ظلامه، وقيل: غروب الشمس، أخذ منه الظهر والعصر والمغرب والعشاء، وقوله [تعالى] : (وَقُرْآنَ الْفَجْرِ) يعني: صلاة الفجر
      - kaynak: "razi"
        yer: "c. 21, s. 383"
        url: "https://shamela.ws/book/23635/3625"
        alinti: >-
          فَإِذَا حَمَلْنَا الدُّلُوكَ عَلَى الزَّوَالِ دَخَلَتِ الصَّلَوَاتُ الْخَمْسُ فِي هَذِهِ الْآيَةِ، وَإِنْ حَمَلْنَاهُ عَلَى الْغُرُوبِ لَمْ يَدْخُلْ فِيهِ إِلَّا ثَلَاثُ صَلَوَاتٍ وَهِيَ الْمَغْرِبُ وَالْعِشَاءُ وَالْفَجْرُ
  - ref: "11:114"
    asama: "Gündüzün uçları, gecenin başı"
    ozet: "Gündüzün iki ucunda ve geceye yakın saatlerde namaz."
    aciklama: >-
      Kurtubî, burada farz namazların kastedildiğinde müfessirlerin ayrılmadığını yazar. İlk nesillerden
      Mücâhid'e göre ilk uç sabah, ikinci uç öğle ve ikindidir; “geceye yakın saatler” ise akşam ve
      yatsıdır. Böyle okununca beş vaktin beşi de ayetin içindedir. Diğer yorumlar Derin katmanındadır.
    aciklamaAtiflari:
      - kaynak: "kurtubi"
        yer: "c. 9, s. 109"
        url: "https://shamela.ws/book/20855/3440"
        alinti: >-
          لَمْ يَخْتَلِفْ أَحَدٌ مِنْ أَهْلِ التَّأْوِيلِ فِي أَنَّ الصَّلَاةَ فِي هَذِهِ الْآيَةِ يُرَادُ بِهَا الصَّلَوَاتُ الْمَفْرُوضَةُ […] قَالَ مُجَاهِدٌ: الطَّرَفُ الْأَوَّلُ، صَلَاةُ الصُّبْحِ، وَالطَّرَفُ الثَّانِي صَلَاةُ الظُّهْرِ وَالْعَصْرِ، وَاخْتَارَهُ ابْنُ عَطِيَّةَ. وَقِيلَ: الطَّرَفَانِ الصبح والمغرب، قال ابْنُ عَبَّاسٍ وَالْحَسَنُ
      - kaynak: "ibn-kesir"
        yer: "c. 4, s. 355"
        url: "https://shamela.ws/book/8473/2154"
        alinti: "وكذا قال مجاهد، ومحمد بن كعب، وقتادة، والضحاك: إنها صلاة المغرب والعشاء"
  - ref: "30:17-18"
    asama: "Akşam, sabah, gündüzün sonu, öğle"
    ozet: "Günün dönüm noktalarında Allah'ı tesbih."
    aciklama: >-
      Kurtubî'nin aktardığına göre İbn Abbas “Beş vakit Kur'an'dadır” demiş, nerede olduğu sorulunca bu
      iki ayeti okumuştur. İbn Kesîr burada önce bir tesbih çağrısı görür: Birbirini izleyen bu vakitler
      Allah'ın kudretini gösterir.
    aciklamaAtiflari:
      - kaynak: "kurtubi"
        yer: "c. 14, s. 14"
        url: "https://shamela.ws/book/20855/5193"
        alinti: >-
          قَالَ ابْنُ عَبَّاسٍ: الصَّلَوَاتُ الْخَمْسُ فِي الْقُرْآنِ، قِيلَ لَهُ: أَيْنَ؟ فَقَالَ: قَالَ اللَّهُ تَعَالَى " فَسُبْحانَ اللَّهِ حِينَ تُمْسُونَ" صَلَاةُ الْمَغْرِبِ وَالْعِشَاءِ " وَحِينَ تُصْبِحُونَ" صَلَاةُ الْفَجْرِ " وَعَشِيًّا" الْعَصْرُ " وَحِينَ تُظْهِرُونَ" الظُّهْرُ
      - kaynak: "ibn-kesir"
        yer: "c. 6, s. 307"
        url: "https://shamela.ws/book/8473/3212"
        alinti: >-
          هذا تسبيح منه تعالى لنفسه المقدسة، وإرشاد لعباده إلى تسبيحه وتحميده، في هذه الأوقات المتعاقبة الدالة على كمال قدرته وعظيم سلطانه
adimlarBasligi: "Delil: beş vakit neden farz?"
hukumAdimlari:
  - dayanak: "ayet"
    metin: "Kur'an namazı emreder ve Nisâ 103'te onu vakti belirlenmiş bir farz diye niteler."
    atiflar:
      - kaynak: "taberi"
        yer: "c. 7, s. 452"
        url: "https://shamela.ws/book/7798/5017"
        alinti: "إنما هو كانت على المؤمنين فرضًا، وقَّت لهم وقتَ وُجوبِ أدائه، فبيَّن ذلك لهم"
  - dayanak: "ayet"
    metin: >-
      İsrâ 78, Hûd 114 ve Rûm 17-18 namazı günün belli dönüm noktalarına bağlar. İbn Kesîr İsrâ 78'de beş
      vaktin beşini de bulur; İbn Abbas da “Beş vakit Kur'an'dadır” diyerek Rûm 17-18'i okumuştur.
    atiflar:
      - kaynak: "ibn-kesir"
        yer: "c. 5, s. 102"
        url: "https://shamela.ws/book/8473/2513"
        alinti: >-
          فعلى هذا تكون هذه الآية دخل فيها أوقات الصلاة الخمسة فمن قوله: (لِدُلُوكِ الشَّمْسِ إِلَى غَسَقِ اللَّيْلِ) وهو: ظلامه، وقيل: غروب الشمس، أخذ منه الظهر والعصر والمغرب والعشاء، وقوله [تعالى] : (وَقُرْآنَ الْفَجْرِ) يعني: صلاة الفجر
      - kaynak: "kurtubi"
        yer: "c. 14, s. 14"
        url: "https://shamela.ws/book/20855/5193"
        alinti: >-
          قَالَ ابْنُ عَبَّاسٍ: الصَّلَوَاتُ الْخَمْسُ فِي الْقُرْآنِ، قِيلَ لَهُ: أَيْنَ؟ فَقَالَ: قَالَ اللَّهُ تَعَالَى " فَسُبْحانَ اللَّهِ حِينَ تُمْسُونَ" صَلَاةُ الْمَغْرِبِ وَالْعِشَاءِ " وَحِينَ تُصْبِحُونَ" صَلَاةُ الْفَجْرِ " وَعَشِيًّا" الْعَصْرُ " وَحِينَ تُظْهِرُونَ" الظُّهْرُ
  - dayanak: "hadis"
    metin: >-
      Hz. Peygamber “beş” sayısını açıkça söyler. İslam'ı soran bir adama bir gün ve gecede beş namaz
      olduğunu bildirmiştir.
    hadisler: ["bir-gunde-bes-namaz-buhari-46"]
  - dayanak: "hadis"
    metin: >-
      Her vaktin nerede başlayıp nerede bittiğini de hadisler gösterir. İbn Kesîr, vakitlerin ayrıntısının
      Hz. Peygamber'in sözleri ve uygulamasıyla tevatüren, yani her kuşakta büyük topluluklarca
      aktarılarak geldiğini söyler.
    hadisler: ["namaz-vakitleri-muslim-612"]
    atiflar:
      - kaynak: "ibn-kesir"
        yer: "c. 5, s. 102"
        url: "https://shamela.ws/book/8473/2513"
        alinti: >-
          وقد ثبتت السنة عن رسول الله ﷺ تواترًا من أفعاله وأقواله بتفاصيل هذه الأوقات، على ما عليه عمل أهل الإسلام اليوم، مما تلقوه خلفًا عن سلف، وقرنًا بعد قرن
  - dayanak: "icma"
    metin: >-
      İbn Kudâme, ümmetin bir gün ve gecede beş vakit namazın farz olduğunda icmâ ettiğini, yani görüş
      birliğine vardığını kaydeder.
    atiflar:
      - kaynak: "el-mugni"
        yer: "c. 1, s. 267"
        url: "https://shamela.ws/book/8463/265"
        alinti: >-
          وَهِيَ وَاجِبَةٌ بِالْكِتَابِ وَالسُّنَّةِ وَالْإِجْمَاعِ […] وَأَمَّا الْإِجْمَاعُ فَقَدْ أَجْمَعَتْ الْأُمَّةُ عَلَى وُجُوبِ خَمْسِ صَلَوَاتٍ فِي الْيَوْمِ وَاللَّيْلَةِ
bolumler:
  - baslik: "Hadislerde namazın yeri"
    katman: "aciklama"
    metin: >-
      Namaz, İslam'ın üzerine kurulduğu beş esas sayılırken şehadetten hemen sonra gelir. Bir başka
      hadiste “direk” diye anılır. Çadırı düşün: Direk çekilirse örtü yere iner.

      Bir hadis de kıyamet günü ilk sorulacak amelin namaz olduğunu söyler. Ama aynı hadisin içinde bir
      kolaylık vardır: Farzlardaki eksikler gönüllü kılınan namazlarla tamamlanır.
    hadisler: ["bes-esas-buhari-8", "dinin-diregi-namaz-tirmizi-2616", "ilk-hesap-namaz-tirmizi-413"]
  - baslik: "Aksatıyorsan ya da zorlanıyorsan"
    katman: "aciklama"
    metin: >-
      Kapı açık. Uyuyakalan veya unutan, hatırladığında kılar. Hasta olan veya güç yetiremeyen, gücünün
      yettiği biçimde kılar; İbn Kudâme bunu “gücü ölçüsünde” diye ifade eder. Su bulamayan için de
      teyemmüm vardır.

      Ubâde b. Sâmit'in aktardığı hadis, beş vakti yerine getirene bir söz verir. Yerine getirmeyen için
      ise azabı da affı da Allah'ın dilemesine bırakır. Ciddiyet ve umut aynı cümlede yan yanadır.

      İbn Kudâme'nin aktardığına göre fakihlerin çoğu, namazı tembellikle bırakan kişiyi de Müslüman
      sayar. Görüş ayrılığı ve klasik kitaplardaki hükümler Derin katmanındadır.
    hadisler: ["bes-namaz-ahid-ebu-davud-1420"]
    atiflar:
      - kaynak: "kurtubi"
        yer: "c. 11, s. 177"
        url: "https://shamela.ws/book/20855/4316"
        alinti: "مَنْ نَامَ عَنْ صَلَاةٍ أَوْ نَسِيَهَا فَلْيُصَلِّهَا إِذَا ذَكَرَهَا"
      - kaynak: "el-mugni"
        yer: "c. 2, s. 329"
        url: "https://shamela.ws/book/8463/777"
        alinti: >-
          وَإِنْ تَرَكَهَا لِمَرَضٍ، أَوْ عَجْزٍ عَنْ أَرْكَانِهَا وَشُرُوطِهَا، قِيلَ لَهُ: إنَّ ذَلِكَ لَا يُسْقِطُ الصَّلَاةَ، وَإِنَّهُ يَجِبُ عَلَيْهِ أَنْ يُصَلِّيَ عَلَى حَسَبِ طَاقَتِهِ
      - kaynak: "el-mugni"
        yer: "c. 2, s. 331"
        url: "https://shamela.ws/book/8463/779"
        alinti: >-
          وَالرِّوَايَةُ الثَّانِيَةُ، يُقْتَلُ حَدًّا، مَعَ الْحُكْمِ بِإِسْلَامِهِ، كَالزَّانِي الْمُحْصَنِ، وَهَذَا اخْتِيَارُ أَبِي عَبْدِ اللَّهِ بْنِ بَطَّةَ، وَأَنْكَرَ قَوْلَ مَنْ قَالَ: إنَّهُ يَكْفُر. وَذَكَرَ أَنَّ الْمَذْهَبَ عَلَى هَذَا، لَمْ يَجِدْ فِي الْمَذْهَبِ خِلَافًا فِيهِ. وَهَذَا قَوْلُ أَكْثَرِ الْفُقَهَاءِ، وَقَوْلُ أَبِي حَنِيفَةَ، وَمَالِكٍ، وَالشَّافِعِيِّ
  - baslik: "Tartışmanın kaynağındaki hadis"
    katman: "derin"
    metin: >-
      Yukarıdaki görüş ayrılığı şu hadisin nasıl anlaşılacağından doğar. İbn Kudâme, kelimeyi gerçek
      anlamıyla almayanların bunu “Müslümana sövmek günahtır, onunla savaşmak küfürdür” gibi hadislerdeki
      ağır uyarı diline benzettiğini anlatır.
    hadisler: ["namazi-terk-muslim-82"]
    atiflar:
      - kaynak: "el-mugni"
        yer: "c. 2, s. 332"
        url: "https://shamela.ws/book/8463/780"
        alinti: >-
          وَأَمَّا الْأَحَادِيثُ الْمُتَقَدِّمَةُ فَهِيَ عَلَى سَبِيلِ التَّغْلِيظِ، وَالتَّشْبِيهِ لَهُ بِالْكُفَّارِ، لَا عَلَى الْحَقِيقَةِ
  - baslik: "Beş vakit ne zaman farz kılındı?"
    katman: "derin"
    metin: >-
      Buhârî'deki Mi‘rac hadisine göre beş vakit Mekke döneminde, Mi‘rac gecesinde farz kılındı. Hadis
      önce elli vakit bildirildiğini, sonra beşe indirildiğini, karşılığının ise elli sayıldığını anlatır.

      Bu gecenin tarihi kesin değildir. İbn Âbidîn'in şerh ettiği Hanefî metni hicretten bir buçuk yıl
      önceyi verir. İbn Âbidîn ise bir yıl ve beş yıl önce diyenleri de sıralar. Aynı metin ve İbn Kesîr,
      daha önce iki namaz bulunduğunu kaydeder: güneş doğmadan önce ve batmadan önce.
    hadisler: ["bes-vakit-elli-sevap-buhari-349"]
    atiflar:
      - kaynak: "reddul-muhtar"
        yer: "c. 1, s. 352"
        url: "https://shamela.ws/book/21613/347"
        alinti: >-
          فُرِضَتْ فِي الْإِسْرَاءِ لَيْلَةَ السَّبْتِ سَابِعَ عَشَرَ رَمَضَانَ قَبْلَ الْهِجْرَةِ بِسَنَةٍ وَنِصْفٍ، وَكَانَتْ قَبْلَهُ صَلَاتَيْنِ قَبْلَ طُلُوعِ الشَّمْسِ وَقَبْلَ غُرُوبِهَا […] أَنَّهُمْ اخْتَلَفُوا فِي أَيِّ سَنَةٍ كَانَ الْإِسْرَاءُ بَعْدَ اتِّفَاقِهِمْ عَلَى أَنَّهُ كَانَ بَعْدَ الْبَعْثَةِ. فَجَزَمَ جَمْعٌ بِأَنَّهُ كَانَ قَبْلَ الْهِجْرَةِ بِسَنَةٍ، وَنَقَلَ ابْنُ حَزْمٍ الْإِجْمَاعَ عَلَيْهِ، وَقِيلَ بِخَمْسِ سِنِينَ
      - kaynak: "ibn-kesir"
        yer: "c. 4, s. 355"
        url: "https://shamela.ws/book/8473/2154"
        alinti: >-
          وقد يحتمل أن تكون هذه الآية نزلت قبل فرض الصلوات الخمس ليلة الإسراء؛ فإنه إنما كان يجب من الصلاة صلاتان: صلاة قبل طلوع الشمس، وصلاة قبل غروبها
  - baslik: "Hangi ayet hangi vakti gösterir?"
    katman: "derin"
    metin: >-
      Müfessirler İsrâ 78 ve Hûd 114'ün farz namazlarla ilgili olduğunda birleşir. Hangi kelimenin hangi
      vakti gösterdiğinde ise yorumları farklıdır.

      İsrâ 78: Kurtubî, Hz. Ömer, oğlu, Ebû Hüreyre ve İbn Abbas'ın “dulûk” kelimesini “güneşin tepeden
      kayması” diye açıkladığını aktarır. Bazı sahâbîler ise “güneşin batması” diye anlamıştır. Râzî bu
      durumda ayete yalnız üç namazın gireceğini belirtir.

      Hûd 114: Mücâhid'e göre gündüzün iki ucu sabah ile öğle-ikindidir; başkalarına göre sabah ve
      akşamdır. “Geceye yakın saatler”i Mücâhid, Katâde ve Dahhâk akşam ve yatsı diye açıklar. İbn Kesîr
      bir ihtimali daha hatırlatır: Ayet, beş vakit farz kılınmadan önce inmiş olabilir.

      Rûm 17-18: İbn Abbas'tan gelen bir rivayette ayetler beş, bir başkasında dört namaza işaret eder.
    atiflar:
      - kaynak: "kurtubi"
        yer: "c. 10, s. 303"
        url: "https://shamela.ws/book/20855/4020"
        alinti: >-
          بِإِجْمَاعٍ مِنَ الْمُفَسِّرِينَ إِشَارَةٌ إِلَى الصَّلَوَاتِ الْمَفْرُوضَةِ […] وَاخْتَلَفَ الْعُلَمَاءُ فِي الدُّلُوكِ عَلَى قَوْلَيْنِ: أَحَدُهُمَا- أَنَّهُ زَوَالُ الشَّمْسِ عَنْ كَبِدِ السَّمَاءِ، قَالَهُ عُمَرُ وَابْنُهُ وَأَبُو هُرَيْرَةَ وَابْنُ عَبَّاسٍ وَطَائِفَةٌ سِوَاهُمْ مِنْ عُلَمَاءِ التَّابِعِينَ وَغَيْرِهِمْ. الثَّانِي- أن الدلوك هو المغرب
      - kaynak: "razi"
        yer: "c. 21, s. 383"
        url: "https://shamela.ws/book/23635/3625"
        alinti: >-
          فَإِذَا حَمَلْنَا الدُّلُوكَ عَلَى الزَّوَالِ دَخَلَتِ الصَّلَوَاتُ الْخَمْسُ فِي هَذِهِ الْآيَةِ، وَإِنْ حَمَلْنَاهُ عَلَى الْغُرُوبِ لَمْ يَدْخُلْ فِيهِ إِلَّا ثَلَاثُ صَلَوَاتٍ وَهِيَ الْمَغْرِبُ وَالْعِشَاءُ وَالْفَجْرُ
      - kaynak: "kurtubi"
        yer: "c. 9, s. 109"
        url: "https://shamela.ws/book/20855/3440"
        alinti: >-
          لَمْ يَخْتَلِفْ أَحَدٌ مِنْ أَهْلِ التَّأْوِيلِ فِي أَنَّ الصَّلَاةَ فِي هَذِهِ الْآيَةِ يُرَادُ بِهَا الصَّلَوَاتُ الْمَفْرُوضَةُ […] قَالَ مُجَاهِدٌ: الطَّرَفُ الْأَوَّلُ، صَلَاةُ الصُّبْحِ، وَالطَّرَفُ الثَّانِي صَلَاةُ الظُّهْرِ وَالْعَصْرِ، وَاخْتَارَهُ ابْنُ عَطِيَّةَ. وَقِيلَ: الطَّرَفَانِ الصبح والمغرب، قال ابْنُ عَبَّاسٍ وَالْحَسَنُ
      - kaynak: "ibn-kesir"
        yer: "c. 4, s. 355"
        url: "https://shamela.ws/book/8473/2154"
        alinti: >-
          وكذا قال مجاهد، ومحمد بن كعب، وقتادة، والضحاك: إنها صلاة المغرب والعشاء […] وقد يحتمل أن تكون هذه الآية نزلت قبل فرض الصلوات الخمس ليلة الإسراء؛ فإنه إنما كان يجب من الصلاة صلاتان: صلاة قبل طلوع الشمس، وصلاة قبل غروبها
      - kaynak: "kurtubi"
        yer: "c. 14, s. 14"
        url: "https://shamela.ws/book/20855/5193"
        alinti: >-
          قَالَ ابْنُ عَبَّاسٍ: الصَّلَوَاتُ الْخَمْسُ فِي الْقُرْآنِ، قِيلَ لَهُ: أَيْنَ؟ فَقَالَ: قَالَ اللَّهُ تَعَالَى " فَسُبْحانَ اللَّهِ حِينَ تُمْسُونَ" صَلَاةُ الْمَغْرِبِ وَالْعِشَاءِ " وَحِينَ تُصْبِحُونَ" صَلَاةُ الْفَجْرِ " وَعَشِيًّا" الْعَصْرُ " وَحِينَ تُظْهِرُونَ" الظُّهْرُ […] وَعَنِ ابْنِ عَبَّاسٍ أَيْضًا وَقَتَادَةُ: أَنَّ الْآيَةَ تَنْبِيهٌ عَلَى أَرْبَعِ صَلَوَاتٍ: الْمَغْرِبُ وَالصُّبْحُ وَالْعَصْرُ وَالظُّهْرُ
  - baslik: "Namaz ve kötülük üzerine iki rivayet"
    katman: "derin"
    metin: >-
      İbn Kesîr, Ahmed b. Hanbel'in Müsned'inden şunu aktarır: Gece namaz kılıp sabah hırsızlık yapan biri
      için “söylediği şey onu alıkoyacaktır” denmiştir. Baktığımız sayfada bu rivayetin sıhhat derecesi
      verilmiyor.

      “Namazı kendisini alıkoymayan Allah'tan ancak uzaklaşır” sözü yaygındır. İbn Kesîr'e göre bu sözün
      Hz. Peygamber'e değil, ilk nesillere ait olması daha doğrudur. Kurtubî'nin aktardığı bir açıklamaya
      göre de günahkârın namazı, bir günah gibi onu Allah'tan uzaklaştırmaz.
    atiflar:
      - kaynak: "ibn-kesir"
        yer: "c. 6, s. 282"
        url: "https://shamela.ws/book/8473/3187"
        alinti: "جاء رجل إلى النبي ﷺ فقال: إن فلانا يصلي بالليل فإذا أصبح سرق؟ فقال: \"إنه سينهاه ما يقول"
      - kaynak: "ibn-kesir"
        yer: "c. 6, s. 281"
        url: "https://shamela.ws/book/8473/3186"
        alinti: "والأصح في هذا كله الموقوفات عن ابن مسعود، وابن عباس، والحسن وقتادة، والأعمش وغيرهم"
      - kaynak: "kurtubi"
        yer: "c. 13, s. 348"
        url: "https://shamela.ws/book/20855/5162"
        alinti: >-
          فَغَيْرُ جَائِزٍ أَنْ يَقُولَ إِنَّ نَفْسَ صَلَاةِ الْعَاصِي تُبْعِدُهُ مِنَ اللَّهِ حَتَّى كَأَنَّهَا مَعْصِيَةٌ
  - baslik: "Vakitlerin sınırında farklı görüşler"
    katman: "derin"
    metin: >-
      Beş vaktin kendisinde değil, bazı sınırlarında görüş ayrılığı vardır.

      İkindinin başı: Şâfiî metni Minhâc'a göre gölge bir misli olunca başlar. Hanefî kaynağı el-Hidâye'ye
      göre iki öğrencisi Ebû Yûsuf ve Muhammed de böyle der; Ebû Hanîfe ise iki misli şartını arar.

      Akşamın sonu: “Şafak” Ebû Hanîfe'ye göre kızıllıktan sonraki beyazlık, iki öğrencisine göre
      kızıllığın kendisidir.

      Yatsının sonu: Müslim'deki hadis gecenin yarısını söyler. Fıkıh kitapları vaktin tan yeri ağarıncaya
      kadar sürdüğünü, ama o kadar geciktirmemenin daha iyi olduğunu yazar.

      Birleştirme (cem): Hacda Arafat ve Müzdelife dışında iki namazı birleştirmeyi çoğunluk belli
      durumlarda caiz görür; Ebû Hanîfe ve öğrencileri görmez. Râzî, yolculuk ve yağmuru bu özürlere örnek
      verir, mazeretsiz birleştirmeyi caiz saymaz.
    atiflar:
      - kaynak: "minhacut-talibin"
        yer: "s. 21"
        url: "https://shamela.ws/book/12096/21"
        alinti: >-
          الظهر وأول وقته زوال الشمس وآخره مصير ظل الشيء مثله سوى ظل استواء الشمس وهو أول وقت العصر ويبقى حتى تغرب […] والعشاء بمغيب الشفق ويبقى إلى الفجر والاختيار أن لا تؤخر عن ثلث الليل وفي قول نصفه
      - kaynak: "el-hidaye"
        yer: "c. 1, s. 40"
        url: "https://shamela.ws/book/11820/46"
        alinti: >-
          وآخر وقتها عند أبي حنيفة ﵀ إذا صار ظل كل شيء مثليه سوى فيء الزوال وقالا إذا صار الظل مثله […] ثم الشفق هو البياض الذي في الأفق بعد الحمرة عند أبي حنيفة رحمه الله تعالى وعندهما هو الحمرة
      - kaynak: "el-hidaye"
        yer: "c. 1, s. 41"
        url: "https://shamela.ws/book/11820/47"
        alinti: "وأول وقت العشاء إذا غاب الشفق وآخر وقتها مالم يطلع الفجر الثاني"
      - kaynak: "bidayetul-muctehid"
        yer: "c. 1, s. 181"
        url: "https://shamela.ws/book/21739/173"
        alinti: >-
          وَاخْتَلَفُوا فِي الْجَمْعِ فِي غَيْرِ هَذَيْنِ الْمَكَانَيْنِ، فَأَجَازَهُ الْجُمْهُورُ عَلَى اخْتِلَافٍ بَيْنَهُمْ فِي الْمَوَاضِعِ الَّتِي يَجُوزُ فِيهَا مِنَ الَّتِي لَا يَجُوزُ، وَمَنَعَهُ أَبُو حَنِيفَةَ، وَأَصْحَابُهُ بِإِطْلَاقٍ
      - kaynak: "razi"
        yer: "c. 21, s. 384"
        url: "https://shamela.ws/book/23635/3626"
        alinti: >-
          إِلَّا أَنَّهُ دَلَّ الدَّلِيلُ عَلَى أَنَّ الْجَمْعَ في الحضر من غير عذر ولا يَجُوزُ فَوَجَبَ أَنْ يَكُونَ الْجَمْعُ جَائِزًا بِعُذْرِ السَّفَرِ وَعُذْرِ الْمَطَرِ
  - baslik: "Vitir altıncı bir farz mı?"
    katman: "derin"
    metin: >-
      İbn Rüşd'ün aktardığına göre Mâlik, Şâfiî ve çoğunluk yalnız beş vakti gerekli görür. Ebû Hanîfe ve
      öğrencileri yatsıdan sonra kılınan vitir namazını da vâcip sayar. Ayrılık, bu konudaki hadislerin
      birbirinden farklı görünmesinden doğar. Beş vaktin farz oluşu bu tartışmadan etkilenmez.
    atiflar:
      - kaynak: "bidayetul-muctehid"
        yer: "c. 1, s. 96"
        url: "https://shamela.ws/book/21739/88"
        alinti: >-
          قَوْلُ مَالِكٍ وَالشَّافِعِيِّ وَالْأَكْثَرِ، وَهُوَ أَنَّ الْوَاجِبَ هِيَ الْخَمْسُ صَلَوَاتٍ فَقَطْ لَا غَيْرُ. وَالثَّانِي: قَوْلُ أَبِي حَنِيفَةَ وَأَصْحَابِهِ، وَهُوَ أَنَّ الْوِتْرَ وَاجِبٌ مَعَ الْخَمْسِ
hikmetler:
  - baslik: "Unutkan insana düzenli bir hatırlatma"
    metin: >-
      Tâhâ 14 namazı “anmak” ile açıklar. Kurtubî, namazda Allah'ın huzurunda olduğunu düşünen kişinin
      hâlinin düzeldiğini söyler. Bu etki sönmeye yüz tutmadan yeni bir namaz gelir ve onu yine en iyi
      hâline döndürür. Günün bölünmesi bu yüzden değerlidir: Ara çok uzamaz.
    atiflar:
      - kaynak: "kurtubi"
        yer: "c. 13, s. 348"
        url: "https://shamela.ws/book/20855/5162"
        alinti: >-
          فَإِذَا دَخَلَ الْمُصَلِّي فِي مِحْرَابِهِ وَخَشَعَ وأخبت لربه وادكر أَنَّهُ وَاقِفٌ بَيْنَ يَدَيْهِ، وَأَنَّهُ مُطَّلِعٌ عَلَيْهِ وَيَرَاهُ، صَلُحَتْ لِذَلِكَ نَفْسُهُ وَتَذَلَّلَتْ، وَخَامَرَهَا ارْتِقَابُ اللَّهِ تَعَالَى، وَظَهَرَتْ عَلَى جَوَارِحِهِ هَيْبَتُهَا، وَلَمْ يَكَدْ يَفْتُرُ مِنْ ذَلِكَ حَتَّى تُظِلَّهُ صَلَاةٌ أُخْرَى يَرْجِعُ بِهَا إِلَى أَفْضَلِ حَالَةٍ
  - baslik: "Günün her dönümünde bir durak"
    metin: >-
      Râzî beş vakti insan ömrüne benzetir. Sabah, uykudan uyanıp ışığa kavuşmanın şükrüdür. Öğleyle
      birlikte güneş alçalmaya başlar, ikindi yaşlılığı andırır. Batış ölüm gibidir; yatsıda güneşin izi
      de silinir. Râzî sözünü “Allah fiillerinin sırlarını en iyi bilendir” diye bitirir.
    atiflar:
      - kaynak: "razi"
        yer: "c. 11, s. 210"
        url: "https://shamela.ws/book/23635/1875"
        alinti: >-
          فَأَوْجَبَ عِنْدَ قُرْبِ الشَّمْسِ مِنَ الطُّلُوعِ صَلَاةَ الْفَجْرِ شُكْرًا لِلنِّعْمَةِ الْعَظِيمَةِ الْحَاصِلَةِ بِسَبَبِ زَوَالِ تِلْكَ الظُّلْمَةِ وَحُصُولِ النُّورِ، وَبِسَبَبِ زَوَالِ النَّوْمِ الَّذِي هُوَ كَالْمَوْتِ وَحُصُولِ الْيَقَظَةِ الَّتِي هِيَ كَالْحَيَاةِ […] ثُمَّ إِذَا غَرَبَتِ الشَّمْسُ أَشْبَهَتْ هَذِهِ الْحَالَةُ مَا إِذَا مَاتَ الْإِنْسَانُ، فَلَا جَرَمَ أَوْجَبَ اللَّه تَعَالَى عِنْدَ هَذِهِ الْحَالَةِ صَلَاةَ الْمَغْرِبِ، ثُمَّ لَمَّا غَرَبَ الشَّفَقُ فَكَأَنَّهُ انْمَحَتْ آثَارُ الشَّمْسِ وَلَمْ يَبْقَ مِنْهَا فِي الدُّنْيَا خَبَرٌ وَلَا أَثَرٌ، فَلَا جَرَمَ أَوْجَبَ اللَّه تَعَالَى صَلَاةَ الْعِشَاءِ […] واللَّه أعلم بأسرار أفعاله
  - baslik: "Günde beş kez arınma"
    metin: >-
      Hz. Peygamber beş vakti, kapının önünden akan ve günde beş kez yıkanılan bir nehre benzetir.
      Benzetme, hata yapan insana günde beş kez yeniden temizlenme imkânı verildiğini anlatır.
    hadisler: ["nehir-benzetmesi-buhari-528"]
itirazlar:
  - itiraz: >-
      Namaz kılıp yalan söyleyen, kul hakkı yiyen, zulmeden bunca insan var. Kılmayıp dürüst yaşayanlar da
      var. O hâlde “namaz kötülükten alıkoyar” sözü gerçeğe uymuyor.
    cevap: >-
      Kur'an kılınan her namazı övmez. Mâûn sûresinde namazından gafil olanlar kınanır; İbn Kesîr bunu
      vaktini geçirmekten, özensiz ve huşûsuz kılmaya kadar geniş anlar. Yani anlattığın çelişkiyi önce
      Kur'an dile getirir.

      Müfessirler alıkoymanın nasıl olduğunu da açıklar. Taberî'ye göre namaz, onu hakkıyla kılanı ve ona
      uyanı alıkoyar. İbn Kesîr'e göre bu, devam ettikçe gerçekleşir: Namaza bağlılık insanı kötülüğü
      bırakmaya götürür. Namaz ahlakın yerine geçmez; insanı ahlaka taşımak için vardır. Kötülükten
      uzaklaştırmıyorsa kişinin kendi namazına bakması gerekir.

      Gözlemin doğru yanı da var: Ayet bir istatistik vermez, namaz kılmayan herkesin kötü olduğunu da
      söylemez.
    atiflar:
      - kaynak: "ibn-kesir"
        yer: "c. 8, s. 493"
        url: "https://shamela.ws/book/8473/4539"
        alinti: >-
          إما عن فعلها بالكلية، كما قاله ابن عباس، وإما عن فعلها في الوقت المقدر لها شرعا، فيخرجها عن وقتها بالكلية، كما قاله مسروق، وأبو الضحى. وقال عطاء بن دينار: والحمد لله الذي قال: (عَنْ صَلاتِهِمْ سَاهُونَ) ولم يقل: في صلاتهم ساهون. وإما عن وقتها الأول فيؤخرونها إلى آخره دائما أو غالبا. وإما عن أدائها بأركانها وشروطها على الوجه المأمور به. وإما عن الخشوع فيها والتدبر لمعانيها، فاللفظ يشمل هذا كله
      - kaynak: "taberi"
        yer: "c. 18, s. 410"
        url: "https://shamela.ws/book/7798/12508"
        alinti: >-
          وذلك أن طاعتَه لها إقامتُه إيَّاها بحدودِها، وفي طاعتِه لها مُزْدَجَرٌ عن الفحشاءِ والمنكرِ
      - kaynak: "ibn-kesir"
        yer: "c. 6, s. 280"
        url: "https://shamela.ws/book/8473/3185"
        alinti: "أن الصلاة تشتمل على شيئين: على ترك الفواحش والمنكرات، أي: إن مواظبتها تحمل على ترك ذلك"
  - itiraz: >-
      Hiçbir şeye ihtiyacı olmayan bir Allah neden günde beş kez kendisine secde edilmesini istesin? Bu,
      övülme ihtiyacı değil mi?
    cevap: >-
      Hayır; muhtaç olan Allah değil, insandır. İbn Kesîr, Zâriyât 56-58'i açıklarken Allah'ın insanları
      “onlara ihtiyacı olduğu için değil”, kendilerine ibadeti emretmek üzere yarattığını söyler. İnsanlar
      ise her hâllerinde O'na muhtaçtır.

      Öyleyse namaz kimin işine yarar? Tâhâ 14 hatırlamaktan, Ankebût 45 kötülükten korunmaktan söz eder;
      ikisi de insanda gerçekleşir. Yani namaz, Allah'a bir şey katmak için değil, insana bir şey
      kazandırmak içindir. Allah'ın var olup olmadığı ise ayrı ve daha temel bir sorudur.
    atiflar:
      - kaynak: "ibn-kesir"
        yer: "c. 7, s. 425"
        url: "https://shamela.ws/book/8473/3923"
        alinti: >-
          إنما خلقتهم لآمرهم بعبادتي، لا لاحتياجي إليهم […] وأخبر أنه غير محتاج إليهم، بل هم الفقراء إليه في جميع أحوالهم
      - kaynak: "kurtubi"
        yer: "c. 11, s. 177"
        url: "https://shamela.ws/book/20855/4316"
        alinti: >-
          وَهَذَا تَنْبِيهٌ عَلَى عِظَمِ قَدْرِ الصَّلَاةِ إِذْ هِيَ تَضَرُّعٌ إِلَى اللَّهِ تَعَالَى، وَقِيَامٌ بَيْنَ يَدَيْهِ، وَعَلَى هَذَا فَالصَّلَاةُ هِيَ الذِّكْرُ
  - itiraz: "Kur'an'da “beş vakit” ifadesi geçmiyor. Demek ki bu sayı sonradan konmuş."
    cevap: >-
      Sayıyı bizzat Hz. Peygamber söyler: “Bir gün ve gecede beş namaz.” Beş vakit, onun her gün yaşanan
      uygulamasıyla da bilinir. İbn Kesîr bu aktarımın kuşaktan kuşağa kesintisiz geldiğini, İbn Kudâme
      ümmetin bunda birleştiğini söyler. Sonradan konmuş bir sayı değildir.

      Bu ayetlerde “beş” sayısının geçmediği doğrudur; Kur'an vakitlere işaret eder. İbn Abbas'a beş
      vaktin Kur'an'da nerede olduğu sorulunca Rûm 17-18'i okumuştur; ondan gelen başka bir rivayet bu
      ayetlerde dört vakit sayar. Delil, ayet ile sünnetin birlikte okunmasıdır. Sünneti delil saymayan
      biriyle ise önce sünnetin yeri konuşulmalıdır.
    hadisler: ["bir-gunde-bes-namaz-buhari-46"]
    atiflar:
      - kaynak: "ibn-kesir"
        yer: "c. 5, s. 102"
        url: "https://shamela.ws/book/8473/2513"
        alinti: >-
          وقد ثبتت السنة عن رسول الله ﷺ تواترًا من أفعاله وأقواله بتفاصيل هذه الأوقات، على ما عليه عمل أهل الإسلام اليوم، مما تلقوه خلفًا عن سلف، وقرنًا بعد قرن
      - kaynak: "el-mugni"
        yer: "c. 1, s. 267"
        url: "https://shamela.ws/book/8463/265"
        alinti: >-
          وَأَمَّا الْإِجْمَاعُ فَقَدْ أَجْمَعَتْ الْأُمَّةُ عَلَى وُجُوبِ خَمْسِ صَلَوَاتٍ فِي الْيَوْمِ وَاللَّيْلَةِ
      - kaynak: "kurtubi"
        yer: "c. 14, s. 14"
        url: "https://shamela.ws/book/20855/5193"
        alinti: >-
          قَالَ ابْنُ عَبَّاسٍ: الصَّلَوَاتُ الْخَمْسُ فِي الْقُرْآنِ، قِيلَ لَهُ: أَيْنَ؟ فَقَالَ: قَالَ اللَّهُ تَعَالَى " فَسُبْحانَ اللَّهِ حِينَ تُمْسُونَ" صَلَاةُ الْمَغْرِبِ وَالْعِشَاءِ " وَحِينَ تُصْبِحُونَ" صَلَاةُ الْفَجْرِ " وَعَشِيًّا" الْعَصْرُ " وَحِينَ تُظْهِرُونَ" الظُّهْرُ […] وَعَنِ ابْنِ عَبَّاسٍ أَيْضًا وَقَتَادَةُ: أَنَّ الْآيَةَ تَنْبِيهٌ عَلَى أَرْبَعِ صَلَوَاتٍ: الْمَغْرِبُ وَالصُّبْحُ وَالْعَصْرُ وَالظُّهْرُ
tefsirler:
  - mufessir: "Taberî (ö. h. 310) · Câmiu'l-beyân"
    ozet: >-
      Nisâ 103'te “farz” ve “vakitli” açıklamalarını birbirine yakın bulur; en doğrusunun “vakti
      belirlenmiş farz” olduğunu söyler. Ankebût 45'te namazın kişiyi iki yoldan alıkoyduğunu anlatır:
      Namazdayken kötülükle meşgul olamaz; namazı hakkıyla kılması da onu kötülükten caydırır.
    atiflar:
      - kaynak: "taberi"
        yer: "c. 7, s. 452"
        url: "https://shamela.ws/book/7798/5017"
        alinti: "إنما هو كانت على المؤمنين فرضًا، وقَّت لهم وقتَ وُجوبِ أدائه، فبيَّن ذلك لهم"
      - kaynak: "taberi"
        yer: "c. 18, s. 410"
        url: "https://shamela.ws/book/7798/12508"
        alinti: >-
          تنهى من كان فيها، فتَحُولُ بينَه وبينَ إتيانِ الفواحشِ؛ لأن شُغْلَه بها يقطَعُه عن الشغلِ بالمنكرِ […] وذلك أن طاعتَه لها إقامتُه إيَّاها بحدودِها، وفي طاعتِه لها مُزْدَجَرٌ عن الفحشاءِ والمنكرِ
  - mufessir: "Kurtubî (ö. h. 671) · el-Câmi' li-ahkâmi'l-Kur'ân"
    ozet: >-
      Vakit ayetlerinin farz namazlarla ilgili olduğunda birlik bulunduğunu, hangi kelimenin hangi vakti
      gösterdiğinde ise ayrılık olduğunu ayrıntısıyla aktarır. Ankebût 45'te namazın etkisini, huzurda
      olduğunu bilmenin insanda bıraktığı izle açıklar.
    atiflar:
      - kaynak: "kurtubi"
        yer: "c. 10, s. 303"
        url: "https://shamela.ws/book/20855/4020"
        alinti: "بِإِجْمَاعٍ مِنَ الْمُفَسِّرِينَ إِشَارَةٌ إِلَى الصَّلَوَاتِ الْمَفْرُوضَةِ"
      - kaynak: "kurtubi"
        yer: "c. 9, s. 109"
        url: "https://shamela.ws/book/20855/3440"
        alinti: >-
          قَالَ مُجَاهِدٌ: الطَّرَفُ الْأَوَّلُ، صَلَاةُ الصُّبْحِ، وَالطَّرَفُ الثَّانِي صَلَاةُ الظُّهْرِ وَالْعَصْرِ، وَاخْتَارَهُ ابْنُ عَطِيَّةَ. وَقِيلَ: الطَّرَفَانِ الصبح والمغرب، قال ابْنُ عَبَّاسٍ وَالْحَسَنُ
      - kaynak: "kurtubi"
        yer: "c. 13, s. 348"
        url: "https://shamela.ws/book/20855/5162"
        alinti: >-
          فَإِذَا دَخَلَ الْمُصَلِّي فِي مِحْرَابِهِ وَخَشَعَ وأخبت لربه وادكر أَنَّهُ وَاقِفٌ بَيْنَ يَدَيْهِ، وَأَنَّهُ مُطَّلِعٌ عَلَيْهِ وَيَرَاهُ، صَلُحَتْ لِذَلِكَ نَفْسُهُ وَتَذَلَّلَتْ، وَخَامَرَهَا ارْتِقَابُ اللَّهِ تَعَالَى، وَظَهَرَتْ عَلَى جَوَارِحِهِ هَيْبَتُهَا، وَلَمْ يَكَدْ يَفْتُرُ مِنْ ذَلِكَ حَتَّى تُظِلَّهُ صَلَاةٌ أُخْرَى يَرْجِعُ بِهَا إِلَى أَفْضَلِ حَالَةٍ
  - mufessir: "Fahreddin er-Râzî (ö. h. 606) · Mefâtîhu'l-gayb"
    ozet: >-
      İsrâ 78'de “dulûk”un güneşin tepeden kayması olarak anlaşılmasını savunur; böylece ayet beş vakti
      kapsar. Nisâ 103'te vakitlerin güneşin doğuş, yükseliş, alçalış ve batışıyla uyumunu insan ömrüne
      benzeterek anlatır. Bu bir benzetmedir, vakitlerin kesin sebebi değildir; Râzî de sözünü “Allah
      fiillerinin sırlarını en iyi bilendir” diye bitirir.
    atiflar:
      - kaynak: "razi"
        yer: "c. 21, s. 383"
        url: "https://shamela.ws/book/23635/3625"
        alinti: >-
          فَإِذَا حَمَلْنَا الدُّلُوكَ عَلَى الزَّوَالِ دَخَلَتِ الصَّلَوَاتُ الْخَمْسُ فِي هَذِهِ الْآيَةِ، وَإِنْ حَمَلْنَاهُ عَلَى الْغُرُوبِ لَمْ يَدْخُلْ فِيهِ إِلَّا ثَلَاثُ صَلَوَاتٍ وَهِيَ الْمَغْرِبُ وَالْعِشَاءُ وَالْفَجْرُ
      - kaynak: "razi"
        yer: "c. 11, s. 210"
        url: "https://shamela.ws/book/23635/1875"
        alinti: >-
          فَأَوْجَبَ عِنْدَ قُرْبِ الشَّمْسِ مِنَ الطُّلُوعِ صَلَاةَ الْفَجْرِ شُكْرًا لِلنِّعْمَةِ الْعَظِيمَةِ الْحَاصِلَةِ بِسَبَبِ زَوَالِ تِلْكَ الظُّلْمَةِ وَحُصُولِ النُّورِ، وَبِسَبَبِ زَوَالِ النَّوْمِ الَّذِي هُوَ كَالْمَوْتِ وَحُصُولِ الْيَقَظَةِ الَّتِي هِيَ كَالْحَيَاةِ […] واللَّه أعلم بأسرار أفعاله
  - mufessir: "İbn Kesîr (ö. h. 774) · Tefsîru'l-Kur'âni'l-azîm"
    ozet: >-
      İsrâ 78'de beş vaktin de bulunduğunu, ayrıntının ise sünnetle geldiğini söyler. Hûd 114'ün beş
      vakitten önce inmiş olabileceğini not eder. Mâûn sûresindeki “gaflet”i namazı terk etmekten huşûsuz
      kılmaya kadar geniş tutar.
    atiflar:
      - kaynak: "ibn-kesir"
        yer: "c. 5, s. 102"
        url: "https://shamela.ws/book/8473/2513"
        alinti: >-
          فعلى هذا تكون هذه الآية دخل فيها أوقات الصلاة الخمسة فمن قوله: (لِدُلُوكِ الشَّمْسِ إِلَى غَسَقِ اللَّيْلِ) وهو: ظلامه، وقيل: غروب الشمس، أخذ منه الظهر والعصر والمغرب والعشاء، وقوله [تعالى] : (وَقُرْآنَ الْفَجْرِ) يعني: صلاة الفجر
      - kaynak: "ibn-kesir"
        yer: "c. 4, s. 355"
        url: "https://shamela.ws/book/8473/2154"
        alinti: >-
          وقد يحتمل أن تكون هذه الآية نزلت قبل فرض الصلوات الخمس ليلة الإسراء؛ فإنه إنما كان يجب من الصلاة صلاتان: صلاة قبل طلوع الشمس، وصلاة قبل غروبها
      - kaynak: "ibn-kesir"
        yer: "c. 8, s. 493"
        url: "https://shamela.ws/book/8473/4539"
        alinti: >-
          إما عن فعلها بالكلية، كما قاله ابن عباس، وإما عن فعلها في الوقت المقدر لها شرعا، فيخرجها عن وقتها بالكلية، كما قاله مسروق، وأبو الضحى. وقال عطاء بن دينار: والحمد لله الذي قال: (عَنْ صَلاتِهِمْ سَاهُونَ) ولم يقل: في صلاتهم ساهون. وإما عن وقتها الأول فيؤخرونها إلى آخره دائما أو غالبا. وإما عن أدائها بأركانها وشروطها على الوجه المأمور به. وإما عن الخشوع فيها والتدبر لمعانيها، فاللفظ يشمل هذا كله
gorusAyriligi:
  metin: >-
    Farz olduğunu kabul eden ama tembellikle namazı bırakan kişi Müslüman mıdır? Fakihlerin çoğuna göre
    evet; İbn Kudâme bu görüşü Ebû Hanîfe, Mâlik ve Şâfiî'den aktarır ve kendisi de destekler. Hadiste
    geçen “küfür” kelimesini “hakiki anlamda değil, sakındırma için” diye açıklar. İbn Rüşd de küfrün
    gerçekte yalanlamak olduğunu, namazı bırakanın yalanlamadığını hatırlatır. Bazı âlimler ise kelimeyi
    gerçek anlamıyla almıştır. Klasik kitaplar bu kişi için ceza hükümleri de yazar ve bunlarda
    ayrılırlar. Ebû Hanîfe'ye göre öldürülmez. Mâlik, Şâfiî ve Ahmed b. Hanbel'den ölüm cezası
    aktarılır; Mâlikî âlim İbn Rüşd bu görüşü zayıf bulur. Bu hükümler burada olduğu gibi aktarılmıştır;
    bir çağrı değildir ve kimseye başkasını yargılama yetkisi vermez. Namazın farz oluşunu bilerek inkâr
    etmek ayrı bir konudur; İbn Kudâme bunun dinden çıkardığında ihtilaf bilmediğini yazar.
  atiflar:
    - kaynak: "el-mugni"
      yer: "c. 2, s. 331"
      url: "https://shamela.ws/book/8463/779"
      alinti: >-
        وَالرِّوَايَةُ الثَّانِيَةُ، يُقْتَلُ حَدًّا، مَعَ الْحُكْمِ بِإِسْلَامِهِ، كَالزَّانِي الْمُحْصَنِ، وَهَذَا اخْتِيَارُ أَبِي عَبْدِ اللَّهِ بْنِ بَطَّةَ، وَأَنْكَرَ قَوْلَ مَنْ قَالَ: إنَّهُ يَكْفُر. وَذَكَرَ أَنَّ الْمَذْهَبَ عَلَى هَذَا، لَمْ يَجِدْ فِي الْمَذْهَبِ خِلَافًا فِيهِ. وَهَذَا قَوْلُ أَكْثَرِ الْفُقَهَاءِ، وَقَوْلُ أَبِي حَنِيفَةَ، وَمَالِكٍ، وَالشَّافِعِيِّ
    - kaynak: "el-mugni"
      yer: "c. 2, s. 332"
      url: "https://shamela.ws/book/8463/780"
      alinti: >-
        وَأَمَّا الْأَحَادِيثُ الْمُتَقَدِّمَةُ فَهِيَ عَلَى سَبِيلِ التَّغْلِيظِ، وَالتَّشْبِيهِ لَهُ بِالْكُفَّارِ، لَا عَلَى الْحَقِيقَةِ
    - kaynak: "bidayetul-muctehid"
      yer: "c. 1, s. 98"
      url: "https://shamela.ws/book/21739/90"
      alinti: >-
        وَعَلَى الْجُمْلَةِ فَاسْمُ الْكُفْرِ إِنَّمَا يُطْلَقُ بِالْحَقِيقَةِ عَلَى التَّكْذِيبِ، وَتَارِكُ الصَّلَاةِ مَعْلُومٌ أَنَّهُ لَيْسَ بِمُكَذِّبٍ […] وَأَمَّا مَنْ قَالَ يُقْتَلُ حَدًّا فَضَعِيفٌ، وَلَا مُسْتَنَدَ لَهُ إِلَّا قِيَاسٌ شِبْهُ ضَعِيفٍ
    - kaynak: "el-mugni"
      yer: "c. 2, s. 329"
      url: "https://shamela.ws/book/8463/777"
      alinti: >-
        وَبِهَذَا قَالَ مَالِكٌ، وَحَمَّادُ بْنُ زَيْدٍ، وَوَكِيعٌ وَالشَّافِعِيُّ. وَقَالَ الزُّهْرِيُّ: يُضْرَبُ وَيُسْجَنُ. وَبِهِ قَالَ أَبُو حَنِيفَةَ، قَالَ: وَلَا يُقْتَلُ […] وَإِنْ تَرَكَهَا تَهَاوُنًا أَوْ كَسَلًا، دُعِيَ إلَى فِعْلِهَا، وَقِيلَ لَهُ: إنْ صَلَّيْت، وَإِلَّا قَتَلْنَاكَ. فَإِنْ صَلَّى، وَإِلَّا وَجَبَ قَتْلُهُ […] فَلَا يَجْحَدُهَا إلَّا تَكْذِيبًا لِلَّهِ تَعَالَى وَلِرَسُولِهِ وَإِجْمَاعِ الْأُمَّةِ، وَهَذَا يَصِيرُ مُرْتَدًّا عَنْ الْإِسْلَامِ، وَحُكْمُهُ حُكْمُ سَائِرِ الْمُرْتَدِّينَ، فِي الِاسْتِتَابَةِ وَالْقَتْلِ، وَلَا أَعْلَمُ فِي هَذَا خِلَافًا
mezhepler:
  - mezhep: "hanefi"
    gorus: >-
      Tembellikle namazı bırakan günahkârdır, ama Müslümandır. Öldürülmez; namaz kılıncaya kadar
      hapsedilir. İbn Âbidîn, dövülmesi görüşünü de aktarır.
    atiflar:
      - kaynak: "reddul-muhtar"
        yer: "c. 1, s. 352"
        url: "https://shamela.ws/book/21613/347"
        alinti: >-
          وَيَكْفُرُ جَاحِدُهَا) لِثُبُوتِهَا بِدَلِيلٍ قَطْعِيٍّ (وَتَارِكُهَا عَمْدًا مَجَانَةً) أَيْ تَكَاسُلًا فَاسِقٌ (يُحْبَسُ حَتَّى يُصَلِّيَ
      - kaynak: "el-mugni"
        yer: "c. 2, s. 329"
        url: "https://shamela.ws/book/8463/777"
        alinti: >-
          وَبِهَذَا قَالَ مَالِكٌ، وَحَمَّادُ بْنُ زَيْدٍ، وَوَكِيعٌ وَالشَّافِعِيُّ. وَقَالَ الزُّهْرِيُّ: يُضْرَبُ وَيُسْجَنُ. وَبِهِ قَالَ أَبُو حَنِيفَةَ، قَالَ: وَلَا يُقْتَلُ
  - mezhep: "maliki"
    gorus: >-
      İbn Kudâme'nin aktardığına göre Mâlik, çağrıldığı hâlde kılmayanın öldürüleceği görüşündedir; ama
      onu dinden çıkmış saymaz. Mâlikî âlim İbn Rüşd bu ceza görüşünü zayıf bulur ve sağlam bir dayanağı
      olmadığını söyler.
    atiflar:
      - kaynak: "el-mugni"
        yer: "c. 2, s. 329"
        url: "https://shamela.ws/book/8463/777"
        alinti: >-
          وَبِهَذَا قَالَ مَالِكٌ، وَحَمَّادُ بْنُ زَيْدٍ، وَوَكِيعٌ وَالشَّافِعِيُّ. وَقَالَ الزُّهْرِيُّ: يُضْرَبُ وَيُسْجَنُ. وَبِهِ قَالَ أَبُو حَنِيفَةَ، قَالَ: وَلَا يُقْتَلُ
      - kaynak: "el-mugni"
        yer: "c. 2, s. 331"
        url: "https://shamela.ws/book/8463/779"
        alinti: >-
          وَالرِّوَايَةُ الثَّانِيَةُ، يُقْتَلُ حَدًّا، مَعَ الْحُكْمِ بِإِسْلَامِهِ، كَالزَّانِي الْمُحْصَنِ، وَهَذَا اخْتِيَارُ أَبِي عَبْدِ اللَّهِ بْنِ بَطَّةَ، وَأَنْكَرَ قَوْلَ مَنْ قَالَ: إنَّهُ يَكْفُر. وَذَكَرَ أَنَّ الْمَذْهَبَ عَلَى هَذَا، لَمْ يَجِدْ فِي الْمَذْهَبِ خِلَافًا فِيهِ. وَهَذَا قَوْلُ أَكْثَرِ الْفُقَهَاءِ، وَقَوْلُ أَبِي حَنِيفَةَ، وَمَالِكٍ، وَالشَّافِعِيِّ
      - kaynak: "bidayetul-muctehid"
        yer: "c. 1, s. 98"
        url: "https://shamela.ws/book/21739/90"
        alinti: >-
          وَأَمَّا مَنْ قَالَ يُقْتَلُ حَدًّا فَضَعِيفٌ، وَلَا مُسْتَنَدَ لَهُ إِلَّا قِيَاسٌ شِبْهُ ضَعِيفٍ
  - mezhep: "safii"
    gorus: >-
      Nevevî'ye göre inkâr ederek bırakan dinden çıkar. Tembellikle bırakana tövbe çağrısından sonra ölüm
      cezası öngörülür; ancak Müslüman sayılır: yıkanır, cenaze namazı kılınır ve Müslümanların arasına
      gömülür.
    atiflar:
      - kaynak: "minhacut-talibin"
        yer: "s. 55"
        url: "https://shamela.ws/book/12096/64"
        alinti: "إن ترك الصلاة جاحدا وجوبها كفر أو كسلا قتل حدا […] ويغسل ويصلى عليه ويدفن مع المسلمين"
  - mezhep: "hanbeli"
    gorus: >-
      Ahmed b. Hanbel'den iki rivayet vardır. Birine göre namazı bırakmak dinden çıkarır; İbn Âbidîn,
      mezhep âlimlerinin çoğunun bunu seçtiğini aktarır. Diğerine göre kişi Müslüman kalır. İbn Kudâme bu
      ikincisini daha doğru bulur. Her iki rivayette de ceza ölümdür.
    atiflar:
      - kaynak: "el-mugni"
        yer: "c. 2, s. 329"
        url: "https://shamela.ws/book/8463/777"
        alinti: >-
          وَإِنْ تَرَكَهَا تَهَاوُنًا أَوْ كَسَلًا، دُعِيَ إلَى فِعْلِهَا، وَقِيلَ لَهُ: إنْ صَلَّيْت، وَإِلَّا قَتَلْنَاكَ. فَإِنْ صَلَّى، وَإِلَّا وَجَبَ قَتْلُهُ
      - kaynak: "el-mugni"
        yer: "c. 2, s. 331"
        url: "https://shamela.ws/book/8463/779"
        alinti: >-
          وَالرِّوَايَةُ الثَّانِيَةُ، يُقْتَلُ حَدًّا، مَعَ الْحُكْمِ بِإِسْلَامِهِ، كَالزَّانِي الْمُحْصَنِ، وَهَذَا اخْتِيَارُ أَبِي عَبْدِ اللَّهِ بْنِ بَطَّةَ، وَأَنْكَرَ قَوْلَ مَنْ قَالَ: إنَّهُ يَكْفُر. وَذَكَرَ أَنَّ الْمَذْهَبَ عَلَى هَذَا، لَمْ يَجِدْ فِي الْمَذْهَبِ خِلَافًا فِيهِ. وَهَذَا قَوْلُ أَكْثَرِ الْفُقَهَاءِ، وَقَوْلُ أَبِي حَنِيفَةَ، وَمَالِكٍ، وَالشَّافِعِيِّ
      - kaynak: "reddul-muhtar"
        yer: "c. 1, s. 353"
        url: "https://shamela.ws/book/21613/348"
        alinti: >-
          وَفِي رِوَايَةٍ عَنْ أَحْمَدَ، وَهِيَ الْمُخْتَارَةُ عِنْدَ جُمْهُورِ أَصْحَابِهِ أَنَّهُ يُقْتَلُ كُفْرًا
      - kaynak: "el-mugni"
        yer: "c. 2, s. 332"
        url: "https://shamela.ws/book/8463/780"
        alinti: >-
          وَأَمَّا الْأَحَادِيثُ الْمُتَقَدِّمَةُ فَهِيَ عَلَى سَبِيلِ التَّغْلِيظِ، وَالتَّشْبِيهِ لَهُ بِالْكُفَّارِ، لَا عَلَى الْحَقِيقَةِ
terimler: ["fecr-i-sadik", "zeval", "safak", "vitir"]
ilgili: ["teyemmum", "oruc", "mezhepler"]
etiketler: ["namaz", "ibadet", "beş vakit", "vakit", "zikir"]
---
