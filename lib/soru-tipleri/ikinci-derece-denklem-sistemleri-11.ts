import type { TopicSoruTipleri } from "./types";

// İKİNCİ DERECEDEN DENKLEM SİSTEMLERİ (11. sınıf · Denklem ve Eşitsizlik
// Sistemleri). Yerine koyma, doğru–parabol ve doğru–çember sistemleri, çözüm
// sayısı ve diskriminant, teğetlik, toplam–çarpım sistemleri, özdeşlikle
// çözüm, problemler. Arketipler MEB programındaki öğrenme çıktılarından ve
// okul sınavlarının alışılmış soru kalıplarından çıkarıldı (ÖSYM
// kataloğundan değil). Ordered easy→hard. Every örnek is hand-verified.
const kb: TopicSoruTipleri = {
  slug: "ikinci-derece-denklem-sistemleri-11",
  durum: "taslak",
  tipler: [
    {
      id: "sistem11-01-yerine-koyma",
      ad: "Doğru–parabol sistemi (yerine koyma)",
      aciklama:
        "Biri doğrusal, diğeri ikinci dereceden iki denklem verilir ve çözüm kümesi istenir. İki ifade birbirine eşitlenir ya da doğrusal denklemden çekilen değişken diğerinde yerine konur. Çözüm sayı değil, (x, y) ikilileridir.",
      yontem: [
        "İki denklemde y yalnızsa sağ tarafları eşitle.",
        "Bütün terimleri bir tarafa toplayıp ikinci dereceden denklemi çöz.",
        "Her x değerini doğrusal denklemde yerine koyup y'yi bul.",
        "Çözümleri sıralı ikili olarak yaz.",
      ],
      celdiriciler: [
        { hata: "Yalnız x değerlerini yazıp y'leri bulmamak", uretir: "{−1, 2}" },
        { hata: "Köklerden yalnız birini almak", uretir: "{(2, 3)}" },
        { hata: "x'leri ve y'leri yanlış eşleştirmek", uretir: "{(2, 0), (−1, 3)}" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "y = x² − 1 ve y = x + 1 denklem sisteminin çözüm kümesini bulunuz.",
        cevap: "x² − 1 = x + 1 ⇒ x² − x − 2 = 0 ⇒ (x − 2)(x + 1) = 0 ⇒ x = 2 veya x = −1. y = x + 1'den y = 3 ve y = 0. Ç.K. = {(2, 3), (−1, 0)}",
      },
    },
    {
      id: "sistem11-02-toplam-kareler",
      ad: "Toplamı ve kareleri toplamı verilen sistem",
      aciklama:
        "x + y = a ve x² + y² = b biçiminde bir sistem verilir. Doğrusal denklemden y çekilir, karesi dikkatle açılır ve tek bilinmeyenli ikinci dereceden denklem çözülür.",
      yontem: [
        "Doğrusal denklemden y = a − x yaz.",
        "(a − x)² ifadesini aç: a² − 2ax + x².",
        "Denklemi düzenleyip çöz.",
        "Her x için y'yi bul ve ikilileri yaz.",
      ],
      celdiriciler: [
        { hata: "(5 − x)² ifadesini 25 − x² açmak", uretir: "25 = 13, “çözüm yok”" },
        { hata: "(5 − x)² ifadesini 25 + x² açmak (ortadaki terimi unutmak)", uretir: "x² = −6, “çözüm yok”" },
        { hata: "Simetrik ikinci ikiliyi yazmamak", uretir: "{(2, 3)}" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "x + y = 5 ve x² + y² = 13 denklem sisteminin çözüm kümesini bulunuz.",
        cevap: "y = 5 − x ⇒ x² + 25 − 10x + x² = 13 ⇒ 2x² − 10x + 12 = 0 ⇒ x² − 5x + 6 = 0 ⇒ x = 2 veya x = 3. Ç.K. = {(2, 3), (3, 2)}",
      },
    },
    {
      id: "sistem11-03-cozum-sayisi",
      ad: "Çözüm sayısını diskriminantla bulma",
      aciklama:
        "Bir doğru ile bir parabolün kaç noktada kesiştiği (sistemin kaç çözümü olduğu) sorulur. Denklemler eşitlenir ve oluşan ikinci dereceden denklemin diskriminantına bakılır: Δ > 0 iki, Δ = 0 bir, Δ < 0 sıfır çözüm.",
      yontem: [
        "İki denklemi eşitle ve her şeyi bir tarafa topla.",
        "Δ = b² − 4ac hesapla.",
        "Δ'nın işaretine göre çözüm sayısını söyle; kökleri bulmaya gerek yoktur.",
      ],
      celdiriciler: [
        { hata: "Δ'da −4ac yerine +4ac hesaplamak (4 + 8)", uretir: "2 çözüm" },
        { hata: "Δ < 0'ı “bir çözüm” diye yorumlamak", uretir: "1 çözüm" },
        { hata: "Terimleri karşıya atarken işaret değiştirmemek (x² + 6x + 4 = 0)", uretir: "2 çözüm" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "y = x² + 2x + 3 parabolü ile y = 4x + 1 doğrusu kaç noktada kesişir?",
        cevap: "x² + 2x + 3 = 4x + 1 ⇒ x² − 2x + 2 = 0. Δ = 4 − 8 = −4 < 0 ⇒ kesişmezler (çözüm yok)",
      },
    },
    {
      id: "sistem11-04-tegetlik",
      ad: "Teğetlik koşulundan parametre bulma",
      aciklama:
        "Bir doğrunun parabole teğet olduğu söylenir ve denklemdeki bilinmeyen sayı sorulur. Teğetlik, tek ortak nokta demektir: eşitlemeyle oluşan denklemde Δ = 0 olmalıdır.",
      yontem: [
        "Denklemleri eşitle ve bir tarafa topla.",
        "a, b, c katsayılarını parametreyle birlikte yaz.",
        "Δ = 0 denklemini kur ve parametreyi çöz.",
      ],
      celdiriciler: [
        { hata: "c = −k iken −4ac'yi −4k hesaplamak", uretir: "k = 1" },
        { hata: "Teğetlik için Δ > 0 yazmak", uretir: "k > −1" },
        { hata: "k'yi karşıya atmadan x² − 2x = 0 denklemini çözmek", uretir: "k = 0" },
      ],
      zorluk: "Zor",
      sikCikar: true,
      ornek: {
        soru: "y = 2x + k doğrusu y = x² parabolüne teğet olduğuna göre k kaçtır?",
        cevap: "x² = 2x + k ⇒ x² − 2x − k = 0. Δ = 4 + 4k = 0 ⇒ k = −1",
      },
    },
    {
      id: "sistem11-05-toplam-carpim",
      ad: "Toplamı ve çarpımı verilen sistem",
      aciklama:
        "x + y = S ve x⋅y = P verilir. x ve y, t² − S⋅t + P = 0 denkleminin kökleridir; kökler bulunur ve iki sıralamayla yazılır.",
      yontem: [
        "t² − S⋅t + P = 0 denklemini kur: toplamın önünde eksi, çarpımın önünde artı vardır.",
        "Denklemi çarpanlarına ayır.",
        "İki kökü (x, y) ve (y, x) olarak iki ikili hâlinde yaz.",
      ],
      celdiriciler: [
        { hata: "Denklemi t² + 7t + 12 = 0 kurmak", uretir: "{(−3, −4), (−4, −3)}" },
        { hata: "Yalnız bir sıralamayı yazmak", uretir: "{(3, 4)}" },
        { hata: "Toplam ile çarpımın yerini karıştırmak (t² − 12t + 7 = 0)", uretir: "tam sayı kök çıkmaz" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "x + y = 7 ve x⋅y = 12 denklem sisteminin çözüm kümesini bulunuz.",
        cevap: "t² − 7t + 12 = 0 ⇒ (t − 3)(t − 4) = 0 ⇒ t = 3 veya t = 4. Ç.K. = {(3, 4), (4, 3)}",
      },
    },
    {
      id: "sistem11-06-kareler-farki",
      ad: "Özdeşlikle çözülen sistemler",
      aciklama:
        "x² − y² ile x − y (ya da x + y) birlikte verilir. Yerine koymak yerine x² − y² = (x − y)(x + y) özdeşliği kullanılır; sistem iki doğrusal denkleme iner.",
      yontem: [
        "x² − y² ifadesini (x − y)(x + y) olarak yaz.",
        "Verilen çarpanı yerine koyup diğerini bul.",
        "x + y ve x − y denklemlerini taraf tarafa toplayıp x'i, sonra y'yi bul.",
      ],
      celdiriciler: [
        { hata: "x + y'yi bölerek değil çıkararak bulmak (24 − 4)", uretir: "x + y = 20 ⇒ (12, 8)" },
        { hata: "x² − y²'yi (x − y)² sanmak", uretir: "16 = 24, “çözüm yok”" },
        { hata: "x + y = 6'yı bulup cevabı orada bırakmak", uretir: "6" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "x² − y² = 24 ve x − y = 4 olduğuna göre x ve y kaçtır?",
        cevap: "(x − y)(x + y) = 24 ⇒ 4(x + y) = 24 ⇒ x + y = 6. x − y = 4 ile toplanırsa 2x = 10 ⇒ x = 5, y = 1",
      },
    },
    {
      id: "sistem11-07-problem",
      ad: "Sisteme dönüşen problemler",
      aciklama:
        "Çevresi ve alanı verilen dikdörtgen, toplamı ve çarpımı verilen iki sayı gibi bir durum anlatılır. Bilgiler bir doğrusal, bir ikinci dereceden denkleme çevrilir; çoğu zaman toplam–çarpım sistemine iner.",
      yontem: [
        "Bilinmeyenleri adlandır (kenarlar a ve b).",
        "Verilen her bilgiyi bir denkleme çevir; çevre 2(a + b)'dir.",
        "Sistemi toplam–çarpım ya da yerine koyma ile çöz.",
        "Sonucun problemin anlamına uyduğunu (pozitif uzunluk gibi) kontrol et.",
      ],
      celdiriciler: [
        { hata: "Çevreyi a + b = 28 almak (2'ye bölmemek)", uretir: "t² − 28t + 48 = 0, kenarlar tam sayı çıkmaz" },
        { hata: "Kenarları bulup soruda isteneni (uzun kenar) yazmamak", uretir: "6" },
        { hata: "Çevreyi 4'e bölüp şekli kare gibi düşünmek", uretir: "7" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "Çevresi 28 cm, alanı 48 cm² olan dikdörtgenin uzun kenarı kaç cm'dir?",
        cevap: "a + b = 14, a⋅b = 48 ⇒ t² − 14t + 48 = 0 ⇒ (t − 6)(t − 8) = 0. Kenarlar 6 cm ve 8 cm; uzun kenar 8 cm",
      },
    },
  ],
};

export default kb;
