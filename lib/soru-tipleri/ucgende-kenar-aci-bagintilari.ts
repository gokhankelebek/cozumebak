import type { TopicSoruTipleri } from "./types";

// ÜÇGENDE KENAR-AÇI BAĞINTILARI (9. sınıf · Geometrik Şekiller). Açı–kenar
// sıralaması, üçgen eşitsizliği, üçüncü kenarın alabileceği değerler ve
// ikizkenar üçgende çevre. Sayfada şekil yok; her örnek üçgeni sözle tam
// tarif eder. Arketipler MEB programındaki öğrenme çıktılarından ve okul
// sınavlarının alışılmış soru kalıplarından çıkarıldı (ÖSYM kataloğundan
// değil). Ordered easy→hard. Every örnek is hand-verified.
const kb: TopicSoruTipleri = {
  slug: "ucgende-kenar-aci-bagintilari",
  durum: "taslak",
  tipler: [
    {
      id: "kenaraci9-01-acidan-kenar",
      ad: "Açılardan kenar sıralaması",
      aciklama:
        "Üçgenin iki açısı verilir ve kenarların sıralanması istenir. Önce üçüncü açı bulunur; büyük açının karşısındaki kenar uzundur. $a$ kenarı $A$ köşesinin karşısındaki kenardır.",
      yontem: [
        "Üçüncü açıyı $180^\\circ$'den çıkararak bul.",
        "Açıları büyükten küçüğe sırala.",
        "Her açının karşısındaki kenarı aynı sırayla yaz.",
      ],
      celdiriciler: [
        { hata: "Kenarları harf sırasına göre sıralamak", uretir: "$a > b > c$" },
        { hata: "Büyük açının karşısına kısa kenarı yazmak", uretir: "$c > a > b$" },
        { hata: "Üçüncü açıyı $180^\\circ - 95^\\circ = 85^\\circ$ bulmak", uretir: "$b > c > a$" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "$ABC$ üçgeninde $A$ açısı $55^\\circ$, $B$ açısı $95^\\circ$'dir. $a$, $b$ ve $c$ kenarlarını büyükten küçüğe sıralayınız.",
        cevap: "$C = 180^\\circ - 150^\\circ = 30^\\circ$. Açılar $B > A > C \\Rightarrow$ kenarlar $b > a > c$",
      },
    },
    {
      id: "kenaraci9-02-kenardan-aci",
      ad: "Kenarlardan açı sıralaması",
      aciklama:
        "Kenar uzunlukları $|AB|$, $|BC|$, $|AC|$ biçiminde verilir ve açıların sıralanması istenir. Bir kenarın karşısındaki köşe, adında bulunmayan harftir: $[AB]$'nin karşısında $C$ vardır. Uzun kenarın karşısındaki açı büyüktür.",
      yontem: [
        "Her kenarın karşısındaki köşeyi yaz: $[AB] \\to C$, $[BC] \\to A$, $[AC] \\to B$.",
        "Kenarları büyükten küçüğe sırala.",
        "Karşılarındaki açıları aynı sırayla yaz.",
      ],
      celdiriciler: [
        { hata: "$[AC]$'nin karşısını $A$, $[AB]$'nin karşısını $B$, $[BC]$'nin karşısını $C$ sanmak", uretir: "$A > B > C$" },
        { hata: "Karşı köşeleri doğru bulup kenarların verildiği sırayla yazmak", uretir: "$C > A > B$" },
        { hata: "Uzun kenarın karşısına küçük açıyı yazmak", uretir: "$A > C > B$" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "$ABC$ üçgeninde $|AB| = 9$, $|BC| = 6$ ve $|AC| = 11$ birimdir. Üçgenin açılarını büyükten küçüğe sıralayınız.",
        cevap: "$[AC] \\to B$, $[AB] \\to C$, $[BC] \\to A$. Kenarlar $11 > 9 > 6 \\Rightarrow$ açılar $B > C > A$",
      },
    },
    {
      id: "kenaraci9-03-ucgen-olur-mu",
      ad: "Verilen uzunluklarla üçgen çizilir mi?",
      aciklama:
        "Üç uzunluk verilir ve üçgen oluşturup oluşturmadıkları sorulur. En uzun kenar, diğer ikisinin toplamından kesinlikle küçük olmalıdır; eşitlik durumunda üçgen oluşmaz.",
      yontem: [
        "En uzun kenarı belirle.",
        "Diğer iki kenarı topla.",
        "Toplam en uzun kenardan büyükse üçgen oluşur.",
        "Toplam eşit ya da küçükse oluşmaz.",
      ],
      celdiriciler: [
        { hata: "Eşitlik durumunu ($4 + 5 = 9$) üçgen saymak", uretir: "I ve II" },
        { hata: "En uzun yerine en kısa kenarı toplamla karşılaştırmak", uretir: "I, II ve III" },
        { hata: "Koşulu ters kurup toplamın en uzun kenardan küçük olmasını aramak", uretir: "Yalnız III" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "I. 4, 5, 9   II. 6, 7, 12   III. 3, 8, 12 uzunluklarından hangileri bir üçgenin kenar uzunlukları olabilir?",
        cevap: "I: $4 + 5 = 9$, olmaz. II: $6 + 7 = 13 > 12$, olur. III: $3 + 8 = 11 < 12$, olmaz $\\Rightarrow$ yalnız II",
      },
    },
    {
      id: "kenaraci9-04-ucuncu-kenar",
      ad: "Üçüncü kenarın alabileceği tam sayı değerleri",
      aciklama:
        "İki kenarı verilen üçgende üçüncü kenarın alabileceği tam sayı değerlerinin sayısı, en büyüğü ya da en küçüğü sorulur. Üçüncü kenar, verilen kenarların farkı ile toplamı arasındadır; uçlar dâhil değildir.",
      yontem: [
        "Farkı ve toplamı bul: $|b - c| < a < b + c$.",
        "Aralıktaki tam sayıları yaz; uçları alma.",
        "Kaç tane olduğunu say: (toplam − fark − 1).",
      ],
      celdiriciler: [
        { hata: "Uç değerleri (4 ve 14) de saymak", uretir: "11" },
        { hata: "Toplam ile farkı çıkarıp 1 çıkarmayı unutmak", uretir: "10" },
        { hata: "Yalnız üst sınırı uygulayıp 1'den 13'e saymak", uretir: "13" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "İki kenarının uzunluğu 5 ve 9 birim olan bir üçgenin üçüncü kenarı kaç farklı tam sayı değeri alabilir?",
        cevap: "$9 - 5 < a < 9 + 5 \\Rightarrow 4 < a < 14 \\Rightarrow a = 5, 6, \\ldots, 13 \\Rightarrow$ 9 farklı değer",
      },
    },
    {
      id: "kenaraci9-05-ikizkenar-cevre",
      ad: "İki kenarı bilinen ikizkenar üçgenin çevresi",
      aciklama:
        "İkizkenar üçgenin iki farklı kenar uzunluğu verilir ve çevre sorulur. Eşit kenarların hangisi olduğu belli değildir; iki olasılık da üçgen eşitsizliğiyle sınanır ve yalnız geçerli olan alınır.",
      yontem: [
        "İki olasılığı yaz: $(4, 4, 9)$ ve $(9, 9, 4)$.",
        "Her biri için en uzun kenarı diğer ikisinin toplamıyla karşılaştır.",
        "Üçgen oluşturmayanı ele.",
        "Geçerli olanın kenarlarını topla.",
      ],
      celdiriciler: [
        { hata: "Üçgen eşitsizliğini sınamadan iki sonucu da kabul etmek", uretir: "17 veya 22" },
        { hata: "Eşit kenarları kısa olan kenar almak", uretir: "17" },
        { hata: "Verilen iki kenarı toplayıp bırakmak", uretir: "13" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "Bir ikizkenar üçgenin iki kenarının uzunluğu 4 ve 9 birimdir. Bu üçgenin çevresi kaç birimdir?",
        cevap: "$(4, 4, 9)$: $4 + 4 = 8 < 9$, olmaz. $(9, 9, 4)$: $9 + 4 > 9$, olur $\\Rightarrow$ çevre $9 + 9 + 4 = 22$",
      },
    },
    {
      id: "kenaraci9-06-cevre-en-buyuk",
      ad: "Çevrenin en büyük ya da en küçük tam sayı değeri",
      aciklama:
        "İki kenarı verilen üçgende üçüncü kenar tam sayıdır ve çevrenin alabileceği en büyük (ya da en küçük) değer sorulur. Üçüncü kenarın aralığı bulunur; uçlar dâhil olmadığından sınırın bir içindeki tam sayı alınır.",
      yontem: [
        "Üçüncü kenarın aralığını yaz.",
        "En büyük çevre için aralıktaki en büyük tam sayıyı al (toplam − 1).",
        "En küçük çevre için aralıktaki en küçük tam sayıyı al (fark + 1).",
        "Üç kenarı topla.",
      ],
      celdiriciler: [
        { hata: "Üçüncü kenarı üst sınıra eşit almak (16)", uretir: "32" },
        { hata: "En büyük yerine en küçük çevreyi yazmak", uretir: "21" },
        { hata: "Üçüncü kenarın en büyük değerini çevre diye yazmak", uretir: "15" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "İki kenarının uzunluğu 6 ve 10 birim olan bir üçgenin üçüncü kenarı tam sayıdır. Bu üçgenin çevresi en çok kaç birim olabilir?",
        cevap: "$4 < a < 16 \\Rightarrow a$ en çok 15 $\\Rightarrow$ çevre en çok $6 + 10 + 15 = 31$",
      },
    },
    {
      id: "kenaraci9-07-aci-kosullu-aralik",
      ad: "Açı bilgisiyle daralan kenar aralığı",
      aciklama:
        "İki kenar uzunluğuyla birlikte bir açının en büyük (ya da en küçük) açı olduğu söylenir. Üçgen eşitsizliğinin verdiği aralık, kenar–açı sıralamasıyla daraltılır: en büyük açının karşısındaki kenar en uzun kenardır.",
      yontem: [
        "Üçgen eşitsizliğinden aralığı yaz.",
        "Açı bilgisini kenara çevir: en büyük açının karşısındaki kenar diğer iki kenardan uzundur.",
        "İki koşulun ortak aralığını al.",
        "Tam sayıları say.",
      ],
      celdiriciler: [
        { hata: "Açı bilgisini kullanmayıp 4'ten 16'ya saymak", uretir: "13" },
        { hata: "$|BC| = 10$ değerini de saymak (en uzun kenar eşit olamaz)", uretir: "7" },
        { hata: "$A$ açısının karşısındaki kenarı $[AB]$ sanıp koşulu yanlış kenara uygulamak", uretir: "Çözüm yok" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      ornek: {
        soru: "$ABC$ üçgeninde $|AB| = 7$, $|AC| = 10$ birimdir ve $A$ açısı üçgenin en büyük açısıdır. $|BC|$ kaç farklı tam sayı değeri alabilir?",
        cevap: "Üçgen eşitsizliği: $3 < |BC| < 17$. $A$ en büyük açı olduğundan $|BC|$ en uzun kenardır: $|BC| > 10 \\Rightarrow |BC| = 11, \\ldots, 16 \\Rightarrow$ 6 değer",
      },
    },
  ],
};

export default kb;
