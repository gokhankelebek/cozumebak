import type { TopicSoruTipleri } from "./types";

// KOORDİNAT DÜZLEMİNDE NOKTA VE İKİ NOKTA ARASI UZAKLIK (10. sınıf · Analitik
// İnceleme). Uzaklık formülü, eksenlere ve orijine uzaklık, parametreli
// uzaklık, üçgenin çevresi ve türü, eşit uzaklık. Arketipler MEB
// programındaki öğrenme çıktılarından ve okul sınavlarının alışılmış soru
// kalıplarından çıkarıldı (ÖSYM kataloğundan değil). Ordered easy→hard. Every
// örnek is hand-verified.
const kb: TopicSoruTipleri = {
  slug: "iki-nokta-uzaklik-10",
  durum: "taslak",
  tipler: [
    {
      id: "uzaklik10-01-formul",
      ad: "İki nokta arasındaki uzaklık",
      aciklama:
        "Koordinatları verilen iki nokta arasındaki uzaklık istenir. Yatay ve dikey farklar bir dik üçgenin dik kenarlarıdır; uzaklık hipotenüstür: $|AB| = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$.",
      yontem: [
        "$x$'lerin farkını ve $y$'lerin farkını bul; negatif koordinatlarda parantez kullan.",
        "İki farkın karesini al ve topla.",
        "Toplamın karekökünü al.",
        "Farklar 3-4-5 gibi bir üçlünün katıysa hipotenüsü doğrudan yaz.",
      ],
      celdiriciler: [
        { hata: "Farkları karelerini almadan toplamak", uretir: "14" },
        { hata: "Karekök almayı unutmak", uretir: "100" },
        { hata: "$4 - (-2)$ yerine $4 - 2$ hesaplamak", uretir: "$2\\sqrt{17}$" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "$A(-2, 1)$ ve $B(4, 9)$ noktaları arasındaki uzaklık kaç birimdir?",
        cevap: "$x$ farkı $4 - (-2) = 6$, $y$ farkı $9 - 1 = 8 \\Rightarrow |AB| = \\sqrt{36 + 64} = \\sqrt{100} = 10$",
      },
    },
    {
      id: "uzaklik10-02-eksene-paralel",
      ad: "Aynı yatay ya da düşey doğru üzerindeki noktalar",
      aciklama:
        "İki noktanın apsisleri ya da ordinatları eşittir. Bu durumda formüle gerek yoktur; uzaklık, farklı olan koordinatların farkının mutlak değeridir.",
      yontem: [
        "Hangi koordinatın eşit olduğuna bak.",
        "Eşit olmayan koordinatların farkını al.",
        "Farkın mutlak değerini yaz; negatif koordinatta işarete dikkat et.",
      ],
      celdiriciler: [
        { hata: "$7 - (-4)$ yerine $7 - 4$ hesaplamak", uretir: "3" },
        { hata: "Farkın karesini alıp karekökünü almayı unutmak", uretir: "121" },
        { hata: "Uzaklığı negatif yazmak", uretir: "$-11$" },
      ],
      zorluk: "Kolay",
      sikCikar: false,
      ornek: {
        soru: "$A(3, -4)$ ve $B(3, 7)$ noktaları arasındaki uzaklık kaç birimdir?",
        cevap: "Apsisler eşit (aynı düşey doğru) $\\Rightarrow |AB| = |7 - (-4)| = 11$",
      },
    },
    {
      id: "uzaklik10-03-orijin-eksen",
      ad: "Noktanın orijine ve eksenlere uzaklığı",
      aciklama:
        "Bir $P(x, y)$ noktasının orijine, $x$ eksenine ve $y$ eksenine uzaklığı sorulur. Orijine uzaklık $\\sqrt{x^2 + y^2}$'dir. $x$ eksenine uzaklık $|y|$, $y$ eksenine uzaklık $|x|$'tir; ikisi sık karıştırılır.",
      yontem: [
        "Orijine uzaklık için $\\sqrt{x^2 + y^2}$ hesapla.",
        "$x$ eksenine uzaklık için ordinatın mutlak değerini al: $|y|$.",
        "$y$ eksenine uzaklık için apsisin mutlak değerini al: $|x|$.",
      ],
      celdiriciler: [
        { hata: "$x$ eksenine uzaklığı $|x|$ almak", uretir: "$x$ eksenine 5, $y$ eksenine 12" },
        { hata: "Orijine uzaklığı koordinatları toplayarak bulmak", uretir: "7" },
        { hata: "$y$ eksenine uzaklığı negatif yazmak", uretir: "$-5$" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "$P(-5, 12)$ noktasının orijine, $x$ eksenine ve $y$ eksenine uzaklıklarını bulunuz.",
        cevap: "Orijine: $\\sqrt{25 + 144} = 13$. $x$ eksenine: $|12| = 12$. $y$ eksenine: $|-5| = 5$",
      },
    },
    {
      id: "uzaklik10-04-ucgen-cevre-tur",
      ad: "Köşeleri verilen üçgenin çevresi ve türü",
      aciklama:
        "Üç köşesinin koordinatları verilen üçgenin çevresi ya da kenarlarına göre türü sorulur. Üç kenar uzunluğu uzaklık formülüyle bulunur; eşit kenar sayısı türü belirler.",
      yontem: [
        "Üç kenarın uzunluğunu ayrı ayrı hesapla.",
        "Eksene paralel kenarlarda kısa yolu kullan.",
        "Kenarları karşılaştır: ikisi eşitse ikizkenar, üçü eşitse eşkenar.",
        "Çevre için üç uzunluğu topla.",
      ],
      celdiriciler: [
        { hata: "İki kenar eşit çıkınca üçüncüyü hesaplamadan eşkenar demek", uretir: "Eşkenar, çevre 15" },
        { hata: "Kenarların karelerini toplamak", uretir: "86" },
        { hata: "$|AC|$ için $7 - 1 = 6$ yerine $7 + 1 = 8$ almak", uretir: "18" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "Köşeleri $A(1, 1)$, $B(4, 5)$ ve $C(7, 1)$ olan üçgenin çevresini bulunuz ve kenarlarına göre türünü belirtiniz.",
        cevap: "$|AB| = \\sqrt{9 + 16} = 5$, $|BC| = \\sqrt{9 + 16} = 5$, $|AC| = 6 \\Rightarrow$ çevre 16, ikizkenar üçgen",
      },
    },
    {
      id: "uzaklik10-05-parametreli",
      ad: "Uzaklığı verilen noktada bilinmeyen koordinat",
      aciklama:
        "İki nokta arasındaki uzaklık verilir, koordinatlardan biri bilinmez. Uzaklık formülü yazılıp iki tarafın karesi alınır; kare denklemden çoğu zaman iki değer çıkar.",
      yontem: [
        "Uzaklık formülünü bilinmeyenle yaz.",
        "İki tarafın karesini alarak kökten kurtul.",
        "Bilinmeyeni içeren kareyi yalnız bırak.",
        "Karekök alırken $\\pm$ iki durumu da yaz ve iki değeri de bul.",
      ],
      celdiriciler: [
        { hata: "$(k - 1)^2 = 36$'dan yalnız $k - 1 = 6$ almak", uretir: "7" },
        { hata: "Kare almadan $(k - 1) + 8 = 10$ yazmak", uretir: "3" },
        { hata: "$k - 1 = \\pm 6$'dan $k = 7$ ve $k = 5$ bulmak", uretir: "12" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      kombinasyon: ["ikinci-derece-denklem-esitsizlik-10"],
      ornek: {
        soru: "$A(k, 2)$ ve $B(1, -6)$ noktaları arasındaki uzaklık 10 birim olduğuna göre $k$'nin alabileceği değerlerin toplamı kaçtır?",
        cevap: "$(k - 1)^2 + 8^2 = 100 \\Rightarrow (k - 1)^2 = 36 \\Rightarrow k = 7$ veya $k = -5 \\Rightarrow$ toplam 2",
      },
    },
    {
      id: "uzaklik10-06-dik-ucgen",
      ad: "Dik üçgen olduğunu gösterme ve alan",
      aciklama:
        "Köşeleri verilen üçgenin dik üçgen olup olmadığı ve alanı sorulur. Kenarların kareleri bulunur; en büyüğü diğer ikisinin toplamına eşitse üçgen diktir (Pisagor'un karşıtı) ve alan dik kenarların çarpımının yarısıdır.",
      yontem: [
        "Üç kenarın uzunluğunun karesini hesapla (kök almadan).",
        "En büyük karenin diğer ikisinin toplamına eşit olup olmadığına bak.",
        "Eşitse dik açı, en uzun kenarın karşısındaki köşededir.",
        "Alan = $\\frac{\\text{dik kenarların çarpımı}}{2}$.",
      ],
      celdiriciler: [
        { hata: "Alanı bulurken 2'ye bölmeyi unutmak", uretir: "10" },
        { hata: "Dik kenar yerine hipotenüsü kullanmak ($\\frac{\\sqrt{20} \\cdot 5}{2}$)", uretir: "$5\\sqrt{5}$" },
        { hata: "Kenarların karelerini uzunluk sanıp çarpmak ($\\frac{20 \\cdot 5}{2}$)", uretir: "50" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      ornek: {
        soru: "Köşeleri $A(0, 0)$, $B(4, 2)$ ve $C(-1, 2)$ olan üçgenin dik üçgen olduğunu gösteriniz ve alanını bulunuz.",
        cevap: "$|AB|^2 = 20$, $|AC|^2 = 5$, $|BC|^2 = 25 \\Rightarrow 20 + 5 = 25$, dik açı $A$'dadır. Alan = $\\frac{\\sqrt{20} \\cdot \\sqrt{5}}{2} = \\frac{10}{2} = 5$",
      },
    },
    {
      id: "uzaklik10-07-esit-uzaklik",
      ad: "İki noktaya eşit uzaklıktaki nokta",
      aciklama:
        "Bir eksen üzerinde olup verilen iki noktaya eşit uzaklıkta bulunan nokta istenir. Nokta $P(a, 0)$ ya da $P(0, b)$ biçiminde yazılır ve $|PA| = |PB|$ eşitliğinin iki tarafının karesi alınır; $a^2$ terimleri sadeleşir.",
      yontem: [
        "Eksen üzerindeki noktayı tek bilinmeyenle yaz: $x$ ekseninde $P(a, 0)$.",
        "$|PA|^2 = |PB|^2$ eşitliğini kur (kökle uğraşma).",
        "Kareleri aç; $a^2$ terimleri birbirini götürür.",
        "Kalan birinci dereceden denklemi çöz.",
      ],
      celdiriciler: [
        { hata: "$A$ ile $B$'nin orta noktasının apsisini almak", uretir: "$P(3, 0)$" },
        { hata: "$x$ ekseni üzerindeki noktayı $P(0, a)$ yazmak", uretir: "$P(0, -4)$" },
        { hata: "$(a - 5)^2$ açılımında $-10a$ yerine $-5a$ yazmak", uretir: "$P\\left(\\frac{16}{3}, 0\\right)$" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      ornek: {
        soru: "$x$ ekseni üzerinde olup $A(1, 3)$ ve $B(5, 1)$ noktalarına eşit uzaklıkta bulunan $P$ noktasının koordinatlarını bulunuz.",
        cevap: "$P(a, 0)$: $(a - 1)^2 + 9 = (a - 5)^2 + 1 \\Rightarrow -2a + 10 = -10a + 26 \\Rightarrow a = 2 \\Rightarrow P(2, 0)$",
      },
    },
  ],
};

export default kb;
