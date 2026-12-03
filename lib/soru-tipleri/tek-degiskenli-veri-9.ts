import type { TopicSoruTipleri } from "./types";

// TEK DEĞİŞKENLİ VERİ (9. sınıf · İstatistiksel Araştırma Süreci). Aritmetik
// ortalama, ortanca, tepe değer, açıklık, eksik veri ve grafikten ortalama.
// Arketipler MEB programındaki öğrenme çıktılarından ve okul sınavlarının
// alışılmış soru kalıplarından çıkarıldı (ÖSYM kataloğundan değil). Ordered
// easy→hard. Every örnek is hand-verified.
const kb: TopicSoruTipleri = {
  slug: "tek-degiskenli-veri-9",
  durum: "taslak",
  tipler: [
    {
      id: "veri9-01-ortalama",
      ad: "Aritmetik ortalama",
      aciklama:
        "Bir veri grubunun aritmetik ortalaması istenir. Veriler toplanır ve veri sayısına bölünür.",
      yontem: [
        "Verileri topla.",
        "Kaç veri olduğunu say.",
        "Toplamı veri sayısına böl.",
      ],
      celdiriciler: [
        { hata: "Ortalama yerine ortadaki değeri (ortancayı) yazmak", uretir: "$10$" },
        { hata: "Toplamı veri sayısının bir eksiğine bölmek", uretir: "$15$" },
        { hata: "Toplamı bölmeden bırakmak", uretir: "$60$" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "$3, 8, 10, 14, 25$ verilerinin aritmetik ortalaması kaçtır?",
        cevap: "Toplam $60$, veri sayısı $5 \\Rightarrow$ ortalama $\\frac{60}{5} = 12$",
      },
    },
    {
      id: "veri9-02-ortanca",
      ad: "Ortanca (medyan)",
      aciklama:
        "Sırasız verilen bir veri grubunun ortancası istenir. Veriler önce küçükten büyüğe sıralanır; veri sayısı tekse ortadaki değer, çiftse ortadaki iki değerin ortalaması alınır.",
      yontem: [
        "Verileri küçükten büyüğe sırala.",
        "Veri sayısının tek mi çift mi olduğuna bak.",
        "Tekse ortadaki değeri al.",
        "Çiftse ortadaki iki değeri toplayıp 2'ye böl.",
      ],
      celdiriciler: [
        { hata: "Sıralamadan ortadaki iki değeri almak ($12$ ve $6$)", uretir: "$9$" },
        { hata: "Çift sayıda veride ortadakilerden yalnız birini yazmak", uretir: "$8$" },
        { hata: "Ortanca yerine ortalamayı hesaplamak ($\\frac{53}{6}$)", uretir: "Yaklaşık $8{,}8$" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "$8, 3, 12, 6, 9, 15$ verilerinin ortancası kaçtır?",
        cevap: "Sıralı: $3, 6, 8, 9, 12, 15$. Ortadaki iki değer $8$ ve $9 \\Rightarrow$ ortanca $\\frac{8 + 9}{2} = 8{,}5$",
      },
    },
    {
      id: "veri9-03-mod-aciklik",
      ad: "Tepe değer (mod) ve açıklık",
      aciklama:
        "Bir veri grubunun tepe değeri ve açıklığı sorulur. Tepe değer en çok tekrar eden veridir (tekrar sayısı değil); açıklık en büyük ile en küçük verinin farkıdır.",
      yontem: [
        "Her değerin kaç kez geçtiğini say.",
        "En çok geçen değeri tepe değer olarak yaz.",
        "En büyük ve en küçük veriyi bul.",
        "Farklarını alarak açıklığı bul.",
      ],
      celdiriciler: [
        { hata: "Tepe değer yerine tekrar sayısını yazmak", uretir: "Tepe değer $3$" },
        { hata: "Açıklık yerine veri sayısını yazmak", uretir: "Açıklık $7$" },
        { hata: "Açıklığı son veri ile ilk verinin farkı almak ($7 - 5$)", uretir: "Açıklık $2$" },
      ],
      zorluk: "Kolay",
      sikCikar: false,
      ornek: {
        soru: "$5, 7, 7, 9, 5, 14, 7$ verilerinin tepe değerini ve açıklığını bulunuz.",
        cevap: "$7$ üç kez geçer $\\Rightarrow$ tepe değer $7$. En büyük $14$, en küçük $5 \\Rightarrow$ açıklık $14 - 5 = 9$",
      },
    },
    {
      id: "veri9-04-eksik-veri",
      ad: "Ortalaması bilinen grupta eksik veri",
      aciklama:
        "Verilerden biri bilinmez, ortalama verilir. Ortalama ile veri sayısı çarpılarak toplam bulunur; bilinen verilerin toplamı bu toplamdan çıkarılır.",
      yontem: [
        "Toplam $=$ ortalama $\\times$ veri sayısı (bilinmeyen veri de sayılır).",
        "Bilinen verileri topla.",
        "İki toplamın farkı bilinmeyen veridir.",
      ],
      celdiriciler: [
        { hata: "Bilinmeyeni saymayıp ortalamayı 4 ile çarpmak ($48 - 44$)", uretir: "$4$" },
        { hata: "Bilinmeyen veriyi ortalamaya eşit almak", uretir: "$12$" },
        { hata: "Toplamı bulup bilinenleri çıkarmamak", uretir: "$60$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "$7, 12, x, 9, 16$ verilerinin aritmetik ortalaması $12$ olduğuna göre $x$ kaçtır?",
        cevap: "Toplam $12 \\cdot 5 = 60$, bilinenlerin toplamı $44 \\Rightarrow x = 60 - 44 = 16$",
      },
    },
    {
      id: "veri9-05-yeni-veri",
      ad: "Yeni veri eklenince ortalama",
      aciklama:
        "Bir grubun ortalaması bilinir; gruba yeni bir veri eklenir ve yeni ortalama sorulur. Ortalamaların ortalaması alınmaz; önce eski toplam bulunur, yeni veri eklenir ve yeni veri sayısına bölünür.",
      yontem: [
        "Eski toplam $=$ eski ortalama $\\times$ eski veri sayısı.",
        "Yeni veriyi toplama ekle.",
        "Yeni toplamı yeni veri sayısına böl.",
      ],
      celdiriciler: [
        { hata: "Eski ortalama ile yeni verinin ortalamasını almak", uretir: "$79$" },
        { hata: "Yeni toplamı eski veri sayısına bölmek ($\\frac{438}{5}$)", uretir: "$87{,}6$" },
        { hata: "Ortalamanın değişmeyeceğini düşünmek", uretir: "$70$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "Bir öğrencinin 5 sınavının ortalaması $70$'tir. Altıncı sınavdan $88$ alırsa 6 sınavın ortalaması kaç olur?",
        cevap: "Eski toplam $5 \\cdot 70 = 350$, yeni toplam $438 \\Rightarrow$ ortalama $\\frac{438}{6} = 73$",
      },
    },
    {
      id: "veri9-06-grafikten-ortalama",
      ad: "Sütun grafiğinden ortalama",
      aciklama:
        "Bir sütun grafiği (ya da sıklık tablosu) her değerin kaç kez gözlendiğini verir ve ortalama sorulur. Her değer kendi sıklığıyla çarpılır, çarpımlar toplanır ve toplam kişi sayısına bölünür.",
      yontem: [
        "Her değeri, o değerin sıklığıyla çarp.",
        "Çarpımları topla.",
        "Sıklıkları toplayarak kişi sayısını bul.",
        "Toplamı kişi sayısına böl.",
      ],
      celdiriciler: [
        { hata: "Sıklıkları yok sayıp değerlerin ortalamasını almak", uretir: "$3$" },
        { hata: "Toplamı değer çeşidi sayısına bölmek ($\\frac{29}{3}$)", uretir: "Yaklaşık $9{,}7$" },
        { hata: "Sıklıkların ortalamasını almak ($\\frac{10}{3}$)", uretir: "Yaklaşık $3{,}3$" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "Bir sütun grafiğine göre bir ayda 2 kitap okuyan 3, 3 kitap okuyan 5 ve 4 kitap okuyan 2 öğrenci vardır. Bu öğrencilerin okuduğu kitap sayısının ortalaması kaçtır?",
        cevap: "Toplam kitap $2 \\cdot 3 + 3 \\cdot 5 + 4 \\cdot 2 = 29$, öğrenci sayısı $10 \\Rightarrow$ ortalama $2{,}9$",
      },
    },
    {
      id: "veri9-07-ortanca-bilinmeyen",
      ad: "Ortancası bilinen sıralı veride bilinmeyen",
      aciklama:
        "Küçükten büyüğe sıralı verilen bir grupta bir veri bilinmez; ortanca verilir ve başka bir ölçü (örneğin ortalama) istenir. Önce ortanca tanımından bilinmeyen bulunur, sonra istenen ölçü hesaplanır.",
      yontem: [
        "Veri sayısına göre ortancanın hangi değerlerden oluştuğunu belirle.",
        "Çift sayıda veride ortadaki iki değerin ortalamasını ortancaya eşitle.",
        "Bilinmeyeni bul ve sıralamayı bozmadığını kontrol et.",
        "İstenen ölçüyü hesapla.",
      ],
      celdiriciler: [
        { hata: "Ortancayı tek değer sanıp $x = 10$ almak ($\\frac{61}{6}$)", uretir: "Yaklaşık $10{,}2$" },
        { hata: "$x$'i bulup ortalamayı hesaplamadan bırakmak", uretir: "$9$" },
        { hata: "Ortadaki değerleri $x$ ve $7$ almak ($x = 13$)", uretir: "Yaklaşık $10{,}7$" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      ornek: {
        soru: "Küçükten büyüğe sıralı $4, 7, x, 11, 14, 15$ verilerinin ortancası $10$ olduğuna göre aritmetik ortalaması kaçtır?",
        cevap: "$\\frac{x + 11}{2} = 10 \\Rightarrow x = 9$. Toplam $4 + 7 + 9 + 11 + 14 + 15 = 60 \\Rightarrow$ ortalama $\\frac{60}{6} = 10$",
      },
    },
  ],
};

export default kb;
