import type { TopicSoruTipleri } from "./types";

// SİNÜS VE KOSİNÜS TEOREMLERİ (10. sınıf · Geometrik Şekiller). Kenar–açı
// adlandırması, sinüs teoremiyle kenar ve açı, kosinüs teoremiyle kenar ve açı,
// hangi teoremin seçileceği. Arketipler MEB programındaki öğrenme
// çıktılarından ve okul sınavlarının alışılmış soru kalıplarından çıkarıldı
// (ÖSYM kataloğundan değil). Ordered easy→hard. Every örnek is hand-verified.
const kb: TopicSoruTipleri = {
  slug: "sinus-kosinus-teoremi-10",
  durum: "taslak",
  tipler: [
    {
      id: "sincos10-01-sinus-kenar",
      ad: "Sinüs teoremiyle kenar bulma",
      aciklama:
        "İki açı ve bu açılardan birinin karşısındaki kenar verilir; diğer açının karşısındaki kenar sorulur. a ⁄ sin A = b ⁄ sin B eşitliği kurulur.",
      yontem: [
        "Her kenarı karşısındaki açıyla eşle: a kenarı A açısının karşısındadır.",
        "a ⁄ sin A = b ⁄ sin B yaz.",
        "Sinüs değerlerini yerine koy.",
        "İçler–dışlar çarpımıyla bilinmeyen kenarı bul.",
      ],
      celdiriciler: [
        { hata: "Kenarı yanlış açıyla eşlemek (a ⁄ sin B)", uretir: "6 ⁄ √2 = 3√2" },
        { hata: "Sinüs yerine açı ölçülerini oranlamak (6 ⁄ 30 = b ⁄ 45)", uretir: "9" },
        { hata: "sin 45° değerini 1⁄2 almak", uretir: "6" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "ABC üçgeninde m(A) = 30°, m(B) = 45° ve a = 6 cm'dir. b kaç cm'dir?",
        cevap: "6 ⁄ sin 30° = b ⁄ sin 45° ⇒ 6 ⁄ (1⁄2) = b ⁄ (√2⁄2) ⇒ b = 12⋅(√2⁄2) = 6√2 cm",
      },
    },
    {
      id: "sincos10-02-sinus-aci",
      ad: "Sinüs teoremiyle açı bulma",
      aciklama:
        "İki kenar ve bunlardan birinin karşısındaki açı verilir; diğer kenarın karşısındaki açı sorulur. Sinüs değeri bulunduktan sonra açının dar mı geniş mi olabileceği iç açılar toplamıyla kontrol edilir.",
      yontem: [
        "a ⁄ sin A = b ⁄ sin B eşitliğini kur.",
        "sin B değerini yalnız bırak ve hesapla.",
        "Bu sinüse sahip dar ve geniş açıyı yaz (30° ve 150° gibi).",
        "Bilinen açıyla toplamı 180°'yi aşan seçeneği ele.",
      ],
      celdiriciler: [
        { hata: "Geniş açı seçeneğini kontrol etmeden yazmak", uretir: "150° (60° + 150° > 180° olduğundan olamaz)" },
        { hata: "sin B = 1⁄2 için 60° demek", uretir: "60°" },
        { hata: "Oranı ters kurup sin B'yi 1'den büyük bulmak", uretir: "Çözüm yok sonucuna varmak" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "ABC üçgeninde a = 6 cm, b = 2√3 cm ve m(A) = 60°'dir. m(B) kaç derecedir?",
        cevap: "6 ⁄ sin 60° = 2√3 ⁄ sin B ⇒ sin B = 2√3⋅(√3⁄2) ⁄ 6 = 3 ⁄ 6 = 1⁄2 ⇒ B = 30° (150° olamaz: 60° + 150° > 180°)",
      },
    },
    {
      id: "sincos10-03-kosinus-kenar",
      ad: "Kosinüs teoremiyle kenar bulma",
      aciklama:
        "İki kenar ve bu kenarların arasındaki açı verilir; açının karşısındaki kenar sorulur. a² = b² + c² − 2bc⋅cos A yazılır ve en sonda karekök alınır.",
      yontem: [
        "Verilen açının iki kenarın arasında olduğunu doğrula.",
        "a² = b² + c² − 2bc⋅cos A formülünde yerine koy.",
        "Çarpımı hesapla ve kareler toplamından çıkar.",
        "Karekök alarak kenarı bul.",
      ],
      celdiriciler: [
        { hata: "Karekök almayı unutmak", uretir: "49" },
        { hata: "−2bc⋅cos A terimini atlayıp Pisagor uygulamak", uretir: "√73" },
        { hata: "Çarpımda 2'yi unutmak (bc⋅cos A)", uretir: "√61" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "ABC üçgeninde b = 3 cm, c = 8 cm ve m(A) = 60°'dir. a kaç cm'dir?",
        cevap: "a² = 3² + 8² − 2⋅3⋅8⋅cos 60° = 9 + 64 − 24 = 49 ⇒ a = 7 cm",
      },
    },
    {
      id: "sincos10-04-kosinus-genis-aci",
      ad: "Geniş açıda kosinüs teoremi",
      aciklama:
        "Aradaki açı geniştir (120°, 135°, 150°). Kosinüs negatif olduğundan −2bc⋅cos A terimi artıya döner ve karşı kenar, dik üçgendeki hipotenüsten de uzun çıkar.",
      yontem: [
        "Geniş açının kosinüsünü yaz: cos 120° = −1⁄2.",
        "Formülde yerine koy; eksi ile eksinin artı yaptığına dikkat et.",
        "Terimleri topla.",
        "Karekök al.",
      ],
      celdiriciler: [
        { hata: "cos 120° değerini +1⁄2 almak", uretir: "√(136 − 60) = √76 = 2√19" },
        { hata: "2bc çarpımında 2'yi unutmak", uretir: "√166" },
        { hata: "Karekök almayı unutmak", uretir: "196" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "ABC üçgeninde b = 6 cm, c = 10 cm ve m(A) = 120°'dir. a kaç cm'dir?",
        cevap: "a² = 6² + 10² − 2⋅6⋅10⋅(−1⁄2) = 36 + 100 + 60 = 196 ⇒ a = 14 cm",
      },
    },
    {
      id: "sincos10-05-uc-kenardan-aci",
      ad: "Üç kenardan açı bulma",
      aciklama:
        "Üç kenar verilir, bir açı sorulur. Kosinüs teoremi açıya göre düzenlenir: cos A = (b² + c² − a²) ⁄ (2bc). Sonuç negatif çıkarsa açı geniştir.",
      yontem: [
        "Sorulan açının karşısındaki kenarı belirle; formülde çıkarılan kenar odur.",
        "cos A = (b² + c² − a²) ⁄ (2bc) yaz.",
        "Pay ve paydayı hesapla, sadeleştir.",
        "Kosinüs değerinden açıyı bul.",
      ],
      celdiriciler: [
        { hata: "Yanlış kenarı çıkarmak (karşı kenar yerine komşu kenar)", uretir: "Özel açı vermeyen bir kosinüs değeri" },
        { hata: "Paydada 2'yi unutmak", uretir: "cos A = 1 ⇒ A = 0° (anlamsız)" },
        { hata: "cos A = 1⁄2 için 30° demek", uretir: "30°" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "Kenarları a = 7 cm, b = 8 cm ve c = 5 cm olan ABC üçgeninde m(A) kaç derecedir?",
        cevap: "cos A = (8² + 5² − 7²) ⁄ (2⋅8⋅5) = (64 + 25 − 49) ⁄ 80 = 40 ⁄ 80 = 1⁄2 ⇒ A = 60°",
      },
    },
    {
      id: "sincos10-06-hangi-teorem",
      ad: "Hangi teorem? (verilenlere göre seçim)",
      aciklama:
        "Soru teoremi söylemez; seçimi verilenler belirler. Bir kenar ile karşısındaki açı çift olarak biliniyorsa sinüs teoremi, iki kenar ile aralarındaki açı ya da üç kenar biliniyorsa kosinüs teoremi kullanılır.",
      yontem: [
        "Verilenleri listele: hangi kenarlar, hangi açılar?",
        "Bir kenar–karşı açı çifti var mı diye bak; varsa sinüs teoremi.",
        "İki kenar ve aradaki açı ya da üç kenar varsa kosinüs teoremi.",
        "Seçtiğin teoremi kur ve çöz.",
      ],
      celdiriciler: [
        { hata: "Açı iki kenarın arasında değilken kosinüs teoremini kurmak", uretir: "İki bilinmeyenli, çözülemeyen denklem" },
        { hata: "Sinüs oranını ters kurmak", uretir: "sin B = 1⁄3" },
        { hata: "sin 30° değerini √3⁄2 almak", uretir: "sin B = 3√3 ⁄ 4 (1'den büyük)" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      ornek: {
        soru: "ABC üçgeninde a = 4 cm, b = 6 cm ve m(A) = 30°'dir. sin B kaçtır?",
        cevap: "a ile A bir kenar–karşı açı çiftidir ⇒ sinüs teoremi: 4 ⁄ sin 30° = 6 ⁄ sin B ⇒ sin B = 6⋅(1⁄2) ⁄ 4 = 3⁄4",
      },
    },
    {
      id: "sincos10-07-uygulama",
      ad: "Uzaklık problemleri (günlük yaşam)",
      aciklama:
        "Aynı noktadan ayrılan iki araç, bir gölün iki yakası ya da üçgen biçimli bir arsa gibi bir durum verilir. Şekil üçgene çevrilir; çoğu zaman iki kenar ve aradaki açı bilindiği için kosinüs teoremi uygulanır.",
      yontem: [
        "Durumu üçgen olarak çiz; bilinen uzunlukları ve açıyı yerleştir.",
        "İstenen uzaklığın hangi açının karşısında olduğunu belirle.",
        "Kosinüs teoremini kur.",
        "Karekök al ve birimi yaz.",
      ],
      celdiriciler: [
        { hata: "Yolları toplamak", uretir: "13 km" },
        { hata: "Açıyı 90° sayıp Pisagor uygulamak", uretir: "√89 km" },
        { hata: "Karekök almayı unutmak", uretir: "49 km" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "Aynı limandan ayrılan iki tekne, aralarında 60°'lik açı bulunan doğrultularda 5 km ve 8 km yol alıyor. Tekneler arasındaki uzaklık kaç km'dir?",
        cevap: "d² = 5² + 8² − 2⋅5⋅8⋅cos 60° = 25 + 64 − 40 = 49 ⇒ d = 7 km",
      },
    },
  ],
};

export default kb;
