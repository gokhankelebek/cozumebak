import type { TopicSoruTipleri } from "./types";

// EBOB VE EKOK (10. sınıf · Sayılar). EBOB ve EKOK hesabı, EBOB⋅EKOK = a⋅b
// ilişkisi ve bunlarla kurulan problemler. Arketipler MEB programındaki
// öğrenme çıktılarından ve okul sınavlarının alışılmış soru kalıplarından
// çıkarıldı (ÖSYM kataloğundan değil). Ordered easy→hard. Every örnek is
// hand-verified.
const kb: TopicSoruTipleri = {
  slug: "ebob-ekok-10",
  durum: "taslak",
  tipler: [
    {
      id: "ebobekok10-01-ebob",
      ad: "EBOB bulma",
      aciklama:
        "İki ya da üç sayının en büyük ortak böleni sorulur. Sayılar asal çarpanlarına ayrılır; yalnız ortak asallar alınır ve her birinin en küçük üssü yazılır.",
      yontem: [
        "Her sayıyı asal çarpanlarına ayır.",
        "Bütün sayılarda bulunan (ortak) asalları belirle.",
        "Her ortak asalın en küçük üssünü al.",
        "Bunları çarp.",
      ],
      celdiriciler: [
        { hata: "En büyük üsleri almak", uretir: "$2^4 \\cdot 3^2 = 144$" },
        { hata: "Ortak olmayan asalı da katmak", uretir: "$2^2 \\cdot 3 \\cdot 5 = 60$" },
        { hata: "EKOK'u hesaplamak", uretir: "720" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "$\\text{EBOB}(48, 180)$ kaçtır?",
        cevap: "$48 = 2^4 \\cdot 3$, $180 = 2^2 \\cdot 3^2 \\cdot 5 \\Rightarrow$ ortak asallar 2 ve 3, en küçük üsler $\\Rightarrow 2^2 \\cdot 3 = 12$",
      },
    },
    {
      id: "ebobekok10-02-ekok",
      ad: "EKOK bulma",
      aciklama:
        "İki ya da üç sayının en küçük ortak katı sorulur. Sayılar asal çarpanlarına ayrılır; görülen bütün asallar alınır ve her birinin en büyük üssü yazılır.",
      yontem: [
        "Her sayıyı asal çarpanlarına ayır.",
        "Herhangi bir sayıda görülen bütün asalları listele.",
        "Her asalın en büyük üssünü al.",
        "Bunları çarp.",
      ],
      celdiriciler: [
        { hata: "Sayıları doğrudan çarpmak", uretir: "$12 \\cdot 18 \\cdot 30 = 6480$" },
        { hata: "En küçük üsleri almak (EBOB'u bulmak)", uretir: "6" },
        { hata: "Yalnız ortak asalları almak (5'i atmak)", uretir: "36" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "$\\text{EKOK}(12, 18, 30)$ kaçtır?",
        cevap: "$12 = 2^2 \\cdot 3$, $18 = 2 \\cdot 3^2$, $30 = 2 \\cdot 3 \\cdot 5 \\Rightarrow 2^2 \\cdot 3^2 \\cdot 5 = 180$",
      },
    },
    {
      id: "ebobekok10-03-carpim-iliskisi",
      ad: "$\\text{EBOB} \\cdot \\text{EKOK} = a \\cdot b$ ilişkisi",
      aciklama:
        "İki sayının EBOB'u, EKOK'u ve sayılardan biri verilir; diğer sayı sorulur. İki sayının çarpımı, EBOB ile EKOK'un çarpımına eşittir. Bu ilişki yalnız iki sayı için geçerlidir.",
      yontem: [
        "$\\text{EBOB}(a, b) \\cdot \\text{EKOK}(a, b) = a \\cdot b$ yaz.",
        "Verilenleri yerine koy.",
        "Bilinmeyen sayıyı yalnız bırak; çarpmadan önce sadeleştir.",
        "Bulduğun sayıyla EBOB ve EKOK'u kontrol et.",
      ],
      celdiriciler: [
        { hata: "EKOK'u EBOB'a bölmek", uretir: "12" },
        { hata: "Çarpımı verilen sayıya bölmeyi unutmak", uretir: "432" },
        { hata: "EBOB ile EKOK'u toplamak", uretir: "$78 - 18 = 60$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "İki doğal sayının EBOB'u 6, EKOK'u 72'dir. Sayılardan biri 18 ise diğeri kaçtır?",
        cevap: "$6 \\cdot 72 = 18 \\cdot b \\Rightarrow b = \\frac{432}{18} = 24$ (kontrol: $\\text{EBOB}(18, 24) = 6$, $\\text{EKOK}(18, 24) = 72$)",
      },
    },
    {
      id: "ebobekok10-04-ekok-problemi",
      ad: "Aynı anda tekrar etme problemleri (EKOK)",
      aciklama:
        "Farklı aralıklarla tekrarlanan olayların (otobüs seferi, zil, nöbet) ilk kez yeniden aynı ana denk gelmesi sorulur. Aralıkların EKOK'u, olayların birlikte gerçekleştiği süredir.",
      yontem: [
        "Tekrar aralıklarını yaz.",
        "Aralıkların EKOK'unu bul.",
        "Başlangıç anına bu süreyi ekle.",
        "Dakikayı saate çevirirken 60'lık sisteme dikkat et.",
      ],
      celdiriciler: [
        { hata: "EBOB almak", uretir: "6 dakika sonra: 08.06" },
        { hata: "Aralıkları çarpmak", uretir: "216 dakika sonra: 11.36" },
        { hata: "Aralıkları toplamak", uretir: "30 dakika sonra: 08.30" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "Bir duraktan $A$ hattı 12 dakikada bir, $B$ hattı 18 dakikada bir kalkmaktadır. İki hat saat 08.00'de birlikte kalktığına göre ilk kez yeniden birlikte saat kaçta kalkar?",
        cevap: "$\\text{EKOK}(12, 18) = 36$ dakika $\\Rightarrow$ 08.36",
      },
    },
    {
      id: "ebobekok10-05-ebob-problemi",
      ad: "Eşit ve en büyük parçalara ayırma problemleri (EBOB)",
      aciklama:
        "Farklı uzunluk ya da miktarlar, hiç artmayacak biçimde eşit ve en büyük parçalara bölünür. Parça büyüklüğü EBOB'tur; parça sayısı için her miktar EBOB'a bölünüp toplanır.",
      yontem: [
        "Bölünecek miktarları yaz.",
        "EBOB'u bul: bu, bir parçanın büyüklüğüdür.",
        "Her miktarı EBOB'a böl.",
        "Parça sayısı soruluyorsa bölümleri topla.",
      ],
      celdiriciler: [
        { hata: "Parça büyüklüğünü parça sayısı diye yazmak", uretir: "12" },
        { hata: "EKOK almak", uretir: "240" },
        { hata: "Yalnız bir kumaşın parça sayısını yazmak", uretir: "4 ya da 5" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "48 m ve 60 m uzunluğundaki iki top kumaş, hiç artmayacak biçimde eşit ve en uzun parçalara kesilecektir. Toplam kaç parça elde edilir?",
        cevap: "$\\text{EBOB}(48, 60) = 12$ m $\\Rightarrow \\frac{48}{12} + \\frac{60}{12} = 4 + 5 = 9$ parça",
      },
    },
    {
      id: "ebobekok10-06-kalanli-ekok",
      ad: "Aynı kalanı veren en küçük sayı",
      aciklama:
        "Birkaç sayıya bölündüğünde hep aynı kalanı veren en küçük sayı sorulur. Sayıdan kalan çıkarılınca hepsine tam bölünen bir sayı, yani EKOK'un bir katı elde edilir. Kalanlar farklı ama bölenden eksik kalan miktar aynıysa bu kez sayıya o eksik eklenir.",
      yontem: [
        "Bölenlerin EKOK'unu bul.",
        "Kalanlar aynıysa: sayı = EKOK $+$ kalan.",
        "Her bölende eksik kalan miktar aynıysa: sayı = EKOK $-$ eksik.",
        "Bulduğun sayıyı her bölenle kontrol et.",
      ],
      celdiriciler: [
        { hata: "Kalanı eklemeyi unutmak", uretir: "60" },
        { hata: "Kalanı çıkarmak", uretir: "57" },
        { hata: "Bölenleri çarpmak (EKOK yerine)", uretir: "123" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      ornek: {
        soru: "4, 5 ve 6 ile bölündüğünde her seferinde 3 kalanını veren, 3'ten büyük en küçük doğal sayı kaçtır?",
        cevap: "$\\text{EKOK}(4, 5, 6) = 60 \\Rightarrow$ sayı $= 60 + 3 = 63$",
      },
    },
    {
      id: "ebobekok10-07-kare-olusturma",
      ad: "Dikdörtgenlerden kare oluşturma",
      aciklama:
        "Eş dikdörtgen parçalar yan yana ve alt alta dizilerek bir kare oluşturulur; en az kaç parça gerektiği sorulur. Karenin kenarı, dikdörtgenin kenarlarının EKOK'udur. Tersine, bir dikdörtgen eş karelere bölünüyorsa karenin kenarı EBOB'tur.",
      yontem: [
        "Küçük parçalar birleşip büyük şekil mi oluşuyor (EKOK), büyük şekil mi bölünüyor (EBOB), buna karar ver.",
        "Karenin kenarını bul.",
        "Her yönde kaç parça dizildiğini hesapla.",
        "İki sayıyı çarp.",
      ],
      celdiriciler: [
        { hata: "EBOB almak", uretir: "Kenarı 6 cm olan, oluşturulamayan kare" },
        { hata: "İki yöndeki parça sayılarını toplamak", uretir: "5" },
        { hata: "Karenin kenarını parça sayısı diye yazmak", uretir: "36" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      ornek: {
        soru: "Kenarları 12 cm ve 18 cm olan eş dikdörtgen fayanslarla bir kare oluşturulacaktır. En az kaç fayans gerekir?",
        cevap: "Karenin kenarı $\\text{EKOK}(12, 18) = 36$ cm $\\Rightarrow \\frac{36}{12} \\cdot \\frac{36}{18} = 3 \\cdot 2 = 6$ fayans",
      },
    },
  ],
};

export default kb;
