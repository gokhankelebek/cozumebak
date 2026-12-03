import type { TopicSoruTipleri } from "./types";

// Açılar ve Doğrular (TYT · Temel Geometri). Teacher's catalogue of how ÖSYM
// asks this topic. Real exam questions are figure-based; each örnek describes
// the figure verbally, matching the site's quiz convention. Ordered easy→hard.
// Every örnek is hand-verified; celdiriciler map each classic wrong answer to
// the exact mistake that produces it.
const kb: TopicSoruTipleri = {
  slug: "acilar-dogrular",
  durum: "verified", // → "verified" after teacher sign-off
  tipler: [
    {
      id: "acilar-dogrular-01-tumler-butunler",
      ad: "Tümler–bütünler açı (oran/fark ile kurma)",
      aciklama:
        "İki açının toplamı $90^\\circ$ (tümler) veya $180^\\circ$ (bütünler) verilir; aralarındaki oran ya da fark üzerinden denklem kurdurulur. Konunun ısınma sorusu; asıl tuzak son adımda hangi açının istendiğidir.",
      yontem: [
        "Küçük açıya $x$ de; oran/fark koşulunu yaz (ör. büyük = $4x$).",
        "Tümlerse toplamı $90^\\circ$'ye, bütünlerse $180^\\circ$'ye eşitle, $x$'i çöz.",
        "Sorunun TAM olarak neyi istediğini oku: açının kendisi mi, tümleri mi, bütünleri mi?",
      ],
      celdiriciler: [
        { hata: "Tümler ile bütünleri karıştırmak (toplamı $90^\\circ$ yerine $180^\\circ$ ya da tersi almak)", uretir: "Doğru açının yarısı/iki katı ölçekli yanlış değer" },
        { hata: "Açıyı bulup istenen tümler/bütünler adımını atlamak", uretir: "$x$'in kendisi (ör. $54^\\circ$ yerine $36^\\circ$)" },
        { hata: "Büyük açıyı bulup küçük açı üzerinden istenen değeri hesaplamamak", uretir: "Büyük açı ya da onun tümleri/bütünleri" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "Bütünler iki açıdan büyüğünün ölçüsü küçüğünün 4 katıdır. Buna göre küçük açının tümleri kaç derecedir?",
        cevap: "$x + 4x = 180^\\circ \\Rightarrow x = 36^\\circ$; tümleri $90^\\circ - 36^\\circ = 54^\\circ$",
      },
    },
    {
      id: "acilar-dogrular-02-ters-komsu",
      ad: "Kesişen doğrularda ters ve komşu açılar",
      aciklama:
        "İki doğru bir noktada kesişir; karşılıklı (ters) açılar cebirsel ifadelerle verilir. Ters açılar EŞİT, komşu açılar bütünlerdir — hangisinin hangisi olduğu şekil okumadan şaşırılır.",
      yontem: [
        "Karşılıklı duran açılar ters açıdır: birbirine eşitle.",
        "Yan yana duran (komşu) açılar bütünlerdir: toplamı $180^\\circ$'ye eşitle.",
        "$x$'i çöz, sonra istenen açıyı hesapla — çoğu soru $x$'i değil bir açıyı ister.",
      ],
      celdiriciler: [
        { hata: "Ters açıları bütünler sanıp toplamı $180^\\circ$ almak", uretir: "Yanlış $x$ ve ondan türeyen yanlış açı" },
        { hata: "$x$'i bulup cevap sanmak", uretir: "$x$ değeri (ör. $110^\\circ$ yerine $20$)" },
        { hata: "Komşu açı istenirken ters açıyı vermek", uretir: "$180^\\circ -$ doğru cevap" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "Kesişen iki doğrunun oluşturduğu karşılıklı (ters) iki açının ölçüleri $(3x+10)^\\circ$ ve $(5x-30)^\\circ$'dir. Bu açılara komşu olan açının ölçüsü kaç derecedir?",
        cevap: "Ters açılar eşit: $3x + 10 = 5x - 30 \\Rightarrow x = 20$, açı $70^\\circ$; komşusu $180^\\circ - 70^\\circ = 110^\\circ$",
      },
    },
    {
      id: "acilar-dogrular-03-paralel-kesen",
      ad: "Paralel iki doğru + kesen (yöndeş / iç ters / dış ters)",
      aciklama:
        "$d_1 \\parallel d_2$ bir kesenle kesilir; oluşan sekiz açıdan ikisi cebirsel verilir. Yöndeş, iç ters ve dış ters açılar EŞİT; karşı durumlu (kesenin aynı tarafındaki iç) açılar BÜTÜNLER. Hangi çiftin eşit, hangisinin bütünler olduğu bu konunun kalbidir.",
      yontem: [
        "Verilen iki açının konumunu belirle: $Z$ (iç ters), $F$ (yöndeş), $U$/$C$ (karşı durumlu).",
        "$Z$ ve $F$ konumundakiler eşit; karşı durumlu içler $180^\\circ$'ye tamamlanır.",
        "Doğru ilişkiyle denklemi kur, $x$'i ve istenen açıyı bul.",
      ],
      celdiriciler: [
        { hata: "İç ters (eşit) açıları karşı durumlu sanıp $180^\\circ$'ye tamamlamak", uretir: "Yanlış $x$ (ör. eşitlik yerine toplam denkleminden gelen değer)" },
        { hata: "Karşı durumlu iç açıları eşit sanmak", uretir: "Bütünler ilişkisi kaçar; $180^\\circ - x$ yerine $x$" },
        { hata: "Doğruların paralel olduğu bilgisini kullanmadan şekilden tahmin", uretir: "Rastgele yakın değer" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "$d_1 \\parallel d_2$ doğruları bir kesenle kesiliyor. Oluşan iç ters açıların ölçüleri $(2x+30)^\\circ$ ve $(3x-10)^\\circ$'dir. Bu açıların ölçüsü kaç derecedir?",
        cevap: "İç ters açılar eşit: $2x + 30 = 3x - 10 \\Rightarrow x = 40$; açı $2 \\cdot 40 + 30 = 110^\\circ$",
      },
    },
    {
      id: "acilar-dogrular-04-kirik-cizgi",
      ad: "Paralel doğrular arasında kırık çizgi (Z kuralı / yardımcı paralel)",
      aciklama:
        "$d_1 \\parallel d_2$ arasında bir veya birden çok köşe yapan kırık çizgi; uç açılar verilir, köşedeki açı sorulur (ya da tersi). Çözümün anahtarı köşeden yardımcı paralel çizmektir — TYT'nin klasik şekil sorusu.",
      yontem: [
        "Kırık çizginin köşesinden $d_1$ ve $d_2$'ye paralel bir yardımcı doğru çiz.",
        "Köşedeki açı, yardımcı doğruyla iki parçaya ayrılır; her parça iç ters açıyla uçtaki açıya eşittir.",
        "Köşe açısı = iki uç açının TOPLAMI. Birden çok köşe varsa her köşeye ayrı paralel çiz.",
      ],
      celdiriciler: [
        { hata: "Uç açıları toplamak yerine çıkarmak", uretir: "İki açının farkı (ör. $75^\\circ$ yerine $5^\\circ$)" },
        { hata: "Köşe açısını $180^\\circ$'den açıların toplamını çıkararak bulmaya çalışmak", uretir: "$180^\\circ -$ (toplam) (ör. $105^\\circ$)" },
        { hata: "Yardımcı paralel çizmeden tek $Z$ kuralıyla açılardan birini doğrudan taşımak", uretir: "Uç açılardan yalnız biri" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      kombinasyon: ["ucgenler-tyt"],
      ornek: {
        soru: "$d_1 \\parallel d_2$ olmak üzere, $d_1$ üzerindeki $A$ noktasından çıkan bir kırık çizgi içerideki $B$ noktasında köşe yapıp $d_2$ üzerindeki $C$ noktasına ulaşıyor. Kırık çizgi $A$'da $d_1$ ile $40^\\circ$, $C$'de $d_2$ ile $35^\\circ$ açı yapıyor (iki açı da $B$ tarafına bakıyor). $m(ABC)$ kaç derecedir?",
        cevap: "$B$'den paralel çiz; iç terslerle $m(ABC) = 40^\\circ + 35^\\circ = 75^\\circ$",
      },
    },
    {
      id: "acilar-dogrular-05-aciortay",
      ad: "Açıortay içeren açı hesabı",
      aciklama:
        "Bir açının içine ışın(lar) çizilir, parçaların açıortayları arası açı sorulur. Kilit gözlem: iki komşu açının açıortayları arasındaki açı, toplam açının YARISIDIR — içteki ışının konumundan bağımsızdır.",
      yontem: [
        "Parçalara isim ver: $m(AOC) = a$, $m(COB) = b$ olsun; $a+b$ verilen toplam açıdır.",
        "Açıortaylar her parçayı yarıya böler: aradaki açı = $\\frac{a}{2} + \\frac{b}{2} = \\frac{a+b}{2}$.",
        "Özel durum: komşu BÜTÜNLER açıların açıortayları arasındaki açı her zaman $90^\\circ$'dir.",
      ],
      celdiriciler: [
        { hata: "Açıortaylar arası açıyı toplam açının kendisi sanmak", uretir: "$(a+b)$ (yarıya bölme unutulmuş, ör. $130^\\circ$)" },
        { hata: "İçteki ışının yerini bilmeden 'çözülemez' deyip parça değerleri aramak", uretir: "Zaman kaybı ya da rastgele parça varsayımından yanlış değer" },
        { hata: "Toplamı $180^\\circ$'ye tamamlayıp yarısını almak", uretir: "$\\frac{180^\\circ - (a+b)}{2}$ (ör. $25^\\circ$)" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "$m(AOB) = 130^\\circ$ ve $OC$, bu açının iç bölgesinde bir ışındır. $OX$ ışını $AOC$ açısının, $OY$ ışını $COB$ açısının açıortayıdır. $m(XOY)$ kaç derecedir?",
        cevap: "$m(XOY) = \\frac{m(AOC)}{2} + \\frac{m(COB)}{2} = \\frac{130^\\circ}{2} = 65^\\circ$ ($OC$'nin yerinden bağımsız)",
      },
    },
    {
      id: "acilar-dogrular-06-uc-paralel-iki-kesen",
      ad: "Üç paralel doğru + iki kesen (ortadaki doğruda birleşen açılar)",
      aciklama:
        "$d_1 \\parallel d_2 \\parallel d_3$; iki kesen ortadaki doğru üzerinde aynı noktada birleşir. Uçlardaki açılar verilir, birleşme noktasındaki açı sorulur. Ortadaki paralel, açıyı iç terslerle iki parçaya böler.",
      yontem: [
        "Birleşme noktasında ortadaki doğru ($d_2$) açıyı iki parçaya ayırır.",
        "Üst parça, birinci kesenin $d_1$ ile yaptığı iç açıya (iç ters) eşittir.",
        "Alt parça, ikinci kesenin $d_3$ ile yaptığı iç açıya (iç ters) eşittir; istenen açı ikisinin toplamıdır.",
      ],
      celdiriciler: [
        { hata: "İki iç ters açıyı toplamak yerine bütünlerinden gitmek", uretir: "$180^\\circ -$ (toplam) (ör. $60^\\circ$)" },
        { hata: "Açılardan birini yöndeş sanıp $180^\\circ$'ye tamamlayarak taşımak", uretir: "Bir parçası $180^\\circ - a$ olan yanlış toplam" },
        { hata: "Ortadaki doğruyu yok sayıp tek $Z$ kuralı uygulamak", uretir: "Uç açılardan yalnız biri ya da farkları" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "$d_1 \\parallel d_2 \\parallel d_3$ (yukarıdan aşağıya). $d_2$ üzerindeki $B$ noktasından çıkan $BA$ ışını $d_1$'i $A$'da, $BC$ ışını $d_3$'ü $C$'de kesiyor. $A$'da kesenin $d_1$ ile yaptığı iç açı $55^\\circ$, $C$'de kesenin $d_3$ ile yaptığı iç açı $65^\\circ$'dir (ikisi de $B$ tarafına bakıyor). $m(ABC)$ kaç derecedir?",
        cevap: "$d_2$ açıyı böler; iç terslerle $m(ABC) = 55^\\circ + 65^\\circ = 120^\\circ$",
      },
    },
    {
      id: "acilar-dogrular-07-saat-acisi",
      ad: "Saat açısı problemi (akrep–yelkovan)",
      aciklama:
        "Verilen saatte akrep ile yelkovan arasındaki açı sorulur. Kritik bilgi: yelkovan dakikada $6^\\circ$, akrep dakikada $0{,}5^\\circ$ ilerler — akrep saat başında DURMAZ.",
      yontem: [
        "Yelkovanın konumu: dakika $\\times 6^\\circ$.",
        "Akrebin konumu: saat $\\times 30^\\circ$ $+$ dakika $\\times 0{,}5^\\circ$ (yarım saatte $15^\\circ$ ilerler).",
        "Fark alınır; $180^\\circ$'den büyükse $360^\\circ$'den çıkarılıp dar/geniş olan istenen açı verilir. Kısa yol: $|30 \\cdot \\text{saat} - 5{,}5 \\cdot \\text{dakika}|$.",
      ],
      celdiriciler: [
        { hata: "Akrebi saat başındaki yerinde sabit sanmak (dakika payını unutmak)", uretir: "Doğru cevaptan dakika$\\times 0{,}5^\\circ$ sapma (ör. $105^\\circ$ yerine $90^\\circ$)" },
        { hata: "İki kolun farkı yerine yansıma (büyük) açıyı vermek", uretir: "$360^\\circ -$ doğru cevap (ör. $255^\\circ$)" },
        { hata: "Yelkovanı dakikada $6^\\circ$ yerine $1^\\circ$ ilerletmek", uretir: "Çok küçük ölçekli yanlış açı" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      ornek: {
        soru: "Saat 09:30'da akrep ile yelkovan arasındaki açı kaç derecedir?",
        cevap: "Akrep $9 \\cdot 30^\\circ + 30 \\cdot 0{,}5^\\circ = 285^\\circ$, yelkovan $30 \\cdot 6^\\circ = 180^\\circ$; fark $285^\\circ - 180^\\circ = 105^\\circ$",
      },
    },
  ],
};

export default kb;
