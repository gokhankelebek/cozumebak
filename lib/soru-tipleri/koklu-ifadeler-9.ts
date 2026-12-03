import type { TopicSoruTipleri } from "./types";

// KÖKLÜ İFADELER VE ÖZELLİKLERİ (9. sınıf · Sayılar). Kök kavramı, √a² = |a|,
// kök dışına çıkarma, dört işlem, paydayı rasyonel yapma ve sıralama.
// Arketipler MEB programındaki öğrenme çıktılarından ve okul sınavlarının
// alışılmış soru kalıplarından çıkarıldı (ÖSYM kataloğundan değil). Ordered
// easy→hard. Every örnek is hand-verified.
const kb: TopicSoruTipleri = {
  slug: "koklu-ifadeler-9",
  durum: "taslak",
  tipler: [
    {
      id: "koklu9-01-kok-degeri",
      ad: "Kök değeri ve $\\sqrt{a^2} = |a|$",
      aciklama:
        "Tam kare ve tam küp sayıların kökleri ile bir sayının karesinin karekökü aynı işlemde verilir. Karekök negatif olamaz: $\\sqrt{a^2} = |a|$. Küpkökte ise işaret korunur.",
      yontem: [
        "Kök içindeki kuvveti önce hesapla: $(-5)^2 = 25$.",
        "Karekökü al; sonuç negatif olamaz.",
        "Küpkökte hangi sayının küpünün kök içini verdiğini bul.",
        "Terimleri işaretleriyle topla.",
      ],
      celdiriciler: [
        { hata: "$\\sqrt{(-5)^2} = -5$ almak", uretir: "10 eksik sonuç" },
        { hata: "Karekökü sayının yarısı sanmak ($\\sqrt{16} = 8$)", uretir: "Kök yerine yarı değerlerle bulunan sonuç" },
        { hata: "$\\sqrt[3]{27} = 9$ almak (27'yi 3'e bölmek)", uretir: "6 fazla sonuç" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "$\\sqrt{(-5)^2} + \\sqrt[3]{27} - \\sqrt{16}$ işleminin sonucu kaçtır?",
        cevap: "$\\sqrt{(-5)^2} = \\sqrt{25} = 5$, $\\sqrt[3]{27} = 3$, $\\sqrt{16} = 4 \\Rightarrow 5 + 3 - 4 = 4$",
      },
    },
    {
      id: "koklu9-02-kok-disina-cikarma",
      ad: "Kök dışına çıkarma ($a\\sqrt{b}$ biçimi)",
      aciklama:
        "Tam kare olmayan bir sayının karekökü en sade biçimde yazdırılır. Kök içi, en büyük tam kare çarpanla başka bir sayının çarpımına ayrılır; tam karenin kökü dışarı çıkar.",
      yontem: [
        "Kök içini bölen en büyük tam kareyi bul ($4, 9, 16, 25, 36, \\dots$).",
        "Sayıyı $\\text{tam kare} \\cdot \\text{kalan}$ biçiminde yaz.",
        "Tam karenin kökünü dışarı çıkar.",
        "İçeride tam kare çarpan kalmadığını kontrol et.",
      ],
      celdiriciler: [
        { hata: "En büyük tam kare yerine küçüğünü almak ($180 = 4 \\cdot 45$)", uretir: "$2\\sqrt{45}$ gibi yarım sadeleşmiş ifade" },
        { hata: "Tam kareyi kökünü almadan dışarı çıkarmak", uretir: "$36\\sqrt{5}$" },
        { hata: "Dışarı çıkanla içeride kalanı yer değiştirmek", uretir: "$5\\sqrt{6}$" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "$\\sqrt{180}$ ifadesini $a\\sqrt{b}$ biçiminde en sade hâliyle yazınız.",
        cevap: "$180 = 36 \\cdot 5 \\Rightarrow \\sqrt{180} = \\sqrt{36} \\cdot \\sqrt{5} = 6\\sqrt{5}$",
      },
    },
    {
      id: "koklu9-03-toplama-cikarma",
      ad: "Köklü ifadelerde toplama ve çıkarma",
      aciklama:
        "Kök içleri farklı görünen üç dört terim verilir. Her terim sadeleştirilince kök içleri aynı olur; katsayılar toplanır, kök aynı kalır. Kök içleri farklı kalan terimler birleştirilemez.",
      yontem: [
        "Her terimi $a\\sqrt{b}$ biçimine getir.",
        "Kök içi aynı olan terimleri grupla.",
        "Katsayıları topla ya da çıkar; kökü aynen yaz.",
        "Farklı köklü terim kaldıysa ayrı bırak.",
      ],
      celdiriciler: [
        { hata: "Kök içlerini toplamak ($\\sqrt{50} + \\sqrt{18} - \\sqrt{8} = \\sqrt{60}$)", uretir: "Tek kök altında yanlış bir sayı" },
        { hata: "Sadeleştirirken katsayıyı yanlış çıkarmak ($\\sqrt{50} = 25\\sqrt{2}$)", uretir: "Çok büyük katsayılı sonuç" },
        { hata: "Katsayıları toplarken kök içlerini de toplamak", uretir: "$6\\sqrt{6}$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "$\\sqrt{50} + \\sqrt{18} - \\sqrt{8}$ işleminin sonucu kaçtır?",
        cevap: "$\\sqrt{50} = 5\\sqrt{2}$, $\\sqrt{18} = 3\\sqrt{2}$, $\\sqrt{8} = 2\\sqrt{2} \\Rightarrow 5\\sqrt{2} + 3\\sqrt{2} - 2\\sqrt{2} = 6\\sqrt{2}$",
      },
    },
    {
      id: "koklu9-04-carpma-bolme",
      ad: "Köklü ifadelerde çarpma ve bölme",
      aciklama:
        "Aynı dereceden köklerin çarpımı ve bölümü sorulur. Kök içleri tek kök altında çarpılır ya da bölünür: $\\sqrt{a} \\cdot \\sqrt{b} = \\sqrt{ab}$, $\\frac{\\sqrt{a}}{\\sqrt{b}} = \\sqrt{\\frac{a}{b}}$. Önce sadeleştirmek çoğu zaman sonucu tam sayıya indirir.",
      yontem: [
        "Çarpılan kökleri tek kök altında birleştir.",
        "Bölmeyi de aynı kökün altına al ve kesri sadeleştir.",
        "Kalan kök tam kareyse değerini yaz, değilse dışarı çıkar.",
        "Katsayı varsa katsayıları ayrıca çarp.",
      ],
      celdiriciler: [
        { hata: "Kök içlerini çarpmak yerine toplamak ($\\sqrt{6} \\cdot \\sqrt{10} = \\sqrt{16}$)", uretir: "$\\sqrt{\\frac{16}{15}}$ gibi sadeleşmeyen ifade" },
        { hata: "Bölmede kök içlerini çıkarmak", uretir: "$\\sqrt{60 - 15} = \\sqrt{45}$" },
        { hata: "Son adımda kökü almayı unutmak", uretir: "2 yerine 4" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "$\\frac{\\sqrt{6} \\cdot \\sqrt{10}}{\\sqrt{15}}$ işleminin sonucu kaçtır?",
        cevap: "$\\sqrt{6} \\cdot \\sqrt{10} = \\sqrt{60} \\Rightarrow \\frac{\\sqrt{60}}{\\sqrt{15}} = \\sqrt{\\frac{60}{15}} = \\sqrt{4} = 2$",
      },
    },
    {
      id: "koklu9-05-payda-tek-terim",
      ad: "Paydayı rasyonel yapma (tek terimli payda)",
      aciklama:
        "Paydada tek bir köklü terim vardır. Pay ve payda paydadaki kökle çarpılır; paydada kökün karesi, yani kök içindeki sayı kalır. Sonra katsayılar sadeleştirilir.",
      yontem: [
        "Pay ve paydayı paydadaki kökle çarp.",
        "Paydada $\\sqrt{a} \\cdot \\sqrt{a} = a$ yaz.",
        "Paydaki katsayı ile paydayı sadeleştir.",
        "Paydada kök kalmadığını kontrol et.",
      ],
      celdiriciler: [
        { hata: "Yalnız paydayı kökle çarpmak", uretir: "$\\frac{12}{6} = 2$ (kök kaybolmuş)" },
        { hata: "Sadeleştirmeyi yapmamak", uretir: "$\\frac{12\\sqrt{6}}{6}$ biçiminde bırakılmış cevap" },
        { hata: "Paydada $\\sqrt{6} \\cdot \\sqrt{6} = 36$ almak", uretir: "$\\frac{\\sqrt{6}}{3}$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "$\\frac{12}{\\sqrt{6}}$ ifadesinin paydasını rasyonel yapınız.",
        cevap: "$\\frac{12 \\cdot \\sqrt{6}}{\\sqrt{6} \\cdot \\sqrt{6}} = \\frac{12\\sqrt{6}}{6} = 2\\sqrt{6}$",
      },
    },
    {
      id: "koklu9-06-eslenik",
      ad: "Paydayı rasyonel yapma (eşlenikle çarpma)",
      aciklama:
        "Paydada iki terim vardır ve en az biri köklüdür. Pay ve payda paydanın eşleniğiyle (ortadaki işaretin tersiyle) çarpılır; paydada iki kare farkı oluşur ve kök kaybolur.",
      yontem: [
        "Paydanın eşleniğini yaz: $\\sqrt{a} - b$ için $\\sqrt{a} + b$.",
        "Pay ve paydayı eşlenikle çarp.",
        "Paydada $(\\sqrt{a} - b)(\\sqrt{a} + b) = a - b^2$ hesapla.",
        "Payı dağıt ve paydayla sadeleştir.",
      ],
      celdiriciler: [
        { hata: "Paydanın kendisiyle çarpmak (eşlenik yerine)", uretir: "Paydada yine köklü terim kalan ifade" },
        { hata: "Paydada kareleri toplamak ($5 + 1 = 6$)", uretir: "$\\frac{2(\\sqrt{5} + 1)}{3}$" },
        { hata: "Payı eşlenikle çarpmayı unutmak", uretir: "$\\frac{4}{4} = 1$" },
      ],
      zorluk: "Zor",
      sikCikar: true,
      ornek: {
        soru: "$\\frac{4}{\\sqrt{5} - 1}$ ifadesinin paydasını rasyonel yapınız.",
        cevap: "$\\frac{4(\\sqrt{5} + 1)}{(\\sqrt{5} - 1)(\\sqrt{5} + 1)} = \\frac{4(\\sqrt{5} + 1)}{5 - 1} = \\sqrt{5} + 1$",
      },
    },
    {
      id: "koklu9-07-siralama",
      ad: "Köklü sayıları sıralama ve yaklaşık değer",
      aciklama:
        "$a\\sqrt{b}$ biçimindeki sayılar ve tam sayılar birlikte sıralanır ya da bir köklü sayının hangi iki ardışık tam sayı arasında olduğu sorulur. Her sayı tek kök altına alınır; kök içi büyük olan sayı daha büyüktür.",
      yontem: [
        "Katsayıyı karesini alarak kök içine taşı: $3\\sqrt{2} = \\sqrt{18}$.",
        "Tam sayıları da kök olarak yaz: $4 = \\sqrt{16}$.",
        "Kök içlerini karşılaştır ve sırala.",
        "Yaklaşık değer isteniyorsa kök içinin arasında kaldığı iki tam kareyi bul.",
      ],
      celdiriciler: [
        { hata: "Katsayıyı karesini almadan içeri taşımak ($3\\sqrt{2} = \\sqrt{6}$)", uretir: "Tam sayıyı en büyük gösteren sıralama" },
        { hata: "Yalnız katsayılara bakarak sıralamak", uretir: "$b < a < c$" },
        { hata: "Sıralamayı büyükten küçüğe yazmak", uretir: "$b < a < c$ (doğru sıranın tersi)" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "$a = 3\\sqrt{2}$, $b = 2\\sqrt{5}$, $c = 4$ sayılarını küçükten büyüğe sıralayınız.",
        cevap: "$a = \\sqrt{18}$, $b = \\sqrt{20}$, $c = \\sqrt{16} \\Rightarrow 16 < 18 < 20$ olduğundan $c < a < b$",
      },
    },
  ],
};

export default kb;
