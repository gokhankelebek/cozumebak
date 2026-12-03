import type { TopicSoruTipleri } from "./types";

// SİLİNDİR, KONİ VE KÜRE (11. sınıf · Uzay Geometri). Silindirin hacmi ve
// yüzey alanı, koninin hacmi, eğik yükseklik ve yüzey alanı, kürenin hacmi
// ve yüzey alanı, cisimler arası ilişkiler. Arketipler MEB programındaki
// öğrenme çıktılarından ve okul sınavlarının alışılmış soru kalıplarından
// çıkarıldı (ÖSYM kataloğundan değil). Ordered easy→hard. Every örnek is
// hand-verified.
const kb: TopicSoruTipleri = {
  slug: "silindir-koni-kure-11",
  durum: "taslak",
  tipler: [
    {
      id: "donel11-01-silindir-hacim",
      ad: "Silindirin hacmi",
      aciklama:
        "Taban yarıçapı ve yüksekliği verilen dik silindirin hacmi sorulur. Hacim, taban dairesinin alanı ile yüksekliğin çarpımıdır: $\\pi r^2 h$. Çap verilmişse önce yarıya bölünür.",
      yontem: [
        "Yarıçapı belirle; çap verildiyse 2'ye böl.",
        "Taban alanını hesapla: $\\pi r^2$.",
        "Yükseklikle çarp.",
      ],
      celdiriciler: [
        { hata: "Yan yüzey formülünü kullanmak ($2\\pi rh$)", uretir: "$60\\pi$" },
        { hata: "$r$'nin karesini almamak ($\\pi \\cdot 3 \\cdot 10$)", uretir: "$30\\pi$" },
        { hata: "3 cm'yi çap sanıp yarıçapı $1{,}5$ almak", uretir: "$22{,}5\\pi$" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "Taban yarıçapı 3 cm, yüksekliği 10 cm olan dik silindirin hacmi kaç cm³'tür?",
        cevap: "$V = \\pi \\cdot 3^2 \\cdot 10 = 90\\pi$ cm³",
      },
    },
    {
      id: "donel11-02-silindir-yuzey",
      ad: "Silindirin yüzey alanı",
      aciklama:
        "Kapalı bir silindirin yüzey alanı sorulur. Yüzey, iki dairesel taban ile açılınca dikdörtgen olan yan yüzden oluşur: $2\\pi r^2 + 2\\pi rh$.",
      yontem: [
        "İki tabanın alanını hesapla: $2\\pi r^2$.",
        "Yan yüzeyin alanını hesapla: $2\\pi rh$ (taban çevresi $\\cdot$ yükseklik).",
        "İkisini topla; soru “yan yüzey” ya da “üstü açık” diyorsa ona göre parça çıkar.",
      ],
      celdiriciler: [
        { hata: "Yalnız yan yüzeyi yazmak", uretir: "$60\\pi$" },
        { hata: "Tek taban saymak", uretir: "$69\\pi$" },
        { hata: "Yan yüzeyde 2 çarpanını unutmak ($\\pi rh$)", uretir: "$48\\pi$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "Taban yarıçapı 3 cm, yüksekliği 10 cm olan kapalı dik silindirin yüzey alanı kaç cm²'dir?",
        cevap: "$2\\pi \\cdot 3^2 + 2\\pi \\cdot 3 \\cdot 10 = 18\\pi + 60\\pi = 78\\pi$ cm²",
      },
    },
    {
      id: "donel11-03-koni-hacim",
      ad: "Koninin hacmi",
      aciklama:
        "Taban yarıçapı ve cisim yüksekliği verilen dik koninin hacmi sorulur. Koni, aynı taban ve yükseklikteki silindirin üçte biridir: $V = \\frac{\\pi r^2 h}{3}$.",
      yontem: [
        "Taban alanını hesapla: $\\pi r^2$.",
        "Cisim yüksekliği ile çarp.",
        "3'e böl.",
      ],
      celdiriciler: [
        { hata: "3'e bölmeyi unutmak (silindir hacmi)", uretir: "$288\\pi$" },
        { hata: "Yükseklik yerine eğik yüksekliği (10) kullanmak", uretir: "$120\\pi$" },
        { hata: "$r$'nin karesini almamak", uretir: "$16\\pi$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "Taban yarıçapı 6 cm, yüksekliği 8 cm olan dik koninin hacmi kaç cm³'tür?",
        cevap: "$V = \\frac{\\pi \\cdot 6^2 \\cdot 8}{3} = \\frac{288\\pi}{3} = 96\\pi$ cm³",
      },
    },
    {
      id: "donel11-04-koni-yuzey",
      ad: "Eğik yükseklik ve koninin yüzey alanı",
      aciklama:
        "Koninin yarıçapı ve cisim yüksekliği verilir; yan yüzey ya da tüm yüzey alanı sorulur. Yan yüzeyde eğik yükseklik kullanılır: $\\ell^2 = r^2 + h^2$, yan alan $\\pi r\\ell$, tüm alan $\\pi r\\ell + \\pi r^2$.",
      yontem: [
        "Eğik yüksekliği Pisagor'la bul: $\\ell = \\sqrt{r^2 + h^2}$.",
        "Yan yüzey alanı: $\\pi r\\ell$.",
        "Tüm yüzey isteniyorsa taban alanını ($\\pi r^2$) ekle.",
      ],
      celdiriciler: [
        { hata: "Yan yüzeyde cisim yüksekliğini kullanmak ($\\pi \\cdot 6 \\cdot 8 + 36\\pi$)", uretir: "$84\\pi$" },
        { hata: "Taban alanını eklememek", uretir: "$60\\pi$" },
        { hata: "Silindir gibi iki taban eklemek", uretir: "$132\\pi$" },
      ],
      zorluk: "Zor",
      sikCikar: true,
      ornek: {
        soru: "Taban yarıçapı 6 cm, yüksekliği 8 cm olan dik koninin tüm yüzey alanı kaç cm²'dir?",
        cevap: "$\\ell = \\sqrt{36 + 64} = 10$. Yan alan $= \\pi \\cdot 6 \\cdot 10 = 60\\pi$. Taban $= 36\\pi$. Toplam $= 96\\pi$ cm²",
      },
    },
    {
      id: "donel11-05-kure-hacim",
      ad: "Kürenin hacmi ve yüzey alanı",
      aciklama:
        "Yarıçapı verilen kürenin hacmi ya da yüzey alanı sorulur. Hacim $\\frac{4\\pi r^3}{3}$, yüzey alanı $4\\pi r^2$'dir; üs boyutla eşleşir (hacim $r^3$, alan $r^2$).",
      yontem: [
        "İstenen büyüklüğü belirle: hacim mi, yüzey alanı mı?",
        "Hacim için $r^3$, alan için $r^2$ hesapla.",
        "Hacimde $\\frac{4}{3}$, alanda 4 ile çarp.",
      ],
      celdiriciler: [
        { hata: "Hacim yerine yüzey alanı formülünü kullanmak", uretir: "$144\\pi$" },
        { hata: "Hacimde $r^3$ yerine $r^2$ almak", uretir: "$48\\pi$" },
        { hata: "$\\frac{4}{3}$ yerine 4 ile çarpmak", uretir: "$864\\pi$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "Yarıçapı 6 cm olan kürenin hacmi kaç cm³'tür?",
        cevap: "$V = \\frac{4\\pi \\cdot 6^3}{3} = \\frac{4\\pi \\cdot 216}{3} = 288\\pi$ cm³",
      },
    },
    {
      id: "donel11-06-kure-alandan-hacim",
      ad: "Kürede yüzey alanından hacme geçiş",
      aciklama:
        "Kürenin yüzey alanı verilir, hacmi sorulur (ya da tersi). Önce $4\\pi r^2$ eşitliğinden yarıçap bulunur, sonra hacim formülünde kullanılır.",
      yontem: [
        "$4\\pi r^2$ = verilen alan eşitliğinden $r^2$'yi bul.",
        "Karekök alarak $r$'yi bul.",
        "$V = \\frac{4\\pi r^3}{3}$ formülünde yerine koy.",
      ],
      celdiriciler: [
        { hata: "$r^2 = 25$'i yarıçap sanmak", uretir: "$\\frac{62500\\pi}{3}$" },
        { hata: "Alanı $4\\pi$ yerine $\\pi$'ye bölmek ($r = 10$)", uretir: "$\\frac{4000\\pi}{3}$" },
        { hata: "Hacimde 3'e bölmeyi unutmak", uretir: "$500\\pi$" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "Yüzey alanı $100\\pi$ cm² olan kürenin hacmi kaç cm³'tür?",
        cevap: "$4\\pi r^2 = 100\\pi \\Rightarrow r^2 = 25 \\Rightarrow r = 5$. $V = \\frac{4\\pi \\cdot 125}{3} = \\frac{500\\pi}{3}$ cm³",
      },
    },
    {
      id: "donel11-07-cisimler-arasi",
      ad: "Eritme ve doldurma (hacim eşitliği)",
      aciklama:
        "Bir cisim eritilip başka bir cisme dönüştürülür ya da bir kaptaki sıvı başka bir kaba boşaltılır. Hacim korunur: iki cismin hacim formülleri birbirine eşitlenir ve bilinmeyen ölçü bulunur.",
      yontem: [
        "İlk cismin hacmini hesapla.",
        "İkinci cismin hacim formülünü bilinmeyenle yaz.",
        "İki hacmi eşitle; $\\pi$'ler sadeleşir.",
        "Bilinmeyeni çöz.",
      ],
      celdiriciler: [
        { hata: "Kürenin hacminde 3'e bölmeyi unutmak ($108\\pi = 9\\pi h$)", uretir: "12" },
        { hata: "Kürede $r^3$ yerine $r^2$ almak ($12\\pi = 9\\pi h$)", uretir: "$\\frac{4}{3}$" },
        { hata: "Silindirde yarıçap yerine çapı kullanmak ($36\\pi = 36\\pi h$)", uretir: "1" },
      ],
      zorluk: "Zor",
      sikCikar: true,
      ornek: {
        soru: "Yarıçapı 3 cm olan metal bir küre eritilerek taban yarıçapı 3 cm olan bir silindir yapılıyor. Silindirin yüksekliği kaç cm olur?",
        cevap: "Küre: $\\frac{4\\pi \\cdot 27}{3} = 36\\pi$. Silindir: $\\pi \\cdot 9 \\cdot h$. $36\\pi = 9\\pi h \\Rightarrow h = 4$ cm",
      },
    },
  ],
};

export default kb;
