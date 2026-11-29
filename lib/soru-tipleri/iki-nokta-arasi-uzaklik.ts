import type { TopicSoruTipleri } from "./types";

// İKİ NOKTA ARASI UZAKLIK VE DOĞRU (11. sınıf · Analitik Geometri). Uzaklık,
// orta nokta, eğim, nokta–eğim ve iki noktadan doğru denklemi, parametreli
// uzaklık. Arketipler MEB programındaki öğrenme çıktılarından ve okul
// sınavlarının alışılmış soru kalıplarından çıkarıldı (ÖSYM kataloğundan
// değil). Ordered easy→hard. Every örnek is hand-verified.
const kb: TopicSoruTipleri = {
  slug: "iki-nokta-arasi-uzaklik",
  durum: "taslak",
  tipler: [
    {
      id: "uzaklik11-01-uzaklik",
      ad: "İki nokta arasındaki uzaklık",
      aciklama:
        "Koordinatları verilen iki nokta arasındaki uzaklık sorulur. Yatay ve dikey farklar bir dik üçgenin dik kenarlarıdır; uzaklık hipotenüstür: √((x₂ − x₁)² + (y₂ − y₁)²).",
      yontem: [
        "Apsislerin farkını ve ordinatların farkını bul; negatif koordinatta çift eksiye dikkat et.",
        "İki farkın karesini al ve topla.",
        "Toplamın karekökünü al.",
      ],
      celdiriciler: [
        { hata: "Farkların karesini almadan toplamak (6 + 8)", uretir: "14" },
        { hata: "4 − (−2) farkını 2 bulmak", uretir: "2√17" },
        { hata: "Karekök almayı unutmak", uretir: "100" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "A(−2, 1) ve B(4, 9) noktaları arasındaki uzaklık kaç birimdir?",
        cevap: "Δx = 4 − (−2) = 6, Δy = 9 − 1 = 8 ⇒ |AB| = √(36 + 64) = √100 = 10 birim",
      },
    },
    {
      id: "uzaklik11-02-orta-nokta",
      ad: "Orta noktanın koordinatları",
      aciklama:
        "Bir doğru parçasının uç noktaları verilir, orta noktası sorulur. Orta nokta, apsislerin ortalaması ile ordinatların ortalamasıdır.",
      yontem: [
        "Apsisleri topla ve 2'ye böl.",
        "Ordinatları topla ve 2'ye böl.",
        "Sonucu sıralı ikili olarak yaz.",
      ],
      celdiriciler: [
        { hata: "Toplamak yerine çıkarıp 2'ye bölmek", uretir: "(5, −3)" },
        { hata: "Toplamı 2'ye bölmeyi unutmak", uretir: "(4, 4)" },
        { hata: "Apsis ile ordinatı çapraz toplamak", uretir: "(−2, 6)" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "A(−3, 5) ve B(7, −1) noktalarının orta noktası nedir?",
        cevap: "((−3 + 7) ⁄ 2, (5 + (−1)) ⁄ 2) = (2, 2)",
      },
    },
    {
      id: "uzaklik11-03-uc-nokta",
      ad: "Orta noktadan diğer ucu bulma",
      aciklama:
        "Bir uç nokta ile orta nokta verilir, diğer uç sorulur. Orta nokta formülü tersten kullanılır: bilinmeyen uç = 2 ⋅ orta nokta − bilinen uç.",
      yontem: [
        "Bilinmeyen ucu (x, y) olarak adlandır.",
        "(x₁ + x) ⁄ 2 = orta noktanın apsisi eşitliğini kur ve x'i bul.",
        "Aynı işlemi ordinat için yap.",
        "Bulduğun noktayla orta noktayı yeniden hesaplayıp kontrol et.",
      ],
      celdiriciler: [
        { hata: "Verilen iki noktanın orta noktasını almak", uretir: "(2, 3⁄2)" },
        { hata: "Orta noktadan bilinen ucu çıkarıp bırakmak (2 ile çarpmamak)", uretir: "(2, −5)" },
        { hata: "Ordinatta işaret hatası (2 ⋅ (−1) − 4 yerine 2 − 4)", uretir: "(5, −2)" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "[AB] doğru parçasının orta noktası M(3, −1) ve A(1, 4) olduğuna göre B noktası nedir?",
        cevap: "x = 2⋅3 − 1 = 5, y = 2⋅(−1) − 4 = −6 ⇒ B(5, −6)",
      },
    },
    {
      id: "uzaklik11-04-egim",
      ad: "İki noktadan geçen doğrunun eğimi",
      aciklama:
        "İki nokta verilir ve bu noktalardan geçen doğrunun eğimi sorulur. Eğim, ordinat farkının apsis farkına oranıdır; iki farkta da noktalar aynı sırayla alınır.",
      yontem: [
        "m = (y₂ − y₁) ⁄ (x₂ − x₁) yaz.",
        "Payda ve paydada aynı noktadan başla.",
        "Negatif koordinatlarda çift eksiyi aç ve kesri sadeleştir.",
      ],
      celdiriciler: [
        { hata: "Kesri ters kurmak (Δx ⁄ Δy)", uretir: "1⁄3" },
        { hata: "7 − (−2) farkını 5 bulmak", uretir: "5⁄3" },
        { hata: "Payda ve paydada noktaları farklı sırayla almak", uretir: "−3" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "A(1, −2) ve B(4, 7) noktalarından geçen doğrunun eğimi kaçtır?",
        cevap: "m = (7 − (−2)) ⁄ (4 − 1) = 9 ⁄ 3 = 3",
      },
    },
    {
      id: "uzaklik11-05-nokta-egim",
      ad: "Eğimi ve bir noktası bilinen doğrunun denklemi",
      aciklama:
        "Eğim ile doğrunun geçtiği bir nokta verilir; denklem y = mx + n biçiminde istenir. y − y₀ = m(x − x₀) yazılır ve düzenlenir.",
      yontem: [
        "y − y₀ = m(x − x₀) biçiminde yaz.",
        "Parantezi dağıt; eğim negatifse işaretlere dikkat et.",
        "y'yi yalnız bırak.",
        "Verilen noktayı denklemde deneyerek kontrol et.",
      ],
      celdiriciler: [
        { hata: "Dağıtırken −2 ⋅ (−3) çarpımını −6 bulmak", uretir: "y = −2x − 5" },
        { hata: "Noktanın ordinatını doğrudan n sanmak", uretir: "y = −2x + 1" },
        { hata: "x₀ ile y₀'ın yerini değiştirmek", uretir: "y = −2x + 5" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "Eğimi −2 olan ve (3, 1) noktasından geçen doğrunun denklemini y = mx + n biçiminde yazınız.",
        cevap: "y − 1 = −2(x − 3) ⇒ y − 1 = −2x + 6 ⇒ y = −2x + 7",
      },
    },
    {
      id: "uzaklik11-06-iki-nokta-dogru",
      ad: "İki noktadan geçen doğrunun denklemi",
      aciklama:
        "İki nokta verilir ve doğrunun denklemi istenir. İki adımlıdır: önce eğim bulunur, sonra noktalardan biriyle nokta–eğim biçimi yazılır.",
      yontem: [
        "İki noktadan eğimi hesapla.",
        "Noktalardan birini seç ve y − y₀ = m(x − x₀) yaz.",
        "Denklemi düzenle.",
        "Kullanmadığın noktayı denklemde dene; sağlamalıdır.",
      ],
      celdiriciler: [
        { hata: "Eğimi ters hesaplamak (1⁄3)", uretir: "y = x⁄3 + 5⁄3" },
        { hata: "Noktanın ordinatını n sanmak", uretir: "y = 3x + 2" },
        { hata: "Dağıtırken 3 ⋅ (−1) çarpımını +3 almak", uretir: "y = 3x + 5" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "A(1, 2) ve B(3, 8) noktalarından geçen doğrunun denklemini yazınız.",
        cevap: "m = (8 − 2) ⁄ (3 − 1) = 3; y − 2 = 3(x − 1) ⇒ y = 3x − 1. Kontrol: x = 3 için y = 8 ✓",
      },
    },
    {
      id: "uzaklik11-07-parametreli-uzaklik",
      ad: "Uzaklığı verilen noktada bilinmeyen koordinat",
      aciklama:
        "Noktalardan birinin koordinatında bir bilinmeyen vardır ve iki nokta arasındaki uzaklık verilir. Uzaklık formülü kurulup iki tarafın karesi alınır; karekök alınırken iki işaret de düşünüldüğü için genellikle iki değer çıkar.",
      yontem: [
        "Uzaklık formülünü bilinmeyenle yaz.",
        "İki tarafın karesini al.",
        "Kareli ifadeyi yalnız bırak ve karekök al: ± iki durum çıkar.",
        "İki değeri de bul; soru toplamı ya da çarpımı istiyor olabilir.",
      ],
      celdiriciler: [
        { hata: "Karekök alırken yalnız pozitif durumu yazmak", uretir: "k = 4 (toplam 4)" },
        { hata: "(k − 1)² = 9'dan k − 1 = 9 yazmak", uretir: "k = 10" },
        { hata: "4²'yi 8 almak", uretir: "k = 1 ± √17" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      ornek: {
        soru: "A(1, 2) ve B(k, 6) noktaları arasındaki uzaklık 5 birimdir. k'nin alabileceği değerlerin toplamı kaçtır?",
        cevap: "(k − 1)² + 4² = 25 ⇒ (k − 1)² = 9 ⇒ k − 1 = 3 veya k − 1 = −3 ⇒ k = 4 veya k = −2. Toplam 2",
      },
    },
  ],
};

export default kb;
