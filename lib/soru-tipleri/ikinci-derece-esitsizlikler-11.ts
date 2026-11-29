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
        "Baş katsayısı pozitif bir ikinci dereceden ifadenin sıfırdan küçük olduğu aralık sorulur. Kökler bulunur; a > 0 iken ifade köklerin arasında negatif, dışında pozitiftir.",
      yontem: [
        "İfadeyi çarpanlarına ayır ve kökleri bul.",
        "İşaret tablosu çiz: en sağda baş katsayının işareti, her kökte işaret değişir.",
        "İstenen işaretin olduğu aralığı seç.",
        "< ve > için kökleri alma, ≤ ve ≥ için al.",
      ],
      celdiriciler: [
        { hata: "Köklerin dışını seçmek", uretir: "(−∞, 2) ∪ (3, ∞)" },
        { hata: "Kökleri çözüme dahil etmek", uretir: "[2, 3]" },
        { hata: "Her çarpanı ayrı ayrı negatif yapmak (x < 2 ve x < 3)", uretir: "x < 2" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "x² − 5x + 6 < 0 eşitsizliğinin çözüm kümesini bulunuz.",
        cevap: "(x − 2)(x − 3) < 0; kökler 2 ve 3. a > 0 olduğundan ifade kökler arasında negatiftir ⇒ Ç.K. = (2, 3)",
      },
    },
    {
      id: "esitsizlik11-02-kokler-disi",
      ad: "Köklerin dışında sağlanan eşitsizlik",
      aciklama:
        "Baş katsayısı pozitif bir ifadenin sıfırdan büyük ya da eşit olduğu x değerleri sorulur. Çözüm iki ayrı parçadır ve birleşim işaretiyle yazılır.",
      yontem: [
        "Kökleri bul.",
        "a > 0 iken ifade köklerin dışında pozitiftir.",
        "İki aralığı ∪ ile birleştir; ≥ olduğu için kökleri dahil et.",
      ],
      celdiriciler: [
        { hata: "Köklerin arasını seçmek", uretir: "[−2, 3]" },
        { hata: "İki çarpanı ayrı ayrı ≥ 0 yapıp kesiştirmek", uretir: "x ≥ 3" },
        { hata: "≥ işaretinde kökleri dışarıda bırakmak", uretir: "(−∞, −2) ∪ (3, ∞)" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "x² − x − 6 ≥ 0 eşitsizliğinin çözüm kümesini bulunuz.",
        cevap: "(x − 3)(x + 2) ≥ 0; kökler −2 ve 3. İfade köklerin dışında pozitiftir ⇒ Ç.K. = (−∞, −2] ∪ [3, ∞)",
      },
    },
    {
      id: "esitsizlik11-03-negatif-bas-katsayi",
      ad: "Baş katsayısı negatif eşitsizlik",
      aciklama:
        "x²'nin katsayısı negatiftir. İşaret tablosu ters başlar; en güvenli yol iki tarafı −1 ile çarpıp eşitsizliğin yönünü çevirmektir.",
      yontem: [
        "İki tarafı −1 ile çarp ve eşitsizliğin yönünü çevir.",
        "Yeni ifadeyi çarpanlarına ayır, kökleri bul.",
        "Baş katsayı artık pozitif: alışılmış kuralı uygula.",
      ],
      celdiriciler: [
        { hata: "−1 ile çarpıp yönü çevirmemek", uretir: "(−∞, 1) ∪ (3, ∞)" },
        { hata: "> işaretinde kökleri çözüme dahil etmek", uretir: "[1, 3]" },
        { hata: "Kökleri yanlış işaretle bulmak (−1 ve −3)", uretir: "(−3, −1)" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "−x² + 4x − 3 > 0 eşitsizliğinin çözüm kümesini bulunuz.",
        cevap: "−1 ile çarp: x² − 4x + 3 < 0 ⇒ (x − 1)(x − 3) < 0 ⇒ Ç.K. = (1, 3)",
      },
    },
    {
      id: "esitsizlik11-04-delta-negatif",
      ad: "Reel kökü olmayan ifade (Δ < 0)",
      aciklama:
        "İfade çarpanlarına ayrılmaz çünkü diskriminant negatiftir. Kök olmadığı için işaret hiç değişmez: a > 0 ise ifade her x için pozitif, a < 0 ise her x için negatiftir. Çözüm ya bütün gerçek sayılar ya da boş kümedir.",
      yontem: [
        "Δ = b² − 4ac hesapla.",
        "Δ < 0 ise ifadenin işareti her yerde a'nın işaretiyle aynıdır.",
        "Eşitsizlik bu işaretle uyuşuyorsa çözüm ℝ, uyuşmuyorsa ∅'dir.",
      ],
      celdiriciler: [
        { hata: "Kök yok diye çözüm kümesini boş sanmak", uretir: "∅" },
        { hata: "Δ'yı 4 + 20 = 24 hesaplayıp iki kök bulmak", uretir: "(−∞, 1 − √6) ∪ (1 + √6, ∞)" },
        { hata: "Yalnız pozitif x'ler için sağlandığını düşünmek", uretir: "x > 0" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "x² − 2x + 5 > 0 eşitsizliğinin çözüm kümesini bulunuz.",
        cevap: "Δ = 4 − 20 = −16 < 0 ve a = 1 > 0 ⇒ ifade her x için pozitiftir ⇒ Ç.K. = ℝ",
      },
    },
    {
      id: "esitsizlik11-05-tam-kare",
      ad: "Tam kare ifadeli eşitsizlik (Δ = 0)",
      aciklama:
        "İfade bir tam karedir. Bir sayının karesi negatif olamaz; bu yüzden (x − r)² ≤ 0 yalnız x = r için, (x − r)² < 0 hiçbir x için, (x − r)² > 0 ise r dışındaki her x için sağlanır.",
      yontem: [
        "İfadeyi tam kare olarak yaz.",
        "Kare ≥ 0 olduğunu hatırla.",
        "Eşitsizlik işaretine göre karar ver: ≤ 0 için tek nokta, < 0 için boş küme, > 0 için ℝ − {r}, ≥ 0 için ℝ.",
      ],
      celdiriciler: [
        { hata: "Çift katlı kökte de işaret değiştirmek", uretir: "x ≤ 3" },
        { hata: "Kare negatif olamaz diye çözümü boş sanmak (eşitliği unutmak)", uretir: "∅" },
        { hata: "Her x için sağlandığını düşünmek", uretir: "ℝ" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "x² − 6x + 9 ≤ 0 eşitsizliğinin çözüm kümesini bulunuz.",
        cevap: "(x − 3)² ≤ 0. Kare negatif olamaz, yalnız sıfıra eşit olabilir ⇒ x = 3 ⇒ Ç.K. = {3}",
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
        "Payın kökünü ≤, ≥ için dahil et; paydanın kökünü asla dahil etme.",
      ],
      celdiriciler: [
        { hata: "Paydanın kökünü de çözüme almak", uretir: "[−2, 1]" },
        { hata: "İçler–dışlar çarpımı yapıp paydayı atmak (x − 1 ≤ 0)", uretir: "x ≤ 1" },
        { hata: "Payın kökünü de dışarıda bırakmak", uretir: "(−2, 1)" },
      ],
      zorluk: "Zor",
      sikCikar: true,
      ornek: {
        soru: "(x − 1) ⁄ (x + 2) ≤ 0 eşitsizliğinin çözüm kümesini bulunuz.",
        cevap: "Kökler: pay için 1, payda için −2. İfade −2 ile 1 arasında negatiftir; x = 1 dahil, x = −2 (payda sıfır) hariç ⇒ Ç.K. = (−2, 1]",
      },
    },
    {
      id: "esitsizlik11-07-sistem",
      ad: "Eşitsizlik sistemi",
      aciklama:
        "İki eşitsizliği aynı anda sağlayan x değerleri sorulur. Her eşitsizlik ayrı çözülür ve çözüm kümelerinin kesişimi alınır; sayı doğrusunda üst üste çizmek en güvenli yoldur.",
      yontem: [
        "Birinci eşitsizliği çöz.",
        "İkinci eşitsizliği çöz.",
        "İki çözümü aynı sayı doğrusunda göster.",
        "Ortak kısmı yaz; uç noktaların dahil olup olmadığını tek tek kontrol et.",
      ],
      celdiriciler: [
        { hata: "Kesişim yerine birleşim almak", uretir: "ℝ" },
        { hata: "Uç noktaların açık–kapalı durumunu karıştırmak", uretir: "[−2, 0] ∪ [1, 2]" },
        { hata: "İkinci eşitsizlikte kökler arasını seçmek", uretir: "[0, 1]" },
      ],
      zorluk: "Zor",
      sikCikar: true,
      ornek: {
        soru: "x² − 4 < 0 ve x² − x ≥ 0 eşitsizlik sisteminin çözüm kümesini bulunuz.",
        cevap: "x² − 4 < 0 ⇒ (−2, 2). x² − x ≥ 0 ⇒ x(x − 1) ≥ 0 ⇒ (−∞, 0] ∪ [1, ∞). Kesişim: (−2, 0] ∪ [1, 2)",
      },
    },
  ],
};

export default kb;
