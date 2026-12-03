import type { TopicSoruTipleri } from "./types";

// BAĞIMLI VE BAĞIMSIZ OLAYLAR (10. sınıf · Veriden Olasılığa). Bağımsız
// olaylarda çarpma kuralı, bağımsızlık kontrolü, geri koyarak–koymadan
// çekiliş, "yalnız biri" ve "en az bir" soruları. Arketipler MEB
// programındaki öğrenme çıktılarından ve okul sınavlarının alışılmış soru
// kalıplarından çıkarıldı (ÖSYM kataloğundan değil). Ordered easy→hard. Every
// örnek is hand-verified.
const kb: TopicSoruTipleri = {
  slug: "bagimli-bagimsiz-olaylar-10",
  durum: "taslak",
  tipler: [
    {
      id: "bagimsiz10-01-carpma-kurali",
      ad: "Bağımsız iki olayın birlikte gerçekleşmesi",
      aciklama:
        "Birbirini etkilemeyen iki deney (zar ile para, iki ayrı zar) birlikte yapılır ve iki sonucun birlikte gelme olasılığı sorulur. Bağımsız olaylarda $P(A \\cap B) = P(A) \\cdot P(B)$'dir.",
      yontem: [
        "Olayların birbirini etkilemediğini gör.",
        "Her olayın olasılığını ayrı ayrı bul.",
        "İki olasılığı çarp.",
      ],
      celdiriciler: [
        { hata: "Olasılıkları çarpmak yerine toplamak", uretir: "$\\frac{5}{6}$" },
        { hata: "\"4'ten büyük\" için 4'ü de saymak ($\\frac{3}{6}$)", uretir: "$\\frac{1}{4}$" },
        { hata: "Zarda yalnız tek bir yüzü saymak ($\\frac{1}{6}$)", uretir: "$\\frac{1}{12}$" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "Bir zar ile bir madenî para birlikte atılıyor. Zarın 4'ten büyük, paranın tura gelme olasılığı kaçtır?",
        cevap: "$P(\\text{4'ten büyük}) = \\frac{2}{6} = \\frac{1}{3}$, $P(\\text{tura}) = \\frac{1}{2} \\Rightarrow \\frac{1}{3} \\cdot \\frac{1}{2} = \\frac{1}{6}$",
      },
    },
    {
      id: "bagimsiz10-02-bagimsizlik-kontrolu",
      ad: "Olaylar bağımsız mı?",
      aciklama:
        "$P(A)$, $P(B)$ ve $P(A \\cap B)$ verilir; olayların bağımsız olup olmadığı sorulur. Ölçüt tektir: $P(A) \\cdot P(B)$ çarpımı kesişimin olasılığına eşitse olaylar bağımsızdır.",
      yontem: [
        "$P(A) \\cdot P(B)$ çarpımını hesapla.",
        "Sonucu verilen $P(A \\cap B)$ ile karşılaştır.",
        "Eşitse bağımsız, değilse bağımlı de.",
        "İstersen $P(A \\mid B) = P(A)$ olup olmadığına bakarak doğrula.",
      ],
      celdiriciler: [
        { hata: "Kesişim boş değil diye olayları bağımlı saymak", uretir: "Bağımlı" },
        { hata: "Bağımsızlığı ayrık olmakla karıştırmak", uretir: "Bağımsız değil; çünkü $P(A \\cap B) \\ne 0$" },
        { hata: "Çarpım yerine toplamı kesişimle karşılaştırmak ($0{,}9 \\ne 0{,}2$)", uretir: "Bağımlı" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "$P(A) = 0{,}4$, $P(B) = 0{,}5$ ve $P(A \\cap B) = 0{,}2$ olduğuna göre $A$ ve $B$ olayları bağımsız mıdır?",
        cevap: "$P(A) \\cdot P(B) = 0{,}4 \\cdot 0{,}5 = 0{,}2 = P(A \\cap B) \\Rightarrow$ olaylar bağımsızdır",
      },
    },
    {
      id: "bagimsiz10-03-geri-koyarak-koymadan",
      ad: "Geri koyarak ve geri koymadan çekiliş",
      aciklama:
        "Aynı torbadan iki top çekilir; olasılık bir kez geri koyarak, bir kez geri koymadan sorulur. Geri koyarak çekilişte olaylar bağımsızdır ve ikinci olasılık değişmez; geri koymadan çekilişte bağımlıdır ve sayılar azalır.",
      yontem: [
        "\"Geri koyarak\" mı \"geri koymadan\" mı olduğunu belirle.",
        "Geri koyarak: aynı olasılığı iki kez çarp.",
        "Geri koymadan: ikinci çekilişte toplamı ve o renkteki top sayısını bir azalt.",
        "Sonuçları sadeleştir.",
      ],
      celdiriciler: [
        { hata: "İki durumda da sayıları sabit tutmak", uretir: "$\\frac{4}{25}$ ve $\\frac{4}{25}$" },
        { hata: "İki durumda da sayıları azaltmak", uretir: "$\\frac{2}{15}$ ve $\\frac{2}{15}$" },
        { hata: "Geri koymadan çekilişte yalnız paydayı azaltmak ($\\frac{4}{10} \\cdot \\frac{4}{9}$)", uretir: "$\\frac{8}{45}$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      kombinasyon: ["kosullu-olasilik"],
      ornek: {
        soru: "Bir torbada 4 kırmızı ve 6 beyaz top vardır. Art arda çekilen iki topun da kırmızı olma olasılığını, çekilen top (a) geri konuluyorsa, (b) geri konulmuyorsa bulunuz.",
        cevap: "(a) $\\frac{4}{10} \\cdot \\frac{4}{10} = \\frac{4}{25}$. (b) $\\frac{4}{10} \\cdot \\frac{3}{9} = \\frac{2}{15}$",
      },
    },
    {
      id: "bagimsiz10-04-en-az-bir",
      ad: "\"En az bir\" olasılığı",
      aciklama:
        "Bağımsız denemelerde olayın en az bir kez gerçekleşme olasılığı sorulur. Doğrudan saymak yerine tümleyen kullanılır: $P(\\text{en az bir}) = 1 - P(\\text{hiçbiri})$.",
      yontem: [
        "Her denemede olayın gerçekleşmeme olasılığını bul.",
        "Bunları çarparak \"hiçbiri\" olasılığını bul.",
        "Sonucu 1'den çıkar.",
      ],
      celdiriciler: [
        { hata: "Olasılıkları toplamak", uretir: "$1{,}3$" },
        { hata: "\"İkisi de\" olasılığını yazmak", uretir: "$0{,}42$" },
        { hata: "\"Hiçbiri\" olasılığını 1'den çıkarmayı unutmak", uretir: "$0{,}12$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "İki atıcıdan birinin hedefi vurma olasılığı $0{,}7$, diğerininki $0{,}6$'dır ve atışlar birbirinden bağımsızdır. Birer atış yapıldığında hedefin en az bir kez vurulma olasılığı kaçtır?",
        cevap: "$P(\\text{hiçbiri}) = 0{,}3 \\cdot 0{,}4 = 0{,}12 \\Rightarrow P(\\text{en az bir}) = 1 - 0{,}12 = 0{,}88$",
      },
    },
    {
      id: "bagimsiz10-05-yalniz-biri",
      ad: "Yalnız birinin gerçekleşmesi",
      aciklama:
        "Bağımsız iki olaydan yalnız birinin gerçekleşme olasılığı sorulur. İki ayrı durum vardır: birinci gerçekleşir ikinci gerçekleşmez, ya da tersi. Her durum çarpılarak bulunur ve durumlar toplanır.",
      yontem: [
        "Her olayın gerçekleşmeme olasılığını yaz ($1 - p$).",
        "\"$A$ olur, $B$ olmaz\" durumunu çarp.",
        "\"$A$ olmaz, $B$ olur\" durumunu çarp.",
        "İki sonucu topla.",
      ],
      celdiriciler: [
        { hata: "Yalnız bir durumu hesaplamak ($0{,}7 \\cdot 0{,}4$)", uretir: "$0{,}28$" },
        { hata: "\"İkisi de\" olasılığını yazmak", uretir: "$0{,}42$" },
        { hata: "\"En az bir\" olasılığını yazmak", uretir: "$0{,}88$" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "İki atıcıdan birinin hedefi vurma olasılığı $0{,}7$, diğerininki $0{,}6$'dır ve atışlar birbirinden bağımsızdır. Birer atış yapıldığında hedefi yalnız birinin vurma olasılığı kaçtır?",
        cevap: "$0{,}7 \\cdot 0{,}4 + 0{,}3 \\cdot 0{,}6 = 0{,}28 + 0{,}18 = 0{,}46$",
      },
    },
    {
      id: "bagimsiz10-06-bilesimden-olasilik",
      ad: "Bağımsız olaylarda birleşimden olasılık bulma",
      aciklama:
        "$A$ ve $B$ bağımsızdır; $P(A)$ ve $P(A \\cup B)$ verilir, $P(B)$ istenir. $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$ eşitliğinde kesişim yerine $P(A) \\cdot P(B)$ yazılır.",
      yontem: [
        "$P(A \\cup B) = P(A) + P(B) - P(A) \\cdot P(B)$ yaz.",
        "$P(B) = p$ de ve bilinenleri yerine koy.",
        "$p$'li terimleri bir araya getir.",
        "Denklemi çöz ve sonucun 0 ile 1 arasında olduğunu kontrol et.",
      ],
      celdiriciler: [
        { hata: "Olayları ayrık sanıp kesişimi 0 almak", uretir: "$0{,}3$" },
        { hata: "Kesişimi çıkarmak yerine eklemek", uretir: "$0{,}2$" },
        { hata: "$P(A \\cup B) = P(A) \\cdot P(B)$ yazmak", uretir: "$1{,}6$" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      ornek: {
        soru: "$A$ ve $B$ bağımsız olaylardır. $P(A) = 0{,}5$ ve $P(A \\cup B) = 0{,}8$ olduğuna göre $P(B)$ kaçtır?",
        cevap: "$0{,}8 = 0{,}5 + p - 0{,}5p \\Rightarrow 0{,}5p = 0{,}3 \\Rightarrow P(B) = 0{,}6$",
      },
    },
    {
      id: "bagimsiz10-07-uc-asamali",
      ad: "Geri koymadan üç çekilişte \"en az bir\"",
      aciklama:
        "Geri koymadan üç nesne seçilir ve en az birinin belirli türde olma olasılığı sorulur. Olaylar bağımlıdır; \"hiçbiri\" olasılığı her adımda sayılar azaltılarak bulunur ve 1'den çıkarılır.",
      yontem: [
        "Tümleyeni yaz: seçilenlerin hiçbiri o türden değil.",
        "Üç çekilişin olasılığını, her adımda payı ve paydayı bir azaltarak yaz.",
        "Üç kesri çarp ve sadeleştir.",
        "Sonucu 1'den çıkar.",
      ],
      celdiriciler: [
        { hata: "\"Hiçbiri\" olasılığını cevap diye yazmak", uretir: "$\\frac{5}{28}$" },
        { hata: "Sayıları azaltmadan $1 - \\left(\\frac{5}{8}\\right)^3$ hesaplamak", uretir: "$\\frac{387}{512}$" },
        { hata: "Tek çekilişte bozuk gelme olasılığını yazmak", uretir: "$\\frac{3}{8}$" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      ornek: {
        soru: "Bir kutudaki 8 ampulün 3'ü bozuktur. Kutudan geri koymadan rastgele 3 ampul seçiliyor. Seçilenlerden en az birinin bozuk olma olasılığı kaçtır?",
        cevap: "$P(\\text{hiçbiri bozuk değil}) = \\frac{5}{8} \\cdot \\frac{4}{7} \\cdot \\frac{3}{6} = \\frac{5}{28} \\Rightarrow 1 - \\frac{5}{28} = \\frac{23}{28}$",
      },
    },
  ],
};

export default kb;
