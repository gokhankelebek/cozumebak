import type { TopicSoruTipleri } from "./types";

// İKİNCİ DERECEDEN FONKSİYONLAR VE GRAFİKLER (11. sınıf · Fonksiyonlarda
// İşlemler). 10. sınıf sayfasındaki temel tipleri (tepe, kökler, en büyük
// değer) tekrar etmez; tepe biçimi, tam kareye tamamlama, denklem yazma,
// y = x²'den dönüşüm ve aralıkta en büyük–en küçük değer üzerinde durur.
// Arketipler MEB programındaki öğrenme çıktılarından ve okul sınavlarının
// alışılmış soru kalıplarından çıkarıldı (ÖSYM kataloğundan değil).
// Ordered easy→hard. Every örnek is hand-verified.
const kb: TopicSoruTipleri = {
  slug: "ikinci-derece-fonksiyonlar",
  durum: "taslak",
  tipler: [
    {
      id: "parabol11-01-tepe-bicimi-okuma",
      ad: "Tepe biçiminden tepe noktasını okuma",
      aciklama:
        "$f(x) = a(x - r)^2 + k$ biçiminde bir parabol verilir; tepe noktası ve kolların yönü sorulur. Tepe $T(r, k)$'dir: parantezdeki sayının işareti ters çevrilir, dışarıdaki sabit olduğu gibi alınır.",
      yontem: [
        "Parantezi $(x - r)$ biçiminde düşün: $(x + 3) = (x - (-3))$.",
        "Tepenin apsisi $r$, ordinatı dışarıdaki $k$ sabitidir.",
        "$a$'nın işaretine bak: pozitifse kollar yukarı, negatifse aşağı.",
      ],
      celdiriciler: [
        { hata: "Parantezdeki işareti ters çevirmemek", uretir: "$T(3, 5)$" },
        { hata: "İki koordinatın da işaretini ters çevirmek", uretir: "$T(-3, -5)$" },
        { hata: "Kolların yönünü $k$'nin işaretine göre söylemek", uretir: "kollar yukarı" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "$f(x) = -2(x + 3)^2 + 5$ parabolünün tepe noktasını ve kollarının yönünü bulunuz.",
        cevap: "$(x + 3) = (x - (-3)) \\Rightarrow T(-3, 5)$. $a = -2 < 0$ olduğundan kollar aşağı doğrudur.",
      },
    },
    {
      id: "parabol11-02-tam-kare",
      ad: "Genel biçimi tepe biçimine çevirme",
      aciklama:
        "$f(x) = x^2 + bx + c$ biçimindeki fonksiyonun $a(x - r)^2 + k$ biçiminde yazılması istenir. $x$'in katsayısının yarısının karesi eklenir ve dengelemek için hemen çıkarılır.",
      yontem: [
        "$x$'in katsayısının yarısını al ve karesini bul.",
        "Bu sayıyı ekle ve çıkar.",
        "İlk üç terimi tam kare olarak yaz.",
        "Kalan sabitleri topla.",
      ],
      celdiriciler: [
        { hata: "Eklenen 9'u geri çıkarmamak", uretir: "$(x - 3)^2 + 11$" },
        { hata: "9'u çıkarmak yerine eklemek", uretir: "$(x - 3)^2 + 20$" },
        { hata: "Katsayıyı yarıya bölmeden paranteze yazmak", uretir: "$(x - 6)^2 - 25$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "$f(x) = x^2 - 6x + 11$ fonksiyonunu tepe biçiminde yazınız.",
        cevap: "$x^2 - 6x + 9 - 9 + 11 = (x - 3)^2 + 2$. Tepe noktası $T(3, 2)$",
      },
    },
    {
      id: "parabol11-03-tepe-bicimi-kokler",
      ad: "Tepe biçiminden kökleri bulma",
      aciklama:
        "Tepe biçiminde verilen parabolün $x$ eksenini kestiği noktalar sorulur. İfade açılmadan çözülür: kareli terim yalnız bırakılır ve karekök alınırken $\\pm$ iki durum yazılır.",
      yontem: [
        "$f(x) = 0$ yaz ve sabiti karşıya at.",
        "$a$'ya böl; kareli terim yalnız kalsın.",
        "Karekök al: $x - r = \\pm$ değer.",
        "İki kökü de yaz; sağ taraf negatifse kök yoktur.",
      ],
      celdiriciler: [
        { hata: "Karekök alırken yalnız pozitif durumu almak", uretir: "$x = 3$" },
        { hata: "2'ye bölmeden karekök almak ($(x - 1)^2 = 8$)", uretir: "$x = 1 \\pm 2\\sqrt{2}$" },
        { hata: "Parantezin işaretini ters çözmek ($x + 1 = \\pm 2$)", uretir: "$x = 1$ ve $x = -3$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "$f(x) = 2(x - 1)^2 - 8$ parabolünün $x$ eksenini kestiği noktaların apsislerini bulunuz.",
        cevap: "$2(x - 1)^2 = 8 \\Rightarrow (x - 1)^2 = 4 \\Rightarrow x - 1 = 2$ veya $x - 1 = -2 \\Rightarrow x = 3$ ve $x = -1$",
      },
    },
    {
      id: "parabol11-04-tepe-nokta-denklem",
      ad: "Tepesi ve bir noktası verilen parabolün denklemi",
      aciklama:
        "Tepe noktası ile parabolün geçtiği başka bir nokta verilir. $f(x) = a(x - r)^2 + k$ yazılır; tek bilinmeyen $a$'dır ve diğer nokta yerine konarak bulunur.",
      yontem: [
        "Tepeyi yerleştir: $f(x) = a(x - r)^2 + k$.",
        "Verilen diğer noktanın koordinatlarını $x$ ve $f(x)$ yerine koy.",
        "$a$'yı çöz.",
        "Denklemi $a$ ile birlikte yaz.",
      ],
      celdiriciler: [
        { hata: "$a$'yı aramadan 1 kabul etmek", uretir: "$f(x) = (x - 1)^2 - 4$" },
        { hata: "Tepenin apsisini parantezde ters işaretle yazmamak", uretir: "$f(x) = a(x + 1)^2 - 4$ ile $a = \\frac{1}{2}$" },
        { hata: "$k$'yi karşıya atarken işaret hatası ($4a = 4 - 4$)", uretir: "$a = 0$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "Tepe noktası $T(1, -4)$ olan ve $(3, 4)$ noktasından geçen parabolün denklemini yazınız.",
        cevap: "$f(x) = a(x - 1)^2 - 4$; $f(3) = 4 \\Rightarrow 4a - 4 = 4 \\Rightarrow a = 2 \\Rightarrow f(x) = 2(x - 1)^2 - 4$",
      },
    },
    {
      id: "parabol11-05-kokler-denklem",
      ad: "Kökleri ve bir noktası verilen parabolün denklemi",
      aciklama:
        "Parabolün $x$ eksenini kestiği iki nokta ile üzerindeki başka bir nokta (çoğunlukla $y$ eksenini kestiği nokta) verilir. $f(x) = a(x - x_1)(x - x_2)$ yazılır ve $a$, üçüncü noktadan bulunur.",
      yontem: [
        "Çarpanlı biçimi yaz: $f(x) = a(x - x_1)(x - x_2)$.",
        "Üçüncü noktayı yerine koy ve $a$'yı bul.",
        "İstenirse çarpımı açarak genel biçime geç.",
      ],
      celdiriciler: [
        { hata: "$a$'yı aramadan 1 kabul etmek", uretir: "$f(x) = x^2 - 2x - 3$" },
        { hata: "Köklerin işaretini çarpanlarda ters çevirmemek", uretir: "$f(x) = a(x - 1)(x + 3)$" },
        { hata: "$a \\cdot (-3) = -6$'dan $a = -2$ bulmak", uretir: "$f(x) = -2x^2 + 4x + 6$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "$x$ eksenini $-1$ ve $3$ apsisli noktalarda, $y$ eksenini $(0, -6)$ noktasında kesen parabolün denklemini yazınız.",
        cevap: "$f(x) = a(x + 1)(x - 3)$; $f(0) = -6 \\Rightarrow a \\cdot 1 \\cdot (-3) = -6 \\Rightarrow a = 2 \\Rightarrow f(x) = 2(x + 1)(x - 3) = 2x^2 - 4x - 6$",
      },
    },
    {
      id: "parabol11-06-donusum",
      ad: "$y = x^2$ grafiğinden dönüşümle parabol",
      aciklama:
        "$y = x^2$ parabolünün ötelenmesi, yansıtılması ya da gerilmesiyle oluşan parabolün denklemi sorulur (ya da tersine, denklemden dönüşümler). Sağa $r$ birim öteleme $(x - r)^2$, yukarı $k$ birim öteleme $+k$ demektir; tepe $(0, 0)$'dan $(r, k)$'ye gider.",
      yontem: [
        "Tepenin yeni yerini bul: sağa–sola öteleme apsisi, yukarı–aşağı öteleme ordinatı değiştirir.",
        "Tepe biçimini yaz: $y = a(x - r)^2 + k$.",
        "Yansıma varsa $a$'nın işaretini, gerilme varsa $a$'nın büyüklüğünü ayarla.",
      ],
      celdiriciler: [
        { hata: "Sağa ötelemeyi $(x + 2)$ yazmak", uretir: "$y = (x + 2)^2 - 3$" },
        { hata: "Yatay ve dikey ötelemeyi yer değiştirmek", uretir: "$y = (x + 3)^2 + 2$" },
        { hata: "Yatay ötelemeyi de dışarı yazmak", uretir: "$y = x^2 + 2 - 3 = x^2 - 1$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "$y = x^2$ parabolü 2 birim sağa ve 3 birim aşağı öteleniyor. Yeni parabolün denklemi nedir?",
        cevap: "Tepe $(0, 0)$'dan $(2, -3)$'e gider $\\Rightarrow y = (x - 2)^2 - 3$",
      },
    },
    {
      id: "parabol11-07-aralikta-en-buyuk",
      ad: "Kapalı aralıkta en büyük ve en küçük değer",
      aciklama:
        "Parabolün tanım kümesi bir aralıkla sınırlanır ve bu aralıktaki en büyük ile en küçük değer sorulur. Tepe aralığın içindeyse uç değerlerden biri tepededir; diğeri aralığın tepeye uzak ucundadır. Tepe aralığın dışındaysa yalnız uçlara bakılır.",
      yontem: [
        "Tepenin apsisini bul ve aralığın içinde mi diye kontrol et.",
        "Tepe içerideyse $f(r)$ değerini hesapla.",
        "Aralığın iki ucundaki değerleri hesapla.",
        "Bu değerlerin en büyüğünü ve en küçüğünü seç.",
      ],
      celdiriciler: [
        { hata: "Yalnız uçlara bakıp tepeyi atlamak", uretir: "en küçük $1$" },
        { hata: "Yalnız tepeye bakıp en büyük değeri de orada aramak", uretir: "en büyük $-3$" },
        { hata: "En büyük değeri tepeye yakın uçta ($x = 0$) almak", uretir: "en büyük $1$" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      ornek: {
        soru: "$f(x) = x^2 - 4x + 1$ fonksiyonunun $[0, 5]$ aralığındaki en küçük ve en büyük değerlerini bulunuz.",
        cevap: "Tepe apsisi $r = 2$ aralıktadır: $f(2) = -3$. Uçlar: $f(0) = 1$, $f(5) = 6 \\Rightarrow$ en küçük değer $-3$, en büyük değer $6$",
      },
    },
  ],
};

export default kb;
