import type { TopicSoruTipleri } from "./types";

// BAYES TEOREMİ (10. sınıf · Veriden Olasılığa). Toplam olasılık kuralı,
// koşulu tersine çevirme, "istenen yol ⁄ bütün yollar" yöntemi, test ve
// fabrika soruları. Arketipler MEB programındaki öğrenme çıktılarından ve
// okul sınavlarının alışılmış soru kalıplarından çıkarıldı (ÖSYM kataloğundan
// değil). Ordered easy→hard. Every örnek is hand-verified.
const kb: TopicSoruTipleri = {
  slug: "bayes-teoremi-10",
  durum: "taslak",
  tipler: [
    {
      id: "bayes10-01-toplam-olasilik-yuzde",
      ad: "Toplam olasılık (yüzdelerle)",
      aciklama:
        "Bir bütün iki gruba ayrılır ve bir sonucun her gruptaki oranı verilir; sonucun genel olasılığı sorulur. Sonuca iki yoldan ulaşılır: her yolun olasılığı çarpılarak bulunur ve yollar toplanır.",
      yontem: [
        "Grupların paylarını ve her gruptaki oranı ondalık sayı olarak yaz.",
        "Her grup için pay ile oranı çarp.",
        "İki çarpımı topla.",
        "Sonucun iki oran arasında kaldığını kontrol et.",
      ],
      celdiriciler: [
        { hata: "İki oranın düz ortalamasını almak", uretir: "$0{,}75$" },
        { hata: "Grup paylarıyla çarpmadan oranları toplamak", uretir: "$1{,}5$" },
        { hata: "Yalnız bir yolu hesaplamak", uretir: "$0{,}32$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "Bir kursun öğrencilerinin %40'ı A grubunda, %60'ı B grubundadır. A grubundakilerin %80'i, B grubundakilerin %70'i sınavı geçmiştir. Rastgele seçilen bir öğrencinin sınavı geçmiş olma olasılığı kaçtır?",
        cevap: "$0{,}40 \\cdot 0{,}80 + 0{,}60 \\cdot 0{,}70 = 0{,}32 + 0{,}42 = 0{,}74$",
      },
    },
    {
      id: "bayes10-02-toplam-olasilik-torba",
      ad: "Toplam olasılık (iki torba)",
      aciklama:
        "İçerikleri farklı iki torbadan biri rastgele seçilir ve içinden bir top çekilir; topun belirli bir renkte olma olasılığı sorulur. Torbalar birleştirilmez: her torba için \"torbayı seçme × o torbada rengi çekme\" hesaplanır ve toplanır.",
      yontem: [
        "Her torbanın seçilme olasılığını yaz (eşit olasılıkla $\\frac{1}{2}$).",
        "Her torbada istenen rengin oranını bul.",
        "Her yol için iki olasılığı çarp.",
        "Yolları topla.",
      ],
      celdiriciler: [
        { hata: "Topları tek torbada birleştirmek ($\\frac{4}{8}$)", uretir: "$\\frac{1}{2}$" },
        { hata: "Torba seçme olasılığıyla çarpmayı unutmak", uretir: "$\\frac{14}{15}$" },
        { hata: "Yalnız birinci torbanın yolunu hesaplamak", uretir: "$\\frac{3}{10}$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "Birinci torbada 3 kırmızı 2 mavi, ikinci torbada 1 kırmızı 2 mavi top vardır. Torbalardan biri eşit olasılıkla seçilip içinden bir top çekiliyor. Topun kırmızı olma olasılığı kaçtır?",
        cevap: "$\\frac{1}{2} \\cdot \\frac{3}{5} + \\frac{1}{2} \\cdot \\frac{1}{3} = \\frac{3}{10} + \\frac{1}{6} = \\frac{7}{15}$",
      },
    },
    {
      id: "bayes10-03-formulle",
      ad: "Verilen olasılıklardan $P(A \\mid B)$",
      aciklama:
        "$P(A)$, $P(B \\mid A)$ ve $P(B \\mid A')$ sayı olarak verilir; $P(A \\mid B)$ istenir. Pay $A$ üzerinden $B$'ye giden yoldur; payda $B$'ye giden iki yolun toplamıdır. $A'$ yolunda $1 - P(A)$ kullanılır.",
      yontem: [
        "$P(A') = 1 - P(A)$ değerini yaz.",
        "$A$ yolu: $P(A) \\cdot P(B \\mid A)$.",
        "$A'$ yolu: $P(A') \\cdot P(B \\mid A')$.",
        "$P(A \\mid B) = \\frac{\\text{A yolu}}{\\text{A yolu} + \\text{A' yolu}}$.",
      ],
      celdiriciler: [
        { hata: "$P(B \\mid A)$'yı cevap diye yazmak", uretir: "$0{,}6$" },
        { hata: "Payı bulup paydaya bölmemek", uretir: "$0{,}18$" },
        { hata: "$A'$ yolunda $P(A')$ yerine $P(A)$ kullanmak ($0{,}3 \\cdot 0{,}2$)", uretir: "$0{,}75$" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "$P(A) = 0{,}3$, $P(B \\mid A) = 0{,}6$ ve $P(B \\mid A') = 0{,}2$ olduğuna göre $P(A \\mid B)$ kaçtır?",
        cevap: "$A$ yolu: $0{,}3 \\cdot 0{,}6 = 0{,}18$. $A'$ yolu: $0{,}7 \\cdot 0{,}2 = 0{,}14 \\Rightarrow P(A \\mid B) = \\frac{0{,}18}{0{,}32} = \\frac{9}{16}$",
      },
    },
    {
      id: "bayes10-04-torba-tersine",
      ad: "Çekilen topun hangi torbadan geldiği",
      aciklama:
        "İki torbadan biri seçilip top çekilmiş ve topun rengi görülmüştür; topun belirli bir torbadan gelmiş olma olasılığı sorulur. Koşul tersine döner: istenen torbanın yolu, o renge giden bütün yolların toplamına bölünür.",
      yontem: [
        "Her torba için \"torbayı seç ve o rengi çek\" yolunun olasılığını bul.",
        "Yolları toplayarak rengin toplam olasılığını bul.",
        "İstenen torbanın yolunu bu toplama böl.",
        "Kesri sadeleştir.",
      ],
      celdiriciler: [
        { hata: "Birinci torbada kırmızı çekme olasılığını yazmak", uretir: "$\\frac{3}{5}$" },
        { hata: "Payı bulup toplam olasılığa bölmemek", uretir: "$\\frac{3}{10}$" },
        { hata: "Kırmızı topları sayıp $\\frac{3}{4}$ demek (torba seçimini yok saymak)", uretir: "$\\frac{3}{4}$" },
      ],
      zorluk: "Zor",
      sikCikar: true,
      ornek: {
        soru: "Birinci torbada 3 kırmızı 2 mavi, ikinci torbada 1 kırmızı 2 mavi top vardır. Torbalardan biri eşit olasılıkla seçilip içinden bir top çekiliyor. Çekilen top kırmızı olduğuna göre birinci torbadan çekilmiş olma olasılığı kaçtır?",
        cevap: "Birinci torba yolu $\\frac{3}{10}$, ikinci torba yolu $\\frac{1}{6}$, toplam $\\frac{7}{15} \\Rightarrow \\frac{\\frac{3}{10}}{\\frac{7}{15}} = \\frac{9}{14}$",
      },
    },
    {
      id: "bayes10-05-fabrika",
      ad: "Hatalı ürün hangi makineden?",
      aciklama:
        "İki makinenin üretim payları ve hata oranları verilir; hatalı çıkan bir ürünün belirli bir makineden gelmiş olma olasılığı sorulur. Az üreten ama çok hata yapan makinenin payı, üretim payından büyük çıkabilir.",
      yontem: [
        "Her makine için üretim payı ile hata oranını çarp.",
        "İki sonucu toplayarak toplam hata olasılığını bul.",
        "İstenen makinenin sonucunu toplama böl.",
      ],
      celdiriciler: [
        { hata: "Makinenin üretim payını cevap diye yazmak", uretir: "$0{,}25$" },
        { hata: "Hata oranlarını üretim payıyla çarpmadan oranlamak ($\\frac{4}{6}$)", uretir: "$\\frac{2}{3}$" },
        { hata: "A'nın hata oranını yazmak", uretir: "$0{,}04$" },
      ],
      zorluk: "Zor",
      sikCikar: true,
      ornek: {
        soru: "Bir fabrikada ürünlerin %25'ini A makinesi, %75'ini B makinesi üretmektedir. A'nın ürettiklerinin %4'ü, B'nin ürettiklerinin %2'si hatalıdır. Rastgele seçilen bir ürün hatalı olduğuna göre A makinesinde üretilmiş olma olasılığı kaçtır?",
        cevap: "A yolu: $0{,}25 \\cdot 0{,}04 = 0{,}010$. B yolu: $0{,}75 \\cdot 0{,}02 = 0{,}015 \\Rightarrow \\frac{0{,}010}{0{,}025} = 0{,}4$",
      },
    },
    {
      id: "bayes10-06-test",
      ad: "Testi pozitif çıkan kişi gerçekten hasta mı?",
      aciklama:
        "Bir hastalığın görülme sıklığı, testin hastayı yakalama oranı ve sağlam kişide yanlış pozitif verme oranı bilinir. Pozitif çıkan birinin hasta olma olasılığı sorulur. Hastalık seyrekse sağlam kişilerden gelen yanlış pozitifler çok yer tutar ve sonuç beklenenden düşük çıkar.",
      yontem: [
        "Hasta ve pozitif yolunu hesapla: sıklık $\\times$ yakalama oranı.",
        "Sağlam ve pozitif yolunu hesapla: $(1 - \\text{sıklık}) \\times$ yanlış pozitif oranı.",
        "İki yolu toplayarak toplam pozitif olasılığını bul.",
        "Hasta yolunu toplama böl.",
      ],
      celdiriciler: [
        { hata: "Testin hastayı yakalama oranını cevap diye yazmak", uretir: "%90" },
        { hata: "Yalnız hasta ve pozitif yolunu yazmak", uretir: "%9" },
        { hata: "Hastalığın görülme sıklığını yazmak", uretir: "%10" },
      ],
      zorluk: "Zor",
      sikCikar: true,
      ornek: {
        soru: "Bir hastalık toplumun %10'unda görülmektedir. Bir test, hasta olanların %90'ında pozitif sonuç verirken sağlam olanların %10'unda da yanlışlıkla pozitif sonuç vermektedir. Testi pozitif çıkan bir kişinin gerçekten hasta olma olasılığı kaçtır?",
        cevap: "Hasta ve pozitif: $0{,}10 \\cdot 0{,}90 = 0{,}09$. Sağlam ve pozitif: $0{,}90 \\cdot 0{,}10 = 0{,}09 \\Rightarrow \\frac{0{,}09}{0{,}18} = \\frac{1}{2}$",
      },
    },
    {
      id: "bayes10-07-olumsuz-sonuc",
      ad: "Tümleyen sonuç üzerinden Bayes",
      aciklama:
        "Soru bu kez \"hatasız\" ya da \"negatif\" gibi tümleyen sonuç üzerinden sorulur. Dalların olasılıkları 1'den çıkarılarak yeniden yazılır; yöntem aynıdır: istenen yol bölü o sonuca giden bütün yollar.",
      yontem: [
        "Her dalda tümleyen oranı yaz: hatasız oranı $= 1 -$ hata oranı.",
        "Her makine için üretim payı ile hatasız oranını çarp.",
        "Yolları toplayarak toplam hatasız olasılığını bul.",
        "İstenen yolu toplama böl ve sadeleştir.",
      ],
      celdiriciler: [
        { hata: "Hatalı ürün için bulunan sonucu yazmak", uretir: "$0{,}4$" },
        { hata: "Makinenin üretim payını yazmak", uretir: "$0{,}25$" },
        { hata: "Payı bulup toplama bölmemek", uretir: "$0{,}24$" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      ornek: {
        soru: "Bir fabrikada ürünlerin %25'ini A makinesi, %75'ini B makinesi üretmektedir. A'nın ürettiklerinin %4'ü, B'nin ürettiklerinin %2'si hatalıdır. Rastgele seçilen bir ürün hatasız olduğuna göre A makinesinde üretilmiş olma olasılığı kaçtır?",
        cevap: "A yolu: $0{,}25 \\cdot 0{,}96 = 0{,}24$. B yolu: $0{,}75 \\cdot 0{,}98 = 0{,}735 \\Rightarrow \\frac{0{,}24}{0{,}975} = \\frac{16}{65}$",
      },
    },
  ],
};

export default kb;
