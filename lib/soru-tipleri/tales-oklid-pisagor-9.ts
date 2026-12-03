import type { TopicSoruTipleri } from "./types";

// TALES, ÖKLİD VE PİSAGOR TEOREMLERİ (9. sınıf · Eşlik ve Benzerlik).
// Pisagor'la kenar bulma ve dik üçgen kontrolü, Tales orantısı, paralel
// kenarın uzunluğu ve Öklid bağıntıları. Sayfada şekil yok; her örnek üçgeni
// sözle tam tarif eder. Arketipler MEB programındaki öğrenme çıktılarından ve
// okul sınavlarının alışılmış soru kalıplarından çıkarıldı (ÖSYM kataloğundan
// değil). Ordered easy→hard. Every örnek is hand-verified.
const kb: TopicSoruTipleri = {
  slug: "tales-oklid-pisagor-9",
  durum: "taslak",
  tipler: [
    {
      id: "tales9-01-hipotenus",
      ad: "Pisagor ile hipotenüs",
      aciklama:
        "Dik üçgenin iki dik kenarı verilir ve hipotenüs istenir. Dik kenarların kareleri toplanır ve karekök alınır; kenarlar bir Pisagor üçlüsünün katıysa sonuç doğrudan yazılabilir.",
      yontem: [
        "Dik kenarların karelerini al ve topla.",
        "Toplamın karekökünü al.",
        "Kısa yol: 9 ve 12, 3-4-5 üçlüsünün 3 katıdır; hipotenüs 15'tir.",
      ],
      celdiriciler: [
        { hata: "Dik kenarları doğrudan toplamak", uretir: "21" },
        { hata: "Karekök almayı unutmak", uretir: "225" },
        { hata: "Kareleri toplamak yerine çıkarmak", uretir: "$\\sqrt{63}$" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "Dik kenarlarının uzunlukları 9 ve 12 birim olan dik üçgenin hipotenüsü kaç birimdir?",
        cevap: "$c^2 = 9^2 + 12^2 = 81 + 144 = 225 \\Rightarrow c = 15$",
      },
    },
    {
      id: "tales9-02-dik-kenar",
      ad: "Pisagor ile dik kenar",
      aciklama:
        "Hipotenüs ve bir dik kenar verilir; diğer dik kenar istenir. Bu kez kareler toplanmaz: hipotenüsün karesinden bilinen dik kenarın karesi çıkarılır.",
      yontem: [
        "En uzun kenarın hipotenüs olduğunu belirle.",
        "Hipotenüsün karesinden dik kenarın karesini çıkar.",
        "Farkın karekökünü al.",
      ],
      celdiriciler: [
        { hata: "Hipotenüsü dik kenar sayıp kareleri toplamak", uretir: "$\\sqrt{353}$" },
        { hata: "Kenarları kare almadan çıkarmak", uretir: "9" },
        { hata: "Karekök almayı unutmak", uretir: "225" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "Hipotenüsü 17 birim, dik kenarlarından biri 8 birim olan dik üçgenin diğer dik kenarı kaç birimdir?",
        cevap: "$b^2 = 17^2 - 8^2 = 289 - 64 = 225 \\Rightarrow b = 15$",
      },
    },
    {
      id: "tales9-03-dik-ucgen-mi",
      ad: "Kenarları verilen üçgen dik midir?",
      aciklama:
        "Üç kenar uzunluğu verilir ve üçgenin dik olup olmadığı sorulur. En uzun kenarın karesi, diğer iki kenarın kareleri toplamına eşitse üçgen diktir. Tanıdık bir üçlüye benzeyen sayılar yanıltabilir.",
      yontem: [
        "En uzun kenarı belirle.",
        "Diğer iki kenarın karelerini topla.",
        "En uzun kenarın karesiyle karşılaştır.",
        "Eşitse dik üçgendir; değilse değildir.",
      ],
      celdiriciler: [
        { hata: "Sayılar 8-15-17 üçlüsüne benziyor diye hesap yapmadan \"dik\" demek", uretir: "Evet, dik üçgendir" },
        { hata: "En uzun kenar yerine başka bir kenarı hipotenüs alıp \"dik\" sonucuna zorlamak", uretir: "Evet, dik üçgendir" },
        { hata: "Kenarların toplamını karşılaştırmak ($8 + 15 > 18$)", uretir: "Evet; üçgen oluşur, öyleyse diktir" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "Kenar uzunlukları 8, 15 ve 18 birim olan üçgen dik üçgen midir?",
        cevap: "$8^2 + 15^2 = 64 + 225 = 289$, $18^2 = 324$. $289 \\ne 324 \\Rightarrow$ dik üçgen değildir ($289 = 17^2$; üçüncü kenar 17 olsaydı dik olurdu)",
      },
    },
    {
      id: "tales9-04-tales-oranti",
      ad: "Tales: paralel doğrunun kenarları orantılı bölmesi",
      aciklama:
        "$ABC$ üçgeninde $[AB]$ üzerinde $D$, $[AC]$ üzerinde $E$ noktası alınır ve $[DE]$, $[BC]$'ye paraleldir. Paralel doğru iki kenarı aynı oranda böler: $\\frac{|AD|}{|DB|} = \\frac{|AE|}{|EC|}$.",
      yontem: [
        "Paralelliğin verildiğini kontrol et; orantı ancak o zaman geçerlidir.",
        "Aynı kenar üzerindeki parçaları aynı kesre yaz: $\\frac{|AD|}{|DB|} = \\frac{|AE|}{|EC|}$.",
        "İçler dışlar çarpımıyla bilinmeyen parçayı bul.",
        "Kenarın tamamı isteniyorsa iki parçayı topla.",
      ],
      celdiriciler: [
        { hata: "Parçayı bulup kenarın tamamını hesaplamamak", uretir: "12" },
        { hata: "Orantıyı ters kurmak ($\\frac{6}{9} = \\frac{|EC|}{8}$)", uretir: "Yaklaşık 13,3" },
        { hata: "Oran yerine fark kullanmak ($|EC| = 8 + 3$)", uretir: "19" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "$ABC$ üçgeninde $D$ noktası $[AB]$ üzerinde, $E$ noktası $[AC]$ üzerindedir ve $[DE] \\parallel [BC]$'dir. $|AD| = 6$, $|DB| = 9$ ve $|AE| = 8$ birim olduğuna göre $|AC|$ kaç birimdir?",
        cevap: "$\\frac{6}{9} = \\frac{8}{|EC|} \\Rightarrow |EC| = 12 \\Rightarrow |AC| = 8 + 12 = 20$",
      },
    },
    {
      id: "tales9-05-paralel-kenar",
      ad: "Paralel doğru parçasının uzunluğu",
      aciklama:
        "Aynı şekilde $[DE] \\parallel [BC]$ iken $[DE]$ ya da $[BC]$ uzunluğu sorulur. Burada parça ⁄ parça oranı kullanılmaz: $ADE$ ile $ABC$ üçgenleri benzerdir ve $\\frac{|DE|}{|BC|} = \\frac{|AD|}{|AB|}$ olur.",
      yontem: [
        "$ADE \\sim ABC$ benzerliğini yaz.",
        "Kenarın tamamını bul: $|AB| = |AD| + |DB|$.",
        "$\\frac{|DE|}{|BC|} = \\frac{|AD|}{|AB|}$ orantısını kur.",
        "Bilinmeyeni çöz.",
      ],
      celdiriciler: [
        { hata: "$\\frac{|AD|}{|DB|}$ oranını kullanmak ($\\frac{4}{6}$)", uretir: "10" },
        { hata: "Oranı ters uygulamak ($\\frac{15 \\cdot 10}{4}$)", uretir: "37,5" },
        { hata: "Oran yerine fark kullanmak ($15 - 6$)", uretir: "9" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      kombinasyon: ["ucgende-eslik-benzerlik-9"],
      ornek: {
        soru: "$ABC$ üçgeninde $D$ noktası $[AB]$ üzerinde, $E$ noktası $[AC]$ üzerindedir ve $[DE] \\parallel [BC]$'dir. $|AD| = 4$, $|DB| = 6$ ve $|BC| = 15$ birim olduğuna göre $|DE|$ kaç birimdir?",
        cevap: "$|AB| = 10$. $\\frac{|DE|}{15} = \\frac{4}{10} \\Rightarrow |DE| = 6$",
      },
    },
    {
      id: "tales9-06-oklid-yukseklik",
      ad: "Öklid: hipotenüse ait yükseklik",
      aciklama:
        "Dik üçgende dik köşeden hipotenüse indirilen yükseklik, hipotenüsü iki parçaya ayırır. Yüksekliğin karesi bu iki parçanın çarpımına eşittir: $h^2 = p \\cdot k$.",
      yontem: [
        "Hipotenüsün iki parçasını belirle.",
        "Parçaları çarp: $h^2 = p \\cdot k$.",
        "Karekök al.",
        "Parçalardan biri isteniyorsa aynı eşitlikten onu çek.",
      ],
      celdiriciler: [
        { hata: "Karekök almayı unutmak", uretir: "36" },
        { hata: "Parçaların ortalamasını almak", uretir: "7,5" },
        { hata: "Parçaları çarpmak yerine toplayıp kök almak", uretir: "$\\sqrt{15}$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "Bir dik üçgende dik köşeden hipotenüse indirilen yükseklik, hipotenüsü 3 ve 12 birimlik iki parçaya ayırmaktadır. Yüksekliğin uzunluğu kaç birimdir?",
        cevap: "$h^2 = 3 \\cdot 12 = 36 \\Rightarrow h = 6$",
      },
    },
    {
      id: "tales9-07-oklid-dik-kenar",
      ad: "Öklid: dik kenar ve alan",
      aciklama:
        "Hipotenüsün ayrıldığı iki parça verilir; dik kenarlar ya da alan istenir. Bir dik kenarın karesi, kendi tarafındaki parça ile hipotenüsün tamamının çarpımıdır: $a^2 = p \\cdot c$. Alan, hipotenüs ile ona ait yüksekliğin çarpımının yarısıdır.",
      yontem: [
        "Hipotenüsü bul: $c = p + k$.",
        "Dik kenar için kendi tarafındaki parçayı hipotenüsle çarp ve kök al.",
        "Yüksekliği $h^2 = p \\cdot k$ ile bul.",
        "$\\text{Alan} = \\frac{c \\cdot h}{2}$.",
      ],
      celdiriciler: [
        { hata: "Dik kenar için parçaları birbiriyle çarpmak (yükseklik bağıntısı)", uretir: "Kısa dik kenar 8" },
        { hata: "Alanda 2'ye bölmeyi unutmak", uretir: "Alan 160" },
        { hata: "Dik kenar için parçayı diğer parçayla değil kendisiyle çarpmak ($4 \\cdot 4$)", uretir: "Kısa dik kenar 4" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      ornek: {
        soru: "Bir dik üçgende dik köşeden hipotenüse indirilen yükseklik, hipotenüsü 4 ve 16 birimlik iki parçaya ayırmaktadır. Kısa dik kenarın uzunluğunu ve üçgenin alanını bulunuz.",
        cevap: "$c = 20$. Kısa dik kenar: $a^2 = 4 \\cdot 20 = 80 \\Rightarrow a = 4\\sqrt{5}$. Yükseklik: $h^2 = 4 \\cdot 16 \\Rightarrow h = 8$. $\\text{Alan} = \\frac{20 \\cdot 8}{2} = 80$",
      },
    },
  ],
};

export default kb;
