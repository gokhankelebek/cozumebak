import type { TopicSoruTipleri } from "./types";

// Ardışık Sayılar (TYT · Temel Kavramlar kümesi). Teacher's catalogue of how
// ÖSYM asks consecutive-number patterns. Ordered easy→hard. Every örnek is
// hand-verified; celdiriciler map each classic wrong answer to its mistake.
const kb: TopicSoruTipleri = {
  slug: "ardisik-sayilar",
  durum: "verified", // → "verified" after teacher sign-off
  tipler: [
    {
      id: "ardisik-01-ortanca-carpi-adet",
      ad: "Ardışık sayıların toplamı = ortanca $\\cdot$ adet",
      aciklama:
        "Tek adette (3, 5, 7…) ardışık sayının toplamı verilir; en büyük/en küçük terim istenir. Ortancayı toplam$\\div$adet ile bulan öğrenci denklemsiz çözer.",
      yontem: [
        "Adet tekse ortanca = toplam $\\div$ adet.",
        "Ortancadan uçlara adım say: en büyük = ortanca $+ \\frac{\\text{adet}-1}{2}$, en küçük = ortanca $- \\frac{\\text{adet}-1}{2}$.",
        "Ardışık tam sayıda adım 1, ardışık tek/çiftte adım 2'dir.",
      ],
      celdiriciler: [
        { hata: "Toplam$\\div$adet sonucunu en küçük terim sanmak", uretir: "65 toplamda en büyüğe $13+4=17$ demek" },
        { hata: "Uçlara giderken yanlış adım saymak ($\\frac{\\text{adet}-1}{2}$ yerine $\\frac{\\text{adet}}{2}$)", uretir: "Bir fazla/eksik kaymış uç değer" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "Ardışık 5 tam sayının toplamı 65 olduğuna göre en büyüğü kaçtır?",
        cevap: "Ortanca = $65 \\div 5 = 13 \\Rightarrow$ sayılar $11,12,13,14,15 \\Rightarrow$ en büyük 15",
      },
    },
    {
      id: "ardisik-02-toplamdan-denklem",
      ad: "Toplamı verilen ardışıklardan sayı bulma ($n, n+1, \\ldots$ denklemi)",
      aciklama:
        "Ardışık birkaç sayının toplamı verilir; en küçük/en büyük istenir. Ortanca yaklaşımı yerine denklem kurdurtan standart biçim; çift adette mecburen bu yol.",
      yontem: [
        "En küçüğe $n$ de; ardışıkları $n+1, n+2, \\ldots$ (tek/çiftte $n+2, n+4, \\ldots$) diye yaz.",
        "Toplamı $n$ cinsinden topla: katsayı$\\cdot n$ + sabit = verilen toplam.",
        "$n$'yi çöz; soruda İSTENEN terimi (en büyük mü, en küçük mü?) geri hesapla.",
      ],
      celdiriciler: [
        { hata: "$n$'yi bulup en büyük istenirken $n$'yi işaretlemek", uretir: "42 toplamlı üç çiftte 12 (en büyük 16 yerine)" },
        { hata: "Sabiti yanlış toplamak ($0+2+4$ yerine $2+4+6$)", uretir: "$n$ değeri 2 kaymış çözüm" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      kombinasyon: ["sayi-problemleri"],
      ornek: {
        soru: "Ardışık üç çift sayının toplamı 42 olduğuna göre en küçüğü kaçtır?",
        cevap: "$n+(n+2)+(n+4)=3n+6=42 \\Rightarrow n=12$ (sayılar $12,14,16$)",
      },
    },
    {
      id: "ardisik-03-ardisik-tek-cift-toplami",
      ad: "Ardışık tek / çift sayıların toplamı (adım 2 kurulumu)",
      aciklama:
        "Ardışık tek ya da çift sayılar toplamıyla verilir. Tek fark, terimler arası adımın 2 olması; adımı 1 kuran öğrenci sistematik yanlışa düşer.",
      yontem: [
        "Terimleri $n$, $n+2$, $n+4$, $\\ldots$ biçiminde adım 2 ile yaz.",
        "Toplayıp denklemi çöz; $n$'nin gerçekten tek/çift çıktığını kontrol et (çıkmıyorsa kurulum yanlış).",
        "İstenen terimi $n$'den adım adım hesapla.",
      ],
      celdiriciler: [
        { hata: "Ardışık tekleri $n$, $n+1$, $n+2$, $n+3$ diye kurmak", uretir: "$4n+6=64 \\Rightarrow n=14{,}5$ gibi tam sayı olmayan ara değer" },
        { hata: "En büyüğü $n+8$ sanmak (4 terimde son terim $n+6$)", uretir: "Doğrudan 2 fazla uç değer" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      kombinasyon: ["tek-cift-sayilar"],
      ornek: {
        soru: "Ardışık dört tek sayının toplamı 64 olduğuna göre en büyüğü kaçtır?",
        cevap: "$n+(n+2)+(n+4)+(n+6)=4n+12=64 \\Rightarrow n=13 \\Rightarrow$ en büyük $13+6=19$ ($13+15+17+19=64$)",
      },
    },
    {
      id: "ardisik-04-terim-adedi",
      ad: "Terim sayısı bulma ($(\\text{son} - \\text{ilk}) \\div \\text{artış} + 1$)",
      aciklama:
        "Eşit artışlı bir dizide kaç terim olduğu sorulur. $+1$'i unutmak bu sorunun tarihî hatasıdır; şıklarda bir eksiği hep bekler.",
      yontem: [
        "Artış miktarını belirle (ardışık teklerde/çiftlerde 2, katlarda kat sayısı).",
        "Terim sayısı = $(\\text{son} - \\text{ilk}) \\div \\text{artış} + 1$.",
        "$+1$'i EKLEMEYİ unutma: fark bölü artış yalnız adım sayısını verir, terim sayısını değil.",
      ],
      celdiriciler: [
        { hata: "$+1$ eklemeyi unutmak", uretir: "$\\frac{85-13}{4} = 18$ (doğru 19 yerine)" },
        { hata: "Artışı 1 almak (dizinin adımına bakmamak)", uretir: "$85-13+1 = 73$ gibi devasa değer" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "$13, 17, 21, \\ldots, 85$ dizisinde kaç terim vardır?",
        cevap: "$(85-13) \\div 4 + 1 = 72 \\div 4 + 1 = 18+1 = 19$",
      },
    },
    {
      id: "ardisik-05-1den-n-ye-toplam",
      ad: "1'den $n$'ye toplam formülü ($\\frac{n(n+1)}{2}$ uygulaması)",
      aciklama:
        "$1+2+\\cdots+n$ toplamı verilir $n$ istenir, ya da hikâyeleştirilir (üçgensel dizilim, sıra sıra koltuk). $n(n+1)$ çarpımını ardışık iki sayıya ayırmak çözümün son adımıdır.",
      yontem: [
        "$1+2+\\cdots+n = \\frac{n(n+1)}{2}$ formülünü kur.",
        "Verilen toplama eşitle: $n(n+1) = 2 \\cdot \\text{toplam}$.",
        "$2 \\cdot$ toplamı ardışık iki sayının çarpımı olarak yaz ($\\sqrt{2 \\cdot \\text{toplam}}$ civarına bak); küçük olan $n$'dir.",
      ],
      celdiriciler: [
        { hata: "2 ile çarpmayı unutup $n(n+1)=\\text{toplam}$ kurmak", uretir: "$n(n+1)=120$'den tam sayı çıkmayınca yanlış yuvarlama" },
        { hata: "Ardışık çarpımın büyük çarpanını $n$ almak", uretir: "$n=16$ (doğru 15 yerine)" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "$1+2+3+\\cdots+n = 120$ olduğuna göre $n$ kaçtır?",
        cevap: "$n(n+1)=240=15 \\cdot 16 \\Rightarrow n=15$",
      },
    },
    {
      id: "ardisik-07-takvimde-ayni-gunler",
      ad: "Takvimde aynı günlerin tarih toplamı",
      aciklama:
        "Bir ayın belirli bir gününe (örneğin çarşambalara) denk gelen tarihler 7'şer artan bir dizi oluşturur. Art arda iki günün tarih toplamları arasındaki fark verilir, ayın ilk gününün hangi gün olduğu sorulur. Fark küçükse iki günden eşit sayıda vardır; büyükse günlerden biri beş, diğeri dört kez geçmiştir ve ay o günle bitmiştir.",
      yontem: [
        "İki günden eşit sayıda varsa fark yalnızca gün sayısı kadar olur (4 ya da 5); verilen fark büyükse sayılar eşit değildir.",
        "İlk günün tarihlerine $s$, $s + 7$, $\\ldots$, $s + 28$ de; ertesi günün dört tarihi $s + 1$, $\\ldots$, $s + 22$ olur.",
        "Toplamları yaz: $5s + 70$ ve $4s + 46$; farkı $s + 24$'tür. Verilen farka eşitle.",
        "$s$'den ayın ilk gününe geri say.",
      ],
      celdiriciler: [
        { hata: "$s$'yi bulup geri saymadan o günün adını yazmak", uretir: "Çarşamba" },
        { hata: "Geri sayarken bir gün kaydırmak", uretir: "Pazartesi" },
        { hata: "İki günden de beşer tane olduğunu varsaymak (fark 5 çıkar)", uretir: "Çözümsüz sanmak" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      ornek: {
        soru: "Bir aydaki her çarşamba günü için o ayın kaçıncı günü olduğunu gösteren sayıların toplamı bir kâğıda, her perşembe günü için o ayın kaçıncı günü olduğunu gösteren sayıların toplamı başka bir kâğıda yazılıyor. Kâğıtlara yazılan iki sayı arasındaki fark 26 olduğuna göre bu ayın ilk günü hangi gündür? A) Pazartesi  B) Salı  C) Çarşamba  D) Perşembe  E) Cuma",
        cevap: "Fark 4 ya da 5 olmadığına göre beş çarşamba, dört perşembe vardır. Çarşambalar $s, \\ldots, s + 28$: toplam $5s + 70$; perşembeler $s + 1, \\ldots, s + 22$: toplam $4s + 46$. Fark $s + 24 = 26 \\Rightarrow s = 2$. Ayın 2'si çarşamba $\\Rightarrow$ 1'i salı $\\Rightarrow$ cevap B (kontrol: $2 + 9 + 16 + 23 + 30 = 80$, $3 + 10 + 17 + 24 = 54$)",
      },
    },
    {
      id: "ardisik-06-uc-terimler-ortalama",
      ad: "Uç terimlerin toplamı ve ortalama ilişkisi",
      aciklama:
        "Ardışık dizide toplam/ortalama verilip en büyük ile en küçüğün toplamı ya da farkı istenir. En büyük + en küçük = $2 \\cdot$ ortanca kısayolunu gören denklemsiz bitirir.",
      yontem: [
        "Ortancayı bul: toplam $\\div$ adet (adet tekse doğrudan ortancadır).",
        "Simetriden: en küçük + en büyük = $2 \\cdot$ ortanca.",
        "En büyük − en küçük = $(\\text{adet}-1) \\cdot \\text{artış}$ — toplamdan bağımsız, salt adede bağlı.",
      ],
      celdiriciler: [
        { hata: "En büyük + en küçük için ayrı ayrı hesaplayıp adım hatası yapmak", uretir: "38 yerine 37 ya da 39" },
        { hata: "Uçların farkını toplama bağlı sanmak", uretir: "Fark sorusunda toplamı işleme sokan yanlış değer" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      kombinasyon: ["sayi-problemleri", "temel-kavramlar"],
      ornek: {
        soru: "Ardışık 7 tam sayının toplamı 133 olduğuna göre en büyüğü ile en küçüğünün toplamı kaçtır?",
        cevap: "Ortanca = $133 \\div 7 = 19 \\Rightarrow$ en küçük 16, en büyük 22 $\\Rightarrow 16+22 = 38$ ($= 2 \\cdot 19$)",
      },
    },
  ],
};

export default kb;
