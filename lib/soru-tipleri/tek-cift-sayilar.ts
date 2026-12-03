import type { TopicSoruTipleri } from "./types";

// Tek-Çift Sayılar (TYT · Temel Kavramlar kümesi). Teacher's catalogue of how
// ÖSYM asks parity. Ordered easy→hard. Every örnek is hand-verified;
// celdiriciler map each classic wrong answer to the exact mistake behind it.
const kb: TopicSoruTipleri = {
  slug: "tek-cift-sayilar",
  durum: "verified", // → "verified" after teacher sign-off
  tipler: [
    {
      id: "tek-cift-01-toplam-carpim-kurallari",
      ad: "Toplam ve çarpımın tekliği-çiftliği (temel parite tablosu)",
      aciklama:
        "$a$ ve $b$'nin pariteleri verilir; $a+b$, $a \\cdot b$, $a+2b$ gibi ifadelerden hangilerinin tek/çift olduğu sorulur. Konunun ısınma sorusu.",
      yontem: [
        "Toplama: $\\text{tek} + \\text{tek} = \\text{çift}$, $\\text{çift} + \\text{çift} = \\text{çift}$, $\\text{tek} + \\text{çift} = \\text{tek}$.",
        "Çarpma: içinde EN AZ BİR çift çarpan varsa sonuç çift; $\\text{tek} \\cdot \\text{tek} = \\text{tek}$.",
        "$2b$, $4a$ gibi katsayısı çift olan terimler her zaman çifttir; toplamda parite belirlemez.",
        "Her ifadeyi bu kurallarla tek tek etiketle.",
      ],
      celdiriciler: [
        { hata: "$\\text{tek} + \\text{tek} = \\text{tek}$ sanmak", uretir: "$a+b$'yi tek etiketlemek" },
        { hata: "$\\text{tek} \\cdot \\text{tek} = \\text{çift}$ sanmak (toplama kuralıyla karıştırmak)", uretir: "$a \\cdot b$'yi çift etiketlemek" },
        { hata: "$2b$'nin $b$ tek iken tek olduğunu sanmak", uretir: "$a+2b$ için yanlış parite" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "$a$ ve $b$ tek tam sayılar ise $a+b$, $a \\cdot b$, $a+2b$ ifadelerinden hangileri çifttir?",
        cevap: "$a+b = \\text{tek} + \\text{tek}$ çift; $a \\cdot b = \\text{tek} \\cdot \\text{tek}$ tek; $a+2b = \\text{tek} + \\text{çift}$ tek $\\Rightarrow$ yalnız $a+b$",
      },
    },
    {
      id: "tek-cift-02-uslu-ifade-paritesi",
      ad: "Üslü ifadenin paritesi ($\\text{tek}^n$ tek kalır)",
      aciklama:
        "Büyük üslü sayıların toplam/farkının tek mi çift mi olduğu sorulur. Üs pariteyi DEĞİŞTİRMEZ; parite tabana bakar — bunu gören 20 saniyede çözer.",
      yontem: [
        "Tabana bak: taban tekse her pozitif kuvveti tek, taban çiftse her pozitif kuvveti çifttir.",
        "Üsün büyüklüğü ve tek/çift olması pariteyi etkilemez (işareti etkileyebilir, pariteyi asla).",
        "Terimleri tek/çift diye etiketleyip toplama kurallarını uygula.",
      ],
      celdiriciler: [
        { hata: "Üs çift olunca sonucu çift sanmak ($5^{2026}$ çift demek)", uretir: "$\\text{çift} + \\text{tek} = \\text{tek}$ gibi ters parite" },
        { hata: "Üssü pariteye dahil edip taban yerine üsle karar vermek", uretir: "Rastgele ters etiketleme" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "$n$ pozitif tam sayı olmak üzere $7^n + 6^n$ toplamı tek midir, çift midir?",
        cevap: "$7^n$ tek, $6^n$ çift; $\\text{tek} + \\text{çift} = \\text{tek}$",
      },
    },
    {
      id: "tek-cift-03-kosuldan-parite-cikarimi",
      ad: "Çarpım-toplam koşulundan parite çıkarımı ($a \\cdot b$ çift, $a+b$ tek ise…)",
      aciklama:
        "$a \\cdot b$ ve $a+b$'nin pariteleri verilir, $a$ ile $b$ hakkında 'kesinlikle doğru' olan istenir. $a+b$ tek $\\Rightarrow$ biri tek biri çift çıkarımı sorunun anahtarıdır.",
      yontem: [
        "$a+b$ tek $\\Rightarrow$ $a$ ile $b$ zıt paritelidir (biri tek, biri çift).",
        "$a+b$ çift $\\Rightarrow$ ikisi aynı paritelidir; hangisi olduğuna $a \\cdot b$ karar verir ($a \\cdot b$ tekse ikisi tek).",
        "Çıkarımı şıklardaki her ifadeye uygula; 'kesinlikle' diyorsa tek bir karşı örnek şıkkı eler.",
      ],
      celdiriciler: [
        { hata: "$a+b$ tek iken ikisini de tek sanmak", uretir: "$a-b$ çift gibi yanlış 'kesin' ifade" },
        { hata: "$a \\cdot b$ çift $\\Rightarrow$ ikisi de çift sanmak (biri yeter)", uretir: "$b$ çifttir'i kesin doğru işaretlemek" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      kombinasyon: ["temel-kavramlar"],
      ornek: {
        soru: "$a$, $b$ tam sayılar; $a \\cdot b$ çift ve $a+b$ tek ise $a-b$ için ne söylenir?",
        cevap: "$a+b$ tek $\\Rightarrow$ biri tek biri çift $\\Rightarrow a-b = \\text{tek} \\mp \\text{çift} = \\text{tek}$; $a-b$ daima tektir",
      },
    },
    {
      id: "tek-cift-04-denklemli-parite",
      ad: "Denklemli parite sorusu ($3a + 2b$ tek ise $a$…)",
      aciklama:
        "Katsayılı bir ifadenin paritesi verilir, bilinmeyenin paritesi ve ondan türeyen ifadeler istenir. Çift katsayılı terimin pariteye etkisiz olduğunu görmek yeterli.",
      yontem: [
        "Çift katsayılı terimleri ($2b$, $4c$…) 'çift' diye işaretle; ifadenin paritesini tek başına diğer terim belirler.",
        "$3a + \\text{çift} = \\text{tek} \\Rightarrow 3a$ tek $\\Rightarrow a$ tek ($3$ tek olduğundan çarpım ancak $a$ tekken tek olur).",
        "Bulduğun pariteyi şıklardaki $a^2$, $a+1$, $5a$ gibi ifadelere taşı.",
      ],
      celdiriciler: [
        { hata: "$2b$ terimini parite hesabına katmak ($b$'ye göre sonuç değişir sanmak)", uretir: "'Belirlenemez' cevabı" },
        { hata: "$3a$ tek $\\Rightarrow a$ çift sanmak ($3$'ün tekliğini es geçmek)", uretir: "$a$ çifttir; $a+1$ tektir zinciri baştan yanlış" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "$a$, $b$ tam sayılar; $3a + 2b$ tek olduğuna göre $a$ tek midir, çift midir?",
        cevap: "$2b$ çift $\\Rightarrow 3a$ tek olmalı; $3$ tek olduğundan $a$ tektir",
      },
    },
    {
      id: "tek-cift-05-ardisik-carpim-ciftligi",
      ad: "Ardışık sayıların çarpımı ($n(n+1)$ daima çift)",
      aciklama:
        "$n(n+1)$, $n^2+n$ gibi ardışık iki sayı çarpımına açılan ifadelerin paritesi sorulur. Ardışık iki sayıdan biri mutlaka çifttir — kanıt istemeden bu gerçek kullanılır.",
      yontem: [
        "İfadeyi çarpanlara ayırıp ardışık çarpımı görünür yap: $n^2+n = n(n+1)$.",
        "Ardışık iki tam sayıdan biri kesin çifttir $\\Rightarrow$ çarpım daima çifttir.",
        "$n$'nin tek/çift olmasından bağımsız sonuç; 'belirlenemez' şıkkına aldanma.",
      ],
      celdiriciler: [
        { hata: "Sonucun $n$'ye bağlı olduğunu sanmak", uretir: "'$n$'ye göre değişir' şıkkı" },
        { hata: "$n^2+n$ ifadesini $n^2$ ile aynı paritede sanmak (çarpana ayırmamak)", uretir: "$n$ tekken tek deme hatası" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      kombinasyon: ["ardisik-sayilar"],
      ornek: {
        soru: "$n$ bir tam sayı olduğuna göre $n^2 + n$ ifadesi için ne söylenir?",
        cevap: "$n^2+n = n(n+1)$ ardışık iki sayının çarpımı $\\Rightarrow$ daima çift",
      },
    },
    {
      id: "tek-cift-07-rakam-ifadeleri-paritesi",
      ad: "Rakamlardan üretilen ifadelerin tek-çiftliği (sayıyı bulma)",
      aciklama:
        "İki basamaklı bir sayının kendisi, rakamları toplamı, çarpımı, farkı ve oranı yazılır; bunlardan kaçının tek, kaçının çift olduğu verilir ve sayı istenir. Anahtar gözlem: iki sayının toplamı ile farkı her zaman aynı paritededir. Bu, rakamların paritesini kilitler; gerisi küçük bir taramadır.",
      yontem: [
        "Toplam ile fark aynı paritededir: yalnızca bir tek sayı varsa ikisi de çift olmalı, yani rakamlar aynı paritededir.",
        "İki rakam da tek olsa sayı ve çarpım da tek olur (çok fazla tek); demek ki iki rakam da çifttir.",
        "Sayı, toplam, çarpım, fark çift oldu; tek olan oran olmalı.",
        "Oranı tek doğal sayı yapan farklı çift rakam çiftini tara (2 ve 6: oran 3).",
      ],
      celdiriciler: [
        { hata: "Oranın yönünü ters almak (62 yazmak)", uretir: "89" },
        { hata: "Oranı da çift alıp beş sayıyı çift yapmak (24: oran 2)", uretir: "42" },
        { hata: "Oranı toplamaya katmayı unutmak", uretir: "50" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      kombinasyon: ["sayi-basamaklari"],
      ornek: {
        soru: "Rakamları sıfırdan ve birbirinden farklı iki basamaklı bir doğal sayının kendisi, rakamları toplamı, rakamları çarpımı, rakamları arasındaki farkın mutlak değeri ve birler basamağındaki rakamın onlar basamağındaki rakama oranı bir kâğıda yazıldığında dördü çift, biri tek olan beş doğal sayı elde ediliyor. Kâğıda yazılan beş sayının toplamı kaçtır? A) 42  B) 50  C) 53  D) 89  E) 97",
        cevap: "Toplam ve fark aynı paritede $\\Rightarrow$ ikisi de çift $\\Rightarrow$ rakamlar aynı paritede; ikisi de tek olamaz (sayı ve çarpım tek olurdu) $\\Rightarrow$ ikisi de çift. Tek olan oran: $\\frac{\\text{birler}}{\\text{onlar}}$ tek $\\Rightarrow$ rakamlar 2 ve 6, sayı 26. $26 + 8 + 12 + 4 + 3 = 53$ $\\Rightarrow$ cevap C",
      },
    },
    {
      id: "tek-cift-06-parite-zinciri-4-bolunebilme",
      ad: "Parite zinciri ($a \\cdot b$ tek $\\Rightarrow (a+1)(b+1)$ tipi çıkarımlar)",
      aciklama:
        "Bir koşuldan iki bilinmeyenin paritesi çıkarılır, sonra onlardan kurulan yeni ifadenin çiftliği hatta 4'e bölünebilirliği istenir.",
      yontem: [
        "$a \\cdot b$ tek $\\Rightarrow$ $a$ ve $b$ ikisi de tektir (tek çarpan varsa çarpım çift olurdu).",
        "$\\text{Tek} + 1 = \\text{çift}$: $a+1$ ve $b+1$ ikisi de çifttir.",
        "$\\text{Çift} \\cdot \\text{çift} = (2k)(2m) = 4km \\Rightarrow$ çarpım 4'ün katıdır; kalan 0.",
      ],
      celdiriciler: [
        { hata: "$a \\cdot b$ tek iken birinin çift olabileceğini sanmak", uretir: "'Belirlenemez' cevabı" },
        { hata: "$\\text{Çift} \\cdot \\text{çift}$ çarpımı yalnız 2'nin katı sanmak (4'ü görememek)", uretir: "4 ile bölümden kalan 2 demek" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      kombinasyon: ["bolme-bolunebilme"],
      ornek: {
        soru: "$a$, $b$ tam sayılar; $a \\cdot b$ tek olduğuna göre $(a+1) \\cdot (b+1)$ çarpımının 4 ile bölümünden kalan kaçtır?",
        cevap: "$a$ ve $b$ tek $\\Rightarrow a+1 = 2k$, $b+1 = 2m \\Rightarrow$ çarpım $4km \\Rightarrow$ kalan 0",
      },
    },
  ],
};

export default kb;
