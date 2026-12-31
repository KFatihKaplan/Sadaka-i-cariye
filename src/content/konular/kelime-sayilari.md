---
# İNCELEMEDE: arastirma/kelime-sayilari/uret.mjs üretir; sayılar say.mjs çıktısıdır.
baslik: "Kur'an'daki kelime sayıları: hangisi tutuyor?"
soru: "Kur'an'da “gün” 365, “ay” 12 kez mi geçiyor? Kelime sayıları tutuyor mu?"
bolum: "sorular"
durum: "incelemede"
sira: 15
kisaCevap: >-
  Evet, bu sayılar metinde var. “Gün” ek almamış tekil hâliyle tam 365, “ay” tekil olarak 12 kez
  geçer. Tekil “erkek” ve “kadın” 24'er, “dünya” ve “âhiret” 115'er kezdir. “Melek” ve “şeytan” bütün
  biçimleriyle 88'er kez geçer. Kural değişince sayı da değişir: “gün”ün bütün tekilleri 445 eder. Her
  çift de eşit değildir: gündüz 57, gece 92. Aşağıda kuralı seç, ayet ayet kendin say.
gorsel:
  tur: "ozel"
  bilesen: "KelimeSayilari"
  ad: "Süzülebilir ayet listesi"
  veri:
    baslik: "Kuralı sen seç, kendin say"
    aciklama: >-
      Bir kelime seç ve hangi biçimlerin sayılacağını işaretle. Sayı ve ayet listesi ona göre değişir.
    turler:
      - id: "yalin"
        ad: "Tekil, zamir eki yok"
      - id: "leyle"
        ad: "Tekil, “leyle” biçimi (bir gece)"
      - id: "zamirli"
        ad: "Tekil, zamir ekli (“gününüz”, “karısı” gibi)"
      - id: "yevmeizin"
        ad: "“Yevmeizin” (o gün)"
      - id: "ikil"
        ad: "İkil (iki tane)"
      - id: "cogul"
        ad: "Çoğul"
      - id: "yaya"
        ad: "Aynı yazılışın “yaya olarak” anlamı"
    kurallar:
      - id: "a"
        ad: "Eksiz tekil"
        aciklama: "Yalnız zamir eki almamış tekiller"
        turler: ["yalin", "leyle"]
      - id: "b"
        ad: "Zamirli tekil dahil"
        aciklama: "Eksiz tekillere zamir ekliler de katılır"
        turler: ["yalin", "leyle", "zamirli"]
      - id: "c"
        ad: "Bütün tekiller"
        aciklama: "“Yevmeizin” de katılır"
        turler: ["yalin", "leyle", "zamirli", "yevmeizin"]
      - id: "d"
        ad: "Her biçim"
        aciklama: "İkil ve çoğullar da katılır"
        turler: ["yalin", "leyle", "zamirli", "yevmeizin", "ikil", "cogul"]
    kelimeler:
      - id: "gun"
        ad: "Gün"
        okunus: "yevm"
        iddia: 365
        iddiaKaynak:
          ad: "Sorularla İslamiyet"
          url: >-
            https://sorularlaislamiyet.com/kaynak/mucizeler-kaynagi-kuran-i-kerimin-matematiksel-mucizesi
        gruplar:
          - tur: "yalin"
            bicimler:
              - b: "يَوْمَ"
                a: >-
                  2:113 2:174 2:212 3:30 3:77 3:106 3:155 3:161 3:166 3:180 3:185 3:194 4:109 4:141 5:109 6:73 6:141
                  6:158 7:32 7:53 7:163 7:172 8:41x2 9:3 9:35 9:36 10:60 10:93 11:8 11:98 11:105 14:41 14:44 14:48
                  16:25 16:27 16:80 16:92 16:111 16:124 17:13 17:52 17:71 17:97 18:105 19:15 19:33 19:38 19:39 19:85
                  19:95 20:100 20:101 20:102 20:124 21:104 22:2 22:9 22:17 22:69 23:16 24:24 25:22 25:69 26:82 26:87
                  26:88 28:61 29:13 29:25 29:55 32:25 32:29 33:44 33:66 38:26 39:15 39:24 39:31 39:47 39:67 40:15
                  40:16 40:18 40:32 40:33 40:52 41:40 42:7 42:45 44:10 44:16 44:40 44:41 45:17 46:35 50:30 50:41 50:42
                  50:44 51:13 52:9 52:13 52:46 54:6 54:48 56:56 57:12 57:13 58:6 58:7 58:18 60:3 64:9 66:8 68:42 70:8
                  70:43 73:14 78:17 78:18 78:38 78:40 79:6 79:35 79:46 80:34 82:15 82:19 83:6 86:9 101:4
              - b: "وَيَوْمَ"
                a: >-
                  2:85 4:159 6:22 6:73 6:128 7:163 9:25 10:28 10:45 11:60 11:99 16:80 16:84 16:89 18:47 18:52 19:15x2
                  19:33x2 24:64 25:17 25:25 25:27 27:83 27:87 28:41 28:42 28:62 28:65 28:74 30:12 30:14 30:55 34:40
                  35:14 39:60 40:46 40:51 41:19 41:47 45:27 46:20 46:34
              - b: "ٱلْيَوْمَ"
                a: >-
                  2:249 5:3x2 5:5 6:93 8:48 11:43 12:54 12:92 16:27 16:63 17:14 19:26 19:38 20:64 20:126 23:65 23:111
                  25:14 29:36 36:55 36:59 36:64 36:65 37:26 40:16 40:17x2 40:29 43:39 43:68 45:28 45:34 50:22 57:12
                  66:7 68:24 69:35
              - b: "يَوْمِ"
                a: >-
                  1:4 3:55 4:87 5:14 5:36 5:64 6:12 7:14 7:167 9:77 15:35 15:36 15:38 17:58 17:62 23:100 26:189 28:71
                  28:72 30:56 37:144 38:16 38:78 38:79 38:81 40:30 45:26 46:5 54:19 62:9 68:39
              - b: "يَوْمٍ"
                a: >-
                  2:259 6:15 7:59 9:108 10:15 11:3 11:26 11:84 14:18 18:19 19:37 22:55 23:113 26:38 26:135 26:155
                  26:156 26:189 32:5 34:30 39:13 43:65 46:21 55:29 56:50 70:4 77:12 90:14
              - b: "وَٱلْيَوْمِ"
                a: >-
                  2:62 2:126 2:177 2:228 2:232 2:264 3:114 4:39 4:59 4:136 4:162 5:69 9:18 9:19 9:44 9:45 9:99 24:2
                  58:22 65:2 85:2
              - b: "يَوْمًا"
                a: >-
                  2:48 2:123 2:259 2:281 18:19 20:104 22:47 23:113 24:37 25:26 31:33 40:49 73:17 76:7 76:10 76:27
              - b: "يَوْمُ"
                a: >-
                  5:119 20:59 30:56 37:20 37:21 50:20 50:34 50:42 51:12 64:9 75:6 77:14 77:35 77:38 82:17 82:18
              - b: "يَوْمٌ"
                a: "2:254 11:77 11:103x2 14:31 30:43 42:47 54:8 74:9"
              - b: "فَٱلْيَوْمَ"
                a: "7:51 10:92 34:42 36:54 45:35 46:20 57:15 83:34"
              - b: "بِيَوْمِ"
                a: "40:27 70:26 74:46 75:1 83:11"
              - b: "لِيَوْمٍ"
                a: "3:9 3:25 14:42 83:5"
              - b: "لِيَوْمِ"
                a: "21:47 38:53 64:9 77:13"
              - b: "بِٱلْيَوْمِ"
                a: "4:38 9:29"
              - b: "وَٱلْيَوْمَ"
                a: "33:21 60:6"
              - b: "ٱلْيَوْمُ"
                a: "70:44 78:39"
              - b: "وَبِٱلْيَوْمِ"
                a: "2:8"
              - b: "ٱلْيَوْمِ"
                a: "76:11"
          - tur: "zamirli"
            bicimler:
              - b: "يَوْمِكُمْ"
                a: "6:130 32:14 39:71 45:34"
              - b: "يَوْمَهُمُ"
                a: "43:83 52:45 70:42"
              - b: "يَوْمِهِمْ"
                a: "7:51"
              - b: "يَوْمُكُمُ"
                a: "21:103"
              - b: "يَوْمِهِمُ"
                a: "51:60"
          - tur: "yevmeizin"
            bicimler:
              - b: "يَوْمَئِذٍ"
                a: >-
                  3:167 4:42 6:16 7:8 8:16 14:49 16:87 18:99 18:100 20:102 20:108 20:109 22:56 23:101 24:25 25:22
                  25:24 25:26 27:89 28:66 30:14 30:43 37:33 40:9 42:47 45:27 52:11 69:16 69:17 69:18 74:9 75:10 75:12
                  75:22 75:30 77:15 77:19 77:24 77:28 77:34 77:37 77:40 77:45 77:47 77:49 79:8 80:37 80:38 80:40 82:19
                  83:10 83:15 88:2 88:8 89:23 99:4 99:6 100:11 102:8
              - b: "فَيَوْمَئِذٍ"
                a: "30:57 55:39 69:15 89:25"
              - b: "يَوْمَئِذٍۭ"
                a: "43:67 75:13 75:24 89:23"
              - b: "يَوْمِئِذٍ"
                a: "11:66"
              - b: "وَيَوْمَئِذٍ"
                a: "30:4"
              - b: "يَوْمِئِذٍۭ"
                a: "70:11"
          - tur: "ikil"
            bicimler:
              - b: "يَوْمَيْنِ"
                a: "2:203 41:9 41:12"
          - tur: "cogul"
            bicimler:
              - b: "أَيَّامٍ"
                a: >-
                  2:184 2:185 2:196 2:203 3:41 5:89 7:54 10:3 11:7 11:65 22:28 25:59 32:4 41:10 41:16 50:38 57:4 69:7
              - b: "أَيَّامًا"
                a: "2:80 2:184 3:24"
              - b: "ٱلْأَيَّامُ"
                a: "3:140"
              - b: "أَيَّامِ"
                a: "10:102"
              - b: "بِأَيَّىٰمِ"
                a: "14:5"
              - b: "وَأَيَّامًا"
                a: "34:18"
              - b: "أَيَّامَ"
                a: "45:14"
              - b: "ٱلْأَيَّامِ"
                a: "69:24"
      - id: "ay"
        ad: "Ay"
        okunus: "şehr"
        iddia: 12
        iddiaKaynak:
          ad: "Sorularla İslamiyet"
          url: >-
            https://sorularlaislamiyet.com/kaynak/mucizeler-kaynagi-kuran-i-kerimin-matematiksel-mucizesi
        gruplar:
          - tur: "yalin"
            bicimler:
              - b: "ٱلشَّهْرَ"
                a: "2:185 5:2"
              - b: "شَهْرًا"
                a: "9:36 46:15"
              - b: "شَهْرٌ"
                a: "34:12x2"
              - b: "شَهْرُ"
                a: "2:185"
              - b: "ٱلشَّهْرُ"
                a: "2:194"
              - b: "بِٱلشَّهْرِ"
                a: "2:194"
              - b: "ٱلشَّهْرِ"
                a: "2:217"
              - b: "وَٱلشَّهْرَ"
                a: "5:97"
              - b: "شَهْرٍ"
                a: "97:3"
          - tur: "ikil"
            bicimler:
              - b: "شَهْرَيْنِ"
                a: "4:92 58:4"
          - tur: "cogul"
            bicimler:
              - b: "أَشْهُرٍ"
                a: "2:226 2:234 9:2 65:4"
              - b: "أَشْهُرٌ"
                a: "2:197"
              - b: "ٱلْأَشْهُرُ"
                a: "9:5"
              - b: "ٱلشُّهُورِ"
                a: "9:36"
      - id: "erkek"
        ad: "Erkek"
        okunus: "racül"
        iddia: 24
        iddiaKaynak:
          ad: "Sorularla İslamiyet"
          url: >-
            https://sorularlaislamiyet.com/kaynak/mucizeler-kaynagi-kuran-i-kerimin-matematiksel-mucizesi
        gruplar:
          - tur: "yalin"
            bicimler:
              - b: "رَجُلٌ"
                a: "4:12 11:78 23:38 28:20 34:43 36:20 40:28"
              - b: "رَجُلًا"
                a: "6:9 7:155 17:47 18:37 25:8 40:28"
              - b: "رَجُلٍ"
                a: "7:63 7:69 10:2 34:7 43:31"
              - b: "فَرَجُلٌ"
                a: "2:282"
              - b: "رَجُلٌۢ"
                a: "23:25"
              - b: "لِرَجُلٍ"
                a: "33:4"
              - b: "رَّجُلًا"
                a: "39:29"
              - b: "وَرَجُلًا"
                a: "39:29"
              - b: "لِّرَجُلٍ"
                a: "39:29"
          - tur: "ikil"
            bicimler:
              - b: "رَجُلَيْنِ"
                a: "2:282 28:15"
              - b: "رَّجُلَيْنِ"
                a: "16:76 18:32"
              - b: "رَجُلَانِ"
                a: "5:23"
          - tur: "cogul"
            bicimler:
              - b: "رِجَالًا"
                a: "4:1 7:48 12:109 16:43 21:7 38:62"
              - b: "رِجَالٌ"
                a: "7:46 9:108 24:37 33:23 48:25 72:6"
              - b: "ٱلرِّجَالِ"
                a: "4:75 4:98 24:31"
              - b: "ٱلرِّجَالَ"
                a: "7:81 27:55 29:29"
              - b: "رِّجَالِكُمْ"
                a: "2:282 33:40"
              - b: "لِّلرِّجَالِ"
                a: "4:7 4:32"
              - b: "وَلِلرِّجَالِ"
                a: "2:228"
              - b: "ٱلرِّجَالُ"
                a: "4:34"
              - b: "رِّجَالًا"
                a: "4:176"
              - b: "بِرِجَالٍ"
                a: "72:6"
          - tur: "yaya"
            bicimler:
              - b: "فَرِجَالًا"
                a: "2:239"
              - b: "رِجَالًا"
                a: "22:27"
      - id: "kadin"
        ad: "Kadın"
        okunus: "imrae"
        iddia: 24
        iddiaKaynak:
          ad: "Sorularla İslamiyet"
          url: >-
            https://sorularlaislamiyet.com/kaynak/mucizeler-kaynagi-kuran-i-kerimin-matematiksel-mucizesi
        gruplar:
          - tur: "yalin"
            bicimler:
              - b: "ٱمْرَأَتُ"
                a: "3:35 12:30 12:51 28:9"
              - b: "ٱمْرَأَةٌ"
                a: "4:12 4:128"
              - b: "ٱمْرَأَتَ"
                a: "66:10 66:11"
              - b: "ٱمْرَأَةً"
                a: "27:23"
              - b: "وَٱمْرَأَةً"
                a: "33:50"
              - b: "وَٱمْرَأَتَ"
                a: "66:10"
          - tur: "zamirli"
            bicimler:
              - b: "ٱمْرَأَتَهُۥ"
                a: "7:83 15:60 27:57 29:32"
              - b: "وَٱمْرَأَتُهُۥ"
                a: "11:71 111:4"
              - b: "ٱمْرَأَتَكَ"
                a: "11:81 29:33"
              - b: "ٱمْرَأَتِى"
                a: "19:5 19:8"
              - b: "وَٱمْرَأَتِى"
                a: "3:40"
              - b: "لِٱمْرَأَتِهِۦٓ"
                a: "12:21"
              - b: "ٱمْرَأَتُهُۥ"
                a: "51:29"
          - tur: "ikil"
            bicimler:
              - b: "وَٱمْرَأَتَانِ"
                a: "2:282"
              - b: "ٱمْرَأَتَيْنِ"
                a: "28:23"
          - tur: "cogul"
            bicimler:
              - b: "ٱلنِّسَآءِ"
                a: "2:235 3:14 4:3 4:22 4:24 4:34 4:127x2 4:129 7:81 24:31 24:60 27:55 33:32"
              - b: "ٱلنِّسَآءَ"
                a: "2:222 2:231 2:232 2:236 4:4 4:19 4:43 5:6 65:1"
              - b: "نِسَآءَكُمْ"
                a: "2:49 7:141 14:6"
              - b: "نِسَآءَهُمْ"
                a: "7:127 28:4 40:25"
              - b: "نِسَآئِكُمْ"
                a: "2:187 4:23"
              - b: "نِّسَآئِهِمْ"
                a: "2:226 58:3"
              - b: "وَنِسَآءً"
                a: "4:1 4:176"
              - b: "وَلِلنِّسَآءِ"
                a: "4:7 4:32"
              - b: "نِّسَآئِكُمْ"
                a: "4:15 65:4"
              - b: "وَٱلنِّسَآءِ"
                a: "4:75 4:98"
              - b: "نِسَآئِهِنَّ"
                a: "24:31 33:55"
              - b: "يَٰنِسَآءَ"
                a: "33:30 33:32"
              - b: "نِسَآؤُكُمْ"
                a: "2:223"
              - b: "نِسَآءِ"
                a: "3:42"
              - b: "وَنِسَآءَنَا"
                a: "3:61"
              - b: "وَنِسَآءَكُمْ"
                a: "3:61"
              - b: "نِسَآءً"
                a: "4:11"
              - b: "نِّسَآئِكُمُ"
                a: "4:23"
              - b: "نِسْوَةٌ"
                a: "12:30"
              - b: "ٱلنِّسْوَةِ"
                a: "12:50"
              - b: "ٱلنِّسَآءُ"
                a: "33:52"
              - b: "وَنِسَآءِ"
                a: "33:59"
              - b: "وَنِسَآءٌ"
                a: "48:25"
              - b: "نِسَآءٌ"
                a: "49:11"
              - b: "نِّسَآءٍ"
                a: "49:11"
              - b: "نِّسَآئِهِم"
                a: "58:2"
      - id: "melek"
        ad: "Melek"
        okunus: "melek"
        iddia: 88
        iddiaKaynak:
          ad: "Nevfel'den: Gânim Kaddûrî, s. 160"
          url: "https://dergipark.org.tr/en/download/article-file/211634"
        gruplar:
          - tur: "yalin"
            bicimler:
              - b: "مَلَكٌ"
                a: "6:8 6:50 11:12 11:31 12:31 25:7"
              - b: "مَلَكًا"
                a: "6:8 6:9 17:95"
              - b: "وَٱلْمَلَكُ"
                a: "69:17 89:22"
              - b: "مَّلَكُ"
                a: "32:11"
              - b: "مَّلَكٍ"
                a: "53:26"
          - tur: "ikil"
            bicimler:
              - b: "ٱلْمَلَكَيْنِ"
                a: "2:102"
              - b: "مَلَكَيْنِ"
                a: "7:20"
          - tur: "cogul"
            bicimler:
              - b: "ٱلْمَلَٰٓئِكَةُ"
                a: >-
                  2:248 3:39 3:42 3:45 4:97 4:172 6:158 8:50 15:30 16:28 16:32 16:33 21:103 25:21 25:25 38:73 41:30
                  43:53 47:27 70:4 97:4
              - b: "وَٱلْمَلَٰٓئِكَةُ"
                a: "2:210 3:18 4:166 6:93 13:13 13:23 16:49 42:5 66:4 78:38"
              - b: "لِلْمَلَٰٓئِكَةِ"
                a: "2:30 2:34 7:11 15:28 17:61 18:50 20:116 34:40 38:71"
              - b: "ٱلْمَلَٰٓئِكَةَ"
                a: "3:80 6:111 15:8 16:2 25:22 37:150 39:75 43:19 53:27"
              - b: "ٱلْمَلَٰٓئِكَةِ"
                a: "2:31 3:124 3:125 8:9 8:12 17:40 22:75 35:1"
              - b: "وَٱلْمَلَٰٓئِكَةِ"
                a: "2:161 2:177 3:87 17:92"
              - b: "وَمَلَٰٓئِكَتِهِۦ"
                a: "2:98 2:285 4:136"
              - b: "مَلَٰٓئِكَةً"
                a: "23:24 41:14 74:31"
              - b: "مَلَٰٓئِكَةٌ"
                a: "17:95 66:6"
              - b: "بِٱلْمَلَٰٓئِكَةِ"
                a: "15:7"
              - b: "وَمَلَٰٓئِكَتُهُۥ"
                a: "33:43"
              - b: "وَمَلَٰٓئِكَتَهُۥ"
                a: "33:56"
              - b: "مَّلَٰٓئِكَةً"
                a: "43:60"
      - id: "seytan"
        ad: "Şeytan"
        okunus: "şeytân"
        iddia: 88
        iddiaKaynak:
          ad: "Nevfel'den: Gânim Kaddûrî, s. 160"
          url: "https://dergipark.org.tr/en/download/article-file/211634"
        gruplar:
          - tur: "yalin"
            bicimler:
              - b: "ٱلشَّيْطَٰنُ"
                a: >-
                  2:36 2:268 2:275 3:155 3:175 4:38 4:60 4:120 5:91 6:43 6:68 7:20 7:27 7:175 8:48 12:42 12:100 14:22
                  16:63 17:27 17:64 18:63 20:120 22:52x2 22:53 25:29 27:24 29:38 31:21 38:41 43:62 47:25 58:19
              - b: "ٱلشَّيْطَٰنِ"
                a: >-
                  2:168 2:208 3:36 4:76x2 5:90 6:142 7:200 7:201 8:11 16:98 24:21x2 28:15 41:36 58:10 58:19x2 59:16
              - b: "ٱلشَّيْطَٰنَ"
                a: "4:83 4:119 7:22 12:5 17:53x2 19:44x2 35:6 36:60"
              - b: "شَيْطَٰنٍ"
                a: "15:17 22:3 37:7 81:25"
              - b: "شَيْطَٰنًا"
                a: "4:117 43:36"
              - b: "لِلشَّيْطَٰنِ"
                a: "19:45"
          - tur: "cogul"
            bicimler:
              - b: "ٱلشَّيَٰطِينَ"
                a: "2:102 6:121 7:27 7:30 19:83"
              - b: "ٱلشَّيَٰطِينُ"
                a: "2:102 6:71 26:210 26:221"
              - b: "ٱلشَّيَٰطِينِ"
                a: "17:27 21:82 23:97 37:65"
              - b: "وَٱلشَّيَٰطِينَ"
                a: "19:68 38:37"
              - b: "شَيَٰطِينِهِمْ"
                a: "2:14"
              - b: "شَيَٰطِينَ"
                a: "6:112"
              - b: "لِّلشَّيَٰطِينِ"
                a: "67:5"
      - id: "dunya"
        ad: "Dünya"
        okunus: "dünyâ"
        iddia: 115
        iddiaKaynak:
          ad: "Nevfel'den: Gânim Kaddûrî, s. 160"
          url: "https://dergipark.org.tr/en/download/article-file/211634"
        gruplar:
          - tur: "yalin"
            bicimler:
              - b: "ٱلدُّنْيَا"
                a: >-
                  2:85 2:86 2:114 2:130 2:200 2:201 2:204 2:212 2:217 2:220 3:14 3:22 3:45 3:56 3:117 3:145 3:148
                  3:152 4:74 4:77 4:94 4:109 4:134x2 5:33 5:41 6:29 6:70 6:130 7:32 7:51 7:152 7:156 8:42 8:67 9:38x2
                  9:55 9:69 9:74 9:85 10:7 10:23 10:24 10:64 10:70 10:88 10:98 11:15 11:60 12:101 13:26x2 13:34 14:3
                  14:27 16:30 16:41 16:107 16:122 18:28 18:45 18:46 18:104 20:131 22:9 22:11 22:15 23:33 23:37 24:14
                  24:19 24:23 24:33 28:42 28:60 28:61 28:77 28:79 29:25 29:27 30:7 31:15 31:33 33:28 33:57 35:5 37:6
                  39:10 39:26 40:39 40:43 40:51 41:12 41:16 41:31 42:20 42:36 43:32 43:35 45:24 45:35 46:20 47:36
                  53:29 57:20 59:3 67:5 79:38 87:16
              - b: "ٱلدُّنْيَآ"
                a: "3:185 6:32 20:72 29:64 57:20"
      - id: "ahiret"
        ad: "Âhiret"
        okunus: "âhire"
        iddia: 115
        iddiaKaynak:
          ad: "Nevfel'den: Gânim Kaddûrî, s. 160"
          url: "https://dergipark.org.tr/en/download/article-file/211634"
        gruplar:
          - tur: "yalin"
            bicimler:
              - b: "ٱلْـَٔاخِرَةِ"
                a: >-
                  2:102 2:114 2:130 2:200 2:201 3:77 3:85 3:145 3:148 3:176 5:5 5:33 5:41 7:147 7:156 9:38x2 10:64
                  11:16 11:22 11:103 12:57 12:109 13:26 13:34 14:3 14:27 16:30 16:41 16:107 16:109 16:122 17:7 17:72
                  17:104 20:127 23:33 27:5 27:66 29:27 30:7 30:16 34:1 38:7 39:26 40:43 41:16 41:31 42:20x2 57:20 59:3
                  60:13 68:33 79:25
              - b: "بِٱلْـَٔاخِرَةِ"
                a: >-
                  2:86 4:74 6:92 6:113 6:150 7:45 11:19 12:37 16:22 16:60 17:10 17:45 23:74 27:3 27:4 31:4 34:8 34:21
                  39:45 41:7 53:27
              - b: "وَٱلْـَٔاخِرَةِ"
                a: "2:217 2:220 3:22 3:45 3:56 4:134 9:69 9:74 12:101 22:15 24:14 24:19 24:23 28:70 33:57"
              - b: "ٱلْـَٔاخِرَةَ"
                a: "3:152 8:67 17:19 28:77 29:20 29:64 33:29 39:9 40:39 74:53 75:21"
              - b: "ٱلْـَٔاخِرَةُ"
                a: "2:94 6:32 7:169 28:83 53:25"
              - b: "وَٱلْـَٔاخِرَةُ"
                a: "4:77 43:35 87:17"
              - b: "وَلَلْـَٔاخِرَةُ"
                a: "17:21 93:4"
              - b: "وَبِٱلْـَٔاخِرَةِ"
                a: "2:4"
              - b: "وَٱلْـَٔاخِرَةَ"
                a: "22:11"
              - b: "لَلْـَٔاخِرَةَ"
                a: "92:13"
      - id: "gunduz"
        ad: "Gündüz"
        okunus: "nehâr"
        gruplar:
          - tur: "yalin"
            bicimler:
              - b: "وَٱلنَّهَارِ"
                a: "2:164 2:274 3:190 6:13 10:6 21:42 23:80 30:23 34:33 41:38 45:5 91:3 92:2"
              - b: "ٱلنَّهَارِ"
                a: "3:27 3:72 10:45 11:114 17:12 20:130 22:61 31:29 35:13 36:40 39:5 57:6 73:7"
              - b: "ٱلنَّهَارَ"
                a: "3:27 7:54 13:3 22:61 25:47 28:72 31:29 35:13 36:37 39:5 57:6 78:11"
              - b: "وَٱلنَّهَارَ"
                a: "10:67 14:33 16:12 17:12 21:20 21:33 24:44 25:62 27:86 28:73 40:61 73:20"
              - b: "بِٱلنَّهَارِ"
                a: "6:60 13:10"
              - b: "نَهَارًا"
                a: "10:24 10:50"
              - b: "وَٱلنَّهَارُ"
                a: "41:37"
              - b: "نَّهَارٍۭ"
                a: "46:35"
              - b: "وَنَهَارًا"
                a: "71:5"
      - id: "gece"
        ad: "Gece"
        okunus: "leyl"
        gruplar:
          - tur: "yalin"
            bicimler:
              - b: "ٱلَّيْلِ"
                a: >-
                  2:164 2:187 3:27 3:113 3:190 6:13 10:6 10:27 11:81 11:114 15:65 17:12 17:78 17:79 20:130 22:61 23:80
                  31:29 34:33 35:13 39:5 39:9 45:5 50:40 51:17 52:49 57:6 73:6 73:20 76:26
              - b: "ٱلَّيْلَ"
                a: >-
                  3:27 6:96 7:54 10:67 13:3 14:33 16:12 17:12 21:20 21:33 22:61 24:44 25:47 25:62 27:86 28:71 28:73
                  31:29 35:13 39:5 40:61 57:6 73:2 73:20 78:10
              - b: "وَٱلَّيْلِ"
                a: "74:33 81:17 84:17 89:4 91:4 92:1 93:2"
              - b: "بِٱلَّيْلِ"
                a: "2:274 6:60 13:10 21:42 30:23 41:38"
              - b: "لَيْلًا"
                a: "10:24 17:1 44:23 71:5 76:26"
              - b: "ٱلَّيْلُ"
                a: "6:76 36:37 36:40 41:37"
              - b: "بِلَيْلٍ"
                a: "28:72"
              - b: "وَبِٱلَّيْلِ"
                a: "37:138"
          - tur: "leyle"
            bicimler:
              - b: "لَيْلَةً"
                a: "2:51 7:142x2"
              - b: "لَيْلَةُ"
                a: "97:2 97:3"
              - b: "لَيْلَةَ"
                a: "2:187"
              - b: "لَيْلَةٍ"
                a: "44:3"
              - b: "لَيْلَةِ"
                a: "97:1"
          - tur: "zamirli"
            bicimler:
              - b: "لَيْلَهَا"
                a: "79:29"
          - tur: "cogul"
            bicimler:
              - b: "لَيَالٍ"
                a: "19:10 69:7"
              - b: "لَيَالِىَ"
                a: "34:18"
              - b: "وَلَيَالٍ"
                a: "89:2"
    tabloNotu: >-
      Onay işareti, o kuralın iddia edilen sayıyı verdiğini gösterir. İddia edilen her sayı en az bir
      sütunda tutuyor; hepsi aynı sütunda birden tutmuyor. “Kadın”ın çoğulu Arapçada başka bir kökten
      gelir (nisâ, nisve); “her biçim” sütununda onlar sayıldı.
    kaynakNotu: >-
      Kelime biçimleri Tanzil metninden (Uthmani, sürüm 1.1) betikle alındı; yalnız durak işaretleri
      çıkarıldı.
    kaynak:
      ad: "Tanzil"
      url: "https://tanzil.net"
dayanaklar: ["veri", "akil", "ayet"]
etiketler: ["kelime sayıları", "mucize", "i'câz", "sayım", "delil"]
ilgili: ["kuranin-korunmasi", "mucizeler", "peygamberligin-delilleri"]
terimler: ["icaz", "tehaddi"]
adimlarBasligi: "Delil: ne saydık, ne çıktı?"
hukumAdimlari:
  - dayanak: "veri"
    metin: >-
      “Gün” (yevm) kelimesinin ek almamış tekili tam 365 kez geçer. İkil ve çoğulları da toplam 30 eder.
      Geriye iki biçim kalır: “gününüz, onların günü” gibi zamir ekliler 10, “o gün” anlamındaki bitişik
      “yevmeizin” 70 tanedir. Onları da katarsan bütün tekiller 445, bütün biçimler 475 olur.
    atiflar:
      - kaynak: "tanzil"
        yer: "Sayım sonucu: gün"
        url: "https://tanzil.net/docs/Text_License"
      - kaynak: "sorularla-islamiyet-sayisal"
        yer: "“Kelime tekrarları” listesi"
        url: >-
          https://sorularlaislamiyet.com/kaynak/mucizeler-kaynagi-kuran-i-kerimin-matematiksel-mucizesi
      - kaynak: "islamweb-349954"
        yer: "Fetva 349954"
        url: "https://islamweb.net/en/fatwa/349954"
        alinti: >-
          The word ‘day’ is mentioned in the Quran with the definite article (al) and without it and as part
          of an adverbial phrase more than 400 times.
        alintiDili: "en"
  - dayanak: "veri"
    metin: >-
      Bütün tekilleri say; tek bir kuralla beş sayı birden tutar. “Ay” (şehr) 12, “erkek” (racül) 24,
      “kadın” (imrae) 24, “dünya” 115, “âhiret” 115 kez geçer. “Kadın”ın 13 tanesi “karısı” gibi zamir
      eklidir; onlar da tekildir ve sayıya dahildir.
    atiflar:
      - kaynak: "tanzil"
        yer: "Sayım sonucu: ay, erkek, kadın, dünya, âhiret"
        url: "https://tanzil.net/docs/Text_License"
      - kaynak: "sorularla-islamiyet-sayisal"
        yer: "“Kelime tekrarları” listesi"
        url: >-
          https://sorularlaislamiyet.com/kaynak/mucizeler-kaynagi-kuran-i-kerimin-matematiksel-mucizesi
      - kaynak: "ganim-kadduri-sayi-icazi"
        yer: "s. 160"
        url: "https://dergipark.org.tr/en/download/article-file/211634"
  - dayanak: "veri"
    metin: "Tekil, ikil ve çoğul bütün biçimleriyle “melek” 88, “şeytan” da 88 kez geçer."
    atiflar:
      - kaynak: "tanzil"
        yer: "Sayım sonucu: melek, şeytan"
        url: "https://tanzil.net/docs/Text_License"
      - kaynak: "ganim-kadduri-sayi-icazi"
        yer: "s. 160"
        url: "https://dergipark.org.tr/en/download/article-file/211634"
  - dayanak: "veri"
    metin: >-
      Bu sayıları sen de bulabilirsin; kuralımız şu: Metni boşluklardan kelimelere ayırdık. “Ve”, “ile”,
      “için” gibi bitişik ön ekler ve belirlilik takısı kelimeyi değiştirmez dedik; zamir eklerini,
      “yevmeizin”i, ikilleri ve çoğulları ayrı ayrı saydık. Sonucu iki yoldan denetledik: Tanzil'in
      harekesiz metniyle ve Quranic Arabic Corpus'un kelime çözümlemesiyle. İkincisiyle on kelimenin
      hepsinde ayet ayet aynı sonuca vardık.
    atiflar:
      - kaynak: "tanzil"
        yer: "Sitedeki metin dosyası; sayım betiği: arastirma/kelime-sayilari/say.mjs"
        url: "https://tanzil.net/docs/Text_License"
      - kaynak: "quranic-arabic-corpus"
        yer: "Kelime çözümlemesi (yalnız karşılaştırma için)"
        url: "https://corpus.quran.com"
  - dayanak: "veri"
    metin: >-
      Her zıt çift eşit sayıda geçmez. “Gündüz” (nehâr) 57, “gece” ise bütün biçimleriyle 92 kez geçer.
      Geceyi yalnız ek almamış tekillerle saysan 87 olur. Kuralı değiştirince öteki kelimelerin nasıl
      değiştiğini yukarıdaki tabloda yan yana görebilirsin.
    atiflar:
      - kaynak: "tanzil"
        yer: "Sayım sonucu: gündüz, gece"
        url: "https://tanzil.net/docs/Text_License"
bolumler:
  - baslik: "Kur'an meydan okumasını neye dayandırır?"
    metin: >-
      Kur'an, kendisinden şüphe edenlere “bir benzerini getirin” diye seslenir. Buna tehaddî (meydan
      okuma) denir. Kurtubî, bu emrin muhatapların âcizliğini göstermek için olduğunu söyler. Peki hangi
      yönden? İbn Atıyye'den aktardığı cevap şudur: sözün dizilişi, anlamlarının doğruluğu ve ifadesindeki
      kesintisiz fasihlik (açık ve kusursuz anlatım).

      Kurtubî, i'câz (benzerinin getirilememesi) için on yön sayar. İlki, Arapçada ve başka dillerde
      bilinen hiçbir dizilişe benzemeyen eşsiz diziliştir. Onuncusu, içindeki her şeyin çelişkisiz bir
      uyum taşımasıdır.
    ayetler: ["2:23"]
    atiflar:
      - kaynak: "kurtubi"
        yer: "c. 1, s. 232"
        url: "https://shamela.ws/book/20855/238"
        alinti: >-
          ائْتُوا مَقْصُورٌ لِأَنَّهُ مِنْ بَابِ الْمَجِيءِ، قَالَهُ ابْنُ كَيْسَانَ. وَهُوَ أَمْرٌ مَعْنَاهُ التَّعْجِيزُ، لِأَنَّهُ تَعَالَى عَلِمَ عَجْزَهُمْ عَنْهُ
      - kaynak: "kurtubi"
        yer: "c. 1, s. 76"
        url: "https://shamela.ws/book/20855/82"
        alinti: >-
          وَجْهُ التَّحَدِّي فِي الْقُرْآنِ إِنَّمَا هُوَ بِنَظْمِهِ وَصِحَّةِ مَعَانِيهِ، وَتَوَالِي فَصَاحَةِ أَلْفَاظِهِ
      - kaynak: "kurtubi"
        yer: "c. 1, s. 73"
        url: "https://shamela.ws/book/20855/79"
        alinti: >-
          ووجوه إعجاز القرآن عَشْرَةٌ: مِنْهَا النَّظْمُ الْبَدِيعُ الْمُخَالِفُ لِكُلِّ نَظْمٍ مَعْهُودٍ فِي لِسَانِ الْعَرَبِ وَفِي غَيْرِهَا
      - kaynak: "kurtubi"
        yer: "c. 1, s. 75"
        url: "https://shamela.ws/book/20855/81"
        alinti: >-
          وَمِنْهَا: التَّنَاسُبُ فِي جَمِيعِ مَا تَضَمَّنَهُ ظَاهِرًا وَبَاطِنًا مِنْ غَيْرِ اخْتِلَافٍ
  - baslik: "Kelime uyumunu kim fark etti?"
    metin: >-
      Bu uyumu yaygınlaştıran isimlerden biri Abdürrezzâk Nevfel'dir. Gânim Kaddûrî'nin aktardığına göre
      Nevfel, 1959'da bir kitabını yazarken “dünya” ile “âhiret”in aynı sayıda geçtiğini fark etmiş, sonra
      benzer örnekleri üç kitaplık bir dizide toplamıştır. Benzer listeler bugün Türkçe sitelerde de yer
      alıyor: gün 365, günler 30, ay 12, kadın ve erkek 24.

      Gânim Kaddûrî, 19 sayısı üzerine kurulan sistemi reddeder; ama zıt anlamlı kelimelerin aynı sayıda
      geçmesini inkâr edilemeyecek bir gerçek sayar. Bu uyumu ayrı bir mucize saymayan âlimler de vardır;
      onların görüşü Derin bölümündedir.
    atiflar:
      - kaynak: "ganim-kadduri-sayi-icazi"
        yer: "s. 159-161, 172"
        url: "https://dergipark.org.tr/en/download/article-file/211634"
      - kaynak: "sorularla-islamiyet-sayisal"
        yer: "“Kelime tekrarları” listesi"
        url: >-
          https://sorularlaislamiyet.com/kaynak/mucizeler-kaynagi-kuran-i-kerimin-matematiksel-mucizesi
      - kaynak: "islam-ve-ihsan-kelime-uyumu"
        yer: "Kelime sayıları listesi"
        url: "https://www.islamveihsan.com/kuran-i-kerimde-kelime-sayilarinin-mucizevi-uyumu.html"
  - baslik: "Müslümanlar Kur'an'ı kelime kelime saydı"
    metin: >-
      Kur'an'ın kelimelerini saymak yeni bir iş değil. Süyûtî (vefatı h. 911) kendinden önceki sayımları
      aktarır ve toplam için üç sayı verir: 77.934, 77.437 ve 77.277. Farkın sebebini de nakleder:
      “Kelime” dediğin şeyin birden çok geçerli tanımı vardır ve her sayan bunlardan birini seçmiştir.
      Yani değişen metin değil, sayma kuralıdır.
    atiflar:
      - kaynak: "el-itkan"
        yer: "c. 1, s. 242"
        url: "https://shamela.ws/book/11728/235"
        alinti: >-
          وَعَدَّ قَوْمٌ كَلِمَاتِ الْقُرْآنِ سَبْعَةً وَسَبْعِينَ أَلْفَ كَلِمَةٍ وَتِسْعَمِائَةٍ وَأَرْبَعًا وَثَلَاثِينَ كَلِمَةٍ وَقِيلَ: وَأَرْبَعُمِائَةٍ وسبع وثلاثون وَمِائَتَانِ وَسَبْعٌ وَسَبْعُونَ وَقِيلَ: غَيْرُ ذلك. قيل: وَسَبَبُ الِاخْتِلَافِ فِي عَدِّ الْكَلِمَاتِ أَنَّ الْكَلِمَةَ لَهَا حَقِيقَةٌ وَمَجَازٌ وَلَفْظٌ وَرَسْمٌ وَاعْتِبَارُ كُلٍّ مِنْهَا جَائِزٌ وَكُلٌّ مِنَ الْعُلَمَاءِ اعْتَبَرَ أَحَدَ الْجَوَائِزِ
  - baslik: "Bunu bir arkadaşına nasıl anlatırsın?"
    metin: >-
      Kuralıyla birlikte söyle: “Gün kelimesi, ek almamış tekil hâliyle 365 kez geçiyor.” Arkadaşın açıp
      sayar ve aynı sayıyı bulur. Kuralı söylemezsen 445 ya da 475 bulabilir ve haklı olarak sorar.
    atiflar:
      - kaynak: "tanzil"
        yer: "Sayım sonucu: gün"
        url: "https://tanzil.net/docs/Text_License"
  - baslik: "Aynı kural bütün kelimelere uygulanınca"
    katman: "derin"
    metin: >-
      Listedeki sayılar tek bir kuralla çıkmaz. “Gün”ü 365 yapan kural zamir eklerini dışarıda bırakır;
      aynı kuralla “kadın” 11'e düşer ve erkekle eşitliği bozulur. “Kadın”ı 24 yapan kural ekleri sayar; o
      zaman “gün” 375 olur. Melek ile şeytan ise ancak ikil ve çoğullar katılınca eşitlenir (88 ve 88);
      yalnız tekiller 13 ve 70'tir. Denediğimiz dört kuralın hiçbiri listedeki bütün sayıları birden
      vermiyor.

      Nevfel'e göre sayı kesindir, yoruma açık değildir. Sayının kendisi gerçekten yoruma kapalıdır; ama
      neyi sayacağına karar vermek bir yorumdur. İddia edilen sayıları biz de baştan biliyorduk; bu yüzden
      tek bir kural seçmek yerine hepsinin sonucunu yan yana koyduk.
    atiflar:
      - kaynak: "tanzil"
        yer: "Dört kuralın karşılaştırması: Özet bölümündeki tablo"
        url: "https://tanzil.net/docs/Text_License"
      - kaynak: "ganim-kadduri-sayi-icazi"
        yer: "s. 159-161"
        url: "https://dergipark.org.tr/en/download/article-file/211634"
  - baslik: "Hoş bir incelik mi, i'câz mı?"
    katman: "derin"
    metin: >-
      İslamQA'daki cevap iki şeyi birbirinden ayırır: Hoş bir incelik (latîfe) başka, i'câz başkadır.
      Belli kelimeleri belli sayıda içeren bir kitabı herkes yazabilir, der. Kurtubî'nin saydığı on i'câz
      yönü arasında da kelimelerin kaç kez geçtiği ayrı bir yön olarak yer almaz. Onuncu yön olan
      çelişkisiz uyum genel bir ilkedir; sayı eşitliğinden söz etmez.

      Bu yüzden sayıları kesin bir mucize delili olarak sunmuyoruz. İyi niyetle söylenmiş yanlış bir
      delil, doğru bir inanca zarar verebilir: Karşındaki farklı bir sayı bulursa yalnız o sayıya değil,
      anlattığın diğer şeylere de şüpheyle bakar.

      Süyûtî, Sehâvî'nin kelime ve harf sayımında bir fayda görmediği sözünü de aktarır: Sayım, eklenip
      çıkarılabilecek bir kitapta işe yarardı; Kur'an'da ise böyle bir şey mümkün değildir.
    atiflar:
      - kaynak: "islamqa-sayisal-icaz"
        yer: "Soru 69741"
        url: "https://islamqa.info/ar/answers/69741"
        alinti: >-
          ولم يفرقوا بين " اللطيفة " و " الإعجاز " ، فتأليف كتابٍ يحتوي على عدد معيَّن من ألفاظٍ معيَّنة أمرٌ يستطيعه كل أحدٍ ، فأين الإعجاز في هذا
      - kaynak: "kurtubi"
        yer: "c. 1, s. 73"
        url: "https://shamela.ws/book/20855/79"
        alinti: >-
          ووجوه إعجاز القرآن عَشْرَةٌ: مِنْهَا النَّظْمُ الْبَدِيعُ الْمُخَالِفُ لِكُلِّ نَظْمٍ مَعْهُودٍ فِي لِسَانِ الْعَرَبِ وَفِي غَيْرِهَا
      - kaynak: "kurtubi"
        yer: "c. 1, s. 75"
        url: "https://shamela.ws/book/20855/81"
        alinti: >-
          وَمِنْهَا: التَّنَاسُبُ فِي جَمِيعِ مَا تَضَمَّنَهُ ظَاهِرًا وَبَاطِنًا مِنْ غَيْرِ اخْتِلَافٍ
      - kaynak: "el-itkan"
        yer: "c. 1, s. 242"
        url: "https://shamela.ws/book/11728/235"
        alinti: >-
          لَا أَعْلَمُ لِعَدَدِ الْكَلِمَاتِ وَالْحُرُوفِ مِنْ فَائِدَةٍ لِأَنَّ ذَلِكَ إِنْ أَفَادَ فَإِنَّمَا يُفِيدُ فِي كِتَابٍ يُمْكِنُ فِيهِ الزِّيَادَةُ وَالنُّقْصَانُ وَالْقُرْآنُ لَا يُمْكِنُ فِيهِ ذَلِكَ
  - baslik: "365 hangi takvimin sayısı?"
    katman: "derin"
    metin: >-
      “Gün” sayısı güneş yılına denk getirilir. Ama Kur'an ayların sayısını Tevbe 36'da on iki olarak
      bildirir ve Kurtubî bu ayetten, ibadet hükümlerinin Arapların bildiği ay ve yıllara göre
      belirlendiğini çıkarır. Bu ayların otuz günü aşmadığını da ekler. Otuzu aşmayan on iki ay en çok 360
      gün eder; yani 365, bu takvimin yılı değildir.

      Bu, tek başına iddiayı çürütmez; güneş yılı da Allah'ın yarattığı düzenin parçasıdır. Ama “neden
      kamerî değil de güneş yılı?” sorusu, hedef sayının da sonradan seçilebildiğini gösterir.
    ayetler: ["9:36"]
    atiflar:
      - kaynak: "kurtubi"
        yer: "c. 8, s. 133"
        url: "https://shamela.ws/book/20855/3075"
        alinti: >-
          هَذِهِ الْآيَةُ تَدُلُّ عَلَى أَنَّ الْوَاجِبَ تَعْلِيقُ الْأَحْكَامِ مِنَ الْعِبَادَاتِ وَغَيْرِهَا إِنَّمَا يَكُونُ بِالشُّهُورِ وَالسِّنِينَ الَّتِي تَعْرِفُهَا الْعَرَبُ
      - kaynak: "kurtubi"
        yer: "c. 8, s. 133"
        url: "https://shamela.ws/book/20855/3075"
        alinti: "وَشُهُورُ الْعَرَبِ لَا تَزِيدُ عَلَى ثَلَاثِينَ وَإِنْ كَانَ مِنْهَا مَا يَنْقُصُ"
  - baslik: "Sayarken karşımıza çıkan karar noktaları"
    katman: "derin"
    metin: >-
      Bir sayının arkasında küçük küçük kararlar vardır. Bizim verdiklerimiz şunlar:

      “Yaya” mı, “erkekler” mi? Bakara 239 ve Hac 27'deki “ricâl” kelimesi, bağlamda yaya olanları
      anlatır; Kurtubî bunu “râcil”in (yaya) çoğulu olarak açıklar. Bu ikisini “erkekler”den ayırdık.
      “Ayak” anlamındaki “ricl” ile “yaya asker” anlamındaki “racil” de sayılmadı.

      Her “dünya” bu dünya mı? 115 sayısına Enfâl 42'de vadinin Medine'ye yakın yamacını anlatan “dünyâ”
      da dahildir; orada kelime “daha yakın” demektir. 115 “âhiret”in içinde de Sâd 7'deki “son din”
      anlamındaki kullanım vardır. Anlama göre sayarsan 115-115 eşitliği yeniden hesap ister.

      “Kadın”ın çoğulu ne? Arapçada tekil “imrae”nin çoğulu için başka kökten “nisâ” ve “nisve”
      kullanılır. Onları katınca kadın 85, erkek 55 olur.
    atiflar:
      - kaynak: "kurtubi"
        yer: "c. 3, s. 223"
        url: "https://shamela.ws/book/20855/1131"
        alinti: >-
          وَالرِّجَالُ جَمْعُ رَاجِلٍ أَوْ رَجُلٍ مِنْ قَوْلِهِمْ: رَجِلَ الْإِنْسَانُ يَرْجَلُ رَجَلًا إِذَا عَدِمَ الْمَرْكُوبَ وَمَشَى عَلَى قَدَمَيْهِ
      - kaynak: "kurtubi"
        yer: "c. 12, s. 38"
        url: "https://shamela.ws/book/20855/4528"
        alinti: "رِجالًا\" جَمْعُ رَاجِلٍ مِثْلُ تَاجِرٍ وَتِجَارٍ، وَصَاحِبٍ وَصِحَابٍ"
      - kaynak: "kurtubi"
        yer: "c. 8, s. 21"
        url: "https://shamela.ws/book/20855/2963"
        alinti: "فَالدُّنْيَا كَانَتْ مِمَّا يَلِي الْمَدِينَةَ، وَالْقُصْوَى مِمَّا يَلِي مَكَّةَ"
      - kaynak: "kurtubi"
        yer: "c. 15, s. 152"
        url: "https://shamela.ws/book/20855/5693"
        alinti: "يَعْنُونَ مِلَّةَ عِيسَى النَّصْرَانِيَّةَ وَهِيَ آخِرُ الْمِلَلِ"
  - baslik: "İstatistik ne der?"
    katman: "derin"
    metin: >-
      Sonucu gördükten sonra kural seçmek, istatistikte iyi bilinen bir tuzaktır. Gelman ve Loken buna
      “çatallanan yollar bahçesi” der: Araştırmacı hile yapmasa, yalnız tek bir hesap yapsa bile, veriye
      göre verdiği makul kararlar sahte bir anlamlılık üretebilir.

      Benzer bir tartışma Tevrat için yaşandı. Tekvin metninde gelecekteki olayların harf dizileriyle
      şifrelendiğini öne süren bir makale 1994'te yayımlandı; 1999'da aynı dergide çıkan bir çalışma,
      sonucun deney tasarlanırken yapılan seçimleri yansıttığını savundu. Bir ölçüt, hangi kitaba
      uygulanırsa uygulansın aynı kalmalıdır.

      Bir de şu var: Bizim metnimizde harekesiz yazılışıyla birbirinden farklı 14.877 kelime biçimi
      bulunuyor. Bunların 53 tanesi tam 12, 14 tanesi tam 24 kez geçiyor. Bu kadar geniş bir havuzda eşit
      sayılı çiftler bulmak tek başına şaşırtıcı değildir.
    atiflar:
      - kaynak: "gelman-loken-2013"
        yer: "s. 1"
        url: "http://www.stat.columbia.edu/~gelman/research/unpublished/p_hacking.pdf"
        alinti: >-
          it's easy to find a p < .05 comparison even if nothing is going on, if you look hard enough
        alintiDili: "en"
      - kaynak: "mckay-1999"
        yer: "Özet (abstract)"
        url: "https://users.cecs.anu.edu.au/~bdm/codes/statsci/"
        alinti: >-
          their result merely reflects on the choices made in designing their experiment and collecting the
          data for it
        alintiDili: "en"
      - kaynak: "tanzil"
        yer: "Sayım sonucu: kelime biçimlerinin sıklığı"
        url: "https://tanzil.net/docs/Text_License"
itirazlar:
  - itiraz: >-
      Kuralı sonuca göre seçmişsiniz. “Gün” 365 olsun diye “gününüz” ve “o gün” atılıyor, ama “kadın” 24
      olsun diye “karısı” sayılıyor. Melek ile şeytan için de üçüncü bir kural gerekiyor. Gündüz ile gece
      zaten tutmuyor. Yeterince kural denersen her sayıyı bulursun.
    cevap: >-
      Sayılar uydurma değil; metinden çıkıyor ve herkes denetleyebilir. “Yevm”in ek almamış tekilini
      saymak doğal bir kuraldır ve sonuç tam 365'tir. Aynı kural “ay” için 12, “erkek” için 24, “dünya” ve
      “âhiret” için 115 verir. “Yevmeizin” de bitişik yazılan ayrı bir biçimdir. Gânim Kaddûrî gibi, 19
      sayısı üzerine kurulan sistemi reddettiği hâlde zıt anlamlı kelimelerdeki eşitliği gerçek ve anlamlı
      bulan araştırmacılar vardır.

      İtirazın haklı yanı da var. “Kadın 24” ile “melek-şeytan 88” başka kurallarla çıkıyor. Kuralın
      önceden konduğunu gösteren bir şey de görmedik: Fehd er-Rûmî, 365 için “gününüz”, “onların günü” ve
      “o gün”ün, hesap tutmayacağı için bırakıldığını söyler. Gündüz-gece çifti, baktığımız iki Türkçe
      listede hiç anılmıyor. Bu yüzden kuralları gizlemedik, yan yana koyduk.

      Cevabın sınırı: Bu sayım, sayıların metinde bulunduğunu gösterir; bunun bir mucize olduğunu
      ispatlamaya yetmez.
    atiflar:
      - kaynak: "ganim-kadduri-sayi-icazi"
        yer: "s. 172"
        url: "https://dergipark.org.tr/en/download/article-file/211634"
      - kaynak: "islamqa-sayisal-icaz"
        yer: "Soru 69741; er-Rûmî'nin İttihâcâtü't-tefsîr (2/699-700) adlı eserinden naklen"
        url: "https://islamqa.info/ar/answers/69741"
        alinti: >-
          إن لفظ اليوم ورد في القرآن ( 365 ) مرة بعدد أيام السنة ، وقد جمع لإثبات هذا لفظي " اليوم " ، " يوماً " وترك " يومكم " و " يومهم " و " يومئذ " ؛ لأنه لو فعل لاختلف الحساب عليه
      - kaynak: "islamqa-sayisal-icaz"
        yer: "Soru 69741; Eşref Katane'nin kitabından (s. 197) naklen"
        url: "https://islamqa.info/ar/answers/69741"
        alinti: >-
          وأن هذه الكتب تقوم باعتماد شروط توجيهية حيناً وانتقائية حيناً آخر ، من أجل إثبات صحة وجهة نظر بشكل يسوق القارئ إلى النتائج المحددة سلفاً
      - kaynak: "sorularla-islamiyet-sayisal"
        yer: "“Kelime tekrarları” listesi"
        url: >-
          https://sorularlaislamiyet.com/kaynak/mucizeler-kaynagi-kuran-i-kerimin-matematiksel-mucizesi
      - kaynak: "islam-ve-ihsan-kelime-uyumu"
        yer: "Kelime sayıları listesi"
        url: "https://www.islamveihsan.com/kuran-i-kerimde-kelime-sayilarinin-mucizevi-uyumu.html"
  - itiraz: >-
      Sayılar kurala göre değişiyorsa Müslümanların anlattığı mucize boş çıktı. Öyleyse Kur'an'ın ilahî
      kaynaklı olduğu iddiası da çöker.
    cevap: >-
      Çökmez; çünkü o iddia kelime sayısına dayanmıyor. Kurtubî'nin saydığı i'câz yönleri diziliş, üslup,
      gaybdan haber, hükümler ve çelişkisizlik gibi başlıklardır. Kelime sayılarını mucize saymayı
      eleştirenlerin bir kısmı da Kur'an'ın mucize oluşuna inanan Müslüman âlimlerdir; itirazları inanca
      değil, yönteme yöneliktir.

      Kelime sayısı i'câzı ne ayakta tutar ne de yıkar; o delilin gücü kendi zemininde, ayrıca konuşulur.
    atiflar:
      - kaynak: "kurtubi"
        yer: "c. 1, s. 73"
        url: "https://shamela.ws/book/20855/79"
        alinti: >-
          ووجوه إعجاز القرآن عَشْرَةٌ: مِنْهَا النَّظْمُ الْبَدِيعُ الْمُخَالِفُ لِكُلِّ نَظْمٍ مَعْهُودٍ فِي لِسَانِ الْعَرَبِ وَفِي غَيْرِهَا
      - kaynak: "islamqa-sayisal-icaz"
        yer: "Soru 69741"
        url: "https://islamqa.info/ar/answers/69741"
        alinti: >-
          ولم يفرقوا بين " اللطيفة " و " الإعجاز " ، فتأليف كتابٍ يحتوي على عدد معيَّن من ألفاظٍ معيَّنة أمرٌ يستطيعه كل أحدٍ ، فأين الإعجاز في هذا
gorusler:
  - sahip: "Abdürrezzâk Nevfel"
    gorus: >-
      Kelimeler arasındaki sayı dengesi Kur'an'ın tamamını kapsar ve onun vahiy olduğuna delildir.
      (Kitabın kendisine ulaşamadık; görüşü Gânim Kaddûrî'nin aktarımıyla veriyoruz.)
    atiflar:
      - kaynak: "ganim-kadduri-sayi-icazi"
        yer: "s. 159-161"
        url: "https://dergipark.org.tr/en/download/article-file/211634"
  - sahip: "Gânim Kaddûrî el-Hamed"
    gorus: >-
      Zıt anlamlı kelimelerin aynı sayıda geçmesini inkâr edilemeyecek bir gerçek ve Peygamberimizin
      doğruluğuna işaret sayar; 19 sayısına dayanan i'câz iddiasını ise asılsız bir kurgu olarak görür.
    atiflar:
      - kaynak: "ganim-kadduri-sayi-icazi"
        yer: "s. 172"
        url: "https://dergipark.org.tr/en/download/article-file/211634"
  - sahip: "Salâh el-Hâlidî"
    gorus: >-
      Nevfel'in hesaplarının çoğunu doğru ve güzel bulur, ama bu uyumu “sayı i'câzı” saymakta ona
      katılmaz. (Gânim Kaddûrî'nin aktarımı.)
    atiflar:
      - kaynak: "ganim-kadduri-sayi-icazi"
        yer: "s. 161"
        url: "https://dergipark.org.tr/en/download/article-file/211634"
  - sahip: "Eşref Katane ve Fehd er-Rûmî"
    gorus: >-
      Sayı i'câzı kitaplarının kimi zaman yönlendirici, kimi zaman seçici şartlarla sayıp okuyucuyu
      önceden belirlenmiş sonuca götürdüğünü söylerler. (İslamQA'daki alıntıdan.)
    atiflar:
      - kaynak: "islamqa-sayisal-icaz"
        yer: "Soru 69741; Eşref Katane'nin kitabından (s. 197) naklen"
        url: "https://islamqa.info/ar/answers/69741"
        alinti: >-
          وأن هذه الكتب تقوم باعتماد شروط توجيهية حيناً وانتقائية حيناً آخر ، من أجل إثبات صحة وجهة نظر بشكل يسوق القارئ إلى النتائج المحددة سلفاً
      - kaynak: "islamqa-sayisal-icaz"
        yer: "Soru 69741; er-Rûmî'nin İttihâcâtü't-tefsîr (2/699-700) adlı eserinden naklen"
        url: "https://islamqa.info/ar/answers/69741"
        alinti: >-
          إن لفظ اليوم ورد في القرآن ( 365 ) مرة بعدد أيام السنة ، وقد جمع لإثبات هذا لفظي " اليوم " ، " يوماً " وترك " يومكم " و " يومهم " و " يومئذ " ؛ لأنه لو فعل لاختلف الحساب عليه
---
