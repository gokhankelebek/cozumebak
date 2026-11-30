import type { TopicSoruTipleri } from "./types";

// TERS FONKSİYONLAR (10. sınıf · Nicelikler ve Değişimler). f(a) = b ⇔
// f⁻¹(b) = a ilişkisi, tersin kuralını bulma, y = x doğrusuna göre simetri,
// kısıtlı tanım aralığı ve bileşkeyle doğrulama. Arketipler MEB programındaki
// öğrenme çıktılarından ve okul sınavlarının alışılmış soru kalıplarından
// çıkarıldı (ÖSYM kataloğundan değil). Ordered easy→hard. Every örnek is
// hand-verified.
const kb: TopicSoruTipleri = {
  slug: "ters-fonksiyon",
  durum: "taslak",
  tipler: [
    {
      id: "ters10-01-tanimdan-deger",
      ad: "Verilen değerlerden f⁻¹ okuma",
      aciklama:
        "f'nin birkaç değeri (ya da bir tablosu) verilir ve f⁻¹'in bazı değerleri istenir. Tek bilgi yeter: f(a) = b ise f⁻¹(b) = a. Girdi ile çıktı yer değiştirir.",
      yontem: [
        "f⁻¹(b) istendiğinde \"f hangi sayıyı b'ye götürüyor?\" diye sor.",
        "Verilen eşitliklerde çıktısı b olanı bul.",
        "O eşitliğin girdisi cevaptır.",
      ],
      celdiriciler: [
        { hata: "f⁻¹(2) yerine f(2)'yi okumak", uretir: "11" },
        { hata: "f⁻¹(9)'u 1 ⁄ 9 sanmak", uretir: "5 + 1 ⁄ 9" },
        { hata: "f⁻¹(9) için f(2) = 9 eşitliğindeki 9'u yazmak", uretir: "14" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "f(2) = 9 ve f(5) = 2 olduğuna göre f⁻¹(9) + f⁻¹(2) kaçtır?",
        cevap: "f(2) = 9 ⇒ f⁻¹(9) = 2 ve f(5) = 2 ⇒ f⁻¹(2) = 5 ⇒ toplam 7",
      },
    },
    {
      id: "ters10-02-dogrusal-ters",
      ad: "Doğrusal fonksiyonun tersini bulma",
      aciklama:
        "f(x) = ax + b biçimindeki bir fonksiyonun ters fonksiyonunun kuralı istenir. y yazılır, x ile y yer değiştirilir ve y yalnız bırakılır.",
      yontem: [
        "f(x) yerine y yaz: y = ax + b.",
        "x ile y'nin yerini değiştir: x = ay + b.",
        "y'yi yalnız bırak: önce b'yi karşıya at, sonra a'ya böl.",
        "Bulduğun kuralı f⁻¹(x) olarak yaz ve bir değerle sağlamasını yap.",
      ],
      celdiriciler: [
        { hata: "Sabit terimi karşıya atarken işaretini değiştirmemek", uretir: "(x − 8) ⁄ 4" },
        { hata: "Yalnız x'i 4'e bölmek", uretir: "x ⁄ 4 + 8" },
        { hata: "Tersi çarpmaya göre ters sanmak", uretir: "1 ⁄ (4x − 8)" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "f(x) = 4x − 8 fonksiyonunun tersini bulunuz.",
        cevap: "y = 4x − 8 → x = 4y − 8 ⇒ 4y = x + 8 ⇒ f⁻¹(x) = (x + 8) ⁄ 4",
      },
    },
    {
      id: "ters10-03-simetri-nokta",
      ad: "Grafikte nokta ve y = x simetrisi",
      aciklama:
        "f'nin ya da f⁻¹'in grafiğinin geçtiği bir nokta verilir. f üzerindeki (a, b) noktası f⁻¹ üzerinde (b, a) olur; iki grafik y = x doğrusuna göre simetriktir. Bu bilgiyle bir nokta ya da kuraldaki bir katsayı bulunur.",
      yontem: [
        "f⁻¹ grafiği (p, q) noktasından geçiyorsa f grafiği (q, p) noktasından geçer.",
        "Bunu f(q) = p biçiminde yaz.",
        "Kuralda yerine yazarak bilinmeyen katsayıyı bul.",
      ],
      celdiriciler: [
        { hata: "Noktayı çevirmeden f(5) = 2 yazmak", uretir: "a = 1 ⁄ 5" },
        { hata: "Noktayı (−5, −2) diye çevirmek", uretir: "a = 3" },
        { hata: "f(2) = 5'te sabit terimi karşıya atmadan bölmek", uretir: "a = 5 ⁄ 2" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "f(x) = ax + 1 fonksiyonunun tersinin grafiği (5, 2) noktasından geçtiğine göre a kaçtır?",
        cevap: "f⁻¹(5) = 2 ⇒ f(2) = 5 ⇒ 2a + 1 = 5 ⇒ a = 2",
      },
    },
    {
      id: "ters10-04-kuralsiz-deger",
      ad: "Tersin kuralını bulmadan f⁻¹(a) hesaplama",
      aciklama:
        "f'nin kuralı verilir ve f⁻¹'in bir sayıdaki değeri istenir. Ters fonksiyonun kuralını bulmaya gerek yoktur: f⁻¹(a), f(x) = a denklemini sağlayan x'tir.",
      yontem: [
        "f⁻¹(a) = x de; bu, f(x) = a demektir.",
        "f(x) = a denklemini kur.",
        "Denklemi x için çöz.",
        "Bulduğun x'i f'de yerine yazıp a'yı verdiğini kontrol et.",
      ],
      celdiriciler: [
        { hata: "f⁻¹(7) yerine f(7)'yi hesaplamak", uretir: "10" },
        { hata: "f(7)'nin çarpmaya göre tersini almak", uretir: "1 ⁄ 10" },
        { hata: "3x − 1 = 14'te 1'i karşıya eksi geçirmek", uretir: "13 ⁄ 3" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "f(x) = (3x − 1) ⁄ 2 olduğuna göre f⁻¹(7) kaçtır?",
        cevap: "(3x − 1) ⁄ 2 = 7 ⇒ 3x − 1 = 14 ⇒ x = 5 ⇒ f⁻¹(7) = 5",
      },
    },
    {
      id: "ters10-05-bileske-dogrulama",
      ad: "f ile f⁻¹'in bileşkesi",
      aciklama:
        "f(f⁻¹(a)) ya da f⁻¹(f(a)) gibi ifadelerin değeri sorulur. Bir fonksiyon ile tersi art arda uygulanınca başlangıçtaki sayı geri gelir: f(f⁻¹(x)) = x ve f⁻¹(f(x)) = x. Hesap yapmaya gerek kalmaz.",
      yontem: [
        "İfadede f ile f⁻¹'in art arda geldiğini gör.",
        "İkisi birbirini götürür; içteki sayı aynen kalır.",
        "Kalan işlemleri yap.",
      ],
      celdiriciler: [
        { hata: "f⁻¹(f(4)) için f(4)'ü bulup bırakmak", uretir: "19" },
        { hata: "f(f⁻¹(2)) için f(2)'yi hesaplamak", uretir: "15" },
        { hata: "Her iki terimde de yalnız f'yi uygulamak", uretir: "28" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "f(x) = 3x + 5 olduğuna göre f⁻¹(f(4)) + f(f⁻¹(2)) kaçtır?",
        cevap: "f⁻¹(f(4)) = 4 ve f(f⁻¹(2)) = 2 ⇒ toplam 6",
      },
    },
    {
      id: "ters10-06-rasyonel-ters",
      ad: "Kesirli fonksiyonun tersini bulma",
      aciklama:
        "f(x) = (ax + b) ⁄ (cx + d) biçimindeki bir fonksiyonun tersi istenir. x ile y yer değiştirildikten sonra içler dışlar çarpımı yapılır, y'li terimler bir tarafta toplanır ve y ortak paranteze alınır.",
      yontem: [
        "y = (ax + b) ⁄ (cx + d) yaz ve x ile y'nin yerini değiştir.",
        "Paydayla çarp: x(cy + d) = ay + b.",
        "y'li terimleri bir tarafa, diğerlerini öbür tarafa topla.",
        "y'yi ortak paranteze alıp katsayısına böl.",
      ],
      celdiriciler: [
        { hata: "Kesri ters çevirmek", uretir: "(x − 3) ⁄ (2x + 1)" },
        { hata: "Terimleri karşıya atarken işaret değiştirmemek", uretir: "(3x − 1) ⁄ (x + 2)" },
        { hata: "x ile y'yi değiştirmeden x'i çekip öyle bırakmak", uretir: "x = (3y + 1) ⁄ (y − 2)" },
      ],
      zorluk: "Zor",
      sikCikar: true,
      ornek: {
        soru: "f(x) = (2x + 1) ⁄ (x − 3) fonksiyonunun tersini bulunuz.",
        cevap: "x = (2y + 1) ⁄ (y − 3) ⇒ xy − 3x = 2y + 1 ⇒ y(x − 2) = 3x + 1 ⇒ f⁻¹(x) = (3x + 1) ⁄ (x − 2)",
      },
    },
    {
      id: "ters10-07-kisitli-karesel",
      ad: "Tanım aralığı kısıtlanmış karesel fonksiyonun tersi",
      aciklama:
        "x ≥ 0 gibi bir koşulla verilen f(x) = x² + c fonksiyonunun tersi istenir. Karesel fonksiyon ancak bu kısıtla bire birdir; ters bulunurken kök alınır ve koşula uyan tek işaret seçilir.",
      yontem: [
        "y = x² + c yaz ve x ile y'nin yerini değiştir: x = y² + c.",
        "y²'yi yalnız bırak: y² = x − c.",
        "Kök al; başlangıçtaki koşul x ≥ 0 olduğundan tersin değerleri de ≥ 0'dır, artı işaretli kökü seç.",
        "f⁻¹(x) = √(x − c) yaz.",
      ],
      celdiriciler: [
        { hata: "Koşula bakmadan iki işareti de yazmak", uretir: "±√(x + 4)" },
        { hata: "Kökü terimlere ayrı ayrı uygulamak", uretir: "√x + 2" },
        { hata: "Sabit terimi karşıya atarken işaretini değiştirmemek", uretir: "√(x − 4)" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      kombinasyon: ["karekok-rasyonel-fonksiyon-10"],
      ornek: {
        soru: "x ≥ 0 için f(x) = x² − 4 fonksiyonunun tersini bulunuz.",
        cevap: "x = y² − 4 ⇒ y² = x + 4; y ≥ 0 olduğundan f⁻¹(x) = √(x + 4)",
      },
    },
  ],
};

export default kb;
