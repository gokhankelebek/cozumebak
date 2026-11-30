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
        { hata: "Kareleri toplamak yerine çıkarmak", uretir: "√63" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "Dik kenarlarının uzunlukları 9 ve 12 birim olan dik üçgenin hipotenüsü kaç birimdir?",
        cevap: "c² = 9² + 12² = 81 + 144 = 225 ⇒ c = 15",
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
        { hata: "Hipotenüsü dik kenar sayıp kareleri toplamak", uretir: "√353" },
        { hata: "Kenarları kare almadan çıkarmak", uretir: "9" },
        { hata: "Karekök almayı unutmak", uretir: "225" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "Hipotenüsü 17 birim, dik kenarlarından biri 8 birim olan dik üçgenin diğer dik kenarı kaç birimdir?",
        cevap: "b² = 17² − 8² = 289 − 64 = 225 ⇒ b = 15",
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
        { hata: "Kenarların toplamını karşılaştırmak (8 + 15 > 18)", uretir: "Evet; üçgen oluşur, öyleyse diktir" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "Kenar uzunlukları 8, 15 ve 18 birim olan üçgen dik üçgen midir?",
        cevap: "8² + 15² = 64 + 225 = 289, 18² = 324. 289 ≠ 324 ⇒ dik üçgen değildir (289 = 17²; üçüncü kenar 17 olsaydı dik olurdu)",
      },
    },
    {
      id: "tales9-04-tales-oranti",
      ad: "Tales: paralel doğrunun kenarları orantılı bölmesi",
      aciklama:
        "ABC üçgeninde [AB] üzerinde D, [AC] üzerinde E noktası alınır ve [DE], [BC]'ye paraleldir. Paralel doğru iki kenarı aynı oranda böler: |AD| ⁄ |DB| = |AE| ⁄ |EC|.",
      yontem: [
        "Paralelliğin verildiğini kontrol et; orantı ancak o zaman geçerlidir.",
        "Aynı kenar üzerindeki parçaları aynı kesre yaz: |AD| ⁄ |DB| = |AE| ⁄ |EC|.",
        "İçler dışlar çarpımıyla bilinmeyen parçayı bul.",
        "Kenarın tamamı isteniyorsa iki parçayı topla.",
      ],
      celdiriciler: [
        { hata: "Parçayı bulup kenarın tamamını hesaplamamak", uretir: "12" },
        { hata: "Orantıyı ters kurmak (6 ⁄ 9 = |EC| ⁄ 8)", uretir: "Yaklaşık 13,3" },
        { hata: "Oran yerine fark kullanmak (|EC| = 8 + 3)", uretir: "19" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "ABC üçgeninde D noktası [AB] üzerinde, E noktası [AC] üzerindedir ve [DE] ∥ [BC]'dir. |AD| = 6, |DB| = 9 ve |AE| = 8 birim olduğuna göre |AC| kaç birimdir?",
        cevap: "6 ⁄ 9 = 8 ⁄ |EC| ⇒ |EC| = 12 ⇒ |AC| = 8 + 12 = 20",
      },
    },
    {
      id: "tales9-05-paralel-kenar",
      ad: "Paralel doğru parçasının uzunluğu",
      aciklama:
        "Aynı şekilde [DE] ∥ [BC] iken [DE] ya da [BC] uzunluğu sorulur. Burada parça ⁄ parça oranı kullanılmaz: ADE ile ABC üçgenleri benzerdir ve |DE| ⁄ |BC| = |AD| ⁄ |AB| olur.",
      yontem: [
        "ADE ∼ ABC benzerliğini yaz.",
        "Kenarın tamamını bul: |AB| = |AD| + |DB|.",
        "|DE| ⁄ |BC| = |AD| ⁄ |AB| orantısını kur.",
        "Bilinmeyeni çöz.",
      ],
      celdiriciler: [
        { hata: "|AD| ⁄ |DB| oranını kullanmak (4 ⁄ 6)", uretir: "10" },
        { hata: "Oranı ters uygulamak (15⋅10 ⁄ 4)", uretir: "37,5" },
        { hata: "Oran yerine fark kullanmak (15 − 6)", uretir: "9" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      kombinasyon: ["ucgende-eslik-benzerlik-9"],
      ornek: {
        soru: "ABC üçgeninde D noktası [AB] üzerinde, E noktası [AC] üzerindedir ve [DE] ∥ [BC]'dir. |AD| = 4, |DB| = 6 ve |BC| = 15 birim olduğuna göre |DE| kaç birimdir?",
        cevap: "|AB| = 10. |DE| ⁄ 15 = 4 ⁄ 10 ⇒ |DE| = 6",
      },
    },
    {
      id: "tales9-06-oklid-yukseklik",
      ad: "Öklid: hipotenüse ait yükseklik",
      aciklama:
        "Dik üçgende dik köşeden hipotenüse indirilen yükseklik, hipotenüsü iki parçaya ayırır. Yüksekliğin karesi bu iki parçanın çarpımına eşittir: h² = p⋅k.",
      yontem: [
        "Hipotenüsün iki parçasını belirle.",
        "Parçaları çarp: h² = p⋅k.",
        "Karekök al.",
        "Parçalardan biri isteniyorsa aynı eşitlikten onu çek.",
      ],
      celdiriciler: [
        { hata: "Karekök almayı unutmak", uretir: "36" },
        { hata: "Parçaların ortalamasını almak", uretir: "7,5" },
        { hata: "Parçaları çarpmak yerine toplayıp kök almak", uretir: "√15" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "Bir dik üçgende dik köşeden hipotenüse indirilen yükseklik, hipotenüsü 3 ve 12 birimlik iki parçaya ayırmaktadır. Yüksekliğin uzunluğu kaç birimdir?",
        cevap: "h² = 3⋅12 = 36 ⇒ h = 6",
      },
    },
    {
      id: "tales9-07-oklid-dik-kenar",
      ad: "Öklid: dik kenar ve alan",
      aciklama:
        "Hipotenüsün ayrıldığı iki parça verilir; dik kenarlar ya da alan istenir. Bir dik kenarın karesi, kendi tarafındaki parça ile hipotenüsün tamamının çarpımıdır: a² = p⋅c. Alan, hipotenüs ile ona ait yüksekliğin çarpımının yarısıdır.",
      yontem: [
        "Hipotenüsü bul: c = p + k.",
        "Dik kenar için kendi tarafındaki parçayı hipotenüsle çarp ve kök al.",
        "Yüksekliği h² = p⋅k ile bul.",
        "Alan = c⋅h ⁄ 2.",
      ],
      celdiriciler: [
        { hata: "Dik kenar için parçaları birbiriyle çarpmak (yükseklik bağıntısı)", uretir: "Kısa dik kenar 8" },
        { hata: "Alanda 2'ye bölmeyi unutmak", uretir: "Alan 160" },
        { hata: "Dik kenar için parçayı diğer parçayla değil kendisiyle çarpmak (4⋅4)", uretir: "Kısa dik kenar 4" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      ornek: {
        soru: "Bir dik üçgende dik köşeden hipotenüse indirilen yükseklik, hipotenüsü 4 ve 16 birimlik iki parçaya ayırmaktadır. Kısa dik kenarın uzunluğunu ve üçgenin alanını bulunuz.",
        cevap: "c = 20. Kısa dik kenar: a² = 4⋅20 = 80 ⇒ a = 4√5. Yükseklik: h² = 4⋅16 ⇒ h = 8. Alan = 20⋅8 ⁄ 2 = 80",
      },
    },
  ],
};

export default kb;
