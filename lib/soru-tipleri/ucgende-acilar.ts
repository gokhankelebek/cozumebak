import type { TopicSoruTipleri } from "./types";

// ÜÇGENDE AÇILAR (9. sınıf · Geometrik Şekiller). İç açılar toplamı, dış açı
// bağıntısı, dış açılar toplamı, ikizkenar üçgen ve iç açıortayların
// oluşturduğu açı. Sayfada şekil yok; her örnek üçgeni sözle tam tarif eder.
// Arketipler MEB programındaki öğrenme çıktılarından ve okul sınavlarının
// alışılmış soru kalıplarından çıkarıldı (ÖSYM kataloğundan değil). Ordered
// easy→hard. Every örnek is hand-verified.
const kb: TopicSoruTipleri = {
  slug: "ucgende-acilar",
  durum: "taslak",
  tipler: [
    {
      id: "aci9-01-ic-acilar-toplami",
      ad: "İki açısı verilen üçgende üçüncü açı",
      aciklama:
        "Üçgenin iki iç açısı verilir, üçüncüsü istenir. İç açıların toplamı 180°'dir; verilenlerin toplamı 180°'den çıkarılır.",
      yontem: [
        "Verilen iki açıyı topla.",
        "Toplamı 180°'den çıkar.",
        "Üç açının toplamının 180° ettiğini kontrol et.",
      ],
      celdiriciler: [
        { hata: "İç açılar toplamını 360° almak", uretir: "235°" },
        { hata: "İki açının toplamını cevap diye yazmak", uretir: "125°" },
        { hata: "Verilen açılardan birini 180°'den çıkarmak (180° − 77°)", uretir: "103°" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "Bir üçgenin iki iç açısının ölçüleri 48° ve 77°'dir. Üçüncü iç açının ölçüsü kaç derecedir?",
        cevap: "180° − (48° + 77°) = 180° − 125° = 55°",
      },
    },
    {
      id: "aci9-02-x-li-acilar",
      ad: "Açıları x cinsinden verilen üçgen",
      aciklama:
        "Üç iç açı x'e bağlı ifadelerle ya da bir oranla verilir; x ya da açılardan biri istenir. Üç ifadenin toplamı 180°'ye eşitlenir.",
      yontem: [
        "Üç ifadeyi topla ve 180°'ye eşitle.",
        "x'i bul.",
        "Sorulan açı için x'i ilgili ifadede yerine yaz.",
        "x'i sormuyorsa x'i cevap diye bırakma.",
      ],
      celdiriciler: [
        { hata: "x'i bulup açıyı hesaplamadan bırakmak", uretir: "30°" },
        { hata: "Toplamı 360°'ye eşitlemek (x = 60°)", uretir: "170°" },
        { hata: "En büyük açı için sabiti katmadan 3x almak", uretir: "90°" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "Bir üçgenin iç açılarının ölçüleri x + 10°, 2x ve 3x − 10°'dir. En büyük iç açı kaç derecedir?",
        cevap: "6x = 180° ⇒ x = 30°. Açılar 40°, 60° ve 80° ⇒ en büyük açı 80°",
      },
    },
    {
      id: "aci9-03-dis-aci",
      ad: "Dış açı bağıntısı",
      aciklama:
        "İki iç açı verilir ve üçüncü köşedeki dış açı sorulur (ya da dış açı verilip bir iç açı istenir). Bir köşedeki dış açı, kendisine komşu olmayan iki iç açının toplamına eşittir; komşu iç açıyla toplamı 180°'dir.",
      yontem: [
        "Dış açının hangi köşede olduğunu belirle.",
        "O köşeye komşu olmayan iki iç açıyı topla.",
        "İstersen komşu iç açıyı bulup 180°'den çıkararak doğrula.",
      ],
      celdiriciler: [
        { hata: "Dış açı yerine o köşedeki iç açıyı yazmak", uretir: "60°" },
        { hata: "Verilen açılardan birinin bütünleyenini almak (180° − 52°)", uretir: "128°" },
        { hata: "Dış açıyı 360°'den çıkararak bulmak (360° − 120°)", uretir: "240°" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "ABC üçgeninde A açısı 52°, B açısı 68°'dir. C köşesindeki dış açının ölçüsü kaç derecedir?",
        cevap: "C'deki dış açı, komşu olmayan iki iç açının toplamıdır: 52° + 68° = 120°",
      },
    },
    {
      id: "aci9-04-ikizkenar",
      ad: "İkizkenar üçgende açılar",
      aciklama:
        "İkizkenar üçgenin tepe açısı ile taban açıları arasında bir bağ verilir ve açılar sorulur. Eşit kenarların karşısındaki iki taban açısı eşittir; tepe açısı eşit kenarların arasındaki açıdır.",
      yontem: [
        "Taban açılarının her birine x de.",
        "Tepe açısını verilen bağa göre x cinsinden yaz.",
        "Üç açıyı toplayıp 180°'ye eşitle.",
        "Hangi açının tepe, hangilerinin taban açısı olduğunu karıştırma.",
      ],
      celdiriciler: [
        { hata: "Bağı ters kurmak: taban açısını tepe açısının 2 katı almak", uretir: "36°, 72°, 72°" },
        { hata: "Üçgeni eşkenar saymak", uretir: "60°, 60°, 60°" },
        { hata: "Yalnız bir taban açısı sayıp x + 2x = 180° yazmak", uretir: "60° ve 120°" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "Bir ikizkenar üçgende tepe açısının ölçüsü, bir taban açısının ölçüsünün 2 katıdır. Bu üçgenin açılarını bulunuz.",
        cevap: "Taban açıları x, tepe açısı 2x: x + x + 2x = 180° ⇒ x = 45° ⇒ açılar 45°, 45° ve 90°",
      },
    },
    {
      id: "aci9-05-dis-acilar-toplami",
      ad: "Dış açılar toplamı",
      aciklama:
        "Üç dış açı bir oranla ya da ikisi sayı olarak verilir. Her köşeden bir dış açı alındığında toplam 360°'dir. İç açı istenirse dış açı 180°'den çıkarılır.",
      yontem: [
        "Dış açıları oran sabitiyle yaz: 3k, 4k, 5k.",
        "Toplamı 360°'ye eşitle ve k'yi bul.",
        "Dış açıları hesapla.",
        "İç açı için her dış açıyı 180°'den çıkar; büyük dış açının komşusu küçük iç açıdır.",
      ],
      celdiriciler: [
        { hata: "Dış açılar toplamını 180° almak (k = 15°)", uretir: "105°" },
        { hata: "En küçük dış açının komşusunu en küçük iç açı sanmak", uretir: "90°" },
        { hata: "3k, 4k, 5k'yi iç açı sayıp toplamı 180° almak", uretir: "45°" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "Bir üçgenin dış açılarının ölçüleri 3, 4 ve 5 ile orantılıdır. Bu üçgenin en küçük iç açısı kaç derecedir?",
        cevap: "12k = 360° ⇒ k = 30°. Dış açılar 90°, 120°, 150°; iç açılar 90°, 60°, 30° ⇒ en küçük iç açı 30°",
      },
    },
    {
      id: "aci9-06-aciortaylar",
      ad: "İki iç açıortayın oluşturduğu açı",
      aciklama:
        "ABC üçgeninde B ve C açılarının açıortayları bir I noktasında kesişir; A açısı verilir ve BIC açısı sorulur. B ile C'nin yarılarının toplamı (180° − A) ⁄ 2 olduğundan BIC açısı 90° + A ⁄ 2 çıkar.",
      yontem: [
        "B + C toplamını bul: 180° − A.",
        "Açıortaylar bu açıları yarıya böler: yarıların toplamı (180° − A) ⁄ 2.",
        "BIC üçgeninde kalan açı: 180° − (yarıların toplamı).",
        "Kısa yol: BIC = 90° + A ⁄ 2.",
      ],
      celdiriciler: [
        { hata: "Yarıya bölmeyi unutup 180° − A yazmak", uretir: "110°" },
        { hata: "Yalnız yarıların toplamını yazmak", uretir: "55°" },
        { hata: "A'yı yarıya bölmeden 90° + A hesaplamak", uretir: "160°" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "ABC üçgeninde A açısı 70°'dir. B ve C açılarının açıortayları I noktasında kesiştiğine göre BIC açısı kaç derecedir?",
        cevap: "B + C = 110°, yarılarının toplamı 55° ⇒ BIC = 180° − 55° = 125° (90° + 70° ⁄ 2)",
      },
    },
    {
      id: "aci9-07-ikizkenar-iki-durum",
      ad: "Bir açısı verilen ikizkenar üçgende iki durum",
      aciklama:
        "İkizkenar üçgenin yalnız bir açısı verilir ve bu açının tepe açısı mı taban açısı mı olduğu söylenmez. İki durum ayrı ayrı incelenir; verilen açı 90°'den küçükse iki farklı üçgen çıkar.",
      yontem: [
        "Birinci durum: verilen açı tepe açısıdır; taban açıları (180° − açı) ⁄ 2 olur.",
        "İkinci durum: verilen açı taban açısıdır; diğer taban açısı ona eşit, tepe açısı 180° − 2⋅açı olur.",
        "İki durumda da açıların pozitif olduğunu kontrol et.",
        "Geçerli bütün durumları yaz.",
      ],
      celdiriciler: [
        { hata: "Verilen açıyı yalnız tepe açısı saymak", uretir: "Yalnız 70° ve 70°" },
        { hata: "Verilen açıyı yalnız taban açısı saymak", uretir: "Yalnız 40° ve 100°" },
        { hata: "Tepe açısı durumunda 2'ye bölmeyi unutmak", uretir: "140° ve 140°" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      ornek: {
        soru: "Bir ikizkenar üçgenin iç açılarından biri 40°'dir. Diğer iki açı kaçar derece olabilir?",
        cevap: "40° tepe açısıysa diğerleri 70° ve 70°; 40° taban açısıysa diğerleri 40° ve 100° olur",
      },
    },
  ],
};

export default kb;
