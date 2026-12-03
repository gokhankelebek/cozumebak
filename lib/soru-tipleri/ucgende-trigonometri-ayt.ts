import type { TopicSoruTipleri } from "./types";

// Üçgende Trigonometri (AYT · Trigonometri). Teacher's catalogue of how ÖSYM asks
// this topic. Ordered easy→hard. Every örnek is hand-verified; celdiriciler map
// each classic wrong answer to the exact mistake that produces it.
const kb: TopicSoruTipleri = {
  slug: "ucgende-trigonometri-ayt",
  durum: "verified", // → "verified" after teacher sign-off
  tipler: [
    {
      id: "ucgende-trig-01-sinus-teoremi",
      ad: "Sinüs teoremi (kenar/açı bulma, çevrel çember yarıçapı)",
      aciklama:
        "Bir kenar ile KARŞI açısı verilir; başka bir kenar, bir açı ya da çevrel çemberin yarıçapı istenir. $\\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C} = 2R$ oranı kurulur. Konunun ısınma sorusu; oranın $R$ değil $2R$ olduğu bu tipin can damarı.",
      yontem: [
        "Kenarları karşı açılarıyla eşleştir: $a \\leftrightarrow A$, $b \\leftrightarrow B$, $c \\leftrightarrow C$.",
        "Bilinen kenar–açı çiftiyle oranı yaz: $\\frac{a}{\\sin A} = \\frac{b}{\\sin B} = 2R$.",
        "İçler-dışlar çarpımıyla istenen kenarı veya sinüs değerini çek.",
        "$R$ isteniyorsa önce $2R$'yi bul, MUTLAKA ikiye böl; paydada kök kaldıysa rasyonelleştir.",
        "$\\sin B$'den açıya geçerken $180^\\circ - B$ ihtimalini üçgen eşitsizliği/açı toplamıyla ele.",
      ],
      celdiriciler: [
        { hata: "Oranı ters kurmak ($b = a \\cdot \\frac{\\sin A}{\\sin B}$)", uretir: "Doğru cevabın sinüsler oranınca tersi — $4\\sqrt{2}$ yerine $2\\sqrt{2}$ gibi" },
        { hata: "$\\frac{a}{\\sin A}$'yı doğrudan $R$ sanmak (2'yi unutmak)", uretir: "Doğru yarıçapın iki katı" },
        { hata: "Kenarı komşu açıyla eşleştirmek ($a$'yı $B$ ile)", uretir: "Yanlış açı çiftinden gelen ilgisiz kenar" },
        { hata: "$\\sin B = \\frac{\\sqrt{3}}{2}$'den yalnız $60^\\circ$'yi görüp $120^\\circ$ ihtimalini atlamak", uretir: "Geniş açılı üçgende yanlış açı seçimi" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      kombinasyon: ["ucgende-kenar-aci-bagintilari", "cemberde-acilar"],
      ornek: {
        soru: "$ABC$ üçgeninde $A = 30^\\circ$, $B = 45^\\circ$ ve $a = 4$ birim ise $b$ kaç birimdir?",
        cevap: "$b = a \\cdot \\frac{\\sin B}{\\sin A} = 4 \\cdot \\frac{\\frac{\\sqrt{2}}{2}}{\\frac{1}{2}} = \\frac{2\\sqrt{2}}{1/2} = 4\\sqrt{2}$",
      },
    },
    {
      id: "ucgende-trig-02-kosinus-kenar",
      ad: "Kosinüs teoremi ile kenar bulma (SAS)",
      aciklama:
        "İki kenar ve ARALARINDAKİ açı verilir, karşı kenar istenir. $a^2 = b^2 + c^2 - 2bc \\cdot \\cos A$ formülünün düz yönü; ÖSYM'nin en standart üçgen trigonometri kalıbı.",
      yontem: [
        "Verilen açının verilen iki kenarın ARASINDA olduğunu doğrula.",
        "Formülü yaz: $a^2 = b^2 + c^2 - 2bc \\cdot \\cos A$.",
        "Kosinüs değerini koy, işaret ve 2 çarpanına dikkat ederek hesapla.",
        "Kök alırken tam kare çıkmasını bekle — çıkmıyorsa aritmetiği kontrol et.",
      ],
      celdiriciler: [
        { hata: "$-2bc \\cdot \\cos A$ terimini + almak", uretir: "$a^2 = 73 + 24 = 97$ gibi şişkin kenar karesi" },
        { hata: "$2bc$'deki 2 çarpanını unutmak", uretir: "$a^2 = 73 - 12 = 61$ gibi ara değer" },
        { hata: "$\\cos 60^\\circ$ yerine $\\sin 60^\\circ$ kullanmak", uretir: "$a^2 = 73 - 24\\sqrt{3}$ gibi köklü, temiz çıkmayan ifade" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "$ABC$ üçgeninde $b = 3$, $c = 8$ birim ve aralarındaki açı $A = 60^\\circ$ ise $a$ kaç birimdir?",
        cevap: "$a^2 = 9 + 64 - 2 \\cdot 3 \\cdot 8 \\cdot \\frac{1}{2} = 73 - 24 = 49 \\Rightarrow a = 7$",
      },
    },
    {
      id: "ucgende-trig-03-kosinus-aci",
      ad: "Kosinüs teoremi ile açı bulma (üç kenar)",
      aciklama:
        "Üç kenarı verilen üçgende bir açı istenir. Formül açı yalnız kalacak biçimde ters çevrilir: $\\cos A = \\frac{b^2 + c^2 - a^2}{2bc}$. Negatif çıkan kosinüs geniş açı demektir.",
      yontem: [
        "İstenen açının KARŞISINDAKİ kenarı belirle; formülde eksili terim odur.",
        "$\\cos A = \\frac{b^2 + c^2 - a^2}{2bc}$ yaz — payda, açının kollarındaki iki kenarın çarpımının 2 katı.",
        "Kosinüs değerinden açıyı oku; negatifse açı $90^\\circ$'den büyüktür.",
      ],
      celdiriciler: [
        { hata: "$\\cos C = -\\frac{1}{2}$ çıkınca dar açı $60^\\circ$ seçmek", uretir: "$120^\\circ$ yerine $60^\\circ$ — işaretin anlamını atlamak" },
        { hata: "Payda karşı kenarı da kullanmak ($2ab$ yerine $2ac$)", uretir: "Sadeleşmeyen, tabloda olmayan kosinüs değeri" },
        { hata: "Payı $a^2 - b^2 - c^2$ sırasıyla yazmak", uretir: "Doğru kosinüsün işaretçe tersi $\\Rightarrow 180^\\circ -$ açı" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "Kenarları $a = 7$, $b = 8$, $c = 13$ olan üçgende $C$ açısı kaç derecedir?",
        cevap: "$\\cos C = \\frac{49 + 64 - 169}{2 \\cdot 7 \\cdot 8} = \\frac{-56}{112} = -\\frac{1}{2} \\Rightarrow C = 120^\\circ$",
      },
    },
    {
      id: "ucgende-trig-04-trigonometrik-alan",
      ad: "Trigonometrik alan formülü ($\\text{Alan} = \\frac{1}{2} \\cdot b \\cdot c \\cdot \\sin A$)",
      aciklama:
        "İki kenar ve aralarındaki açıdan alan istenir. Açı geniş verilerek $\\sin(180^\\circ - x) = \\sin x$ bilgisi de yoklanır; alan geniş açıda da pozitiftir.",
      yontem: [
        "Açının iki kenarın ARASINDA olduğundan emin ol; değilse önce açıyı taşı.",
        "$\\text{Alan} = \\frac{1}{2} \\cdot b \\cdot c \\cdot \\sin A$ yaz — kosinüs DEĞİL, sinüs.",
        "Geniş açıda $\\sin(180^\\circ - x) = \\sin x$ ile hesapla; alan asla negatif çıkmaz.",
      ],
      celdiriciler: [
        { hata: "$\\frac{1}{2}$ çarpanını unutmak", uretir: "Doğru alanın iki katı — 10 yerine 20" },
        { hata: "sin yerine cos kullanmak", uretir: "Geniş açıda negatif 'alan' — 10 yerine $-10\\sqrt{3}$" },
        { hata: "$\\sin 150^\\circ$'yi $-\\frac{1}{2}$ sanmak", uretir: "Negatif alan; işareti atıp yine 10 yazan öğrenci şans eseri kurtulur" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      kombinasyon: ["ucgende-alan-10", "trigonometrik-fonksiyonlar"],
      ornek: {
        soru: "$ABC$ üçgeninde $b = 8$, $c = 5$ birim ve aralarındaki açı $A = 150^\\circ$ ise alan kaç birimkaredir?",
        cevap: "$\\text{Alan} = \\frac{1}{2} \\cdot 8 \\cdot 5 \\cdot \\sin 150^\\circ = 20 \\cdot \\frac{1}{2} = 10$",
      },
    },
    {
      id: "ucgende-trig-05-ucgen-cesidi",
      ad: "Üçgen çeşidini belirleme (cos işaretinden)",
      aciklama:
        "Üç kenarı verilen üçgenin dar, dik ya da geniş açılı olduğu sorulur. Karar HER ZAMAN en büyük kenarın karşısındaki açıya bakılarak verilir: $b^2 + c^2$ ile $a^2$'yi kıyasla.",
      yontem: [
        "En büyük kenarı belirle; en büyük açı onun karşısındadır.",
        "En büyük kenar $a$ ise $b^2 + c^2$ ile $a^2$'yi karşılaştır.",
        "$b^2 + c^2 > a^2 \\Rightarrow \\cos A > 0 \\Rightarrow$ dar açılı; $=\\ \\Rightarrow$ dik; $<\\ \\Rightarrow$ geniş açılı.",
        "Sayısal açı istenirse $\\cos A = \\frac{b^2 + c^2 - a^2}{2bc}$ ile devam et.",
      ],
      celdiriciler: [
        { hata: "Karşılaştırmayı küçük bir kenarın açısıyla yapmak", uretir: "Dar çıkan yan açıdan üçgene yanlışlıkla 'dar açılı' demek" },
        { hata: "Eşitsizlik yönünü ters okumak ($b^2 + c^2 < a^2$ iken dar demek)", uretir: "Geniş açılı üçgene dar açılı teşhisi" },
        { hata: "Önce üçgen eşitsizliğini kontrol etmemek", uretir: "Var olmayan üçgene çeşit atamak" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "Kenarları 3, 5 ve 7 olan üçgen hangi çeşittir ve en büyük açısı kaç derecedir?",
        cevap: "$\\cos = \\frac{9 + 25 - 49}{2 \\cdot 3 \\cdot 5} = \\frac{-15}{30} = -\\frac{1}{2} \\Rightarrow$ en büyük açı $120^\\circ$, üçgen geniş açılıdır",
      },
    },
    {
      id: "ucgende-trig-06-sinus-kosinus-birlesik",
      ad: "Sinüs + kosinüs teoremi birleşik",
      aciklama:
        "İki kenar ve aralarındaki açı verilir ama çevrel çember yarıçapı ya da başka bir açı istenir: önce kosinüsle eksik kenar bulunur, sonra sinüs teoremine geçilir. Gerçek AYT zorluğu bu zincirdedir.",
      yontem: [
        "Elde kenar–karşı açı çifti yok: önce kosinüs teoremiyle verilen açının karşı kenarını bul.",
        "Artık çift tamam: $\\frac{a}{\\sin A} = 2R$ (veya $= \\frac{b}{\\sin B}$) ile devam et.",
        "$R$ isteniyorsa $2R$'yi ikiye böl; paydadaki kökü rasyonelleştir.",
      ],
      celdiriciler: [
        { hata: "Kenarı bulmadan doğrudan $\\frac{b}{\\sin A}$ gibi eşleşmeyen oran kurmak", uretir: "Kenar–açı çifti uyumsuz, ilgisiz bir $R$" },
        { hata: "$2R$'yi $R$ olarak bırakmak", uretir: "Doğru yarıçapın iki katı — $\\frac{7\\sqrt{3}}{3}$ yerine $\\frac{14\\sqrt{3}}{3}$" },
        { hata: "Kosinüs adımında $-2bc \\cdot \\cos A$ işaret hatası", uretir: "$a$ yanlış $\\Rightarrow$ zincirin tamamı yanlış" },
      ],
      zorluk: "Zor",
      sikCikar: true,
      kombinasyon: ["cemberde-acilar", "trigonometrik-fonksiyonlar"],
      ornek: {
        soru: "$ABC$ üçgeninde $b = 5$, $c = 8$ birim ve aralarındaki açı $A = 60^\\circ$ ise çevrel çemberin yarıçapı $R$ kaç birimdir?",
        cevap: "$a^2 = 25 + 64 - 40 = 49 \\Rightarrow a = 7$; $2R = \\frac{7}{\\sin 60^\\circ} = \\frac{14}{\\sqrt{3}} = \\frac{14\\sqrt{3}}{3} \\Rightarrow R = \\frac{7\\sqrt{3}}{3}$",
      },
    },
    {
      id: "ucgende-trig-07-dortgen-kosegen-alan",
      ad: "Dörtgende köşegenlerle trigonometrik alan",
      aciklama:
        "Köşegen uzunlukları ve aralarındaki açı verilen dışbükey dörtgenin alanı: $\\text{Alan} = \\frac{1}{2} \\cdot d_1 \\cdot d_2 \\cdot \\sin\\theta$. Üçgen alan formülünün dörtgene taşınmış hali; şekil paralelkenar/deltoid olsa da formül aynıdır.",
      yontem: [
        "Köşegenleri ve aralarındaki açıyı belirle: $d_1$, $d_2$, $\\theta$.",
        "$\\text{Alan} = \\frac{1}{2} \\cdot d_1 \\cdot d_2 \\cdot \\sin\\theta$ uygula — kenarlarla değil, KÖŞEGENLERLE.",
        "$\\theta$ yerine $180^\\circ - \\theta$ verilmişse fark etmez: sinüsleri eşittir.",
      ],
      celdiriciler: [
        { hata: "$\\frac{1}{2}$ çarpanını unutmak", uretir: "Doğru alanın iki katı — 12 yerine 24" },
        { hata: "sin yerine cos kullanmak", uretir: "12 yerine $12\\sqrt{3}$ gibi köklü yanlış değer" },
        { hata: "Formülü kenar uzunluklarıyla uygulamak", uretir: "Köşegen yerine kenar çarpımından gelen ilgisiz alan" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      kombinasyon: ["ucgende-alan-10"],
      ornek: {
        soru: "Köşegenleri 8 ve 6 birim olan dışbükey bir dörtgende köşegenler arasındaki açı $30^\\circ$ ise alan kaç birimkaredir?",
        cevap: "$\\text{Alan} = \\frac{1}{2} \\cdot 8 \\cdot 6 \\cdot \\sin 30^\\circ = 24 \\cdot \\frac{1}{2} = 12$",
      },
    },
    {
      id: "ucgende-trig-08-kenar-degisimiyle-ozel-ucgen",
      ad: "Açı sabitken kenar değişince özel üçgen (kosinüs teoremine hazırlık)",
      aciklama:
        "Bir açısı $60^\\circ$ olan üçgende, bu açıyı oluşturan kenarlardan biri değiştirilince eşkenar, diğeri değiştirilince dik üçgen oluştuğu söylenir. $60^\\circ$'lik açının kolları eşitse üçgen eşkenardır; kollardan biri diğerinin iki katıysa üçgen 30-60-90 dik üçgenidir. Bu iki koşul kenarları verir; karşı kenar kosinüs teoremiyle bulunur.",
      yontem: [
        "Eşkenar koşulu: $60^\\circ$'lik açının iki kolu eşit olur; ilk denklemi yaz.",
        "Dik üçgen koşulu: kollardan uzun olan, kısa olanın iki katıdır; ikinci denklemi yaz.",
        "$a$ ve $b$'yi çöz.",
        "Kosinüs teoremi: $c^2 = a^2 + b^2 - 2ab \\cdot \\cos 60^\\circ = a^2 + b^2 - ab$.",
      ],
      celdiriciler: [
        { hata: "Dik üçgende $60^\\circ$'nin karşısını hipotenüs sanmak", uretir: "Tutarsız kenarlar" },
        { hata: "Kosinüs teoreminde $-ab$ yerine $-2ab$ yazmak", uretir: "8" },
        { hata: "$c$'yi Pisagor'la bulmak ($a^2 + b^2$)", uretir: "$\\sqrt{274}$" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      ornek: {
        soru: "Kenarları $a$, $b$ ve $c$ olan bir üçgende $c$ kenarının karşısındaki açı $60^\\circ$'dir. Bu açı aynı kalmak şartıyla; $a$ kenarı aynı kalıp $b$ kenarı 8 birim artırılırsa eşkenar üçgen, $b$ kenarı aynı kalıp $a$ kenarı 1 birim azaltılırsa dik üçgen elde edilmektedir. Buna göre başlangıçta $c$ kenarının uzunluğu kaç birimdir? A) 8  B) 11  C) 13  D) 14  E) 17",
        cevap: "Eşkenar: $a = b + 8$. Dik üçgen (30-60-90): $a - 1 = 2b \\Rightarrow b + 7 = 2b \\Rightarrow b = 7$, $a = 15$. $c^2 = 225 + 49 - 105 = 169 \\Rightarrow c = 13 \\Rightarrow$ cevap C",
      },
    },
    {
      id: "ucgende-trig-09-aci-iki-katina-cikinca",
      ad: "Sabit uzunlukta açı iki katına çıkınca ($\\frac{\\sin 2x}{\\sin x}$ oranı)",
      aciklama:
        "Uzunluğu değişmeyen bir çubuk, rampa ya da bant zeminle $x$ açısı yaparken ucunun yüksekliği bilinir; açı $2x$ olunca yüksekliğin kaç katına çıktığı verilir. Yükseklik uzunluk $\\cdot$ sinüs olduğundan oran $\\frac{\\sin(2x)}{\\sin x} = 2\\cos x$'tir. Böylece $\\cos x$ bulunur ve ilk konumdaki yatay uzaklıkla birleşince uzunluk çıkar.",
      yontem: [
        "Yükseklikleri yaz: $L \\cdot \\sin x$ ve $L \\cdot \\sin(2x)$.",
        "Oranla: $\\frac{\\sin(2x)}{\\sin x} = 2\\cos x =$ verilen kat.",
        "$\\cos x$'i bul.",
        "İlk konumda yatay uzaklık $L \\cdot \\cos x$'tir: $L$'yi çöz.",
      ],
      celdiriciler: [
        { hata: "Açı iki katına çıkınca yüksekliğin de iki katına çıkacağını varsaymak", uretir: "Verilen oranla çelişki" },
        { hata: "Yatay uzaklığı uzunluk sanmak", uretir: "60" },
        { hata: "$\\cos x$ yerine $\\sin x$ ile bölmek ($60 \\div \\frac{5}{13}$)", uretir: "156" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      kombinasyon: ["trigonometrik-ozdeslikler-ayt"],
      ornek: {
        soru: "Uzunluğu sabit olan düz bir rampanın bir ucu zemindedir. Rampa zeminle $x$ açısı yaparken zemindeki ucunun, diğer ucunun zemindeki izdüşümüne uzaklığı 60 cm'dir. Rampa ile zemin arasındaki açı $2x$ yapıldığında rampanın diğer ucunun zeminden yüksekliği $\\frac{24}{13}$ katına çıkmaktadır. Buna göre rampanın uzunluğu kaç cm'dir? A) 60  B) 65  C) 72  D) 78  E) 156",
        cevap: "Yükseklikler $L \\cdot \\sin x$ ve $L \\cdot \\sin(2x) \\Rightarrow$ oran $2\\cos x = \\frac{24}{13} \\Rightarrow \\cos x = \\frac{12}{13}$. $L \\cdot \\cos x = 60 \\Rightarrow L = 65 \\Rightarrow$ cevap B",
      },
    },
  ],
};

export default kb;
