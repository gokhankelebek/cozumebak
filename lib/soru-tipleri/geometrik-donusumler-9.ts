import type { TopicSoruTipleri } from "./types";

// GEOMETRİK DÖNÜŞÜMLER (9. sınıf · Eşlik ve Benzerlik). Koordinat düzleminde
// öteleme, yansıma, dönme, bileşik dönüşümler ve dönüşümlerin eşliği
// koruması. Arketipler MEB programındaki öğrenme çıktılarından ve okul
// sınavlarının alışılmış soru kalıplarından çıkarıldı (ÖSYM kataloğundan
// değil). Ordered easy→hard. Every örnek is hand-verified.
const kb: TopicSoruTipleri = {
  slug: "geometrik-donusumler-9",
  durum: "taslak",
  tipler: [
    {
      id: "donusum9-01-oteleme",
      ad: "Noktanın ötelenmesi",
      aciklama:
        "Bir nokta sağa–sola ve yukarı–aşağı belirli birimler ötelenir; görüntüsü istenir. Sağa ve yukarı gitmek toplama, sola ve aşağı gitmek çıkarmadır; yatay hareket $x$'i, dikey hareket $y$'yi değiştirir.",
      yontem: [
        "Yatay hareketi $x$'e uygula: sağa $+$, sola $-$.",
        "Dikey hareketi $y$'ye uygula: yukarı $+$, aşağı $-$.",
        "Yeni koordinatları yaz.",
      ],
      celdiriciler: [
        { hata: "Yönleri ters almak (sağa $-$, aşağı $+$)", uretir: "$(-8, 8)$" },
        { hata: "Aşağı ötelemeyi toplama yapmak", uretir: "$(4, 8)$" },
        { hata: "Yatay hareketi $y$'ye, dikey hareketi $x$'e uygulamak", uretir: "$(-5, 11)$" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "$A(-2, 5)$ noktası 6 birim sağa ve 3 birim aşağı ötelenirse görüntüsü hangi nokta olur?",
        cevap: "$(-2 + 6, 5 - 3) = (4, 2)$",
      },
    },
    {
      id: "donusum9-02-yansima",
      ad: "Eksene ya da orijine göre yansıma",
      aciklama:
        "Bir noktanın $x$ eksenine, $y$ eksenine ya da orijine göre yansıması istenir. $x$ eksenine göre yansımada $y$'nin, $y$ eksenine göre yansımada $x$'in işareti değişir; orijine göre ikisi de değişir.",
      yontem: [
        "Hangi eksene göre yansıtıldığını belirle.",
        "O eksenin adını taşıyan koordinat aynı kalır, diğerinin işareti değişir.",
        "Orijine göre yansımada iki koordinatın da işaretini değiştir.",
      ],
      celdiriciler: [
        { hata: "$y$ eksenine göre yansımada $y$'nin işaretini değiştirmek", uretir: "$(4, 7)$" },
        { hata: "İki koordinatın da işaretini değiştirmek", uretir: "$(-4, 7)$" },
        { hata: "Koordinatların yerini değiştirmek", uretir: "$(-7, 4)$" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "$P(4, -7)$ noktasının $y$ eksenine göre yansıması hangi noktadır?",
        cevap: "$y$ eksenine göre yansımada $x$'in işareti değişir: $(-4, -7)$",
      },
    },
    {
      id: "donusum9-03-otelemeyi-bulma",
      ad: "Görüntüden ötelemeyi bulma",
      aciklama:
        "Bir noktanın kendisi ve ötelenmiş görüntüsü verilir; aynı ötelemenin başka bir noktaya uygulanması istenir. Öteleme miktarı, görüntüden noktanın koordinatları çıkarılarak bulunur ve her noktaya aynen uygulanır.",
      yontem: [
        "Öteleme miktarını bul: görüntü $-$ nokta ($x$ ve $y$ için ayrı ayrı).",
        "İşaretleri yorumla: negatif $x$ sola, pozitif $y$ yukarı demektir.",
        "Aynı miktarları ikinci noktanın koordinatlarına ekle.",
      ],
      celdiriciler: [
        { hata: "Farkı ters almak (nokta $-$ görüntü)", uretir: "$(9, -3)$" },
        { hata: "Yalnız $x$'i ötelemek", uretir: "$(1, -1)$" },
        { hata: "İkinci noktayı $A'$ ile aynı noktaya taşımak", uretir: "$(-3, 6)$" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "Bir öteleme $A(1, 4)$ noktasını $A'(-3, 6)$ noktasına götürmektedir. Aynı öteleme $B(5, -1)$ noktasını hangi noktaya götürür?",
        cevap: "Öteleme: $x$'te $-3 - 1 = -4$, $y$'de $6 - 4 = +2 \\Rightarrow B'(5 - 4, -1 + 2) = (1, 1)$",
      },
    },
    {
      id: "donusum9-04-donme",
      ad: "Orijin etrafında dönme",
      aciklama:
        "Bir nokta orijin etrafında $90^\\circ$, $180^\\circ$ ya da $270^\\circ$ döndürülür. Saat yönünün tersine $90^\\circ$ dönmede $(x, y) \\to (-y, x)$; $180^\\circ$ dönmede $(x, y) \\to (-x, -y)$; $270^\\circ$ dönmede $(x, y) \\to (y, -x)$ olur.",
      yontem: [
        "Dönme açısını ve yönünü belirle.",
        "$90^\\circ$ için koordinatların yerini değiştir, sonra yeni $x$'in işaretini değiştir.",
        "$180^\\circ$ için yalnız iki işareti değiştir.",
        "Sonucun doğru bölgede olduğunu kabaca kontrol et.",
      ],
      celdiriciler: [
        { hata: "Saat yönünde döndürmek", uretir: "$(2, -5)$" },
        { hata: "$90^\\circ$ yerine $180^\\circ$ döndürmek", uretir: "$(-5, -2)$" },
        { hata: "Koordinatların yerini değiştirip işaret değiştirmemek", uretir: "$(2, 5)$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "$R(5, 2)$ noktası orijin etrafında saat yönünün tersine $90^\\circ$ döndürülürse görüntüsü hangi nokta olur?",
        cevap: "$(x, y) \\to (-y, x) \\Rightarrow R'(-2, 5)$",
      },
    },
    {
      id: "donusum9-05-bilesik",
      ad: "Art arda iki dönüşüm",
      aciklama:
        "Bir noktaya sırayla iki dönüşüm uygulanır. İkinci dönüşüm başlangıç noktasına değil, ilk dönüşümün sonucuna uygulanır; sıra değişirse sonuç da değişebilir.",
      yontem: [
        "İlk dönüşümü uygula ve ara noktayı yaz.",
        "İkinci dönüşümü ara noktaya uygula.",
        "Soruda verilen sırayı değiştirme.",
      ],
      celdiriciler: [
        { hata: "Dönüşümleri ters sırayla uygulamak (önce öteleme)", uretir: "$(-2, 2)$" },
        { hata: "İkinci dönüşümü başlangıç noktasına uygulamak", uretir: "$(-2, -2)$" },
        { hata: "Yansımada $x$'in işaretini değiştirmek", uretir: "$(-6, -2)$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "$A(2, -3)$ noktası önce $x$ eksenine göre yansıtılıyor, sonra 4 birim sola ve 1 birim yukarı öteleniyor. Son görüntü hangi noktadır?",
        cevap: "Yansıma: $(2, 3)$. Öteleme: $(2 - 4, 3 + 1) = (-2, 4)$",
      },
    },
    {
      id: "donusum9-06-donusumu-tanima",
      ad: "Hangi dönüşüm uygulanmış?",
      aciklama:
        "Bir nokta ile görüntüsü verilir ve hangi dönüşümün uygulandığı sorulur. Koordinatlar yer değiştirmişse dönme, yalnız işaret değişmişse yansıma (ya da $180^\\circ$ dönme), sayılar değişmişse öteleme düşünülür.",
      yontem: [
        "Koordinatların yer değiştirip değiştirmediğine bak.",
        "Yer değiştirmişse $90^\\circ$ ya da $270^\\circ$ dönme kurallarını dene.",
        "Yalnız bir işaret değişmişse eksene göre yansıma, ikisi değişmişse orijine göre yansımadır.",
        "Bulduğun kuralı noktaya uygulayıp görüntüyü verdiğini kontrol et.",
      ],
      celdiriciler: [
        { hata: "Koordinatlar yer değiştirdiği hâlde yansıma demek", uretir: "$x$ eksenine göre yansıma" },
        { hata: "Dönme yönünü ters söylemek", uretir: "Saat yönünde $90^\\circ$ dönme" },
        { hata: "İki işaretin de değiştiğini sanmak", uretir: "Orijine göre yansıma" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "$A(3, -4)$ noktasını $A'(4, 3)$ noktasına götüren, orijin merkezli dönüşüm hangisidir?",
        cevap: "$(x, y) \\to (-y, x)$ kuralı $(3, -4)$'ü $(4, 3)$'e götürür $\\Rightarrow$ orijin etrafında saat yönünün tersine $90^\\circ$ dönme",
      },
    },
    {
      id: "donusum9-07-eslik",
      ad: "Dönüşüm altında uzunluk ve çevre",
      aciklama:
        "Köşeleri verilen bir üçgene öteleme, yansıma ya da dönme uygulanır ve görüntünün köşeleri, bir kenar uzunluğu ya da çevresi sorulur. Bu üç dönüşüm uzunlukları ve açıları korur; görüntü üçgen ilk üçgenle eştir.",
      yontem: [
        "Dönüşümü her köşeye ayrı ayrı uygula.",
        "Uzunluk ya da çevre için ilk üçgenin ölçülerini hesapla.",
        "Görüntünün ölçülerinin aynı olduğunu yaz; yeniden hesaplamaya gerek yoktur.",
      ],
      celdiriciler: [
        { hata: "Yansımanın şekli büyüttüğünü düşünmek", uretir: "$24$" },
        { hata: "Negatif koordinatlar yüzünden uzunluğu negatif yazmak", uretir: "$-12$" },
        { hata: "Hipotenüsü hesaplamayıp yalnız dik kenarları toplamak", uretir: "$7$" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      kombinasyon: ["ucgende-eslik-benzerlik-9"],
      ornek: {
        soru: "Köşeleri $A(1, 1)$, $B(4, 1)$ ve $C(1, 5)$ olan üçgen $y$ eksenine göre yansıtılıyor. Görüntü üçgenin köşelerini ve çevresini bulunuz.",
        cevap: "$A'(-1, 1)$, $B'(-4, 1)$, $C'(-1, 5)$. Kenarlar 3, 4 ve 5 birimdir; yansıma uzunlukları korur $\\Rightarrow$ çevre $12$",
      },
    },
  ],
};

export default kb;
