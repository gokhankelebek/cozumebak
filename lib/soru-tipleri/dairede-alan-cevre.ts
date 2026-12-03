import type { TopicSoruTipleri } from "./types";

// DAİREDE ALAN VE ÇEVRE (11. sınıf · Çember ve Daire). Çevre ve alan, yay
// uzunluğu, daire dilimi alanı ve çevresi, yaydan açı bulma, daire kesmesi,
// halka. Arketipler MEB programındaki öğrenme çıktılarından ve okul
// sınavlarının alışılmış soru kalıplarından çıkarıldı (ÖSYM kataloğundan
// değil). Ordered easy→hard. Every örnek is hand-verified.
const kb: TopicSoruTipleri = {
  slug: "dairede-alan-cevre",
  durum: "taslak",
  tipler: [
    {
      id: "daire11-01-cevre-alan",
      ad: "Çevreden alana (ya da alandan çevreye) geçiş",
      aciklama:
        "Dairenin çevresi verilir, alanı sorulur (ya da tersi). İki formül yarıçap üzerinden bağlanır: çevre $2\\pi r$, alan $\\pi r^2$. Önce yarıçap bulunur.",
      yontem: [
        "Verilen büyüklükten yarıçapı bul: çevre $2\\pi r$'ye, alan $\\pi r^2$'ye eşittir.",
        "Yarıçapı diğer formülde yerine koy.",
        "Sonucu $\\pi$'li bırak.",
      ],
      celdiriciler: [
        { hata: "Çevreyi $\\pi r$ sanıp $r = 12$ bulmak", uretir: "$144\\pi$" },
        { hata: "Alan yerine çevre formülünü yeniden kullanmak", uretir: "$12\\pi$" },
        { hata: "Alanda $r$'nin karesini almamak ($\\pi \\cdot 6$)", uretir: "$6\\pi$" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "Çevresi $12\\pi$ cm olan dairenin alanı kaç cm²'dir?",
        cevap: "$2\\pi r = 12\\pi \\Rightarrow r = 6$. Alan $= \\pi \\cdot 6^2 = 36\\pi$ cm²",
      },
    },
    {
      id: "daire11-02-yay-uzunlugu",
      ad: "Yay uzunluğu",
      aciklama:
        "Yarıçap ve merkez açı verilir, yayın uzunluğu sorulur. Yay, çevrenin $\\frac{\\alpha}{360}$ kadarıdır: $2\\pi r \\cdot \\frac{\\alpha}{360}$.",
      yontem: [
        "Çemberin tam çevresini yaz: $2\\pi r$.",
        "Merkez açının $360^\\circ$'ye oranını bul.",
        "İkisini çarp ve sadeleştir.",
      ],
      celdiriciler: [
        { hata: "Açıyı $360^\\circ$ yerine $180^\\circ$'ye bölmek", uretir: "$8\\pi$" },
        { hata: "Çevre yerine alan formülünü kullanmak ($\\pi \\cdot 81 \\cdot \\frac{80}{360}$)", uretir: "$18\\pi$" },
        { hata: "Çevrede $2$ çarpanını unutmak ($\\pi r \\cdot \\frac{\\alpha}{360}$)", uretir: "$2\\pi$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "Yarıçapı 9 cm olan çemberde $80^\\circ$'lik merkez açının gördüğü yayın uzunluğu kaç cm'dir?",
        cevap: "$2\\pi \\cdot 9 \\cdot \\frac{80}{360} = 18\\pi \\cdot \\frac{2}{9} = 4\\pi$ cm",
      },
    },
    {
      id: "daire11-03-dilim-alani",
      ad: "Daire dilimi alanı",
      aciklama:
        "Yarıçap ve merkez açı verilir, daire diliminin alanı sorulur. Dilim, dairenin $\\frac{\\alpha}{360}$ kadarıdır: $\\pi r^2 \\cdot \\frac{\\alpha}{360}$.",
      yontem: [
        "Dairenin tam alanını yaz: $\\pi r^2$.",
        "Merkez açının $360^\\circ$'ye oranını bul.",
        "İkisini çarp.",
      ],
      celdiriciler: [
        { hata: "Açıyı $180^\\circ$'ye bölmek", uretir: "$12\\pi$" },
        { hata: "Alan yerine yay uzunluğunu hesaplamak", uretir: "$2\\pi$" },
        { hata: "$r$'nin karesini almamak ($\\pi \\cdot 6 \\cdot \\frac{60}{360}$)", uretir: "$\\pi$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "Yarıçapı 6 cm olan dairede merkez açısı $60^\\circ$ olan daire diliminin alanı kaç cm²'dir?",
        cevap: "$\\pi \\cdot 6^2 \\cdot \\frac{60}{360} = \\frac{36\\pi}{6} = 6\\pi$ cm²",
      },
    },
    {
      id: "daire11-04-dilim-cevresi",
      ad: "Daire diliminin çevresi",
      aciklama:
        "Bir daire diliminin (ya da çeyrek, yarım dairenin) çevresi sorulur. Çevre yalnız yaydan oluşmaz; yaya iki yarıçap da eklenir.",
      yontem: [
        "Yay uzunluğunu hesapla.",
        "İki yarıçapı ekle: yay $+ 2r$.",
        "$\\pi$'li ve $\\pi$'siz terimleri ayrı bırak; birleştirme.",
      ],
      celdiriciler: [
        { hata: "Yalnız yayı yazıp yarıçapları eklememek", uretir: "$2\\pi$" },
        { hata: "Tek yarıçap eklemek", uretir: "$2\\pi + 6$" },
        { hata: "$\\pi$'li ve $\\pi$'siz terimi toplamak", uretir: "$14\\pi$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "Yarıçapı 6 cm, merkez açısı $60^\\circ$ olan daire diliminin çevresi kaç cm'dir?",
        cevap: "Yay $= 2\\pi \\cdot 6 \\cdot \\frac{60}{360} = 2\\pi$. Çevre $= 2\\pi + 6 + 6 = (2\\pi + 12)$ cm",
      },
    },
    {
      id: "daire11-05-yaydan-aci",
      ad: "Yay uzunluğundan merkez açıyı bulma",
      aciklama:
        "Yarıçap ve yay uzunluğu (ya da dilim alanı) verilir, merkez açı sorulur. Yayın tam çevreye oranı, açının $360^\\circ$'ye oranına eşittir.",
      yontem: [
        "Tam çevreyi hesapla.",
        "$\\frac{\\text{Yay}}{\\text{çevre}}$ oranını bul.",
        "Bu oranı $360^\\circ$ ile çarp.",
      ],
      celdiriciler: [
        { hata: "Çevreyi $\\pi r$ almak ($\\frac{6\\pi}{12\\pi}$)", uretir: "$180^\\circ$" },
        { hata: "Oranı $360^\\circ$ yerine $180^\\circ$ ile çarpmak", uretir: "$45^\\circ$" },
        { hata: "Oranı ters kurmak ($\\frac{24\\pi}{6\\pi}$)", uretir: "$4$" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "Yarıçapı 12 cm olan çemberde uzunluğu $6\\pi$ cm olan yayı gören merkez açı kaç derecedir?",
        cevap: "Çevre $= 24\\pi$. $\\frac{6\\pi}{24\\pi} = \\frac{1}{4} \\Rightarrow$ açı $= \\frac{360^\\circ}{4} = 90^\\circ$",
      },
    },
    {
      id: "daire11-06-halka",
      ad: "Halka (iki daire arasındaki bölge) alanı",
      aciklama:
        "Aynı merkezli iki daire arasında kalan bölgenin alanı sorulur. Büyük dairenin alanından küçük dairenin alanı çıkarılır; yarıçapların farkının karesi alınmaz.",
      yontem: [
        "Büyük dairenin alanını hesapla: $\\pi R^2$.",
        "Küçük dairenin alanını hesapla: $\\pi r^2$.",
        "Farkı al: $\\pi (R^2 - r^2)$.",
      ],
      celdiriciler: [
        { hata: "Yarıçapların farkının karesini almak ($\\pi \\cdot 2^2$)", uretir: "$4\\pi$" },
        { hata: "Alanları çıkarmak yerine toplamak", uretir: "$34\\pi$" },
        { hata: "Kare almadan çıkarmak ($5\\pi - 3\\pi$)", uretir: "$2\\pi$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "Aynı merkezli iki dairenin yarıçapları 3 cm ve 5 cm'dir. Aralarında kalan halkanın alanı kaç cm²'dir?",
        cevap: "$\\pi \\cdot 5^2 - \\pi \\cdot 3^2 = 25\\pi - 9\\pi = 16\\pi$ cm²",
      },
    },
    {
      id: "daire11-07-kesme",
      ad: "Daire kesmesi alanı",
      aciklama:
        "Bir kirişin daireden ayırdığı parçanın (kesmenin) alanı sorulur. Kesme, daire diliminden merkezdeki üçgen çıkarılarak bulunur. Açı $90^\\circ$ ise üçgen dik üçgendir ve alanı $\\frac{r^2}{2}$'dir.",
      yontem: [
        "Dilimin alanını hesapla.",
        "İki yarıçap ve kirişin oluşturduğu üçgenin alanını hesapla.",
        "Dilimden üçgeni çıkar.",
      ],
      celdiriciler: [
        { hata: "Üçgeni çıkarmayı unutmak", uretir: "$4\\pi$" },
        { hata: "Üçgen alanında $2$'ye bölmemek ($4 \\cdot 4$)", uretir: "$4\\pi - 16$" },
        { hata: "Dilim yerine dairenin tamamından çıkarmak", uretir: "$16\\pi - 8$" },
      ],
      zorluk: "Zor",
      sikCikar: true,
      ornek: {
        soru: "Yarıçapı 4 cm olan dairede $90^\\circ$'lik merkez açının belirlediği daire kesmesinin alanı kaç cm²'dir?",
        cevap: "Dilim $= \\pi \\cdot 16 \\cdot \\frac{90}{360} = 4\\pi$. Üçgen $= \\frac{4 \\cdot 4}{2} = 8$. Kesme $= (4\\pi - 8)$ cm²",
      },
    },
  ],
};

export default kb;
