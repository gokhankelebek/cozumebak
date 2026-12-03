import type { TopicSoruTipleri } from "./types";

// ÇEMBERDE AÇILAR (11. sınıf · Çember ve Daire). Merkez açı, çevre açı,
// aynı yayı gören açılar, çapı gören açı, teğet–kiriş açısı, iç açı ve dış
// açı. Arketipler MEB programındaki öğrenme çıktılarından ve okul
// sınavlarının alışılmış soru kalıplarından çıkarıldı (ÖSYM kataloğundan
// değil). Ordered easy→hard. Every örnek is hand-verified.
const kb: TopicSoruTipleri = {
  slug: "cemberde-acilar",
  durum: "taslak",
  tipler: [
    {
      id: "cemberaci11-01-merkez-cevre",
      ad: "Merkez açı ile çevre açı ilişkisi",
      aciklama:
        "Aynı yayı gören bir merkez açı ile bir çevre açıdan biri verilir, diğeri sorulur. Merkez açı gördüğü yaya eşittir; çevre açı gördüğü yayın yarısıdır. Yani merkez açı, aynı yayı gören çevre açının iki katıdır.",
      yontem: [
        "Açıların aynı yayı gördüğünü doğrula.",
        "Merkez açı $=$ yay; çevre açı $= \\frac{\\text{yay}}{2}$.",
        "Merkez açıdan çevre açıya geçerken 2'ye böl, tersinde 2 ile çarp.",
      ],
      celdiriciler: [
        { hata: "Merkez açı ile çevre açıyı eşit saymak", uretir: "$110^\\circ$" },
        { hata: "Bölmek yerine çarpmak", uretir: "$220^\\circ$" },
        { hata: "Açıyı $180^\\circ$'den çıkarmak", uretir: "$70^\\circ$" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "$O$ merkezli çemberde $AB$ yayını gören merkez açı $110^\\circ$'dir. Aynı yayı gören çevre açı kaç derecedir?",
        cevap: "Çevre açı, aynı yayı gören merkez açının yarısıdır $\\Rightarrow \\frac{110^\\circ}{2} = 55^\\circ$",
      },
    },
    {
      id: "cemberaci11-02-cevre-yay",
      ad: "Çevre açıdan yay ölçüsü",
      aciklama:
        "Bir çevre açı verilir ve gördüğü yayın ölçüsü (ya da kalan yay) sorulur. Yay, çevre açının iki katıdır; çemberin tamamı $360^\\circ$'dir.",
      yontem: [
        "Çevre açıyı 2 ile çarparak gördüğü yayı bul.",
        "Kalan yay isteniyorsa $360^\\circ$'den çıkar.",
      ],
      celdiriciler: [
        { hata: "Yayı çevre açıya eşit almak", uretir: "$35^\\circ$" },
        { hata: "2 ile çarpmak yerine 2'ye bölmek", uretir: "$17{,}5^\\circ$" },
        { hata: "Görülen yay yerine kalan yayı yazmak", uretir: "$290^\\circ$" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "Bir çemberde ölçüsü $35^\\circ$ olan çevre açının gördüğü yay kaç derecedir?",
        cevap: "Yay $= 2 \\cdot 35^\\circ = 70^\\circ$",
      },
    },
    {
      id: "cemberaci11-03-ayni-yay",
      ad: "Aynı yayı gören çevre açılar",
      aciklama:
        "Köşeleri çember üzerinde olan ve aynı yayı gören iki çevre açı cebirsel ifadelerle verilir. Aynı yayı gören çevre açılar eşittir; ifadeler eşitlenir.",
      yontem: [
        "İki açının aynı yayı gördüğünü kontrol et (kolları aynı iki noktadan geçer).",
        "İfadeleri birbirine eşitle ve $x$'i bul.",
        "$x$'i yerine koyup açıyı hesapla; soru çoğu zaman $x$'i değil açıyı ister.",
      ],
      celdiriciler: [
        { hata: "$x$'i bulup açıyı hesaplamadan bırakmak", uretir: "15" },
        { hata: "Açıları eşitlemek yerine toplamlarını $180^\\circ$ almak", uretir: "$x = 23{,}75$" },
        { hata: "10 ile 20'yi toplamak yerine çıkarmak ($2x = 10$)", uretir: "$x = 5$, açı $25^\\circ$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "$A, B, C, D$ bir çember üzerindedir; $C$ ve $D$, $AB$ doğrusunun aynı tarafındadır. $m(ACB) = 3x + 10^\\circ$ ve $m(ADB) = 5x - 20^\\circ$ ise $m(ACB)$ kaç derecedir?",
        cevap: "İki açı da $AB$ yayını görür $\\Rightarrow 3x + 10 = 5x - 20 \\Rightarrow x = 15 \\Rightarrow m(ACB) = 55^\\circ$",
      },
    },
    {
      id: "cemberaci11-04-capi-goren",
      ad: "Çapı gören çevre açı",
      aciklama:
        "Bir kenarı çap olan ve üçüncü köşesi çember üzerinde bulunan üçgen verilir. Çapı gören çevre açı $90^\\circ$'dir (gördüğü yay yarım çemberdir), yani üçgen dik üçgendir.",
      yontem: [
        "Çapı ve çember üzerindeki üçüncü köşeyi belirle.",
        "Bu köşedeki açıyı $90^\\circ$ olarak işaretle.",
        "Kalan iki açının toplamı $90^\\circ$'dir; kenar soruluyorsa Pisagor kullan.",
      ],
      celdiriciler: [
        { hata: "Dik açıyı görmeyip $180^\\circ - 35^\\circ$ hesaplamak", uretir: "$145^\\circ$" },
        { hata: "Üçgeni ikizkenar saymak", uretir: "$35^\\circ$" },
        { hata: "Dik açıyı çapın ucuna koymak", uretir: "$90^\\circ$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "$[AB]$ bir çemberin çapıdır ve $C$ çember üzerinde bir noktadır. $m(CAB) = 35^\\circ$ ise $m(CBA)$ kaç derecedir?",
        cevap: "Çapı gören açı $m(ACB) = 90^\\circ \\Rightarrow m(CBA) = 90^\\circ - 35^\\circ = 55^\\circ$",
      },
    },
    {
      id: "cemberaci11-05-teget-kiris",
      ad: "Teğet–kiriş açısı",
      aciklama:
        "Değme noktasından çizilen bir kiriş ile teğet arasındaki açı sorulur. Bu açı da çevre açı gibi davranır: kollarının arasında kalan yayın yarısına eşittir.",
      yontem: [
        "Açının kolları arasında kalan yayı belirle.",
        "Yayın ölçüsünü 2'ye böl.",
        "Aynı yayı gören çevre açı da bu açıya eşittir.",
      ],
      celdiriciler: [
        { hata: "Açıyı yayın tamamına eşit almak", uretir: "$140^\\circ$" },
        { hata: "Kalan yayın yarısını almak ($\\frac{360^\\circ - 140^\\circ}{2}$)", uretir: "$110^\\circ$" },
        { hata: "Teğet yarıçapa dik diye açıyı $90^\\circ$ saymak", uretir: "$90^\\circ$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "Bir çembere $A$ noktasında teğet olan doğru ile $[AB]$ kirişi arasındaki açının gördüğü $AB$ yayı $140^\\circ$'dir. Teğet–kiriş açısı kaç derecedir?",
        cevap: "Teğet–kiriş açısı gördüğü yayın yarısıdır $\\Rightarrow \\frac{140^\\circ}{2} = 70^\\circ$",
      },
    },
    {
      id: "cemberaci11-06-ic-aci",
      ad: "İç açı (çemberin içinde kesişen iki kiriş)",
      aciklama:
        "İki kiriş çemberin içinde kesişir. Kesişim noktasındaki açı, kendisinin ve ters açısının gördüğü iki yayın toplamının yarısıdır.",
      yontem: [
        "Açının ve ters açısının gördüğü iki yayı belirle.",
        "Yayları topla.",
        "Toplamı 2'ye böl.",
      ],
      celdiriciler: [
        { hata: "Dış açı formülünü kullanmak (farkın yarısı)", uretir: "$20^\\circ$" },
        { hata: "2'ye bölmeyi unutmak", uretir: "$120^\\circ$" },
        { hata: "Yalnız bir yayın yarısını almak", uretir: "$40^\\circ$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "Bir çemberin içinde kesişen iki kirişin oluşturduğu açı ile ters açısının gördüğü yaylar $80^\\circ$ ve $40^\\circ$'dir. Bu açı kaç derecedir?",
        cevap: "$\\frac{80^\\circ + 40^\\circ}{2} = 60^\\circ$",
      },
    },
    {
      id: "cemberaci11-07-dis-aci",
      ad: "Dış açı (çemberin dışında kesişen iki kesen)",
      aciklama:
        "Çemberin dışındaki bir noktadan iki kesen (ya da teğet) çizilir. Bu noktadaki açı, kolları arasında kalan büyük yay ile küçük yayın farkının yarısıdır.",
      yontem: [
        "Açının kolları arasında kalan iki yayı belirle: uzaktaki büyük, yakındaki küçük.",
        "Büyük yaydan küçük yayı çıkar.",
        "Farkı 2'ye böl.",
      ],
      celdiriciler: [
        { hata: "İç açı formülünü kullanmak (toplamın yarısı)", uretir: "$70^\\circ$" },
        { hata: "2'ye bölmeyi unutmak", uretir: "$80^\\circ$" },
        { hata: "Yalnız büyük yayın yarısını almak", uretir: "$55^\\circ$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "Çemberin dışındaki bir $P$ noktasından çizilen iki kesenin arasında kalan yaylar $110^\\circ$ ve $30^\\circ$'dir. $P$ açısı kaç derecedir?",
        cevap: "$\\frac{110^\\circ - 30^\\circ}{2} = 40^\\circ$",
      },
    },
  ],
};

export default kb;
