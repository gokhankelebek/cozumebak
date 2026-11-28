import type { TopicSoruTipleri } from "./types";

// İKİNCİ DERECEDEN FONKSİYONLAR VE PARABOL (10. sınıf · Nicelikler ve
// Değişimler). Kolların yönü, tepe noktası ve simetri ekseni, eksen
// kesişimleri, diskriminant, en büyük / en küçük değer ve modelleme.
// Arketipler MEB programındaki öğrenme çıktılarından ve okul sınavlarının
// alışılmış soru kalıplarından çıkarıldı (ÖSYM kataloğundan değil). Ordered
// easy→hard. Every örnek is hand-verified.
const kb: TopicSoruTipleri = {
  slug: "karesel-fonksiyonlar-10",
  durum: "taslak",
  tipler: [
    {
      id: "karesel10-01-kollar-y-kesisim",
      ad: "Kolların yönü ve y eksenini kestiği nokta",
      aciklama:
        "f(x) = ax² + bx + c fonksiyonunun grafiği hakkında temel bilgiler sorulur. Kolların yönünü baş katsayı a belirler: a > 0 ise yukarı, a < 0 ise aşağı. Grafik y eksenini (0, c) noktasında keser.",
      yontem: [
        "a, b ve c katsayılarını işaretleriyle yaz.",
        "a'nın işaretine bak: pozitifse kollar yukarı, negatifse aşağı.",
        "x = 0 yazarak y eksenini kestiği noktayı bul: (0, c).",
        "Kollar aşağıysa en büyük, yukarıysa en küçük değerin olduğunu not et.",
      ],
      celdiriciler: [
        { hata: "Yönü c'nin işaretiyle belirlemek", uretir: "Kollar yukarı" },
        { hata: "y eksenini kestiği noktayı (c, 0) yazmak", uretir: "(6, 0)" },
        { hata: "y eksenini kestiği nokta için b'yi almak", uretir: "(0, 4)" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "f(x) = −2x² + 4x + 6 fonksiyonunun grafiğinin kolları hangi yöne açılır ve grafik y eksenini hangi noktada keser?",
        cevap: "a = −2 < 0 ⇒ kollar aşağı açılır. f(0) = 6 ⇒ y eksenini (0, 6) noktasında keser",
      },
    },
    {
      id: "karesel10-02-tepe-noktasi",
      ad: "Tepe noktası",
      aciklama:
        "Parabolün tepe noktasının koordinatları sorulur. Apsis r = −b ⁄ (2a) ile bulunur; ordinat için bu değer fonksiyonda yerine yazılır: k = f(r).",
      yontem: [
        "a ve b'yi işaretleriyle belirle.",
        "r = −b ⁄ (2a) hesapla; baştaki eksiye dikkat et.",
        "k = f(r) değerini bul.",
        "Tepe noktasını T(r, k) olarak yaz.",
      ],
      celdiriciler: [
        { hata: "r = b ⁄ (2a) almak (eksiyi unutmak)", uretir: "T(−3, 32)" },
        { hata: "r = −b ⁄ a almak (2'yi unutmak)", uretir: "T(6, 5)" },
        { hata: "Ordinat için c'yi yazmak", uretir: "T(3, 5)" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "f(x) = x² − 6x + 5 parabolünün tepe noktasının koordinatlarını bulunuz.",
        cevap: "r = −(−6) ⁄ (2⋅1) = 3, k = f(3) = 9 − 18 + 5 = −4 ⇒ T(3, −4)",
      },
    },
    {
      id: "karesel10-03-x-kesisim",
      ad: "x eksenini kestiği noktalar",
      aciklama:
        "Parabolün x eksenini kestiği noktalar sorulur. f(x) = 0 denklemi çarpanlara ayırarak ya da diskriminantla çözülür; kökler kesim noktalarının apsisleridir.",
      yontem: [
        "f(x) = 0 yaz.",
        "Çarpanlara ayır: çarpımı c, toplamı b olan iki sayı bul.",
        "Her çarpanı sıfıra eşitle.",
        "Noktaları (x₁, 0) ve (x₂, 0) olarak yaz.",
      ],
      celdiriciler: [
        { hata: "Köklerin işaretini ters yazmak", uretir: "(2, 0) ve (−4, 0)" },
        { hata: "Noktaları (0, x) biçiminde yazmak", uretir: "(0, −2) ve (0, 4)" },
        { hata: "x = 0 koyup y kesişimini bulmak", uretir: "(0, −8)" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "f(x) = x² − 2x − 8 parabolü x eksenini hangi noktalarda keser?",
        cevap: "x² − 2x − 8 = (x − 4)(x + 2) = 0 ⇒ x = 4 ya da x = −2 ⇒ (−2, 0) ve (4, 0)",
      },
    },
    {
      id: "karesel10-04-simetri-ekseni",
      ad: "Simetri ekseni ve köklerle ilişkisi",
      aciklama:
        "Parabol, tepe noktasından geçen x = r doğrusuna göre simetriktir. x eksenini kestiği iki nokta bu doğruya eşit uzaklıktadır; bu yüzden r, köklerin ortalamasıdır. Aynı değeri alan iki nokta için de aynı ilişki geçerlidir.",
      yontem: [
        "Kökleri ya da aynı y değerine sahip iki noktanın apsislerini yaz.",
        "Ortalamalarını al: r = (x₁ + x₂) ⁄ 2.",
        "Simetri eksenini x = r olarak yaz.",
        "Tepe noktası soruluyorsa k = f(r) hesapla.",
      ],
      celdiriciler: [
        { hata: "Kökleri toplayıp ikiye bölmemek", uretir: "x = 4" },
        { hata: "Köklerin farkının yarısını almak", uretir: "x = 3" },
        { hata: "Simetri eksenini y = 2 yazmak", uretir: "y = 2" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "x eksenini −1 ve 5 apsisli noktalarda kesen bir parabolün simetri ekseninin denklemi nedir?",
        cevap: "r = (−1 + 5) ⁄ 2 = 2 ⇒ simetri ekseni x = 2",
      },
    },
    {
      id: "karesel10-05-diskriminant",
      ad: "Diskriminantla kesişim sayısı ve parametre",
      aciklama:
        "Parabolün x eksenini kaç noktada kestiği ya da belirli bir durumu sağlayan parametre sorulur. Δ = b² − 4ac: Δ > 0 ise iki noktada keser, Δ = 0 ise teğettir, Δ < 0 ise kesmez.",
      yontem: [
        "a, b, c'yi parametreyle birlikte yaz.",
        "Δ = b² − 4ac ifadesini kur.",
        "İstenen duruma göre Δ > 0, Δ = 0 ya da Δ < 0 yaz.",
        "Denklemi ya da eşitsizliği çöz.",
      ],
      celdiriciler: [
        { hata: "Δ = b² − ac almak (4'ü unutmak)", uretir: "m = 16" },
        { hata: "Teğetlik için Δ > 0 yazmak", uretir: "m < 4" },
        { hata: "b² hesabında işareti korumak ((−4)² = −16)", uretir: "m = −4" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      kombinasyon: ["ikinci-derece-denklem-esitsizlik-10"],
      ornek: {
        soru: "f(x) = x² − 4x + m parabolü x eksenine teğet olduğuna göre m kaçtır?",
        cevap: "Teğetlik ⇒ Δ = 0 ⇒ (−4)² − 4⋅1⋅m = 0 ⇒ 16 − 4m = 0 ⇒ m = 4",
      },
    },
    {
      id: "karesel10-06-en-buyuk-en-kucuk",
      ad: "En büyük ve en küçük değer",
      aciklama:
        "Fonksiyonun alabileceği en büyük ya da en küçük değer sorulur. Bu değer tepe noktasının ordinatıdır (k). a > 0 ise k en küçük, a < 0 ise en büyük değerdir; r ise bu değerin alındığı x'tir.",
      yontem: [
        "a'nın işaretinden en büyük mü en küçük mü olduğuna karar ver.",
        "r = −b ⁄ (2a) hesapla.",
        "k = f(r) değerini bul.",
        "Soru değeri mi (k) yoksa alındığı yeri mi (r) istiyor, kontrol et.",
      ],
      celdiriciler: [
        { hata: "Değer yerine apsisi yazmak", uretir: "4" },
        { hata: "−x² hesabında −4² = 16 almak", uretir: "16 + 32 − 7 = 41" },
        { hata: "Sabit terimi en büyük değer saymak", uretir: "−7" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "f(x) = −x² + 8x − 7 fonksiyonunun alabileceği en büyük değer kaçtır?",
        cevap: "a = −1 < 0 ⇒ en büyük değer vardır. r = −8 ⁄ (2⋅(−1)) = 4, k = f(4) = −16 + 32 − 7 = 9",
      },
    },
    {
      id: "karesel10-07-modelleme",
      ad: "Karesel modelleme problemleri",
      aciklama:
        "Atılan bir topun yüksekliği, bir ürünün kârı ya da çevresi sabit bir dikdörtgenin alanı karesel bir fonksiyonla verilir. En yüksek nokta, en çok kâr ya da en büyük alan tepe noktasından okunur.",
      yontem: [
        "Fonksiyonu ve değişkenin anlamını yaz.",
        "Tepe noktasının apsisini bul: r = −b ⁄ (2a).",
        "Ordinatı hesapla: k = f(r).",
        "Soruya göre zamanı (r) ya da en büyük değeri (k) birimiyle yaz.",
      ],
      celdiriciler: [
        { hata: "Zamanı yükseklik diye yazmak", uretir: "2 m" },
        { hata: "Topun yere düştüğü anı (t = 4) kullanmak", uretir: "0 m" },
        { hata: "r = −b ⁄ a almak", uretir: "t = 4 ⇒ 0 m" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      ornek: {
        soru: "Yerden yukarı atılan bir topun t saniye sonraki yüksekliği h(t) = −5t² + 20t metredir. Top en çok kaç metre yükselir?",
        cevap: "r = −20 ⁄ (2⋅(−5)) = 2 s ⇒ h(2) = −20 + 40 = 20 m",
      },
    },
  ],
};

export default kb;
