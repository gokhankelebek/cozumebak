import type { TopicSoruTipleri } from "./types";

// Veri ve İstatistik (TYT · Sayma ve Olasılık kümesi). Aritmetik ortalama,
// ortanca, tepe değer, açıklık ve daire grafiği. Arketipler konu anlatımındaki
// kazanımlardan ve TYT'nin alışılmış soru kalıplarından çıkarıldı; ölçülmüş
// bir ÖSYM kataloğu değildir. Ordered easy→hard. Every örnek is hand-verified.
const kb: TopicSoruTipleri = {
  slug: "veri-istatistik-tyt",
  durum: "taslak",
  tipler: [
    {
      id: "veri-tyt-01-ortalama-toplam",
      ad: "Ortalama–toplam ilişkisi (veri eklenince ortalama değişir)",
      aciklama:
        "Bir grubun ortalaması ve veri sayısı bilinir; gruba yeni bir veri eklenince (ya da biri çıkarılınca) ortalama değişir ve eklenen veri istenir. Ortalama sorularının neredeyse tamamı tek adımla çözülür: ortalama $\\times$ veri sayısı $=$ toplam.",
      yontem: [
        "İlk durumun toplamını bul: ortalama $\\times$ veri sayısı.",
        "Yeni durumun toplamını bul: yeni ortalama $\\times$ yeni veri sayısı.",
        "İki toplamın farkı eklenen (ya da çıkarılan) veridir.",
      ],
      celdiriciler: [
        { hata: "Eklenen veriyi yeni ortalamaya eşit sanmak", uretir: "$13$" },
        { hata: "Yeni toplamı eski veri sayısıyla hesaplamak ($5 \\cdot 13 - 60$)", uretir: "$5$" },
        { hata: "Ortalamadaki 1'lik artışı yalnızca eski verilere dağıtmak ($13 + 5 - 1$)", uretir: "$17$" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "Beş sayının aritmetik ortalaması $12$'dir. Bu sayılara altıncı bir sayı eklendiğinde ortalama $13$ oluyor. Eklenen sayı kaçtır?",
        cevap: "İlk toplam $5 \\cdot 12 = 60$, yeni toplam $6 \\cdot 13 = 78 \\Rightarrow$ eklenen sayı $78 - 60 = 18$",
      },
    },
    {
      id: "veri-tyt-02-ortanca",
      ad: "Ortanca bulma (önce sırala; çift sayıda veride ortadaki ikisinin ortalaması)",
      aciklama:
        "Sırasız verilen bir veri grubunun ortancası istenir. Veriler küçükten büyüğe sıralanır; veri sayısı tekse ortadaki değer, çiftse ortadaki iki değerin aritmetik ortalaması ortancadır.",
      yontem: [
        "Verileri küçükten büyüğe sırala.",
        "Veri sayısını say: tek mi, çift mi?",
        "Tekse ortadaki değeri al; çiftse ortadaki iki değeri toplayıp 2'ye böl.",
      ],
      celdiriciler: [
        { hata: "Sıralamadan, verildiği sırada ortadaki iki değeri almak ($\\frac{12 + 9}{2}$)", uretir: "$10{,}5$" },
        { hata: "Çift sayıda veride ortadaki iki değerden yalnızca birini yazmak", uretir: "$7$ ya da $9$" },
        { hata: "Ortanca yerine aritmetik ortalamayı hesaplamak ($\\frac{46}{6}$)", uretir: "$\\frac{23}{3}$" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "$7, 3, 12, 9, 5, 10$ verilerinin ortancası kaçtır?",
        cevap: "Sıralı hâli $3, 5, 7, 9, 10, 12$; ortadaki iki değer $7$ ve $9 \\Rightarrow$ ortanca $\\frac{7 + 9}{2} = 8$",
      },
    },
    {
      id: "veri-tyt-03-tepe-deger-aciklik",
      ad: "Tepe değer ve açıklık",
      aciklama:
        "Tepe değer (mod) en çok tekrar eden veridir; açıklık en büyük değer ile en küçük değerin farkıdır. İkisi genellikle aynı soruda, bir işlemle birlikte sorulur. Hata kaynağı tanımları birbirine ya da frekansa karıştırmaktır.",
      yontem: [
        "Her değerin kaç kez geçtiğini say; en çok geçen değer tepe değerdir.",
        "En büyük ve en küçük değeri bul; farkı açıklıktır.",
        "Tepe değer kaç kez tekrar ettiği değil, tekrar eden değerin kendisidir.",
      ],
      celdiriciler: [
        { hata: "Tepe değer yerine tekrar sayısını (3) yazmak", uretir: "$14$" },
        { hata: "Açıklığı son veri ile ilk verinin farkı sanmak ($4 - 2$)", uretir: "$11$" },
        { hata: "Açıklık yerine en büyük değeri kullanmak", uretir: "$22$" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "$4, 9, 6, 9, 13, 6, 9, 2$ verilerinin tepe değeri ile açıklığının toplamı kaçtır?",
        cevap: "$9$ üç kez geçer $\\Rightarrow$ tepe değer $9$. Açıklık $13 - 2 = 11$. Toplam $20$",
      },
    },
    {
      id: "veri-tyt-04-iki-grup-ortalama",
      ad: "İki grubun birleşik ortalaması (ağırlıklı ortalama)",
      aciklama:
        "Kişi sayıları ve ortalamaları farklı iki grup birleştirilir; tümünün ortalaması istenir. Ortalamaların ortalaması alınmaz: her grubun toplamı bulunur, toplamlar toplanır ve toplam kişi sayısına bölünür. Sonuç, kalabalık grubun ortalamasına daha yakındır.",
      yontem: [
        "Her grubun toplamını bul: kişi sayısı $\\times$ ortalama.",
        "Toplamları topla, kişi sayılarını topla.",
        "Genel toplamı toplam kişi sayısına böl.",
        "Kontrol: sonuç iki ortalamanın arasında ve kalabalık gruba yakın olmalı.",
      ],
      celdiriciler: [
        { hata: "İki ortalamanın doğrudan ortalamasını almak ($\\frac{75 + 85}{2}$)", uretir: "$80$" },
        { hata: "Grupların kişi sayılarını ters eşlemek ($18 \\cdot 75 + 12 \\cdot 85$)", uretir: "$79$" },
        { hata: "Genel toplamı grup sayısına (2) bölmek", uretir: "$1215$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "Bir sınıftaki 12 öğrencinin not ortalaması $75$, diğer 18 öğrencinin not ortalaması $85$'tir. Sınıfın tümünün not ortalaması kaçtır?",
        cevap: "Toplam not: $12 \\cdot 75 + 18 \\cdot 85 = 900 + 1530 = 2430$; kişi sayısı 30 $\\Rightarrow$ ortalama $\\frac{2430}{30} = 81$",
      },
    },
    {
      id: "veri-tyt-05-daire-grafigi",
      ad: "Daire grafiğinde açı–kişi sayısı dönüşümü",
      aciklama:
        "Daire grafiğinde bir dilimin merkez açısı ile o dilime karşılık gelen kişi (ya da miktar) arasında geçiş yapılır. Tam daire $360^\\circ$ olduğu için oran sabittir: $\\frac{\\text{dilim açısı}}{360} = \\frac{\\text{parça}}{\\text{toplam}}$.",
      yontem: [
        "Orantıyı kur: $\\frac{\\text{açı}}{360} = \\frac{\\text{parça}}{\\text{toplam}}$.",
        "Bilinmeyeni çöz (içler dışlar çarpımı).",
        "Yüzde istenirse açıyı $3{,}6$'ya böl ya da $\\frac{\\text{parça}}{\\text{toplam}} \\cdot 100$ hesapla.",
      ],
      celdiriciler: [
        { hata: "Açıyı yüzde gibi kullanmak ($45$'in %96'sı)", uretir: "$43{,}2$" },
        { hata: "360 yerine 180 ile orantı kurmak", uretir: "$24$" },
        { hata: "Orantıyı ters kurmak ($\\frac{360}{96}$ ile çarpmak)", uretir: "$168{,}75$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "45 kişinin katıldığı bir anketin sonuçları daire grafiğiyle gösterilmiştir. Merkez açısı $96^\\circ$ olan dilim kaç kişiyi göstermektedir?",
        cevap: "$\\frac{96}{360} = \\frac{x}{45} \\Rightarrow x = \\frac{45 \\cdot 96}{360} = 12$ kişi",
      },
    },
    {
      id: "veri-tyt-06-veri-degisince-olculer",
      ad: "Bir veri değişince hangi ölçü değişir?",
      aciklama:
        "Veri grubundaki bir değer değiştirilir (çoğunlukla en büyük ya da en küçük değer) ve ortalama, ortanca, tepe değer ile açıklıktan hangilerinin değiştiği sorulur. Ortalama her değişiklikten etkilenir; ortanca ve tepe değer uç değerlerdeki değişime çoğu zaman duyarsızdır; açıklık yalnızca uçlara bakar.",
      yontem: [
        "Verileri sıralı yaz ve dört ölçüyü hesapla.",
        "Değişikliği uygula, sıralamayı yeniden kontrol et.",
        "Ölçüleri yeniden hesapla ve karşılaştır.",
        "Kısa yol: toplam değiştiyse ortalama kesinlikle değişir.",
      ],
      celdiriciler: [
        { hata: "Bir veri değişince bütün ölçülerin değiştiğini varsaymak", uretir: "Hiçbiri" },
        { hata: "Ortalamanın uç değerden etkilenmediğini düşünmek", uretir: "Ortalama ve ortanca" },
        { hata: "Açıklığın ortadaki değerlere bağlı olduğunu sanmak", uretir: "Ortanca ve açıklık" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "$4, 6, 7, 7, 11$ veri grubundaki $11$ sayısı $16$ ile değiştiriliyor. Aritmetik ortalama, ortanca, tepe değer ve açıklıktan hangileri değişmez?",
        cevap: "Önce: ortalama $7$, ortanca $7$, tepe değer $7$, açıklık $7$. Sonra: ortalama $8$, ortanca $7$, tepe değer $7$, açıklık $12 \\Rightarrow$ ortanca ve tepe değer değişmez",
      },
    },
    {
      id: "veri-tyt-08-daire-grafigi-sure-dilimleri",
      ad: "Daire grafiğinde süre dağılımı ve saat dilimleri",
      aciklama:
        "Art arda yapılan etkinliklerin sürelerinin dağılımı daire grafiğiyle verilir; dilimlerden yalnızca birinin açısı bilinir. Ek bilgi, bir etkinliğin belirli saat dilimlerine (2. saat, 3. saat) düşen sürelerinin oranıdır. Etkinlikler sırayla zaman çizgisine yerleştirilir; saat sınırı etkinliği iki parçaya böler.",
      yontem: [
        "Bilinen açıyı süreye çevir: $\\frac{\\text{açı}}{360} \\times$ toplam süre.",
        "Etkinlikleri sırayla zaman çizgisine yerleştir; saat sınırlarını (60., 120. dakika) işaretle.",
        "İkinci etkinliğin sınırdan önceki parçası bellidir; oran bilgisinden sınırdan sonraki parçayı bul.",
        "Kalan süre son etkinliğindir.",
      ],
      celdiriciler: [
        { hata: "İkinci etkinliğin süresini cevap diye vermek", uretir: "$60$" },
        { hata: "İlk etkinlikten sonra kalan sürenin tamamını son etkinliğe vermek", uretir: "$105$" },
        { hata: "Açıyı doğrudan dakika saymak (150 dakika)", uretir: "$30$" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      kombinasyon: ["oran-oranti-tyt"],
      ornek: {
        soru: "Bir öğrenci hiç ara vermeden önce matematik, sonra fizik, en son kimya çalışmış ve toplam 3 saat çalışmıştır. Çalışma sürelerinin dağılımını gösteren daire grafiğinde matematik diliminin merkez açısı $150^\\circ$'dir. Öğrencinin 2. saat içinde fiziğe ayırdığı süre, 3. saat içinde fiziğe ayırdığı sürenin 3 katıdır. Buna göre öğrenci kaç dakika kimya çalışmıştır? A) $30$  B) $45$  C) $60$  D) $75$  E) $105$",
        cevap: "Matematik: $\\frac{150}{360} \\cdot 180 = 75$ dakika. Fizik 75. dakikada başlar; 2. saatte $120 - 75 = 45$ dakika sürer, 3. saatte $\\frac{45}{3} = 15$ dakika $\\Rightarrow$ fizik 60 dakika. Kimya: $180 - 75 - 60 = 45$ dakika $\\Rightarrow$ cevap B",
      },
    },
    {
      id: "veri-tyt-07-olculerden-veriyi-kurma",
      ad: "Ölçülerden veri grubunu kurma (ortalama, ortanca, açıklık birlikte)",
      aciklama:
        "Veriler açıkça verilmez; ortalama, ortanca, açıklık ve 'üç değer eşittir' gibi bir bilgi verilir, en büyük (ya da en küçük) değer istenir. Sıralı veriler harflerle yazılır; eşit üç değerin sıralamada nerede durabileceği durum durum denenir ve sıralamayı bozan durumlar elenir.",
      yontem: [
        "Sıralı veriyi $a \\le b \\le c \\le d \\le e$ yaz; ortanca $c$'dir, toplam ortalama $\\times 5$'tir, $e - a$ açıklıktır.",
        "Eşit üç değer ardışık olmalı ve ortancayı içermelidir: üç durum var (ilk üç, ortadaki üç, son üç).",
        "Her durumda kalan değerleri toplam ve açıklıktan hesapla.",
        "Sıralamayı bozan durumları ele; kalan tek durum cevabı verir.",
      ],
      celdiriciler: [
        { hata: "Eşit üç değeri en küçük üç değer alıp sıralamayı kontrol etmemek", uretir: "$88$" },
        { hata: "En büyük değeri ortalama + açıklığın yarısı diye hesaplamak", uretir: "$80$" },
        { hata: "En büyük değeri ortanca + açıklığın yarısı diye hesaplamak", uretir: "$78$" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      ornek: {
        soru: "Beş arkadaşın bir sınavdan aldığı puanların aritmetik ortalaması $70$, ortancası $68$, açıklığı $20$'dir ve puanlardan üçü birbirine eşittir. Buna göre en yüksek puan kaçtır? A) $78$  B) $80$  C) $83$  D) $86$  E) $88$",
        cevap: "Toplam $350$, ortanca $68$. Eşit üç puan $68$ olmalı. Ortadaki üçü eşitse $a + e = 350 - 204 = 146$ ve $e - a = 20 \\Rightarrow e = 83$, $a = 63$ ✓. İlk üçü eşitse $e = 88$, $d = 58$ olur (sıralama bozulur); son üçü eşitse $a = 48$, $b = 98$ olur (bozulur) $\\Rightarrow$ cevap C) $83$",
      },
    },
  ],
};

export default kb;
