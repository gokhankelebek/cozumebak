import type { TopicSoruTipleri } from "./types";

// DOĞRU PARÇASINI BELLİ ORANDA BÖLME (10. sınıf · Analitik İnceleme). Orta
// nokta, uç noktayı geri bulma, paralelkenarda dördüncü köşe, içten bölme,
// ağırlık merkezi ve kenarortay. Arketipler MEB programındaki öğrenme
// çıktılarından ve okul sınavlarının alışılmış soru kalıplarından çıkarıldı
// (ÖSYM kataloğundan değil). Ordered easy→hard. Every örnek is hand-verified.
const kb: TopicSoruTipleri = {
  slug: "dogruyu-oranla-bolme-10",
  durum: "taslak",
  tipler: [
    {
      id: "oran10-01-orta-nokta",
      ad: "Orta nokta",
      aciklama:
        "Uç noktaları verilen bir doğru parçasının orta noktası istenir. Orta noktanın her koordinatı, uçların o koordinatlarının ortalamasıdır.",
      yontem: [
        "Apsisleri topla ve 2'ye böl.",
        "Ordinatları topla ve 2'ye böl.",
        "Negatif koordinatları işaretleriyle topla.",
      ],
      celdiriciler: [
        { hata: "Toplamları 2'ye bölmeyi unutmak", uretir: "$(4, 4)$" },
        { hata: "Koordinatları toplamak yerine çıkarıp yarıya bölmek", uretir: "$(5, -4)$" },
        { hata: "Yalnız apsisi 2'ye bölmek", uretir: "$(2, 4)$" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "$A(-3, 6)$ ve $B(7, -2)$ noktalarını birleştiren doğru parçasının orta noktasını bulunuz.",
        cevap: "$M = \\left(\\frac{-3 + 7}{2}, \\frac{6 + (-2)}{2}\\right) = (2, 2)$",
      },
    },
    {
      id: "oran10-02-uc-nokta",
      ad: "Orta noktadan diğer ucu bulma",
      aciklama:
        "Doğru parçasının bir ucu ve orta noktası verilir; diğer uç istenir. Orta nokta uçların ortalaması olduğundan $B = 2M - A$ bağıntısı koordinat koordinat uygulanır.",
      yontem: [
        "Orta noktanın koordinatlarını 2 ile çarp.",
        "Bilinen ucun koordinatlarını çıkar.",
        "Bulduğun ucu, orta noktayı yeniden hesaplayarak kontrol et.",
      ],
      celdiriciler: [
        { hata: "$A$ ile $M$'nin orta noktasını almak", uretir: "$\\left(\\frac{5}{2}, 1\\right)$" },
        { hata: "$2M - A$ yerine $2A - M$ hesaplamak", uretir: "$(7, -5)$" },
        { hata: "$6 - (-1)$ işleminde işaret hatası yapmak", uretir: "$(-2, 5)$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "$[AB]$ doğru parçasının orta noktası $M(1, 3)$ ve $A(4, -1)$ olduğuna göre $B$ noktasının koordinatlarını bulunuz.",
        cevap: "$B = 2M - A = (2 \\cdot 1 - 4, 2 \\cdot 3 - (-1)) = (-2, 7)$",
      },
    },
    {
      id: "oran10-03-agirlik-merkezi",
      ad: "Üçgenin ağırlık merkezi",
      aciklama:
        "Üç köşesi verilen üçgenin ağırlık merkezi istenir. Ağırlık merkezinin koordinatları, üç köşenin koordinatlarının ortalamasıdır; toplam 3'e bölünür.",
      yontem: [
        "Üç köşenin apsislerini topla ve 3'e böl.",
        "Üç köşenin ordinatlarını topla ve 3'e böl.",
        "Bir köşe bilinmiyorsa aynı eşitlikten o koordinatı çek.",
      ],
      celdiriciler: [
        { hata: "Toplamları 3 yerine 2'ye bölmek", uretir: "$\\left(3, \\frac{9}{2}\\right)$" },
        { hata: "Toplamları bölmeden bırakmak", uretir: "$(6, 9)$" },
        { hata: "Yalnız iki köşenin orta noktasını almak", uretir: "$(-1, 3)$" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "Köşeleri $A(2, 5)$, $B(-4, 1)$ ve $C(8, 3)$ olan üçgenin ağırlık merkezinin koordinatlarını bulunuz.",
        cevap: "$G = \\left(\\frac{2 - 4 + 8}{3}, \\frac{5 + 1 + 3}{3}\\right) = (2, 3)$",
      },
    },
    {
      id: "oran10-04-paralelkenar",
      ad: "Paralelkenarın dördüncü köşesi",
      aciklama:
        "$ABCD$ paralelkenarının üç köşesi verilir, dördüncüsü istenir. Köşegenler birbirini ortaladığından $[AC]$ ile $[BD]$'nin orta noktaları aynıdır; buradan $A + C = B + D$ bulunur.",
      yontem: [
        "Köşelerin sırasına bak: karşılıklı köşeler $A$–$C$ ve $B$–$D$'dir.",
        "$A + C = B + D$ eşitliğini koordinat koordinat yaz.",
        "$D = A + C - B$ hesapla.",
      ],
      celdiriciler: [
        { hata: "Karşılıklı köşeleri $A$–$B$ ve $C$–$D$ almak ($A + B - C$)", uretir: "$(-1, -2)$" },
        { hata: "$D = B + C - A$ hesaplamak", uretir: "$(11, 8)$" },
        { hata: "Köşegenin orta noktasını $D$ diye yazmak", uretir: "$\\left(4, \\frac{9}{2}\\right)$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "$ABCD$ paralelkenarında $A(1, 2)$, $B(5, 3)$ ve $C(7, 7)$ olduğuna göre $D$ köşesinin koordinatlarını bulunuz.",
        cevap: "$A + C = B + D \\Rightarrow D = (1 + 7 - 5, 2 + 7 - 3) = (3, 6)$",
      },
    },
    {
      id: "oran10-05-icten-bolme",
      ad: "Doğru parçasını verilen oranda içten bölen nokta",
      aciklama:
        "$[AB]$ üzerinde $|AP| : |PB| = k : l$ olacak biçimdeki $P$ noktası istenir. Ağırlıklar çapraz yazılır: $P = \\frac{l \\cdot A + k \\cdot B}{k + l}$. Oran büyükse $P$ noktası $B$'ye yakındır.",
      yontem: [
        "$k$ ve $l$'yi belirle; $|AP|$ $k$'ye, $|PB|$ $l$'ye karşılık gelir.",
        "$A$'nın koordinatlarını $l$ ile, $B$'nin koordinatlarını $k$ ile çarp.",
        "Topla ve $k + l$'ye böl.",
        "Kontrol et: $P$, payı büyük olan parçanın karşısındaki uca yakın olmalı.",
      ],
      celdiriciler: [
        { hata: "Ağırlıkları ters koymak ($k$'yi $A$ ile çarpmak)", uretir: "$(4, 4)$" },
        { hata: "Orta noktayı almak", uretir: "$\\left(\\frac{11}{2}, 5\\right)$" },
        { hata: "$k + l$'ye bölmeyi unutmak", uretir: "$(21, 18)$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "$A(1, 2)$ ve $B(10, 8)$ noktaları veriliyor. $[AB]$ üzerinde $|AP| : |PB| = 2 : 1$ olacak biçimdeki $P$ noktasını bulunuz.",
        cevap: "$P = \\left(\\frac{1 \\cdot 1 + 2 \\cdot 10}{3}, \\frac{1 \\cdot 2 + 2 \\cdot 8}{3}\\right) = (7, 6)$",
      },
    },
    {
      id: "oran10-06-es-parcalar",
      ad: "Doğru parçasını eş parçalara ayıran noktalar",
      aciklama:
        "Bir doğru parçası üç (ya da daha çok) eş parçaya ayrılır ve bölme noktaları istenir. Her adımda koordinatlar eşit miktarda değişir: adım = $\\frac{B - A}{\\text{parça sayısı}}$.",
      yontem: [
        "$x$ ve $y$'deki toplam değişimi bul: $B - A$.",
        "Değişimi parça sayısına bölerek bir adımı bul.",
        "$A$'dan başlayıp adımı ekleyerek bölme noktalarını sırayla yaz.",
        "Hangi noktanın istendiğine dikkat et ($A$'ya mı, $B$'ye mi yakın).",
      ],
      celdiriciler: [
        { hata: "$A$'ya yakın bölme noktasını yazmak", uretir: "$(5, 1)$" },
        { hata: "Orta noktayı almak", uretir: "$\\left(\\frac{13}{2}, 2\\right)$" },
        { hata: "Bir adımı $B$'den geriye almak yerine $B$'ye eklemek", uretir: "$(14, 7)$" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      ornek: {
        soru: "$A(2, -1)$ ve $B(11, 5)$ noktalarını birleştiren doğru parçası üç eş parçaya ayrılıyor. Bölme noktalarından $B$'ye yakın olanını bulunuz.",
        cevap: "Değişim $(9, 6)$, bir adım $(3, 2)$. Noktalar $(5, 1)$ ve $(8, 3)$ $\\Rightarrow$ $B$'ye yakın olan $(8, 3)$",
      },
    },
    {
      id: "oran10-07-kenarortay",
      ad: "Kenarortay uzunluğu",
      aciklama:
        "Köşeleri verilen üçgende bir kenarortayın uzunluğu sorulur. Önce karşı kenarın orta noktası bulunur, sonra köşe ile bu nokta arasındaki uzaklık hesaplanır.",
      yontem: [
        "Kenarortayın indiği kenarı belirle: $A$'dan çıkan kenarortay $[BC]$'ye iner.",
        "O kenarın orta noktasını bul.",
        "Köşe ile orta nokta arasındaki uzaklığı uzaklık formülüyle hesapla.",
      ],
      celdiriciler: [
        { hata: "$[BC]$'nin orta noktasında toplamları 2'ye bölmemek", uretir: "$\\sqrt{5}$" },
        { hata: "$[AB]$'nin orta noktasını $(2, 3)$ bulup $C$'ye uzaklığını hesaplamak", uretir: "4" },
        { hata: "Uzaklıkta karekök almayı unutmak", uretir: "25" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      kombinasyon: ["iki-nokta-uzaklik-10", "ucgende-yardimci-elemanlar-10"],
      ornek: {
        soru: "Köşeleri $A(6, 5)$, $B(-2, 1)$ ve $C(6, 3)$ olan üçgende $A$ köşesinden çizilen kenarortayın uzunluğu kaç birimdir?",
        cevap: "$[BC]$'nin orta noktası $D(2, 2) \\Rightarrow |AD| = \\sqrt{(6 - 2)^2 + (5 - 2)^2} = \\sqrt{25} = 5$",
      },
    },
  ],
};

export default kb;
