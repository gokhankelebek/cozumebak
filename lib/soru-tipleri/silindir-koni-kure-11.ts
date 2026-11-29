import type { TopicSoruTipleri } from "./types";

// SİLİNDİR, KONİ VE KÜRE (11. sınıf · Uzay Geometri). Silindirin hacmi ve
// yüzey alanı, koninin hacmi, eğik yükseklik ve yüzey alanı, kürenin hacmi
// ve yüzey alanı, cisimler arası ilişkiler. Arketipler MEB programındaki
// öğrenme çıktılarından ve okul sınavlarının alışılmış soru kalıplarından
// çıkarıldı (ÖSYM kataloğundan değil). Ordered easy→hard. Every örnek is
// hand-verified.
const kb: TopicSoruTipleri = {
  slug: "silindir-koni-kure-11",
  durum: "taslak",
  tipler: [
    {
      id: "donel11-01-silindir-hacim",
      ad: "Silindirin hacmi",
      aciklama:
        "Taban yarıçapı ve yüksekliği verilen dik silindirin hacmi sorulur. Hacim, taban dairesinin alanı ile yüksekliğin çarpımıdır: πr²h. Çap verilmişse önce yarıya bölünür.",
      yontem: [
        "Yarıçapı belirle; çap verildiyse 2'ye böl.",
        "Taban alanını hesapla: πr².",
        "Yükseklikle çarp.",
      ],
      celdiriciler: [
        { hata: "Yan yüzey formülünü kullanmak (2πrh)", uretir: "60π" },
        { hata: "r'nin karesini almamak (π ⋅ 3 ⋅ 10)", uretir: "30π" },
        { hata: "3 cm'yi çap sanıp yarıçapı 1,5 almak", uretir: "22,5π" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "Taban yarıçapı 3 cm, yüksekliği 10 cm olan dik silindirin hacmi kaç cm³'tür?",
        cevap: "V = π ⋅ 3² ⋅ 10 = 90π cm³",
      },
    },
    {
      id: "donel11-02-silindir-yuzey",
      ad: "Silindirin yüzey alanı",
      aciklama:
        "Kapalı bir silindirin yüzey alanı sorulur. Yüzey, iki dairesel taban ile açılınca dikdörtgen olan yan yüzden oluşur: 2πr² + 2πrh.",
      yontem: [
        "İki tabanın alanını hesapla: 2πr².",
        "Yan yüzeyin alanını hesapla: 2πrh (taban çevresi ⋅ yükseklik).",
        "İkisini topla; soru “yan yüzey” ya da “üstü açık” diyorsa ona göre parça çıkar.",
      ],
      celdiriciler: [
        { hata: "Yalnız yan yüzeyi yazmak", uretir: "60π" },
        { hata: "Tek taban saymak", uretir: "69π" },
        { hata: "Yan yüzeyde 2 çarpanını unutmak (πrh)", uretir: "48π" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "Taban yarıçapı 3 cm, yüksekliği 10 cm olan kapalı dik silindirin yüzey alanı kaç cm²'dir?",
        cevap: "2π ⋅ 3² + 2π ⋅ 3 ⋅ 10 = 18π + 60π = 78π cm²",
      },
    },
    {
      id: "donel11-03-koni-hacim",
      ad: "Koninin hacmi",
      aciklama:
        "Taban yarıçapı ve cisim yüksekliği verilen dik koninin hacmi sorulur. Koni, aynı taban ve yükseklikteki silindirin üçte biridir: V = πr²h ⁄ 3.",
      yontem: [
        "Taban alanını hesapla: πr².",
        "Cisim yüksekliği ile çarp.",
        "3'e böl.",
      ],
      celdiriciler: [
        { hata: "3'e bölmeyi unutmak (silindir hacmi)", uretir: "288π" },
        { hata: "Yükseklik yerine eğik yüksekliği (10) kullanmak", uretir: "120π" },
        { hata: "r'nin karesini almamak", uretir: "16π" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "Taban yarıçapı 6 cm, yüksekliği 8 cm olan dik koninin hacmi kaç cm³'tür?",
        cevap: "V = π ⋅ 6² ⋅ 8 ⁄ 3 = 288π ⁄ 3 = 96π cm³",
      },
    },
    {
      id: "donel11-04-koni-yuzey",
      ad: "Eğik yükseklik ve koninin yüzey alanı",
      aciklama:
        "Koninin yarıçapı ve cisim yüksekliği verilir; yan yüzey ya da tüm yüzey alanı sorulur. Yan yüzeyde eğik yükseklik kullanılır: ℓ² = r² + h², yan alan πrℓ, tüm alan πrℓ + πr².",
      yontem: [
        "Eğik yüksekliği Pisagor'la bul: ℓ = √(r² + h²).",
        "Yan yüzey alanı: πrℓ.",
        "Tüm yüzey isteniyorsa taban alanını (πr²) ekle.",
      ],
      celdiriciler: [
        { hata: "Yan yüzeyde cisim yüksekliğini kullanmak (π ⋅ 6 ⋅ 8 + 36π)", uretir: "84π" },
        { hata: "Taban alanını eklememek", uretir: "60π" },
        { hata: "Silindir gibi iki taban eklemek", uretir: "132π" },
      ],
      zorluk: "Zor",
      sikCikar: true,
      ornek: {
        soru: "Taban yarıçapı 6 cm, yüksekliği 8 cm olan dik koninin tüm yüzey alanı kaç cm²'dir?",
        cevap: "ℓ = √(36 + 64) = 10. Yan alan = π ⋅ 6 ⋅ 10 = 60π. Taban = 36π. Toplam = 96π cm²",
      },
    },
    {
      id: "donel11-05-kure-hacim",
      ad: "Kürenin hacmi ve yüzey alanı",
      aciklama:
        "Yarıçapı verilen kürenin hacmi ya da yüzey alanı sorulur. Hacim 4πr³ ⁄ 3, yüzey alanı 4πr²'dir; üs boyutla eşleşir (hacim r³, alan r²).",
      yontem: [
        "İstenen büyüklüğü belirle: hacim mi, yüzey alanı mı?",
        "Hacim için r³, alan için r² hesapla.",
        "Hacimde 4⁄3, alanda 4 ile çarp.",
      ],
      celdiriciler: [
        { hata: "Hacim yerine yüzey alanı formülünü kullanmak", uretir: "144π" },
        { hata: "Hacimde r³ yerine r² almak", uretir: "48π" },
        { hata: "4⁄3 yerine 4 ile çarpmak", uretir: "864π" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "Yarıçapı 6 cm olan kürenin hacmi kaç cm³'tür?",
        cevap: "V = 4π ⋅ 6³ ⁄ 3 = 4π ⋅ 216 ⁄ 3 = 288π cm³",
      },
    },
    {
      id: "donel11-06-kure-alandan-hacim",
      ad: "Kürede yüzey alanından hacme geçiş",
      aciklama:
        "Kürenin yüzey alanı verilir, hacmi sorulur (ya da tersi). Önce 4πr² eşitliğinden yarıçap bulunur, sonra hacim formülünde kullanılır.",
      yontem: [
        "4πr² = verilen alan eşitliğinden r²'yi bul.",
        "Karekök alarak r'yi bul.",
        "V = 4πr³ ⁄ 3 formülünde yerine koy.",
      ],
      celdiriciler: [
        { hata: "r² = 25'i yarıçap sanmak", uretir: "62500π⁄3" },
        { hata: "Alanı 4π yerine π'ye bölmek (r = 10)", uretir: "4000π⁄3" },
        { hata: "Hacimde 3'e bölmeyi unutmak", uretir: "500π" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "Yüzey alanı 100π cm² olan kürenin hacmi kaç cm³'tür?",
        cevap: "4πr² = 100π ⇒ r² = 25 ⇒ r = 5. V = 4π ⋅ 125 ⁄ 3 = 500π⁄3 cm³",
      },
    },
    {
      id: "donel11-07-cisimler-arasi",
      ad: "Eritme ve doldurma (hacim eşitliği)",
      aciklama:
        "Bir cisim eritilip başka bir cisme dönüştürülür ya da bir kaptaki sıvı başka bir kaba boşaltılır. Hacim korunur: iki cismin hacim formülleri birbirine eşitlenir ve bilinmeyen ölçü bulunur.",
      yontem: [
        "İlk cismin hacmini hesapla.",
        "İkinci cismin hacim formülünü bilinmeyenle yaz.",
        "İki hacmi eşitle; π'ler sadeleşir.",
        "Bilinmeyeni çöz.",
      ],
      celdiriciler: [
        { hata: "Kürenin hacminde 3'e bölmeyi unutmak (108π = 9πh)", uretir: "12" },
        { hata: "Kürede r³ yerine r² almak (12π = 9πh)", uretir: "4⁄3" },
        { hata: "Silindirde yarıçap yerine çapı kullanmak (36π = 36πh)", uretir: "1" },
      ],
      zorluk: "Zor",
      sikCikar: true,
      ornek: {
        soru: "Yarıçapı 3 cm olan metal bir küre eritilerek taban yarıçapı 3 cm olan bir silindir yapılıyor. Silindirin yüksekliği kaç cm olur?",
        cevap: "Küre: 4π ⋅ 27 ⁄ 3 = 36π. Silindir: π ⋅ 9 ⋅ h. 36π = 9πh ⇒ h = 4 cm",
      },
    },
  ],
};

export default kb;
