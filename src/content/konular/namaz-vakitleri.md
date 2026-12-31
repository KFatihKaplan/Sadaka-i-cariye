---
# Bu içerik İNCELEMEDEDİR. Kaynaklarıyla karşılaştırılıp onaylanmadan "durum: onayli" yapılmamalıdır.
baslik: "Namaz vakitleri"
soru: "Namaz vakitleri neye göre belirlenir?"
bolum: "ibadet"
sira: 1
durum: "incelemede"
kisaCevap: >-
  Güneşe göre. Tan yeri ağarınca sabah, güneş tepe noktasını geçince öğle, gölgeler uzayınca ikindi,
  güneş batınca akşam, ufuktaki son aydınlık kaybolunca yatsı girer. Kur'an bu vakitlere işaret eder;
  Hz. Peygamber başlangıç ve bitişlerini iki gün üst üste kılarak göstermiştir. Takvimdeki saatler, bu
  gök olaylarının bulunduğun yer için hesaplanmış hâlidir. Bu yüzden ezan her şehirde başka saatte
  okunur ve her gün biraz kayar.
gorsel:
  tur: "ozel"
  bilesen: "NamazVakitleri"
  yer: "ust"
  ad: "Şehrine göre namaz vakitleri"
  veri:
    aciklama: >-
      Namaz vakitleri saatle değil, güneşin gökteki yeriyle başlar. Bu yüzden her şehirde ve her gün biraz
      değişir. Şehrini seç, bugünün vakitlerini gör.
    vakitler:
      - kimlik: "imsak"
        ad: "İmsak"
        tanim: >-
          Doğu ufkunda enine yayılan ilk beyaz aydınlık (fecr-i sâdık). Yatsı vakti çıkar, sabah namazının
          vakti girer ve oruç başlar.
        kaynak:
          ad: "el-Hidâye, c. 1, s. 40"
          url: "https://shamela.ws/book/11820/46"
      - kimlik: "gunes"
        ad: "Güneş"
        tanim: >-
          Güneş doğar ve sabah namazının vakti biter. Bu bir namaz vakti değildir; güneş doğarken namaz
          kılınmaz.
        kaynak:
          ad: "el-Hidâye, c. 1, s. 40 ve 42"
          url: "https://shamela.ws/book/11820/50"
      - kimlik: "ogle"
        ad: "Öğle"
        tanim: "Güneş en tepe noktasına varıp batıya kaymaya başlar (zevâl)."
        kaynak:
          ad: "el-Hidâye, c. 1, s. 40"
          url: "https://shamela.ws/book/11820/46"
      - kimlik: "ikindi"
        ad: "İkindi"
        tanim: >-
          Bir şeyin gölgesi, zevâl anındaki kısa gölge hariç, kendi boyu kadar olur. Ebû Hanîfe'ye göre iki
          katı olur.
        kaynak:
          ad: "el-Hidâye, c. 1, s. 40"
          url: "https://shamela.ws/book/11820/46"
      - kimlik: "aksam"
        ad: "Akşam"
        tanim: "Güneş tamamen batar. Vakit, batı ufkundaki aydınlık kayboluncaya kadar sürer."
        kaynak:
          ad: "el-Hidâye, c. 1, s. 40"
          url: "https://shamela.ws/book/11820/46"
      - kimlik: "yatsi"
        ad: "Yatsı"
        tanim: "Batı ufkundaki akşam aydınlığı (şafak) kaybolur. Vakit, tan yeri ağarıncaya kadar sürer."
        kaynak:
          ad: "el-Hidâye, c. 1, s. 41"
          url: "https://shamela.ws/book/11820/47"
    hesap:
      fecrAcisi: 18
      yatsiAcisi: 17
      ufukAcisi: null
      ikindiGolgeKati: 1
      temkinDakika:
        imsak: 0
        gunes: -7
        ogle: 5
        ikindi: 4
        aksam: 7
        yatsi: 0
      not: >-
        İmsak ve yatsı açıları Diyanet'in kendi açıklamasındandır. İkindide Diyanet takvimi, Ebû Yûsuf ile
        İmam Muhammed'in görüşünü (gölge bir misli) esas alır; Ebû Hanîfe'ye göre ikindi, gölge iki misli
        olunca girer. Temkin dakikalarını tek tek yazan resmî bir belge bulamadık: bu sayılar açık kaynaklı
        Adhan kitaplığındandır ve dört şehrin 2027 Diyanet takvimiyle karşılaştırılarak sınanmıştır. 45.
        enlemin ötesinde Diyanet yatsı ve imsak için ayrı bir takdir yöntemi uygular; bu ölçüler orada
        geçmez.
      kaynak:
        ad: "Diyanet, basın açıklaması, 17.07.2013, 7. madde"
        url: "https://www.diyanet.gov.tr/tr-TR/Kurumsal/Detay/2921/basin-aciklamasi"
    resmiAdres: "https://namazvakitleri.diyanet.gov.tr/"
    karsilastirma:
      - sehir: "İstanbul"
        tarih: "2027-01-15"
        vakitler:
          imsak: "06:50"
          gunes: "08:20"
          ogle: "13:18"
          ikindi: "15:44"
          aksam: "18:06"
          yatsi: "19:31"
        kaynakUrl: "https://namazvakitleri.diyanet.gov.tr/tr-TR/9541"
      - sehir: "İstanbul"
        tarih: "2027-06-21"
        vakitler:
          imsak: "03:24"
          gunes: "05:25"
          ogle: "13:11"
          ikindi: "17:11"
          aksam: "20:47"
          yatsi: "22:38"
        kaynakUrl: "https://namazvakitleri.diyanet.gov.tr/tr-TR/9541"
      - sehir: "Ankara"
        tarih: "2027-01-15"
        vakitler:
          imsak: "06:33"
          gunes: "08:02"
          ogle: "13:03"
          ikindi: "15:32"
          aksam: "17:54"
          yatsi: "19:17"
        kaynakUrl: "https://namazvakitleri.diyanet.gov.tr/tr-TR/9206"
      - sehir: "Ankara"
        tarih: "2027-06-21"
        vakitler:
          imsak: "03:17"
          gunes: "05:13"
          ogle: "12:55"
          ikindi: "16:53"
          aksam: "20:28"
          yatsi: "22:15"
        kaynakUrl: "https://namazvakitleri.diyanet.gov.tr/tr-TR/9206"
      - sehir: "Erzurum"
        tarih: "2027-01-15"
        vakitler:
          imsak: "05:59"
          gunes: "07:28"
          ogle: "12:29"
          ikindi: "14:58"
          aksam: "17:20"
          yatsi: "18:43"
        kaynakUrl: "https://namazvakitleri.diyanet.gov.tr/tr-TR/9451"
      - sehir: "Erzurum"
        tarih: "2027-06-21"
        vakitler:
          imsak: "02:44"
          gunes: "04:40"
          ogle: "12:22"
          ikindi: "16:19"
          aksam: "19:54"
          yatsi: "21:41"
        kaynakUrl: "https://namazvakitleri.diyanet.gov.tr/tr-TR/9451"
      - sehir: "İzmir"
        tarih: "2027-01-15"
        vakitler:
          imsak: "06:54"
          gunes: "08:21"
          ogle: "13:26"
          ikindi: "15:59"
          aksam: "18:21"
          yatsi: "19:42"
        kaynakUrl: "https://namazvakitleri.diyanet.gov.tr/tr-TR/9560"
      - sehir: "İzmir"
        tarih: "2027-06-21"
        vakitler:
          imsak: "03:50"
          gunes: "05:41"
          ogle: "13:18"
          ikindi: "17:12"
          aksam: "20:46"
          yatsi: "22:28"
        kaynakUrl: "https://namazvakitleri.diyanet.gov.tr/tr-TR/9560"
dayanaklar: ["ayet", "hadis", "veri"]
ayetler:
  - ref: "4:103"
    ozet: "Namaz, vakti belirlenmiş bir farzdır."
    aciklama: >-
      Ayet namazın vakte bağlı olduğunu bildirir. Taberî bunu şöyle açıklar: Allah namazın eda edileceği
      vakti belirlemiş ve müminlere açıklamıştır.
    aciklamaAtiflari:
      - kaynak: "taberi"
        yer: "c. 7, s. 452"
        url: "https://shamela.ws/book/7798/5017"
        alinti: "إنما هو كانت على المؤمنين فرضًا، وقَّت لهم وقتَ وُجوبِ أدائه، فبيَّن ذلك لهم"
  - ref: "17:78"
    ozet: "Güneşin kaymasından gecenin karanlığına kadar olan vakitler ve sabah."
    aciklama: >-
      İbn Kesîr, ayetin beş vakti de içine aldığını söyler: Güneşin kaymasından gecenin karanlığına kadar
      öğle, ikindi, akşam ve yatsı; “fecir” ile de sabah namazı anlaşılır.
    aciklamaAtiflari:
      - kaynak: "ibn-kesir"
        yer: "c. 5, s. 102"
        url: "https://shamela.ws/book/8473/2513"
        alinti: >-
          فعلى هذا تكون هذه الآية دخل فيها أوقات الصلاة الخمسة فمن قوله: (لِدُلُوكِ الشَّمْسِ إِلَى غَسَقِ اللَّيْلِ) وهو: ظلامه، وقيل: غروب الشمس، أخذ منه الظهر والعصر والمغرب والعشاء، وقوله [تعالى] : (وَقُرْآنَ الْفَجْرِ) يعني: صلاة الفجر
  - ref: "11:114"
    ozet: "Gündüzün iki ucu ve gecenin gündüze yakın saatleri."
    aciklama: >-
      Kurtubî, buradaki namazla farz namazların kastedildiğinde müfessirlerin ayrılmadığını belirtir.
      Mücâhid'e göre bir uç sabah, öteki uç öğle ile ikindidir. Gecenin yakın saatlerini ise akşam ve
      yatsı diye açıklamıştır.
    aciklamaAtiflari:
      - kaynak: "kurtubi"
        yer: "c. 9, s. 109"
        url: "https://shamela.ws/book/20855/3440"
        alinti: >-
          لَمْ يَخْتَلِفْ أَحَدٌ مِنْ أَهْلِ التَّأْوِيلِ فِي أَنَّ الصَّلَاةَ فِي هَذِهِ الْآيَةِ يُرَادُ بِهَا الصَّلَوَاتُ الْمَفْرُوضَةُ
      - kaynak: "kurtubi"
        yer: "c. 9, s. 109"
        url: "https://shamela.ws/book/20855/3440"
        alinti: >-
          قَالَ مُجَاهِدٌ: الطَّرَفُ الْأَوَّلُ، صَلَاةُ الصُّبْحِ، وَالطَّرَفُ الثَّانِي صَلَاةُ الظُّهْرِ وَالْعَصْرِ، وَاخْتَارَهُ ابْنُ عَطِيَّةَ. وَقِيلَ: الطَّرَفَانِ الصبح والمغرب، قال ابْنُ عَبَّاسٍ وَالْحَسَنُ
      - kaynak: "ibn-kesir"
        yer: "c. 4, s. 355"
        url: "https://shamela.ws/book/8473/2154"
        alinti: "وكذا قال مجاهد، ومحمد بن كعب، وقتادة، والضحاك: إنها صلاة المغرب والعشاء"
  - ref: "30:17-18"
    ozet: "Akşam, sabah, ikindi ve öğle anılır."
    aciklama: >-
      İbn Abbas'a “Beş vakit Kur'an'da nerede?” diye sorulmuş, o da bu ayetleri okumuştur: akşama girerken
      akşam ile yatsı, sabaha ererken sabah, günün sonunda ikindi, öğleye varınca öğle.
    aciklamaAtiflari:
      - kaynak: "kurtubi"
        yer: "c. 14, s. 14"
        url: "https://shamela.ws/book/20855/5193"
        alinti: >-
          قَالَ ابْنُ عَبَّاسٍ: الصَّلَوَاتُ الْخَمْسُ فِي الْقُرْآنِ، قِيلَ لَهُ: أَيْنَ؟ فَقَالَ: قَالَ اللَّهُ تَعَالَى " فَسُبْحانَ اللَّهِ حِينَ تُمْسُونَ" صَلَاةُ الْمَغْرِبِ وَالْعِشَاءِ " وَحِينَ تُصْبِحُونَ" صَلَاةُ الْفَجْرِ " وَعَشِيًّا" الْعَصْرُ " وَحِينَ تُظْهِرُونَ" الظُّهْرُ
adimlarBasligi: "Delil: vakitler nereden biliniyor?"
hukumAdimlari:
  - metin: >-
      Kur'an namazın vakitli bir farz olduğunu bildirir ve vakitlere güneşle, geceyle, tan yeriyle işaret
      eder. Hanefî fakihi Kâsânî'nin ifadesiyle ayetler vakitlerin esasını verir; başlangıç ve bitiş
      sınırları ise hadislerle bilinir.
    dayanak: "ayet"
    atiflar:
      - kaynak: "bedaius-sanai"
        yer: "c. 1, s. 122"
        url: "https://shamela.ws/book/8183/121"
        alinti: >-
          فَهَذِهِ الْآيَاتُ تَشْتَمِلُ عَلَى بَيَانِ فَرْضِيَّةِ هَذِهِ الصَّلَوَاتِ، وَبَيَانِ أَصْلِ أَوْقَاتِهَا لِمَا بَيَّنَّا فِيمَا تَقَدَّمَ وَاَللَّهُ أَعْلَمُ (وَأَمَّا) بَيَانُ حُدُودِهَا بِأَوَائِلِهَا وَأَوَاخِرِهَا فَإِنَّمَا عُرِفَ بِالْأَخْبَارِ
  - metin: >-
      Hz. Peygamber'e vakitleri soran birine cevap sözle değil, uygulamayla verildi: Bir gün bütün
      namazlar ilk vaktinde, ertesi gün son vaktine yakın kılındı. Sonra “Vakit, bu ikisinin arasıdır”
      buyruldu.
    dayanak: "hadis"
    hadisler: ["vakti-soran-kisi-muslim-614"]
    atiflar: []
  - metin: >-
      Cibrîl'in imamlığını anlatan hadis aynı ölçüleri bir bir sayar: zevâl, gölgenin boyu, gün batımı,
      şafağın kaybolması, fecrin ağarması. el-Hidâye'de sabah ve öğle vaktinin başlangıcı bu hadise
      dayandırılır.
    dayanak: "hadis"
    hadisler: ["cibril-imamlik-tirmizi-149"]
    atiflar:
      - kaynak: "el-hidaye"
        yer: "c. 1, s. 40"
        url: "https://shamela.ws/book/11820/46"
        alinti: >-
          "أول وقت الفجر إذا طلع الفجر الثاني وهو البياض المعترض في الأفق وآخر وقتها ما لم تطلع الشمس" لحديث إمامة جبريل ﵇ فإنه أم رسول الله ﵊ فيها في اليوم الأول حين طلع الفجر وفي اليوم الثاني حين أسفر جدا وكادت الشمس أن تطلع ثم قال في آخر الحديث "ما بين هذين الوقتين وقت لك ولأمتك"
      - kaynak: "el-hidaye"
        yer: "c. 1, s. 40"
        url: "https://shamela.ws/book/11820/46"
        alinti: "\"وأول وقت الظهر إذا زالت الشمس\" لإمامة جبريل ﵇ في اليوم الأول حين زالت الشمس"
  - metin: >-
      Müslim'deki bir başka hadis vakitlerin sonunu da söyler: Her vakit bir gök olayıyla biter. Yatsı
      için burada gecenin yarısı anılır; Hanefî mezhebinde yatsı vakti tan yeri ağarıncaya kadar sürer.
    dayanak: "hadis"
    hadisler: ["namaz-vakitleri-muslim-612"]
    atiflar:
      - kaynak: "el-hidaye"
        yer: "c. 1, s. 41"
        url: "https://shamela.ws/book/11820/47"
        alinti: "وأول وقت العشاء إذا غاب الشفق وآخر وقتها مالم يطلع الفجر الثاني"
  - metin: >-
      Bu gök olaylarının saati hesapla bulunur. Diyanet, yerleşim yerinin enlem ve boylamına göre güneşin
      konumunu hesaplar ve fıkıh ölçüleriyle birleştirir.
    dayanak: "veri"
    atiflar:
      - kaynak: "diyk-takvim-calismalari"
        yer: "“Namaz Vakitleri ve Takvim Hizmetleri”"
        url: >-
          https://kurul.diyanet.gov.tr/tr/faaliyetler/2020-2025/ibadet-vakitleri-dini-gun-ve-gecelerin-tespiti/namaz-vakitleri-takvim-calismalari
        alinti: >-
          Namaz vakitleri, Güneşin görünür hareketine bağlı olarak tespit edilen bu pozisyonlar ve fıkhi
          kriterler doğrultusunda hesaplanmaktadır.
        alintiDili: "tr"
bolumler:
  - baslik: "Beş vakit, beş gök olayı"
    metin: >-
      Sabah. Gecenin sonunda ufukta önce dikine uzayan, sonra kaybolan bir ışık belirir. Buna fecr-i kâzib
      (yalancı tan) denir ve namazla ilgisi yoktur. Ardından ufuk boyunca yayılan ve giderek artan
      aydınlık gelir: fecr-i sâdık. Sabah vakti onunla başlar, güneş doğunca biter. Takvimdeki “imsak”
      budur.

      Öğle. Güneş gökte en yüksek noktasına çıkar ve batıya kaymaya başlar. Bu ana zevâl denir. Öğle bu
      kaymayla girer.

      İkindi. Yere bir çubuk dik. Öğle vaktinde de kısa bir gölgesi vardır; buna fey-i zevâl denir. Gölge
      bu payın üstüne çubuğun boyu kadar daha uzayınca, Hanefî imamlarından Ebû Yûsuf ile Muhammed'e göre
      ikindi girer. Ebû Hanîfe iki boy uzamasını arar.

      Akşam. Güneş batınca girer, batı ufkundaki aydınlık (şafak) kayboluncaya kadar sürer. Hanefî
      mezhebinde akşamı geciktirmeden kılmak daha iyidir.

      Yatsı. Şafak kaybolunca girer, tan yeri ağarıncaya kadar sürer. el-Hidâye gece yarısına kadar
      geciktirmeyi mübah, daha sonraya bırakmayı mekruh sayar.
    hadisler: []
    atiflar:
      - kaynak: "bedaius-sanai"
        yer: "c. 1, s. 122"
        url: "https://shamela.ws/book/8183/121"
        alinti: >-
          وَالتَّقْيِيدُ بِالْفَجْرِ الثَّانِي لِأَنَّ الْفَجْرَ الْأَوَّلَ هُوَ الْبَيَاضُ الْمُسْتَطِيلُ يَبْدُو فِي نَاحِيَةٍ مِنْ السَّمَاءِ - وَهُوَ الْمُسَمَّى ذَنَبَ السِّرْحَانِ عِنْدَ الْعَرَبِ - ثُمَّ يَنْكَتِمُ، وَلِهَذَا يُسَمَّى فَجْرًا كَاذِبًا؛ لِأَنَّهُ يَبْدُو نُورُهُ ثُمَّ يَخْلُفُ وَيَعْقُبُهُ الظَّلَامُ
      - kaynak: "el-hidaye"
        yer: "c. 1, s. 40"
        url: "https://shamela.ws/book/11820/46"
        alinti: "\"وأول وقت الظهر إذا زالت الشمس\" لإمامة جبريل ﵇ في اليوم الأول حين زالت الشمس"
      - kaynak: "el-hidaye"
        yer: "c. 1, s. 40"
        url: "https://shamela.ws/book/11820/46"
        alinti: >-
          "وآخر وقتها عند أبي حنيفة ﵀ إذا صار ظل كل شيء مثليه سوى فيء الزوال وقالا إذا صار الظل مثله" وهو رواية عن أبي حنيفة ﵀ وفيء الزوال هو الفيء الذي يكون للأشياء وقت الزوال
      - kaynak: "el-hidaye"
        yer: "c. 1, s. 40"
        url: "https://shamela.ws/book/11820/46"
        alinti: "وأول وقت العصر إذ خرج وقت الظهر على القولين وآخر وقتها مالم تغرب الشمس"
      - kaynak: "el-hidaye"
        yer: "c. 1, s. 40"
        url: "https://shamela.ws/book/11820/46"
        alinti: "وأول وقت المغرب إذا غربت الشمس وآخر وقتها مالم يغب الشفق"
      - kaynak: "el-hidaye"
        yer: "c. 1, s. 41"
        url: "https://shamela.ws/book/11820/48"
        alinti: "\"تعجيل المغرب\" لأن تأخيرها مكروه"
      - kaynak: "el-hidaye"
        yer: "c. 1, s. 41"
        url: "https://shamela.ws/book/11820/47"
        alinti: "وأول وقت العشاء إذا غاب الشفق وآخر وقتها مالم يطلع الفجر الثاني"
      - kaynak: "el-hidaye"
        yer: "c. 1, s. 41"
        url: "https://shamela.ws/book/11820/48"
        alinti: >-
          والتأخير إلى نصف الليل مباح لأن دليل الكراهة وهو تقليل الجماعة عارضه دليل الندب وهو قطع السمر بواحدة فتثبت الإباحة وإلى النصف الأخير مكروه لما فيه من تقليل الجماعة وقد انقطع السمر قبله
  - baslik: "Takvimdeki saat nasıl çıkıyor?"
    metin: >-
      Tan yerinin ağarması ve şafağın kaybolması, güneşin ufkun ne kadar altında olduğuna bağlıdır. Bu bir
      açıyla ölçülür. Diyanet takviminde imsak, güneş ufkun 18 derece altındayken; yatsı 17 derece altına
      indiğinde başlar.

      İkindide Diyanet, gölgenin bir misli olduğu anı alır. Buna asr-ı evvel denir.

      Bir de temkin vardır: hesapla bulunan saate eklenen ya da çıkarılan birkaç dakikalık pay. Diyanet
      bunu, aynı takvimi kullanan yerlerin yükseklik ve mesafe farkıyla açıklar. İmsakta temkin 1982'de
      kaldırılmıştır.
    atiflar:
      - kaynak: "diyanet-imsak-2013"
        yer: "7. madde"
        url: "https://www.diyanet.gov.tr/tr-TR/Kurumsal/Detay/2921/basin-aciklamasi"
        alinti: >-
          Başkanlık takvimlerinde yatsı vakti için güneşin 17º ufkun altına inişinin, imsak vakti için ise
          güneşin ufka 18º yaklaşması ölçüsünün esas kabul edildiği
        alintiDili: "tr"
      - kaynak: "diyk-ikindi-vakti"
        yer: "“İkindi namazının vakti ne zaman başlar ve ne zaman sona erer?”"
        url: >-
          https://fetva.diyanet.gov.tr/tr/fetva/ikindi-namazinin-vakti-ne-zaman-baslar-ve-ne-zaman-sona-erer-/0193c42d-4d7a-7845-4556-cee1e1d23dd6
        alinti: "Diyanet İşleri Başkanlığı takviminde asr-ı evvel uygulaması esas alınmaktadır."
        alintiDili: "tr"
      - kaynak: "diyanet-vakit-hesaplama"
        yer: "Sözlük, “Temkin Vakti”"
        url: "https://vakithesaplama.diyanet.gov.tr/sozluk.php"
        alinti: >-
          Güneşin doğuş, batış vakti ile namaz vakitlerinin hesaplanmasında, vakitlere eklenen veya çıkarılan
          zamanı ifade etmektedir. Bu vakitlerin hesaplanmasında bulunulan yerin dağlık veya tepelerle kaplı
          olması, düz ova veya deniz seviyesi olması etkili olmaktadır.
        alintiDili: "tr"
      - kaynak: "diyk-aksam-temkin"
        yer: "Cevap bölümü"
        url: >-
          https://kurul.diyanet.gov.tr/tr/fetva/aksam-ezaninin-yanlislikla-bir-iki-dakika-erken/0193c42d-71bd-7134-2fe7-86cf7af71923
        alinti: >-
          Diyanet İşleri Başkanlığınca hazırlanan takvimlerde namaz vakti gösterilen yerlerin yükseklik ve
          mesafe farkından dolayı akşam namazı vaktinin girişinde temkin uygulanmaktadır.
        alintiDili: "tr"
      - kaynak: "diyanet-imsak-2013"
        yer: "2. madde"
        url: "https://www.diyanet.gov.tr/tr-TR/Kurumsal/Detay/2921/basin-aciklamasi"
        alinti: >-
          Ancak Başkanlığımız 1982 yılında imsak vaktinden temkini kaldırdığı sırada İslamın kolaylaştırma
          ilkesi doğrultusunda 19º yerine bilimsel bir kriter olan 18º’yi benimsemiştir.
        alintiDili: "tr"
  - baslik: "Neden şehirden şehre ve günden güne değişir?"
    metin: >-
      Güneş doğudaki şehrin tepesinden daha önce geçer. Diyanet'in örneğiyle, Adana'da öğle girdikten
      yaklaşık 31 dakika sonra Tekirdağ'da girer ve bu fark yıl boyunca aynıdır.

      Öteki vakitlerde fark mevsime göre de değişir; çünkü yazın gündüz uzar, kışın kısalır ve bu, kuzeye
      gittikçe daha belirgindir. İstanbul'da akşam vakti 2027'nin 15 Ocak'ında 18.06, 21 Haziran'ında
      20.47'dir.
    atiflar:
      - kaynak: "diyanet-vakit-hesaplama"
        yer: "“Vakit Kıyaslamaları”, Örnek-1"
        url: "https://vakithesaplama.diyanet.gov.tr/vakit_kiyaslamalari.php"
        alinti: >-
          Güneş Adana boylamından geçerken (orada) öğle vakti olmakta, yaklaşık 31 dakika sonra güneş Tekirdağ
          boylamına gelmekte ve Adana’dan 31 dakika sonra Tekirdağ’da öğle vakti oluşmaktadır. Bu 31 dakika
          fark sadece öğle vakti için 365 gün boyunca sabittir.
        alintiDili: "tr"
      - kaynak: "diyanet-namaz-vakitleri"
        yer: "İstanbul, Ankara, Erzurum ve İzmir, 2027 yıllık tabloları"
        url: "https://namazvakitleri.diyanet.gov.tr/tr-TR/9541"
  - baslik: "Sabah ezanı neden imsaktan sonra okunuyor?"
    metin: >-
      Takvimde imsak girdiğinde sabah namazının vakti de girmiştir. Türkiye'de sabah ezanı Ramazan'da tam
      bu anda, öteki aylarda ise güneşin doğmasına yaklaşık bir saat kala okunur. Diyanet bunu, sabahı
      ortalık biraz aydınlanınca kılmanın müstehap sayılmasıyla açıklar. Oruç tutan ezanı değil imsak
      saatini esas alır.
    atiflar:
      - kaynak: "diyanet-vakit-hesaplama"
        yer: "“Sabah Ezanı”"
        url: "https://vakithesaplama.diyanet.gov.tr/sabah_ezani.php"
        alinti: "Ramazan ayı dışında ise sabah ezanı güneşin doğmasına yaklaşık bir saat kala okunmaktadır."
        alintiDili: "tr"
  - baslik: "Hangi anlarda namaz kılınmaz?"
    metin: >-
      Hanefî mezhebinde üç anda namaz kılınmaz: güneş doğarken, tam tepedeyken ve batarken. Bir istisna
      vardır: O günün ikindisini kılmamış olan, güneş batarken de olsa kılar. Yine de ikindiyi, güneşin
      rengi değişip gözü almaz hâle gelinceye kadar bekletmek mekruhtur.
    atiflar:
      - kaynak: "el-hidaye"
        yer: "c. 1, s. 42"
        url: "https://shamela.ws/book/11820/50"
        alinti: "\"لا تجوز الصلاة عند طلوع الشمس ولا عند قيامها في الظهيرة ولا عند غروبها\""
      - kaynak: "el-hidaye"
        yer: "c. 1, s. 42"
        url: "https://shamela.ws/book/11820/50"
        alinti: "إلا عصر يومه عند الغروب"
      - kaynak: "el-hidaye"
        yer: "c. 1, s. 41"
        url: "https://shamela.ws/book/11820/48"
        alinti: "والمعتبر تغير القرص وهو أن يصير بحال لا تحار فيه الأعين هو الصحيح والتأخير إليه مكروه"
  - baslik: "İkindi: Ebû Hanîfe ile iki öğrencisi"
    katman: "derin"
    metin: >-
      Ebû Yûsuf ve Muhammed, Cibrîl'in ilk gün ikindiyi gölge bir misli olunca kıldırmasına dayanır. Ebû
      Hanîfe'den gelen bir rivayet de böyledir.

      Ebû Hanîfe'nin yaygın görüşü iki mislidir. Dayanağı, öğleyi serinliğe bırakmayı öğütleyen hadistir:
      Kâsânî'ye göre sıcak bölgelerde serinlik ancak gölge iki misli olunca başlar.

      Mezhep içinde hangi görüşle fetva verileceği de tartışılmıştır. ed-Dürrü'l-muhtâr, bir misli için
      “bugün insanların uygulaması böyledir ve fetva buna göredir” sözünü aktarır. İbn Âbidîn buna
      katılmaz; mezhebin esas rivayetinin iki misli olduğunu, sahih olanın da bu olduğunu söyler.

      İki görüşü birden gözetmek isteyen için İbn Âbidîn bir ihtiyat yolu aktarır: Öğleyi gölge bir misli
      olmadan, ikindiyi iki misli olduktan sonra kılmak. Diyanet takvimine göre ikindi kılanın namazı ise
      iki imamın görüşüne göre vaktindedir.
    hadisler: ["ogleyi-serinlige-birakin-buhari-535"]
    atiflar:
      - kaynak: "bedaius-sanai"
        yer: "c. 1, s. 123"
        url: "https://shamela.ws/book/8183/122"
        alinti: >-
          أَحَدُهُمَا - أَنَّهُ صَلَّى الْعَصْرَ فِي الْيَوْمِ الْأَوَّلِ حِينَ صَارَ ظِلُّ كُلِّ شَيْءٍ مِثْلَهُ فَدَلَّ أَنَّ أَوَّلَ وَقْتِ الْعَصْرِ هَذَا فَكَانَ هُوَ آخِرَ وَقْتِ الظُّهْرِ ضَرُورَةً
      - kaynak: "el-hidaye"
        yer: "c. 1, s. 40"
        url: "https://shamela.ws/book/11820/46"
        alinti: >-
          "وآخر وقتها عند أبي حنيفة ﵀ إذا صار ظل كل شيء مثليه سوى فيء الزوال وقالا إذا صار الظل مثله" وهو رواية عن أبي حنيفة ﵀ وفيء الزوال هو الفيء الذي يكون للأشياء وقت الزوال
      - kaynak: "bedaius-sanai"
        yer: "c. 1, s. 123"
        url: "https://shamela.ws/book/8183/122"
        alinti: >-
          وَالْإِبْرَادُ يَحْصُلُ بِصَيْرُورَةِ ظِلِّ كُلِّ شَيْءٍ مِثْلَيْهِ، فَإِنَّ الْحَرَّ لَا يَفْتُرُ خُصُوصًا فِي بِلَادِهِمْ
      - kaynak: "reddul-muhtar"
        yer: "c. 1, s. 359"
        url: "https://shamela.ws/book/21613/354"
        alinti: >-
          (إلَى بُلُوغِ الظِّلِّ مِثْلَيْهِ) وَعَنْهُ مِثْلَهُ، وَهُوَ قَوْلُهُمَا وَزُفَرَ وَالْأَئِمَّةِ الثَّلَاثَةِ. قَالَ الْإِمَامُ الطَّحَاوِيُّ: وَبِهِ نَأْخُذُ. وَفِي غُرَرِ الْأَذْكَارِ: وَهُوَ الْمَأْخُوذُ بِهِ. وَفِي الْبُرْهَانِ: وَهُوَ الْأَظْهَرُ. لِبَيَانِ جِبْرِيلَ. وَهُوَ نَصٌّ فِي الْبَابِ. وَفِي الْفَيْضِ: وَعَلَيْهِ عَمَلُ النَّاسِ الْيَوْمَ وَبِهِ يُفْتَى
      - kaynak: "reddul-muhtar"
        yer: "c. 1, s. 359"
        url: "https://shamela.ws/book/21613/354"
        alinti: "هَذَا ظَاهِرُ الرِّوَايَةِ عَنْ الْإِمَامِ نِهَايَةٌ، وَهُوَ الصَّحِيحُ بَدَائِعُ"
      - kaynak: "reddul-muhtar"
        yer: "c. 1, s. 359"
        url: "https://shamela.ws/book/21613/354"
        alinti: >-
          وَمَا فِي الْفَيْضِ مِنْ أَنَّهُ يُفْتَى بِقَوْلِهِمَا فِي الْعَصْرِ وَالْعِشَاءِ مُسَلَّمٌ فِي الْعِشَاءِ فَقَطْ عَلَى مَا فِيهِ
      - kaynak: "reddul-muhtar"
        yer: "c. 1, s. 359"
        url: "https://shamela.ws/book/21613/354"
        alinti: >-
          أَنَّ الِاحْتِيَاطَ أَنْ لَا يُؤَخِّرَ الظُّهْرَ إلَى الْمِثْلِ، وَأَنْ لَا يُصَلِّيَ الْعَصْرَ حَتَّى يَبْلُغَ الْمِثْلَيْنِ لِيَكُونَ مُؤَدِّيًا لِلصَّلَاتَيْنِ فِي وَقْتِهِمَا بِالْإِجْمَاعِ
      - kaynak: "diyk-ikindi-vakti"
        yer: "“İkindi namazının vakti ne zaman başlar ve ne zaman sona erer?”"
        url: >-
          https://fetva.diyanet.gov.tr/tr/fetva/ikindi-namazinin-vakti-ne-zaman-baslar-ve-ne-zaman-sona-erer-/0193c42d-4d7a-7845-4556-cee1e1d23dd6
        alinti: "Diyanet İşleri Başkanlığı takviminde asr-ı evvel uygulaması esas alınmaktadır."
        alintiDili: "tr"
  - baslik: "Yatsı: şafak kızıllık mı, beyazlık mı?"
    katman: "derin"
    metin: >-
      Güneş battıktan sonra ufukta önce kızıllık, sonra beyazlık kalır. Ebû Hanîfe'ye göre şafak
      beyazlıktır; yatsı o da kaybolunca girer. İki öğrencisine göre şafak kızıllıktır ve yatsı daha erken
      girer. İbn Âbidîn, kızıl ile beyaz şafak arasında üç derece fark bulunduğunu söyleyen bir gök
      bilgininin sözünü aktarır.
    atiflar:
      - kaynak: "el-hidaye"
        yer: "c. 1, s. 40"
        url: "https://shamela.ws/book/11820/46"
        alinti: >-
          ثم الشفق هو البياض الذي في الأفق بعد الحمرة عند أبي حنيفة رحمه الله تعالى وعندهما هو الحمرة
      - kaynak: "bedaius-sanai"
        yer: "c. 1, s. 124"
        url: "https://shamela.ws/book/8183/123"
        alinti: >-
          فَعِنْدَ أَبِي حَنِيفَةَ هُوَ الْبَيَاضُ، وَهُوَ مَذْهَبُ أَبِي بَكْرٍ وَعُمَرَ وَمُعَاذٍ وَعَائِشَةَ ﵃ ، وَعِنْدَ أَبِي يُوسُفَ وَمُحَمَّدٍ وَالشَّافِعِيِّ هُوَ الْحُمْرَةُ
      - kaynak: "reddul-muhtar"
        yer: "c. 1, s. 359"
        url: "https://shamela.ws/book/21613/354"
        alinti: >-
          أَنَّ التَّفَاوُتَ بَيْنَ الْفَجْرَيْنِ وَكَذَا بَيْنَ الشَّفَقَيْنِ الْأَحْمَرِ وَالْأَبْيَضِ إنَّمَا هُوَ بِثَلَاثِ دُرَجٍ
  - baslik: "Hadisin sağlamlığı ve bir ayrıntı"
    katman: "derin"
    metin: >-
      Cibrîl'in imamlığını anlatan İbn Abbas rivayetine Tirmizî “hasen” der. Buhârî'nin bu konuda en sahih
      bulduğu rivayet ise Câbir'inkidir. Şuayb el-Arnaût, Ebû Dâvûd'daki isnadı hasen sayar.

      Hadiste ikinci gün öğlenin, dünkü ikindi vaktinde kılındığı söylenir. Kâsânî, Ebû Hanîfe'nin
      görüşünü savunurken hadisin bu ayrıntısını mensuh (hükmü kaldırılmış) sayar: öğle ile ikindi
      vaktinin ayrı olduğunda icmâ vardır.
    atiflar:
      - kaynak: "tirmizi"
        yer: "c. 1, s. 281"
        url: "https://shamela.ws/book/1435/269"
        alinti: >-
          حَدِيثُ ابْنِ عَبَّاسٍ حَدِيثٌ حَسَنٌ " وقَالَ مُحَمَّدٌ: «أَصَحُّ شَيْءٍ فِي المَوَاقِيتِ حَدِيثُ جَابِرٍ، عَنِ النَّبِيِّ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ»
      - kaynak: "ebu-davud"
        yer: "393, Arnaût tahkiki, c. 1, s. 293"
        url: "https://shamela.ws/book/117359/422"
        alinti: "إسناده حسن، عبد الرحمن بن الحارث بن عياش وحكيم بن حكيم مختلف فيهما، وباقي رجاله ثقات."
      - kaynak: "bedaius-sanai"
        yer: "c. 1, s. 123"
        url: "https://shamela.ws/book/8183/122"
        alinti: >-
          وَالْإِجْمَاعُ مُنْعَقِدٌ عَلَى تَغَايُرِ وَقْتَيْ الظُّهْرِ وَالْعَصْرِ، فَكَانَ الْحَدِيثُ مَنْسُوخًا فِي الْفَرْعِ
  - baslik: "Temkin dakikaları ve sitemizdeki hesap"
    katman: "derin"
    metin: >-
      Diyanet'in temkin dakikalarını tek tek yazan resmî bir belgesini bulamadık. İkinci elden bir metin,
      Din İşleri Yüksek Kurulu'nun 21 Ocak 1981 kararıyla güneşin doğuşu ve batışı dışındaki temkinlerin
      dört dakikaya indirildiğini, imsakta ise kaldırıldığını yazar. Kararın kendisini göremedik.

      Açık kaynaklı Adhan kitaplığı Türkiye için şu payları kullanır: güneş 7 dakika erken; öğle 5, ikindi
      4, akşam 7 dakika geç. Bu sayıları İstanbul, Ankara, Erzurum ve İzmir'in 2027 takvimlerinin bütün
      günleriyle karşılaştırdık. Fark, dakikaya yuvarlamadan doğan pay kadardı. Öğle için bulduğumuz 5
      dakika, yukarıdaki “dört dakika” bilgisiyle tam örtüşmez.

      Yine de esas olan resmî takvimdir; bu sayfadaki saatler onu anlamana yardım eder, yerine geçmez.
    atiflar:
      - kaynak: "sorularla-temkin"
        yer: "“Takvimlerde namaz vakitleri için uygulanan temkin vakti”"
        url: >-
          https://sorularlaislamiyet.com/takvimlerde-namaz-vakitleri-oruc-icin-uygulanan-temkin-vakti-hakkinda-bilgi-verir-misiniz-diyanetin
        alinti: >-
          Güneş'in doğuşu ve batışı hariç, diğer vakitlerdeki aşırı temkin süreleri, Din İşleri Yüksek
          Kurulu’nun 21 Ocak 1981 tarih ve 6 sayılı kararı uyarınca, 1982 yılından itibaren 4 dakikaya
          indirilmiş; imsak vaktinden ise, temkin kaldırılmıştır.
        alintiDili: "tr"
      - kaynak: "adhan-js"
        yer: "CalculationMethod.Turkey (sürüm 4.4.4)"
        url: "https://cdn.jsdelivr.net/npm/adhan@4.4.4/lib/cjs/CalculationMethod.js"
        alinti: "Turkey', 18, 17 […] sunrise: -7, dhuhr: 5, asr: 4, maghrib: 7"
        alintiDili: "en"
      - kaynak: "diyanet-namaz-vakitleri"
        yer: "İstanbul, Ankara, Erzurum ve İzmir, 2027 yıllık tabloları"
        url: "https://namazvakitleri.diyanet.gov.tr/tr-TR/9541"
hikmetler:
  - baslik: "Günün her dönümünde bir durak"
    metin: >-
      Fahreddin er-Râzî, vakitleri güneşin yolculuğuyla birlikte okur. Sabah, karanlığın gidip ışığın
      gelmesine ve uykudan uyanmaya şükürdür. Güneşin batışı insanın ölümünü, son aydınlığın silinmesi
      izinin kaybolmasını hatırlatır. Râzî sözünü şöyle bağlar: İşlerinin sırrını en iyi Allah bilir.
    atiflar:
      - kaynak: "razi"
        yer: "c. 11, s. 210"
        url: "https://shamela.ws/book/23635/1875"
        alinti: >-
          فَأَوْجَبَ عِنْدَ قُرْبِ الشَّمْسِ مِنَ الطُّلُوعِ صَلَاةَ الْفَجْرِ شُكْرًا لِلنِّعْمَةِ الْعَظِيمَةِ الْحَاصِلَةِ بِسَبَبِ زَوَالِ تِلْكَ الظُّلْمَةِ وَحُصُولِ النُّورِ، وَبِسَبَبِ زَوَالِ النَّوْمِ الَّذِي هُوَ كَالْمَوْتِ وَحُصُولِ الْيَقَظَةِ الَّتِي هِيَ كَالْحَيَاةِ
      - kaynak: "razi"
        yer: "c. 11, s. 210"
        url: "https://shamela.ws/book/23635/1875"
        alinti: >-
          ثُمَّ إِذَا غَرَبَتِ الشَّمْسُ أَشْبَهَتْ هَذِهِ الْحَالَةُ مَا إِذَا مَاتَ الْإِنْسَانُ، فَلَا جَرَمَ أَوْجَبَ اللَّه تَعَالَى عِنْدَ هَذِهِ الْحَالَةِ صَلَاةَ الْمَغْرِبِ، ثُمَّ لَمَّا غَرَبَ الشَّفَقُ فَكَأَنَّهُ انْمَحَتْ آثَارُ الشَّمْسِ وَلَمْ يَبْقَ مِنْهَا فِي الدُّنْيَا خَبَرٌ وَلَا أَثَرٌ، فَلَا جَرَمَ أَوْجَبَ اللَّه تَعَالَى صَلَاةَ الْعِشَاءِ
      - kaynak: "razi"
        yer: "c. 11, s. 210"
        url: "https://shamela.ws/book/23635/1875"
        alinti: "واللَّه أعلم بأسرار أفعاله"
  - baslik: "Işıkta, alacada, karanlıkta"
    metin: >-
      Kâsânî'nin dikkat çektiği bir düzen var: İki namaz gün ışığında (öğle, ikindi), ikisi güneşin izi
      ufuktayken (akşam, sabah), yatsı ile vitir de karanlıkta kılınır. Böylece günün her hâli bir namaza
      denk gelir.
    atiflar:
      - kaynak: "bedaius-sanai"
        yer: "c. 1, s. 124"
        url: "https://shamela.ws/book/8183/123"
        alinti: >-
          أَنَّ صَلَاتَيْنِ تُؤَدَّيَانِ فِي أَثَرِ الشَّمْسِ وَهُمَا الْمَغْرِبُ مَعَ الْفَجْرِ، وَصَلَاتَيْنِ تُؤَدَّيَانِ فِي وَضَحِ النَّهَارِ وَهُمَا الظُّهْرُ وَالْعَصْرُ، فَيَجِبُ أَنْ يُؤَدِّيَ صَلَاتَيْنِ فِي غَسَقِ اللَّيْلِ بِحَيْثُ لَمْ يَبْقَ أَثَرٌ مِنْ آثَارِ الشَّمْسِ وَهُمَا الْعِشَاءُ وَالْوِتْرُ
  - baslik: "Herkesin görebildiği bir saat"
    metin: >-
      Ölçüler gölge, gün batımı ve tan yeridir. Hadislerde vakitler hep gözle görülen bu işaretlerle
      anlatılır. Buradan şunu çıkarabiliriz: Saati ve aleti olmayan da vaktini gökten okuyabilir.
    hadisler: ["namaz-vakitleri-muslim-612"]
    atiflar: []
itirazlar:
  - itiraz: "“Kur'an'da ‘beş vakit’ diye bir ifade yok. Vakitleri sonradan insanlar belirlemiş.”"
    cevap: >-
      Doğru: Kur'an “beş” sayısını vermez ve vakitleri saat saat tarif etmez. Ama onlara işaret eder; İbn
      Abbas beş vakti Rûm 17-18'de, İbn Kesîr İsrâ 78'de bulur. Diyanet de ayetlerin bunu özet (mücmel)
      bildirdiğini, ayrıntıyı Hz. Peygamber'in açıkladığını yazar.

      Ayrıntı da sonradan üretilmiş değildir. İbn Kesîr, vakitlerin ayrıntısının Hz. Peygamber'in söz ve
      uygulamasından, nesilden nesile aralıksız (tevâtürle) geldiğini söyler. Her gün beş kez, herkesin
      gözü önünde yapılan bir işten söz ediyoruz.

      Ayet yorumunda ise birlik yoktur. İbn Abbas'tan gelen başka bir rivayete göre Rûm 17-18 dört namaza
      işaret eder; İsrâ 78'deki kelimeyi “güneşin batması” diye anlayanlar da olmuştur. Yani beş vakit tek
      bir ayetin lafzına değil, ayetler ile sünnetin bütününe dayanır.
    atiflar:
      - kaynak: "kurtubi"
        yer: "c. 14, s. 14"
        url: "https://shamela.ws/book/20855/5193"
        alinti: >-
          قَالَ ابْنُ عَبَّاسٍ: الصَّلَوَاتُ الْخَمْسُ فِي الْقُرْآنِ، قِيلَ لَهُ: أَيْنَ؟ فَقَالَ: قَالَ اللَّهُ تَعَالَى " فَسُبْحانَ اللَّهِ حِينَ تُمْسُونَ" صَلَاةُ الْمَغْرِبِ وَالْعِشَاءِ " وَحِينَ تُصْبِحُونَ" صَلَاةُ الْفَجْرِ " وَعَشِيًّا" الْعَصْرُ " وَحِينَ تُظْهِرُونَ" الظُّهْرُ
      - kaynak: "ibn-kesir"
        yer: "c. 5, s. 102"
        url: "https://shamela.ws/book/8473/2513"
        alinti: >-
          فعلى هذا تكون هذه الآية دخل فيها أوقات الصلاة الخمسة فمن قوله: (لِدُلُوكِ الشَّمْسِ إِلَى غَسَقِ اللَّيْلِ) وهو: ظلامه، وقيل: غروب الشمس، أخذ منه الظهر والعصر والمغرب والعشاء، وقوله [تعالى] : (وَقُرْآنَ الْفَجْرِ) يعني: صلاة الفجر
      - kaynak: "diyk-45-enlem"
        yer: "1. madde"
        url: >-
          https://kurul.diyanet.gov.tr/tr/fetva/45-enlemin-otesinde-namaz-vakitleri/d681fdc5-924c-4f02-bb74-08dd1c135350
        alinti: >-
          Kur’an-ı Kerim’de mücmel olarak işaret olunan namaz vakitleri, [el-Bakara (2): 238; Hud (11): 114;
          el-İsra (17): 78; Rum (30):17-18; Kaf (50): 39-40; el-İnsan (76): 25-26] Hz. Peygamber’in hadisleri
          ve uygulamalarıyla açıklanmıştır.
        alintiDili: "tr"
      - kaynak: "ibn-kesir"
        yer: "c. 5, s. 102"
        url: "https://shamela.ws/book/8473/2513"
        alinti: >-
          وقد ثبتت السنة عن رسول الله ﷺ تواترًا من أفعاله وأقواله بتفاصيل هذه الأوقات، على ما عليه عمل أهل الإسلام اليوم، مما تلقوه خلفًا عن سلف، وقرنًا بعد قرن
      - kaynak: "kurtubi"
        yer: "c. 14, s. 14"
        url: "https://shamela.ws/book/20855/5193"
        alinti: >-
          وَعَنِ ابْنِ عَبَّاسٍ أَيْضًا وَقَتَادَةُ: أَنَّ الْآيَةَ تَنْبِيهٌ عَلَى أَرْبَعِ صَلَوَاتٍ: الْمَغْرِبُ وَالصُّبْحُ وَالْعَصْرُ وَالظُّهْرُ
      - kaynak: "kurtubi"
        yer: "c. 10, s. 303"
        url: "https://shamela.ws/book/20855/4020"
        alinti: >-
          وَاخْتَلَفَ الْعُلَمَاءُ فِي الدُّلُوكِ عَلَى قَوْلَيْنِ: أَحَدُهُمَا- أَنَّهُ زَوَالُ الشَّمْسِ عَنْ كَبِدِ السَّمَاءِ، قَالَهُ عُمَرُ وَابْنُهُ وَأَبُو هُرَيْرَةَ وَابْنُ عَبَّاسٍ وَطَائِفَةٌ سِوَاهُمْ مِنْ عُلَمَاءِ التَّابِعِينَ وَغَيْرِهِمْ. الثَّانِي- أن الدلوك هو المغرب
  - itiraz: "“Hadislerde göğe bakılıyor. Masa başında hesapla vakit olur mu?”"
    cevap: >-
      Hesap yeni bir ölçü koymaz; aynı gök olayının ne zaman olacağını söyler. Hanefî fakihi İbn Âbidîn
      (ö. h. 1252) açıkça yazar: Namaz vakitlerinde güvenilir âlimlerin vakit kitaplarına ve usturlap gibi
      aletlere dayanmak gerekir. Bunlar kesin bilgi vermese de güçlü bir kanaat verir, bu da yeterlidir.
      Diyanet de vakit hesabının hicrî üçüncü yüzyıldan beri yapıldığını belirtir.

      Hesap gözlemle de sınanmıştır. Diyanet'in Ankara Üniversitesi ile yaptığı ölçümlerde takvimdeki
      imsak ile tan beyazlığının başlaması arasında ortalama bir dakikadan az fark (−0,8; sapma payı 3,5
      dakika) çıkmıştır. Bu bilgi 2013 tarihlidir; aynı metinde çıplak gözle gözlemin süreceği de
      yazılıdır.
    atiflar:
      - kaynak: "reddul-muhtar"
        yer: "c. 1, s. 431"
        url: "https://shamela.ws/book/21613/426"
        alinti: >-
          فَيَنْبَغِي الِاعْتِمَادُ فِي أَوْقَاتِ الصَّلَاةِ وَفِي الْقِبْلَةِ، عَلَى مَا ذَكَرَهُ الْعُلَمَاءُ الثِّقَاتُ فِي كُتُبِ الْمَوَاقِيتِ، وَعَلَى مَا وَضَعُوهُ لَهَا مِنْ الْآلَاتِ كَالرَّبَعِ والأسطرلاب فَإِنَّهَا إنْ لَمْ تَفْدِ الْيَقِينَ تَفْدِ غَلَبَةَ الظَّنِّ لِلْعَالِمِ بِهَا، وَغَلَبَةُ الظَّنِّ كَافِيَةٌ فِي ذَلِكَ
      - kaynak: "diyanet-imsak-2013"
        yer: "1. madde"
        url: "https://www.diyanet.gov.tr/tr-TR/Kurumsal/Detay/2921/basin-aciklamasi"
        alinti: >-
          Namaz vakitlerinin hesaplarla belirlenmeye başladığı Hicri III. Asırdan itibaren imsak vakitleri de
          hesapla belirlenmektedir.
        alintiDili: "tr"
      - kaynak: "diyanet-imsak-2013"
        yer: "7. madde"
        url: "https://www.diyanet.gov.tr/tr-TR/Kurumsal/Detay/2921/basin-aciklamasi"
        alinti: >-
          Buna göre; Başkanlık takvimlerinde hesaplanan imsak vakitleri ile fecirde ortalama tan beyazlığının
          başlama vakti arasında ise -0.8 +- 3.5 dakika fark görülmüştür. Bu sonuç, güneşin 17.8 derece ufka
          yaklaştığı zamana denk gelmektedir.
        alintiDili: "tr"
  - itiraz: "“Takvimler birbirini tutmuyor. Birinde imsak 20 dakika önce. Demek ki kimse bilmiyor.”"
    cevap: >-
      Ayrılık vaktin kendisinde değil, onu hesaplamak için seçilen ölçüde: Herkes fecr-i sâdığı arıyor.
      Diyanet'in anlattığına göre âlimlerin çoğu imsak için 18 dereceyi, bazıları daha ihtiyatlı davranıp
      19 dereceyi almıştır. Diyanet de 1982'ye kadar 19 dereceyi ve temkini kullanıyordu; o yıl 18
      dereceye geçip imsaktaki temkini kaldırdı.

      Bazı takvimler eski ölçüyü sürdürür ve bu değişikliği yanlış bulur. Bu, uzmanların gerçekten
      ayrıldığı bir yerdir. Pratik sonuç basittir: Güvendiğin tek bir takvimi seç ve her vakitte ona uy.
    atiflar:
      - kaynak: "diyanet-imsak-2013"
        yer: "2. madde"
        url: "https://www.diyanet.gov.tr/tr-TR/Kurumsal/Detay/2921/basin-aciklamasi"
        alinti: >-
          Geçmiş İslam âlimlerinin büyük çoğunluğu, imsakin hesaplanmasında Diyanet İşleri Başkanlığının esas
          aldığı 18º yi benimseyerek ‘fecri sadık’ı hesaplamışlardır. Bazıları ise daha ihtiyatlı davranmak
          üzere 19º yi esas almışlardır.
        alintiDili: "tr"
      - kaynak: "diyanet-imsak-2013"
        yer: "2. madde"
        url: "https://www.diyanet.gov.tr/tr-TR/Kurumsal/Detay/2921/basin-aciklamasi"
        alinti: >-
          Ancak Başkanlığımız 1982 yılında imsak vaktinden temkini kaldırdığı sırada İslamın kolaylaştırma
          ilkesi doğrultusunda 19º yerine bilimsel bir kriter olan 18º’yi benimsemiştir.
        alintiDili: "tr"
      - kaynak: "diyanet-imsak-2013"
        yer: "giriş"
        url: "https://www.diyanet.gov.tr/tr-TR/Kurumsal/Detay/2921/basin-aciklamasi"
        alinti: >-
          Nitekim ülkemizde yayınlanan bazı takvimler temkin süresini kullanmaya devam ettikleri için imsak
          vaktini Diyanet takviminden 20 dakika önce vermektedirler.
        alintiDili: "tr"
  - itiraz: >-
      “Kuzey ülkelerinde yazın güneş batmıyor ya da gece hiç kararmıyor. Vakit güneşe bağlıysa orada namaz
      ne olacak?”
    cevap: >-
      Bu soru daha Hz. Peygamber zamanında sorulmuş sayılır. Deccâl'den söz eden hadiste “bir yıl gibi
      süren gün” anılınca sahâbe “O günde bir günlük namaz yeter mi?” demiş, “Hayır, ölçüp takdir edin”
      cevabını almıştır.

      Hanefî kitapları, yatsı vaktinin oluşmadığı Bulgar ülkesini örnek verip konuyu tartışır. Bir görüşe
      göre orada yaşayan yatsıyla yükümlüdür ve vakit takdir edilir; öteki görüşe göre vakit oluşmadığı
      için yükümlü değildir. İbn Âbidîn ikisinin de mezhepte sahih sayıldığını, ilkinin ek desteği
      bulunduğunu belirtir.

      Bugün fetva kurulları takdirde birleşir; nasıl takdir edileceğinde ise tek bir yöntem yoktur.
      Diyanet 45. enlemin ötesi için ayrı bir hesap kullanır, 62. enlemin ötesinde 62. enlemin vakitlerini
      uygular. Başka yöntemlere uyanların ibadetini de yanlış saymaz.
    hadisler: ["vakti-takdir-edin-muslim-2937"]
    atiflar:
      - kaynak: "reddul-muhtar"
        yer: "c. 1, s. 362"
        url: "https://shamela.ws/book/21613/357"
        alinti: >-
          (وَفَاقِدُ وَقْتِهِمَا) كَبُلْغَارَ، فَإِنَّ فِيهَا يَطْلُعُ الْفَجْرُ قَبْلَ غُرُوبِ الشَّفَقِ فِي أَرْبَعِينِيَّةِ الشِّتَاءِ (مُكَلَّفٌ بِهِمَا فَيُقَدِّرُ لَهُمَا)
      - kaynak: "reddul-muhtar"
        yer: "c. 1, s. 363"
        url: "https://shamela.ws/book/21613/358"
        alinti: "(وَقِيلَ لَا) يُكَلَّفُ بِهِمَا لِعَدَمِ سَبَبِهِمَا"
      - kaynak: "reddul-muhtar"
        yer: "c. 1, s. 365"
        url: "https://shamela.ws/book/21613/360"
        alinti: "وَالْحَاصِلُ أَنَّهُمَا قَوْلَانِ مُصَحَّحَانِ، وَيَتَأَيَّدُ الْقَوْلُ بِالْوُجُوبِ"
      - kaynak: "diyk-45-enlem"
        yer: "2. madde"
        url: >-
          https://kurul.diyanet.gov.tr/tr/fetva/45-enlemin-otesinde-namaz-vakitleri/d681fdc5-924c-4f02-bb74-08dd1c135350
        alinti: >-
          Bu ölçülerin kısmen veya tamamen oluşmadığı bölgelerde ise namaz vakitlerinin “takdir edilerek”
          belirlenmesi gerektiği hususu, günümüzde bütün fetva kurullarının üzerinde görüş birliği içerisinde
          oldukları bir meseledir.
        alintiDili: "tr"
      - kaynak: "diyk-45-enlem"
        yer: "4. madde, d bendi"
        url: >-
          https://kurul.diyanet.gov.tr/tr/fetva/45-enlemin-otesinde-namaz-vakitleri/d681fdc5-924c-4f02-bb74-08dd1c135350
        alinti: "62. Enlemin ötesinde 62. enlemin vakitlerinin kullanılmasına"
        alintiDili: "tr"
      - kaynak: "diyk-45-enlem"
        yer: "4. madde, e bendi"
        url: >-
          https://kurul.diyanet.gov.tr/tr/fetva/45-enlemin-otesinde-namaz-vakitleri/d681fdc5-924c-4f02-bb74-08dd1c135350
        alinti: >-
          bu bölgeler için farklı takdir yöntemleri kullanarak farklı vakitler belirlemeleriyle, buna göre
          ibadet etmelerinin yanlış ve hatalı görülmeyeceğine
        alintiDili: "tr"
gorusAyriligi:
  metin: >-
    Günde beş vakit namazın farz olduğunda ayrılık yoktur. Hanefî mezhebi içinde iki sınır tartışılır:
    ikindinin başı (gölge bir misli mi, iki misli mi) ve yatsının başı (kızıllık mı, beyazlık mı
    kaybolunca). Öteki mezheplerde bazı ayrıntılar farklıdır.
  atiflar:
    - kaynak: "el-mugni"
      yer: "c. 1, s. 267"
      url: "https://shamela.ws/book/8463/265"
      alinti: >-
        وَأَمَّا الْإِجْمَاعُ فَقَدْ أَجْمَعَتْ الْأُمَّةُ عَلَى وُجُوبِ خَمْسِ صَلَوَاتٍ فِي الْيَوْمِ وَاللَّيْلَةِ
    - kaynak: "el-hidaye"
      yer: "c. 1, s. 40"
      url: "https://shamela.ws/book/11820/46"
      alinti: >-
        "وآخر وقتها عند أبي حنيفة ﵀ إذا صار ظل كل شيء مثليه سوى فيء الزوال وقالا إذا صار الظل مثله" وهو رواية عن أبي حنيفة ﵀ وفيء الزوال هو الفيء الذي يكون للأشياء وقت الزوال
    - kaynak: "el-hidaye"
      yer: "c. 1, s. 40"
      url: "https://shamela.ws/book/11820/46"
      alinti: >-
        ثم الشفق هو البياض الذي في الأفق بعد الحمرة عند أبي حنيفة رحمه الله تعالى وعندهما هو الحمرة
terimler: ["imsak", "fecr-i-sadik", "fecr-i-kazib", "zeval", "fey-i-zeval", "asr-i-evvel", "asr-i-sani", "safak", "temkin", "takdir", "mucmel"]
ilgili: ["namaz", "ramazan-neden-geri-gider", "namaz-nasil-kilinir"]
etiketler: ["namaz", "vakit", "ezan", "ibadet"]
---
