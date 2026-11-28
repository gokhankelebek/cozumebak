import type { TopicSoruTipleri } from "./types";

// ÜÇGENDE ALAN (10. sınıf · Geometrik Şekiller). Taban–yükseklik formülü, iki
// kenar ve aradaki açının sinüsü, dik ve eşkenar üçgende alan, alandan
// bilinmeyen bulma ve alan oranları. Arketipler MEB programındaki öğrenme
// çıktılarından ve okul sınavlarının alışılmış soru kalıplarından çıkarıldı
// (ÖSYM kataloğundan değil). Ordered easy→hard. Every örnek is hand-verified.
const kb: TopicSoruTipleri = {
  slug: "ucgende-alan-10",
  durum: "taslak",
  tipler: [
    {
      id: "alan10-01-taban-yukseklik",
      ad: "Taban–yükseklik formülü",
      aciklama:
        "Bir kenar ve o kenara ait yükseklik verilir. Alan = taban ⋅ yükseklik ⁄ 2. Geniş açılı üçgende yükseklik üçgenin dışına düşebilir; formül değişmez.",
      yontem: [
        "Tabanı seç ve o tabana ait yüksekliği bul.",
        "Yüksekliğin tabana dik olduğunu doğrula.",
        "Taban ile yüksekliği çarp.",
        "İkiye böl ve birimi kare olarak yaz.",
      ],
      celdiriciler: [
        { hata: "İkiye bölmeyi unutmak", uretir: "84" },
        { hata: "Yükseklik yerine başka bir kenarı kullanmak", uretir: "Verilen kenarların çarpımının yarısı" },
        { hata: "Taban ile yüksekliği toplamak", uretir: "19 ya da 9,5" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "Bir kenarı 12 cm ve bu kenara ait yüksekliği 7 cm olan üçgenin alanı kaç cm²'dir?",
        cevap: "Alan = 12⋅7 ⁄ 2 = 42 cm²",
      },
    },
    {
      id: "alan10-02-sinus-alan",
      ad: "İki kenar ve aradaki açıyla alan",
      aciklama:
        "İki kenar ve bu kenarların arasındaki açı verilir: Alan = 1⁄2⋅a⋅b⋅sin C. Açı geniş olabilir; sin 150° = sin 30° = 1⁄2 ve sin 120° = sin 60° = √3⁄2 değerleri kullanılır.",
      yontem: [
        "Verilen açının iki kenarın arasında olduğunu doğrula.",
        "Açının sinüsünü yaz; geniş açıda bütünlerinin sinüsünü al.",
        "1⁄2⋅a⋅b⋅sin C formülünde yerine koy.",
        "Çarpımı sadeleştir.",
      ],
      celdiriciler: [
        { hata: "Baştaki 1⁄2 çarpanını unutmak", uretir: "24" },
        { hata: "sin 150° değerini negatif almak", uretir: "−12 (alan negatif olamaz)" },
        { hata: "sin 150° yerine √3⁄2 kullanmak", uretir: "12√3" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      kombinasyon: ["dik-ucgen-trigonometri-10"],
      ornek: {
        soru: "İki kenarı 6 cm ve 8 cm, bu kenarlar arasındaki açısı 150° olan üçgenin alanı kaç cm²'dir?",
        cevap: "sin 150° = 1⁄2 ⇒ Alan = 1⁄2⋅6⋅8⋅1⁄2 = 12 cm²",
      },
    },
    {
      id: "alan10-03-dik-ucgen",
      ad: "Dik üçgende alan",
      aciklama:
        "Dik üçgende dik kenarlar birbirinin yüksekliğidir: Alan = dik kenarların çarpımı ⁄ 2. Soru çoğu zaman hipotenüs ile bir dik kenarı verir; önce diğer dik kenar bulunur.",
      yontem: [
        "Eksik dik kenarı Pisagor bağıntısıyla bul.",
        "İki dik kenarı çarp.",
        "İkiye böl.",
        "Hipotenüsü alan hesabında kullanmadığını kontrol et.",
      ],
      celdiriciler: [
        { hata: "Hipotenüs ile dik kenarı çarpmak", uretir: "13⋅5 ⁄ 2 = 32,5" },
        { hata: "İkiye bölmeyi unutmak", uretir: "60" },
        { hata: "Pisagor'da çıkarmak yerine toplamak", uretir: "√194 ile bulunan köklü alan" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "Hipotenüsü 13 cm ve bir dik kenarı 5 cm olan dik üçgenin alanı kaç cm²'dir?",
        cevap: "Diğer dik kenar: √(13² − 5²) = 12 cm ⇒ Alan = 5⋅12 ⁄ 2 = 30 cm²",
      },
    },
    {
      id: "alan10-04-eskenar",
      ad: "Eşkenar üçgende alan",
      aciklama:
        "Bir kenarı a olan eşkenar üçgenin alanı a²√3 ⁄ 4'tür. Soru kenarı doğrudan ya da çevre üzerinden verir; tersine, alan verilip kenar da sorulabilir.",
      yontem: [
        "Çevre verildiyse 3'e bölerek kenarı bul.",
        "Kenarın karesini al.",
        "√3 ⁄ 4 ile çarp.",
        "Tersine soruda a² = 4⋅Alan ⁄ √3 yazıp kök al.",
      ],
      celdiriciler: [
        { hata: "Çevreyi kenar olarak kullanmak", uretir: "18²√3 ⁄ 4 = 81√3" },
        { hata: "Formülde kare almayı unutmak (a√3 ⁄ 4)", uretir: "3√3 ⁄ 2" },
        { hata: "4 yerine 2'ye bölmek", uretir: "18√3" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "Çevresi 18 cm olan eşkenar üçgenin alanı kaç cm²'dir?",
        cevap: "Kenar: 18 ⁄ 3 = 6 cm ⇒ Alan = 6²⋅√3 ⁄ 4 = 9√3 cm²",
      },
    },
    {
      id: "alan10-05-alandan-bilinmeyen",
      ad: "Alan verilince bilinmeyeni bulma",
      aciklama:
        "Alan ve formüldeki büyüklüklerden biri eksik olarak verilir; yükseklik, kenar ya da açı sorulur. Uygun alan formülü yazılır ve denklem çözülür.",
      yontem: [
        "Verilenlere uyan formülü seç (taban–yükseklik ya da sinüslü formül).",
        "Bilinenleri yerine koy.",
        "Bilinmeyeni yalnız bırak.",
        "Açı soruluyorsa sinüs değerinden açıyı bul; dar ya da geniş olduğuna sorudan karar ver.",
      ],
      celdiriciler: [
        { hata: "1⁄2 çarpanını unutmak", uretir: "sin C = 1⁄4 (özel açı çıkmaz)" },
        { hata: "sin C = 1⁄2 için 60° demek", uretir: "60°" },
        { hata: "Dar açı koşulunu atlayıp 150° yazmak", uretir: "150°" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "İki kenarı 6 cm ve 10 cm olan bir üçgenin alanı 15 cm²'dir. Bu iki kenar arasındaki dar açı kaç derecedir?",
        cevap: "1⁄2⋅6⋅10⋅sin C = 15 ⇒ 30⋅sin C = 15 ⇒ sin C = 1⁄2 ⇒ C = 30°",
      },
    },
    {
      id: "alan10-06-ayni-yukseklik",
      ad: "Aynı yükseklikli üçgenlerde alan oranı",
      aciklama:
        "Bir köşeden karşı kenara çizilen doğru parçası üçgeni ikiye böler. İki üçgenin yüksekliği ortaktır; alanları tabanlarıyla orantılıdır: A(ABD) ⁄ A(ADC) = |BD| ⁄ |DC|.",
      yontem: [
        "Ortak köşeyi ve aynı doğru üzerindeki tabanları belirle.",
        "Alan oranını taban oranı olarak yaz.",
        "Bilinen alandan bir birimin alanını bul.",
        "İstenen alanı ya da toplam alanı hesapla.",
      ],
      celdiriciler: [
        { hata: "Oranı ters kurmak", uretir: "A(ADC) = 8" },
        { hata: "Alan oranını tabanların karesi oranında almak", uretir: "A(ADC) = 27" },
        { hata: "Toplam alan sorulurken yalnız bir parçayı yazmak", uretir: "18" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "ABC üçgeninde D noktası [BC] üzerindedir. |BD| = 4 cm, |DC| = 6 cm ve A(ABD) = 12 cm² ise A(ABC) kaç cm²'dir?",
        cevap: "A(ABD) ⁄ A(ADC) = 4 ⁄ 6 ⇒ A(ADC) = 18 cm² ⇒ A(ABC) = 12 + 18 = 30 cm²",
      },
    },
    {
      id: "alan10-07-kenarortay-alan",
      ad: "Kenarortay ve ağırlık merkeziyle alan",
      aciklama:
        "Bir kenarortay üçgeni alanları eşit iki üçgene böler. Üç kenarortay birlikte üçgeni alanları eşit altı küçük üçgene ayırır; ağırlık merkezini köşelere birleştiren doğru parçaları ise üç eşit alan oluşturur.",
      yontem: [
        "Kenarortayın tabanı iki eş parçaya böldüğünü yaz.",
        "Aynı yükseklik ve eş tabandan alanların eşit olduğunu çıkar.",
        "G ağırlık merkezi ise A(GAB) = A(GBC) = A(GCA) = A(ABC) ⁄ 3 yaz.",
        "İstenen bölgeyi bu eş parçalar cinsinden say.",
      ],
      celdiriciler: [
        { hata: "Üçe bölmek yerine ikiye bölmek", uretir: "24" },
        { hata: "Altıya bölüp bırakmak", uretir: "8" },
        { hata: "2 : 1 uzunluk oranını alana uygulamak", uretir: "32" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      kombinasyon: ["ucgende-yardimci-elemanlar-10"],
      ornek: {
        soru: "Alanı 48 cm² olan ABC üçgeninde G ağırlık merkezidir. A(GBC) kaç cm²'dir?",
        cevap: "Ağırlık merkezi köşelerle birleştirildiğinde üç eşit alan oluşur ⇒ A(GBC) = 48 ⁄ 3 = 16 cm²",
      },
    },
  ],
};

export default kb;
