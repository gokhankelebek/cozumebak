import type { TopicSoruTipleri } from "./types";

// ÜSLÜ İFADELER VE ÖZELLİKLERİ (9. sınıf · Sayılar). Üs kavramı, sıfır ve
// negatif üs, negatif tabanın işareti, aynı tabanda çarpma–bölme, kuvvetin
// kuvveti, ortak tabana çevirme ve toplamda ortak çarpan. Arketipler MEB
// programındaki öğrenme çıktılarından ve okul sınavlarının alışılmış soru
// kalıplarından çıkarıldı (ÖSYM kataloğundan değil). Ordered easy→hard. Every
// örnek is hand-verified.
const kb: TopicSoruTipleri = {
  slug: "uslu-ifadeler-9",
  durum: "taslak",
  tipler: [
    {
      id: "uslu9-01-sifir-negatif-us",
      ad: "Sıfır ve negatif üslü ifadenin değeri",
      aciklama:
        "Sıfırıncı kuvvet ve negatif üs içeren birkaç terimin toplamı ya da farkı sorulur. $a^0 = 1$ ($a \\ne 0$) ve $a^{-n} = \\frac{1}{a^n}$ kuralları kullanılır; kesrin negatif kuvvetinde kesir ters çevrilir.",
      yontem: [
        "Sıfırıncı kuvvetleri 1 yap.",
        "Negatif üslü her terimi ters çevir ve üssü pozitif yaz.",
        "Kesirli tabanda pay ile paydanın yerini değiştir: $\\left(\\frac{a}{b}\\right)^{-n} = \\left(\\frac{b}{a}\\right)^n$.",
        "Kuvvetleri hesapla, sonra toplama ve çıkarmayı yap.",
      ],
      celdiriciler: [
        { hata: "$a^0 = 0$ almak", uretir: "1 eksik sonuç" },
        { hata: "Negatif üssü 'sonuç negatif' sanmak ($2^{-3} = -8$)", uretir: "Negatif ve çok küçük bir sonuç" },
        { hata: "$\\left(\\frac{1}{2}\\right)^{-2}$ ifadesini $\\frac{1}{4}$ bulmak (kesri ters çevirmemek)", uretir: "4 yerine $\\frac{1}{4}$ eklenmiş sonuç" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "$2^{-3} + 5^0 + \\left(\\frac{1}{2}\\right)^{-2}$ işleminin sonucu kaçtır?",
        cevap: "$2^{-3} = \\frac{1}{8}$, $5^0 = 1$, $\\left(\\frac{1}{2}\\right)^{-2} = 2^2 = 4 \\Rightarrow \\frac{1}{8} + 1 + 4 = \\frac{41}{8}$",
      },
    },
    {
      id: "uslu9-02-negatif-taban",
      ad: "Negatif tabanın işareti ve parantezin rolü",
      aciklama:
        "$(-a)^n$ ile $-a^n$ aynı soruda birlikte verilir. Parantez varsa eksi tabana dâhildir ve işareti üssün tek ya da çift olması belirler; parantez yoksa önce kuvvet alınır, eksi sonradan uygulanır.",
      yontem: [
        "Her terimde tabanı belirle: eksi parantezin içinde mi?",
        "Parantez içindeyse üs çiftken sonuç pozitif, tekken negatiftir.",
        "Parantez yoksa kuvveti al, sonra başına eksi koy.",
        "Terimleri işaretleriyle topla.",
      ],
      celdiriciler: [
        { hata: "$-2^2$ ifadesini $(-2)^2$ gibi hesaplamak", uretir: "$-4$ yerine $+4$ alınmış, 8 fazla sonuç" },
        { hata: "Tek kuvvette işareti pozitif almak", uretir: "$(-2)^3 = 8$ alınmış, 16 fazla sonuç" },
        { hata: "Üs ile tabanı çarpmak ($(-2)^4 = -8$)", uretir: "Kuvvet yerine çarpım" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "$(-2)^4 + (-2)^3 - 2^2$ işleminin sonucu kaçtır?",
        cevap: "$(-2)^4 = 16$, $(-2)^3 = -8$, $2^2 = 4 \\Rightarrow 16 - 8 - 4 = 4$",
      },
    },
    {
      id: "uslu9-03-ayni-taban",
      ad: "Aynı tabanda çarpma ve bölme",
      aciklama:
        "Tabanları aynı olan üslü ifadelerin çarpımı ve bölümü tek bir kuvvet olarak yazdırılır ya da değeri sorulur. Çarpmada üsler toplanır, bölmede paydaki üsten paydadaki üs çıkarılır.",
      yontem: [
        "Tabanların aynı olduğunu doğrula.",
        "Çarpılan terimlerin üslerini topla: $a^m \\cdot a^n = a^{m+n}$.",
        "Bölmede üsleri çıkar: $\\frac{a^m}{a^n} = a^{m-n}$.",
        "Kalan kuvveti hesapla.",
      ],
      celdiriciler: [
        { hata: "Çarpmada üsleri çarpmak ($2^5 \\cdot 2^7 = 2^{35}$)", uretir: "Çok büyük bir kuvvet" },
        { hata: "Bölmede üsleri bölmek", uretir: "Kesirli ya da anlamsız üs" },
        { hata: "Çıkarmada sırayı ters almak", uretir: "$2^3$ yerine $2^{-3} = \\frac{1}{8}$" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "$\\frac{2^5 \\cdot 2^7}{2^9}$ işleminin sonucu kaçtır?",
        cevap: "$2^5 \\cdot 2^7 = 2^{12} \\Rightarrow \\frac{2^{12}}{2^9} = 2^3 = 8$",
      },
    },
    {
      id: "uslu9-04-ortak-taban",
      ad: "Kuvvetin kuvveti ve ortak tabana çevirme",
      aciklama:
        "Tabanlar farklı görünür ama hepsi aynı sayının kuvvetidir (4, 8, 16 → 2; 9, 27, 81 → 3). Her taban ortak tabanın kuvveti olarak yazılır, $(a^m)^n = a^{mn}$ ile parantez açılır, sonra aynı taban kuralları uygulanır.",
      yontem: [
        "Her tabanı ortak tabanın kuvveti olarak yaz: $4 = 2^2$, $8 = 2^3$, $16 = 2^4$.",
        "Kuvvetin kuvvetinde üsleri çarp.",
        "Çarpmada üsleri topla, bölmede çıkar.",
        "Sonucu istenen biçimde (kuvvet ya da sayı) yaz.",
      ],
      celdiriciler: [
        { hata: "Kuvvetin kuvvetinde üsleri toplamak ($(2^2)^3 = 2^5$)", uretir: "Olması gerekenden küçük üs" },
        { hata: "Tabanları çevirmeden üsleri toplamak ($4^3 \\cdot 8^2 = 32^5$)", uretir: "Tabanlar çarpılmış, üsler toplanmış ifade" },
        { hata: "$16 = 2^4$ yerine $2^3$ almak", uretir: "Üsleri kaymış sonuç" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "$\\frac{4^3 \\cdot 8^2}{16^2}$ işleminin sonucu kaçtır?",
        cevap: "$4^3 = 2^6$, $8^2 = 2^6$, $16^2 = 2^8 \\Rightarrow \\frac{2^6 \\cdot 2^6}{2^8} = \\frac{2^{12}}{2^8} = 2^4 = 16$",
      },
    },
    {
      id: "uslu9-05-carpimin-kuvveti",
      ad: "Çarpımın ve bölümün kuvveti (cebirsel sadeleştirme)",
      aciklama:
        "Harfli bir ifadenin kuvveti alınır ve sonuç sadeleştirilir. Üs, parantezin içindeki her çarpana ayrı ayrı uygulanır: $(ab)^n = a^n b^n$. Katsayının kuvvetini almayı unutmak en sık yapılan hatadır.",
      yontem: [
        "Üssü katsayıya ve her değişkene ayrı ayrı uygula.",
        "Değişkenlerde kuvvetin kuvveti kuralıyla üsleri çarp.",
        "Katsayıları kendi aralarında sadeleştir.",
        "Aynı harflerin üslerini çıkararak bölmeyi tamamla.",
      ],
      celdiriciler: [
        { hata: "Katsayının kuvvetini almamak ($(2x^2y)^3 = 2x^6y^3$)", uretir: "Katsayısı 4'te biri kadar olan sonuç" },
        { hata: "Katsayıyı üsle çarpmak ($2^3 = 6$)", uretir: "Katsayısı $\\frac{3}{2}$ olan sonuç" },
        { hata: "Üssü yalnız ilk değişkene uygulamak", uretir: "$y$'nin kuvveti eksik kalan ifade" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "$\\frac{(2x^2y)^3}{4x^4y}$ ifadesinin en sade biçimi nedir? ($x \\ne 0$, $y \\ne 0$)",
        cevap: "$(2x^2y)^3 = 8x^6y^3 \\Rightarrow \\frac{8x^6y^3}{4x^4y} = 2x^2y^2$",
      },
    },
    {
      id: "uslu9-06-ortak-carpan",
      ad: "Üslü ifadelerin toplamında ortak çarpan",
      aciklama:
        "Aynı tabanlı kuvvetler toplanır ya da çıkarılır. Toplama için bir üs kuralı yoktur; en küçük kuvvet ortak çarpan olarak paranteze alınır. Kesirli sorularda pay ve paydadaki ortak kuvvet sadeleşir.",
      yontem: [
        "Toplamdaki en küçük kuvveti bul.",
        "Bu kuvveti paranteze al; içeride küçük sayılar kalır.",
        "Parantezin içini hesapla.",
        "Kesir varsa pay ve paydadaki ortak kuvveti sadeleştir.",
      ],
      celdiriciler: [
        { hata: "Toplamda üsleri toplamak ($3^{11} + 3^{10} = 3^{21}$)", uretir: "Çok büyük bir kuvvet" },
        { hata: "Tabanları toplamak ($3^{11} + 3^{10} = 6^{21}$)", uretir: "Tabanı değişmiş ifade" },
        { hata: "Paydayı paranteze alırken 1'i unutmak ($3^9 \\cdot 3$ yazmak)", uretir: "$\\frac{12}{3} = 4$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "$\\frac{3^{11} + 3^{10}}{3^{10} - 3^9}$ işleminin sonucu kaçtır?",
        cevap: "Pay: $3^9(3^2 + 3) = 3^9 \\cdot 12$. Payda: $3^9(3 - 1) = 3^9 \\cdot 2 \\Rightarrow \\frac{12}{2} = 6$",
      },
    },
    {
      id: "uslu9-07-siralama",
      ad: "Üslü sayıları karşılaştırma ve sıralama",
      aciklama:
        "Tabanları da üsleri de farklı sayıların sıralanması istenir. Sayılar hesaplanamayacak kadar büyüktür; üsler ortak bir üsse (ya da tabanlar ortak bir tabana) getirilir, sonra yalnız tabanlar (ya da üsler) karşılaştırılır.",
      yontem: [
        "Üslerin ortak bölenini bul ve her sayıyı o üsle yaz: $2^{30} = (2^3)^{10}$.",
        "Üsler eşitlenince tabanları karşılaştır.",
        "Tabanlar eşitlenebiliyorsa üsleri karşılaştır.",
        "Taban 0 ile 1 arasındaysa üs büyüdükçe sayının küçüldüğünü unutma.",
      ],
      celdiriciler: [
        { hata: "Yalnız üslere bakarak sıralamak", uretir: "En büyük üslü sayıyı en büyük sayan sıralama" },
        { hata: "Yalnız tabanlara bakarak sıralamak", uretir: "En büyük tabanlı sayıyı en büyük sayan sıralama" },
        { hata: "Kuvveti çarpım gibi hesaplamak ($2^3 = 6$, $3^2 = 6$)", uretir: "$a = b$ sonucunu veren sıralama" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      ornek: {
        soru: "$a = 2^{30}$, $b = 3^{20}$, $c = 5^{10}$ sayılarını küçükten büyüğe sıralayınız.",
        cevap: "$a = (2^3)^{10} = 8^{10}$, $b = (3^2)^{10} = 9^{10}$, $c = 5^{10} \\Rightarrow 5 < 8 < 9$ olduğundan $c < a < b$",
      },
    },
  ],
};

export default kb;
