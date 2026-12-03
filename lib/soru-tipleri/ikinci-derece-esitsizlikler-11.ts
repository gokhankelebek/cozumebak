import type { TopicSoruTipleri } from "./types";

// İKİNCİ DERECEDEN EŞİTSİZLİKLER VE SİSTEMLER (11. sınıf · Denklem ve
// Eşitsizlik Sistemleri). İşaret tablosu, kökler arası ve kökler dışı, baş
// katsayı negatif, Δ < 0 ve tam kare durumları, rasyonel eşitsizlik,
// eşitsizlik sistemi. Arketipler MEB programındaki öğrenme çıktılarından ve
// okul sınavlarının alışılmış soru kalıplarından çıkarıldı (ÖSYM
// kataloğundan değil). Ordered easy→hard. Every örnek is hand-verified.
const kb: TopicSoruTipleri = {
  slug: "ikinci-derece-esitsizlikler-11",
  durum: "taslak",
  tipler: [
    {
      id: "esitsizlik11-01-kokler-arasi",
      ad: "Kökler arasında sağlanan eşitsizlik",
      aciklama:
        "Baş katsayısı pozitif bir ikinci dereceden ifadenin sıfırdan küçük olduğu aralık sorulur. Kökler bulunur; $a > 0$ iken ifade köklerin arasında negatif, dışında pozitiftir.",
      yontem: [
        "İfadeyi çarpanlarına ayır ve kökleri bul.",
        "İşaret tablosu çiz: en sağda baş katsayının işareti, her kökte işaret değişir.",
        "İstenen işaretin olduğu aralığı seç.",
        "$<$ ve $>$ için kökleri alma, $\\le$ ve $\\ge$ için al.",
      ],
      celdiriciler: [
        { hata: "Köklerin dışını seçmek", uretir: "$(-\\infty, 2) \\cup (3, \\infty)$" },
        { hata: "Kökleri çözüme dahil etmek", uretir: "$[2, 3]$" },
        { hata: "Her çarpanı ayrı ayrı negatif yapmak ($x < 2$ ve $x < 3$)", uretir: "$x < 2$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "$x^2 - 5x + 6 < 0$ eşitsizliğinin çözüm kümesini bulunuz.",
        cevap: "$(x - 2)(x - 3) < 0$; kökler 2 ve 3. $a > 0$ olduğundan ifade kökler arasında negatiftir $\\Rightarrow$ Ç.K. $= (2, 3)$",
      },
    },
    {
      id: "esitsizlik11-02-kokler-disi",
      ad: "Köklerin dışında sağlanan eşitsizlik",
      aciklama:
        "Baş katsayısı pozitif bir ifadenin sıfırdan büyük ya da eşit olduğu $x$ değerleri sorulur. Çözüm iki ayrı parçadır ve birleşim işaretiyle yazılır.",
      yontem: [
        "Kökleri bul.",
        "$a > 0$ iken ifade köklerin dışında pozitiftir.",
        "İki aralığı $\\cup$ ile birleştir; $\\ge$ olduğu için kökleri dahil et.",
      ],
      celdiriciler: [
        { hata: "Köklerin arasını seçmek", uretir: "$[-2, 3]$" },
        { hata: "İki çarpanı ayrı ayrı $\\ge 0$ yapıp kesiştirmek", uretir: "$x \\ge 3$" },
        { hata: "$\\ge$ işaretinde kökleri dışarıda bırakmak", uretir: "$(-\\infty, -2) \\cup (3, \\infty)$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "$x^2 - x - 6 \\ge 0$ eşitsizliğinin çözüm kümesini bulunuz.",
        cevap: "$(x - 3)(x + 2) \\ge 0$; kökler $-2$ ve 3. İfade köklerin dışında pozitiftir $\\Rightarrow$ Ç.K. $= (-\\infty, -2] \\cup [3, \\infty)$",
      },
    },
    {
      id: "esitsizlik11-03-negatif-bas-katsayi",
      ad: "Baş katsayısı negatif eşitsizlik",
      aciklama:
        "$x^2$'nin katsayısı negatiftir. İşaret tablosu ters başlar; en güvenli yol iki tarafı $-1$ ile çarpıp eşitsizliğin yönünü çevirmektir.",
      yontem: [
        "İki tarafı $-1$ ile çarp ve eşitsizliğin yönünü çevir.",
        "Yeni ifadeyi çarpanlarına ayır, kökleri bul.",
        "Baş katsayı artık pozitif: alışılmış kuralı uygula.",
      ],
      celdiriciler: [
        { hata: "$-1$ ile çarpıp yönü çevirmemek", uretir: "$(-\\infty, 1) \\cup (3, \\infty)$" },
        { hata: "$>$ işaretinde kökleri çözüme dahil etmek", uretir: "$[1, 3]$" },
        { hata: "Kökleri yanlış işaretle bulmak ($-1$ ve $-3$)", uretir: "$(-3, -1)$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "$-x^2 + 4x - 3 > 0$ eşitsizliğinin çözüm kümesini bulunuz.",
        cevap: "$-1$ ile çarp: $x^2 - 4x + 3 < 0 \\Rightarrow (x - 1)(x - 3) < 0 \\Rightarrow$ Ç.K. $= (1, 3)$",
      },
    },
    {
      id: "esitsizlik11-04-delta-negatif",
      ad: "Reel kökü olmayan ifade ($\\Delta < 0$)",
      aciklama:
        "İfade çarpanlarına ayrılmaz çünkü diskriminant negatiftir. Kök olmadığı için işaret hiç değişmez: $a > 0$ ise ifade her $x$ için pozitif, $a < 0$ ise her $x$ için negatiftir. Çözüm ya bütün gerçek sayılar ya da boş kümedir.",
      yontem: [
        "$\\Delta = b^2 - 4ac$ hesapla.",
        "$\\Delta < 0$ ise ifadenin işareti her yerde $a$'nın işaretiyle aynıdır.",
        "Eşitsizlik bu işaretle uyuşuyorsa çözüm $\\mathbb{R}$, uyuşmuyorsa $\\emptyset$'dir.",
      ],
      celdiriciler: [
        { hata: "Kök yok diye çözüm kümesini boş sanmak", uretir: "$\\emptyset$" },
        { hata: "$\\Delta$'yı $4 + 20 = 24$ hesaplayıp iki kök bulmak", uretir: "$(-\\infty, 1 - \\sqrt{6}) \\cup (1 + \\sqrt{6}, \\infty)$" },
        { hata: "Yalnız pozitif $x$'ler için sağlandığını düşünmek", uretir: "$x > 0$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "$x^2 - 2x + 5 > 0$ eşitsizliğinin çözüm kümesini bulunuz.",
        cevap: "$\\Delta = 4 - 20 = -16 < 0$ ve $a = 1 > 0 \\Rightarrow$ ifade her $x$ için pozitiftir $\\Rightarrow$ Ç.K. $= \\mathbb{R}$",
      },
    },
    {
      id: "esitsizlik11-05-tam-kare",
      ad: "Tam kare ifadeli eşitsizlik ($\\Delta = 0$)",
      aciklama:
        "İfade bir tam karedir. Bir sayının karesi negatif olamaz; bu yüzden $(x - r)^2 \\le 0$ yalnız $x = r$ için, $(x - r)^2 < 0$ hiçbir $x$ için, $(x - r)^2 > 0$ ise $r$ dışındaki her $x$ için sağlanır.",
      yontem: [
        "İfadeyi tam kare olarak yaz.",
        "Kare $\\ge 0$ olduğunu hatırla.",
        "Eşitsizlik işaretine göre karar ver: $\\le 0$ için tek nokta, $< 0$ için boş küme, $> 0$ için $\\mathbb{R} - \\{r\\}$, $\\ge 0$ için $\\mathbb{R}$.",
      ],
      celdiriciler: [
        { hata: "Çift katlı kökte de işaret değiştirmek", uretir: "$x \\le 3$" },
        { hata: "Kare negatif olamaz diye çözümü boş sanmak (eşitliği unutmak)", uretir: "$\\emptyset$" },
        { hata: "Her $x$ için sağlandığını düşünmek", uretir: "$\\mathbb{R}$" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "$x^2 - 6x + 9 \\le 0$ eşitsizliğinin çözüm kümesini bulunuz.",
        cevap: "$(x - 3)^2 \\le 0$. Kare negatif olamaz, yalnız sıfıra eşit olabilir $\\Rightarrow x = 3 \\Rightarrow$ Ç.K. $= \\{3\\}$",
      },
    },
    {
      id: "esitsizlik11-06-rasyonel",
      ad: "Rasyonel eşitsizlik",
      aciklama:
        "Bir kesrin sıfırdan küçük ya da büyük olduğu değerler sorulur. Pay ve paydanın kökleri aynı işaret tablosuna yazılır. Paydayı sıfır yapan değer, eşitlik olsa bile çözüme alınmaz.",
      yontem: [
        "Payın ve paydanın köklerini bul.",
        "Hepsini tek bir işaret tablosuna yerleştir.",
        "İstenen işaretin olduğu aralığı seç.",
        "Payın kökünü $\\le$, $\\ge$ için dahil et; paydanın kökünü asla dahil etme.",
      ],
      celdiriciler: [
        { hata: "Paydanın kökünü de çözüme almak", uretir: "$[-2, 1]$" },
        { hata: "İçler–dışlar çarpımı yapıp paydayı atmak ($x - 1 \\le 0$)", uretir: "$x \\le 1$" },
        { hata: "Payın kökünü de dışarıda bırakmak", uretir: "$(-2, 1)$" },
      ],
      zorluk: "Zor",
      sikCikar: true,
      ornek: {
        soru: "$\\frac{x - 1}{x + 2} \\le 0$ eşitsizliğinin çözüm kümesini bulunuz.",
        cevap: "Kökler: pay için 1, payda için $-2$. İfade $-2$ ile 1 arasında negatiftir; $x = 1$ dahil, $x = -2$ (payda sıfır) hariç $\\Rightarrow$ Ç.K. $= (-2, 1]$",
      },
    },
    {
      id: "esitsizlik11-07-sistem",
      ad: "Eşitsizlik sistemi",
      aciklama:
        "İki eşitsizliği aynı anda sağlayan $x$ değerleri sorulur. Her eşitsizlik ayrı çözülür ve çözüm kümelerinin kesişimi alınır; sayı doğrusunda üst üste çizmek en güvenli yoldur.",
      yontem: [
        "Birinci eşitsizliği çöz.",
        "İkinci eşitsizliği çöz.",
        "İki çözümü aynı sayı doğrusunda göster.",
        "Ortak kısmı yaz; uç noktaların dahil olup olmadığını tek tek kontrol et.",
      ],
      celdiriciler: [
        { hata: "Kesişim yerine birleşim almak", uretir: "$\\mathbb{R}$" },
        { hata: "Uç noktaların açık–kapalı durumunu karıştırmak", uretir: "$[-2, 0] \\cup [1, 2]$" },
        { hata: "İkinci eşitsizlikte kökler arasını seçmek", uretir: "$[0, 1]$" },
      ],
      zorluk: "Zor",
      sikCikar: true,
      ornek: {
        soru: "$x^2 - 4 < 0$ ve $x^2 - x \\ge 0$ eşitsizlik sisteminin çözüm kümesini bulunuz.",
        cevap: "$x^2 - 4 < 0 \\Rightarrow (-2, 2)$. $x^2 - x \\ge 0 \\Rightarrow x(x - 1) \\ge 0 \\Rightarrow (-\\infty, 0] \\cup [1, \\infty)$. Kesişim: $(-2, 0] \\cup [1, 2)$",
      },
    },
  ],
};

export default kb;
