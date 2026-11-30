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
        "Dairenin çevresi verilir, alanı sorulur (ya da tersi). İki formül yarıçap üzerinden bağlanır: çevre 2πr, alan πr². Önce yarıçap bulunur.",
      yontem: [
        "Verilen büyüklükten yarıçapı bul: çevre 2πr'ye, alan πr²'ye eşittir.",
        "Yarıçapı diğer formülde yerine koy.",
        "Sonucu π'li bırak.",
      ],
      celdiriciler: [
        { hata: "Çevreyi πr sanıp r = 12 bulmak", uretir: "144π" },
        { hata: "Alan yerine çevre formülünü yeniden kullanmak", uretir: "12π" },
        { hata: "Alanda r'nin karesini almamak (π ⋅ 6)", uretir: "6π" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "Çevresi 12π cm olan dairenin alanı kaç cm²'dir?",
        cevap: "2πr = 12π ⇒ r = 6. Alan = π ⋅ 6² = 36π cm²",
      },
    },
    {
      id: "daire11-02-yay-uzunlugu",
      ad: "Yay uzunluğu",
      aciklama:
        "Yarıçap ve merkez açı verilir, yayın uzunluğu sorulur. Yay, çevrenin α ⁄ 360 kadarıdır: 2πr ⋅ α ⁄ 360.",
      yontem: [
        "Çemberin tam çevresini yaz: 2πr.",
        "Merkez açının 360°'ye oranını bul.",
        "İkisini çarp ve sadeleştir.",
      ],
      celdiriciler: [
        { hata: "Açıyı 360° yerine 180°'ye bölmek", uretir: "8π" },
        { hata: "Çevre yerine alan formülünü kullanmak (π ⋅ 81 ⋅ 80 ⁄ 360)", uretir: "18π" },
        { hata: "Çevrede 2 çarpanını unutmak (πr ⋅ α ⁄ 360)", uretir: "2π" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "Yarıçapı 9 cm olan çemberde 80°'lik merkez açının gördüğü yayın uzunluğu kaç cm'dir?",
        cevap: "2π ⋅ 9 ⋅ 80 ⁄ 360 = 18π ⋅ 2 ⁄ 9 = 4π cm",
      },
    },
    {
      id: "daire11-03-dilim-alani",
      ad: "Daire dilimi alanı",
      aciklama:
        "Yarıçap ve merkez açı verilir, daire diliminin alanı sorulur. Dilim, dairenin α ⁄ 360 kadarıdır: πr² ⋅ α ⁄ 360.",
      yontem: [
        "Dairenin tam alanını yaz: πr².",
        "Merkez açının 360°'ye oranını bul.",
        "İkisini çarp.",
      ],
      celdiriciler: [
        { hata: "Açıyı 180°'ye bölmek", uretir: "12π" },
        { hata: "Alan yerine yay uzunluğunu hesaplamak", uretir: "2π" },
        { hata: "r'nin karesini almamak (π ⋅ 6 ⋅ 60 ⁄ 360)", uretir: "π" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "Yarıçapı 6 cm olan dairede merkez açısı 60° olan daire diliminin alanı kaç cm²'dir?",
        cevap: "π ⋅ 6² ⋅ 60 ⁄ 360 = 36π ⁄ 6 = 6π cm²",
      },
    },
    {
      id: "daire11-04-dilim-cevresi",
      ad: "Daire diliminin çevresi",
      aciklama:
        "Bir daire diliminin (ya da çeyrek, yarım dairenin) çevresi sorulur. Çevre yalnız yaydan oluşmaz; yaya iki yarıçap da eklenir.",
      yontem: [
        "Yay uzunluğunu hesapla.",
        "İki yarıçapı ekle: yay + 2r.",
        "π'li ve π'siz terimleri ayrı bırak; birleştirme.",
      ],
      celdiriciler: [
        { hata: "Yalnız yayı yazıp yarıçapları eklememek", uretir: "2π" },
        { hata: "Tek yarıçap eklemek", uretir: "2π + 6" },
        { hata: "π'li ve π'siz terimi toplamak", uretir: "14π" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "Yarıçapı 6 cm, merkez açısı 60° olan daire diliminin çevresi kaç cm'dir?",
        cevap: "Yay = 2π ⋅ 6 ⋅ 60 ⁄ 360 = 2π. Çevre = 2π + 6 + 6 = (2π + 12) cm",
      },
    },
    {
      id: "daire11-05-yaydan-aci",
      ad: "Yay uzunluğundan merkez açıyı bulma",
      aciklama:
        "Yarıçap ve yay uzunluğu (ya da dilim alanı) verilir, merkez açı sorulur. Yayın tam çevreye oranı, açının 360°'ye oranına eşittir.",
      yontem: [
        "Tam çevreyi hesapla.",
        "Yay ⁄ çevre oranını bul.",
        "Bu oranı 360° ile çarp.",
      ],
      celdiriciler: [
        { hata: "Çevreyi πr almak (6π ⁄ 12π)", uretir: "180°" },
        { hata: "Oranı 360° yerine 180° ile çarpmak", uretir: "45°" },
        { hata: "Oranı ters kurmak (24π ⁄ 6π)", uretir: "4" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "Yarıçapı 12 cm olan çemberde uzunluğu 6π cm olan yayı gören merkez açı kaç derecedir?",
        cevap: "Çevre = 24π. 6π ⁄ 24π = 1⁄4 ⇒ açı = 360° ⁄ 4 = 90°",
      },
    },
    {
      id: "daire11-06-halka",
      ad: "Halka (iki daire arasındaki bölge) alanı",
      aciklama:
        "Aynı merkezli iki daire arasında kalan bölgenin alanı sorulur. Büyük dairenin alanından küçük dairenin alanı çıkarılır; yarıçapların farkının karesi alınmaz.",
      yontem: [
        "Büyük dairenin alanını hesapla: πR².",
        "Küçük dairenin alanını hesapla: πr².",
        "Farkı al: π(R² − r²).",
      ],
      celdiriciler: [
        { hata: "Yarıçapların farkının karesini almak (π ⋅ 2²)", uretir: "4π" },
        { hata: "Alanları çıkarmak yerine toplamak", uretir: "34π" },
        { hata: "Kare almadan çıkarmak (5π − 3π)", uretir: "2π" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "Aynı merkezli iki dairenin yarıçapları 3 cm ve 5 cm'dir. Aralarında kalan halkanın alanı kaç cm²'dir?",
        cevap: "π ⋅ 5² − π ⋅ 3² = 25π − 9π = 16π cm²",
      },
    },
    {
      id: "daire11-07-kesme",
      ad: "Daire kesmesi alanı",
      aciklama:
        "Bir kirişin daireden ayırdığı parçanın (kesmenin) alanı sorulur. Kesme, daire diliminden merkezdeki üçgen çıkarılarak bulunur. Açı 90° ise üçgen dik üçgendir ve alanı r² ⁄ 2'dir.",
      yontem: [
        "Dilimin alanını hesapla.",
        "İki yarıçap ve kirişin oluşturduğu üçgenin alanını hesapla.",
        "Dilimden üçgeni çıkar.",
      ],
      celdiriciler: [
        { hata: "Üçgeni çıkarmayı unutmak", uretir: "4π" },
        { hata: "Üçgen alanında 2'ye bölmemek (4 ⋅ 4)", uretir: "4π − 16" },
        { hata: "Dilim yerine dairenin tamamından çıkarmak", uretir: "16π − 8" },
      ],
      zorluk: "Zor",
      sikCikar: true,
      ornek: {
        soru: "Yarıçapı 4 cm olan dairede 90°'lik merkez açının belirlediği daire kesmesinin alanı kaç cm²'dir?",
        cevap: "Dilim = π ⋅ 16 ⋅ 90 ⁄ 360 = 4π. Üçgen = 4 ⋅ 4 ⁄ 2 = 8. Kesme = (4π − 8) cm²",
      },
    },
  ],
};

export default kb;
