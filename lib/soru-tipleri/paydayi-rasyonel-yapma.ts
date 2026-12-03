import type { TopicSoruTipleri } from "./types";

// Paydayı Rasyonel Yapma (TYT · Üslü-Köklü kümesi; köklü ailesinin eşlenik
// bacağı). Teacher's catalogue of how ÖSYM asks this topic. Ordered easy→hard.
// Every örnek is hand-verified; celdiriciler map each classic wrong answer to
// the exact mistake behind it.
const kb: TopicSoruTipleri = {
  slug: "paydayi-rasyonel-yapma",
  durum: "verified", // → "verified" after teacher sign-off
  tipler: [
    {
      id: "paydayi-rasyonel-01-tek-terimli",
      ad: "Tek terimli payda ($\\frac{a}{\\sqrt{b}}$ tipini $\\sqrt{b}$ ile genişletme)",
      aciklama:
        "Payda yalnız $\\sqrt{b}$ (veya $k\\sqrt{b}$). Pay ve payda $\\sqrt{b}$ ile çarpılır, payda köksüz kalır. Konunun giriş sorusu; sonuç genelde katsayı sadeleşmesiyle biter.",
      yontem: [
        "Pay ve paydayı paydanın kökü ile çarp: $\\sqrt{b} \\cdot \\sqrt{b} = b$.",
        "Payda $k\\sqrt{b}$ ise yalnız $\\sqrt{b}$ ile çarpmak yeterlidir; $k$ dışarıda kalır.",
        "Ortaya çıkan katsayıları sadeleştir: $\\frac{12\\sqrt{6}}{6} = 2\\sqrt{6}$.",
      ],
      celdiriciler: [
        { hata: "Yalnız paydayı çarpmak (payı unutmak — kesrin değeri değişir)", uretir: "$\\frac{12}{6} = 2$" },
        { hata: "$\\sqrt{6} \\cdot \\sqrt{6} = 6$ yerine $\\sqrt{36}$ bırakıp kökten çıkarmamak", uretir: "$\\frac{12\\sqrt{6}}{\\sqrt{36}}$ — bitmemiş, sade olmayan biçim" },
        { hata: "Son sadeleştirmeyi atlamak", uretir: "$\\frac{12\\sqrt{6}}{6}$ — şıklarda $2\\sqrt{6}$ varken eşleştirememek" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      kombinasyon: ["koklu-ifadeler"],
      ornek: { soru: "$\\frac{12}{\\sqrt{6}}$ ifadesinin paydası rasyonel yapılmış en sade biçimi nedir?", cevap: "$\\frac{12\\sqrt{6}}{6} = 2\\sqrt{6}$" },
    },
    {
      id: "paydayi-rasyonel-02-eslenik-iki-kok",
      ad: "İki terimli payda: $\\sqrt{a} \\pm \\sqrt{b}$ eşleniği",
      aciklama:
        "Payda $\\sqrt{a} - \\sqrt{b}$ veya $\\sqrt{a} + \\sqrt{b}$. Eşlenikle (işareti değişmiş haliyle) genişletilir; payda kareler farkından $a - b$ olur. Konunun standart TYT sorusu.",
      yontem: [
        "Eşleniği yaz: $\\sqrt{a} - \\sqrt{b}$'nin eşleniği $\\sqrt{a} + \\sqrt{b}$ (yalnız ortadaki işaret değişir).",
        "Pay ve paydayı eşlenikle çarp; paydada $(\\sqrt{a}-\\sqrt{b})(\\sqrt{a}+\\sqrt{b}) = a - b$.",
        "Payı dağıt, katsayı sadeleşmesi varsa yap.",
      ],
      celdiriciler: [
        { hata: "Paydayı kendisiyle çarpmak (eşlenik yerine aynı işaret)", uretir: "Paydada $9 - 2\\sqrt{14}$ gibi yine köklü ifade — çıkmaz" },
        { hata: "$(\\sqrt{7}-\\sqrt{2})(\\sqrt{7}+\\sqrt{2}) = \\sqrt{7-2} = \\sqrt{5}$ sanmak (farkı kök içine almak)", uretir: "$\\frac{5(\\sqrt{7}+\\sqrt{2})}{\\sqrt{5}}$ — köklü payda sürer" },
        { hata: "Paydayı $7 + 2 = 9$ almak (fark yerine toplam)", uretir: "$\\frac{5(\\sqrt{7}+\\sqrt{2})}{9}$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: { soru: "$\\frac{5}{\\sqrt{7} - \\sqrt{2}}$ ifadesinin paydası rasyonel yapılmış biçimi nedir?", cevap: "$\\frac{5(\\sqrt{7}+\\sqrt{2})}{7-2} = \\sqrt{7} + \\sqrt{2}$" },
    },
    {
      id: "paydayi-rasyonel-03-eslenik-kok-tamsayi",
      ad: "İki terimli payda: $\\sqrt{a} \\pm c$ (kök + tam sayı) eşleniği",
      aciklama:
        "Payda $3 + \\sqrt{7}$ gibi tam sayı ile kök karışımı. Eşlenik $3 - \\sqrt{7}$; payda $c^2 - a$ (veya $a - c^2$) olur. Tam sayının karesi alınırken kökle karıştırılırsa payda yanlış çıkar.",
      yontem: [
        "Eşleniği yaz: $3 + \\sqrt{7}$'nin eşleniği $3 - \\sqrt{7}$.",
        "Paydayı kareler farkıyla hesapla: $(3+\\sqrt{7})(3-\\sqrt{7}) = 3^2 - (\\sqrt{7})^2 = 9 - 7 = 2$.",
        "Payı dağıtıp sadeleştir; payda negatif çıkarsa eksiyi paya taşı.",
      ],
      celdiriciler: [
        { hata: "Tam sayının karesini almamak ($3 - 7 = -4$ yazmak)", uretir: "$\\frac{2(3-\\sqrt{7})}{-4} = \\frac{\\sqrt{7}-3}{2}$" },
        { hata: "Kökün karesini yanlış almak ($(\\sqrt{7})^2 = 49$ sanmak)", uretir: "Payda $9 - 49 = -40$" },
        { hata: "Eşlenikte her iki terimin işaretini değiştirmek ($-3 - \\sqrt{7}$ ile çarpmak)", uretir: "Payda $-(9-7) = -2$, işareti unutulan sonuç" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: { soru: "$\\frac{2}{3 + \\sqrt{7}}$ ifadesinin paydası rasyonel yapılmış en sade biçimi nedir?", cevap: "$\\frac{2(3-\\sqrt{7})}{9-7} = 3 - \\sqrt{7}$" },
    },
    {
      id: "paydayi-rasyonel-04-deger-hesabi",
      ad: "Rasyonelleştirme sonrası değer hesabı ($x = \\sqrt{3} + \\sqrt{2}$ iken $x + \\frac{1}{x}$)",
      aciklama:
        "$x$ köklü bir sayı olarak verilir; $x + \\frac{1}{x}$ veya $x - \\frac{1}{x}$ istenir. $\\frac{1}{x}$ eşlenikle rasyonelleştirilince kökler ya sadeleşir ya ikiye katlanır. Özdeşliklerle birleşir.",
      yontem: [
        "$\\frac{1}{x}$'i eşlenikle rasyonelleştir: $\\frac{1}{\\sqrt{3}+\\sqrt{2}} = \\frac{\\sqrt{3}-\\sqrt{2}}{3-2} = \\sqrt{3} - \\sqrt{2}$.",
        "İstenen ifadeyi topla: $x + \\frac{1}{x} = (\\sqrt{3}+\\sqrt{2}) + (\\sqrt{3}-\\sqrt{2}) = 2\\sqrt{3}$.",
        "Payda farkı 1 olan eşlenik çiftleri ($\\sqrt{n+1} \\pm \\sqrt{n}$) bu tipin klasiğidir; fark 1 ise ters çevirmek işareti değiştirmekten ibarettir.",
      ],
      celdiriciler: [
        { hata: "$\\frac{1}{x}$'i rasyonelleştirmeden '$x$'in tersi = kökler ters' diye $\\frac{1}{\\sqrt{3}} + \\frac{1}{\\sqrt{2}}$ yazmak", uretir: "Karışık, sadeleşmeyen ifade" },
        { hata: "$x + \\frac{1}{x}$ yerine $x - \\frac{1}{x}$ hesaplamak (işlem karıştırma)", uretir: "$2\\sqrt{2}$" },
        { hata: "Eşlenik çarpımında payda $3 + 2 = 5$ almak", uretir: "$\\frac{\\sqrt{3}-\\sqrt{2}}{5}$ üzerinden yanlış toplam" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      kombinasyon: ["koklu-ifadeler"],
      ornek: { soru: "$x = \\sqrt{3} + \\sqrt{2}$ olduğuna göre $x + \\frac{1}{x}$ ifadesinin değeri kaçtır?", cevap: "$\\frac{1}{x} = \\sqrt{3} - \\sqrt{2} \\Rightarrow x + \\frac{1}{x} = 2\\sqrt{3}$" },
    },
    {
      id: "paydayi-rasyonel-05-teleskopik-toplam",
      ad: "Eşlenikle sadeleşen kesir toplamları (teleskopik zincir)",
      aciklama:
        "$\\frac{1}{\\sqrt{2}+1} + \\frac{1}{\\sqrt{3}+\\sqrt{2}} + \\ldots$ biçiminde zincir. Her kesir rasyonelleştirilince $\\sqrt{n+1} - \\sqrt{n}$ olur; ara terimler birbirini götürür, yalnız uçlar kalır. Zor bloğun gözde sorusu.",
      yontem: [
        "Her paydanın eşleniği ile genişlet; ardışık köklerde payda hep $(n+1) - n = 1$'dir.",
        "Kesirleri fark biçimine çevir: $\\frac{1}{\\sqrt{n+1}+\\sqrt{n}} = \\sqrt{n+1} - \\sqrt{n}$.",
        "Zinciri aç: $(\\sqrt{2}-1) + (\\sqrt{3}-\\sqrt{2}) + (2-\\sqrt{3})$ — aradakiler sadeleşir, son terim eksi ilk terim kalır.",
      ],
      celdiriciler: [
        { hata: "Teleskopik sadeleşmeyi görmeyip payda eşitlemeye girişmek", uretir: "İçinden çıkılmaz işlem, zaman kaybı" },
        { hata: "Fark sırasını ters yazmak ($\\sqrt{n} - \\sqrt{n+1}$)", uretir: "$-1$ (doğru cevabın ters işaretlisi)" },
        { hata: "Uç terimleri yanlış bırakmak (ilk kesirdeki 1'i veya son köke ait tam sayıyı unutmak)", uretir: "2 veya $\\sqrt{2} - 1$ gibi eksik sonuç" },
      ],
      zorluk: "Zor",
      sikCikar: true,
      kombinasyon: ["koklu-ifadeler"],
      ornek: {
        soru: "$\\frac{1}{\\sqrt{2}+1} + \\frac{1}{\\sqrt{3}+\\sqrt{2}} + \\frac{1}{2+\\sqrt{3}}$ toplamının değeri kaçtır?",
        cevap: "$(\\sqrt{2}-1) + (\\sqrt{3}-\\sqrt{2}) + (2-\\sqrt{3}) = 2 - 1 = 1$",
      },
    },
    {
      id: "paydayi-rasyonel-06-eslenikle-karsilastirma",
      ad: "Eşlenik farkıyla köklü sayı karşılaştırma ($\\sqrt{7}-\\sqrt{6}$ ile $\\sqrt{6}-\\sqrt{5}$)",
      aciklama:
        "Ardışık kök farklarının hangisinin büyük olduğu sorulur. Fark, eşlenik yardımıyla $\\frac{1}{\\text{toplam}}$ biçimine çevrilir; paydası küçük olan kesir büyüktür. Kavrayış ölçen zor tip.",
      yontem: [
        "Her farkı eşlenikle 1'in bölümü olarak yaz: $\\sqrt{7} - \\sqrt{6} = \\frac{1}{\\sqrt{7}+\\sqrt{6}}$, $\\sqrt{6} - \\sqrt{5} = \\frac{1}{\\sqrt{6}+\\sqrt{5}}$.",
        "Paydaları karşılaştır: $\\sqrt{7}+\\sqrt{6} > \\sqrt{6}+\\sqrt{5}$.",
        "Payı 1 olan kesirde payda büyüdükçe kesir küçülür $\\Rightarrow \\sqrt{7} - \\sqrt{6} < \\sqrt{6} - \\sqrt{5}$.",
      ],
      celdiriciler: [
        { hata: "Büyük köklerin farkı büyüktür sanmak (7 ve 6, 6 ve 5'ten büyük diye)", uretir: "$\\sqrt{7} - \\sqrt{6}$ daha büyük — yanlış" },
        { hata: "Kesirde payda büyüyünce kesrin de büyüdüğünü sanmak", uretir: "Ters karşılaştırma" },
        { hata: "Yaklaşık değerle ($\\sqrt{7} \\approx 2{,}6$) kaba yuvarlama yapıp farkları eşit sanmak", uretir: "'Eşittir' şıkkı" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      kombinasyon: ["koklu-ifadeler"],
      ornek: {
        soru: "$a = \\sqrt{7} - \\sqrt{6}$ ve $b = \\sqrt{6} - \\sqrt{5}$ olduğuna göre $a$ ile $b$'den hangisi daha büyüktür?",
        cevap: "$a = \\frac{1}{\\sqrt{7}+\\sqrt{6}}$, $b = \\frac{1}{\\sqrt{6}+\\sqrt{5}}$; $\\sqrt{7}+\\sqrt{6} > \\sqrt{6}+\\sqrt{5} \\Rightarrow a < b$, yani $b$ daha büyüktür",
      },
    },
  ],
};

export default kb;
