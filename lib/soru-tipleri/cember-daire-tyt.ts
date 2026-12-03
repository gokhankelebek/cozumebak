import type { TopicSoruTipleri } from "./types";

// Çember ve Daire (TYT · Temel Geometri). Teacher's catalogue of how ÖSYM asks
// this topic. Ordered easy→hard. Every örnek is hand-verified; celdiriciler map
// each classic wrong answer to the exact mistake that produces it. Geometri
// soruları şekilli sorulardır; örneklerde şekil sözel olarak tarif edilir.
const kb: TopicSoruTipleri = {
  slug: "cember-daire-tyt",
  durum: "verified", // → "verified" after teacher sign-off
  tipler: [
    {
      id: "cember-daire-tyt-01-merkez-cevre-aci",
      ad: "Merkez açı = yay, çevre açı = yayın yarısı",
      aciklama:
        "Aynı yayı gören merkez açı ile çevre açı arasındaki 2 kat ilişkisi. Konunun ısınma sorusu; hangi açının hangisinin yarısı olduğu şaşırılır.",
      yontem: [
        "Merkez açının ölçüsü = gördüğü yayın ölçüsü.",
        "Çevre açının ölçüsü = gördüğü yayın YARISI.",
        "Aynı yayı gören merkez açı, çevre açının 2 katıdır; çemberde tüm yayların toplamı $360^\\circ$'dir.",
      ],
      celdiriciler: [
        { hata: "Çevre açıyı gördüğü yaya (merkez açıya) eşit almak", uretir: "Yarıya bölünmemiş değer — ör. $50^\\circ$ yerine $100^\\circ$" },
        { hata: "İlişkiyi ters kurup çevre açıyı 2 ile çarpmak", uretir: "Doğrunun 4 katı ilişki — ör. $50^\\circ$ yerine $200^\\circ$" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "$O$ merkezli çemberde $AB$ yayını gören $AOB$ merkez açısı $100^\\circ$'dir. Aynı yayı gören $ACB$ çevre açısı kaç derecedir?",
        cevap: "Çevre açı = yay/2 = $100^\\circ/2 = 50^\\circ$",
      },
    },
    {
      id: "cember-daire-tyt-02-capi-goren-aci",
      ad: "Çapı gören çevre açı $90^\\circ$ (yarım çember)",
      aciklama:
        "Bir kenarı çap olan çevre açı sorusu: çapı gören açı daima $90^\\circ$'dir; kalan açı üçgenin iç açılarından tamamlanır. Aynı yayı gören çevre açıların eşitliğiyle birlikte kurgulanır.",
      yontem: [
        "$[AB]$ çap ise çember üzerindeki her $C$ için $m(ACB) = 90^\\circ$ (çap $180^\\circ$'lik yayı görür, $180/2 = 90$).",
        "$ABC$ dik üçgeninde verilen açıyla üçünücü açıyı tamamla: toplam $180^\\circ$.",
        "Aynı yayı gören çevre açılar eşittir — şekilde açı 'taşımak' için kullan.",
      ],
      celdiriciler: [
        { hata: "Kalan açıyı $90^\\circ$'den değil $180^\\circ$'den tamamlamak (dikliği unutmak)", uretir: "Bütünler açı — ör. $55^\\circ$ yerine $145^\\circ$" },
        { hata: "Çapı gören açıyı $180^\\circ$ sanmak", uretir: "Üçgen kurulamayan saçma değer; şıklarda $180 - 35 = 145$ tuzağına düşürür" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      kombinasyon: ["ucgenler-tyt"],
      ornek: {
        soru: "$[AB]$ çaplı $O$ merkezli çember üzerinde bir $C$ noktası alınıyor. $m(BAC) = 35^\\circ$ olduğuna göre $m(ABC)$ kaç derecedir?",
        cevap: "$m(ACB) = 90^\\circ$ (çapı görür) $\\Rightarrow m(ABC) = 180^\\circ - 90^\\circ - 35^\\circ = 55^\\circ$",
      },
    },
    {
      id: "cember-daire-tyt-03-teget-yaricap-diklik",
      ad: "Teğet $\\perp$ yarıçap: teğet açı hesabı",
      aciklama:
        "Dış noktadan çizilen teğet(ler)le açı sorusu. Değme noktasında teğet–yarıçap dikliği yazılıp dörtgenin/üçgenin iç açılarından istenen bulunur.",
      yontem: [
        "Değme noktasına yarıçap çiz: teğet ile yarıçap arasındaki açı $90^\\circ$'dir.",
        "İki teğet varsa $PAOB$ dörtgeninde açıları topla: $m(P) + 90^\\circ + 90^\\circ + m(AOB) = 360^\\circ$.",
        "Merkez açı $m(AOB)$, küçük $AB$ yayına eşittir; büyük yay = $360^\\circ$ − küçük yay.",
      ],
      celdiriciler: [
        { hata: "Teğet–yarıçap dikliğini kurmayıp teğetler arası açıyı yay sanmak", uretir: "$m(P)$ değerinin kendisi — ör. $140^\\circ$ yerine $40^\\circ$" },
        { hata: "Küçük yay istenirken büyük yayı ($360^\\circ - 140^\\circ$) vermek", uretir: "Tamamlayan yay — ör. $140^\\circ$ yerine $220^\\circ$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "$P$ dış noktasından $O$ merkezli çembere çizilen $[PA$ ve $[PB$ teğetleri arasındaki açı $m(APB) = 40^\\circ$'dir. Küçük $AB$ yayı kaç derecedir?",
        cevap: "$PAOB$ dörtgeninde $40^\\circ + 90^\\circ + 90^\\circ + m(AOB) = 360^\\circ \\Rightarrow m(AOB) = 140^\\circ$, küçük yay $140^\\circ$",
      },
    },
    {
      id: "cember-daire-tyt-04-teget-parcalari",
      ad: "Dış noktadan teğet parçalarının eşitliği",
      aciklama:
        "Dış bir noktadan çembere çizilen iki teğet parçası eşittir ($|PA| = |PB|$); uzunluklar $x$'li ifadeyle verilip denklem kurdurulur.",
      yontem: [
        "Aynı dış noktadan çizilen teğet parçaları eşittir: $|PA| = |PB|$.",
        "Verilen ifadeleri eşitle, $x$'i çöz.",
        "İstenen uzunluğu $x$'i yerine koyarak bul; iki ifadenin aynı değeri verdiğini sağla.",
      ],
      celdiriciler: [
        { hata: "İfadeleri eşitlemek yerine toplamayıp/toplayıp yanlış denklem kurmak ($2x + 3 + 3x - 1 = \\ldots$ gibi)", uretir: "Denklemsiz rastgele $x$; şıklarda $x$'in kendisi ($4$) cevap sanılır" },
        { hata: "$x$'i bulup $|PA|$'yı hesaplamadan bırakmak", uretir: "Uzunluk $11$ yerine $x = 4$" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "$P$ dış noktasından çembere çizilen teğetlerin değme noktaları $A$ ve $B$'dir. $|PA| = 2x + 3$, $|PB| = 3x - 1$ olduğuna göre $|PA|$ kaç birimdir?",
        cevap: "$2x + 3 = 3x - 1 \\Rightarrow x = 4 \\Rightarrow |PA| = 2 \\cdot 4 + 3 = 11$",
      },
    },
    {
      id: "cember-daire-tyt-05-cevre-yay-uzunlugu",
      ad: "Çember çevresi $2\\pi r$ ve yay uzunluğu",
      aciklama:
        "Çevre ya da merkez açısı verilen yayın uzunluğu istenir. Yay uzunluğu, çevrenin merkez açı oranı kadarıdır.",
      yontem: [
        "Çevre = $2\\pi r$.",
        "Yay uzunluğu = $\\frac{\\alpha}{360^\\circ} \\cdot 2\\pi r$ — merkez açının çevredeki payı.",
        "Uzunluk isteniyorsa $2\\pi r$, alan isteniyorsa $\\pi r^2$ ile başla; ikisini karıştırma.",
      ],
      celdiriciler: [
        { hata: "Yay uzunluğunda alan formülü $\\pi r^2$ kullanmak", uretir: "$\\frac{60}{360} \\cdot 36\\pi = 6\\pi$ — $2\\pi$ yerine $6\\pi$" },
        { hata: "Merkez açı oranını unutup tüm çevreyi vermek", uretir: "$2\\pi \\cdot 6 = 12\\pi$ — $2\\pi$ yerine $12\\pi$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "Yarıçapı 6 birim olan çemberde merkez açısı $60^\\circ$ olan yayın uzunluğu kaç birimdir?",
        cevap: "$\\frac{60}{360} \\cdot 2\\pi \\cdot 6 = \\frac{1}{6} \\cdot 12\\pi = 2\\pi$",
      },
    },
    {
      id: "cember-daire-tyt-06-daire-dilim-alani",
      ad: "Daire alanı $\\pi r^2$ ve daire dilimi alanı",
      aciklama:
        "Merkez açısı verilen dilimin (pasta/pizza dilimi) alanı istenir. Dilim alanı, daire alanının merkez açı oranı kadarıdır; günlük yaşam kurgusuyla sık gelir.",
      yontem: [
        "Daire alanı = $\\pi r^2$.",
        "Dilim alanı = $\\frac{\\alpha}{360^\\circ} \\cdot \\pi r^2$.",
        "Eşit parçaya bölünmüş dairede bir parça = alan/parça sayısı; istenen parça sayısıyla çarp.",
      ],
      celdiriciler: [
        { hata: "Dilim alanında çevre formülü $2\\pi r$ kullanmak", uretir: "$\\frac{120}{360} \\cdot 12\\pi = 4\\pi$ — $12\\pi$ yerine $4\\pi$" },
        { hata: "Merkez açı oranını uygulamayıp tüm daire alanını vermek", uretir: "$\\pi \\cdot 6^2 = 36\\pi$ — $12\\pi$ yerine $36\\pi$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "Yarıçapı 6 birim olan bir dairede merkez açısı $120^\\circ$ olan dilimin alanı kaç birim karedir?",
        cevap: "$\\frac{120}{360} \\cdot \\pi \\cdot 6^2 = \\frac{1}{3} \\cdot 36\\pi = 12\\pi$",
      },
    },
    {
      id: "cember-daire-tyt-07-halka-alani",
      ad: "Halka alanı (iç içe iki daire)",
      aciklama:
        "Aynı merkezli iki daire arasında kalan halka bölgenin alanı: yürüyüş yolu, çerçeve, CD kurgularıyla sorulur. Alan = büyük daire − küçük daire.",
      yontem: [
        "Halka alanı = $\\pi R^2 - \\pi r^2 = \\pi(R^2 - r^2)$.",
        "$R^2 - r^2 = (R - r)(R + r)$ çarpanlaması işlemi hızlandırır.",
        "Yol/çerçeve 'genişliği' verilmişse $R = r + \\text{genişlik}$ olarak kur; kareler farkını yarıçap farkının karesiyle karıştırma.",
      ],
      celdiriciler: [
        { hata: "$\\pi(R^2 - r^2)$ yerine $\\pi(R - r)^2$ almak", uretir: "$\\pi(5 - 3)^2 = 4\\pi$ — $16\\pi$ yerine $4\\pi$" },
        { hata: "Küçük daireyi çıkarmayıp yalnız büyük dairenin alanını vermek", uretir: "$\\pi \\cdot 5^2 = 25\\pi$ — $16\\pi$ yerine $25\\pi$" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      kombinasyon: ["dortgenler-tyt"],
      ornek: {
        soru: "Aynı merkezli iki çemberden büyüğünün yarıçapı 5, küçüğünün yarıçapı 3 birimdir. İki çember arasında kalan halka bölgenin alanı kaç birim karedir?",
        cevap: "$\\pi(5^2 - 3^2) = \\pi(25 - 9) = 16\\pi$",
      },
    },
    {
      id: "cember-daire-tyt-08-donen-tekerde-yol-aci",
      ad: "Dönen tekerlekte yol–açı ilişkisi (çevre bir tam turdur)",
      aciklama:
        "Tekerleğe bağlı bir tel döner; tekerleğin dışındaki sabit iki parçayla üst üste geldiği anlardaki yol uzunlukları verilir. Telin aynı parçayla art arda iki kez üst üste gelmesi arasında tekerlek bir tam tur atar: aradaki yol tekerleğin çevresidir. İki farklı parçaya ulaşma arasındaki yol ise aralarındaki açıyla orantılıdır.",
      yontem: [
        "Aynı parçayla iki karşılaşma arasındaki yol farkını al: bu çevredir.",
        "İki farklı parçayla ilk karşılaşmalar arasındaki yol farkını al.",
        "Oranla: açı = $\\frac{\\text{yol farkı}}{\\text{çevre}} \\cdot 360^\\circ$.",
        "Dar açı isteniyorsa ve sonuç $180^\\circ$'den büyükse $360^\\circ$'ye tamamla.",
      ],
      celdiriciler: [
        { hata: "Çevreyi ikinci karşılaşmadaki toplam yol ($300$) sanmak", uretir: "60" },
        { hata: "Açıyı ilk karşılaşmadaki yolla (60 cm) hesaplamak", uretir: "90" },
        { hata: "Yol farkını çevreye değil $360$'a oranlamak", uretir: "50" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      kombinasyon: ["oran-oranti-tyt"],
      ornek: {
        soru: "Bir tekerleğin merkezine bağlı kırmızı ve mavi iki parça tekerlekle birlikte dönmemekte, siyah bir tel ise tekerlekle birlikte dönmektedir. Tekerlek aynı yönde yuvarlanırken başlangıçtan itibaren 60 cm yol aldığında siyah tel ilk kez mavi parçayla, 110 cm yol aldığında ilk kez kırmızı parçayla, 300 cm yol aldığında ikinci kez mavi parçayla üst üste geliyor. Buna göre kırmızı ve mavi parçalar arasındaki dar açının ölçüsü kaç derecedir? A) 50  B) 60  C) 72  D) 75  E) 90",
        cevap: "Mavi parçayla iki karşılaşma arası $300 - 60 = 240$ cm: tekerleğin çevresi. Maviden kırmızıya $110 - 60 = 50$ cm $\\Rightarrow$ açı $\\frac{50}{240} \\cdot 360^\\circ = 75^\\circ$ $\\Rightarrow$ cevap D",
      },
    },
    {
      id: "cember-daire-tyt-09-ayni-noktadan-kirisler",
      ad: "Aynı noktadan çizilen kirişler (eşit kirişler çapa göre simetriktir)",
      aciklama:
        "Çember üzerindeki bir noktadan birkaç kiriş çizilir; en uzun kirişin uzunluğu ve iki kirişin eşit olduğu bilgisi verilir. Bir noktadan çizilen eşit iki kiriş, o noktadan geçen çapa göre simetriktir; aralarında tam ortada kalan kiriş çaptır. Çap bulununca uzunluğu bilinen kirişin gördüğü merkez açı ve yay uzunluğu hesaplanır.",
      yontem: [
        "Eşit iki kirişin tam ortasındaki kirişi bul: bu çaptır ve en uzun kiriştir.",
        "Yarıçapı yaz.",
        "Uzunluğu verilen kirişin merkez açısını bul: kiriş = $2r \\cdot \\sin\\frac{\\text{açı}}{2}$.",
        "Yay uzunluğu = $2\\pi r \\cdot \\frac{\\text{merkez açı}}{360^\\circ}$.",
      ],
      celdiriciler: [
        { hata: "En uzun kirişi yarıçap sanmak ($r = 24$)", uretir: "Kirişe uymayan bir merkez açı" },
        { hata: "Merkez açı yerine çevre açıyı ($45^\\circ$) kullanmak", uretir: "$3\\pi$" },
        { hata: "Küçük yay yerine büyük yayı vermek", uretir: "$18\\pi$" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      ornek: {
        soru: "Bir çemberin $P$ noktasından sırasıyla $[PK]$, $[PL]$, $[PM]$, $[PN]$ ve $[PR]$ kirişleri çizilmiştir; art arda gelen her iki kiriş arasındaki açılar birbirine eşittir. Bu beş kirişten en uzun olanın uzunluğu 24 birim olup $[PK]$ ve $[PM]$ kirişlerinin uzunlukları eşittir. $[PR]$ kirişinin uzunluğu $12\\sqrt{2}$ birim olduğuna göre, üzerinde diğer kirişlerin uç noktaları bulunmayan $PR$ yayının uzunluğu kaç birimdir? A) $3\\pi$  B) $4\\pi$  C) $6\\pi$  D) $9\\pi$  E) $18\\pi$",
        cevap: "$[PK]$ ve $[PM]$ eşit olduğundan ortalarındaki $[PL]$ çaptır: $2r = 24$, $r = 12$. $12\\sqrt{2} = 2 \\cdot 12 \\cdot \\sin\\frac{\\text{açı}}{2} \\Rightarrow$ merkez açı $90^\\circ$. Yay uzunluğu $2\\pi \\cdot 12 \\cdot \\frac{90}{360} = 6\\pi$ $\\Rightarrow$ cevap C",
      },
    },
  ],
};

export default kb;
