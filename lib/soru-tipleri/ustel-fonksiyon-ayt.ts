import type { TopicSoruTipleri } from "./types";

// Üstel Fonksiyon (AYT · Üstel-Logaritma). Teacher's catalogue of how ÖSYM asks
// this topic. Ordered easy→hard. Every örnek is hand-verified; celdiriciler map
// each classic wrong answer to the exact mistake that produces it.
const kb: TopicSoruTipleri = {
  slug: "ustel-fonksiyon-ayt",
  durum: "verified", // → "verified" after teacher sign-off
  tipler: [
    {
      id: "ustel-fonksiyon-01-deger-ozellik",
      ad: "Üstel fonksiyon değeri ve $f(a+b) = f(a) \\cdot f(b)$ özelliği",
      aciklama:
        "$f(x) = a^x$ için verilen değerlerden istenen değeri, üs toplamının çarpıma dönüşmesiyle bulma. Konunun ısınma sorusu; $f(0) = 1$ ve üs kuralları test edilir.",
      yontem: [
        "$f(x) = a^x$ ise $f(x+y) = a^{x+y} = a^x \\cdot a^y = f(x) \\cdot f(y)$; fark için $f(x-y) = \\frac{f(x)}{f(y)}$.",
        "Verilen $f(a)$, $f(b)$ değerlerini bu kurallarla birleştir; $a$'nın kendisini bulmaya çalışma.",
        "$f(0) = a^0 = 1$ ve $f(2a) = f(a)^2$ gibi özel halleri hazır kullan.",
      ],
      celdiriciler: [
        { hata: "$f(a+b) = f(a) + f(b)$ sanmak (toplam kuralını doğrusal uygulamak)", uretir: "Değerlerin çarpımı yerine toplamı" },
        { hata: "$f(a-b)$ için $f(a) - f(b)$ yazmak", uretir: "Bölüm yerine fark — yanlış değer" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: { soru: "$f(x) = 2^x$, $f(a) = 3$ ve $f(b) = 5$ ise $f(a+b)$ kaçtır?", cevap: "$f(a+b) = 2^{a+b} = 2^a \\cdot 2^b = 3 \\cdot 5 = 15$" },
    },
    {
      id: "ustel-fonksiyon-02-taban-esitleme",
      ad: "Üstel denklem — tabanı eşitleme",
      aciklama:
        "Her iki taraf aynı tabanın kuvveti olarak yazılıp üsler eşitlenen denklem. Üstel fonksiyonun birebirliği kullanılır.",
      yontem: [
        "Sayıları asal tabana indir: $27 = 3^3$, $\\frac{1}{32} = 2^{-5}$, $\\sqrt{2} = 2^{\\frac{1}{2}}$.",
        "$a^u = a^v$ ($a>0$, $a \\ne 1$) ise $u = v$; üsleri eşitleyip birinci dereceden denklemi çöz.",
        "Negatif ve kesirli üslerde işaret takibini iki kez kontrol et.",
      ],
      celdiriciler: [
        { hata: "$\\frac{1}{32}$ gibi kesri pozitif üsle ($2^5$) yazmak", uretir: "Üs denkleminin işaretçe tersi, yanlış kök" },
        { hata: "Üsleri eşitlerken tabandaki katsayıyı da üsse taşımak", uretir: "Ölçekçe kaymış kök" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: { soru: "$3^{2x-1} = 27$ ise $x$ kaçtır?", cevap: "$27 = 3^3 \\Rightarrow 2x - 1 = 3 \\Rightarrow x = 2$" },
    },
    {
      id: "ustel-fonksiyon-03-artan-azalan",
      ad: "Artan/azalan tespiti (tabanın konumu)",
      aciklama:
        "Taban $a>1$ ise artan, $0<a<1$ ise azalan. Tabanı parametreli verip fonksiyonun artan olması için parametre aralığı istenir; taban koşulu ($a>0$, $a \\ne 1$) unutturulmaya çalışılır.",
      yontem: [
        "$f(x) = a^x$ artan $\\Leftrightarrow a>1$; azalan $\\Leftrightarrow 0<a<1$.",
        "Taban parametreliyse (ör. $a = 2k - 1$) eşitsizliği parametreye taşı.",
        "Üstel fonksiyon tanımı gereği taban her durumda pozitif ve 1'den farklı olmalı; bulduğun aralığı bu koşulla kesiştir.",
      ],
      celdiriciler: [
        { hata: "Artan için taban $>0$ demekle yetinmek", uretir: "$0 <$ taban $< 1$ azalan bölgeyi de içeren geniş yanlış aralık" },
        { hata: "Azalan durumda $0<a<1$ alt sınırını ($a>0$) atlamak", uretir: "Negatif tabanları da kabul eden yanlış aralık" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: { soru: "$f(x) = (2k-1)^x$ fonksiyonu artan olduğuna göre $k$ hangi aralıktadır?", cevap: "Artan $\\Leftrightarrow 2k - 1 > 1 \\Rightarrow k > 1$" },
    },
    {
      id: "ustel-fonksiyon-04-buyume-bozunma",
      ad: "Üstel büyüme–bozunma sözel modeli",
      aciklama:
        "Nüfus/bakteri 'her $T$ sürede 2 katına çıkıyor' ya da madde yarılanıyor tipi kurgu. Model $N(t) = N_0 \\cdot 2^{\\frac{t}{T}}$; istenen kat sayısına ulaşma süresi sorulur.",
      yontem: [
        "Modeli kur: her $T$ sürede 2 kat $\\Rightarrow N(t) = N_0 \\cdot 2^{\\frac{t}{T}}$ (yarılanmada taban $\\frac{1}{2}$).",
        "Koşulu yaz: $N(t) = k \\cdot N_0$; $N_0$ sadeleşir, $2^{\\frac{t}{T}} = k$ kalır.",
        "$k$'yi 2'nin kuvveti olarak yaz, üsleri eşitle, $t$'yi çöz.",
      ],
      celdiriciler: [
        { hata: "16 kat için doğrusal düşünüp $16 \\cdot T$ almak", uretir: "$\\log_2 16 = 4$ yerine 16 periyot — çok büyük süre" },
        { hata: "$\\frac{t}{T}$ yerine $t \\cdot T$ yazarak modeli kurmak", uretir: "$T^2$ katı kadar yanlış süre" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      kombinasyon: ["logaritma-kavrami-ayt"],
      ornek: { soru: "Bir bakteri kültürü her 4 saatte ikiye katlanıyor. Başlangıçtakinin 32 katına kaç saatte ulaşır?", cevap: "$2^{\\frac{t}{4}} = 32 = 2^5 \\Rightarrow \\frac{t}{4} = 5 \\Rightarrow t = 20$ saat" },
    },
    {
      id: "ustel-fonksiyon-05-grafik-okuma",
      ad: "Grafik okuma ($y$-kesimi 1, asimptot $y = 0$)",
      aciklama:
        "Grafikten taban veya katsayı bulma. $a^x$ daima $(0, 1)$'den geçer, $x$ ekseni ($y = 0$) yatay asimptottur; grafik üzerindeki bir nokta tabanı belirler.",
      yontem: [
        "Grafikteki belirgin noktayı fonksiyonda yerine koy: $(x_0, y_0) \\Rightarrow a^{x_0} = y_0$.",
        "$a>0$ koşuluyla tabanı çöz; $k \\cdot a^x$ biçiminde $y$-kesimi $(0, k)$'yi kullan.",
        "Değer kümesi $(0, \\infty)$: grafik $x$ eksenini ASLA kesmez, yalnız yaklaşır.",
      ],
      celdiriciler: [
        { hata: "$a^2 = 9$'dan $a = \\pm 3$ alıp negatif tabanı da kabul etmek", uretir: "Üstel fonksiyon tanımına aykırı taban, yanlış işaretli değer" },
        { hata: "$y$-kesimini $(0, 0)$ sanmak (grafiğin orijinden geçtiğini varsaymak)", uretir: "$k$ katsayısını 0 veya yanlış bulmak" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: { soru: "$f(x) = a^x$ grafiği $(2, 9)$ noktasından geçtiğine göre $f(-1)$ kaçtır?", cevap: "$a^2 = 9$, $a>0 \\Rightarrow a = 3$; $f(-1) = 3^{-1} = \\frac{1}{3}$" },
    },
    {
      id: "ustel-fonksiyon-06-degisken-degistirme",
      ad: "$2^x = t$ değişken değiştirmeli üstel denklem",
      aciklama:
        "$4^x - 6 \\cdot 2^x + 8 = 0$ tipi: $4^x = (2^x)^2$ görülüp $t = 2^x$ ($t>0$) ile ikinci dereceden denkleme dönüştürülür. Cluster'ın klasik sınav sorusu.",
      yontem: [
        "Büyük tabanı küçüğün kuvveti olarak yaz: $4^x = (2^x)^2$, $9^x = (3^x)^2$.",
        "$2^x = t$ ($t>0$) koy; $t^2$ için ikinci dereceden denklemi çöz.",
        "Pozitif $t$ köklerinden geri dön: $2^x = t \\Rightarrow x = \\log_2 t$; negatif $t$ kökü ATILIR.",
      ],
      celdiriciler: [
        { hata: "$t$ köklerini doğrudan $x$ sanmak (geri dönüşü unutmak)", uretir: "$x_1 + x_2$ yerine $t_1 + t_2$ — tipik yanlış şık" },
        { hata: "Negatif $t$ kökünü elemeden $2^x = t$'ye taşımak", uretir: "Var olmayan bir 'kök' daha saymak" },
      ],
      zorluk: "Zor",
      sikCikar: true,
      kombinasyon: ["ikinci-derece-denklem-ayt", "logaritmik-denklem-ayt"],
      ornek: { soru: "$4^x - 5 \\cdot 2^x + 4 = 0$ denkleminin kökleri $x_1$ ve $x_2$ ise $x_1 + x_2$ kaçtır?", cevap: "$t = 2^x$: $t^2 - 5t + 4 = 0 \\Rightarrow t = 1$, $t = 4 \\Rightarrow x = 0$, $x = 2$; toplam 2" },
    },
    {
      id: "ustel-fonksiyon-07-e-taban-donusumu",
      ad: "Taban dönüşümü: $a^x = e^{x \\cdot \\ln a}$ farkındalığı",
      aciklama:
        "Her üstel fonksiyonun $e$ tabanında yazılabileceği bilgisi; türev-integral hazırlığı olarak katsayı ($\\ln a$) sorulur. Kavramsal, hesap yükü düşük.",
      yontem: [
        "$a = e^{\\ln a}$ özdeşliğinden $a^x = e^{x \\cdot \\ln a}$; üsteki katsayı $\\ln a$'dır.",
        "$a^x = e^{kx}$ verilmişse iki $e$-tabanlı ifadenin üslerini eşitle: $k = \\ln a$.",
        "$a>1 \\Rightarrow \\ln a>0$ (artan), $0<a<1 \\Rightarrow \\ln a<0$ (azalan) yorumunu ekle.",
      ],
      celdiriciler: [
        { hata: "$k = \\ln a$ yerine $k = a$ yazmak (dönüşümü ezbersiz kurmak)", uretir: "$e^{ax}$ gibi yanlış ifade, katsayı $a$" },
        { hata: "$a^x = e^{x \\cdot \\log a}$ yazıp doğal logaritma yerine 10 tabanını kullanmak", uretir: "$\\frac{\\ln a}{\\log a}$ oranı kadar kaymış katsayı" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      kombinasyon: ["logaritma-kavrami-ayt", "turev-alma-kurallari"],
      ornek: { soru: "Her $x$ için $5^x = e^{kx}$ olduğuna göre $k$ kaçtır?", cevap: "$5 = e^{\\ln 5} \\Rightarrow 5^x = e^{x \\cdot \\ln 5} \\Rightarrow k = \\ln 5$" },
    },
  ],
};

export default kb;
