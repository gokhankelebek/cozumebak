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
        "İki açı ve bu açılardan birinin karşısındaki kenar verilir; diğer açının karşısındaki kenar sorulur. $\\frac{a}{\\sin A} = \\frac{b}{\\sin B}$ eşitliği kurulur.",
      yontem: [
        "Her kenarı karşısındaki açıyla eşle: $a$ kenarı $A$ açısının karşısındadır.",
        "$\\frac{a}{\\sin A} = \\frac{b}{\\sin B}$ yaz.",
        "Sinüs değerlerini yerine koy.",
        "İçler–dışlar çarpımıyla bilinmeyen kenarı bul.",
      ],
      celdiriciler: [
        { hata: "Kenarı yanlış açıyla eşlemek ($\\frac{a}{\\sin B}$)", uretir: "$\\frac{6}{\\sqrt{2}} = 3\\sqrt{2}$" },
        { hata: "Sinüs yerine açı ölçülerini oranlamak ($\\frac{6}{30} = \\frac{b}{45}$)", uretir: "9" },
        { hata: "$\\sin 45^\\circ$ değerini $\\frac{1}{2}$ almak", uretir: "6" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "$ABC$ üçgeninde $m(A) = 30^\\circ$, $m(B) = 45^\\circ$ ve $a = 6$ cm'dir. $b$ kaç cm'dir?",
        cevap: "$\\frac{6}{\\sin 30^\\circ} = \\frac{b}{\\sin 45^\\circ} \\Rightarrow \\frac{6}{\\frac{1}{2}} = \\frac{b}{\\frac{\\sqrt{2}}{2}} \\Rightarrow b = 12 \\cdot \\frac{\\sqrt{2}}{2} = 6\\sqrt{2}$ cm",
      },
    },
    {
      id: "sincos10-02-sinus-aci",
      ad: "Sinüs teoremiyle açı bulma",
      aciklama:
        "İki kenar ve bunlardan birinin karşısındaki açı verilir; diğer kenarın karşısındaki açı sorulur. Sinüs değeri bulunduktan sonra açının dar mı geniş mi olabileceği iç açılar toplamıyla kontrol edilir.",
      yontem: [
        "$\\frac{a}{\\sin A} = \\frac{b}{\\sin B}$ eşitliğini kur.",
        "$\\sin B$ değerini yalnız bırak ve hesapla.",
        "Bu sinüse sahip dar ve geniş açıyı yaz ($30^\\circ$ ve $150^\\circ$ gibi).",
        "Bilinen açıyla toplamı $180^\\circ$'yi aşan seçeneği ele.",
      ],
      celdiriciler: [
        { hata: "Geniş açı seçeneğini kontrol etmeden yazmak", uretir: "$150^\\circ$ ($60^\\circ + 150^\\circ > 180^\\circ$ olduğundan olamaz)" },
        { hata: "$\\sin B = \\frac{1}{2}$ için $60^\\circ$ demek", uretir: "$60^\\circ$" },
        { hata: "Oranı ters kurup $\\sin B$'yi 1'den büyük bulmak", uretir: "Çözüm yok sonucuna varmak" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "$ABC$ üçgeninde $a = 6$ cm, $b = 2\\sqrt{3}$ cm ve $m(A) = 60^\\circ$'dir. $m(B)$ kaç derecedir?",
        cevap: "$\\frac{6}{\\sin 60^\\circ} = \\frac{2\\sqrt{3}}{\\sin B} \\Rightarrow \\sin B = \\frac{2\\sqrt{3} \\cdot \\frac{\\sqrt{3}}{2}}{6} = \\frac{3}{6} = \\frac{1}{2} \\Rightarrow B = 30^\\circ$ ($150^\\circ$ olamaz: $60^\\circ + 150^\\circ > 180^\\circ$)",
      },
    },
    {
      id: "sincos10-03-kosinus-kenar",
      ad: "Kosinüs teoremiyle kenar bulma",
      aciklama:
        "İki kenar ve bu kenarların arasındaki açı verilir; açının karşısındaki kenar sorulur. $a^2 = b^2 + c^2 - 2bc \\cdot \\cos A$ yazılır ve en sonda karekök alınır.",
      yontem: [
        "Verilen açının iki kenarın arasında olduğunu doğrula.",
        "$a^2 = b^2 + c^2 - 2bc \\cdot \\cos A$ formülünde yerine koy.",
        "Çarpımı hesapla ve kareler toplamından çıkar.",
        "Karekök alarak kenarı bul.",
      ],
      celdiriciler: [
        { hata: "Karekök almayı unutmak", uretir: "49" },
        { hata: "$-2bc \\cdot \\cos A$ terimini atlayıp Pisagor uygulamak", uretir: "$\\sqrt{73}$" },
        { hata: "Çarpımda 2'yi unutmak ($bc \\cdot \\cos A$)", uretir: "$\\sqrt{61}$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "$ABC$ üçgeninde $b = 3$ cm, $c = 8$ cm ve $m(A) = 60^\\circ$'dir. $a$ kaç cm'dir?",
        cevap: "$a^2 = 3^2 + 8^2 - 2 \\cdot 3 \\cdot 8 \\cdot \\cos 60^\\circ = 9 + 64 - 24 = 49 \\Rightarrow a = 7$ cm",
      },
    },
    {
      id: "sincos10-04-kosinus-genis-aci",
      ad: "Geniş açıda kosinüs teoremi",
      aciklama:
        "Aradaki açı geniştir ($120^\\circ$, $135^\\circ$, $150^\\circ$). Kosinüs negatif olduğundan $-2bc \\cdot \\cos A$ terimi artıya döner ve karşı kenar, dik üçgendeki hipotenüsten de uzun çıkar.",
      yontem: [
        "Geniş açının kosinüsünü yaz: $\\cos 120^\\circ = -\\frac{1}{2}$.",
        "Formülde yerine koy; eksi ile eksinin artı yaptığına dikkat et.",
        "Terimleri topla.",
        "Karekök al.",
      ],
      celdiriciler: [
        { hata: "$\\cos 120^\\circ$ değerini $+\\frac{1}{2}$ almak", uretir: "$\\sqrt{136 - 60} = \\sqrt{76} = 2\\sqrt{19}$" },
        { hata: "$2bc$ çarpımında 2'yi unutmak", uretir: "$\\sqrt{166}$" },
        { hata: "Karekök almayı unutmak", uretir: "196" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "$ABC$ üçgeninde $b = 6$ cm, $c = 10$ cm ve $m(A) = 120^\\circ$'dir. $a$ kaç cm'dir?",
        cevap: "$a^2 = 6^2 + 10^2 - 2 \\cdot 6 \\cdot 10 \\cdot \\left(-\\frac{1}{2}\\right) = 36 + 100 + 60 = 196 \\Rightarrow a = 14$ cm",
      },
    },
    {
      id: "sincos10-05-uc-kenardan-aci",
      ad: "Üç kenardan açı bulma",
      aciklama:
        "Üç kenar verilir, bir açı sorulur. Kosinüs teoremi açıya göre düzenlenir: $\\cos A = \\frac{b^2 + c^2 - a^2}{2bc}$. Sonuç negatif çıkarsa açı geniştir.",
      yontem: [
        "Sorulan açının karşısındaki kenarı belirle; formülde çıkarılan kenar odur.",
        "$\\cos A = \\frac{b^2 + c^2 - a^2}{2bc}$ yaz.",
        "Pay ve paydayı hesapla, sadeleştir.",
        "Kosinüs değerinden açıyı bul.",
      ],
      celdiriciler: [
        { hata: "Yanlış kenarı çıkarmak (karşı kenar yerine komşu kenar)", uretir: "Özel açı vermeyen bir kosinüs değeri" },
        { hata: "Paydada 2'yi unutmak", uretir: "$\\cos A = 1 \\Rightarrow A = 0^\\circ$ (anlamsız)" },
        { hata: "$\\cos A = \\frac{1}{2}$ için $30^\\circ$ demek", uretir: "$30^\\circ$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "Kenarları $a = 7$ cm, $b = 8$ cm ve $c = 5$ cm olan $ABC$ üçgeninde $m(A)$ kaç derecedir?",
        cevap: "$\\cos A = \\frac{8^2 + 5^2 - 7^2}{2 \\cdot 8 \\cdot 5} = \\frac{64 + 25 - 49}{80} = \\frac{40}{80} = \\frac{1}{2} \\Rightarrow A = 60^\\circ$",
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
        { hata: "Sinüs oranını ters kurmak", uretir: "$\\sin B = \\frac{1}{3}$" },
        { hata: "$\\sin 30^\\circ$ değerini $\\frac{\\sqrt{3}}{2}$ almak", uretir: "$\\sin B = \\frac{3\\sqrt{3}}{4}$ (1'den büyük)" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      ornek: {
        soru: "$ABC$ üçgeninde $a = 4$ cm, $b = 6$ cm ve $m(A) = 30^\\circ$'dir. $\\sin B$ kaçtır?",
        cevap: "$a$ ile $A$ bir kenar–karşı açı çiftidir $\\Rightarrow$ sinüs teoremi: $\\frac{4}{\\sin 30^\\circ} = \\frac{6}{\\sin B} \\Rightarrow \\sin B = \\frac{6 \\cdot \\frac{1}{2}}{4} = \\frac{3}{4}$",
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
        { hata: "Açıyı $90^\\circ$ sayıp Pisagor uygulamak", uretir: "$\\sqrt{89}$ km" },
        { hata: "Karekök almayı unutmak", uretir: "49 km" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "Aynı limandan ayrılan iki tekne, aralarında $60^\\circ$'lik açı bulunan doğrultularda 5 km ve 8 km yol alıyor. Tekneler arasındaki uzaklık kaç km'dir?",
        cevap: "$d^2 = 5^2 + 8^2 - 2 \\cdot 5 \\cdot 8 \\cdot \\cos 60^\\circ = 25 + 64 - 40 = 49 \\Rightarrow d = 7$ km",
      },
    },
  ],
};

export default kb;
