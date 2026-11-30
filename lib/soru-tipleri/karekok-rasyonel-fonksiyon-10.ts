import type { TopicSoruTipleri } from "./types";

// KAREKÖK VE RASYONEL FONKSİYONLAR (10. sınıf · Nicelikler ve Değişimler).
// Tanım kümesi (kök içi ≥ 0, payda ≠ 0), birleşik koşullar, fonksiyon değeri
// ve asimptotlar. Arketipler MEB programındaki öğrenme çıktılarından ve okul
// sınavlarının alışılmış soru kalıplarından çıkarıldı (ÖSYM kataloğundan
// değil). Ordered easy→hard. Every örnek is hand-verified.
const kb: TopicSoruTipleri = {
  slug: "karekok-rasyonel-fonksiyon-10",
  durum: "taslak",
  tipler: [
    {
      id: "kokrasyonel10-01-karekok-tanim",
      ad: "Karekök fonksiyonunun tanım kümesi",
      aciklama:
        "f(x) = √(ax + b) biçiminde bir fonksiyon verilir ve en geniş tanım kümesi istenir. Kök içi negatif olamayacağı için kök içi ≥ 0 eşitsizliği çözülür.",
      yontem: [
        "Kök içindeki ifadeyi ≥ 0 olarak yaz.",
        "Eşitsizliği x için çöz; negatif sayıya bölersen yönü çevir.",
        "Sonucu aralık olarak yaz; sınır değeri dâhildir (köşeli parantez).",
      ],
      celdiriciler: [
        { hata: "Kök içini ≥ 0 yerine > 0 almak", uretir: "(3, ∞)" },
        { hata: "2x ≥ 6'da 2'ye bölmeyi unutmak", uretir: "[6, ∞)" },
        { hata: "Eşitsizliğin yönünü ters yazmak", uretir: "(−∞, 3]" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "f(x) = √(2x − 6) fonksiyonunun en geniş tanım kümesini bulunuz.",
        cevap: "2x − 6 ≥ 0 ⇒ x ≥ 3 ⇒ tanım kümesi [3, ∞)",
      },
    },
    {
      id: "kokrasyonel10-02-rasyonel-tanim",
      ad: "Rasyonel fonksiyonun tanım kümesi",
      aciklama:
        "Payı ve paydası polinom olan bir fonksiyon verilir; tanım kümesi ya da tanımsız olduğu değerler sorulur. Paydayı 0 yapan değerler gerçek sayılardan çıkarılır; paya bakılmaz.",
      yontem: [
        "Paydayı 0'a eşitle.",
        "Gerekirse çarpanlara ayırarak bütün kökleri bul.",
        "Bu değerleri ℝ'den çıkar: ℝ ∖ {…}.",
        "Payın köklerinin tanım kümesini etkilemediğini unutma.",
      ],
      celdiriciler: [
        { hata: "x² − 4x = 0'da iki tarafı x'e bölüp x = 0'ı kaybetmek", uretir: "ℝ ∖ {4}" },
        { hata: "Paydanın yerine payın kökünü çıkarmak", uretir: "ℝ ∖ {−1}" },
        { hata: "Hem payın hem paydanın köklerini çıkarmak", uretir: "ℝ ∖ {−1, 0, 4}" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "f(x) = (x + 1) ⁄ (x² − 4x) fonksiyonunun en geniş tanım kümesini bulunuz.",
        cevap: "x² − 4x = x(x − 4) = 0 ⇒ x = 0 veya x = 4 ⇒ tanım kümesi ℝ ∖ {0, 4}",
      },
    },
    {
      id: "kokrasyonel10-03-deger-hesaplama",
      ad: "Fonksiyonun bir noktadaki değeri",
      aciklama:
        "Karekök ve kesir içeren bir fonksiyonun verilen bir x için değeri istenir. Önce x'in tanım kümesinde olduğu görülür, sonra işlem önceliğine göre hesap yapılır.",
      yontem: [
        "x değerini fonksiyonda her x'in yerine yaz.",
        "Önce kök içini hesapla, sonra kökü al.",
        "Kesirli terimi sadeleştir.",
        "Terimleri topla; √ işaretinin tek (negatif olmayan) değer verdiğini unutma.",
      ],
      celdiriciler: [
        { hata: "√(4 + 5) yerine √4 + 5 hesaplamak", uretir: "10" },
        { hata: "√9 = ±3 alıp iki sonuç yazmak", uretir: "6 veya 0" },
        { hata: "12 ⁄ x teriminde x yerine kök içindeki 9'u yazmak", uretir: "13 ⁄ 3" },
      ],
      zorluk: "Kolay",
      sikCikar: false,
      ornek: {
        soru: "f(x) = √(x + 5) + 12 ⁄ x olduğuna göre f(4) kaçtır?",
        cevap: "f(4) = √9 + 12 ⁄ 4 = 3 + 3 = 6",
      },
    },
    {
      id: "kokrasyonel10-04-asimptot",
      ad: "Düşey ve yatay asimptot",
      aciklama:
        "f(x) = k ⁄ (x − a) biçiminde bir fonksiyonun asimptotları sorulur. Düşey asimptot paydayı 0 yapan x = a doğrusudur; x büyüdükçe değer 0'a yaklaştığından yatay asimptot y = 0'dır.",
      yontem: [
        "Paydayı 0'a eşitle; bulunan değer düşey asimptotu verir: x = a.",
        "x çok büyüdüğünde kesrin 0'a yaklaştığını gör; yatay asimptot y = 0.",
        "Düşey asimptotu \"x = …\", yatay asimptotu \"y = …\" biçiminde yaz.",
        "Grafiğin bu doğrulara yaklaştığını ama dokunmadığını belirt.",
      ],
      celdiriciler: [
        { hata: "Paydadaki sayıyı işaret değiştirmeden almak", uretir: "x = 2" },
        { hata: "Yatay asimptotu paydaki sayı sanmak", uretir: "y = 3" },
        { hata: "Düşey asimptotu \"y = …\" diye yazmak", uretir: "y = −2" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "f(x) = 3 ⁄ (x + 2) fonksiyonunun düşey ve yatay asimptotlarını yazınız.",
        cevap: "x + 2 = 0 ⇒ düşey asimptot x = −2. x büyüdükçe f(x) 0'a yaklaşır ⇒ yatay asimptot y = 0",
      },
    },
    {
      id: "kokrasyonel10-05-birlesik-kosul",
      ad: "Hem kök hem payda içeren fonksiyonun tanım kümesi",
      aciklama:
        "Payında karekök, paydasında polinom olan bir fonksiyonun tanım kümesi istenir. İki koşul birlikte sağlanmalıdır: kök içi ≥ 0 ve payda ≠ 0.",
      yontem: [
        "Kök içi ≥ 0 koşulunu çöz.",
        "Payda ≠ 0 koşulunu çöz.",
        "İki koşulun ortak çözümünü al: aralıktan paydayı 0 yapan değeri çıkar.",
        "Sonucu birleşim (∪) olarak yaz.",
      ],
      celdiriciler: [
        { hata: "Payda koşulunu unutmak", uretir: "[2, ∞)" },
        { hata: "Kök koşulunu unutmak", uretir: "ℝ ∖ {5}" },
        { hata: "Tanım kümesini paydanın kökünden başlatmak", uretir: "(5, ∞)" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "f(x) = √(x − 2) ⁄ (x − 5) fonksiyonunun en geniş tanım kümesini bulunuz.",
        cevap: "x − 2 ≥ 0 ⇒ x ≥ 2 ve x − 5 ≠ 0 ⇒ x ≠ 5 ⇒ tanım kümesi [2, 5) ∪ (5, ∞)",
      },
    },
    {
      id: "kokrasyonel10-06-paydada-kok",
      ad: "Kök paydadayken tanım kümesi",
      aciklama:
        "f(x) = 1 ⁄ √A biçiminde, karekökün paydada olduğu bir fonksiyon verilir. Kök içi hem negatif olamaz hem de payda 0 olamaz; iki koşul birleşince kök içi kesin pozitif olmalıdır: A > 0.",
      yontem: [
        "Kök paydada olduğu için kök içini > 0 olarak yaz (eşitlik yok).",
        "Eşitsizliği çöz; negatif sayıya bölerken yönü çevir.",
        "Sonucu açık aralık olarak yaz.",
      ],
      celdiriciler: [
        { hata: "Kök içini ≥ 0 almak (paydanın 0 olmasına izin vermek)", uretir: "(−∞, 3]" },
        { hata: "−2'ye bölerken eşitsizliğin yönünü çevirmemek", uretir: "(3, ∞)" },
        { hata: "Yalnız payda ≠ 0 koşulunu yazmak", uretir: "ℝ ∖ {3}" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "f(x) = 1 ⁄ √(6 − 2x) fonksiyonunun en geniş tanım kümesini bulunuz.",
        cevap: "6 − 2x > 0 ⇒ 2x < 6 ⇒ x < 3 ⇒ tanım kümesi (−∞, 3)",
      },
    },
    {
      id: "kokrasyonel10-07-kok-icinde-ikinci-derece",
      ad: "Kök içinde ikinci dereceden ifade",
      aciklama:
        "Kök içi ikinci dereceden bir ifadedir; tanım kümesi için ikinci dereceden bir eşitsizlik çözmek gerekir. İşaret incelemesi \"ortada ters, dışta aynı\" kuralıyla yapılır.",
      yontem: [
        "Kök içini ≥ 0 olarak yaz.",
        "İfadenin köklerini bul.",
        "Baş katsayının işaretine göre ifadenin pozitif olduğu bölgeyi belirle.",
        "≥ olduğu için kökleri de çözüme kat.",
      ],
      celdiriciler: [
        { hata: "x² ≥ 9'dan yalnız x ≥ 3 sonucunu çıkarmak", uretir: "[3, ∞)" },
        { hata: "Köklerin arasını almak", uretir: "[−3, 3]" },
        { hata: "Kökleri çözüme katmamak", uretir: "(−∞, −3) ∪ (3, ∞)" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      kombinasyon: ["ikinci-derece-denklem-esitsizlik-10"],
      ornek: {
        soru: "f(x) = √(x² − 9) fonksiyonunun en geniş tanım kümesini bulunuz.",
        cevap: "x² − 9 ≥ 0, kökler −3 ve 3; a > 0 olduğundan ifade köklerin dışında pozitiftir ⇒ tanım kümesi (−∞, −3] ∪ [3, ∞)",
      },
    },
  ],
};

export default kb;
