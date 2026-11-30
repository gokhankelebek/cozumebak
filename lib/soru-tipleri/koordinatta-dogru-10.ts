import type { TopicSoruTipleri } from "./types";

// KOORDİNAT DÜZLEMİNDE DOĞRU: EĞİM VE DENKLEM (10. sınıf · Analitik
// İnceleme). İki noktadan eğim, doğru denklemi yazma, genel biçimden eğim ve
// eksen kesişimleri, paralel ve dik doğrular, doğrusal noktalar. Arketipler
// MEB programındaki öğrenme çıktılarından ve okul sınavlarının alışılmış soru
// kalıplarından çıkarıldı (ÖSYM kataloğundan değil). Ordered easy→hard. Every
// örnek is hand-verified.
const kb: TopicSoruTipleri = {
  slug: "koordinatta-dogru-10",
  durum: "taslak",
  tipler: [
    {
      id: "dogru10-01-egim",
      ad: "İki noktadan geçen doğrunun eğimi",
      aciklama:
        "İki noktası verilen doğrunun eğimi istenir. Eğim, dikey değişimin yatay değişime oranıdır: m = (y₂ − y₁) ⁄ (x₂ − x₁). Pay ve paydada noktalar aynı sırayla alınır.",
      yontem: [
        "Noktaları 1. ve 2. nokta olarak adlandır.",
        "Paya y'lerin farkını, paydaya x'lerin farkını aynı sırayla yaz.",
        "Negatif koordinatlarda parantez kullan.",
        "Kesri sadeleştir; işaret doğrunun artan mı azalan mı olduğunu söyler.",
      ],
      celdiriciler: [
        { hata: "Pay ile paydayı ters yazmak (Δx ⁄ Δy)", uretir: "−1 ⁄ 2" },
        { hata: "Payda farkı ters sırayla almak", uretir: "2" },
        { hata: "4 − (−2) yerine 4 − 2 hesaplamak", uretir: "−6" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "A(−2, 5) ve B(4, −7) noktalarından geçen doğrunun eğimi kaçtır?",
        cevap: "m = (−7 − 5) ⁄ (4 − (−2)) = −12 ⁄ 6 = −2",
      },
    },
    {
      id: "dogru10-02-nokta-egim",
      ad: "Eğimi ve bir noktası verilen doğrunun denklemi",
      aciklama:
        "Doğrunun eğimi ve üzerindeki bir nokta verilir; denklemi istenir. y = mx + n yazılır, nokta yerine konur ve n bulunur.",
      yontem: [
        "y = mx + n biçiminde eğimi yerine yaz.",
        "Noktanın koordinatlarını x ve y yerine koy.",
        "n'yi çek; işaretlere dikkat et.",
        "Denklemi yaz ve noktayı sağladığını kontrol et.",
      ],
      celdiriciler: [
        { hata: "−3⋅2 çarpımını +6 almak", uretir: "y = −3x − 2" },
        { hata: "Noktanın ordinatını doğrudan n diye yazmak", uretir: "y = −3x + 4" },
        { hata: "x ile y'yi ters yerine koymak (2 = −12 + n)", uretir: "y = −3x + 14" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "Eğimi −3 olan ve (2, 4) noktasından geçen doğrunun denklemini yazınız.",
        cevap: "y = −3x + n; 4 = −6 + n ⇒ n = 10 ⇒ y = −3x + 10",
      },
    },
    {
      id: "dogru10-03-iki-nokta-denklem",
      ad: "İki noktası verilen doğrunun denklemi",
      aciklama:
        "Üzerindeki iki nokta verilen doğrunun denklemi istenir. Önce eğim bulunur, sonra noktalardan biri y = mx + n'de yerine yazılarak n hesaplanır.",
      yontem: [
        "İki noktadan eğimi bul.",
        "y = mx + n'de noktalardan birini yerine yaz ve n'yi bul.",
        "Denklemi yaz.",
        "Diğer noktanın denklemi sağladığını kontrol et.",
      ],
      celdiriciler: [
        { hata: "Eğimi Δx ⁄ Δy almak", uretir: "y = x ⁄ 3 − 4 ⁄ 3" },
        { hata: "3'ü karşıya atarken işaretini değiştirmemek (n = −1 + 3)", uretir: "y = 3x + 2" },
        { hata: "n yerine noktanın ordinatını yazmak", uretir: "y = 3x − 1" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "A(1, −1) ve B(4, 8) noktalarından geçen doğrunun denklemini yazınız.",
        cevap: "m = (8 − (−1)) ⁄ (4 − 1) = 3; −1 = 3⋅1 + n ⇒ n = −4 ⇒ y = 3x − 4",
      },
    },
    {
      id: "dogru10-04-paralel",
      ad: "Verilen doğruya paralel doğru",
      aciklama:
        "Bir doğruya paralel olan ve verilen bir noktadan geçen doğrunun denklemi istenir. Paralel doğruların eğimleri eşittir; yalnız n değişir.",
      yontem: [
        "Verilen doğrunun eğimini oku (gerekirse y'yi yalnız bırak).",
        "Yeni doğruyu aynı eğimle yaz: y = mx + n.",
        "Verilen noktayı yerine koyup n'yi bul.",
      ],
      celdiriciler: [
        { hata: "Eğimi alıp noktanın ordinatını n diye yazmak", uretir: "y = 2x + 3" },
        { hata: "2⋅(−1) çarpımını +2 almak", uretir: "y = 2x + 1" },
        { hata: "Paralel yerine dik eğim kullanmak", uretir: "y = −x ⁄ 2 + 5 ⁄ 2" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "y = 2x − 7 doğrusuna paralel olan ve (−1, 3) noktasından geçen doğrunun denklemini yazınız.",
        cevap: "Eğim 2; 3 = 2⋅(−1) + n ⇒ n = 5 ⇒ y = 2x + 5",
      },
    },
    {
      id: "dogru10-05-genel-bicim",
      ad: "Genel biçimden eğim ve eksen kesişimleri",
      aciklama:
        "ax + by + c = 0 biçiminde verilen bir doğrunun eğimi, eksenleri kestiği noktalar ya da eksenlerle oluşturduğu üçgenin alanı sorulur. Eğim için y yalnız bırakılır; kesişimler için sırayla x = 0 ve y = 0 yazılır.",
      yontem: [
        "y'yi yalnız bırak; x'in katsayısı eğimdir (m = −a ⁄ b).",
        "x = 0 yazarak y eksenini kestiği noktayı bul.",
        "y = 0 yazarak x eksenini kestiği noktayı bul.",
        "Üçgenin alanı = |x kesişimi|⋅|y kesişimi| ⁄ 2.",
      ],
      celdiriciler: [
        { hata: "Eğimi doğrudan x'in katsayısı (3) almak", uretir: "m = 3" },
        { hata: "Alanda 2'ye bölmeyi unutmak", uretir: "24" },
        { hata: "Eğimi −b ⁄ a diye hesaplamak", uretir: "m = −2 ⁄ 3" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "3x + 2y − 12 = 0 doğrusunun eğimini ve eksenlerle oluşturduğu üçgenin alanını bulunuz.",
        cevap: "y = −(3 ⁄ 2)x + 6 ⇒ m = −3 ⁄ 2. Kesişimler (4, 0) ve (0, 6) ⇒ alan = 4⋅6 ⁄ 2 = 12",
      },
    },
    {
      id: "dogru10-06-dik",
      ad: "Verilen doğruya dik doğru",
      aciklama:
        "Bir doğruya dik olan ve verilen bir noktadan geçen doğrunun denklemi istenir. Dik doğruların eğimleri çarpımı −1'dir; dik eğim, verilen eğimin ters çevrilip işareti değiştirilmiş hâlidir.",
      yontem: [
        "Verilen doğrunun eğimini bul (genel biçimdeyse y'yi yalnız bırak).",
        "Dik eğimi yaz: m₂ = −1 ⁄ m₁.",
        "y = m₂x + n'de noktayı yerine koyup n'yi bul.",
        "m₁⋅m₂ = −1 olduğunu kontrol et.",
      ],
      celdiriciler: [
        { hata: "Yalnız işaret değiştirmek (ters çevirmemek)", uretir: "y = −(2 ⁄ 3)x + 11 ⁄ 3" },
        { hata: "Yalnız ters çevirmek (işaret değiştirmemek)", uretir: "y = (3 ⁄ 2)x − 5" },
        { hata: "Verilen doğrunun eğimini x'in katsayısı (2) almak", uretir: "y = −x ⁄ 2 + 3" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "2x − 3y + 6 = 0 doğrusuna dik olan ve (4, 1) noktasından geçen doğrunun denklemini yazınız.",
        cevap: "y = (2 ⁄ 3)x + 2 ⇒ m₁ = 2 ⁄ 3, m₂ = −3 ⁄ 2; 1 = −6 + n ⇒ n = 7 ⇒ y = −(3 ⁄ 2)x + 7",
      },
    },
    {
      id: "dogru10-07-dogrusal-noktalar",
      ad: "Doğrusal üç nokta",
      aciklama:
        "Üç noktanın aynı doğru üzerinde olduğu söylenir ve koordinatlardan biri bilinmez. Doğrusal noktalarda ikişer ikişer alınan eğimler eşittir; bu eşitlikten bilinmeyen bulunur.",
      yontem: [
        "Koordinatları tam bilinen iki noktadan eğimi bul.",
        "Bilinmeyenli nokta ile diğerlerinden birinin eğimini yaz.",
        "İki eğimi eşitle ve bilinmeyeni çöz.",
        "İstersen doğrunun denklemini yazıp noktayı yerine koyarak kontrol et.",
      ],
      celdiriciler: [
        { hata: "Eğimi Δx ⁄ Δy alıp (k − 3) ⁄ 8 = 2 yazmak", uretir: "k = 19" },
        { hata: "Doğruyu y = 2x sanıp sabit terimi unutmak", uretir: "k = 15 ⁄ 2" },
        { hata: "Ordinatların farkını 15 − 3 alıp B ile eşlemek", uretir: "k = 9" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      ornek: {
        soru: "A(1, 3), B(3, 7) ve C(k, 15) noktaları doğrusal olduğuna göre k kaçtır?",
        cevap: "AB eğimi (7 − 3) ⁄ (3 − 1) = 2. BC eğimi (15 − 7) ⁄ (k − 3) = 2 ⇒ k − 3 = 4 ⇒ k = 7",
      },
    },
  ],
};

export default kb;
