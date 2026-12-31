---
# Bu içerik İNCELEMEDEDİR. Kaynaklarıyla karşılaştırılıp onaylanmadan "durum: onayli" yapılmamalıdır.
baslik: "Mirasta paylar neden farklı?"
soru: "Mirasta kadının ve erkeğin payı neden farklı?"
bolum: "sorular"
durum: "incelemede"
sira: 12
kisaCevap: >-
  Câhiliye düzeninde mirası yetişkin erkekler alırdı; Kur’an kadına da kız çocuğuna da kesin pay
  verdi. Payı yalnız cinsiyet belirlemez; yakınlık ve kuşak da belirler: anne babayla eşit, kız
  amcasından fazla alabilir. Oğul ise kızın iki katını alır. Müfessirler bunu en çok geçim yüküyle
  açıklar: evin geçimi ve mehir erkeğin borcudur, kadının malı kendisinde kalır.
gorsel:
  tur: "ozel"
  bilesen: "MirasPaylari"
  ad: "Örneklerle miras payları"
  veri:
    baslik: "Kim kaldı, kime ne düşer?"
    aciklama: >-
      Bir aile seç, payları gör. Her örnekte borçların ve vasiyetin ödendiği, geride yalnız sayılan
      kişilerin kaldığı varsayılır.
    gruplar:
      - id: "fazla"
        ad: "Kadın fazla"
      - id: "esit"
        ad: "Eşit"
      - id: "az"
        ad: "Erkek fazla"
      - id: "ihtilaf"
        ad: "Âlimler ayrılıyor"
    durumlar:
      - id: "sad-kizlari"
        grup: "fazla"
        etiket: "Sa‘d’ın kızları"
        tablolar:
          - baslik: "Geride iki kız, eş ve amca kaldı"
            payda: 24
            paylar:
              - kim: "Birinci kız"
                cins: "kadin"
                pay: 8
              - kim: "İkinci kız"
                cins: "kadin"
                pay: 8
              - kim: "Ölenin eşi"
                cins: "kadin"
                pay: 3
              - kim: "Kızların amcası"
                cins: "erkek"
                pay: 5
                not: "kalanı alır"
        sonuc: >-
          Malın hepsini amca almıştı. Hz. Peygamber payları geri verdirdi: kızların her biri amcadan fazla
          aldı.
        kaynaklar:
          - ad: "Tirmizî 2092"
            url: "https://shamela.ws/book/7895/3661"
      - id: "koca-kiz-kardes"
        grup: "fazla"
        etiket: "Kız, koca, erkek kardeş"
        tablolar:
          - baslik: "Kadın öldü: kızı, kocası ve öz erkek kardeşi kaldı"
            payda: 4
            paylar:
              - kim: "Kız"
                cins: "kadin"
                pay: 2
              - kim: "Koca"
                cins: "erkek"
                pay: 1
              - kim: "Erkek kardeş"
                cins: "erkek"
                pay: 1
                not: "kalanı alır"
        sonuc: "Kız, iki erkeğin her birinin iki katını alır. Ölene en yakın olan odur."
        kaynaklar:
          - ad: "Bidâyetü’l-müctehid 4/125"
            url: "https://shamela.ws/book/21739/813"
          - ad: "4/127"
            url: "https://shamela.ws/book/21739/815"
          - ad: "4/129"
            url: "https://shamela.ws/book/21739/817"
      - id: "baba-bir"
        grup: "fazla"
        etiket: "Kadın alır, erkek alamaz"
        tablolar:
          - baslik: "Kadın öldü: koca, anne, iki ana bir kardeş ve iki baba bir ERKEK kardeş kaldı"
            payda: 6
            paylar:
              - kim: "Koca"
                cins: "erkek"
                pay: 3
              - kim: "Anne"
                cins: "kadin"
                pay: 1
              - kim: "İki ana bir kardeş (birlikte)"
                cins: "karma"
                pay: 2
              - kim: "Baba bir erkek kardeşler"
                cins: "erkek"
                pay: 0
                not: "onlara mal kalmaz"
          - baslik: "Aynı aile, ama baba bir kardeşler iki KIZ"
            payda: 10
            paylar:
              - kim: "Koca"
                cins: "erkek"
                pay: 3
              - kim: "Anne"
                cins: "kadin"
                pay: 1
              - kim: "İki ana bir kardeş (birlikte)"
                cins: "karma"
                pay: 2
              - kim: "Baba bir kız kardeşler (birlikte)"
                cins: "kadin"
                pay: 4
        sonuc: >-
          Erkekler “kalanı” alacaktı, kalan olmadı. Kızların ise belirli payı vardır; paylar toplamı malı
          aştığı için herkes orantılı eksiltilir (avl). İkinci paylaşıma İbn Abbas katılmaz.
        kaynaklar:
          - ad: "el-Muğnî 6/281"
            url: "https://shamela.ws/book/8463/2603"
          - ad: "6/282"
            url: "https://shamela.ws/book/8463/2604"
      - id: "anne-baba"
        grup: "esit"
        etiket: "Anne ve baba"
        tablolar:
          - baslik: "Geride anne, baba ve bir oğul kaldı"
            payda: 6
            paylar:
              - kim: "Anne"
                cins: "kadin"
                pay: 1
              - kim: "Baba"
                cins: "erkek"
                pay: 1
              - kim: "Oğul"
                cins: "erkek"
                pay: 4
        sonuc: "Ölenin oğlu varsa anne ile baba eşittir: ikisi de altıda bir alır. Nisâ 11’de böyle geçer."
        kaynaklar:
          - ad: "Bidâyetü’l-müctehid 4/127"
            url: "https://shamela.ws/book/21739/815"
      - id: "ana-bir"
        grup: "esit"
        etiket: "Ana bir kardeşler"
        tablolar:
          - baslik: "Geride ana bir erkek ve kız kardeş ile amca kaldı"
            payda: 6
            paylar:
              - kim: "Ana bir erkek kardeş"
                cins: "erkek"
                pay: 1
              - kim: "Ana bir kız kardeş"
                cins: "kadin"
                pay: 1
              - kim: "Amca"
                cins: "erkek"
                pay: 4
                not: "kalanı alır"
        sonuc: >-
          Anneleri aynı, babaları ayrı kardeşlerde erkeğin fazlası yoktur; üçte biri eşit bölüşürler. Nisâ
          12’ye dayanır.
        kaynaklar:
          - ad: "el-İcmâ‘ s. 72"
            url: "https://shamela.ws/book/12445/71"
          - ad: "el-Muğnî 6/282"
            url: "https://shamela.ws/book/8463/2604"
          - ad: "Buhârî 6732"
            url: "https://shamela.ws/book/1681/10051"
      - id: "kiz-baba"
        grup: "esit"
        etiket: "Kız ve baba"
        tablolar:
          - baslik: "Geride bir kız ve baba kaldı"
            payda: 6
            paylar:
              - kim: "Kız"
                cins: "kadin"
                pay: 3
                not: "yarı"
              - kim: "Baba"
                cins: "erkek"
                pay: 3
                not: "altıda bir + kalan"
        sonuc: "Kız yarıyı alır. Baba önce altıda birini, sonra kalanı alır; toplamda ikisi eşitlenir."
        kaynaklar:
          - ad: "el-Muğnî 6/277"
            url: "https://shamela.ws/book/8463/2599"
      - id: "ogul-kiz"
        grup: "az"
        etiket: "Oğul ve kız"
        tablolar:
          - baslik: "Geride bir oğul, bir kız kaldı"
            payda: 3
            paylar:
              - kim: "Oğul"
                cins: "erkek"
                pay: 2
              - kim: "Kız"
                cins: "kadin"
                pay: 1
        sonuc: >-
          Erkek kardeş, kız kardeşinin iki katını alır. En sık konuşulan durum budur. Nisâ 11’e dayanır; görüş
          birliği vardır.
        kaynaklar:
          - ad: "İbnü’l-Münzir, el-İcmâ‘ s. 69"
            url: "https://shamela.ws/book/12445/68"
          - ad: "Bidâyetü’l-müctehid 4/125"
            url: "https://shamela.ws/book/21739/813"
      - id: "esler"
        grup: "az"
        etiket: "Karı ve koca"
        tablolar:
          - baslik: "Kadın öldü: kocası ve bir oğlu kaldı"
            payda: 4
            paylar:
              - kim: "Koca"
                cins: "erkek"
                pay: 1
              - kim: "Oğul"
                cins: "erkek"
                pay: 3
          - baslik: "Erkek öldü: karısı ve bir oğlu kaldı"
            payda: 8
            paylar:
              - kim: "Karı"
                cins: "kadin"
                pay: 1
              - kim: "Oğul"
                cins: "erkek"
                pay: 7
        sonuc: >-
          Çocuk varsa koca dörtte bir, karı sekizde bir alır. Çocuk yoksa pay yarıya ve dörtte bire çıkar;
          oran yine ikiye birdir. Nisâ 12’ye dayanır.
        kaynaklar:
          - ad: "Bidâyetü’l-müctehid 4/127"
            url: "https://shamela.ws/book/21739/815"
          - ad: "el-İcmâ‘ s. 71"
            url: "https://shamela.ws/book/12445/70"
      - id: "koca-anne-baba"
        grup: "ihtilaf"
        etiket: "Koca, anne, baba"
        tablolar:
          - baslik: "Çoğunluğun görüşü"
            payda: 6
            paylar:
              - kim: "Koca"
                cins: "erkek"
                pay: 3
              - kim: "Anne"
                cins: "kadin"
                pay: 1
                not: "kalanın üçte biri"
              - kim: "Baba"
                cins: "erkek"
                pay: 2
          - baslik: "İbn Abbas’ın görüşü"
            payda: 6
            paylar:
              - kim: "Koca"
                cins: "erkek"
                pay: 3
              - kim: "Anne"
                cins: "kadin"
                pay: 2
                not: "bütün malın üçte biri"
              - kim: "Baba"
                cins: "erkek"
                pay: 1
        sonuc: >-
          Aynı ayet, iki okuma. Çoğunluğa göre baba annenin iki katını, İbn Abbas’a göre anne babanın iki
          katını alır.
        kaynaklar:
          - ad: "Bidâyetü’l-müctehid 4/128"
            url: "https://shamela.ws/book/21739/816"
          - ad: "el-Muğnî 6/279"
            url: "https://shamela.ws/book/8463/2601"
    not: >-
      Bunlar seçilmiş örneklerdir; gerçek hayatta ne kadar sık görüldüklerini göstermez. Kendi mirasın
      için bir uzmana danış.
dayanaklar: ["ayet", "hadis", "icma"]
etiketler: ["miras", "kadın", "aile", "adalet", "nafaka"]
terimler: ["feraiz", "asabe", "nafaka", "avl", "red", "kelale"]
ilgili: ["cok-eslilik", "peygamberin-evlilikleri", "mezhepler"]
ayetler:
  - ref: "4:7"
    asama: "Hak tanındı"
    ozet: "Erkeklerin de kadınların da mirasta payı olduğunu ilan eder."
    aciklama: >-
      Önce ilke gelir: kadının da payı vardır, mal az da olsa çok da olsa. Saîd b. Cübeyr ve Katâde’ye
      göre müşrikler malı yetişkin erkeklere bırakır, kadınlara ve çocuklara hiçbir şey vermezdi. Ayet bu
      âdeti kaldırdı.
    aciklamaAtiflari:
      - kaynak: "ibn-kesir"
        yer: "c. 2, s. 219"
        url: "https://shamela.ws/book/8473/1001"
        alinti: "كان المشركون يجعلون المال للرجال الكبار، ولا يورثون النساء ولا الأطفال شيئا"
  - ref: "4:11"
    asama: "Çocuklar, anne, baba"
    ozet: "Çocukların, annenin ve babanın paylarını belirler."
    aciklama: >-
      Tek kız malın yarısını alır. Oğul ile kız birlikteyse oran ikiye birdir. Ölenin çocuğu varsa anneye
      de babaya da altıda bir verilir. Yani aynı ayette hem eşitlik hem ikiye bir vardır. Ayetin sonunda
      insanın, anne babasından mı çocuklarından mı daha çok yarar göreceğini bilemeyeceği hatırlatılır.
      İbn Kesîr bunu şöyle anlar: yarar ikisinden de umulur, bu yüzden ikisine de pay verilmiştir.
    aciklamaAtiflari:
      - kaynak: "bidayetul-muctehid"
        yer: "c. 4, s. 125"
        url: "https://shamela.ws/book/21739/813"
        alinti: >-
          وَأَجْمَعَ الْمُسْلِمُونَ عَلَى أَنَّ مِيرَاثَ الْأولَادِ مِنْ وَالِدِهِمْ وَوَالِدَتِهِمْ إِنْ كَانُوا ذُكُورًا وَإِنَاثًا مَعًا هُوَ أَنَّ لِلذَّكَرِ مِنْهُمْ مِثْلَ حَظِّ الْأُنْثَيَيْنِ، وَأَنَّ الِابْنَ الْوَاحِدَ إِذَا انْفَرَدَ فَلَهُ جَمِيعُ الْمَالِ، وَأَنَّ الْبَنَاتِ إِذَا انْفَرَدْنَ فَكَانَتْ وَاحِدَةً أَنَّ لَهَا النِّصْفَ
      - kaynak: "bidayetul-muctehid"
        yer: "c. 4, s. 127"
        url: "https://shamela.ws/book/21739/815"
        alinti: >-
          وَأَجْمَعُوا عَلَى أَنَّ فَرْضَ الْأَبَوَيْنِ مِنْ مِيرَاثِ ابْنِهِمَا إِذَا كَانَ لِلِابْنِ وَلَدٌ أَوْ وَلَدُ ابْنٍ السُّدُسَ
      - kaynak: "ibn-kesir"
        yer: "c. 2, s. 229"
        url: "https://shamela.ws/book/8473/1011"
        alinti: >-
          النفع متوقع ومرجو من هذا، كما هو متوقع ومرجو من الآخر؛ فلهذا فرضنا لهذا ولهذا، وساوينا بين القسمين في أصل الميراث
    inisOlayi:
      metin: >-
        Sa‘d b. Rebî‘ Uhud’da şehit düşer; kardeşi bütün malını alır, iki kızına bir şey bırakmaz. Anneleri
        Hz. Peygamber’e gelir. Ayet inince kızlara üçte iki, anneye sekizde bir verilir; amcaya yalnız kalan
        düşer. Elmalılı’nın aktardığı rivayete göre İslam’da bu ayete göre paylaştırılan ilk miras budur.
        Buhârî’deki bir başka rivayette ise ayet, hasta yatan Câbir’in sorusu üzerine inmiştir.
      not: >-
        İbn Kesîr, Câbir olayının sûrenin sonundaki ayete, Sa‘d’ın kızları olayının bu ayete daha uygun
        olduğunu söyler. Kurtubî de başka rivayetler sayar ve ayetin hepsine cevap olmasını uzak görmez.
      hadisler: ["sad-kizlari-miras-tirmizi-2092", "cabir-miras-sorusu-buhari-4577"]
      atiflar:
        - kaynak: "elmalili"
          yer: "s. 1300-1301"
          url: "https://archive.org/download/Elmalili-Tefsiri/4-Nisa.pdf"
          alinti: "işbu âyet mucebince islâmda ilk"
          alintiDili: "tr"
        - kaynak: "ibn-kesir"
          yer: "c. 2, s. 225"
          url: "https://shamela.ws/book/8473/1007"
          alinti: >-
            حديث جابر الأول إنما نزل بسببه الآية الأخيرة من هذه السورة كما سيأتي، فإنه إنما كان له إذ ذاك أخوات، ولم يكن له بنات
        - kaynak: "kurtubi"
          yer: "c. 5, s. 58"
          url: "https://shamela.ws/book/20855/1728"
          alinti: >-
            إِنَّ أَهْلَ الْجَاهِلِيَّةِ كَانُوا لَا يُوَرِّثُونَ إِلَّا مَنْ لَاقَى الْحُرُوبَ وَقَاتَلَ الْعَدُوَّ، فَنَزَلَتِ الْآيَةُ تَبْيِينًا أَنَّ لِكُلِّ صَغِيرٍ وَكَبِيرٍ حَظَّهُ
  - ref: "4:12"
    asama: "Eşler ve ana bir kardeşler"
    ozet: "Karı ile kocanın ve ana bir kardeşlerin paylarını belirler."
    aciklama: >-
      Çocuk yoksa koca yarıyı, karı dörtte biri alır; çocuk varsa dörtte bir ve sekizde bir. Ayetin ikinci
      yarısı, geride ne çocuğu ne babası kalan kişiyi anlatır. Âlimler buradaki kardeşlerin ana bir
      kardeşler olduğunda birleşir. Onlarda erkek ile kız eşittir.
    aciklamaAtiflari:
      - kaynak: "bidayetul-muctehid"
        yer: "c. 4, s. 127"
        url: "https://shamela.ws/book/21739/815"
        alinti: >-
          وَأَجْمَعَ الْعُلَمَاءُ عَلَى أَنَّ مِيرَاثَ الرَّجُلِ مِنِ امْرَأَتِهِ إِذَا لَمْ تَتْرُكْ وَلَدًا وَلَا وَلَدَ ابْنٍ: النِّصْفُ، ذَكَرًا كَانَ الْوَلَدُ أَوْ أُنْثَى، إِلَّا مَا ذَكَرْنَا عَنْ مُجَاهِدٍ، وَأَنَّهَا إِنْ تَرَكَتْ وَلَدًا فَلَهُ الرُّبُعُ. وَأَنَّ مِيرَاثَ الْمَرْأَةِ مِنْ زَوْجِهَا إِذَا لَمْ يَتْرُكِ الزَّوْجُ وَلَدًا وَلَا وَلَدَ ابْنٍ: الرُّبُعُ، فَإِنْ تَرَكَ وَلَدًا أَوْ وَلَدَ ابْنٍ فَالثُّمُنُ
      - kaynak: "kurtubi"
        yer: "c. 5, s. 78"
        url: "https://shamela.ws/book/20855/1748"
        alinti: "فَأَجْمَعَ الْعُلَمَاءُ عَلَى أَنَّ الْإِخْوَةَ فِيهَا عَنَى بِهَا الْإِخْوَةَ لِلْأُمِّ"
      - kaynak: "el-icma"
        yer: "s. 72"
        url: "https://shamela.ws/book/12445/71"
        alinti: "فإن ترك أخا وأختا من أمه، فالثلث بينهما سواء، لا فضل للذكر منهما على الأنثى"
  - ref: "4:176"
    asama: "Öz ve baba bir kardeşler"
    ozet: "Çocuğu olmayan kişinin öz ve baba bir kardeşlerinin payını belirler."
    aciklama: >-
      Tek kız kardeş yarıyı, iki kız kardeş üçte ikiyi alır. Erkek ve kız kardeşler birlikteyse,
      çocuklarda olduğu gibi ikiye bir bölüşürler.
    aciklamaAtiflari:
      - kaynak: "bidayetul-muctehid"
        yer: "c. 4, s. 129"
        url: "https://shamela.ws/book/21739/817"
        alinti: >-
          أَمَّا الْأُخْتُ إِذَا انْفَرَدَتْ فَإِنَّ لَهَا النِّصْفَ وَإِنْ كَانَتَا اثْنَتَيْنِ فَلَهُمَا الثُّلْثَانِ، كَالْحَالِ فِي الْبَنَاتِ، وَأَنَّهُمْ إِنْ كَانُوا ذُكُورًا وَإِنَاثًا فَلِلذَّكَرِ مِثْلُ حَظِّ الْأُنْثَيَيْنِ كَحَالِ الْبَنِينَ مَعَ الْبَنَاتِ
adimlarBasligi: "Delil: paylar nereden geliyor?"
hukumAdimlari:
  - dayanak: "ayet"
    metin: >-
      Payların çoğu doğrudan Nisâ 11, 12 ve 176’da sayı olarak geçer: yarı, dörtte bir, sekizde bir, üçte
      iki, üçte bir, altıda bir. Oğul ile kız arasındaki ikiye bir oranı da ayetin kendi sözüdür; sonradan
      yapılmış bir yorum değildir.
    atiflar:
      - kaynak: "bidayetul-muctehid"
        yer: "c. 4, s. 125"
        url: "https://shamela.ws/book/21739/813"
        alinti: >-
          وَأَجْمَعَ الْمُسْلِمُونَ عَلَى أَنَّ مِيرَاثَ الْأولَادِ مِنْ وَالِدِهِمْ وَوَالِدَتِهِمْ إِنْ كَانُوا ذُكُورًا وَإِنَاثًا مَعًا هُوَ أَنَّ لِلذَّكَرِ مِنْهُمْ مِثْلَ حَظِّ الْأُنْثَيَيْنِ، وَأَنَّ الِابْنَ الْوَاحِدَ إِذَا انْفَرَدَ فَلَهُ جَمِيعُ الْمَالِ، وَأَنَّ الْبَنَاتِ إِذَا انْفَرَدْنَ فَكَانَتْ وَاحِدَةً أَنَّ لَهَا النِّصْفَ
      - kaynak: "bidayetul-muctehid"
        yer: "c. 4, s. 129"
        url: "https://shamela.ws/book/21739/817"
        alinti: >-
          أَمَّا الْأُخْتُ إِذَا انْفَرَدَتْ فَإِنَّ لَهَا النِّصْفَ وَإِنْ كَانَتَا اثْنَتَيْنِ فَلَهُمَا الثُّلْثَانِ، كَالْحَالِ فِي الْبَنَاتِ، وَأَنَّهُمْ إِنْ كَانُوا ذُكُورًا وَإِنَاثًا فَلِلذَّكَرِ مِثْلُ حَظِّ الْأُنْثَيَيْنِ كَحَالِ الْبَنِينَ مَعَ الْبَنَاتِ
  - dayanak: "hadis"
    metin: >-
      Belirli paylar verildikten sonra kalanın kime gideceğini hadis söyler: en yakın erkeğe. Bu kurala
      göre alan kişiye asabe denir. Asabe bazen çok alır, bazen de ona hiçbir şey kalmaz.
    hadisler: ["paylari-sahiplerine-buhari-6732"]
    atiflar:
      - kaynak: "el-mugni"
        yer: "c. 6, s. 281"
        url: "https://shamela.ws/book/8463/2603"
        alinti: >-
          وَلَوْ كَانَ مَكَان وَلَدِ الْأَبَوَيْنِ عَصَبَةٌ مِنْ وَلَدِ الْأَبِ سَقَطَ، قَوْلًا وَاحِدًا، وَلَمْ يُوَرِّثْهُمْ أَحَدٌ مِنْ أَهْلِ الْعِلْمِ فِيمَا عَلِمْنَا؛ لِأَنَّهُمْ لَمْ يُسَاوُوا وَلَدَ الْأُمِّ فِي قَرَابَةِ الْأُمِّ
  - dayanak: "hadis"
    metin: >-
      Hz. Peygamber payları uygulamıştır. Kızın yanında oğlun kızı ve kız kardeş varsa üçü de pay alır.
    hadisler: ["kiz-torun-kiz-kardes-buhari-6736"]
  - dayanak: "icma"
    metin: >-
      İbnü’l-Münzir ve İbn Rüşd, oğul ile kız arasındaki orana, eşlerin paylarına ve ana bir kardeşlerin
      eşitliğine dair görüş birliği aktarır.
    atiflar:
      - kaynak: "el-icma"
        yer: "s. 69"
        url: "https://shamela.ws/book/12445/68"
        alinti: "وأجمعوا على أن مال الميت بين جميع ولده للذكر مثل خط الأُنثيين"
      - kaynak: "el-icma"
        yer: "s. 71"
        url: "https://shamela.ws/book/12445/70"
        alinti: "وأجمعوا أن له الربع إذا تركت ولداً أو ولد ولد"
      - kaynak: "el-icma"
        yer: "s. 71"
        url: "https://shamela.ws/book/12445/70"
        alinti: "وأجمعوا أنها ترث الثمن، إذا كان له ولد أو ولد ابن"
      - kaynak: "el-icma"
        yer: "s. 72"
        url: "https://shamela.ws/book/12445/71"
        alinti: "فإن ترك أخا وأختا من أمه، فالثلث بينهما سواء، لا فضل للذكر منهما على الأنثى"
hikmetler:
  - baslik: "Savaşana değil, yakına"
    metin: >-
      Eski düzende mirası savaşabilen alıyordu. İbn Kesîr’in İbn Abbas’tan aktardığına göre payları
      duyunca bazıları şaşırdı: “Kadına, kıza, küçük çocuğa mı verilecek? Hiçbiri savaşmaz, ganimet
      getirmez!” Yeni ölçü güç değil, akrabalık bağı oldu. Bugün “neden yarım?” diye sorulan ayet, ilk
      duyanların bir kısmına “neden kadına da?” diye sordurmuştu.
    hadisler: ["eski-miras-duzeni-buhari-4578"]
    atiflar:
      - kaynak: "ibn-kesir"
        yer: "c. 2, s. 226"
        url: "https://shamela.ws/book/8473/1008"
        alinti: >-
          لما نزلت الفرائض التي فَرَضَ الله فيها ما فرض، للولد الذكر والأنثى والأبوين، كرهها الناس أو بعضهم وقالوا: تُعطَى المرأة الربع أو الثمن وتعطى البنت النصف. ويعطى الغلام الصغير. وليس أحد من هؤلاء يقاتل القوم، ولا يحوز الغنيمة
      - kaynak: "kurtubi"
        yer: "c. 5, s. 58"
        url: "https://shamela.ws/book/20855/1728"
        alinti: >-
          إِنَّ أَهْلَ الْجَاهِلِيَّةِ كَانُوا لَا يُوَرِّثُونَ إِلَّا مَنْ لَاقَى الْحُرُوبَ وَقَاتَلَ الْعَدُوَّ، فَنَزَلَتِ الْآيَةُ تَبْيِينًا أَنَّ لِكُلِّ صَغِيرٍ وَكَبِيرٍ حَظَّهُ
  - baslik: "Alacağın kadar, yükün kadar"
    metin: >-
      Müfessirlerin en çok andığı sebep geçim yüküdür. İbn Kesîr, erkeğin aileyi geçindirme, çalışıp
      kazanma ve bunun zahmetine katlanma ihtiyacından söz eder. Râzî daha kısa söyler: kadının harcaması
      azdır, çünkü ona kocası harcar; kimin gideri çoksa mala o daha çok muhtaçtır.

      Bu yük bir nezaket değil, hukuki borçtur. İbn Kudâme, kadının geçiminin kocaya vacip olduğunu Kitap,
      sünnet ve icma ile temellendirir. İbnü’l-Münzir de malı olmayan küçük çocukların geçiminin babaya
      ait olduğunda görüş birliği aktarır. Elmalılı, kadının payının yarım olmasını özellikle erkeğin
      mehir ve nafaka ödemesine bağlar; kadının malının ise kendisine kalması gerektiğini yazar.
    atiflar:
      - kaynak: "ibn-kesir"
        yer: "c. 2, s. 225"
        url: "https://shamela.ws/book/8473/1007"
        alinti: >-
          فإن أهل الجاهلية كانوا يجعلون جميع الميراث للذكور دون الإناث، فأمر الله تعالى بالتسوية بينهم في أصل الميراث، وفاوت بين الصنفين، فجعل للذكر مثل حظ الأنثيين؛ وذلك لاحتياج الرجل إلى مؤنة النفقة والكلفة ومعاناة التجارة والتكسب وتجشُّم المشقة
      - kaynak: "razi"
        yer: "c. 9, s. 511"
        url: "https://shamela.ws/book/23635/1651"
        alinti: >-
          أن خروج الْمَرْأَةِ أَقَلُّ، لِأَنَّ زَوْجَهَا يُنْفِقُ عَلَيْهَا، وَخَرْجَ الرَّجُلِ أَكْثَرُ لِأَنَّهُ هُوَ الْمُنْفِقُ عَلَى زَوْجَتِهِ، ومن كان خروجه أَكْثَرَ فَهُوَ إِلَى الْمَالِ أَحْوَجُ
      - kaynak: "el-mugni"
        yer: "c. 8, s. 195"
        url: "https://shamela.ws/book/8463/3571"
        alinti: "نَفَقَةُ الزَّوْجَةِ وَاجِبَةٌ بِالْكِتَابِ وَالسُّنَّةِ وَالْإِجْمَاعِ"
      - kaynak: "el-icma"
        yer: "s. 83"
        url: "https://shamela.ws/book/12445/82"
        alinti: "وأجمعوا على أن على المرءِ نفقة أولاده الأطفال؛ الذي لا مال لهم"
      - kaynak: "elmalili"
        yer: "s. 1350"
        url: "https://archive.org/download/Elmalili-Tefsiri/4-Nisa.pdf"
        alinti: "Ve kadınların mirastan nasibleri yarım olması bilhassa bu sebeble alâkadardır"
        alintiDili: "tr"
      - kaynak: "elmalili"
        yer: "s. 1304"
        url: "https://archive.org/download/Elmalili-Tefsiri/4-Nisa.pdf"
        alinti: "kadının malı kendine kalmalı"
        alintiDili: "tr"
itirazlar:
  - itiraz: >-
      Bugün kadın da çalışıyor, evi birlikte geçindiriyor, hatta bazen tek başına. Gerekçe geçim yüküyse
      artık yok. O hâlde ikiye bir neden sürsün?
    cevap: >-
      Fıkıhta yük bugün de erkektedir: kadın zengin bile olsa evin geçimi kocanın borcudur. Kadın katkı
      yapıyorsa kendi rızasıyla yapıyordur. Pay ile yük bir bütündür; erkek payını alıp yükünü bırakırsa
      haksızlık eder. Elmalılı, görevini yapmayan ve kadının malına göz diken erkeği sert biçimde
      eleştirir.

      Eşit bölüşmenin yolu da açıktır. Diyanet’in 2024 tarihli hutbesine göre mirasçılar, karşılıklı
      rızayla malı diledikleri gibi, dolayısıyla eşit de bölüşebilir. Anne baba da hayattayken bağış
      yapabilir; Din İşleri Yüksek Kurulu’na göre bunda esas olan eşit davranmaktır.

      Anlattığın durum gerçektir. Nafakasını hiç görmeyen, kardeşine de kendisi bakan bir kadına “senin
      yükün az” demek doğru olmaz. Fakat hüküm açık ayete dayanır; Nisâ 11 gerekçe olarak nafakayı anmaz.
      Bu yüzden klasik fıkıhta, hikmetin bir olayda görünmemesi hükmü kaldırmaz.

      Cevabın sınırı: rıza herkesin iyi niyetine bağlıdır, haksızlığa uğrayan kadını kendiliğinden
      korumaz; bazı Müslümanlar bu yüzden yasada eşitlik ister (Tunus örneği Derin katmanda).
    hadisler: ["cocuklar-arasinda-adalet-buhari-2587"]
    atiflar:
      - kaynak: "el-mugni"
        yer: "c. 8, s. 196"
        url: "https://shamela.ws/book/8463/3572"
        alinti: "مُوسِرَيْنِ، فَعَلَيْهِ لَهَا نَفَقَةُ الْمُوسِرِينَ"
      - kaynak: "elmalili"
        yer: "s. 1350"
        url: "https://archive.org/download/Elmalili-Tefsiri/4-Nisa.pdf"
        alinti: "kadın malına göz diken, ve vazifei infakı yapmayan"
        alintiDili: "tr"
      - kaynak: "diyanet-hutbe-miras"
        yer: "hutbe metni"
        url: "https://diyanet.gov.tr/icerik/49638"
        alinti: >-
          vârislerin karşılıklı rızaya dayanarak mirası kendi aralarında diledikleri şekilde taksim etmelerini
          de meşru görmüştür
        alintiDili: "tr"
      - kaynak: "diyk-miras-fetvalari"
        yer: "9 Nisan 2025 tarihli cevap"
        url: >-
          https://kurul.diyanet.gov.tr/tr/fetva/insanin-hayatta-iken-cocuklari-arasinda-ayrim-yaparak/0198bbcb-a2f2-7a05-9a91-4e49b07acb98
        alinti: "Anne ve babanın hayattayken çocuklarına mal bağışlamasında eşit davranması esastır"
        alintiDili: "tr"
      - kaynak: "diyk-miras-fetvalari"
        yer: "12 Temmuz 2017 tarihli cevap"
        url: >-
          https://kurul.diyanet.gov.tr/tr/fetva/tasinmaz-mallar-miras-kaldiginda-kiz-ve-erkek-evlat-bunlari-esit-olarak-mi-paylasirlar-/0193c42d-92fa-7a76-480e-a4e08bc6dd97
        alinti: "erkek ile kız evlatlar mirası ikili birli paylaşırlar"
        alintiDili: "tr"
  - itiraz: >-
      “Kadının eşit ya da fazla aldığı otuzdan çok durum var, az aldığı yalnız dört” deniyor. Bu bir göz
      boyama değil mi?
    cevap: >-
      Örnekler gerçektir; bir kısmını yukarıda tek tek gösterdik. Gösterdikleri şey de sağlamdır: cinsiyet
      tek ölçü değildir. Kur’an bazı yerlerde kadınla erkeği eşit tutar, yakın olan kadını uzak erkeğin
      önüne koyar.

      Sayım, Salâhuddin Sultan’ın çalışmasına dayanır ve çok paylaşılır. Ona yaslanmıyoruz, çünkü itirazın
      haklı bir yanı var: durum saymak, sıklık ölçmek değildir. Geride hem oğul hem kız bırakmak sıradan
      bir durumdur ve orada pay ikiye birdir. Kadının fazla aldığı örneklerde de kadın çoğu kez daha yakın
      akrabadır; kız ile amca aynı derecede değildir.

      Cevabın sınırı: aynı derecedeki oğul ile kızda, karı ile kocada oran ikiye birdir; örnekler “hiç
      fark yok” demek değildir.
    atiflar:
      - kaynak: "islamonline-miras"
        yer: "Salâhuddin Sultan’dan aktarım"
        url: >-
          https://fiqh.islamonline.net/%d8%a7%d9%84%d8%ad%d9%83%d9%85%d8%a9-%d9%85%d9%86-%d8%a7%d8%ae%d8%aa%d9%84%d8%a7%d9%81-%d8%a7%d9%84%d9%85%d9%8a%d8%b1%d8%a7%d8%ab-%d8%a8%d9%8a%d9%86-%d8%a7%d9%84%d8%b0%d9%83%d8%b1-%d9%88%d8%a7%d9%84/
        alinti: "أن هناك أكثر من ثلاثين حالة تأخذ فيها المرأة مثل الرجل أو أكثر منه"
        alintiDili: "ar"
      - kaynak: "bidayetul-muctehid"
        yer: "c. 4, s. 125"
        url: "https://shamela.ws/book/21739/813"
        alinti: >-
          وَأَجْمَعَ الْمُسْلِمُونَ عَلَى أَنَّ مِيرَاثَ الْأولَادِ مِنْ وَالِدِهِمْ وَوَالِدَتِهِمْ إِنْ كَانُوا ذُكُورًا وَإِنَاثًا مَعًا هُوَ أَنَّ لِلذَّكَرِ مِنْهُمْ مِثْلَ حَظِّ الْأُنْثَيَيْنِ، وَأَنَّ الِابْنَ الْوَاحِدَ إِذَا انْفَرَدَ فَلَهُ جَمِيعُ الْمَالِ، وَأَنَّ الْبَنَاتِ إِذَا انْفَرَدْنَ فَكَانَتْ وَاحِدَةً أَنَّ لَهَا النِّصْفَ
      - kaynak: "bidayetul-muctehid"
        yer: "c. 4, s. 127"
        url: "https://shamela.ws/book/21739/815"
        alinti: >-
          وَأَجْمَعُوا عَلَى أَنَّ فَرْضَ الْأَبَوَيْنِ مِنْ مِيرَاثِ ابْنِهِمَا إِذَا كَانَ لِلِابْنِ وَلَدٌ أَوْ وَلَدُ ابْنٍ السُّدُسَ
  - itiraz: "Bazı ailelerde payları toplayınca bütünü aşıyor. Kur’an’da hesap hatası mı var?"
    cevap: >-
      Hayır. Ayetler her mirasçının payını ayrı ayrı bildirir; hepsi bir araya geldiğinde nasıl
      davranılacağını tek tek saymaz. Bu durum daha Hz. Ömer döneminde fark edilmiş ve çözülmüştür.

      Çoğunluk payları orantılı olarak azaltır; buna avl denir. İbn Kudâme bunu, malı borcuna yetmeyen
      kişinin alacaklılarına benzetir: hepsinin hakkı gerçektir, eldeki mal aralarında oranla bölünür. İbn
      Abbas ise bazı mirasçılara öncelik verir ve bunu çarpıcı bir sözle savunur: kum tanelerini sayan
      Allah, bir malda iki yarı ve bir üçte bir koymuş olamaz. İbn Kudâme kendi devrinde İbn Abbas’ın
      görüşünü savunan kimse bilmediğini yazar. Her iki yol da burada çelişki değil, uygulama sorunu
      görür.

      Cevabın sınırı: avl ayette açıkça yazılı değildir, sahâbe içtihadıdır.
    atiflar:
      - kaynak: "el-mugni"
        yer: "c. 6, s. 282"
        url: "https://shamela.ws/book/8463/2604"
        alinti: "وَهِيَ أَوَّلُ مَسْأَلَةٍ عَائِلَةٍ حَدَثَتْ فِي زَمَنِ عُمَرَ - رَضِيَ اللَّهُ عَنْهُ"
      - kaynak: "el-mugni"
        yer: "c. 6, s. 282"
        url: "https://shamela.ws/book/8463/2604"
        alinti: >-
          إنَّ الَّذِي أَحْصَى رَمْلَ عَالِجَ عَدَدًا أَعْدَلُ مِنْ أَنْ يَجْعَلَ فِي مَالٍ نِصْفًا، وَنِصْفًا، وَثُلُثًا، هَذَانِ نِصْفَانِ ذَهَبَا بِالْمَالِ، فَأَيْنَ مَوْضِعُ الثُّلُثِ
      - kaynak: "el-mugni"
        yer: "c. 6, s. 282"
        url: "https://shamela.ws/book/8463/2604"
        alinti: >-
          وَمَعْنَى الْعَوْلِ أَنْ تَزْدَحِمَ فُرُوضٌ لَا يَتَّسِعُ الْمَالُ لَهَا، كَهَذِهِ الْمَسْأَلَةِ، فَيَدْخُلُ النَّقْصُ عَلَيْهِمْ كُلِّهِمْ، وَيُقَسَّمُ الْمَالُ بَيْنَهُمْ عَلَى قَدْرِ فُرُوضِهِمْ، كَمَا يُقَسَّمُ مَالُ الْمُفْلِسِ بَيْنَ غُرَمَائِهِ بِالْحِصَصِ؛ لِضِيقِ مَالِهِ عَنْ وَفَائِهِمْ
      - kaynak: "bidayetul-muctehid"
        yer: "c. 4, s. 133"
        url: "https://shamela.ws/book/21739/821"
        alinti: "وَبِالْعَوْلِ قَالَ جُمْهُورُ الصَّحَابَةِ وَفُقَهَاءُ الْأَمْصَارِ، إِلَّا ابْنَ عَبَّاسٍ"
      - kaynak: "el-mugni"
        yer: "c. 6, s. 283"
        url: "https://shamela.ws/book/8463/2605"
        alinti: >-
          وَلَا نَعْلَمُ الْيَوْمَ قَائِلًا بِمَذْهَبِ ابْنِ عَبَّاسٍ، وَلَا نَعْلَمُ خِلَافًا بَيْنَ فُقَهَاءِ الْأَمْصَارِ فِي الْقَوْلِ بِالْعَوْلِ
bolumler:
  - baslik: "Kadın her zaman yarım mı alır?"
    metin: >-
      Hayır. Üç şeye bakılır: ölene ne kadar yakın olduğu, hangi kuşaktan olduğu, yanında başka kimlerin
      bulunduğu. Aynı kişi bir ailede yarıyı, başka bir ailede altıda biri alabilir.

      Eşitlik örnekleri: oğlu olan kişinin annesi ve babası, ana bir kardeşler. Kadının fazla aldığı
      örnekler: Sa‘d’ın kızlarından her biri amcalarından çok almıştır; geride kızı, kocası ve erkek
      kardeşi kalan kadının malının yarısı kızınındır. Bir adım daha: koca, anne ve ana bir kardeşlerle
      birlikte iki baba bir erkek kardeş kalırsa onlara bir şey düşmez; yerlerinde iki baba bir kız kardeş
      olsaydı payları olurdu.
    ayetler: ["4:11", "4:12"]
    hadisler: ["sad-kizlari-miras-tirmizi-2092"]
    atiflar:
      - kaynak: "bidayetul-muctehid"
        yer: "c. 4, s. 127"
        url: "https://shamela.ws/book/21739/815"
        alinti: >-
          وَأَجْمَعُوا عَلَى أَنَّ فَرْضَ الْأَبَوَيْنِ مِنْ مِيرَاثِ ابْنِهِمَا إِذَا كَانَ لِلِابْنِ وَلَدٌ أَوْ وَلَدُ ابْنٍ السُّدُسَ
      - kaynak: "el-icma"
        yer: "s. 72"
        url: "https://shamela.ws/book/12445/71"
        alinti: "فإن ترك أخا وأختا من أمه، فالثلث بينهما سواء، لا فضل للذكر منهما على الأنثى"
      - kaynak: "el-mugni"
        yer: "c. 6, s. 277"
        url: "https://shamela.ws/book/8463/2599"
        alinti: >-
          وَلِهَذَا كَانَ لِلْأَبِ السُّدُسُ مَعَ الْبِنْتِ بِالْإِجْمَاعِ، ثُمَّ يَأْخُذُ مَا بَقِيَ بِالتَّعْصِيبِ
      - kaynak: "el-mugni"
        yer: "c. 6, s. 281"
        url: "https://shamela.ws/book/8463/2603"
        alinti: >-
          وَلَوْ كَانَ مَكَان وَلَدِ الْأَبَوَيْنِ عَصَبَةٌ مِنْ وَلَدِ الْأَبِ سَقَطَ، قَوْلًا وَاحِدًا، وَلَمْ يُوَرِّثْهُمْ أَحَدٌ مِنْ أَهْلِ الْعِلْمِ فِيمَا عَلِمْنَا؛ لِأَنَّهُمْ لَمْ يُسَاوُوا وَلَدَ الْأُمِّ فِي قَرَابَةِ الْأُمِّ
      - kaynak: "el-mugni"
        yer: "c. 6, s. 281"
        url: "https://shamela.ws/book/8463/2603"
        alinti: >-
          وَلَوْ كَانَ مَكَانَهُمْ أَخَوَاتٌ مِنْ أَبَوَيْنِ أَوْ مِنْ أَبٍ، فُرِضَ لَهُنَّ الثُّلُثَانِ، وَعَالَتْ الْمَسْأَلَةُ إلَى عَشْرَةٍ، فِي قَوْلِ الْجَمِيعِ، إلَّا فِي قَوْلِ ابْنِ عَبَّاسٍ وَمَنْ تَابَعَهُ، مِمَّنْ لَا يَرَى الْعَوْلَ
  - baslik: "Asıl yara: hiç verilmeyen pay"
    metin: >-
      Bugün pek çok kadının derdi payın yarım olması değil, hiç gelmemesidir. Diyanet’in hutbesi kız
      çocuklarına hakkını tam vermemeyi, evlendikleri için mirastan mahrum bırakmayı “zulüm” diye niteler.
      Kadına payını vermemek, dinin verdiği hakkı çiğnemektir.

      Bir hukuk dergisinin aktardığı araştırmaya göre Mısır’ın Sohag ve Kına illerinde kadınların yüzde
      95,5’i hakkı olan mirası alamıyor.
    atiflar:
      - kaynak: "diyanet-hutbe-miras"
        yer: "hutbe metni"
        url: "https://diyanet.gov.tr/icerik/49638"
        alinti: "Kız çocuklarına haklarını tam vermemek"
        alintiDili: "tr"
      - kaynak: "legal-agenda-misir"
        yer: "“ridva” bölümü"
        url: "https://english.legal-agenda.com/?p=19805"
        alinti: "95.5% of women in the governorates of Sohag and Qena do not receive their proper"
        alintiDili: "en"
  - baslik: "Mısır’daki oran hakkında"
    katman: "derin"
    metin: >-
      Yüzde 95,5 oranı Sohag ve Kına illeri içindir. Araştırmanın aslını görmedik; oran bir hukuk
      dergisinin aktarımıdır ve başka yerlere genellenemez.
    atiflar:
      - kaynak: "legal-agenda-misir"
        yer: "“ridva” bölümü"
        url: "https://english.legal-agenda.com/?p=19805"
        alinti: "95.5% of women in the governorates of Sohag and Qena do not receive their proper"
        alintiDili: "en"
  - baslik: "Tunus’taki eşitlik tartışması"
    katman: "derin"
    metin: >-
      Bazı Müslümanlar mirasta eşitliğin yasayla sağlanmasını ister. Tunus’ta 2018’de böyle bir tasarı
      önerildi; isteyene eski düzeni seçme hakkı da tanınacaktı. Nahda partisi tasarıya Kur’an’a aykırı
      bularak karşı çıktı.
    atiflar:
      - kaynak: "hrw-tunus-2018"
        yer: "6 Eylül 2018"
        url: "https://www.hrw.org/news/2018/09/06/tunisia-ennahda-rejects-inheritance-equality"
        alinti: "allowed people to opt out of the equality rule"
        alintiDili: "en"
  - baslik: "Aynı ayet, iki hesap: koca, anne, baba"
    katman: "derin"
    metin: >-
      Ayet, ölenin çocuğu yoksa anneye üçte bir verir. Peki yanında koca da varsa? Hz. Ömer, Zeyd b. Sâbit
      ve çoğunluk, önce kocanın yarısını ayırır, annenin üçte birini kalandan hesaplar. İbn Abbas ise üçte
      biri bütün maldan verir; gerekçesi ayetin sözüdür.

      Kurtubî çoğunluğun hesabını, baba annenin gerisine düşmediği için daha âdil bulur. İbn Kudâme ilginç
      bir itirafta bulunur: sahâbe bunun aksinde birleşmiş olmasaydı delil İbn Abbas’ın yanında olurdu.
    atiflar:
      - kaynak: "el-mugni"
        yer: "c. 6, s. 279"
        url: "https://shamela.ws/book/8463/2601"
        alinti: >-
          وَإِذَا كَانَ زَوْجٌ وَأَبَوَانِ، أُعْطِيَ الزَّوْجُ النِّصْفَ، وَالْأُمُّ ثُلُثَ مَا بَقِيَ، وَمَا بَقِيَ فَلِلْأَبِ
      - kaynak: "el-mugni"
        yer: "c. 6, s. 279"
        url: "https://shamela.ws/book/8463/2601"
        alinti: >-
          وَجَعَلَ ابْنُ عَبَّاسٍ ثُلُثَ الْمَالِ كُلَّهُ لِلْأُمِّ فِي الْمَسْأَلَتَيْنِ؛ لِأَنَّ اللَّهَ تَعَالَى فَرَضَ لَهَا الثُّلُثَ عِنْدَ عَدَمِ الْوَلَدِ وَالْإِخْوَةِ، وَلَيْسَ هَاهُنَا وَلَدٌ وَلَا إخْوَةٌ
      - kaynak: "el-mugni"
        yer: "c. 6, s. 279"
        url: "https://shamela.ws/book/8463/2601"
        alinti: "وَالْحُجَّةُ مَعَهُ لَوْلَا انْعِقَادُ الْإِجْمَاعِ مِنْ الصَّحَابَةِ عَلَى مُخَالَفَتِهِ"
      - kaynak: "kurtubi"
        yer: "c. 5, s. 57"
        url: "https://shamela.ws/book/20855/1727"
        alinti: >-
          وَكَانَ هَذَا أَعْدَلَ فِي الْقِسْمَةِ مِنْ أَنْ يُعْطِيَ الْأُمَّ مِنَ النِّصْفِ الْبَاقِي ثُلُثَ جَمِيعِ الْمَالِ، وَلِلْأَبِ مَا بَقِيَ وَهُوَ السُّدُسُ، فَفَضَّلَهَا عَلَيْهِ فَيَكُونُ لَهَا وَهِيَ مَفْضُولَةٌ فِي أَصْلِ الْمَوْرُوثِ أَكْثَرَ مِمَّا لِلْأَبِ وَهُوَ الْمُقَدَّمُ وَالْمُفَضَّلُ فِي الْأَصْلِ
  - baslik: "Bağış ve vasiyet"
    katman: "derin"
    metin: >-
      Miras ancak ölümle başlar. Hayattayken yapılan bağışta Din İşleri Yüksek Kurulu’na göre esas olan,
      çocuklara eşit davranmaktır; hastalık veya ihtiyaç gibi haklı bir sebep farklı davranmaya izin
      verebilir. İbn Kudâme ise bağışın da mirastaki gibi ikiye bir yapılmasını tercih eder; bunu mehir ve
      nafaka yüküyle açıklar.

      Mirasçıya ayrıca vasiyet yapılamayacağında ise görüş birliği aktarılır; öteki mirasçılar kabul
      ederse olur.
    hadisler: ["cocuklar-arasinda-adalet-buhari-2587"]
    atiflar:
      - kaynak: "diyk-miras-fetvalari"
        yer: "9 Nisan 2025 tarihli cevap"
        url: >-
          https://kurul.diyanet.gov.tr/tr/fetva/insanin-hayatta-iken-cocuklari-arasinda-ayrim-yaparak/0198bbcb-a2f2-7a05-9a91-4e49b07acb98
        alinti: "Anne ve babanın hayattayken çocuklarına mal bağışlamasında eşit davranması esastır"
        alintiDili: "tr"
      - kaynak: "el-mugni"
        yer: "c. 6, s. 53"
        url: "https://shamela.ws/book/8463/2375"
        alinti: >-
          فَالتَّسْوِيَةُ الْمُسْتَحَبَّةُ أَنْ يُقَسِّمَ بَيْنَهُمْ عَلَى حَسَبِ قِسْمَةِ اللَّهِ تَعَالَى الْمِيرَاثَ، فَيَجْعَلَ لِلذَّكَرِ مِثْلَ حَظِّ الْأُنْثَيَيْنِ
      - kaynak: "el-mugni"
        yer: "c. 6, s. 54"
        url: "https://shamela.ws/book/8463/2376"
        alinti: >-
          وَلِأَنَّ الذَّكَرَ أَحْوَجُ مِنْ الْأُنْثَى، مِنْ قِبَلِ أَنَّهُمَا إذَا تَزَوَّجَا جَمِيعًا فَالصَّدَاقُ وَالنَّفَقَةُ وَنَفَقَةُ الْأَوْلَادِ عَلَى الذَّكَرِ، وَالْأُنْثَى لَهَا ذَلِكَ
      - kaynak: "el-icma"
        yer: "s. 76"
        url: "https://shamela.ws/book/12445/75"
        alinti: "وأجمعوا على أنه لا وصية لوارث إلا أن يجيز ذلك"
  - baslik: "Eski kitaplardaki başka gerekçeler"
    katman: "derin"
    metin: >-
      Eski kitaplarda başka açıklamalar da vardır. Râzî, nafakanın yanında erkeğin yaratılışça ve akılca
      üstün olduğunu, kadının malı kötüye kullanacağını da sebep gösterir. Bunlar ayette geçmez;
      müfessirin kendi çağının kanaatleridir. Nafaka açıklaması bunlara muhtaç değildir. Aynı Râzî şunu da
      yazar: ayet, erkeğe “iki kat almak sana yeter, kadını büsbütün mahrum etmeye kalkma” demiş olur.
    atiflar:
      - kaynak: "razi"
        yer: "c. 9, s. 511"
        url: "https://shamela.ws/book/23635/1651"
        alinti: >-
          أَنَّ الرَّجُلَ أَكْمَلُ حَالًا مِنَ الْمَرْأَةِ فِي الْخِلْقَةِ وَفِي الْعَقْلِ وَفِي الْمَنَاصِبِ الدِّينِيَّةِ، مِثْلُ صَلَاحِيَّةِ الْقَضَاءِ وَالْإِمَامَةِ، وَأَيْضًا شَهَادَةُ الْمَرْأَةِ نِصْفُ شَهَادَةِ الرَّجُلِ، وَمَنْ كَانَ كَذَلِكَ وَجَبَ أَنْ يَكُونَ الْإِنْعَامُ عَلَيْهِ أَزَيْدَ
      - kaynak: "razi"
        yer: "c. 9, s. 512"
        url: "https://shamela.ws/book/23635/1652"
        alinti: >-
          كَفَى لِلذَّكَرِ أَنْ جَعَلَ نَصِيبَهُ ضِعْفَ نَصِيبِ الْأُنْثَى، فَلَا يَنْبَغِي لَهُ أَنْ يَطْمَعَ فِي جَعْلِ الْأُنْثَى مَحْرُومَةً عَنِ الْمِيرَاثِ بِالْكُلِّيَّةِ
  - baslik: "Türkiye’de yasa ne diyor?"
    katman: "derin"
    metin: >-
      Türk Medenî Kanunu’na göre çocuklar eşit mirasçıdır; sağ kalan eş, çocuklarla birlikteyse dörtte bir
      alır. Yani yasadaki paylar bu sayfada anlatılan dinî paylardan farklıdır. Din İşleri Yüksek Kurulu
      ise dinî hükmün erkek ve kız çocuklar arasında ikiye bir olduğunu belirtir. Somut bir miras için hem
      bir hukukçuya hem müftülüğe danışmak en doğrusudur.
    atiflar:
      - kaynak: "turk-medeni-kanunu"
        yer: "madde 495"
        url: "https://av-saimincekas.com/kanun/turk-medeni-kanunu/madde-495-tmk/"
        alinti: "Çocuklar eşit olarak mirasçıdırlar"
        alintiDili: "tr"
      - kaynak: "turk-medeni-kanunu"
        yer: "madde 499"
        url: "https://av-saimincekas.com/kanun/turk-medeni-kanunu/madde-499-tmk/"
        alinti: "Mirasbırakanın altsoyu ile birlikte mirasçı olursa, mirasın dörtte biri"
        alintiDili: "tr"
      - kaynak: "diyk-miras-fetvalari"
        yer: "12 Temmuz 2017 tarihli cevap"
        url: >-
          https://kurul.diyanet.gov.tr/tr/fetva/tasinmaz-mallar-miras-kaldiginda-kiz-ve-erkek-evlat-bunlari-esit-olarak-mi-paylasirlar-/0193c42d-92fa-7a76-480e-a4e08bc6dd97
        alinti: "erkek ile kız evlatlar mirası ikili birli paylaşırlar"
        alintiDili: "tr"
tefsirler:
  - mufessir: "İbn Kesîr (ö. h. 774) · Tefsîru’l-Kur’âni’l-azîm"
    ozet: >-
      Câhiliyede bütün mirasın erkeklere kaldığını, ayetin kadınla erkeği miras hakkının aslında
      eşitlediğini, miktarda ise ayırdığını söyler. Farkı erkeğin geçim yüküne bağlar.
    atiflar:
      - kaynak: "ibn-kesir"
        yer: "c. 2, s. 225"
        url: "https://shamela.ws/book/8473/1007"
        alinti: >-
          فإن أهل الجاهلية كانوا يجعلون جميع الميراث للذكور دون الإناث، فأمر الله تعالى بالتسوية بينهم في أصل الميراث، وفاوت بين الصنفين، فجعل للذكر مثل حظ الأنثيين؛ وذلك لاحتياج الرجل إلى مؤنة النفقة والكلفة ومعاناة التجارة والتكسب وتجشُّم المشقة
  - mufessir: "Fahreddin er-Râzî (ö. h. 606) · Mefâtîhu’l-gayb"
    ozet: >-
      Soruyu açıkça sorar: kadın daha güçsüzse payı daha çok, en azından eşit olması gerekmez miydi? İlk
      cevabı gider farkıdır; ardından bugün savunulması güç başka gerekçeler de ekler.
    atiflar:
      - kaynak: "razi"
        yer: "c. 9, s. 511"
        url: "https://shamela.ws/book/23635/1651"
        alinti: >-
          أن خروج الْمَرْأَةِ أَقَلُّ، لِأَنَّ زَوْجَهَا يُنْفِقُ عَلَيْهَا، وَخَرْجَ الرَّجُلِ أَكْثَرُ لِأَنَّهُ هُوَ الْمُنْفِقُ عَلَى زَوْجَتِهِ، ومن كان خروجه أَكْثَرَ فَهُوَ إِلَى الْمَالِ أَحْوَجُ
      - kaynak: "razi"
        yer: "c. 9, s. 511"
        url: "https://shamela.ws/book/23635/1651"
        alinti: >-
          أَنَّ الرَّجُلَ أَكْمَلُ حَالًا مِنَ الْمَرْأَةِ فِي الْخِلْقَةِ وَفِي الْعَقْلِ وَفِي الْمَنَاصِبِ الدِّينِيَّةِ، مِثْلُ صَلَاحِيَّةِ الْقَضَاءِ وَالْإِمَامَةِ، وَأَيْضًا شَهَادَةُ الْمَرْأَةِ نِصْفُ شَهَادَةِ الرَّجُلِ، وَمَنْ كَانَ كَذَلِكَ وَجَبَ أَنْ يَكُونَ الْإِنْعَامُ عَلَيْهِ أَزَيْدَ
  - mufessir: "Kurtubî (ö. h. 671) · el-Câmi‘ li-ahkâmi’l-Kur’ân"
    ozet: >-
      İniş sebebi rivayetlerini sıralar. Bir görüşe göre câhiliyede yalnız savaşanlar mirasçı olurdu; ayet
      küçüğün de büyüğün de payı olduğunu bildirdi.
    atiflar:
      - kaynak: "kurtubi"
        yer: "c. 5, s. 58"
        url: "https://shamela.ws/book/20855/1728"
        alinti: >-
          إِنَّ أَهْلَ الْجَاهِلِيَّةِ كَانُوا لَا يُوَرِّثُونَ إِلَّا مَنْ لَاقَى الْحُرُوبَ وَقَاتَلَ الْعَدُوَّ، فَنَزَلَتِ الْآيَةُ تَبْيِينًا أَنَّ لِكُلِّ صَغِيرٍ وَكَبِيرٍ حَظَّهُ
  - mufessir: "Elmalılı Muhammed Hamdi Yazır (ö. 1942) · Hak Dini Kur’an Dili"
    ozet: >-
      Bu sorunun kendi zamanında da zihinleri meşgul ettiğini yazar. Aile geçiminin erkeğe yüklendiğini,
      gelir ile giderin orantılı olması gerektiğini söyler.
    atiflar:
      - kaynak: "elmalili"
        yer: "s. 1302"
        url: "https://archive.org/download/Elmalili-Tefsiri/4-Nisa.pdf"
        alinti: "Zamanımız efkârını işgal eden bu suali müfessirîn ve fukaha mevzui bahs ederek"
        alintiDili: "tr"
      - kaynak: "elmalili"
        yer: "s. 1302"
        url: "https://archive.org/download/Elmalili-Tefsiri/4-Nisa.pdf"
        alinti: "aile hayatında infak mükellefiyyeti erkeğe tahmil olunmuştur"
        alintiDili: "tr"
gorusAyriligi:
  metin: >-
    Ayette sayıyla geçen paylarda dört mezhep birleşir. Ayrılık, ayetin açıkça söylemediği yerlerdedir.
    İkisi öne çıkar. Birincisi: paylar dağıtıldıktan sonra mal artar ve kalanı alacak erkek akraba
    bulunmazsa artan kime gider? Pay sahiplerine geri verilmesine red denir; eşler bunun dışında
    tutulur. İkincisi: koca, anne ve ana bir kardeşler malı bitirirse öz kardeşler onların üçte birine
    ortak olur mu?
  atiflar:
    - kaynak: "bidayetul-muctehid"
      yer: "c. 4, s. 136"
      url: "https://shamela.ws/book/21739/824"
      alinti: >-
        وَقَالَ جُلُّ الصَّحَابَةِ بِالرَّدِّ عَلَى ذَوِي الْفَرَائِضِ مَا عَدَا الزَّوْجَ وَالزَّوْجَةَ وَإِنْ كَانُوا اخْتَلَفُوا فِي كَيْفِيَّةِ ذَلِكَ، وَبِهِ قَالَ فُقَهَاءُ الْعِرَاقِ مِنَ الْكُوفِيِّينَ وَالْبَصْرِيِّينَ
    - kaynak: "bidayetul-muctehid"
      yer: "c. 4, s. 136"
      url: "https://shamela.ws/book/21739/824"
      alinti: >-
        فَكَانَ زَيْدٌ لَا يَقُولُ بِالرَّدِّ وَيَجْعَلُ الْفَاضِلَ فِي بَيْتِ الْمَالِ، وَبِهِ قَالَ مَالِكٌ، وَالشَّافِعِيُّ
    - kaynak: "bidayetul-muctehid"
      yer: "c. 4, s. 130"
      url: "https://shamela.ws/book/21739/818"
      alinti: "وَبِالتَّشْرِيكِ قَالَ مِنْ فُقَهَاءِ الْأَمْصَارِ مَالِكٌ، وَالشَّافِعِيُّ وَالثَّوْرِيُّ"
    - kaynak: "bidayetul-muctehid"
      yer: "c. 4, s. 130"
      url: "https://shamela.ws/book/21739/818"
      alinti: >-
        وَقَالَ بِهِ مِنْ فُقَهَاءِ الْأَمْصَارِ: أَبُو حَنِيفَةَ، وَابْنُ أَبِي لَيْلَى، وَأَحْمَدُ
mezhepler:
  - mezhep: "hanefi"
    gorus: >-
      Artan mal, eşler dışındaki pay sahiplerine oranla geri verilir. Öz kardeşler ana bir kardeşlerin
      payına ortak edilmez.
    atiflar:
      - kaynak: "el-mugni"
        yer: "c. 6, s. 295"
        url: "https://shamela.ws/book/8463/2617"
        alinti: >-
          فَإِنَّ الْفَاضِلَ عَنْ ذَوِي الْفُرُوضِ يُرَدُّ عَلَيْهِمْ عَلَى قَدْرِ فُرُوضِهِمْ، إلَّا الزَّوْجَ وَالزَّوْجَةَ
      - kaynak: "bidayetul-muctehid"
        yer: "c. 4, s. 130"
        url: "https://shamela.ws/book/21739/818"
        alinti: >-
          وَقَالَ بِهِ مِنْ فُقَهَاءِ الْأَمْصَارِ: أَبُو حَنِيفَةَ، وَابْنُ أَبِي لَيْلَى، وَأَحْمَدُ
  - mezhep: "maliki"
    gorus: >-
      Artan mal hazineye (beytülmâl) kalır. Öz kardeşler, ana bir kardeşlerin üçte birine ortak olur.
    atiflar:
      - kaynak: "bidayetul-muctehid"
        yer: "c. 4, s. 136"
        url: "https://shamela.ws/book/21739/824"
        alinti: >-
          فَكَانَ زَيْدٌ لَا يَقُولُ بِالرَّدِّ وَيَجْعَلُ الْفَاضِلَ فِي بَيْتِ الْمَالِ، وَبِهِ قَالَ مَالِكٌ، وَالشَّافِعِيُّ
      - kaynak: "bidayetul-muctehid"
        yer: "c. 4, s. 130"
        url: "https://shamela.ws/book/21739/818"
        alinti: "وَبِالتَّشْرِيكِ قَالَ مِنْ فُقَهَاءِ الْأَمْصَارِ مَالِكٌ، وَالشَّافِعِيُّ وَالثَّوْرِيُّ"
  - mezhep: "safii"
    gorus: >-
      Mezhebin aslında artan mal hazineye kalır. Nevevî, sonraki âlimlerin hazine düzgün işlemiyorsa eşler
      dışındaki pay sahiplerine geri verileceğine fetva verdiğini yazar. Öz kardeşler ortak edilir.
    atiflar:
      - kaynak: "minhacut-talibin"
        yer: "s. 180"
        url: "https://shamela.ws/book/12096/207"
        alinti: "وأفتى المتأخرون إذا لم ينتظم أمر بيت المال بالرد على أهل الفرض غير الزوجين"
      - kaynak: "bidayetul-muctehid"
        yer: "c. 4, s. 130"
        url: "https://shamela.ws/book/21739/818"
        alinti: "وَبِالتَّشْرِيكِ قَالَ مِنْ فُقَهَاءِ الْأَمْصَارِ مَالِكٌ، وَالشَّافِعِيُّ وَالثَّوْرِيُّ"
  - mezhep: "hanbeli"
    gorus: >-
      Artan mal pay sahiplerine geri verilir. Öz kardeşler ortak edilmez; belirli paylar malı bitirmişse
      onlara bir şey kalmaz.
    atiflar:
      - kaynak: "el-mugni"
        yer: "c. 6, s. 297"
        url: "https://shamela.ws/book/8463/2619"
        alinti: "وَمَا بَقِيَ يُرَدُّ عَلَيْهِنَّ عَلَى قَدْرِ سِهَامِهِنَّ"
      - kaynak: "el-mugni"
        yer: "c. 6, s. 280"
        url: "https://shamela.ws/book/8463/2602"
        alinti: >-
          فَذَهَبَ أَحْمَدُ - رَضِيَ اللَّهُ عَنْهُ - فِيهَا إلَى أَنَّ لِلزَّوْجِ النِّصْفَ، وَلِلْأُمِّ السُّدُسَ، وَلِلْإِخْوَةِ مِنْ الْأُمِّ الثُّلُثَ، وَسَقَطَ الْإِخْوَةُ مِنْ الْأَبَوَيْنِ؛ لِأَنَّهُمْ عَصَبَةٌ وَقَدْ تَمَّ الْمَالُ بِالْفُرُوضِ
---
