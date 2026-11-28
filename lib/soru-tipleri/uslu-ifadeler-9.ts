import type { TopicSoruTipleri } from "./types";

// ÜSLÜ İFADELER VE ÖZELLİKLERİ (9. sınıf · Sayılar). Üs kavramı, sıfır ve
// negatif üs, negatif tabanın işareti, aynı tabanda çarpma–bölme, kuvvetin
// kuvveti, ortak tabana çevirme ve toplamda ortak çarpan. Arketipler MEB
// programındaki öğrenme çıktılarından ve okul sınavlarının alışılmış soru
// kalıplarından çıkarıldı (ÖSYM kataloğundan değil). Ordered easy→hard. Every
// örnek is hand-verified.
const kb: TopicSoruTipleri = {
  slug: "uslu-ifadeler-9",
  durum: "taslak",
  tipler: [
    {
      id: "uslu9-01-sifir-negatif-us",
      ad: "Sıfır ve negatif üslü ifadenin değeri",
      aciklama:
        "Sıfırıncı kuvvet ve negatif üs içeren birkaç terimin toplamı ya da farkı sorulur. a⁰ = 1 (a ≠ 0) ve a⁻ⁿ = 1⁄aⁿ kuralları kullanılır; kesrin negatif kuvvetinde kesir ters çevrilir.",
      yontem: [
        "Sıfırıncı kuvvetleri 1 yap.",
        "Negatif üslü her terimi ters çevir ve üssü pozitif yaz.",
        "Kesirli tabanda pay ile paydanın yerini değiştir: (a⁄b)⁻ⁿ = (b⁄a)ⁿ.",
        "Kuvvetleri hesapla, sonra toplama ve çıkarmayı yap.",
      ],
      celdiriciler: [
        { hata: "a⁰ = 0 almak", uretir: "1 eksik sonuç" },
        { hata: "Negatif üssü 'sonuç negatif' sanmak (2⁻³ = −8)", uretir: "Negatif ve çok küçük bir sonuç" },
        { hata: "(1⁄2)⁻² ifadesini 1⁄4 bulmak (kesri ters çevirmemek)", uretir: "4 yerine 1⁄4 eklenmiş sonuç" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "2⁻³ + 5⁰ + (1⁄2)⁻² işleminin sonucu kaçtır?",
        cevap: "2⁻³ = 1⁄8, 5⁰ = 1, (1⁄2)⁻² = 2² = 4 ⇒ 1⁄8 + 1 + 4 = 41⁄8",
      },
    },
    {
      id: "uslu9-02-negatif-taban",
      ad: "Negatif tabanın işareti ve parantezin rolü",
      aciklama:
        "(−a)ⁿ ile −aⁿ aynı soruda birlikte verilir. Parantez varsa eksi tabana dâhildir ve işareti üssün tek ya da çift olması belirler; parantez yoksa önce kuvvet alınır, eksi sonradan uygulanır.",
      yontem: [
        "Her terimde tabanı belirle: eksi parantezin içinde mi?",
        "Parantez içindeyse üs çiftken sonuç pozitif, tekken negatiftir.",
        "Parantez yoksa kuvveti al, sonra başına eksi koy.",
        "Terimleri işaretleriyle topla.",
      ],
      celdiriciler: [
        { hata: "−2² ifadesini (−2)² gibi hesaplamak", uretir: "−4 yerine +4 alınmış, 8 fazla sonuç" },
        { hata: "Tek kuvvette işareti pozitif almak", uretir: "(−2)³ = 8 alınmış, 16 fazla sonuç" },
        { hata: "Üs ile tabanı çarpmak ((−2)⁴ = −8)", uretir: "Kuvvet yerine çarpım" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "(−2)⁴ + (−2)³ − 2² işleminin sonucu kaçtır?",
        cevap: "(−2)⁴ = 16, (−2)³ = −8, 2² = 4 ⇒ 16 − 8 − 4 = 4",
      },
    },
    {
      id: "uslu9-03-ayni-taban",
      ad: "Aynı tabanda çarpma ve bölme",
      aciklama:
        "Tabanları aynı olan üslü ifadelerin çarpımı ve bölümü tek bir kuvvet olarak yazdırılır ya da değeri sorulur. Çarpmada üsler toplanır, bölmede paydaki üsten paydadaki üs çıkarılır.",
      yontem: [
        "Tabanların aynı olduğunu doğrula.",
        "Çarpılan terimlerin üslerini topla: aᵐ⋅aⁿ = aᵐ⁺ⁿ.",
        "Bölmede üsleri çıkar: aᵐ ⁄ aⁿ = aᵐ⁻ⁿ.",
        "Kalan kuvveti hesapla.",
      ],
      celdiriciler: [
        { hata: "Çarpmada üsleri çarpmak (2⁵⋅2⁷ = 2³⁵)", uretir: "Çok büyük bir kuvvet" },
        { hata: "Bölmede üsleri bölmek", uretir: "Kesirli ya da anlamsız üs" },
        { hata: "Çıkarmada sırayı ters almak", uretir: "2³ yerine 2⁻³ = 1⁄8" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "(2⁵⋅2⁷) ⁄ 2⁹ işleminin sonucu kaçtır?",
        cevap: "2⁵⋅2⁷ = 2¹² ⇒ 2¹² ⁄ 2⁹ = 2³ = 8",
      },
    },
    {
      id: "uslu9-04-ortak-taban",
      ad: "Kuvvetin kuvveti ve ortak tabana çevirme",
      aciklama:
        "Tabanlar farklı görünür ama hepsi aynı sayının kuvvetidir (4, 8, 16 → 2; 9, 27, 81 → 3). Her taban ortak tabanın kuvveti olarak yazılır, (aᵐ)ⁿ = aᵐⁿ ile parantez açılır, sonra aynı taban kuralları uygulanır.",
      yontem: [
        "Her tabanı ortak tabanın kuvveti olarak yaz: 4 = 2², 8 = 2³, 16 = 2⁴.",
        "Kuvvetin kuvvetinde üsleri çarp.",
        "Çarpmada üsleri topla, bölmede çıkar.",
        "Sonucu istenen biçimde (kuvvet ya da sayı) yaz.",
      ],
      celdiriciler: [
        { hata: "Kuvvetin kuvvetinde üsleri toplamak ((2²)³ = 2⁵)", uretir: "Olması gerekenden küçük üs" },
        { hata: "Tabanları çevirmeden üsleri toplamak (4³⋅8² = 32⁵)", uretir: "Tabanlar çarpılmış, üsler toplanmış ifade" },
        { hata: "16 = 2⁴ yerine 2³ almak", uretir: "Üsleri kaymış sonuç" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "(4³⋅8²) ⁄ 16² işleminin sonucu kaçtır?",
        cevap: "4³ = 2⁶, 8² = 2⁶, 16² = 2⁸ ⇒ 2⁶⋅2⁶ ⁄ 2⁸ = 2¹² ⁄ 2⁸ = 2⁴ = 16",
      },
    },
    {
      id: "uslu9-05-carpimin-kuvveti",
      ad: "Çarpımın ve bölümün kuvveti (cebirsel sadeleştirme)",
      aciklama:
        "Harfli bir ifadenin kuvveti alınır ve sonuç sadeleştirilir. Üs, parantezin içindeki her çarpana ayrı ayrı uygulanır: (ab)ⁿ = aⁿbⁿ. Katsayının kuvvetini almayı unutmak en sık yapılan hatadır.",
      yontem: [
        "Üssü katsayıya ve her değişkene ayrı ayrı uygula.",
        "Değişkenlerde kuvvetin kuvveti kuralıyla üsleri çarp.",
        "Katsayıları kendi aralarında sadeleştir.",
        "Aynı harflerin üslerini çıkararak bölmeyi tamamla.",
      ],
      celdiriciler: [
        { hata: "Katsayının kuvvetini almamak ((2x²y)³ = 2x⁶y³)", uretir: "Katsayısı 4'te biri kadar olan sonuç" },
        { hata: "Katsayıyı üsle çarpmak (2³ = 6)", uretir: "Katsayısı 3⁄2 olan sonuç" },
        { hata: "Üssü yalnız ilk değişkene uygulamak", uretir: "y'nin kuvveti eksik kalan ifade" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "(2x²y)³ ⁄ (4x⁴y) ifadesinin en sade biçimi nedir? (x ≠ 0, y ≠ 0)",
        cevap: "(2x²y)³ = 8x⁶y³ ⇒ 8x⁶y³ ⁄ 4x⁴y = 2x²y²",
      },
    },
    {
      id: "uslu9-06-ortak-carpan",
      ad: "Üslü ifadelerin toplamında ortak çarpan",
      aciklama:
        "Aynı tabanlı kuvvetler toplanır ya da çıkarılır. Toplama için bir üs kuralı yoktur; en küçük kuvvet ortak çarpan olarak paranteze alınır. Kesirli sorularda pay ve paydadaki ortak kuvvet sadeleşir.",
      yontem: [
        "Toplamdaki en küçük kuvveti bul.",
        "Bu kuvveti paranteze al; içeride küçük sayılar kalır.",
        "Parantezin içini hesapla.",
        "Kesir varsa pay ve paydadaki ortak kuvveti sadeleştir.",
      ],
      celdiriciler: [
        { hata: "Toplamda üsleri toplamak (3¹¹ + 3¹⁰ = 3²¹)", uretir: "Çok büyük bir kuvvet" },
        { hata: "Tabanları toplamak (3¹¹ + 3¹⁰ = 6²¹)", uretir: "Tabanı değişmiş ifade" },
        { hata: "Paydayı paranteze alırken 1'i unutmak (3⁹⋅3 yazmak)", uretir: "12 ⁄ 3 = 4" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "(3¹¹ + 3¹⁰) ⁄ (3¹⁰ − 3⁹) işleminin sonucu kaçtır?",
        cevap: "Pay: 3⁹(3² + 3) = 3⁹⋅12. Payda: 3⁹(3 − 1) = 3⁹⋅2 ⇒ 12 ⁄ 2 = 6",
      },
    },
    {
      id: "uslu9-07-siralama",
      ad: "Üslü sayıları karşılaştırma ve sıralama",
      aciklama:
        "Tabanları da üsleri de farklı sayıların sıralanması istenir. Sayılar hesaplanamayacak kadar büyüktür; üsler ortak bir üsse (ya da tabanlar ortak bir tabana) getirilir, sonra yalnız tabanlar (ya da üsler) karşılaştırılır.",
      yontem: [
        "Üslerin ortak bölenini bul ve her sayıyı o üsle yaz: 2³⁰ = (2³)¹⁰.",
        "Üsler eşitlenince tabanları karşılaştır.",
        "Tabanlar eşitlenebiliyorsa üsleri karşılaştır.",
        "Taban 0 ile 1 arasındaysa üs büyüdükçe sayının küçüldüğünü unutma.",
      ],
      celdiriciler: [
        { hata: "Yalnız üslere bakarak sıralamak", uretir: "En büyük üslü sayıyı en büyük sayan sıralama" },
        { hata: "Yalnız tabanlara bakarak sıralamak", uretir: "En büyük tabanlı sayıyı en büyük sayan sıralama" },
        { hata: "Kuvveti çarpım gibi hesaplamak (2³ = 6, 3² = 6)", uretir: "a = b sonucunu veren sıralama" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      ornek: {
        soru: "a = 2³⁰, b = 3²⁰, c = 5¹⁰ sayılarını küçükten büyüğe sıralayınız.",
        cevap: "a = (2³)¹⁰ = 8¹⁰, b = (3²)¹⁰ = 9¹⁰, c = 5¹⁰ ⇒ 5 < 8 < 9 olduğundan c < a < b",
      },
    },
  ],
};

export default kb;
