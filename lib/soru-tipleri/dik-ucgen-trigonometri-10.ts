import type { TopicSoruTipleri } from "./types";

// DİK ÜÇGENDE TRİGONOMETRİK ORANLAR VE ÖZDEŞLİKLER (10. sınıf · Geometrik
// Şekiller). sin, cos, tan oranları, özel açılar (30°, 45°, 60°), özel
// üçgenler ve sin²θ + cos²θ = 1. Arketipler MEB programındaki öğrenme
// çıktılarından ve okul sınavlarının alışılmış soru kalıplarından çıkarıldı
// (ÖSYM kataloğundan değil). Ordered easy→hard. Every örnek is hand-verified.
const kb: TopicSoruTipleri = {
  slug: "dik-ucgen-trigonometri-10",
  durum: "taslak",
  tipler: [
    {
      id: "trig10-01-kenardan-oran",
      ad: "Kenar uzunluklarından trigonometrik oran bulma",
      aciklama:
        "Dik üçgenin kenarları (ya da ikisi) verilir, bir dar açının sinüsü, kosinüsü veya tanjantı sorulur. Oranlar açıya göre kurulur: sin = karşı ⁄ hipotenüs, cos = komşu ⁄ hipotenüs, tan = karşı ⁄ komşu.",
      yontem: [
        "Eksik kenar varsa Pisagor bağıntısıyla bul.",
        "Sorulan açıyı işaretle; karşısındaki ve yanındaki dik kenarı belirle.",
        "Hipotenüsün dik açının karşısındaki en uzun kenar olduğunu unutma.",
        "Oranları yaz ve istenen işlemi yap.",
      ],
      celdiriciler: [
        { hata: "Karşı ve komşu kenarı karıştırmak", uretir: "sin ile cos değerleri yer değiştirmiş sonuç" },
        { hata: "Oranı ters kurmak (hipotenüs ⁄ karşı)", uretir: "1'den büyük sinüs değeri (13⁄5)" },
        { hata: "Tanjantta hipotenüsü kullanmak", uretir: "5⁄12 yerine 5⁄13" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "Dik kenarları 5 cm ve 12 cm olan dik üçgende, 5 cm'lik kenarın karşısındaki açı θ'dır. sin θ + cos θ kaçtır?",
        cevap: "Hipotenüs: √(5² + 12²) = 13. sin θ = 5⁄13, cos θ = 12⁄13 ⇒ sin θ + cos θ = 17⁄13",
      },
    },
    {
      id: "trig10-02-orandan-oran",
      ad: "Bir oran verilince diğerlerini bulma",
      aciklama:
        "Dar bir açının tek bir trigonometrik oranı verilir, diğer oranlar ya da bunlarla kurulan bir ifade sorulur. Verilen orana uyan bir dik üçgen çizilir, üçüncü kenar Pisagor'la bulunur ve istenen oran okunur.",
      yontem: [
        "Verilen oranı kenarlara yerleştir: tan θ = 3⁄4 ise karşı 3, komşu 4.",
        "Üçüncü kenarı Pisagor bağıntısıyla bul.",
        "İstenen oranları aynı üçgenden oku.",
        "İfadeyi hesapla.",
      ],
      celdiriciler: [
        { hata: "Verilen oranın pay ve paydasını doğrudan sin ve cos saymak (sin θ = 3, cos θ = 4)", uretir: "1'den büyük oranlarla bulunan 7" },
        { hata: "Hipotenüsü kenarları toplayarak bulmak (3 + 4 = 7)", uretir: "3⁄7 + 4⁄7 = 1" },
        { hata: "Pisagor yerine 4² − 3² hesaplamak", uretir: "Hipotenüs √7 alınarak bulunan köklü sonuç" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "θ bir dar açı ve tan θ = 3⁄4 ise sin θ + cos θ kaçtır?",
        cevap: "Karşı 3, komşu 4 ⇒ hipotenüs 5. sin θ = 3⁄5, cos θ = 4⁄5 ⇒ sin θ + cos θ = 7⁄5",
      },
    },
    {
      id: "trig10-03-ozel-acilar",
      ad: "Özel açıların değerleriyle işlem",
      aciklama:
        "30°, 45° ve 60°'nin trigonometrik değerlerinden oluşan bir işlem sorulur. Değerler ezberden ya da 30-60-90 ve 45-45-90 üçgenlerinden yazılır; 30° ile 60°'nin sinüs ve kosinüsü yer değiştirir.",
      yontem: [
        "Her terimin değerini yaz: sin 30° = 1⁄2, sin 60° = √3⁄2, sin 45° = cos 45° = √2⁄2, tan 45° = 1.",
        "cos 30° = sin 60° ve cos 60° = sin 30° olduğunu kullan.",
        "Çarpmaları yap, köklü çarpımları sadeleştir.",
        "Toplama ve çıkarmayı tamamla.",
      ],
      celdiriciler: [
        { hata: "sin 60° ile sin 30° değerlerini karıştırmak", uretir: "2⋅(1⁄2)⋅(1⁄2) − 1 = −1⁄2" },
        { hata: "√3⁄2 ⋅ √3⁄2 çarpımını √3⁄2 bırakmak", uretir: "√3 − 1" },
        { hata: "tan 45° değerini √2⁄2 almak", uretir: "3⁄2 − √2⁄2" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "2⋅sin 60°⋅cos 30° − tan 45° işleminin sonucu kaçtır?",
        cevap: "2⋅(√3⁄2)⋅(√3⁄2) − 1 = 2⋅(3⁄4) − 1 = 3⁄2 − 1 = 1⁄2",
      },
    },
    {
      id: "trig10-04-ozel-ucgen",
      ad: "Özel üçgenlerde kenar bulma (30-60-90, 45-45-90)",
      aciklama:
        "Açıları 30°-60°-90° ya da 45°-45°-90° olan bir dik üçgenin tek kenarı verilir, diğerleri sorulur. 30-60-90 üçgeninde kenarlar 1 : √3 : 2, 45-45-90 üçgeninde 1 : 1 : √2 oranındadır.",
      yontem: [
        "Üçgenin türünü açılarından belirle.",
        "Verilen kenarın hangi açının karşısında olduğuna bak.",
        "30°'nin karşısı hipotenüsün yarısıdır; 60°'nin karşısı bunun √3 katıdır.",
        "45-45-90 üçgeninde hipotenüs, dik kenarın √2 katıdır.",
      ],
      celdiriciler: [
        { hata: "30° ile 60°'nin karşısındaki kenarları yer değiştirmek", uretir: "5 ile 5√3 ters yazılmış cevap" },
        { hata: "60°'nin karşısını hipotenüsün yarısı almak", uretir: "İki dik kenarı da 5 bulan sonuç" },
        { hata: "√3 yerine √2 ile çarpmak", uretir: "5√2" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "Açıları 30°, 60° ve 90° olan bir üçgenin hipotenüsü 10 cm'dir. Dik kenarların uzunluklarını bulunuz.",
        cevap: "30°'nin karşısı: 10 ⁄ 2 = 5 cm. 60°'nin karşısı: 5√3 cm",
      },
    },
    {
      id: "trig10-05-uygulama",
      ad: "Trigonometrik oranla uzunluk bulma (günlük yaşam)",
      aciklama:
        "Merdiven, rampa, gölge ya da bir binanın yüksekliği gibi bir durum verilir. Şekilde bir dik üçgen oluşur; bilinen kenar ile istenen kenarı birbirine bağlayan oran seçilir.",
      yontem: [
        "Durumu dik üçgen olarak çiz; açıyı ve bilinen kenarı yerleştir.",
        "Bilinen ve istenen kenarın açıya göre konumunu belirle (karşı, komşu, hipotenüs).",
        "Bu iki kenarı içeren oranı seç: karşı–hipotenüs ise sinüs, komşu–hipotenüs ise kosinüs, karşı–komşu ise tanjant.",
        "Denklemi kur ve çöz; birimi yaz.",
      ],
      celdiriciler: [
        { hata: "Sinüs yerine kosinüs kullanmak", uretir: "6⋅cos 60° = 3 m (duvardaki yükseklik yerine yerdeki uzaklık)" },
        { hata: "Tanjant kullanıp merdiveni komşu kenar saymak", uretir: "6⋅tan 60° = 6√3 m" },
        { hata: "sin 60° değerini 1⁄2 almak", uretir: "3 m" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "6 m uzunluğundaki bir merdiven duvara dayalıdır ve yerle 60°'lik açı yapmaktadır. Merdivenin duvara değdiği nokta yerden kaç metre yüksektedir?",
        cevap: "Yükseklik açının karşısında, merdiven hipotenüstür: sin 60° = h ⁄ 6 ⇒ h = 6⋅(√3⁄2) = 3√3 m",
      },
    },
    {
      id: "trig10-06-temel-ozdeslik",
      ad: "sin²θ + cos²θ = 1 özdeşliğiyle sadeleştirme",
      aciklama:
        "sin θ ve cos θ içeren bir ifadenin en sade hâli sorulur. Parantez kareleri açılır, sin²θ + cos²θ görülen yere 1 yazılır; tan θ varsa sin θ ⁄ cos θ olarak açılır.",
      yontem: [
        "Kare alınan parantezleri aç: (a ± b)² = a² ± 2ab + b².",
        "sin²θ + cos²θ gruplarını bul ve 1 yaz.",
        "Zıt işaretli terimleri sadeleştir.",
        "tan θ içeren ifadelerde tan θ = sin θ ⁄ cos θ yaz.",
      ],
      celdiriciler: [
        { hata: "(sin θ − cos θ)² açılımında orta terimi artı almak", uretir: "2 + 4 sin θ cos θ" },
        { hata: "sin²θ ifadesini sin(θ²) gibi düşünmek", uretir: "Sadeleşmeyen ifade" },
        { hata: "sin²θ + cos²θ yerine 2 yazmak", uretir: "4" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "(sin θ + cos θ)² + (sin θ − cos θ)² ifadesinin en sade hâli nedir?",
        cevap: "(1 + 2 sin θ cos θ) + (1 − 2 sin θ cos θ) = 2",
      },
    },
    {
      id: "trig10-07-tumler-acilar",
      ad: "Tümler açıların oranları",
      aciklama:
        "Toplamı 90° olan iki açının oranları birlikte verilir. Bir dik üçgende bir dar açının karşısındaki kenar, diğer dar açının komşusudur; bu yüzden sin θ = cos(90° − θ) olur.",
      yontem: [
        "Açıların toplamının 90° olup olmadığına bak (20° + 70°).",
        "Birini diğerine çevir: cos 70° = sin 20°.",
        "Aynı olan oranları sadeleştir.",
        "Kalan özel açı değerlerini yaz.",
      ],
      celdiriciler: [
        { hata: "sin 20° ⁄ cos 70° oranını 20⁄70 gibi sadeleştirmek", uretir: "2⁄7 + 1" },
        { hata: "sin 20° = sin 70° saymak", uretir: "Sadeleşmeyen ifade" },
        { hata: "tan 45° değerini unutmak ya da 0 almak", uretir: "1" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "sin 20° ⁄ cos 70° + tan 45° işleminin sonucu kaçtır?",
        cevap: "cos 70° = sin 20° ⇒ sin 20° ⁄ sin 20° + 1 = 1 + 1 = 2",
      },
    },
  ],
};

export default kb;
