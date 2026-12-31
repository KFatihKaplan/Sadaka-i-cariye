---
# Bu içerik İNCELEMEDEDİR. Kaynaklarıyla karşılaştırılıp onaylanmadan "durum: onayli" yapılmamalıdır.
baslik: "Faiz neden haram?"
soru: "Faiz neden haram kılındı?"
bolum: "sorular"
durum: "incelemede"
sira: 2
kisaCevap: >-
  Kur'an ticareti helal, ribayı, yani vade karşılığı borca eklenen fazlalığı haram kılar. Ölçüsü iki
  yönlüdür: ne zulmet ne zulme uğra. Alacaklı anaparasını alır, darda kalana süre tanınır. Hz.
  Peygamber yasağı uygulamaya kendi amcasının alacağından başladı. Borçta baştan şart koşulan
  fazlalığın haram olduğunda icmâ vardır. Âlimlerin anlattığı hikmet: zayıfın sıkıntısı kazanca
  dönmesin, karşılıksız borç verme iyiliği yaşasın, para emek ve ticaretle çoğalsın.
gorsel:
  tur: "ozel"
  bilesen: "BorcSimulasyonu"
  ad: "Kaydıraçlı borç simülasyonu"
  veri:
    baslik: "Aynı borç, iki yol"
    aciklama: >-
      Kaydıraçları oynat: anaparaya her yıl fazlalık eklenirse borç nereye gider, eklenmezse nerede kalır?
    birim: "lira"
    faizliAd: "Faizli borç"
    faizsizAd: "Faizsiz borç"
    sinirlar:
      anapara:
        - 100
        - 100000
        - 100
      oran:
        - 0
        - 100
        - 1
      sure:
        - 1
        - 20
        - 1
      odeme:
        - 0
        - 100
        - 1
    senaryolar:
      - ad: "Hiç ödeyemezse"
        anapara: 10000
        oran: 30
        sure: 10
        odeme: 0
        not: "Ödenmeyen fazlalık borca katılır; ertesi yıl onun da fazlası işler."
      - ad: "Yalnız faizi ödeyebilirse"
        anapara: 10000
        oran: 30
        sure: 10
        odeme: 30
        not: "Her yıl öder ama anapara hiç azalmaz."
      - ad: "Faizsiz borç"
        anapara: 10000
        oran: 0
        sure: 10
        odeme: 10
        not: "Her ödeme borcu gerçekten azaltır."
      - ad: "Cahiliye örneği: 100, 200, 400"
        anapara: 100
        oran: 100
        sure: 2
        odeme: 0
        not: "Taberî’nin aktardığı örnek: ödeyemeyenin borcu her yıl ikiye katlanır."
    notlar:
      - "Bu bir hesap modelidir. Oranlar örnektir; bir bankanın veya ülkenin oranı değildir."
      - >-
        Varsayım: fazlalık yılda bir eklenir, ödenmeyen kısım borca katılır (bileşik hesap). Paranın değer
        kaybı (enflasyon) hesaba katılmaz; bu itiraz aşağıda ayrıca ele alınır.
    kaynaklar:
      - ad: "Cahiliye örneği: Taberî, Câmiu’l-beyân, c. 6, s. 50-51"
        url: "https://shamela.ws/book/7798/3888"
dayanaklar: ["ayet", "hadis", "icma", "kiyas"]
etiketler: ["faiz", "riba", "borç", "ticaret", "haram"]
terimler: ["riba", "nesie-ribasi", "fazlalik-ribasi", "karz-i-hasen", "illet", "bilesik-faiz"]
ilgili: ["icki-yasagi", "miras", "mezhepler"]
ayetler:
  - ref: "3:130"
    asama: "İlk yasak"
    ozet: "Ribayı kat kat yemeyi yasaklar."
    aciklama: >-
      O günün uygulaması şöyle anlatılır: Vade gelir, alacaklı “Öder misin, artırır mısın?” diye sorar;
      ödeyemeyenin 100 birimlik borcu ertesi yıl 200, sonraki yıl 400 olurdu. Elmalılı, önce bu ayetin,
      sonra Bakara'daki ayetlerin indiğini belirtir. Kurtubî'ye göre “kat kat” sözü bu tekrarlanan
      katlamayı anlatır ve yapılanın çirkinliğini göstermek için anılmıştır.
    aciklamaAtiflari:
      - kaynak: "taberi"
        yer: "c. 6, s. 50; c. 6, s. 51"
        url: "https://shamela.ws/book/7798/3888"
        alinti: >-
          إنما كان الرِّبا في الجاهليةِ فى التضعيفِ وفى السِّنِّ، يكونُ للرجلِ فضلُ دَيْنٍ، فيَأتيه إذا حلَّ الأجلُ، فيقولُ له: [تَقْضِى أو تُرْبى]؟ فإن كان عندَه شيءٌ يَقْضيه قضَى، وإلا حوَّله إلى السِّنِّ التي فوقَ ذلك، إن كانت ابنةَ مَخاضٍ جَعَلها ابنةَ لبونٍ فى السنةِ الثانيةِ، ثم حِقَّةً، ثم جَذَعةً، ثم رَبَاعِيًا، ثم هكذا إلى فوقَ. وفى العَيْنِ، يأتيه، فإن لم يكنْ عندَه أضعَفه فى العامِ القابلِ، فإن لم يكنْ عندَه أضعَفه أيضًا، تكونُ مائةٌ فيجعلُها إلى قابلٍ مائتين، فإن لم يكنْ عندَه جعَلها أربعَمائةٍ، يُضعِفُها له كلَّ سنةٍ، أو يَقْضيه
      - kaynak: "elmalili"
        yer: "s. 955"
        url: "https://archive.org/download/Elmalili-Tefsiri/2-Bakara.pdf"
        alinti: "ba'dehü bu âyetler nâzil oldu. Bu bize gösterir ki ribanın ref'i bir gayei tekâmüldür."
        alintiDili: "tr"
      - kaynak: "kurtubi"
        yer: "c. 4, s. 202"
        url: "https://shamela.ws/book/20855/1545"
        alinti: >-
          إِشَارَةٌ إِلَى تَكْرَارِ التَّضْعِيفِ عَامًا بَعْدَ عَامٍ كَمَا كَانُوا يَصْنَعُونَ، فَدَلَّتْ هَذِهِ الْعِبَارَةُ الْمُؤَكَّدَةُ عَلَى شُنْعَةِ فِعْلِهِمْ وَقُبْحِهِ، وَلِذَلِكَ ذُكِرَتْ حَالَةُ التَّضْعِيفِ خَاصَّةً
  - ref: "2:275-276"
    asama: "Kesin hüküm"
    ozet: "Alışverişi helal, ribayı haram kılar."
    aciklama: >-
      Ribayı savunanlar onu alışverişe benzetiyordu: fiyatı baştan yüksek tutmakla vade dolunca borcu
      artırmak arasında fark görmüyorlardı. Ayet bu eşitlemeyi reddeder. Taberî farkı şöyle açıklar: helal
      olan, alım satımdaki kârdır; haram olan, vadeyi uzatmanın karşılığında alınan fazlalıktır. Ardından
      gelen ayet, ribanın eksiltileceğini, sadakanın artırılacağını bildirir. Kurtubî, bu eksiltmeyi
      dünyada bereketin gitmesi diye açıklar; ahiretle ilgili olduğu görüşünü de aktarır.
    aciklamaAtiflari:
      - kaynak: "taberi"
        yer: "c. 5, s. 43"
        url: "https://shamela.ws/book/7798/3160"
        alinti: >-
          وذلك أنّ الذين كانوا يأكلونَ الرِّبا مِن أَهلِ الجاهليةِ، كان إذا حَلَّ مالُ أحدِهم على غَريمهِ يقولُ الغريمُ لصاحبِ الحقِّ: زِدْنى في الأجلِ وأزيدَك في مالِكَ. فكان يُقالُ لهُما إذا فَعلَا ذلك: هذا ربًا لا يَحِلُّ. فإذا قِيلَ لهما ذلك قالَا: سواءٌ علينا زِدْنا في أوَّل البيع أو عندَ مِحلِّ المالِ. فكذَّبَهم اللهُ في قِيلِهم
      - kaynak: "taberi"
        yer: "c. 5, s. 43"
        url: "https://shamela.ws/book/7798/3160"
        alinti: >-
          الأرْباحَ في التجارةِ والشراءِ والبيعِ، ﴿وَحَرَّمَ الرِّبَا﴾، يَعنى الزِّيادَةَ التي يُزادُها ربُّ المالِ بسببِ زيادَتِه غريمَه في الأجلِ وتأخيرِه دَيْنَه عليه
      - kaynak: "kurtubi"
        yer: "c. 3, s. 362"
        url: "https://shamela.ws/book/20855/1270"
        alinti: >-
          يَعْنِي فِي الدُّنْيَا أَيْ يُذْهِبُ بَرَكَتَهُ وَإِنْ كَانَ كَثِيرًا. رَوَى ابْنُ مَسْعُودٍ عَنِ النَّبِيِّ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ أَنَّهُ قَالَ:" إِنَّ الرِّبَا وَإِنْ كَثُرَ فَعَاقِبَتُهُ إِلَى قُلٍّ". وَقِيلَ:" يَمْحَقُ اللَّهُ الرِّبا" يَعْنِي فِي الْآخِرَةِ
  - ref: "2:278-280"
    asama: "Kapanış"
    ozet: "Kalan ribayı bırakmayı emreder; anaparayı korur, darda kalana süre ister."
    aciklama: >-
      Geçmişten kalan riba alacakları da silinir; alacaklının hakkı yalnız anaparasıdır. İbn Kesîr ölçüyü
      iki yönlü okur: fazlasını alarak zulmetmezsiniz, anaparanız eksiltilerek zulme de uğramazsınız. Yani
      ayet borcu değil, borcun üstüne eklenen fazlalığı siler. Borçlu dardaysa, Kurtubî'nin belirttiği
      gibi, çözüm borcu artırmak değil, eli genişleyene kadar beklemektir.
    aciklamaAtiflari:
      - kaynak: "taberi"
        yer: "c. 5, s. 49"
        url: "https://shamela.ws/book/7798/3166"
        alinti: >-
          اترُكوا طلبَ ما بقِىَ لكم مِن فَضْلٍ على رءوسِ أموالِكم التي كانتْ لكم قبلَ أن تُرْبُوا عليها
      - kaynak: "ibn-kesir"
        yer: "c. 1, s. 717"
        url: "https://shamela.ws/book/8473/766"
        alinti: >-
          أي: بأخذ الزيادة (وَلا تُظْلَمُونَ) أي: بوضع رؤوس الأموال أيضا، بل لكم ما بذلتم من غير زيادة عليه ولا نقص منه
      - kaynak: "kurtubi"
        yer: "c. 3, s. 356"
        url: "https://shamela.ws/book/20855/1264"
        alinti: >-
          أَيْ إِنَّمَا الزِّيَادَةُ عِنْدَ حُلُولِ الْأَجَلِ آخِرًا كَمَثَلِ أَصْلِ الثَّمَنِ فِي أَوَّلِ الْعَقْدِ، وَذَلِكَ أَنَّ الْعَرَبَ كَانَتْ لَا تَعْرِفُ رِبًا إِلَّا ذَلِكَ، فَكَانَتْ إِذَا حَلَّ دَيْنُهَا قَالَتْ لِلْغَرِيمِ: إِمَّا أَنْ تَقْضِيَ وَإِمَّا أَنْ تُرْبِيَ، أَيْ تَزِيدُ فِي الدَّيْنِ. فَحَرَّمَ اللَّهُ سُبْحَانَهُ ذَلِكَ وَرَدَّ عَلَيْهِمْ قَوْلَهُمْ بِقَوْلِهِ الْحَقِّ:" وَأَحَلَّ اللَّهُ الْبَيْعَ وَحَرَّمَ الرِّبا" وَأَوْضَحَ أَنَّ الْأَجَلَ إِذَا حَلَّ وَلَمْ يَكُنْ عِنْدَهُ مَا يُؤَدِّي أُنْظِرَ إِلَى الْمَيْسَرَةِ
    inisOlayi:
      metin: >-
        Sakîf kabilesinden Amr b. Umeyr oğulları, Mekke'nin fethinden sonra Mugīre oğullarından cahiliye
        döneminden kalan riba alacaklarını istedi. Mugīre oğulları “İslam'da riba ödemeyiz” dedi. Mekke
        valisi Attâb b. Esîd durumu Hz. Peygamber'e yazdı ve ayetlerin bunun üzerine indiği rivayet edildi.
      not: >-
        Taberî bu olayı İbn Cüreyc'in sözü olarak verir, sahabi adı geçmez. İbn Kesîr aynı olayı Zeyd b.
        Eslem, Mukâtil b. Hayyân ve Süddî'den de nakleder. Sıhhat hükmü veren bir kaynağa ulaşamadık.
      atiflar:
        - kaynak: "taberi"
          yer: "c. 5, s. 50"
          url: "https://shamela.ws/book/7798/3167"
          alinti: >-
            كانت ثَقيفٌ قد صالَحَتِ النبيَّ ﷺ على أنّ ما لهم مِن ربًا على الناسِ [فهو لهم]، وما كان للناسِ عليهم من ربًا فهو مَوْضوعٌ، فلمَّا كان الفتحُ، استعمَلَ عَتَّابَ بنَ أَسِيدٍ على مكةَ، وكانت بنو عَمرِو بن عُميرِ بن عَوْفٍ يأخذون الرِّبَا مِن بنى المغيرةِ، وكانت بنو المغيرةِ يُرْبُون لهم في الجاهليةِ، فجاء الإسلامُ ولهم عليهم مالٌ كثيرٌ، فأتاهم بنو عَمرٍو يطلُبون رِبَاهم، فأبَى بنو المغيرةِ أنْ يُعطُوهم في الإسلامِ، ورَفَعوا ذلك إلى عَتَّابِ بن أَسِيدٍ، فَكَتَب عتَّابٌ إلى رسولِ اللهِ ﷺ، فنزلَتْ: ﴿يَاأَيُّهَا الَّذِينَ آمَنُوا اتَّقُوا اللَّهَ وَذَرُوا مَا بَقِيَ مِنَ الرِّبَا إِنْ كُنْتُمْ مُؤْمِنِينَ فَإِنْ لَمْ تَفْعَلُوا فَأْذَنُوا بِحَرْبٍ مِنَ اللَّهِ وَرَسُولِهِ﴾
        - kaynak: "ibn-kesir"
          yer: "c. 1, s. 716"
          url: "https://shamela.ws/book/8473/765"
          alinti: >-
            وقد ذكر زيد بن أسلم، وابن جُرَيج، ومقاتل بن حيان، والسدي: أن هذا السياق نزل في بني عمرو بن عمير من ثقيف، وبني المغيرة من بني مخزوم، كان بينهم ربا في الجاهلية، فلما جاء الإسلام ودخلوا فيه، طلبت ثقيف أن تأخذه منهم، فتشاوروا وقالت بنو المغيرة: لا نؤدي الربا في الإسلام فكتب في ذلك عتاب بن أسيد نائب مكة إلى رسول الله ﷺ، فنزلت هذه الآية
hukumAdimlari:
  - dayanak: "ayet"
    metin: >-
      Yasak açık ve doğrudandır: Bakara 275 haram kılındığını bildirir, 278 kalan ribayı bırakmayı
      emreder, 279 vazgeçmeyene savaş ilanından söz eder. Kurtubî bu ayetin ribanın büyük günahlardan
      olduğunu gösterdiğini ve bunda görüş ayrılığı bulunmadığını söyler.
    atiflar:
      - kaynak: "kurtubi"
        yer: "c. 3, s. 364"
        url: "https://shamela.ws/book/20855/1272"
        alinti: >-
          دَلَّتْ هَذِهِ الْآيَةُ عَلَى أَنَّ أَكْلَ الرِّبَا وَالْعَمَلَ بِهِ مِنَ الْكَبَائِرِ، وَلَا خِلَافَ فِي ذلك
  - dayanak: "ayet"
    metin: >-
      Ayetin ilk hedefi, vade karşılığı alınan fazlalıktır. Cessâs bunu “şart koşulan fazlalıkla verilen
      vadeli borç” diye tanımlar: fazlalık, vadenin bedeliydi ve Allah vade için bedel almayı yasakladı.
      Râzî'nin tarifi bugünküne daha da yakındır: borç verenler her ay belli bir miktar alır, anapara
      olduğu gibi kalırdı.
    atiflar:
      - kaynak: "cessas"
        yer: "c. 1, s. 566"
        url: "https://shamela.ws/book/7370/719"
        alinti: >-
          أَنَّهُ مَعْلُومٌ أَنَّ رِبَا الْجَاهِلِيَّةِ إنَّمَا كَانَ قَرْضًا مُؤَجَّلًا بِزِيَادَةٍ مَشْرُوطَةٍ، فَكَانَتْ الزِّيَادَةُ بَدَلًا مِنْ الْأَجَلِ، فَأَبْطَلَهُ اللَّهُ تَعَالَى وَحَرَّمَهُ وَقَالَ: {وَإِنْ تُبْتُمْ فَلَكُمْ رُؤُوسُ أَمْوَالِكُمْ} وَقَالَ تَعَالَى: {وَذَرُوا مَا بَقِيَ مِنَ الرِّبا} حَظَرَ أَنْ يُؤْخَذَ لِلْأَجَلِ عِوَضٌ
      - kaynak: "razi"
        yer: "c. 7, s. 72"
        url: "https://shamela.ws/book/23635/1219"
        alinti: >-
          أَمَّا رِبَا النَّسِيئَةِ فَهُوَ الْأَمْرُ الَّذِي كَانَ مَشْهُورًا مُتَعَارَفًا فِي الْجَاهِلِيَّةِ، وَذَلِكَ أَنَّهُمْ كَانُوا يَدْفَعُونَ الْمَالَ عَلَى أَنْ يَأْخُذُوا كُلَّ شَهْرٍ قَدْرًا مُعَيَّنًا، وَيَكُونُ رَأْسُ الْمَالِ بَاقِيًا، ثُمَّ إِذَا حَلَّ الدَّيْنُ طَالَبُوا الْمَدْيُونَ بِرَأْسِ الْمَالِ، فَإِنْ تَعَذَّرَ عَلَيْهِ الْأَدَاءُ زَادُوا فِي الْحَقِّ وَالْأَجَلِ، فَهَذَا هُوَ الرِّبَا الَّذِي كَانُوا فِي الْجَاهِلِيَّةِ يَتَعَامَلُونَ بِهِ
  - dayanak: "hadis"
    metin: >-
      Hz. Peygamber Vedâ hutbesinde cahiliye ribasını kaldırdığını ilan etti ve işe kendi ailesinden,
      amcası Abbas'ın alacağından başladı.
    hadisler: ["cahiliye-ribasi-kaldirildi-muslim-1218"]
    atiflar: []
  - dayanak: "hadis"
    metin: >-
      Sorumluluk yalnız alana ait değildir: ribayı yiyen, yediren, yazan ve şahitlik eden birlikte anılır.
    hadisler: ["riba-yiyene-lanet-muslim-1598"]
    atiflar: []
  - dayanak: "icma"
    metin: >-
      Baştan şart koşulan fazlalık: İbnü'l-Münzir, borç verirken fazlalık veya hediye şart koşulursa
      alınan fazlanın riba olduğunda icmâ bulunduğunu nakleder. Şart koşulmadan borçlunun gönüllü olarak
      daha iyisini vermesi ise ayrı tutulur; İbn Kudâme, Hz. Peygamber'in ödünç aldığı devenin yerine daha
      iyisini verdiğini hatırlatır.
    atiflar:
      - kaynak: "el-mugni"
        yer: "c. 4, s. 240"
        url: "https://shamela.ws/book/8463/1703"
        alinti: >-
          وَكُلُّ قَرْضٍ شَرَطَ فِيهِ أَنْ يَزِيدَهُ، فَهُوَ حَرَامٌ، بِغَيْرِ خِلَافٍ. قَالَ ابْنُ الْمُنْذِرِ: أَجْمَعُوا عَلَى أَنَّ الْمُسَلِّفَ إذَا شَرَطَ عَلَى الْمُسْتَسْلِفِ زِيَادَةً أَوْ هَدِيَّةً، فَأَسْلَفَ عَلَى ذَلِكَ، أَنَّ أَخْذَ الزِّيَادَةِ عَلَى ذَلِكَ رَبًّا. وَقَدْ رُوِيَ عَنْ أُبَيِّ بْنِ كَعْبٍ، وَابْنِ عَبَّاسٍ، وَابْنِ مَسْعُودٍ، أَنَّهُمْ نَهَوْا عَنْ قَرْضٍ جَرَّ مَنْفَعَةً. وَلِأَنَّهُ عَقْدُ إرْفَاقٍ وَقُرْبَةٍ، فَإِذَا شَرَطَ فِيهِ الزِّيَادَةَ أَخْرَجَهُ عَنْ مَوْضُوعِهِ
      - kaynak: "el-icma"
        yer: "s. 99"
        url: "https://shamela.ws/book/12445/99"
        alinti: >-
          وأجمعوا على أن السلف إذا شرط عُشْر السلف هدية أو زيادة، فأسلفه على ذلك، أن أخذه الزيادة ربا
      - kaynak: "el-mugni"
        yer: "c. 4, s. 242"
        url: "https://shamela.ws/book/8463/1705"
        alinti: >-
          أَنَّ النَّبِيَّ - صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ - اسْتَسْلَفَ بَكْرًا، فَرَدَّ خَيْرًا مِنْهُ. وَقَالَ: «خَيْرُكُمْ أَحْسَنُكُمْ قَضَاءً
  - dayanak: "hadis"
    metin: >-
      Hadis, yasağı bazı takaslara da genişletir: altın, gümüş, buğday, arpa, hurma ve tuz kendi cinsiyle
      ancak eşit ve peşin değiştirilir. Bilâl'in iki ölçek kalitesiz hurmayı bir ölçek iyi hurmayla
      değişmesi de “ribanın ta kendisi” sayılmıştır.
    hadisler: ["alti-mal-muslim-1587", "bilal-hurma-muslim-1594"]
    atiflar: []
  - dayanak: "kiyas"
    metin: >-
      Borçta şart koşulan fazlalığın haramlığı kıyasa bağlı değildir. Uluslararası İslam Fıkıh Akademisi
      1985'te, vadesi gelen borca eklenen fazlalığı da baştan kararlaştırılan faizi de riba saymıştır.
      Kıyas, takas yasağının bu altı malın dışında hangi mallara uzanacağını belirler; mezhepler burada
      ayrılır, ayrıntısı Derin katmanındadır.
    atiflar:
      - kaynak: "iifa"
        yer: "Karar no. 10 (10/2), Cidde, 1985"
        url: "https://iifa-aifi.org/en/32234.html"
        alinti: >-
          the increase (or interest) on loan at the inception of its agreement are both forms of usury, which
          are therefore prohibited in Shariah.
        alintiDili: "en"
hikmetler:
  - baslik: "Zayıfın sıkıntısı kazanca dönmesin"
    metin: "Râzî, ribanın haram kılınma sebepleri arasında şunu anar: çoğunlukla borç veren zengin, borç alan fakirdir; ribaya izin vermek, zengine zayıftan fazladan mal alma imkânı tanımaktır. Elmalılı aynı döngüyü toplum ölçeğinde görür: riba sürdükçe servetler belli ellerde toplanmaktan kurtulmaz, fakirlik azalmaz.\n\nRiskin kimde kaldığını da Elmalılı gösterir: borçlu kazanabilirse faizciye verir, kazanamazsa mahvolur. Risk borçlunun üstündedir."
    atiflar:
      - kaynak: "razi"
        yer: "c. 7, s. 74"
        url: "https://shamela.ws/book/23635/1221"
        alinti: >-
          أَنَّ الْغَالِبَ أَنَّ الْمُقْرِضَ يَكُونُ غَنِيًّا، وَالْمُسْتَقْرِضَ يَكُونُ فَقِيرًا، فَالْقَوْلُ بِتَجْوِيزِ عَقْدِ الرِّبَا تَمْكِينٌ لِلْغَنِيِّ مِنْ أَنْ يَأْخُذَ مِنَ الفقير الضعيف ما لا زَائِدًا، وَذَلِكَ غَيْرُ جَائِزٍ بِرَحْمَةِ الرَّحِيمِ
      - kaynak: "elmalili"
        yer: "s. 955"
        url: "https://archive.org/download/Elmalili-Tefsiri/2-Bakara.pdf"
        alinti: "Fakat riba devam ettikçe de servetler inhisardan kurtulmıyacak, fakr azalmayacaktır."
        alintiDili: "tr"
      - kaynak: "elmalili"
        yer: "s. 959"
        url: "https://archive.org/download/Elmalili-Tefsiri/2-Bakara.pdf"
        alinti: >-
          O zavallı fakir de belki kazanırım ümidile alır, kazanabilirse faızciye verir, kazanamazsa mahvolur
          gider.
        alintiDili: "tr"
  - baslik: "Bugünün verisi ne diyor?"
    metin: "Mian, Straub ve Sufi, ABD vergi kayıtlarını izleyerek 1980'lerden beri en zengin %1'in tasarrufunun hızla arttığını ve bu birikimin 2008 öncesinde orta sınıfın artan borçlanmasının büyük bölümünü finanse ettiğini gösterir. Aynı yazarların modeline göre büyük borç yükleri toplam talebi düşürür ve ekonomiyi bir “borç tuzağına” sokabilir.\n\nBu bulgular “zengin borç verir, geri kalan borçlanır” örüntüsünü destekler. Râzî de yüzyıllar önce borç verenin çoğunlukla zengin, borç alanın fakir olduğunu yazmıştı."
    atiflar:
      - kaynak: "mian-straub-sufi-saving-glut"
        yer: "özet"
        url: "https://www.nber.org/papers/w26941"
        alinti: >-
          this glut financed much of the rise in middle-class borrowing before 2008 and the expansion of
          federal debt thereafter.
        alintiDili: "en"
      - kaynak: "mian-straub-sufi-indebted-demand"
        yer: "s. 2243 (özet)"
        url: "https://econpapers.repec.org/RePEc:oup:qjecon:v:136:y:2021:i:4:p:2243-2307."
        alinti: "large debt burdens lower aggregate demand"
        alintiDili: "en"
      - kaynak: "razi"
        yer: "c. 7, s. 74"
        url: "https://shamela.ws/book/23635/1221"
        alinti: >-
          أَنَّ الْغَالِبَ أَنَّ الْمُقْرِضَ يَكُونُ غَنِيًّا، وَالْمُسْتَقْرِضَ يَكُونُ فَقِيرًا، فَالْقَوْلُ بِتَجْوِيزِ عَقْدِ الرِّبَا تَمْكِينٌ لِلْغَنِيِّ مِنْ أَنْ يَأْخُذَ مِنَ الفقير الضعيف ما لا زَائِدًا، وَذَلِكَ غَيْرُ جَائِزٍ بِرَحْمَةِ الرَّحِيمِ
  - baslik: "İyilik kapısı açık kalsın"
    metin: >-
      Ca'fer es-Sâdık'a nispet edilen söz kısadır: Allah ribayı, insanlar birbirine borç versin diye haram
      kıldı. Râzî de ribaya izin verilseydi yardımlaşmanın ve karşılıksız borcun kesileceğini söyler.
    atiflar:
      - kaynak: "kurtubi"
        yer: "c. 3, s. 359"
        url: "https://shamela.ws/book/20855/1267"
        alinti: >-
          قَالَ جَعْفَرُ بْنُ مُحَمَّدٍ الصَّادِقُ رَحِمَهُمَا اللَّهُ: حَرَّمَ اللَّهُ الرِّبَا لِيَتَقَارَضَ النَّاسُ […] وَقَالَ بَعْضُ النَّاسِ: حَرَّمَهُ اللَّهُ لِأَنَّهُ مَتْلَفَةٌ لِلْأَمْوَالِ مَهْلَكَةٌ لِلنَّاسِ
      - kaynak: "razi"
        yer: "c. 7, s. 74"
        url: "https://shamela.ws/book/23635/1221"
        alinti: >-
          أَنَّهُ يُفْضِي إِلَى انْقِطَاعِ الْمَعْرُوفِ بَيْنَ النَّاسِ مِنَ الْقَرْضِ، لِأَنَّ الرِّبَا إِذَا طَابَتِ النُّفُوسُ بِقَرْضِ الدِّرْهَمِ وَاسْتِرْجَاعِ مِثْلِهِ، وَلَوْ حَلَّ الرِّبَا لَكَانَتْ حَاجَةُ الْمُحْتَاجِ تَحْمِلُهُ عَلَى أَخْذِ الدِّرْهَمِ بِدِرْهَمَيْنِ، فَيُفْضِي ذَلِكَ إِلَى انْقِطَاعِ الْمُوَاسَاةِ وَالْمَعْرُوفِ وَالْإِحْسَانِ
  - baslik: "Para, emek ve ticaretle çoğalsın"
    metin: >-
      Râzî'nin aktardığı bir görüşe göre riba, para sahibini ticaret, zanaat ve üretimin zahmetinden
      uzaklaştırır; oysa dünyanın düzeni bunlarla yürür. İbn Rüşd ise amacı adalette bulur: ribadaki büyük
      aldanmayı önlemek ve alışverişte denkliğe yaklaşmak.
    atiflar:
      - kaynak: "razi"
        yer: "c. 7, s. 74"
        url: "https://shamela.ws/book/23635/1221"
        alinti: >-
          اللَّهُ تَعَالَى إِنَّمَا حَرَّمَ الرِّبَا مِنْ حَيْثُ إِنَّهُ يَمْنَعُ النَّاسَ عَنِ الِاشْتِغَالِ بِالْمَكَاسِبِ، وَذَلِكَ لِأَنَّ صَاحِبَ الدِّرْهَمِ إِذَا تَمَكَّنَ بِوَاسِطَةِ عَقْدِ الرِّبَا مِنْ تَحْصِيلِ الدِّرْهَمِ الزَّائِدِ نَقْدًا كَانَ أَوْ نَسِيئَةً خَفَّ عَلَيْهِ اكْتِسَابُ وَجْهِ الْمَعِيشَةِ، فَلَا يَكَادُ يَتَحَمَّلُ مَشَقَّةَ الْكَسْبِ وَالتِّجَارَةِ وَالصِّنَاعَاتِ الشَّاقَّةِ، وَذَلِكَ يُفْضِي إِلَى انْقِطَاعِ مَنَافِعِ الْخَلْقِ، وَمِنَ الْمَعْلُومِ أَنَّ مَصَالِحَ الْعَالَمِ لَا تَنْتَظِمُ إِلَّا بِالتِّجَارَاتِ وَالْحِرَفِ وَالصِّنَاعَاتِ وَالْعِمَارَاتِ
      - kaynak: "bidayetul-muctehid"
        yer: "c. 3, s. 151"
        url: "https://shamela.ws/book/21739/608"
        alinti: >-
          أَنَّهُ يَظْهَرُ مِنَ الشَّرْعِ أَنَّ الْمَقْصُودَ بِتَحْرِيمِ الرِّبَا إِنَّمَا هُوَ لِمَكَانِ الْغَبْنِ الْكَثِيرِ الَّذِي فِيهِ، وَأَنَّ الْعَدْلَ فِي الْمُعَامَلَاتِ إِنَّمَا هُوَ مُقَارَبَةُ التَّسَاوِي
itirazlar:
  - itiraz: >-
      Paramı sana bir yıl verirsem o yıl onunla kazanabileceğimden vazgeçerim, geri alamama riskini de
      taşırım. Evimin kirasını alabiliyorsam paramın kirasını neden alamayayım? Üstelik iki taraf da razı.
      İktisatçılar da böyle yasakları çoğu kez verimsiz bulur.
    cevap: "Fark garantidedir. Râzî bu itirazı yaklaşık sekiz yüz yıl önce çok benzer biçimde kurar ve cevaplar: borç verenin kaçırdığı kazanç bir ihtimaldir, olabilir de olmayabilir de; borçludan alınan fazlalık ise kesindir. Elmalılı da benzerini söyler: alınan elle tutulur, karşılığı sayılan şey ise “şöyle olabilirdi” denen bir hayaldir.\n\nYani paranın kazanması değil, kazancın yalnız bir tarafa garanti edilmesi yasaklanır. Kazanca ortak olmak isteyen zarar ihtimaline de ortak olur. Rıza da tek başına yetmez; dara düşen, istemediği şarta da razı olur. Kira ise farklıdır: kiradaki ev sahibinin malı olarak kalır, hasarını da o yüklenir; borç verilen para borçlunun malı olur ve kaybı ona yazılır [KAYNAK GEREKLİ].\n\nİktisat içinde de tek ses yoktur: El-Gamal, Glaeser ve Scheinkman'ın eski faiz yasaklarını yoksul toplumlarda bir tür sosyal sigorta olarak açıkladığını aktarır. İnanan için son dayanak nastır; Râzî'nin dediği gibi, gerekçesini tam bilmesek de hüküm sabittir. Cevabın sınırı: vazgeçilen fırsat gerçek bir maliyettir; bu cevap beklemenin hiçbir iktisadi değeri olmadığını söylemez."
    atiflar:
      - kaynak: "el-gamal-islamic-finance"
        yer: "s. 9"
        url: "https://assets.cambridge.org/97805218/64145/excerpt/9780521864145_excerpt.pdf"
        alinti: >-
          economists and economically oriented lawyers often view these laws as inefficient and anomalous.
        alintiDili: "en"
      - kaynak: "razi"
        yer: "c. 7, s. 74"
        url: "https://shamela.ws/book/23635/1221"
        alinti: >-
          لِمَ لَا يَجُوزُ أَنْ يَكُونَ لِبَقَاءِ رَأْسِ الْمَالِ فِي يَدِهِ مُدَّةً مَدِيدَةً عِوَضًا عَنِ الدِّرْهَمِ الزَّائِدِ، وَذَلِكَ لِأَنَّ رَأْسَ الْمَالِ لَوْ بَقِيَ فِي يَدِهِ هَذِهِ الْمُدَّةَ لَكَانَ يُمْكِنُ الْمَالِكُ أَنْ يَتَّجِرَ فِيهِ وَيَسْتَفِيدَ بِسَبَبِ تِلْكَ التِّجَارَةِ رِبْحًا فَلَمَّا تَرَكَهُ فِي يَدِ الْمَدْيُونِ وَانْتَفَعَ بِهِ الْمَدْيُونُ لَمْ يَبْعُدْ أَنْ يَدْفَعَ إِلَى رَبِّ الْمَالِ ذَلِكَ الدِّرْهَمَ الزَّائِدَ عِوَضًا عَنِ انْتِفَاعِهِ بِمَالِهِ. قُلْنَا: إِنَّ هَذَا الِانْتِفَاعَ الَّذِي ذَكَرْتُمْ أَمْرٌ مَوْهُومٌ قَدْ يَحْصُلُ وَقَدْ لَا يَحْصُلُ، وَأَخْذُ الدِّرْهَمِ الزَّائِدِ أَمْرٌ مُتَيَقَّنٌ، فَتَفْوِيتُ الْمُتَيَقَّنِ لِأَجْلِ الْأَمْرِ الْمَوْهُومِ لَا يَنْفَكُّ عَنْ نَوْعِ ضَرَرٍ
      - kaynak: "elmalili"
        yer: "s. 958"
        url: "https://archive.org/download/Elmalili-Tefsiri/2-Bakara.pdf"
        alinti: >-
          Alınan fazı görünür, bilinir, muayyen bir mal, onun bedeli farzedilen şey ise ne görülür, ne
          tutulur, ne bilinir, ne hisde mevcuddur, ne akılda, ancak şöyle olabilirdi diye karanlık namütenahi
          farazıyat içinde dolaşan bir kuvve, bir hayaldır.
        alintiDili: "tr"
      - kaynak: "el-gamal-islamic-finance"
        yer: "s. 10"
        url: "https://assets.cambridge.org/97805218/64145/excerpt/9780521864145_excerpt.pdf"
        alinti: >-
          In societies with pervasive poverty, the cooperative charitable lending rule provides transfers from
          fortunate individuals born with wealth to those less fortunate.
        alintiDili: "en"
      - kaynak: "razi"
        yer: "c. 7, s. 74"
        url: "https://shamela.ws/book/23635/1221"
        alinti: >-
          أَنَّ حُرْمَةَ الرِّبَا قَدْ ثَبَتَتْ بِالنَّصِّ، وَلَا يَجِبُ أَنْ يَكُونَ حِكَمُ جَمِيعِ التَّكَالِيفِ مَعْلُومَةً لِلْخَلْقِ، فَوَجَبَ الْقَطْعُ بِحُرْمَةِ عَقْدِ الرِّبَا، وَإِنْ كُنَّا لَا نَعْلَمُ الْوَجْهَ فِيهِ
  - itiraz: >-
      Enflasyon varken verdiğim parayı aynı rakamla geri almak beni zarara sokar. Bu durumda zulme uğrayan
      alacaklı olmuyor mu? Ayet bunu da yasaklamıyor mu?
    cevap: "Ayet alacaklıyı da korur: İbn Kesîr'in açıklamasıyla, anaparası eksiltilerek zulme uğratılmaz. Enflasyona karşı bir yol da vardır: Uluslararası İslam Fıkıh Akademisi'ne göre enflasyon bekleniyorsa borç baştan altın, gümüş veya daha istikrarlı bir para cinsinden verilebilir. Böylece alacaklı, faize başvurmadan korunur.\n\nPara borcu verildikten sonra ise akademiye göre aynı para cinsinden ve aynı miktarda ödenir; fiyat endeksine bağlanamaz. Varelci'nin taramasına göre mezheplerdeki temel görüş de enflasyon farkını kabul etmez; borç kurulduktan sonra ortaya çıkan enflasyon için farkın istenebileceğini söyleyen görüşler de vardır. İtiraz gerçek bir soruna işaret eder; âlimler sonradan çıkan enflasyonun çözümünde ayrılır."
    atiflar:
      - kaynak: "ibn-kesir"
        yer: "c. 1, s. 717"
        url: "https://shamela.ws/book/8473/766"
        alinti: >-
          أي: بأخذ الزيادة (وَلا تُظْلَمُونَ) أي: بوضع رؤوس الأموال أيضا، بل لكم ما بذلتم من غير زيادة عليه ولا نقص منه
      - kaynak: "iifa"
        yer: "Karar no. 115 (9/12), Riyad, 2000"
        url: "https://iifa-aifi.org/en/32605.html"
        alinti: >-
          It is permissible for both parties, and as a precautionary measure against an expected inflation, to
          make the debt in terms of a medium other than the currency that will decline in value.
        alintiDili: "en"
      - kaynak: "iifa"
        yer: "Karar no. 115 (9/12), Riyad, 2000 (42 (4/5) sayılı kararı teyit eder)"
        url: "https://iifa-aifi.org/en/32605.html"
        alinti: >-
          debts must be settled in an identical resource, and fixed debts, whatever their origin, are not
          permissible to be tied to the level of prices.
        alintiDili: "en"
      - kaynak: "varelci-enflasyon-farki"
        yer: "öz"
        url: "https://dergipark.org.tr/tr/pub/ihad/article/1271031"
        alinti: >-
          enflasyon farkını ödemeyi kabul etmeyen temel görüşün yanı sıra enflasyon farkının ödenmesini kabul
          eden bazı görüşler yer almıştır.
        alintiDili: "tr"
  - itiraz: >-
      Kur'an “kat kat” ribayı yasaklıyor. Makul oranlı, kanunla sınırlanmış banka faizi tefecilik değil
      ki.
    cevap: "Bakara 279 oran sormaz; alacaklıya yalnız anaparasını bırakır. Cessâs açıkça söyler: riba kat kat olsa da olmasa da yasaktır; Âl-i İmrân 130'daki “kat kat” kaydı, kat kat olmayanı helal kılmaz. Kurtubî'ye göre bu söz, o gün yapılanın çirkinliğini göstermek için anılmıştır. Elmalılı da oranın azalıp çoğalmasının işin mahiyetini değiştirmediğini belirtir.\n\nBanka mevduatını borç değil yatırım vekâleti sayan fetvalar da çıkmıştır; bunları ve gördükleri tepkiyi Derin katmanında bulabilirsin."
    atiflar:
      - kaynak: "ibn-kesir"
        yer: "c. 1, s. 717"
        url: "https://shamela.ws/book/8473/766"
        alinti: >-
          أي: بأخذ الزيادة (وَلا تُظْلَمُونَ) أي: بوضع رؤوس الأموال أيضا، بل لكم ما بذلتم من غير زيادة عليه ولا نقص منه
      - kaynak: "cessas"
        yer: "c. 2, s. 47"
        url: "https://shamela.ws/book/7370/987"
        alinti: >-
          وَفِي هَذَا دَلَالَةٌ عَلَى أَنَّ الْمَخْصُوصَ بِالذِّكْرِ لَا يَدُلُّ عَلَى أَنَّ مَا عَدَاهُ بِخِلَافِهِ; لِأَنَّهُ لَوْ كَانَ كَذَلِكَ لَوَجَبَ أَنْ يَكُونَ ذِكْرُ تَحْرِيمِ الرِّبَا أَضْعَافًا مُضَاعَفَةً دَلَالَةٌ عَلَى إبَاحَتِهِ إذَا لَمْ يَكُنْ أَضْعَافًا مُضَاعَفَةً, فَلَمَّا كَانَ الرِّبَا مَحْظُورًا بِهَذِهِ الصِّفَةِ وَبِعَدَمِهَا دَلَّ ذَلِكَ عَلَى فَسَادِ قَوْلِهِمْ فِي ذَلِكَ, وَيَلْزَمُهُمْ فِي ذَلِكَ أَنْ تَكُونَ هَذِهِ الدَّلَالَةُ مَنْسُوخَةً بِقَوْلِهِ تَعَالَى: {وَحَرَّمَ الرِّبا}
      - kaynak: "kurtubi"
        yer: "c. 4, s. 202"
        url: "https://shamela.ws/book/20855/1545"
        alinti: >-
          إِشَارَةٌ إِلَى تَكْرَارِ التَّضْعِيفِ عَامًا بَعْدَ عَامٍ كَمَا كَانُوا يَصْنَعُونَ، فَدَلَّتْ هَذِهِ الْعِبَارَةُ الْمُؤَكَّدَةُ عَلَى شُنْعَةِ فِعْلِهِمْ وَقُبْحِهِ، وَلِذَلِكَ ذُكِرَتْ حَالَةُ التَّضْعِيفِ خَاصَّةً
      - kaynak: "elmalili"
        yer: "s. 953"
        url: "https://archive.org/download/Elmalili-Tefsiri/2-Bakara.pdf"
        alinti: >-
          Cihanın bu günkü faiz muamelâtı da mahiyyeten devri cahiliyenin bu âdetinden başka bir şey değildir.
          Zaman zaman faız mıkdarının ve eşkâlinin çoğalması veya azalması ise mahiyyeti muameleyi tebdil
          etmez.
        alintiDili: "tr"
  - itiraz: >-
      Peşin fiyatı 100, vadelisi 130 olan mal satmak serbestse bunun %30 faizden farkı ne? İsim değişince
      hüküm mü değişiyor?
    cevap: "Değişen isim değil, yapıdır. Satışta ortada bir mal vardır, kâr onun karşılığıdır; Elmalılı'nın ifadesiyle borçta alınan fazla ise açıktan, karşılıksız bir ziyadedir. Bakara 275 de ribayı alışverişe benzetenlerin bu eşitlemesini reddeder. Vade gelip ödenemediğinde fiyatı yeniden artırmak ise ribaya döner.\n\nİtirazın haklı bir yanı var: mal yalnız kâğıt üstündeyse ad değişikliği bir şeyi kurtarmaz. İbn Kesîr'in aktardığı ilke açıktır: itibar akdin görünüşüne değil, anlamınadır. Belirli bir finansman ürününün hangi tarafa düştüğü ise ayrıntısına bakılarak bir bilene sorulmalıdır. Vadeli satışta baştan konan fiyat farkının hükmü için ayrı bir fıkıh kaynağı henüz eklenmedi [KAYNAK GEREKLİ]."
    atiflar:
      - kaynak: "elmalili"
        yer: "s. 952"
        url: "https://archive.org/download/Elmalili-Tefsiri/2-Bakara.pdf"
        alinti: >-
          On kuruşa alınna bir şey on bir kuruşa satıldığı zamandır ki bir kuruş kâr denilir. Riba ise bir
          akid zımnında olur. Bir akidde cins ve mıkdarı müttehid iki mal biribirine tekabül ettirilerek
          mubadele edilmiş olduğu halde arada bir tarafa bedelli olmak üzere verildiği halde karşılığı yokdur,
          Meselâ birine bedelini bilâhare almak üzere karzan on lira verdiğiniz, harcetti, bir müddet sonra
          yerine on lira getirib verdi, verdiği anda bu muamele bey'ı saft suretile iki on lirayı bir
          mukabeledir. Bunlar cins ve mıkdarında tamamen mütekabildir. Fakat o on lira yerine, meselâ on lira
          on kuruş verilirse bu on kuruş açıktan, bedelsiz verilmiş bir ziyadedir.
        alintiDili: "tr"
      - kaynak: "taberi"
        yer: "c. 5, s. 43"
        url: "https://shamela.ws/book/7798/3160"
        alinti: >-
          وذلك أنّ الذين كانوا يأكلونَ الرِّبا مِن أَهلِ الجاهليةِ، كان إذا حَلَّ مالُ أحدِهم على غَريمهِ يقولُ الغريمُ لصاحبِ الحقِّ: زِدْنى في الأجلِ وأزيدَك في مالِكَ. فكان يُقالُ لهُما إذا فَعلَا ذلك: هذا ربًا لا يَحِلُّ. فإذا قِيلَ لهما ذلك قالَا: سواءٌ علينا زِدْنا في أوَّل البيع أو عندَ مِحلِّ المالِ. فكذَّبَهم اللهُ في قِيلِهم
      - kaynak: "ibn-kesir"
        yer: "c. 1, s. 712"
        url: "https://shamela.ws/book/8473/761"
        alinti: >-
          قالوا: وما يشهد عليه ويكتب إلا إذا أظهر في صورة عقد شرعي ويكون داخله فاسدا، فالاعتبار بمعناه لا بصورته
  - itiraz: >-
      Krediyle iş kurup kazanan çok insan var. Faiz herkesi fakirleştirmiyor; ekonomi araştırmaları da
      faizin haram olması gerektiğini kanıtlamaz.
    cevap: "Yasağın delili istatistik değil, Kur'an'ın açık hükmüdür. Hikmet ise genel gidişe bakar: Râzî “çoğunlukla” borç veren zengin, borç alan fakirdir der. Elmalılı kazananı da görür, ama riskin kimde kaldığını gösterir: borçlu kazanabilirse faizciye verir, kazanamazsa mahvolur. Kazananların bulunması, riskin borçluda olduğu gerçeğini değiştirmez.\n\nCevabın sınırı: yukarıdaki iktisat araştırması tek ülkeye ve borcun geneline dairdir; hikmeti düşündürür, faiz yasağını kanıtlamaz ve her borçlunun fakirleştiğini söylemez."
    atiflar:
      - kaynak: "kurtubi"
        yer: "c. 3, s. 364"
        url: "https://shamela.ws/book/20855/1272"
        alinti: >-
          دَلَّتْ هَذِهِ الْآيَةُ عَلَى أَنَّ أَكْلَ الرِّبَا وَالْعَمَلَ بِهِ مِنَ الْكَبَائِرِ، وَلَا خِلَافَ فِي ذلك
      - kaynak: "razi"
        yer: "c. 7, s. 74"
        url: "https://shamela.ws/book/23635/1221"
        alinti: >-
          أَنَّ الْغَالِبَ أَنَّ الْمُقْرِضَ يَكُونُ غَنِيًّا، وَالْمُسْتَقْرِضَ يَكُونُ فَقِيرًا، فَالْقَوْلُ بِتَجْوِيزِ عَقْدِ الرِّبَا تَمْكِينٌ لِلْغَنِيِّ مِنْ أَنْ يَأْخُذَ مِنَ الفقير الضعيف ما لا زَائِدًا، وَذَلِكَ غَيْرُ جَائِزٍ بِرَحْمَةِ الرَّحِيمِ
      - kaynak: "elmalili"
        yer: "s. 959"
        url: "https://archive.org/download/Elmalili-Tefsiri/2-Bakara.pdf"
        alinti: >-
          O zavallı fakir de belki kazanırım ümidile alır, kazanabilirse faızciye verir, kazanamazsa mahvolur
          gider.
        alintiDili: "tr"
      - kaynak: "mian-straub-sufi-saving-glut"
        yer: "özet"
        url: "https://www.nber.org/papers/w26941"
        alinti: >-
          this glut financed much of the rise in middle-class borrowing before 2008 and the expansion of
          federal debt thereafter.
        alintiDili: "en"
bolumler:
  - baslik: "Riba ile faiz aynı şey mi?"
    katman: "derin"
    metin: "“Riba” sözlükte artma, fazlalaşma demektir. Kurtubî'ye göre fıkıhtaki kullanımı iki şeyi anlatır: vade karşılığı fazlalık (nesîe ribası) ve aynı cinsten malların fazlalıklı değişimi (fazlalık ribası). Elmalılı, Arapların bildiği ribanın kendi zamanında paranın faizi denen fazlalık olduğunu, bugünkü faiz işlemlerinin de mahiyetçe ondan farklı olmadığını yazar.\n\nDemek ki riba günlük dildeki faizden daha geniştir: peşin yapılan eşit olmayan bir altın takası da ribadır, ama kimse ona faiz demez. İbn Abbas'ın önceleri yalnız vadeli ribayı haram saydığı, sonra bu görüşünden döndüğü rivayet edilir; İbn Rüşd bu görüşü genel kabulün istisnası olarak kaydeder."
    atiflar:
      - kaynak: "kurtubi"
        yer: "c. 3, s. 348"
        url: "https://shamela.ws/book/20855/1256"
        alinti: >-
          وَالرِّبَا الَّذِي عَلَيْهِ عُرْفُ الشَّرْعِ شَيْئَانِ: تَحْرِيمُ النَّسَاءِ، وَالتَّفَاضُلُ فِي الْعُقُودِ وَفِي الْمَطْعُومَاتِ عَلَى مَا نُبَيِّنُهُ. وَغَالِبُهُ مَا كَانَتِ الْعَرَبُ تَفْعَلُهُ، مِنْ قَوْلِهَا لِلْغَرِيمِ: أَتَقْضِي أَمْ تُرْبِي؟ فَكَانَ الْغَرِيمُ يَزِيدُ فِي عَدَدِ الْمَالِ وَيَصْبِرُ الطَّالِبُ عَلَيْهِ. وَهَذَا كُلُّهُ مُحَرَّمٌ بِاتِّفَاقِ الْأُمَّةِ
      - kaynak: "elmalili"
        yer: "s. 953"
        url: "https://archive.org/download/Elmalili-Tefsiri/2-Bakara.pdf"
        alinti: >-
          Cihanın bu günkü faiz muamelâtı da mahiyyeten devri cahiliyenin bu âdetinden başka bir şey değildir.
          Zaman zaman faız mıkdarının ve eşkâlinin çoğalması veya azalması ise mahiyyeti muameleyi tebdil
          etmez.
        alintiDili: "tr"
      - kaynak: "razi"
        yer: "c. 7, s. 72"
        url: "https://shamela.ws/book/23635/1219"
        alinti: >-
          الْمَرْوِيُّ عَنِ ابْنِ عَبَّاسٍ أَنَّهُ كَانَ لَا يُحَرِّمُ إِلَّا الْقِسْمَ الْأَوَّلَ فَكَانَ يَقُولُ: لَا رِبَا إِلَّا فِي النَّسِيئَةِ، وَكَانَ يُجَوِّزُ بِالنَّقْدِ، فَقَالَ لَهُ أَبُو سَعِيدٍ الْخُدْرِيُّ: شَهِدْتُ مَا لَمْ تَشْهَدْ، أَوْ سَمِعْتُ مِنْ رَسُولِ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ مَا لَمْ تَسْمَعْ ثُمَّ رُوِيَ أَنَّهُ رَجَعَ عَنْهُ
      - kaynak: "bidayetul-muctehid"
        yer: "c. 3, s. 148"
        url: "https://shamela.ws/book/21739/605"
        alinti: >-
          وَأَمَّا الرِّبَا فِي الْبَيْعِ فَإِنَّ الْعُلَمَاءَ أَجْمَعُوا عَلَى أَنَّهُ صِنْفَانِ: نَسِيئَةٌ، وَتَفَاضُلٌ، إِلَّا مَا رُوِيَ عَنِ ابْنِ عَبَّاسٍ مِنْ إِنْكَارِهِ الرِّبَا فِي التَّفَاضُلِ لِمَا رَوَاهُ عَنِ النَّبِيِّ - صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ - أَنَّهُ قَالَ: «لَا رِبَا إِلَّا فِي النَّسِيئَةِ»
  - baslik: "Ne zaman yasaklandı?"
    katman: "derin"
    metin: >-
      Elmalılı riba hükümlerinin peygamberliğin son yıllarında, Mekke'nin fethi sıralarında indiğini ve
      uygulamasının Vedâ haccında ilan edildiğini söyler. İbn Abbas da riba ayetini en son inen ayet
      olarak anar; İbn Kesîr bu sözü Buhârî'den nakleder.
    atiflar:
      - kaynak: "elmalili"
        yer: "s. 955"
        url: "https://archive.org/download/Elmalili-Tefsiri/2-Bakara.pdf"
        alinti: >-
          Ahkâmı riba, bı'seti seniyyenin son senelerinde ve fethi Mekke sıralarında nâzil olmuştur. Ve hattâ
          tatbikatı umumiyesi ile i'lânı Haccetülvedaa müsadif bulunmuştur.
        alintiDili: "tr"
      - kaynak: "ibn-kesir"
        yer: "c. 1, s. 711"
        url: "https://shamela.ws/book/8473/760"
        alinti: "عن ابن عباس قال: آخر ما نزل على رسول الله ﷺ آية الربا"
tefsirler:
  - mufessir: "Taberî (ö. h. 310) · Câmiu'l-beyân"
    ozet: >-
      Haram kılınanı net tarif eder: alacaklının, borçluya süreyi uzatmasına karşılık aldığı fazlalık.
      Ticaret kârı bunun dışındadır. Bakara 276'yı ribanın eksiltilip giderilmesi, sadaka ecrinin ise kat
      kat artırılması olarak açıklar.
    atiflar:
      - kaynak: "taberi"
        yer: "c. 5, s. 43"
        url: "https://shamela.ws/book/7798/3160"
        alinti: >-
          الأرْباحَ في التجارةِ والشراءِ والبيعِ، ﴿وَحَرَّمَ الرِّبَا﴾، يَعنى الزِّيادَةَ التي يُزادُها ربُّ المالِ بسببِ زيادَتِه غريمَه في الأجلِ وتأخيرِه دَيْنَه عليه
      - kaynak: "taberi"
        yer: "c. 5, s. 45"
        url: "https://shamela.ws/book/7798/3162"
        alinti: "يَنقُصُ اللهُ الرِّبا فيذْهِبُه […] يُضاعِفُ أجرَها لرَبِّها، ويُنمِّيها له"
  - mufessir: "Fahreddin er-Râzî (ö. h. 606) · Mefâtîhu'l-gayb"
    ozet: >-
      Hikmet tartışmasını derli toplu veren müfessirlerdendir. Beş gerekçe sıralar: karşılıksız mal almak,
      insanları üretimden alıkoymak, karşılıksız borcu bitirmek, zengine fakirin malını açmak ve son
      olarak nassın kendisi. Sonuncusuyla şunu hatırlatır: hikmet bilinmese de hüküm nasla sabittir.
    atiflar:
      - kaynak: "razi"
        yer: "c. 7, s. 74"
        url: "https://shamela.ws/book/23635/1221"
        alinti: >-
          الرِّبَا يَقْتَضِي أَخْذَ مَالِ الْإِنْسَانِ مِنْ غَيْرِ عِوَضٍ، لِأَنَّ مَنْ يَبِيعُ الدِّرْهَمَ بِالدِّرْهَمَيْنِ نَقْدًا أَوْ نَسِيئَةً فَيَحْصُلُ لَهُ زِيَادَةُ دِرْهَمٍ مِنْ غَيْرِ عِوَضٍ، وَمَالُ الْإِنْسَانِ مُتَعَلَّقُ حَاجَتِهِ وَلَهُ حُرْمَةٌ عَظِيمَةٌ، قَالَ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ: «حُرْمَةُ مَالِ الْإِنْسَانِ كَحُرْمَةِ دَمِهِ» فَوَجَبَ أَنْ يَكُونَ أَخْذُ مَالِهِ مِنْ غَيْرِ عِوَضٍ مُحَرَّمًا
      - kaynak: "razi"
        yer: "c. 7, s. 74"
        url: "https://shamela.ws/book/23635/1221"
        alinti: >-
          اللَّهُ تَعَالَى إِنَّمَا حَرَّمَ الرِّبَا مِنْ حَيْثُ إِنَّهُ يَمْنَعُ النَّاسَ عَنِ الِاشْتِغَالِ بِالْمَكَاسِبِ، وَذَلِكَ لِأَنَّ صَاحِبَ الدِّرْهَمِ إِذَا تَمَكَّنَ بِوَاسِطَةِ عَقْدِ الرِّبَا مِنْ تَحْصِيلِ الدِّرْهَمِ الزَّائِدِ نَقْدًا كَانَ أَوْ نَسِيئَةً خَفَّ عَلَيْهِ اكْتِسَابُ وَجْهِ الْمَعِيشَةِ، فَلَا يَكَادُ يَتَحَمَّلُ مَشَقَّةَ الْكَسْبِ وَالتِّجَارَةِ وَالصِّنَاعَاتِ الشَّاقَّةِ، وَذَلِكَ يُفْضِي إِلَى انْقِطَاعِ مَنَافِعِ الْخَلْقِ، وَمِنَ الْمَعْلُومِ أَنَّ مَصَالِحَ الْعَالَمِ لَا تَنْتَظِمُ إِلَّا بِالتِّجَارَاتِ وَالْحِرَفِ وَالصِّنَاعَاتِ وَالْعِمَارَاتِ
      - kaynak: "razi"
        yer: "c. 7, s. 74"
        url: "https://shamela.ws/book/23635/1221"
        alinti: >-
          أَنَّهُ يُفْضِي إِلَى انْقِطَاعِ الْمَعْرُوفِ بَيْنَ النَّاسِ مِنَ الْقَرْضِ، لِأَنَّ الرِّبَا إِذَا طَابَتِ النُّفُوسُ بِقَرْضِ الدِّرْهَمِ وَاسْتِرْجَاعِ مِثْلِهِ، وَلَوْ حَلَّ الرِّبَا لَكَانَتْ حَاجَةُ الْمُحْتَاجِ تَحْمِلُهُ عَلَى أَخْذِ الدِّرْهَمِ بِدِرْهَمَيْنِ، فَيُفْضِي ذَلِكَ إِلَى انْقِطَاعِ الْمُوَاسَاةِ وَالْمَعْرُوفِ وَالْإِحْسَانِ
      - kaynak: "razi"
        yer: "c. 7, s. 74"
        url: "https://shamela.ws/book/23635/1221"
        alinti: >-
          أَنَّ الْغَالِبَ أَنَّ الْمُقْرِضَ يَكُونُ غَنِيًّا، وَالْمُسْتَقْرِضَ يَكُونُ فَقِيرًا، فَالْقَوْلُ بِتَجْوِيزِ عَقْدِ الرِّبَا تَمْكِينٌ لِلْغَنِيِّ مِنْ أَنْ يَأْخُذَ مِنَ الفقير الضعيف ما لا زَائِدًا، وَذَلِكَ غَيْرُ جَائِزٍ بِرَحْمَةِ الرَّحِيمِ
      - kaynak: "razi"
        yer: "c. 7, s. 74"
        url: "https://shamela.ws/book/23635/1221"
        alinti: >-
          أَنَّ حُرْمَةَ الرِّبَا قَدْ ثَبَتَتْ بِالنَّصِّ، وَلَا يَجِبُ أَنْ يَكُونَ حِكَمُ جَمِيعِ التَّكَالِيفِ مَعْلُومَةً لِلْخَلْقِ، فَوَجَبَ الْقَطْعُ بِحُرْمَةِ عَقْدِ الرِّبَا، وَإِنْ كُنَّا لَا نَعْلَمُ الْوَجْهَ فِيهِ
  - mufessir: "Kurtubî (ö. h. 671) · el-Câmi' li-ahkâmi'l-Kur'ân"
    ozet: >-
      Ribanın çoğunun, cahiliyedeki “Öder misin, artırır mısın?” uygulaması olduğunu belirtir ve bunun
      ümmetin ittifakıyla haram olduğunu söyler. Bakara 279'daki zulme uğramama ifadesini, anaparadan bir
      şeyin alıkonulmaması olarak açıklar.
    atiflar:
      - kaynak: "kurtubi"
        yer: "c. 3, s. 348"
        url: "https://shamela.ws/book/20855/1256"
        alinti: >-
          وَالرِّبَا الَّذِي عَلَيْهِ عُرْفُ الشَّرْعِ شَيْئَانِ: تَحْرِيمُ النَّسَاءِ، وَالتَّفَاضُلُ فِي الْعُقُودِ وَفِي الْمَطْعُومَاتِ عَلَى مَا نُبَيِّنُهُ. وَغَالِبُهُ مَا كَانَتِ الْعَرَبُ تَفْعَلُهُ، مِنْ قَوْلِهَا لِلْغَرِيمِ: أَتَقْضِي أَمْ تُرْبِي؟ فَكَانَ الْغَرِيمُ يَزِيدُ فِي عَدَدِ الْمَالِ وَيَصْبِرُ الطَّالِبُ عَلَيْهِ. وَهَذَا كُلُّهُ مُحَرَّمٌ بِاتِّفَاقِ الْأُمَّةِ
      - kaynak: "kurtubi"
        yer: "c. 3, s. 365"
        url: "https://shamela.ws/book/20855/1273"
        alinti: >-
          فردهم تعالى مع التوبة إلى رؤوس أَمْوَالِهِمْ وَقَالَ لَهُمْ:" لَا تَظْلِمُونَ" فِي أَخْذِ الرِّبَا" وَلا تُظْلَمُونَ" فِي أَنْ يُتَمَسَّكَ بِشَيْءٍ من رؤوس أَمْوَالِكُمْ فَتَذْهَبُ أَمْوَالُكُمْ
  - mufessir: "Elmalılı Muhammed Hamdi Yazır (ö. 1942) · Hak Dini Kur'an Dili"
    ozet: >-
      Konuyu modern toplumla birlikte düşünür. Cahiliyede vade yenilendikçe borcun büyüyüp aslının bir
      veya birkaç katına ulaştığını, faizcinin hep bir muhtaç gözettiğini, alınan fazlanın muhtacın
      emeğini karşılıksız aldığını yazar. Ribanın kalkmasını toplumun ahlaken olgunlaşmasına bağlar.
    atiflar:
      - kaynak: "elmalili"
        yer: "s. 953"
        url: "https://archive.org/download/Elmalili-Tefsiri/2-Bakara.pdf"
        alinti: >-
          Her hangi bir borçta va'de hulûl ettiği zaman borçlu veremezse alacaklısına «veremiyeceğim, irba et
          ya'ni artır» derdi, yine bir mıkdar daha riba zammedilir ve bu suretle va'de yenilendikçe borcun
          mıkdarı artardı ve arta arta aslının bir veya bir kaç mislini bulurdu.
        alintiDili: "tr"
      - kaynak: "elmalili"
        yer: "s. 956"
        url: "https://archive.org/download/Elmalili-Tefsiri/2-Bakara.pdf"
        alinti: >-
          Fâizci riba almak için daima bir muhtac gözetir. Ve her riba bir bedel verilmeden alınan açık bir
          fazla olduğu için muhtacın ihtiyacını tehvin yerine sa'y-ü amelini mukabilsiz gasbederek dolayısile
          teşdid eder ve hakikatte o cemiyyet ribacılara münhasır olur.
        alintiDili: "tr"
      - kaynak: "elmalili"
        yer: "s. 955"
        url: "https://archive.org/download/Elmalili-Tefsiri/2-Bakara.pdf"
        alinti: "ba'dehü bu âyetler nâzil oldu. Bu bize gösterir ki ribanın ref'i bir gayei tekâmüldür."
        alintiDili: "tr"
gorusAyriligi:
  metin: >-
    Mezhepler borçta şart koşulan fazlalığın haram olduğunda birleşir. Ayrıldıkları yer, hadiste sayılan
    altı malın ortak özelliği (illet), yani takas ribasının hangi mallara uzanacağıdır. Zâhirîler ise
    kıyası kabul etmedikleri için yasağı bu altı malla sınırlı tutar.
  atiflar:
    - kaynak: "el-mugni"
      yer: "c. 4, s. 240"
      url: "https://shamela.ws/book/8463/1703"
      alinti: >-
        وَكُلُّ قَرْضٍ شَرَطَ فِيهِ أَنْ يَزِيدَهُ، فَهُوَ حَرَامٌ، بِغَيْرِ خِلَافٍ. قَالَ ابْنُ الْمُنْذِرِ: أَجْمَعُوا عَلَى أَنَّ الْمُسَلِّفَ إذَا شَرَطَ عَلَى الْمُسْتَسْلِفِ زِيَادَةً أَوْ هَدِيَّةً، فَأَسْلَفَ عَلَى ذَلِكَ، أَنَّ أَخْذَ الزِّيَادَةِ عَلَى ذَلِكَ رَبًّا. وَقَدْ رُوِيَ عَنْ أُبَيِّ بْنِ كَعْبٍ، وَابْنِ عَبَّاسٍ، وَابْنِ مَسْعُودٍ، أَنَّهُمْ نَهَوْا عَنْ قَرْضٍ جَرَّ مَنْفَعَةً. وَلِأَنَّهُ عَقْدُ إرْفَاقٍ وَقُرْبَةٍ، فَإِذَا شَرَطَ فِيهِ الزِّيَادَةَ أَخْرَجَهُ عَنْ مَوْضُوعِهِ
    - kaynak: "bidayetul-muctehid"
      yer: "c. 3, s. 149; c. 3, s. 150"
      url: "https://shamela.ws/book/21739/606"
      alinti: >-
        فَقَالَ قَوْمٌ مِنْهُمْ أَهْلُ الظَّاهِرِ: إِنَّمَا يَمْتَنِعُ التَّفَاضُلُ فِي صِنْفٍ صِنْفٍ مِنْ هَذِهِ الْأَصْنَافِ السِّتَّةِ فَقَطْ، وَأَنَّ مَا عَدَاهَا لَا يَمْتَنِعُ […] إِمَّا قَوْمٌ نَفَوُا الْقِيَاسَ فِي الشَّرْعِ (أَعْنِي: اسْتِنْبَاطَ الْعِلَلِ مِنَ الْأَلْفَاظِ) ، وَهُمُ الظَّاهِرِيَّةُ
mezhepler:
  - mezhep: "hanefi"
    gorus: >-
      İllet, cins birliğiyle birlikte ölçülen veya tartılan mal olmaktır. Yiyecek olması şart değildir.
    atiflar:
      - kaynak: "el-hidaye"
        yer: "c. 3, s. 60; c. 3, s. 61"
        url: "https://shamela.ws/book/11820/636"
        alinti: >-
          الربا محرم في كل مكيل أو موزون إذا بيع بجنسه متفاضلا" فالعلة عندنا الكيل مع الجنس والوزن مع الجنس
  - mezhep: "maliki"
    gorus: >-
      Yiyeceklerde illet, saklanabilir temel gıda olmak; altın ve gümüşte ise eşyanın değer ölçüsü
      olmaktır.
    atiflar:
      - kaynak: "bidayetul-muctehid"
        yer: "c. 3, s. 149"
        url: "https://shamela.ws/book/21739/606"
        alinti: >-
          فَالَّذِي اسْتَقَرَّ عَلَيْهِ حُذَّاقُ الْمَالِكِيَّةِ أَنَّ سَبَبَ مَنْعِ التَّفَاضُلِ. أَمَّا فِي الْأَرْبَعَةِ: فَالصِّنْفُ الْوَاحِدُ مِنَ الْمُدَّخَرِ الْمُقْتَاتِ […] وَأَمَّا الْعِلَّةُ عِنْدَهُمْ فِي مَنْعِ التَّفَاضُلِ فِي الذَّهَبِ وَالْفِضَّةِ فَهُوَ الصِّنْفُ الْوَاحِدُ أَيْضًا مَعَ كَوْنِهِمَا رُءُوسًا لِلْأَثْمَانِ وَقِيَمًا لِلْمُتْلَفَاتِ
  - mezhep: "safii"
    gorus: >-
      Yiyeceklerde illet aynı cinsten yenilir olmaktır. Altın ve gümüş de kendi cinsiyle eşit ve peşin
      değiştirilir.
    atiflar:
      - kaynak: "bidayetul-muctehid"
        yer: "c. 3, s. 150"
        url: "https://shamela.ws/book/21739/607"
        alinti: >-
          وَأَمَّا الشَّافِعِيَّةُ: فَعِلَّةُ مَنْعِ التَّفَاضُلِ عِنْدَهُمْ فِي هَذِهِ الْأَرْبَعَةِ هُوَ الطُّعْمُ فَقَطْ مَعَ اتِّفَاقِ الصِّنْفِ الْوَاحِدِ
      - kaynak: "minhacut-talibin"
        yer: "s. 96"
        url: "https://shamela.ws/book/12096/115"
        alinti: >-
          إذا بيع الطعام بالطعام إن كانا جنسا اشترط الحلول والمماثلة والتقابض قبل التفرق أو جنسين كحنطة وشعير جاز التفاضل واشترط الحلول والتقابض […] والنقد بالنقد كطعام بطعام
  - mezhep: "hanbeli"
    gorus: >-
      Ahmed b. Hanbel'den üç rivayet gelir. En meşhuruna göre altın ve gümüşte illet aynı cinsten
      tartılan, diğer dört malda aynı cinsten ölçülen mal olmaktır.
    atiflar:
      - kaynak: "el-mugni"
        yer: "c. 4, s. 5"
        url: "https://shamela.ws/book/8463/1468"
        alinti: >-
          فَرُوِيَ عَنْ أَحْمَدَ فِي ذَلِكَ ثَلَاثُ رِوَايَاتٍ، أَشْهَرُهُنَّ أَنَّ عِلَّةَ الرِّبَا فِي الذَّهَبِ وَالْفِضَّةِ كَوْنُهُ مَوْزُونَ جِنْسٍ، وَعِلَّةُ الْأَعْيَانِ الْأَرْبَعَةِ مَكِيلُ جِنْسٍ
gorusler:
  - sahip: "Uluslararası İslam Fıkıh Akademisi (1985)"
    gorus: >-
      Vadesi gelen borca eklenen fazlalık da borcun başında kararlaştırılan faiz de ribadır ve haramdır.
    atiflar:
      - kaynak: "iifa"
        yer: "Karar no. 10 (10/2), Cidde, 1985"
        url: "https://iifa-aifi.org/en/32234.html"
        alinti: >-
          the increase (or interest) on loan at the inception of its agreement are both forms of usury, which
          are therefore prohibited in Shariah.
        alintiDili: "en"
  - sahip: >-
      Muhammed Seyyid Tantâvî, Mısır Dârü'l-İftâsı (1992) ve Ezher'e bağlı enstitünün fetvası (2002)
    gorus: >-
      Tantâvî'nin fetvası, kişi bankayı parasını meşru yollarla işletmesi için vekil kılma niyetiyle
      hareket ediyorsa verilen kârı helal görür. 2002 fetvası da getirisi önceden belirlenen mevduatı
      yatırım vekâleti sayarak caiz bulur. Dikkat: bu fetvalar “riba helaldir” demez, mevduatı borç değil
      vekâlet sayar. El-Gamal, fakihlerin çoğunun 2002 fetvasına şiddetle karşı çıktığını yazar.
    atiflar:
      - kaynak: "darul-ifta-misir"
        yer: "fetva no. 6472, 16 Ocak 1992 (Muhammed Seyyid Tantâvî)"
        url: "https://www.dar-alifta.org/ar/Fatwa/Details/17085/"
        alinti: >-
          وهو راضٍ كل الرضا بما تعطيه له هذه الجهة من أرباح، فإننا لا نرى بأسًا في ذلك، والأرباح حلال إن شاء الله تعالى
        alintiDili: "ar"
      - kaynak: "el-gamal-islamic-finance"
        yer: "s. 9"
        url: "https://assets.cambridge.org/97805218/64145/excerpt/9780521864145_excerpt.pdf"
        alinti: >-
          most jurists, including all those involved in the area of Islamic finance, vehemently opposed the
          fatwa.
        alintiDili: "en"
---
