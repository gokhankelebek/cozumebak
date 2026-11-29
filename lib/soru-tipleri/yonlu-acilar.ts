import type { TopicSoruTipleri } from "./types";

// YÖNLÜ AÇILAR VE BİRİM ÇEMBER (11. sınıf · Trigonometri). Derece–radyan
// dönüşümü, esas ölçü (derece ve radyan), negatif açılar, açının bölgesi.
// Arketipler MEB programındaki öğrenme çıktılarından ve okul sınavlarının
// alışılmış soru kalıplarından çıkarıldı (ÖSYM kataloğundan değil).
// Ordered easy→hard. Every örnek is hand-verified.
const kb: TopicSoruTipleri = {
  slug: "yonlu-acilar",
  durum: "taslak",
  tipler: [
    {
      id: "yonlu11-01-derece-radyan",
      ad: "Dereceyi radyana çevirme",
      aciklama:
        "Derece cinsinden bir açı verilir, radyan karşılığı sorulur. 180° = π radyan eşitliği kullanılır; açı π ⁄ 180 ile çarpılır.",
      yontem: [
        "180° = π radyan eşitliğini yaz.",
        "Açıyı π ⁄ 180 ile çarp.",
        "Kesri sadeleştir; π'yi sonuçta bırak.",
      ],
      celdiriciler: [
        { hata: "Bir tam turu π saymak (360° = π)", uretir: "5π⁄12" },
        { hata: "Sonuçta π'yi yazmayı unutmak", uretir: "5⁄6" },
        { hata: "Çarpanı ters kullanmak (180 ⁄ π ile çarpmak)", uretir: "27000⁄π" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "150° kaç radyandır?",
        cevap: "150 ⋅ π ⁄ 180 = 5π⁄6 radyan",
      },
    },
    {
      id: "yonlu11-02-radyan-derece",
      ad: "Radyanı dereceye çevirme",
      aciklama:
        "π'li bir radyan ölçüsü verilir, derece karşılığı sorulur. En kısa yol π yerine 180° yazmaktır.",
      yontem: [
        "π gördüğün yere 180° yaz.",
        "Çarpma ve bölmeyi yap.",
        "Sonucun birimini derece olarak yaz.",
      ],
      celdiriciler: [
        { hata: "π yerine 360° yazmak", uretir: "630°" },
        { hata: "Paydaya bölmeyi unutmak (7 ⋅ 180)", uretir: "1260°" },
        { hata: "π'yi 3,14 alıp sonucu derece sanmak", uretir: "yaklaşık 5,5°" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "7π⁄4 radyan kaç derecedir?",
        cevap: "7 ⋅ 180° ⁄ 4 = 7 ⋅ 45° = 315°",
      },
    },
    {
      id: "yonlu11-03-esas-olcu-derece",
      ad: "Pozitif açının esas ölçüsü",
      aciklama:
        "360°'den büyük bir açı verilir ve [0°, 360°) aralığındaki esas ölçüsü sorulur. Açıdan tam turlar atılır; pratikte açı 360'a bölünür ve kalan alınır.",
      yontem: [
        "Açıyı 360'a böl.",
        "Bölümü değil kalanı al.",
        "Kalanın 0° ile 360° arasında olduğunu kontrol et.",
      ],
      celdiriciler: [
        { hata: "Kalan yerine bölümü (tur sayısını) cevap sanmak", uretir: "2" },
        { hata: "Bir tur eksik atmak (1000 − 360)", uretir: "640°" },
        { hata: "Bir tur fazla atmak (1000 − 1080)", uretir: "−80°" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "1000° açısının esas ölçüsü kaç derecedir?",
        cevap: "1000 = 360 ⋅ 2 + 280 ⇒ esas ölçü 280°",
      },
    },
    {
      id: "yonlu11-04-negatif-esas-olcu",
      ad: "Negatif açının esas ölçüsü",
      aciklama:
        "Negatif yönlü bir açı verilir. Esas ölçü negatif olamaz; pozitif bir değere ulaşana kadar 360° eklenir.",
      yontem: [
        "Açıya 360° ekle.",
        "Sonuç hâlâ negatifse bir kez daha 360° ekle.",
        "İlk pozitif değer esas ölçüdür; 360°'den küçük olduğunu kontrol et.",
      ],
      celdiriciler: [
        { hata: "İşareti atıp pozitif açı gibi çözmek (500 − 360)", uretir: "140°" },
        { hata: "Bir tur ekleyip negatif sonuçta durmak", uretir: "−140°" },
        { hata: "Kalan 140'ı 360 yerine 180'den çıkarmak", uretir: "40°" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "−500° açısının esas ölçüsü kaç derecedir?",
        cevap: "−500 + 360 = −140, −140 + 360 = 220 ⇒ esas ölçü 220°",
      },
    },
    {
      id: "yonlu11-05-esas-olcu-radyan",
      ad: "Radyan cinsinden esas ölçü",
      aciklama:
        "π'li büyük bir açı verilir ve [0, 2π) aralığındaki esas ölçüsü sorulur. Atılan tam tur π değil 2π'dir; bu yüzden pay, paydanın iki katına bölünür.",
      yontem: [
        "2π'yi aynı paydayla yaz (payda 4 ise 2π = 8π⁄4).",
        "Payı bu sayıya (paydanın 2 katına) böl ve kalanı al.",
        "Kalanı paya yaz; sonucun 2π'den küçük olduğunu kontrol et.",
      ],
      celdiriciler: [
        { hata: "Payı paydanın kendisine bölmek (23 = 4 ⋅ 5 + 3), yani 2π yerine π atmak", uretir: "3π⁄4" },
        { hata: "Bir tur eksik atmak (23π⁄4 − 8π⁄4)", uretir: "15π⁄4" },
        { hata: "Bir tur fazla atmak (23π⁄4 − 24π⁄4)", uretir: "−π⁄4" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "23π⁄4 açısının esas ölçüsü kaç radyandır?",
        cevap: "2π = 8π⁄4; 23 = 8 ⋅ 2 + 7 ⇒ 23π⁄4 − 16π⁄4 = 7π⁄4",
      },
    },
    {
      id: "yonlu11-06-bolge",
      ad: "Açının hangi bölgede olduğunu bulma",
      aciklama:
        "Büyük ya da negatif bir açı verilir ve standart konumda bitim kenarının hangi bölgeye düştüğü sorulur. Önce esas ölçü bulunur, sonra 90°'lik aralıklara bakılır.",
      yontem: [
        "Açının esas ölçüsünü bul.",
        "0°–90° I., 90°–180° II., 180°–270° III., 270°–360° IV. bölgedir.",
        "Esas ölçü 0°, 90°, 180° ya da 270° ise açı bir eksen üzerindedir, hiçbir bölgede değildir.",
      ],
      celdiriciler: [
        { hata: "Negatif işareti atıp 1130°'nin bölgesini bulmak (esas ölçü 50°)", uretir: "I. bölge" },
        { hata: "270°–360° aralığını III. bölge saymak", uretir: "III. bölge" },
        { hata: "Bölgeleri saat yönünde numaralandırmak", uretir: "I. bölge" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "−1130° açısının bitim kenarı hangi bölgededir?",
        cevap: "−1130 + 4 ⋅ 360 = −1130 + 1440 = 310°; 270° < 310° < 360° ⇒ IV. bölge",
      },
    },
  ],
};

export default kb;
