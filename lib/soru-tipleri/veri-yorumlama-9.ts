import type { TopicSoruTipleri } from "./types";

// VERİ YORUMLAMA (9. sınıf · İstatistiksel Araştırma Süreci). Daire
// grafiğinde açı–yüzde–sayı dönüşümleri, eksik dilim, ortalama ile ortanca
// arasında seçim ve yanıltıcı sunumlar. Arketipler MEB programındaki öğrenme
// çıktılarından ve okul sınavlarının alışılmış soru kalıplarından çıkarıldı
// (ÖSYM kataloğundan değil). Ordered easy→hard. Every örnek is hand-verified.
const kb: TopicSoruTipleri = {
  slug: "veri-yorumlama-9",
  durum: "taslak",
  tipler: [
    {
      id: "yorum9-01-sayidan-aci",
      ad: "Kişi sayısından dilim açısı",
      aciklama:
        "Toplam kişi sayısı ve bir seçeneği işaretleyenlerin sayısı verilir; daire grafiğinde bu seçeneğin dilim açısı sorulur. Parçanın bütüne oranı $360^\\circ$ ile çarpılır.",
      yontem: [
        "$\\frac{\\text{Parça}}{\\text{toplam}}$ oranını yaz ve sadeleştir.",
        "Oranı $360^\\circ$ ile çarp.",
        "Yüzde isteniyorsa aynı oranı 100 ile çarp.",
      ],
      celdiriciler: [
        { hata: "Oranı 360 yerine 100 ile çarpmak", uretir: "$25^\\circ$" },
        { hata: "Kişi sayısını doğrudan açı diye yazmak", uretir: "$45^\\circ$" },
        { hata: "Oranı ters kurmak ($\\frac{180}{45}$)", uretir: "$4^\\circ$" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "180 kişinin katıldığı bir ankette 45 kişi \"yürüyüş\" seçeneğini işaretlemiştir. Daire grafiğinde bu seçeneğin dilim açısı kaç derecedir?",
        cevap: "$\\frac{45}{180} = \\frac{1}{4} \\Rightarrow \\frac{1}{4} \\cdot 360^\\circ = 90^\\circ$",
      },
    },
    {
      id: "yorum9-02-acidan-sayi",
      ad: "Dilim açısından kişi sayısı",
      aciklama:
        "Daire grafiğinde bir dilimin açısı ve toplam kişi sayısı verilir; o dilimdeki kişi sayısı sorulur. Açının $360^\\circ$'ye oranı toplam kişi sayısıyla çarpılır.",
      yontem: [
        "$\\frac{\\text{Açı}}{360}$ oranını yaz ve sadeleştir.",
        "Oranı toplam kişi sayısıyla çarp.",
        "Sonucun toplamdan küçük bir tam sayı olduğunu kontrol et.",
      ],
      celdiriciler: [
        { hata: "Açıyı doğrudan kişi sayısı saymak", uretir: "72" },
        { hata: "Açıyı yüzde sanmak (300'ün %72'si)", uretir: "216" },
        { hata: "Açıyı 360 yerine 180'e bölmek", uretir: "120" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "300 kişinin katıldığı bir anketin daire grafiğinde \"bisiklet\" diliminin açısı $72^\\circ$'dir. Bu seçeneği kaç kişi işaretlemiştir?",
        cevap: "$\\frac{72}{360} = \\frac{1}{5} \\Rightarrow 300 \\cdot \\frac{1}{5} = 60$ kişi",
      },
    },
    {
      id: "yorum9-03-yuzde-aci",
      ad: "Yüzde ile açı arasında geçiş",
      aciklama:
        "Bir dilimin yüzdesi verilip açısı ya da açısı verilip yüzdesi sorulur. Tam daire hem $360^\\circ$ hem %100'dür: $\\frac{\\text{açı}}{360} = \\frac{\\text{yüzde}}{100}$. Her %1, $3{,}6^\\circ$'ye karşılık gelir.",
      yontem: [
        "$\\frac{\\text{açı}}{360} = \\frac{\\text{yüzde}}{100}$ orantısını kur.",
        "Yüzdeden açıya geçerken $3{,}6$ ile çarp.",
        "Açıdan yüzdeye geçerken $3{,}6$'ya böl.",
      ],
      celdiriciler: [
        { hata: "Yüzdeyi doğrudan derece saymak", uretir: "$45^\\circ$" },
        { hata: "$3{,}6$ ile çarpmak yerine $3{,}6$'ya bölmek", uretir: "$12{,}5^\\circ$" },
        { hata: "Tam daireyi $180^\\circ$ almak", uretir: "$81^\\circ$" },
      ],
      zorluk: "Kolay",
      sikCikar: false,
      ornek: {
        soru: "Bir daire grafiğinde ankete katılanların %45'ini gösteren dilimin açısı kaç derecedir?",
        cevap: "$\\frac{45}{100} \\cdot 360^\\circ = 162^\\circ$",
      },
    },
    {
      id: "yorum9-04-eksik-dilim",
      ad: "Eksik dilimi bulma",
      aciklama:
        "Daire grafiğinde dilimlerin bir kısmı açı, bir kısmı yüzde olarak verilir ve kalan dilim sorulur. Önce hepsi aynı birime çevrilir; dilimlerin toplamı $360^\\circ$ (ya da %100) olmalıdır.",
      yontem: [
        "Bütün dilimleri aynı birime çevir (hepsi derece ya da hepsi yüzde).",
        "Bilinen dilimleri topla.",
        "Toplamı $360^\\circ$'den (ya da %100'den) çıkar.",
        "İstenen birime çevir.",
      ],
      celdiriciler: [
        { hata: "%25'i dereceye çevirmeden $25^\\circ$ diye çıkarmak ($360 - 241$)", uretir: "$119^\\circ$" },
        { hata: "Açıyı bulup yüzdeye çevirmeden yazmak", uretir: "%54" },
        { hata: "$C$ dilimini hesaba katmamak ($360^\\circ - 216^\\circ = 144^\\circ$)", uretir: "%40" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "Dört dilimli bir daire grafiğinde $A$ dilimi $90^\\circ$, $B$ dilimi $126^\\circ$, $C$ dilimi ise bütünün %25'idir. $D$ dilimi bütünün yüzde kaçıdır?",
        cevap: "$C$ = %25 $= 90^\\circ$. $D = 360^\\circ - (90^\\circ + 126^\\circ + 90^\\circ) = 54^\\circ \\Rightarrow \\frac{54}{360}$ = %15",
      },
    },
    {
      id: "yorum9-05-ortalama-ortanca",
      ad: "Ortalama mı, ortanca mı?",
      aciklama:
        "İçinde uç değer bulunan bir veri grubu verilir ve hangi ölçünün veriyi daha iyi temsil ettiği sorulur. Uç değer ortalamayı kendine doğru çeker; ortanca bundan pek etkilenmez.",
      yontem: [
        "Ortalamayı hesapla.",
        "Verileri sıralayıp ortancayı bul.",
        "Verilerin çoğunun hangi değere yakın olduğuna bak.",
        "Uç değer varsa ortancayı seç ve nedenini yaz.",
      ],
      celdiriciler: [
        { hata: "Ortalamayı her durumda en iyi ölçü saymak", uretir: "Ortalama (12)" },
        { hata: "Uç değeri veri grubundan atıp ortalamayı yeniden hesaplamak", uretir: "Ortalama (4)" },
        { hata: "İki ölçüyü eşit derecede uygun bulmak", uretir: "İkisi de uygundur" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      kombinasyon: ["tek-degiskenli-veri-9"],
      ornek: {
        soru: "Bir sokaktaki beş evde yaşayan kişi sayıları 3, 4, 4, 5 ve 44'tür (sonuncusu bir öğrenci yurdudur). Ortalama mı, ortanca mı bu veriyi daha iyi temsil eder?",
        cevap: "Ortalama $\\frac{60}{5} = 12$, ortanca 4. Evlerin dördünde 3–5 kişi yaşıyor; 44 uç değerdir $\\Rightarrow$ ortanca (4) daha iyi temsil eder",
      },
    },
    {
      id: "yorum9-06-kesik-eksen",
      ad: "Kesik eksenli sütun grafiği",
      aciklama:
        "Dikey ekseni 0'dan başlamayan bir sütun grafiği anlatılır ve grafiğin yanıltıcı olup olmadığı sorulur. Sütun boyları, değerlerin eksenin başlangıcından farkını gösterir; küçük farklar olduğundan büyük görünür.",
      yontem: [
        "Dikey eksenin hangi değerden başladığına bak.",
        "Her sütunun görünen boyunu bul: değer − eksenin başlangıcı.",
        "Görünen boyların oranını gerçek değerlerin oranıyla karşılaştır.",
        "Oranlar uyuşmuyorsa grafiğin yanıltıcı olduğunu ve nedenini yaz.",
      ],
      celdiriciler: [
        { hata: "Sütun boylarının oranını gerçek oran saymak", uretir: "$A$'nın satışı $B$'nin 2 katıdır" },
        { hata: "Değerler doğru yazıldığı için grafiği yanıltıcı bulmamak", uretir: "Yanıltıcı değildir" },
        { hata: "Görünen boyları satış miktarı sanmak", uretir: "$A$ 10, $B$ 5 birim satmıştır" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "Bir sütun grafiğinde dikey eksen 40'tan başlamaktadır. $A$ mağazasının satışı 50, $B$ mağazasının satışı 45 birimdir. Grafikte $A$'nın sütunu $B$'ninkinin kaç katı görünür? Grafik yanıltıcı mıdır?",
        cevap: "Görünen boylar $50 - 40 = 10$ ve $45 - 40 = 5 \\Rightarrow$ 2 katı görünür. Gerçekte $\\frac{50}{45} \\approx 1{,}1$ kat; grafik yanıltıcıdır",
      },
    },
    {
      id: "yorum9-07-yuzde-sayi",
      ad: "Yüzde artış ile sayı artışını ayırt etme",
      aciklama:
        "İki grubun değişimi biri yüzdeyle, diğeri sayıyla (ya da ikisi de yüzdeyle) anlatılır ve hangisinde daha çok artış olduğu sorulur. Yüzde, başlangıç değerine bağlıdır; başlangıç bilinmeden yüzdeler sayı olarak karşılaştırılamaz.",
      yontem: [
        "Her grubun başlangıç ve bitiş değerini yaz.",
        "Sayı olarak artışı bul: bitiş − başlangıç.",
        "Yüzde olarak artışı bul: $\\frac{\\text{artış}}{\\text{başlangıç}}$.",
        "Sorunun sayıyı mı yüzdeyi mi sorduğuna göre karşılaştır.",
      ],
      celdiriciler: [
        { hata: "Yüzdesi büyük olanı sayıca da büyük saymak", uretir: "$A$ kulübü" },
        { hata: "Yüzdeyi bitiş değerine göre hesaplamak ($\\frac{10}{30}$)", uretir: "$A$'da artış yaklaşık %33" },
        { hata: "Yüzdeleri kişi sayısı gibi okumak (50 kişi ve 20 kişi)", uretir: "$A$'da 50 kişi artmıştır" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      ornek: {
        soru: "$A$ kulübünün üye sayısı 20'den 30'a, $B$ kulübünün üye sayısı 200'den 240'a çıkmıştır. Hangi kulüpte yüzde olarak, hangisinde kişi sayısı olarak daha çok artış olmuştur?",
        cevap: "$A$: 10 kişi, %50 artış. $B$: 40 kişi, %20 artış $\\Rightarrow$ yüzde olarak $A$'da, kişi sayısı olarak $B$'de artış daha çoktur",
      },
    },
  ],
};

export default kb;
