import type { TopicSoruTipleri } from "./types";

// Parabol (AYT). Teacher's catalogue of how ÖSYM asks this topic. Ordered
// easy→hard. Every örnek is hand-verified; celdiriciler map each classic
// wrong answer to the exact mistake that produces it.
const kb: TopicSoruTipleri = {
  slug: "parabol-ayt",
  durum: "verified", // → "verified" after teacher sign-off
  tipler: [
    {
      id: "parabol-01-tepe-noktasi",
      ad: "Tepe noktası hesabı ($r = -\\frac{b}{2a}$, $k = f(r)$)",
      aciklama:
        "Denklemi verilen parabolün tepe noktası, simetri ekseni ya da en küçük/en büyük değeri istenir. Konunun ısınma sorusu.",
      yontem: [
        "Tepe apsisi: $r = -\\frac{b}{2a}$; simetri ekseni $x = r$ doğrusudur.",
        "Tepe ordinatı: $k = f(r)$ — apsisi fonksiyonda yerine koy.",
        "$y = a(x-r)^2 + k$ biçiminde verilmişse tepe $T(r, k)$ doğrudan okunur.",
      ],
      celdiriciler: [
        { hata: "$r = -\\frac{b}{2a}$ yerine $r = \\frac{b}{2a}$ almak", uretir: "Apsisi işaretçe ters tepe noktası" },
        { hata: "Tepe biçiminden okurken $(x - r)$'deki işareti ters çevirmemek", uretir: "$y = (x+2)^2$'de tepeyi $x = 2$ sanmak" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "$y = x^2 - 6x + 5$ parabolünün tepe noktası nedir?",
        cevap: "$r = -\\frac{-6}{2 \\cdot 1} = 3$, $k = f(3) = 9 - 18 + 5 = -4 \\Rightarrow T(3, -4)$",
      },
    },
    {
      id: "parabol-02-eksen-kesisimleri",
      ad: "Eksenleri kestiği noktalar",
      aciklama:
        "$y$ eksenini kestiği nokta $(0, c)$; $x$ eksenini kestiği noktalar $ax^2 + bx + c = 0$ denkleminin kökleri. Kesişimlerle ilgili toplam/uzaklık istenir.",
      yontem: [
        "$y$ ekseni kesişimi için $x = 0$ koy: nokta $(0, c)$.",
        "$x$ ekseni kesişimleri için $y = 0$ çöz; kökler apsisleri verir.",
        "Kök toplamı $-\\frac{b}{a}$, kök çarpımı $\\frac{c}{a}$ ile hesabı kısalt.",
      ],
      celdiriciler: [
        { hata: "$y$ eksenini kestiği noktayı kök sanmak ($c$'yi apsis almak)", uretir: "$(-8, 0)$ gibi eksen karışıklığı" },
        { hata: "Kök toplamını $\\frac{b}{a}$ almak (işaret hatası)", uretir: "Toplamı işaretçe ters değer" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "$y = x^2 - 2x - 8$ parabolü $x$ eksenini apsisleri $x_1$, $x_2$ olan noktalarda, $y$ eksenini ordinatı $k$ olan noktada kesiyor. $x_1 + x_2 + k$ kaçtır?",
        cevap: "$x_1 + x_2 = -\\frac{-2}{1} = 2$, $k = c = -8 \\Rightarrow 2 + (-8) = -6$",
      },
    },
    {
      id: "parabol-03-grafik-katsayi-isaret",
      ad: "Grafikten $a$, $b$, $c$ işaret analizi ($\\Delta$ dahil)",
      aciklama:
        "Grafiği çizilmiş parabolün katsayılarının işaretleri istenir. Kollar $a$'yı, $y$ kesişimi $c$'yi, tepe apsisinin işareti ($a$ ile birlikte) $b$'yi verir; $x$ eksenini kesme sayısı $\\Delta$'yı söyler.",
      yontem: [
        "Kollar yukarı $\\Rightarrow a > 0$, aşağı $\\Rightarrow a < 0$.",
        "$y$ eksenini kestiği nokta $(0, c)$: üstte ise $c > 0$, altta ise $c < 0$.",
        "Tepe apsisi $r = -\\frac{b}{2a}$: $r$'nin işareti ile $a$'nın işaretinden $b$ çözülür ($r > 0$ ve $a < 0 \\Rightarrow b > 0$ gibi).",
        "$x$ eksenini iki noktada keserse $\\Delta > 0$, teğetse $\\Delta = 0$, kesmezse $\\Delta < 0$.",
      ],
      celdiriciler: [
        { hata: "$b$'nin işaretini tepe apsisiyle aynı sanmak ($a$'yı hesaba katmamak)", uretir: "$b$'nin işaretçe tersi (ör. $b < 0$)" },
        { hata: "Kollar aşağıyken $\\Delta < 0$ sanmak (yön ile kök sayısını karıştırmak)", uretir: "Yanlış $\\Delta$ işareti" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "Kolları aşağı yönlü, $y$ eksenini pozitif tarafta kesen ve tepe apsisi pozitif olan parabol için $a$, $b$, $c$ işaretleri nedir?",
        cevap: "Kollar aşağı $\\Rightarrow a < 0$; $r = -\\frac{b}{2a} > 0$ ve $a < 0 \\Rightarrow b > 0$; $(0, c)$ üstte $\\Rightarrow c > 0$",
      },
    },
    {
      id: "parabol-04-tepeden-parametre",
      ad: "Tepe koşulundan parametre bulma",
      aciklama:
        "Tepe noktası (ya da 'tepe $x$ ekseni üzerinde', 'en küçük değeri $k$') koşulu verilir, denklemdeki bilinmeyen istenir. Tepe $x$ ekseni üzerinde $\\Leftrightarrow \\Delta = 0$ eşdeğerliği kritik.",
      yontem: [
        "Tepe apsisini $r = -\\frac{b}{2a}$ ile bul (parametre içermiyorsa sayı çıkar).",
        "Koşulu kur: tepe $x$ ekseninde ise $f(r) = 0$ (eşdeğeri $\\Delta = 0$); en küçük/en büyük değer $k$ ise $f(r) = k$.",
        "Oluşan denklemi parametre için çöz.",
      ],
      celdiriciler: [
        { hata: "Koşulu $f(r)$ yerine $f(0)$'da kurmak", uretir: "$c$ üzerinden gelen ilgisiz değer (ör. $m = 0$)" },
        { hata: "'Tepe $x$ ekseninde' iken $\\Delta > 0$ yazmak", uretir: "Tek değer yerine aralık" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      kombinasyon: ["ikinci-derece-denklemler-ayt"],
      ornek: {
        soru: "$y = x^2 - 4x + m$ parabolünün tepe noktası $x$ ekseni üzerinde olduğuna göre $m$ kaçtır?",
        cevap: "$r = 2$, $f(2) = 4 - 8 + m = m - 4 = 0 \\Rightarrow m = 4$ (kontrol: $\\Delta = 16 - 4m = 0 \\Rightarrow m = 4$)",
      },
    },
    {
      id: "parabol-05-denklem-yazma",
      ad: "Grafiği verilen parabolün denklemini yazma",
      aciklama:
        "Kökler + bir nokta ya da tepe + bir nokta verilir; denklem (veya denklemden bir değer) istenir. Doğru biçimi seçmek işi bitirir: kökler $\\Rightarrow y = a(x - x_1)(x - x_2)$, tepe $\\Rightarrow y = a(x - r)^2 + k$.",
      yontem: [
        "Kökler verildiyse $y = a(x - x_1)(x - x_2)$, tepe verildiyse $y = a(x - r)^2 + k$ yaz.",
        "Verilen üçüncü noktayı yerine koyup $a$'yı bul.",
        "İstenen büyüklüğü (katsayı, tepe ordinatı, $f(\\text{değer})$) bu denklemden hesapla.",
      ],
      celdiriciler: [
        { hata: "$a$'yı bulmadan $a = 1$ varsaymak", uretir: "$a$ katı kadar ölçek hatalı değer (ör. tepe ordinatı $-1$)" },
        { hata: "Çarpan biçiminde kök işaretini ters yazmak: $(x+1)(x+3)$", uretir: "Kökleri $-1$, $-3$ olan yanlış parabol" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "$x$ eksenini $x = 1$ ve $x = 3$ noktalarında kesen ve $(0, 6)$ noktasından geçen parabolün tepe noktasının ordinatı kaçtır?",
        cevap: "$y = a(x-1)(x-3)$; $6 = a(-1)(-3) = 3a \\Rightarrow a = 2$; $r = 2$, $y_T = 2(2-1)(2-3) = -2$",
      },
    },
    {
      id: "parabol-08-dusey-oteleme-kok-araligi",
      ad: "Parabolü düşey öteleme (kökler arası uzaklık nasıl değişir)",
      aciklama:
        "Simetri ekseni $y$ ekseni olan bir parabol yukarı ya da aşağı kaydırılır; her konumda $x$ eksenini kestiği noktalar arasındaki uzaklık verilir ya da sorulur. Parabol $y = k(x^2 - r^2)$ biçiminde yazılır; $t$ birim yukarı kayınca köklerin karesi $r^2 - \\frac{t}{k}$ olur. Uzaklık ötelemeyle doğrusal artmaz: kareler doğrusal değişir.",
      yontem: [
        "İlk konumdan $r$'yi bul: kökler arası uzaklık $2r$'dir.",
        "Parabolü $y = k(x^2 - r^2)$ yaz; $t$ birim yukarı kaydırınca $k(x^2 - r^2) + t = 0 \\Rightarrow x^2 = r^2 - \\frac{t}{k}$.",
        "İkinci konumdaki uzaklıktan $k$'yi bul.",
        "İstenen ötelemede $x^2$'yi hesapla ve uzaklığı $2x$ olarak yaz.",
      ],
      celdiriciler: [
        { hata: "Uzaklığın ötelemeyle doğrusal arttığını varsaymak (her birimde 4 artar)", uretir: "14" },
        { hata: "Kökün kendisini uzaklık diye vermek", uretir: "5" },
        { hata: "Toplam ötelemeyi 2 birim almak ($1 + 2$ yerine)", uretir: "$2\\sqrt{17}$" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      ornek: {
        soru: "Dik koordinat düzleminde simetri ekseni $y$ ekseni olan bir parabolün $x$ eksenini kestiği noktalar arasındaki uzaklık 2 birimdir. Bu parabol $y$ eksenine paralel olacak biçimde 1 birim yukarı kaydırıldığında $x$ eksenini kestiği noktalar arasındaki uzaklık 6 birim oluyor. Parabol aynı yönde 2 birim daha yukarı kaydırılırsa $x$ eksenini kestiği noktalar arasındaki uzaklık kaç birim olur? A) 5  B) $2\\sqrt{17}$  C) 10  D) 12  E) 14",
        cevap: "$y = k(x^2 - 1)$. 1 birim yukarı: $x^2 = 1 - \\frac{1}{k} = 9 \\Rightarrow k = -\\frac{1}{8}$. Toplam 3 birim yukarı: $x^2 = 1 - \\frac{3}{k} = 1 + 24 = 25 \\Rightarrow x = \\pm 5$ $\\Rightarrow$ uzaklık 10 $\\Rightarrow$ cevap C",
      },
    },
    {
      id: "parabol-06-dogru-kesisim",
      ad: "Parabol–doğru kesişimi (teğetlik, $\\Delta$ analizi)",
      aciklama:
        "Parabol ile doğru eşitlenir; kesişim sayısını ortak denklemin $\\Delta$'sı belirler: $\\Delta > 0$ iki nokta, $\\Delta = 0$ teğet, $\\Delta < 0$ kesişmez. ÖSYM en çok teğetlik koşulunu sorar.",
      yontem: [
        "İki denklemi eşitle, her şeyi bir tarafa topla: ikinci derece denklem elde et.",
        "Teğet $\\Rightarrow \\Delta = 0$, kesişmez $\\Rightarrow \\Delta < 0$, iki noktada keser $\\Rightarrow \\Delta > 0$ koşulunu kur.",
        "Parametreyi çöz; teğet noktası istenirse çift kökü $x = -\\frac{b}{2a}$ ile bul.",
      ],
      celdiriciler: [
        { hata: "$\\Delta$'yı parabolün kendi denkleminde hesaplamak (doğruyu hiç katmamak)", uretir: "Parametreden bağımsız, ilgisiz sonuç" },
        { hata: "Eşitlerken doğrunun terimlerini yanlış işaretle taşımak", uretir: "Kaymış katsayılı denklemden yanlış $k$" },
      ],
      zorluk: "Zor",
      sikCikar: true,
      kombinasyon: ["dogru-analitik-ayt", "ikinci-derece-denklemler-ayt"],
      ornek: {
        soru: "$y = x^2 + 3x + 7$ parabolü ile $y = x + k$ doğrusu teğet olduğuna göre $k$ kaçtır?",
        cevap: "$x^2 + 3x + 7 = x + k \\Rightarrow x^2 + 2x + (7-k) = 0$; $\\Delta = 4 - 4(7-k) = 0 \\Rightarrow 4k = 24 \\Rightarrow k = 6$",
      },
    },
    {
      id: "parabol-07-maks-min-sozel",
      ad: "Maksimum–minimum sözel problemi (top atışı, kâr, alan)",
      aciklama:
        "Yükseklik–zaman, kâr–adet gibi ikinci derece modellenen sözel durum. En büyük değer ve o değere ulaşılan an tepe noktasından okunur.",
      yontem: [
        "Modeli tanı: $a < 0$ ise tepe maksimumu, $a > 0$ ise minimumu verir.",
        "Tepe apsisi $r = -\\frac{b}{2a}$: en büyük/küçük değerin GERÇEKLEŞTİĞİ an/adet budur.",
        "Tepe ordinatı $f(r)$: en büyük/küçük DEĞERİN kendisi budur. Soru hangisini istiyor, dikkatle oku.",
      ],
      celdiriciler: [
        { hata: "En büyük değeri soran soruya tepe apsisini (anı) vermek", uretir: "80 yerine 4 gibi zaman değeri" },
        { hata: "$r = -\\frac{b}{2a}$ hesabında $a$'nın negatif işaretini düşürmek", uretir: "İşaretçe/ölçekçe yanlış an (ör. $t = -4$)" },
      ],
      zorluk: "Zor",
      sikCikar: true,
      kombinasyon: ["fonksiyonlar-ayt"],
      ornek: {
        soru: "Yerden atılan bir topun yüksekliği $h(t) = -5t^2 + 40t$ (metre) ile modelleniyor. Topun ulaşabileceği en büyük yükseklik kaç metredir?",
        cevap: "$r = -\\frac{40}{2 \\cdot (-5)} = 4$, $h(4) = -5 \\cdot 16 + 40 \\cdot 4 = -80 + 160 = 80$ metre",
      },
    },
  ],
};

export default kb;
