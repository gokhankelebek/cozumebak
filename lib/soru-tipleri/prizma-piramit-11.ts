import type { TopicSoruTipleri } from "./types";

// DİK PRİZMA VE PİRAMİT (11. sınıf · Uzay Geometri). Prizma hacmi ve yüzey
// alanı, küp, piramit hacmi, yanal yükseklik ve yüzey alanı, hacimden
// yükseklik, ölçek değişimi. Arketipler MEB programındaki öğrenme
// çıktılarından ve okul sınavlarının alışılmış soru kalıplarından çıkarıldı
// (ÖSYM kataloğundan değil). Ordered easy→hard. Every örnek is hand-verified.
const kb: TopicSoruTipleri = {
  slug: "prizma-piramit-11",
  durum: "taslak",
  tipler: [
    {
      id: "prizma11-01-prizma-hacim",
      ad: "Dik prizmanın hacmi",
      aciklama:
        "Tabanı üçgen, dikdörtgen ya da başka bir çokgen olan dik prizmanın hacmi sorulur. Hacim, taban alanı ile yüksekliğin çarpımıdır; taban üçgense önce üçgenin alanı bulunur.",
      yontem: [
        "Taban şeklini belirle ve alanını hesapla.",
        "Prizmanın yüksekliğini (iki taban arasındaki uzaklığı) al.",
        "Taban alanı ile yüksekliği çarp; birimi cm³ yaz.",
      ],
      celdiriciler: [
        { hata: "Üçgen tabanın alanında 2'ye bölmemek", uretir: "480" },
        { hata: "Üç uzunluğu toplamak", uretir: "24" },
        { hata: "Piramit gibi 3'e bölmek", uretir: "80" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "Tabanı, dik kenarları 6 cm ve 8 cm olan dik üçgen; yüksekliği 10 cm olan dik prizmanın hacmi kaç cm³'tür?",
        cevap: "$\\text{Taban alanı} = \\frac{6 \\cdot 8}{2} = 24$. $\\text{Hacim} = 24 \\cdot 10 = 240$ cm³",
      },
    },
    {
      id: "prizma11-02-prizma-yuzey",
      ad: "Dikdörtgenler prizmasının yüzey alanı",
      aciklama:
        "Üç ayrıtı verilen dikdörtgenler prizmasının yüzey alanı sorulur. Karşılıklı yüzler eş olduğundan üç farklı yüzün alanı toplanır ve 2 ile çarpılır: $2(ab + ac + bc)$.",
      yontem: [
        "Üç farklı yüzün alanını hesapla: $ab$, $ac$, $bc$.",
        "Bu üç alanı topla.",
        "2 ile çarp; birimi cm² yaz.",
      ],
      celdiriciler: [
        { hata: "2 ile çarpmayı unutmak", uretir: "47" },
        { hata: "Yüzey alanı yerine hacmi hesaplamak", uretir: "60" },
        { hata: "Yalnız yan yüzleri alıp iki tabanı unutmak", uretir: "70" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "Ayrıtları 3 cm, 4 cm ve 5 cm olan dikdörtgenler prizmasının yüzey alanı kaç cm²'dir?",
        cevap: "$2(3 \\cdot 4 + 3 \\cdot 5 + 4 \\cdot 5) = 2(12 + 15 + 20) = 94$ cm²",
      },
    },
    {
      id: "prizma11-03-kup",
      ad: "Küpte yüzey alanından hacme geçiş",
      aciklama:
        "Küpün yüzey alanı verilir, hacmi sorulur (ya da tersi). Küpün 6 eş kare yüzü vardır: yüzey alanı $6a^2$, hacim $a^3$. Önce ayrıt bulunur.",
      yontem: [
        "Yüzey alanını 6'ya bölerek bir yüzün alanını bul.",
        "Karekök alarak ayrıtı bul.",
        "Ayrıtın küpünü al.",
      ],
      celdiriciler: [
        { hata: "Bir yüzün alanını (25) ayrıt sanmak", uretir: "15625" },
        { hata: "Ayrıtı bulup hacim yerine bir yüzün alanını yazmak", uretir: "25" },
        { hata: "$a^3$ yerine $3a$ hesaplamak", uretir: "15" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "Yüzey alanı 150 cm² olan küpün hacmi kaç cm³'tür?",
        cevap: "$6a^2 = 150 \\Rightarrow a^2 = 25 \\Rightarrow a = 5$. $\\text{Hacim} = 5^3 = 125$ cm³",
      },
    },
    {
      id: "prizma11-04-piramit-hacim",
      ad: "Dik piramidin hacmi",
      aciklama:
        "Taban ölçüleri ve cisim yüksekliği verilen piramidin hacmi sorulur. Piramit, aynı taban ve yükseklikteki prizmanın üçte biridir: $V = \\frac{\\text{taban alanı} \\cdot h}{3}$.",
      yontem: [
        "Taban alanını hesapla.",
        "Cisim yüksekliği ile çarp.",
        "3'e böl.",
      ],
      celdiriciler: [
        { hata: "3'e bölmeyi unutmak (prizma hacmi)", uretir: "144" },
        { hata: "3 yerine 2'ye bölmek", uretir: "72" },
        { hata: "Taban alanı yerine taban kenarını kullanmak", uretir: "8" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "Taban ayrıtı 6 cm, yüksekliği 4 cm olan kare dik piramidin hacmi kaç cm³'tür?",
        cevap: "$\\text{Taban alanı} = 36$. $V = \\frac{36 \\cdot 4}{3} = 48$ cm³",
      },
    },
    {
      id: "prizma11-05-hacimden-yukseklik",
      ad: "Hacimden yükseklik bulma",
      aciklama:
        "Hacmi ve taban ölçüleri verilen prizma ya da piramidin yüksekliği sorulur. Hacim formülü tersten çözülür; piramitte $\\frac{1}{3}$ çarpanı unutulmamalıdır.",
      yontem: [
        "Cismin hacim formülünü yaz.",
        "Taban alanını hesaplayıp yerine koy.",
        "Yüksekliği yalnız bırak: piramitte $h = \\frac{3V}{\\text{taban alanı}}$.",
      ],
      celdiriciler: [
        { hata: "Piramitte $\\frac{1}{3}$ çarpanını unutmak ($\\frac{100}{25}$)", uretir: "4" },
        { hata: "3 ile çarpmak yerine 3'e bölmek", uretir: "$\\frac{4}{3}$" },
        { hata: "Taban alanı yerine taban ayrıtına bölmek", uretir: "60" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "Hacmi 100 cm³, taban ayrıtı 5 cm olan kare dik piramidin yüksekliği kaç cm'dir?",
        cevap: "$100 = \\frac{25 \\cdot h}{3} \\Rightarrow h = \\frac{300}{25} = 12$ cm",
      },
    },
    {
      id: "prizma11-06-piramit-yuzey",
      ad: "Yanal yükseklik ve piramidin yüzey alanı",
      aciklama:
        "Kare dik piramidin taban ayrıtı ve cisim yüksekliği verilir; yüzey alanı sorulur. Yan yüz üçgenlerinin yüksekliği cisim yüksekliği değil yanal yüksekliktir; taban ayrıtının yarısı ile cisim yüksekliğinden Pisagor'la bulunur.",
      yontem: [
        "Yanal yüksekliği bul: $\\ell^2 = h^2 + \\left(\\frac{a}{2}\\right)^2$.",
        "Bir yan yüzün alanı $\\frac{a \\cdot \\ell}{2}$'dir; dört yan yüz için 4 ile çarp.",
        "Tek taban alanını ekle.",
      ],
      celdiriciler: [
        { hata: "Yan yüzde cisim yüksekliğini kullanmak ($4 \\cdot 12 + 36$)", uretir: "84" },
        { hata: "Taban alanını eklememek", uretir: "60" },
        { hata: "Pisagor'da taban ayrıtının tamamını almak ($\\ell = \\sqrt{52}$)", uretir: "$36 + 24\\sqrt{13}$" },
      ],
      zorluk: "Zor",
      sikCikar: true,
      ornek: {
        soru: "Taban ayrıtı 6 cm, yüksekliği 4 cm olan kare dik piramidin yüzey alanı kaç cm²'dir?",
        cevap: "$\\ell^2 = 4^2 + 3^2 = 25 \\Rightarrow \\ell = 5$. $\\text{Yan alan} = 4 \\cdot \\left(\\frac{6 \\cdot 5}{2}\\right) = 60$. $\\text{Taban} = 36$. $\\text{Toplam} = 96$ cm²",
      },
    },
    {
      id: "prizma11-07-olcek",
      ad: "Ayrıtlar değişince hacim ve alan",
      aciklama:
        "Bir cismin bütün ayrıtları aynı oranda büyütülür ya da küçültülür; hacmin ya da yüzey alanının kaç katına çıktığı sorulur. Oran $k$ ise alan $k^2$, hacim $k^3$ katına çıkar.",
      yontem: [
        "Büyütme oranını ($k$) belirle.",
        "Alan için $k^2$, hacim için $k^3$ hesapla.",
        "Yeni değer isteniyorsa eski değerle çarp.",
      ],
      celdiriciler: [
        { hata: "Hacmin de ayrıtla aynı oranda arttığını sanmak", uretir: "2 katı (80 cm³)" },
        { hata: "Hacimde $k^2$ kullanmak", uretir: "4 katı (160 cm³)" },
        { hata: "Oranı üç ayrıt için 3 ile çarpmak ($2 \\cdot 3$)", uretir: "6 katı (240 cm³)" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "Hacmi 40 cm³ olan bir prizmanın bütün ayrıtları 2 katına çıkarılıyor. Yeni hacim kaç cm³ olur?",
        cevap: "Hacim $2^3 = 8$ katına çıkar $\\Rightarrow 40 \\cdot 8 = 320$ cm³",
      },
    },
  ],
};

export default kb;
