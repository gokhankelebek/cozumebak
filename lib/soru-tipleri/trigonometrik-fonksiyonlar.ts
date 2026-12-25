import type { TopicSoruTipleri } from "./types";

// TRİGONOMETRİK FONKSİYONLAR (11. sınıf · Trigonometri). Bölgelere göre
// işaret, özel açıların değerleri, temel özdeşlik, periyot, en büyük–en küçük
// değer, sıralama. Arketipler MEB programındaki öğrenme çıktılarından ve okul
// sınavlarının alışılmış soru kalıplarından çıkarıldı (ÖSYM kataloğundan
// değil). Ordered easy→hard. Every örnek is hand-verified.
const kb: TopicSoruTipleri = {
  slug: "trigonometrik-fonksiyonlar",
  durum: "taslak",
  tipler: [
    {
      id: "trigfonk11-01-isaret",
      ad: "Bölgeye göre işaret belirleme",
      aciklama:
        "Birkaç trigonometrik değerin çarpımının ya da tek tek her birinin işareti sorulur. Her açının bölgesi bulunur; I. bölgede hepsi, II. bölgede yalnız sinüs, III. bölgede yalnız tanjant ve kotanjant, IV. bölgede yalnız kosinüs pozitiftir.",
      yontem: [
        "Her açının hangi bölgede olduğunu yaz.",
        "O bölgede istenen fonksiyonun işaretini belirle.",
        "İşaretleri çarp: negatiflerin sayısı tekse sonuç negatiftir.",
      ],
      celdiriciler: [
        { hata: "IV. bölgede tanjantı pozitif saymak", uretir: "pozitif" },
        { hata: "II. bölgede kosinüsü pozitif saymak", uretir: "pozitif" },
        { hata: "Açı büyük diye değeri pozitif sanmak, bölgeye bakmamak", uretir: "pozitif" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "$\\sin 200^\\circ \\cdot \\cos 100^\\circ \\cdot \\tan 300^\\circ$ çarpımının işareti nedir?",
        cevap: "$200^\\circ$ III. bölge: $\\sin$ $(-)$; $100^\\circ$ II. bölge: $\\cos$ $(-)$; $300^\\circ$ IV. bölge: $\\tan$ $(-)$. $(-)(-)(-)$ = negatif",
      },
    },
    {
      id: "trigfonk11-02-ozel-aci",
      ad: "Özel açının değerini bulma",
      aciklama:
        "$120^\\circ$, $150^\\circ$, $225^\\circ$, $300^\\circ$ gibi bir açının sinüs, kosinüs ya da tanjantı sorulur. Açının $x$ eksenine uzaklığı olan dar açı (referans açı) ve bölgenin işareti birlikte kullanılır.",
      yontem: [
        "Açının bölgesini bul.",
        "Referans açıyı hesapla: II. bölgede $180^\\circ - x$, III. bölgede $x - 180^\\circ$, IV. bölgede $360^\\circ - x$.",
        "Referans açının değerini tablodan al.",
        "Bölgenin işaretini önüne koy.",
      ],
      celdiriciler: [
        { hata: "Bölge işaretini koymayı unutmak", uretir: "$\\frac{1}{2}$" },
        { hata: "Referans açıyı $30^\\circ$ almak ($270^\\circ - 240^\\circ$)", uretir: "$-\\frac{\\sqrt{3}}{2}$" },
        { hata: "$240^\\circ = 2 \\cdot 120^\\circ$ diye $\\cos 240^\\circ = 2 \\cdot \\cos 120^\\circ$ yazmak", uretir: "$-1$" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "$\\cos 240^\\circ$ kaçtır?",
        cevap: "$240^\\circ$ III. bölgededir, referans açı $240^\\circ - 180^\\circ = 60^\\circ$. III. bölgede kosinüs negatiftir $\\Rightarrow \\cos 240^\\circ = -\\cos 60^\\circ = -\\frac{1}{2}$",
      },
    },
    {
      id: "trigfonk11-03-temel-ozdeslik",
      ad: "Temel özdeşlikle diğer oranı bulma",
      aciklama:
        "Bir açının sinüsü ya da kosinüsü ile bulunduğu bölge verilir; diğeri sorulur. $\\sin^2 x + \\cos^2 x = 1$ kullanılır ve karekök alınırken işaret bölgeye göre seçilir.",
      yontem: [
        "$\\sin^2 x + \\cos^2 x = 1$ eşitliğinde bilineni yerine koy.",
        "İstenen oranın karesini bul.",
        "Karekök al: sonuç $\\pm$ çıkar.",
        "Bölgeye bakıp doğru işareti seç.",
      ],
      celdiriciler: [
        { hata: "Bölgeye bakmadan pozitif kökü almak", uretir: "$\\frac{12}{13}$" },
        { hata: "Kare almadan çıkarmak ($1 - \\frac{5}{13}$)", uretir: "$\\frac{8}{13}$" },
        { hata: "Karekök almayı unutmak", uretir: "$\\frac{144}{169}$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "$x$ açısı III. bölgededir ve $\\cos x = -\\frac{5}{13}$'tür. $\\sin x$ kaçtır?",
        cevap: "$\\sin^2 x = 1 - \\frac{25}{169} = \\frac{144}{169} \\Rightarrow \\sin x = \\pm\\frac{12}{13}$. III. bölgede sinüs negatiftir $\\Rightarrow \\sin x = -\\frac{12}{13}$",
      },
    },
    {
      id: "trigfonk11-04-tanjant",
      ad: "Bir oran verilince tanjantı bulma",
      aciklama:
        "Sinüs ya da kosinüs ile bölge verilir, tanjant sorulur. Önce eksik oran bulunur, sonra $\\tan x = \\frac{\\sin x}{\\cos x}$ yazılır. İşaret iki kez düşünülür: önce eksik oranın, sonra bölümün işareti.",
      yontem: [
        "Temel özdeşlikle eksik oranı bul ve işaretini bölgeye göre seç.",
        "$\\tan x = \\frac{\\sin x}{\\cos x}$ yaz.",
        "Kesri sadeleştir.",
        "Sonucun işaretini bölgeyle karşılaştır.",
      ],
      celdiriciler: [
        { hata: "Kosinüsün işaretini yanlış seçmek ya da sonucu pozitif yazmak", uretir: "$\\frac{3}{4}$" },
        { hata: "Oranı ters kurmak ($\\frac{\\cos x}{\\sin x}$)", uretir: "$-\\frac{4}{3}$" },
        { hata: "Kosinüsü bulmadan sinüs değerini tanjant sanmak", uretir: "$-\\frac{3}{5}$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "$x$ açısı IV. bölgededir ve $\\sin x = -\\frac{3}{5}$'tir. $\\tan x$ kaçtır?",
        cevap: "$\\cos^2 x = 1 - \\frac{9}{25} = \\frac{16}{25}$; IV. bölgede kosinüs pozitiftir $\\Rightarrow \\cos x = \\frac{4}{5}$. $\\tan x = \\frac{-\\frac{3}{5}}{\\frac{4}{5}} = -\\frac{3}{4}$",
      },
    },
    {
      id: "trigfonk11-05-periyot",
      ad: "Periyot bulma",
      aciklama:
        "$y = a \\cdot \\sin(bx)$ ya da $y = a \\cdot \\cos(bx)$ biçiminde bir fonksiyon verilir ve periyodu sorulur. Periyodu yalnız $x$'in katsayısı belirler: $\\frac{2\\pi}{|b|}$. Öndeki $a$ katsayısı periyodu değiştirmez.",
      yontem: [
        "$x$'in katsayısını ($b$) belirle.",
        "Sinüs ve kosinüs için periyot $\\frac{2\\pi}{|b|}$'dir.",
        "Fonksiyonun önündeki katsayıyı ve eklenen sabiti hesaba katma.",
      ],
      celdiriciler: [
        { hata: "Öndeki katsayıyla çarpmak ($3 \\cdot \\frac{\\pi}{2}$)", uretir: "$\\frac{3\\pi}{2}$" },
        { hata: "$2\\pi$'yi $b$'ye bölmek yerine $b$ ile çarpmak", uretir: "$8\\pi$" },
        { hata: "$2\\pi$ yerine $\\pi$ kullanmak", uretir: "$\\frac{\\pi}{4}$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "$f(x) = 3 \\cdot \\sin(4x)$ fonksiyonunun periyodu kaçtır?",
        cevap: "$b = 4 \\Rightarrow$ periyot $= \\frac{2\\pi}{4} = \\frac{\\pi}{2}$",
      },
    },
    {
      id: "trigfonk11-06-en-buyuk-en-kucuk",
      ad: "En büyük ve en küçük değer",
      aciklama:
        "$a + b \\cdot \\sin x$ ya da $a + b \\cdot \\cos x$ biçiminde bir ifadenin alabileceği en büyük ya da en küçük değer sorulur. $\\sin x$ ve $\\cos x$, $-1$ ile $1$ arasında değer alır; $b$ negatifse en küçük değer $\\sin x = 1$ iken oluşur.",
      yontem: [
        "$-1 \\le \\sin x \\le 1$ eşitsizliğini yaz.",
        "Eşitsizliği $b$ ile çarp; $b$ negatifse yön değiştir.",
        "$a$ sabitini her tarafa ekle.",
        "Aralığın uçlarını oku.",
      ],
      celdiriciler: [
        { hata: "En küçük değer için $\\sin x = -1$ koymak (katsayının negatif olduğunu görmemek)", uretir: "$5$" },
        { hata: "$\\sin x = 0$ koymak", uretir: "$3$" },
        { hata: "Sabiti eklemeyi unutmak", uretir: "$-2$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "$f(x) = 3 - 2 \\cdot \\sin x$ fonksiyonunun en küçük değeri kaçtır?",
        cevap: "$-1 \\le \\sin x \\le 1 \\Rightarrow -2 \\le -2 \\cdot \\sin x \\le 2 \\Rightarrow 1 \\le f(x) \\le 5$. En küçük değer $1$'dir ($\\sin x = 1$ iken).",
      },
    },
    {
      id: "trigfonk11-07-siralama",
      ad: "Trigonometrik değerleri sıralama",
      aciklama:
        "Farklı bölgelerdeki açıların sinüs ya da kosinüs değerleri verilir ve küçükten büyüğe sıralanması istenir. Önce işaretler ayrılır, sonra değerler aynı bölgeye (dar açılara) taşınır. I. bölgede açı büyüdükçe sinüs artar, kosinüs azalır.",
      yontem: [
        "Her değerin işaretini bölgeden bul; negatifler en küçüktür.",
        "Pozitif olanları referans açıyla dar açıya çevir.",
        "Dar açılarda sinüs için büyük açı büyük değer, kosinüs için büyük açı küçük değer verir.",
        "Sıralamayı yaz.",
      ],
      celdiriciler: [
        { hata: "Açı büyüdükçe sinüsün hep büyüdüğünü sanmak", uretir: "$a < b < c$" },
        { hata: "$\\sin 200^\\circ$'ü pozitif saymak ($\\sin 20^\\circ$ ile eşit görmek)", uretir: "$a = c < b$" },
        { hata: "$\\sin 100^\\circ$'ü $\\sin 10^\\circ$ gibi düşünmek", uretir: "$c < b < a$" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      ornek: {
        soru: "$a = \\sin 20^\\circ$, $b = \\sin 100^\\circ$, $c = \\sin 200^\\circ$ sayılarını küçükten büyüğe sıralayınız.",
        cevap: "$c = \\sin 200^\\circ$ negatiftir (III. bölge). $b = \\sin 100^\\circ = \\sin 80^\\circ$ ve $\\sin 20^\\circ < \\sin 80^\\circ \\Rightarrow c < a < b$",
      },
    },
  ],
};

export default kb;
