import type { TopicSoruTipleri } from "./types";

// ASAL ÇARPANLAR VE BÖLENLER (10. sınıf · Sayılar). Asal çarpanlara ayırma,
// pozitif bölen sayısı, asal / tek / çift bölenler, bölenlerin toplamı ve tam
// kare bölenler. Arketipler MEB programındaki öğrenme çıktılarından ve okul
// sınavlarının alışılmış soru kalıplarından çıkarıldı (ÖSYM kataloğundan
// değil). Ordered easy→hard. Every örnek is hand-verified.
const kb: TopicSoruTipleri = {
  slug: "asal-carpanlar-bolenler-10",
  durum: "taslak",
  tipler: [
    {
      id: "asal10-01-asal-carpanlara-ayirma",
      ad: "Asal çarpanlara ayırma ve asal çarpanların toplamı",
      aciklama:
        "Bir sayı asal çarpanlarının kuvvetleri biçiminde yazdırılır; farklı asal çarpanların sayısı ya da toplamı sorulur. Sayı en küçük asaldan başlanarak bölünür; aynı asal birden çok kez çıkarsa üs olarak yazılır.",
      yontem: [
        "Sayıyı 2'ye bölünebildiği sürece 2'ye böl.",
        "Sırayla $3, 5, 7, \\ldots$ asallarıyla devam et.",
        "Çarpanları üslü biçimde yaz.",
        "Farklı asal çarpanları (tabanları) say ya da topla; üsleri katma.",
      ],
      celdiriciler: [
        { hata: "Tekrar eden asalları da toplamak ($2 + 2 + 2 + 3 + 3 + 5$)", uretir: "17" },
        { hata: "Üsleri toplamak", uretir: "6" },
        { hata: "1'i asal çarpan saymak", uretir: "11" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "360 sayısının farklı asal çarpanlarının toplamı kaçtır?",
        cevap: "$360 = 2^3 \\cdot 3^2 \\cdot 5 \\Rightarrow$ asal çarpanlar 2, 3 ve 5 $\\Rightarrow 2 + 3 + 5 = 10$",
      },
    },
    {
      id: "asal10-02-bolen-sayisi",
      ad: "Pozitif bölen sayısı",
      aciklama:
        "Bir sayının kaç pozitif böleni olduğu sorulur. Sayı asal çarpanlarına ayrılır; her üsse 1 eklenir ve sonuçlar çarpılır. Tam sayı bölen sayısı, pozitif bölen sayısının 2 katıdır.",
      yontem: [
        "Sayıyı asal çarpanlarına ayır.",
        "Her asalın üssüne 1 ekle.",
        "Bulduğun sayıları çarp.",
        "Tam sayı bölenleri soruluyorsa sonucu 2 ile çarp.",
      ],
      celdiriciler: [
        { hata: "Üsleri doğrudan çarpmak ($3 \\cdot 2$)", uretir: "6" },
        { hata: "Üsleri toplamak", uretir: "5" },
        { hata: "Sayıyı asal olmayan çarpanlarla yazmak ($72 = 8 \\cdot 9 \\Rightarrow 2 \\cdot 2$)", uretir: "4" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "72 sayısının kaç tane pozitif böleni vardır?",
        cevap: "$72 = 2^3 \\cdot 3^2 \\Rightarrow (3 + 1) \\cdot (2 + 1) = 12$",
      },
    },
    {
      id: "asal10-03-asal-olmayan-bolen",
      ad: "Asal bölen ve asal olmayan bölen sayısı",
      aciklama:
        "Bir sayının bölenlerinden kaçının asal, kaçının asal olmadığı sorulur. Asal bölenler, asal çarpanlara ayırmadaki tabanlardır; asal olmayan bölenler toplam bölen sayısından bunlar çıkarılarak bulunur.",
      yontem: [
        "Sayıyı asal çarpanlarına ayır ve pozitif bölen sayısını bul.",
        "Farklı tabanları say: bu, asal bölen sayısıdır.",
        "Toplamdan asal bölen sayısını çıkar.",
        "1'in bölen olduğunu ama asal olmadığını unutma.",
      ],
      celdiriciler: [
        { hata: "Asal bölen sayısı yerine üsleri çıkarmak", uretir: "$12 - 5 = 7$" },
        { hata: "1'i de asal sayıp bir fazla çıkarmak", uretir: "9" },
        { hata: "Bölen sayısını asal bölen sayısıyla karıştırmak", uretir: "2" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "200 sayısının pozitif bölenlerinden kaç tanesi asal değildir?",
        cevap: "$200 = 2^3 \\cdot 5^2 \\Rightarrow$ bölen sayısı $(3 + 1) \\cdot (2 + 1) = 12$; asal bölenler 2 ve 5 $\\Rightarrow 12 - 2 = 10$",
      },
    },
    {
      id: "asal10-04-tek-cift-bolen",
      ad: "Tek ve çift bölen sayısı",
      aciklama:
        "Bir sayının tek ya da çift bölenlerinin sayısı sorulur. Tek bölenlerde 2 çarpanı bulunmaz; 2'nin üssü yok sayılır ve kalan üslerle bölen sayısı hesaplanır. Çift bölen sayısı, toplamdan tek bölenler çıkarılarak bulunur.",
      yontem: [
        "Sayıyı asal çarpanlarına ayır.",
        "Tek bölen sayısı için 2'nin kuvvetini at, kalan üslere 1 ekleyip çarp.",
        "Toplam bölen sayısını bul.",
        "Çift bölen sayısı $=$ toplam $-$ tek bölen sayısı.",
      ],
      celdiriciler: [
        { hata: "Tek bölende 2'nin üssünü atmak yerine 1 almak", uretir: "Tek bölen 12, çift bölen 12" },
        { hata: "Çift bölen sayısını toplamın yarısı saymak", uretir: "12" },
        { hata: "Tek ve çift bölen sayılarını yer değiştirmek", uretir: "6" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "360 sayısının kaç tane çift pozitif böleni vardır?",
        cevap: "$360 = 2^3 \\cdot 3^2 \\cdot 5 \\Rightarrow$ toplam $(3 + 1)(2 + 1)(1 + 1) = 24$; tek bölen $(2 + 1)(1 + 1) = 6 \\Rightarrow$ çift bölen $24 - 6 = 18$",
      },
    },
    {
      id: "asal10-05-bolen-sayisindan-us",
      ad: "Bölen sayısından bilinmeyen üssü bulma",
      aciklama:
        "Asal çarpanlarına ayrılmış biçimi bir bilinmeyen üs içeren sayının bölen sayısı verilir. Bölen sayısı formülü denklem olarak yazılır ve üs bulunur. Tabanlar asal değilse önce asal tabana çevrilir.",
      yontem: [
        "Tabanların asal olduğunu kontrol et; değilse asal çarpanlarına ayır ($4^n = 2^{2n}$).",
        "Bölen sayısı formülünü bilinmeyenle yaz.",
        "Verilen bölen sayısına eşitle.",
        "Denklemi çöz.",
      ],
      celdiriciler: [
        { hata: "Üslere 1 eklemeden çarpmak ($n \\cdot 2 = 15$)", uretir: "Tam sayı olmayan $n$" },
        { hata: "Yalnız bilinmeyen üsse 1 eklemek ($(n + 1) \\cdot 2 = 15$)", uretir: "Tam sayı olmayan $n$" },
        { hata: "$n + 1 = 5$'te bırakıp 5 yazmak", uretir: "5" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "$2^n \\cdot 3^2$ sayısının 15 tane pozitif böleni olduğuna göre $n$ kaçtır?",
        cevap: "$(n + 1) \\cdot (2 + 1) = 15 \\Rightarrow n + 1 = 5 \\Rightarrow n = 4$",
      },
    },
    {
      id: "asal10-06-bolenlerin-toplami",
      ad: "Pozitif bölenlerin toplamı",
      aciklama:
        "Bir sayının bütün pozitif bölenlerinin toplamı sorulur. Her asal için 0'dan üssüne kadar bütün kuvvetler toplanır ve bu toplamlar çarpılır. Küçük sayılarda bölenleri tek tek yazarak kontrol edilebilir.",
      yontem: [
        "Sayıyı asal çarpanlarına ayır.",
        "Her asal için $1 + p + p^2 + \\cdots + p^a$ toplamını yaz.",
        "Bu toplamları çarp.",
        "Küçük sayıda bölenleri listeleyip sağlamasını yap.",
      ],
      celdiriciler: [
        { hata: "Parantezlerde 1'i ($p^0$) unutmak", uretir: "$(2 + 4) \\cdot 3 = 18$" },
        { hata: "Bölen sayısını yazmak", uretir: "6" },
        { hata: "Parantezleri çarpmak yerine toplamak", uretir: "$7 + 4 = 11$" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "12 sayısının pozitif bölenlerinin toplamı kaçtır?",
        cevap: "$12 = 2^2 \\cdot 3 \\Rightarrow (1 + 2 + 4) \\cdot (1 + 3) = 7 \\cdot 4 = 28$ (bölenler: 1, 2, 3, 4, 6, 12)",
      },
    },
    {
      id: "asal10-07-tam-kare-bolen",
      ad: "Tam kare olan bölenler",
      aciklama:
        "Bir sayının bölenlerinden kaçının tam kare olduğu sorulur. Tam kare bir bölende her asalın üssü çift olmalıdır ($0, 2, 4, \\ldots$). Her asal için seçilebilecek çift üslerin sayısı bulunur ve çarpılır.",
      yontem: [
        "Sayıyı asal çarpanlarına ayır.",
        "Her asal için üssünü aşmayan çift üsleri yaz (0 dâhil).",
        "Her asal için seçenek sayısını bul.",
        "Seçenek sayılarını çarp.",
      ],
      celdiriciler: [
        { hata: "0 üssünü saymamak", uretir: "$2 \\cdot 1 = 2$" },
        { hata: "Toplam bölen sayısını yazmak", uretir: "15" },
        { hata: "Üsleri 2'ye bölüp çarpmak (1 eklemeden)", uretir: "$2 \\cdot 1 = 2$" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      ornek: {
        soru: "144 sayısının pozitif bölenlerinden kaç tanesi tam karedir?",
        cevap: "$144 = 2^4 \\cdot 3^2 \\Rightarrow$ 2 için üs 0, 2, 4 (3 seçenek), 3 için üs 0, 2 (2 seçenek) $\\Rightarrow 3 \\cdot 2 = 6$ (1, 4, 9, 16, 36, 144)",
      },
    },
  ],
};

export default kb;
