import type { TopicSoruTipleri } from "./types";

// Dörtgenler (TYT · Temel Geometri). Teacher's catalogue of how ÖSYM asks this
// topic. Ordered easy→hard. Every örnek is hand-verified; celdiriciler map each
// classic wrong answer to the exact mistake that produces it. Geometri soruları
// şekilli sorulardır; örneklerde şekil sözel olarak tarif edilir.
const kb: TopicSoruTipleri = {
  slug: "dortgenler-tyt",
  durum: "verified", // → "verified" after teacher sign-off
  tipler: [
    {
      id: "dortgenler-tyt-01-ic-acilar",
      ad: "Dörtgende iç açılar toplamı 360° (oranlı / eksik açı)",
      aciklama:
        "Dörtgenin iç açıları oran ya da birbirine bağlı ifadelerle verilir; bir açı istenir. Konunun ısınma sorusu.",
      yontem: [
        "Dörtgenin iç açıları toplamı HER ZAMAN 360°'dir (üçgendeki 180° ile karıştırma).",
        "Oran verilmişse açıları 2k, 3k, 4k, 6k gibi yaz; toplamı 360°'ye eşitle.",
        "k'yı bul, istenen açıyı hesapla; bulduğun dört açının toplamını 360° ile sağla.",
      ],
      celdiriciler: [
        { hata: "İç açılar toplamını üçgendeki gibi 180° almak", uretir: "Tüm açılar doğrunun yarısı — ör. 144° yerine 72°" },
        { hata: "En büyük açı istenirken en küçük payın açısını vermek", uretir: "Oranın küçük ucundaki açı — ör. 144° yerine 48°" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "Bir dörtgenin iç açıları 2, 3, 4 ve 6 sayılarıyla orantılıdır. En büyük iç açı kaç derecedir?",
        cevap: "2k+3k+4k+6k=15k=360° ⇒ k=24°, en büyük açı 6·24=144°",
      },
    },
    {
      id: "dortgenler-tyt-02-kare-dikdortgen-cevre-alan",
      ad: "Kare ve dikdörtgende çevre–alan ilişkisi",
      aciklama:
        "Çevre verilip alan (ya da tersi) istenir; kenarlar arasında kat/fark ilişkisi kurulur. Çevre formülündeki 2 çarpanı kritik.",
      yontem: [
        "Dikdörtgende Çevre = 2(a+b), Alan = a·b; karede Çevre = 4a, Alan = a².",
        "Kenar ilişkisini tek bilinmeyenle yaz (ör. uzun kenar = 2a).",
        "Çevre denkleminden kenarı bul, alanı hesapla.",
      ],
      celdiriciler: [
        { hata: "Çevreyi 2(a+b) yerine a+b almak", uretir: "Kenarlar 2 kat, alan 4 kat büyük — ör. 72 yerine 288" },
        { hata: "Çevre ile alanı karıştırıp kenar toplamını alan sanmak", uretir: "Alan yerine yarım çevre değeri — ör. 72 yerine 18" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "Çevresi 36 birim olan bir dikdörtgenin uzun kenarı, kısa kenarının 2 katıdır. Bu dikdörtgenin alanı kaç birim karedir?",
        cevap: "2(a+2a)=36 ⇒ 6a=36 ⇒ a=6; alan = 6·12 = 72",
      },
    },
    {
      id: "dortgenler-tyt-03-paralelkenar",
      ad: "Paralelkenar özellikleri (açılar, köşegen, alan)",
      aciklama:
        "Paralelkenarda karşı açıların eşitliği, ardışık açıların bütünlerliği (180°), köşegenlerin birbirini ortalaması veya Alan = taban·yükseklik kullanılır.",
      yontem: [
        "Karşı açılar eşit, ardışık (komşu) açılar bütünler: m(A)+m(B)=180°.",
        "Köşegenler birbirini ORTALAR (dik kesişmek zorunda değildir).",
        "Alan = taban · o tabana ait yükseklik; iki farklı taban–yükseklik çifti aynı alanı verir.",
      ],
      celdiriciler: [
        { hata: "Komşu açıları da eşit sanmak (m(A)=m(B) almak)", uretir: "Verilen farkı yok sayan değer — ör. 70° yerine 90°" },
        { hata: "Komşu açıların toplamını 90° almak", uretir: "Bütünler yerine tümler açı — ör. 70° yerine 25°" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      kombinasyon: ["ucgenler-tyt"],
      ornek: {
        soru: "ABCD paralelkenarında m(A), m(B)'den 40° büyüktür. Buna göre m(B) kaç derecedir?",
        cevap: "m(A)+m(B)=180° ve m(A)=m(B)+40° ⇒ 2·m(B)+40°=180° ⇒ m(B)=70°",
      },
    },
    {
      id: "dortgenler-tyt-04-eskenar-dortgen",
      ad: "Eşkenar dörtgen: dik köşegenler ve alan = e·f/2",
      aciklama:
        "Köşegenleri verilen eşkenar dörtgende alan, kenar veya çevre istenir. Köşegenler birbirini DİK ortalar; yarım köşegenlerle Pisagor kurulur.",
      yontem: [
        "Alan = (e·f)/2 — köşegen çarpımının yarısı.",
        "Kenar için yarım köşegenlerle dik üçgen kur: a² = (e/2)² + (f/2)².",
        "Çevre = 4a; dört kenar eşittir.",
      ],
      celdiriciler: [
        { hata: "Alanda köşegen çarpımını 2'ye bölmemek", uretir: "Doğru alanın 2 katı — ör. 96 yerine 192" },
        { hata: "Kenarı bulurken köşegenlerin tamamıyla Pisagor kurmak", uretir: "√(12²+16²)=20 — kenar 10 yerine 20" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      kombinasyon: ["dik-ucgen-pisagor"],
      ornek: {
        soru: "Köşegen uzunlukları 12 ve 16 birim olan eşkenar dörtgenin alanı kaç birim karedir?",
        cevap: "Alan = (12·16)/2 = 96 (kenar istenseydi: a=√(6²+8²)=10)",
      },
    },
    {
      id: "dortgenler-tyt-05-yamuk",
      ad: "Yamukta orta taban ve alan",
      aciklama:
        "Paralel kenarları (alt–üst taban) ve yüksekliği verilen yamukta alan ya da orta taban istenir. Orta taban = tabanların aritmetik ortalaması.",
      yontem: [
        "Orta taban = (alt taban + üst taban)/2.",
        "Alan = orta taban · yükseklik = ((a+c)/2)·h.",
        "Yükseklik, paralel kenarlar ARASINDAKİ dik uzaklıktır; yan kenar yükseklik değildir.",
      ],
      celdiriciler: [
        { hata: "Taban toplamını 2'ye bölmeden yükseklikle çarpmak", uretir: "Doğru alanın 2 katı — ör. 80 yerine 160" },
        { hata: "Orta tabanı tabanların FARKININ yarısı almak", uretir: "(14−6)/2=4 ile alan 32 — 80 yerine 32" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "Alt tabanı 14, üst tabanı 6 ve yüksekliği 8 birim olan yamuğun alanı kaç birim karedir?",
        cevap: "Alan = ((14+6)/2)·8 = 10·8 = 80",
      },
    },
    {
      id: "dortgenler-tyt-08-cokgen-zinciri-kenar-sayma",
      ad: "Düzgün çokgen zincirinde kenar sayma (yeni tanımlı sayı)",
      aciklama:
        "Eş düzgün çokgenler birer kenarları ortak olacak biçimde yan yana dizilir ve zincirdeki farklı kenarların sayısına bir ad verilir. Bu sayının belirli bir değer olabileceği çokgen türü sorulur. Geometri bilgisi neredeyse gerekmez: kural bir kez yazılınca soru bölünebilme sorusuna döner.",
      yontem: [
        "k tane n kenarlı çokgende toplam k ⋅ n kenar vardır; her ortak kenar iki kez sayılmıştır.",
        "Zincirde k − 1 ortak kenar olur: farklı kenar sayısı k ⋅ n − (k − 1) = k ⋅ (n − 1) + 1.",
        "Verilen değerden 1 çıkar: kalan sayı n − 1'e tam bölünmelidir.",
        "Şıklardaki her çokgen için n − 1'i dene.",
      ],
      celdiriciler: [
        { hata: "Ortak kenarları hiç düşmemek (k ⋅ n = 78 aramak)", uretir: "Üçgen ya da altıgen" },
        { hata: "Ortak kenarları iki kez düşmek (k ⋅ n − 2(k − 1))", uretir: "Üçgen, kare ya da altıgen" },
        { hata: "1 çıkarmayı unutup 78'i n − 1'e bölmek", uretir: "Üçgen ya da kare" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      kombinasyon: ["bolme-bolunebilme"],
      ornek: {
        soru: "Belirli sayıdaki eş düzgün çokgenin birer kenarları ortak olacak biçimde yan yana çizilmesiyle bir zincir oluşturuluyor. Zincirde çizilen farklı kenarların toplam sayısına zincirin kenar sayısı deniyor; örneğin üç düzgün altıgenden oluşan zincirin kenar sayısı 16'dır. Buna göre aşağıdaki çokgenlerden hangisiyle kenar sayısı 78 olan bir zincir oluşturulabilir? A) Eşkenar üçgen  B) Kare  C) Düzgün beşgen  D) Düzgün altıgen  E) Düzgün sekizgen",
        cevap: "k çokgenli zincirde kenar sayısı k ⋅ (n − 1) + 1'dir (3 ⋅ 5 + 1 = 16 ✓). k ⋅ (n − 1) = 77 olmalı. 77; 2, 3, 4 ve 5'e bölünmez, 7'ye bölünür ⇒ n = 8, k = 11 ⇒ cevap E",
      },
    },
    {
      id: "dortgenler-tyt-09-nokta-etrafinda-deltoidler",
      ad: "Bir nokta etrafında birleşen eş deltoidler (köşegen uzunluğu)",
      aciklama:
        "Eş deltoidler, kısa kenarları ortak olacak biçimde bir nokta etrafında boşluk kalmadan birleştirilir. Bu, deltoidin o köşedeki açısını belirler: 360° deltoid sayısına bölünür. Açı bilinince kısa köşegen ve uzun köşegenin iki parçası dik üçgenlerle bulunur.",
      yontem: [
        "Ortak noktadaki açıyı bul: 360° ⁄ deltoid sayısı (üç deltoid için 120°).",
        "Uzun köşegen bu açıyı ikiye böler ve kısa köşegeni dik keser: kısa kenarlı dik üçgende 60° vardır.",
        "Kısa köşegenin yarısını ve uzun köşegenin ortak noktaya yakın parçasını bul (30-60-90).",
        "Uzun kenarlı dik üçgende Pisagor ile uzun köşegenin diğer parçasını bul ve topla.",
      ],
      celdiriciler: [
        { hata: "Uzun köşegenin yalnızca uzak parçasını (13) cevap vermek", uretir: "13" },
        { hata: "Ortak noktadaki açıyı 60° almak", uretir: "Tam sayı çıkmayan bir uzunluk" },
        { hata: "Uzun köşegeni iki kenarın toplamı sanmak (16 + 19)", uretir: "35" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      kombinasyon: ["dik-ucgen-pisagor"],
      ornek: {
        soru: "Kenar uzunlukları 19, 19, 16 ve 16 birim olan eş deltoidlerden üç tanesi, yan yana gelen her iki deltoidin birer kısa kenarı ortak olacak biçimde bir O noktası etrafında boşluk kalmadan birleştiriliyor. Buna göre deltoidlerden birinin uzun köşegeni kaç birimdir? A) 13  B) 19  C) 21  D) 24  E) 35",
        cevap: "O'daki açı 360° ⁄ 3 = 120°; uzun köşegen bunu 60° + 60° böler. Kısa kenarlı dik üçgen: hipotenüs 16 ⇒ O'ya yakın parça 8, kısa köşegenin yarısı 8√3. Uzun kenarlı dik üçgen: √(19² − 192) = √169 = 13. Uzun köşegen 8 + 13 = 21 ⇒ cevap C",
      },
    },
    {
      id: "dortgenler-tyt-10-bolmeli-dikdortgen",
      ad: "Bölmeli dikdörtgende alan–çevre ilişkisi (pencere, raf, pano)",
      aciklama:
        "Bir dikdörtgen, genişlikleri eşit büyük ve küçük dikdörtgen bölmelere ayrılmıştır. Büyük bölmenin alanı küçüğün alanının katı olarak, çevreleri arasındaki fark da sayı olarak verilir. Genişlik ortak olduğu için alan oranı yükseklik oranıdır; çevre farkı yükseklik farkının iki katıdır. Kalan bilinmeyen (genişlik) ayrı bir alan bilgisinden bulunur.",
      yontem: [
        "Ortak genişliğe w, küçük bölmenin yüksekliğine h de.",
        "Alan oranından büyük bölmenin yüksekliğini yaz (3 katı ise 3h).",
        "Çevre farkı = 2 × yükseklik farkı: buradan h'yi bul.",
        "Verilen toplam alanı w cinsinden yaz, w'yi çöz ve istenen çevreyi hesapla.",
      ],
      celdiriciler: [
        { hata: "Çevre farkını yükseklik farkına eşit almak (2 ile çarpmayı unutmak)", uretir: "h = 20 ile yanlış ölçüler" },
        { hata: "Kapatılan kısımları görünen alandan düşmemek", uretir: "Daha küçük bir genişlik" },
        { hata: "Küçük bölme yerine büyük bölmenin çevresini vermek", uretir: "100" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "Bir pencere, üstte yan yana duran 2 özdeş büyük ve altta ikişerli iki sıra hâlinde duran 4 özdeş küçük dikdörtgen bölmeden oluşmaktadır; bütün bölmelerin genişlikleri eşittir. Bir büyük bölmenin alanı bir küçük bölmenin alanının 3 katı, çevresi ise bir küçük bölmenin çevresinden 40 cm fazladır. Büyük bölmelerden birinin üstten 12 cm'lik, diğerinin üstten 8 cm'lik kısmı perdeyle kapatıldığında pencerenin görünen kısımlarının alanları toplamı 1600 cm² oluyor. Buna göre küçük bölmelerden birinin çevresi kaç cm'dir? A) 50  B) 60  C) 70  D) 80  E) 100",
        cevap: "Genişlik w, küçük yükseklik h ⇒ büyük yükseklik 3h. Çevre farkı 2(3h − h) = 40 ⇒ h = 10, büyük yükseklik 30. Görünen alan: (30 − 12)w + (30 − 8)w + 4 ⋅ 10w = 80w = 1600 ⇒ w = 20. Küçük bölmenin çevresi 2(20 + 10) = 60 ⇒ cevap B",
      },
    },
    {
      id: "dortgenler-tyt-11-yamuklardan-kemer",
      ad: "Eş ikizkenar yamuklardan kemer (dış açıdan iç açıya)",
      aciklama:
        "Eş ikizkenar yamuklar, yan kenarları ortak olacak biçimde birleştirilerek düz bir zemine oturan yarım halka (kemer) oluşturur. Yan kenarların uzantıları ortak bir merkezde buluşur; kemer 180° taradığı için her yamuk merkezde 180° ⁄ yamuk sayısı kadar açı görür. Yamuğun taban açıları bu açıdan bulunur.",
      yontem: [
        "Bir yamuğun merkezde gördüğü açıyı bul: 180° ⁄ yamuk sayısı.",
        "Yan kenarların uzantıları ile uzun taban ikizkenar bir üçgen oluşturur: tepe açısı az önce bulunan açıdır.",
        "Küçük iç açı (uzun tabandaki açı) = (180° − tepe açısı) ⁄ 2.",
        "Büyük iç açı bunun 180°'ye tamamlayanıdır.",
      ],
      celdiriciler: [
        { hata: "Kemerin tam çember taradığını varsaymak (360° ⁄ 18 = 20°)", uretir: "80" },
        { hata: "Büyük iç açıyı cevap diye vermek", uretir: "95" },
        { hata: "Merkez açıyı 180°'den çıkarıp ikiye bölmeyi unutmak", uretir: "170" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "18 tane eş ikizkenar yamuk, yan kenarları ortak olacak ve aralarında boşluk kalmayacak biçimde birleştirilerek iki ucu düz bir zemine oturan bir kemer çiziliyor; yamukların kısa tabanları kemerin iç tarafında, uzun tabanları dış tarafındadır. Buna göre bu yamuklardan birinin en küçük iç açısı kaç derecedir? A) 80  B) 82  C) 85  D) 88  E) 95",
        cevap: "Kemer 180° tarar ⇒ her yamuğun yan kenarları arasındaki açı 180° ⁄ 18 = 10°. Küçük iç açı (180° − 10°) ⁄ 2 = 85° ⇒ cevap C",
      },
    },
    {
      id: "dortgenler-tyt-06-kosegen-alan-bolme",
      ad: "Köşegen ve iç noktayla alan bölme",
      aciklama:
        "Köşegenin paralelkenar/dikdörtgeni eş iki üçgene bölmesi ya da içteki bir P noktasının karşılıklı üçgen alanları: A(PAB)+A(PCD) = paralelkenar alanının yarısı.",
      yontem: [
        "Köşegen, paralelkenarı alanları eşit iki üçgene ayırır (her biri alanın yarısı).",
        "İç P noktası için: tabanları AB ve CD olan üçgenlerin yükseklikleri toplamı paralelkenarın yüksekliğidir.",
        "Bu yüzden A(PAB)+A(PCD) = A(PBC)+A(PAD) = toplam alanın yarısı; bilinenle farkı al.",
      ],
      celdiriciler: [
        { hata: "Tek üçgeni (A(PCD)'yi) alanın yarısı sanmak", uretir: "Toplam/2 değeri — ör. 15 yerine 40" },
        { hata: "Toplam alandan verilen üçgeni çıkarmak", uretir: "80−25=55 — 15 yerine 55" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      kombinasyon: ["ucgenler-tyt"],
      ornek: {
        soru: "Alanı 80 birim kare olan ABCD paralelkenarının içinde bir P noktası alınıyor. PAB üçgeninin alanı 25 ise PCD üçgeninin alanı kaçtır?",
        cevap: "A(PAB)+A(PCD)=80/2=40 ⇒ A(PCD)=40−25=15",
      },
    },
    {
      id: "dortgenler-tyt-07-kompozit-sekil",
      ad: "Kompozit şekil: kareden/dikdörtgenden parça kesme",
      aciklama:
        "Kare veya dikdörtgenden üçgen kesilip kalan (taralı) bölgenin alanı istenir. ÖSYM'nin şekil üzerinden sorduğu 'büyük alan − kesilen alan' kurgusu.",
      yontem: [
        "Önce tam şeklin (kare/dikdörtgen) alanını yaz.",
        "Kesilen parçanın alanını ayrı hesapla (dik üçgense (dik kenar · dik kenar)/2).",
        "Kalan = büyük alan − kesilen alan; kesilen kenar parçalarını şekil üzerinden doğru oku.",
      ],
      celdiriciler: [
        { hata: "Üçgen alanında 2'ye bölmeyi unutmak (4·6=24 kesmek)", uretir: "144−24=120 — 132 yerine 120" },
        { hata: "Kesilen alanı çıkarmak yerine eklemek", uretir: "144+12=156 — 132 yerine 156" },
      ],
      zorluk: "Zor",
      sikCikar: true,
      kombinasyon: ["ucgenler-tyt", "cember-daire-tyt"],
      ornek: {
        soru: "Bir kenarı 12 birim olan ABCD karesinin B köşesinden, [AB] üzerinde |BE|=4 ve [BC] üzerinde |BF|=6 olacak biçimde EBF dik üçgeni kesilip atılıyor. Kalan bölgenin alanı kaç birim karedir?",
        cevap: "Kare 12²=144, kesilen üçgen (4·6)/2=12 ⇒ kalan 144−12=132",
      },
    },
  ],
};

export default kb;
