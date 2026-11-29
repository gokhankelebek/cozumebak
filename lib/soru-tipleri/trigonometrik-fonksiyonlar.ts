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
        "Birkaç trigonometrik değerin çarpımının ya da tek tek her birinin işareti sorulur. Her açının bölgesi bulunur; I. bölgede hepsi, II. bölgede yalnız sinüs, III. bölgede yalnız tanjant, IV. bölgede yalnız kosinüs pozitiftir.",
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
        soru: "sin 200° ⋅ cos 100° ⋅ tan 300° çarpımının işareti nedir?",
        cevap: "200° III. bölge: sin (−); 100° II. bölge: cos (−); 300° IV. bölge: tan (−). (−)(−)(−) = negatif",
      },
    },
    {
      id: "trigfonk11-02-ozel-aci",
      ad: "Özel açının değerini bulma",
      aciklama:
        "120°, 150°, 225°, 300° gibi bir açının sinüs, kosinüs ya da tanjantı sorulur. Açının x eksenine uzaklığı olan dar açı (referans açı) ve bölgenin işareti birlikte kullanılır.",
      yontem: [
        "Açının bölgesini bul.",
        "Referans açıyı hesapla: II. bölgede 180° − x, III. bölgede x − 180°, IV. bölgede 360° − x.",
        "Referans açının değerini tablodan al.",
        "Bölgenin işaretini önüne koy.",
      ],
      celdiriciler: [
        { hata: "Bölge işaretini koymayı unutmak", uretir: "1⁄2" },
        { hata: "Referans açıyı 30° almak (270° − 240°)", uretir: "−√3⁄2" },
        { hata: "240° = 2 ⋅ 120° diye cos 240° = 2 ⋅ cos 120° yazmak", uretir: "−1" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "cos 240° kaçtır?",
        cevap: "240° III. bölgededir, referans açı 240° − 180° = 60°. III. bölgede kosinüs negatiftir ⇒ cos 240° = −cos 60° = −1⁄2",
      },
    },
    {
      id: "trigfonk11-03-temel-ozdeslik",
      ad: "Temel özdeşlikle diğer oranı bulma",
      aciklama:
        "Bir açının sinüsü ya da kosinüsü ile bulunduğu bölge verilir; diğeri sorulur. sin²x + cos²x = 1 kullanılır ve karekök alınırken işaret bölgeye göre seçilir.",
      yontem: [
        "sin²x + cos²x = 1 eşitliğinde bilineni yerine koy.",
        "İstenen oranın karesini bul.",
        "Karekök al: sonuç ± çıkar.",
        "Bölgeye bakıp doğru işareti seç.",
      ],
      celdiriciler: [
        { hata: "Bölgeye bakmadan pozitif kökü almak", uretir: "12⁄13" },
        { hata: "Kare almadan çıkarmak (1 − 5⁄13)", uretir: "8⁄13" },
        { hata: "Karekök almayı unutmak", uretir: "144⁄169" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "x açısı III. bölgededir ve cos x = −5⁄13'tür. sin x kaçtır?",
        cevap: "sin²x = 1 − 25⁄169 = 144⁄169 ⇒ sin x = ±12⁄13. III. bölgede sinüs negatiftir ⇒ sin x = −12⁄13",
      },
    },
    {
      id: "trigfonk11-04-tanjant",
      ad: "Bir oran verilince tanjantı bulma",
      aciklama:
        "Sinüs ya da kosinüs ile bölge verilir, tanjant sorulur. Önce eksik oran bulunur, sonra tan x = sin x ⁄ cos x yazılır. İşaret iki kez düşünülür: önce eksik oranın, sonra bölümün işareti.",
      yontem: [
        "Temel özdeşlikle eksik oranı bul ve işaretini bölgeye göre seç.",
        "tan x = sin x ⁄ cos x yaz.",
        "Kesri sadeleştir.",
        "Sonucun işaretini bölgeyle karşılaştır.",
      ],
      celdiriciler: [
        { hata: "Kosinüsün işaretini yanlış seçmek ya da sonucu pozitif yazmak", uretir: "3⁄4" },
        { hata: "Oranı ters kurmak (cos x ⁄ sin x)", uretir: "−4⁄3" },
        { hata: "Kosinüsü bulmadan sinüs değerini tanjant sanmak", uretir: "−3⁄5" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "x açısı IV. bölgededir ve sin x = −3⁄5'tir. tan x kaçtır?",
        cevap: "cos²x = 1 − 9⁄25 = 16⁄25; IV. bölgede kosinüs pozitiftir ⇒ cos x = 4⁄5. tan x = (−3⁄5) ⁄ (4⁄5) = −3⁄4",
      },
    },
    {
      id: "trigfonk11-05-periyot",
      ad: "Periyot bulma",
      aciklama:
        "y = a⋅sin(bx) ya da y = a⋅cos(bx) biçiminde bir fonksiyon verilir ve periyodu sorulur. Periyodu yalnız x'in katsayısı belirler: 2π ⁄ |b|. Öndeki a katsayısı periyodu değiştirmez.",
      yontem: [
        "x'in katsayısını (b) belirle.",
        "Sinüs ve kosinüs için periyot 2π ⁄ |b|'dir.",
        "Fonksiyonun önündeki katsayıyı ve eklenen sabiti hesaba katma.",
      ],
      celdiriciler: [
        { hata: "Öndeki katsayıyla çarpmak (3 ⋅ π⁄2)", uretir: "3π⁄2" },
        { hata: "2π'yi b'ye bölmek yerine b ile çarpmak", uretir: "8π" },
        { hata: "2π yerine π kullanmak", uretir: "π⁄4" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "f(x) = 3⋅sin(4x) fonksiyonunun periyodu kaçtır?",
        cevap: "b = 4 ⇒ periyot = 2π ⁄ 4 = π⁄2",
      },
    },
    {
      id: "trigfonk11-06-en-buyuk-en-kucuk",
      ad: "En büyük ve en küçük değer",
      aciklama:
        "a + b⋅sin x ya da a + b⋅cos x biçiminde bir ifadenin alabileceği en büyük ya da en küçük değer sorulur. sin x ve cos x, −1 ile 1 arasında değer alır; b negatifse en küçük değer sin x = 1 iken oluşur.",
      yontem: [
        "−1 ≤ sin x ≤ 1 eşitsizliğini yaz.",
        "Eşitsizliği b ile çarp; b negatifse yön değiştir.",
        "a sabitini her tarafa ekle.",
        "Aralığın uçlarını oku.",
      ],
      celdiriciler: [
        { hata: "En küçük değer için sin x = −1 koymak (katsayının negatif olduğunu görmemek)", uretir: "5" },
        { hata: "sin x = 0 koymak", uretir: "3" },
        { hata: "Sabiti eklemeyi unutmak", uretir: "−2" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "f(x) = 3 − 2⋅sin x fonksiyonunun en küçük değeri kaçtır?",
        cevap: "−1 ≤ sin x ≤ 1 ⇒ −2 ≤ −2⋅sin x ≤ 2 ⇒ 1 ≤ f(x) ≤ 5. En küçük değer 1'dir (sin x = 1 iken).",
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
        { hata: "Açı büyüdükçe sinüsün hep büyüdüğünü sanmak", uretir: "a < b < c" },
        { hata: "sin 200°'ü pozitif saymak (sin 20° ile eşit görmek)", uretir: "a = c < b" },
        { hata: "sin 100°'ü sin 10° gibi düşünmek", uretir: "c < b < a" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      ornek: {
        soru: "a = sin 20°, b = sin 100°, c = sin 200° sayılarını küçükten büyüğe sıralayınız.",
        cevap: "c = sin 200° negatiftir (III. bölge). b = sin 100° = sin 80° ve sin 20° < sin 80° ⇒ c < a < b",
      },
    },
  ],
};

export default kb;
