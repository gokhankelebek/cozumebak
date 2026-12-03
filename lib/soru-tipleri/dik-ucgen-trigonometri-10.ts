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
        "Dik üçgenin kenarları (ya da ikisi) verilir, bir dar açının sinüsü, kosinüsü veya tanjantı sorulur. Oranlar açıya göre kurulur: $\\sin = \\frac{\\text{karşı}}{\\text{hipotenüs}}$, $\\cos = \\frac{\\text{komşu}}{\\text{hipotenüs}}$, $\\tan = \\frac{\\text{karşı}}{\\text{komşu}}$.",
      yontem: [
        "Eksik kenar varsa Pisagor bağıntısıyla bul.",
        "Sorulan açıyı işaretle; karşısındaki ve yanındaki dik kenarı belirle.",
        "Hipotenüsün dik açının karşısındaki en uzun kenar olduğunu unutma.",
        "Oranları yaz ve istenen işlemi yap.",
      ],
      celdiriciler: [
        { hata: "Karşı ve komşu kenarı karıştırmak", uretir: "$\\sin$ ile $\\cos$ değerleri yer değiştirmiş sonuç" },
        { hata: "Oranı ters kurmak ($\\frac{\\text{hipotenüs}}{\\text{karşı}}$)", uretir: "1'den büyük sinüs değeri ($\\frac{13}{5}$)" },
        { hata: "Tanjantta hipotenüsü kullanmak", uretir: "$\\frac{5}{12}$ yerine $\\frac{5}{13}$" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "Dik kenarları 5 cm ve 12 cm olan dik üçgende, 5 cm'lik kenarın karşısındaki açı $\\theta$'dır. $\\sin \\theta + \\cos \\theta$ kaçtır?",
        cevap: "Hipotenüs: $\\sqrt{5^2 + 12^2} = 13$. $\\sin \\theta = \\frac{5}{13}$, $\\cos \\theta = \\frac{12}{13} \\Rightarrow \\sin \\theta + \\cos \\theta = \\frac{17}{13}$",
      },
    },
    {
      id: "trig10-02-orandan-oran",
      ad: "Bir oran verilince diğerlerini bulma",
      aciklama:
        "Dar bir açının tek bir trigonometrik oranı verilir, diğer oranlar ya da bunlarla kurulan bir ifade sorulur. Verilen orana uyan bir dik üçgen çizilir, üçüncü kenar Pisagor'la bulunur ve istenen oran okunur.",
      yontem: [
        "Verilen oranı kenarlara yerleştir: $\\tan \\theta = \\frac{3}{4}$ ise karşı 3, komşu 4.",
        "Üçüncü kenarı Pisagor bağıntısıyla bul.",
        "İstenen oranları aynı üçgenden oku.",
        "İfadeyi hesapla.",
      ],
      celdiriciler: [
        { hata: "Verilen oranın pay ve paydasını doğrudan $\\sin$ ve $\\cos$ saymak ($\\sin \\theta = 3$, $\\cos \\theta = 4$)", uretir: "1'den büyük oranlarla bulunan 7" },
        { hata: "Hipotenüsü kenarları toplayarak bulmak ($3 + 4 = 7$)", uretir: "$\\frac{3}{7} + \\frac{4}{7} = 1$" },
        { hata: "Pisagor yerine $4^2 - 3^2$ hesaplamak", uretir: "Hipotenüs $\\sqrt{7}$ alınarak bulunan köklü sonuç" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "$\\theta$ bir dar açı ve $\\tan \\theta = \\frac{3}{4}$ ise $\\sin \\theta + \\cos \\theta$ kaçtır?",
        cevap: "Karşı 3, komşu 4 $\\Rightarrow$ hipotenüs 5. $\\sin \\theta = \\frac{3}{5}$, $\\cos \\theta = \\frac{4}{5} \\Rightarrow \\sin \\theta + \\cos \\theta = \\frac{7}{5}$",
      },
    },
    {
      id: "trig10-03-ozel-acilar",
      ad: "Özel açıların değerleriyle işlem",
      aciklama:
        "$30^\\circ$, $45^\\circ$ ve $60^\\circ$'nin trigonometrik değerlerinden oluşan bir işlem sorulur. Değerler ezberden ya da 30-60-90 ve 45-45-90 üçgenlerinden yazılır; $30^\\circ$ ile $60^\\circ$'nin sinüs ve kosinüsü yer değiştirir.",
      yontem: [
        "Her terimin değerini yaz: $\\sin 30^\\circ = \\frac{1}{2}$, $\\sin 60^\\circ = \\frac{\\sqrt{3}}{2}$, $\\sin 45^\\circ = \\cos 45^\\circ = \\frac{\\sqrt{2}}{2}$, $\\tan 45^\\circ = 1$.",
        "$\\cos 30^\\circ = \\sin 60^\\circ$ ve $\\cos 60^\\circ = \\sin 30^\\circ$ olduğunu kullan.",
        "Çarpmaları yap, köklü çarpımları sadeleştir.",
        "Toplama ve çıkarmayı tamamla.",
      ],
      celdiriciler: [
        { hata: "$\\sin 60^\\circ$ ile $\\sin 30^\\circ$ değerlerini karıştırmak", uretir: "$2 \\cdot \\frac{1}{2} \\cdot \\frac{1}{2} - 1 = -\\frac{1}{2}$" },
        { hata: "$\\frac{\\sqrt{3}}{2} \\cdot \\frac{\\sqrt{3}}{2}$ çarpımını $\\frac{\\sqrt{3}}{2}$ bırakmak", uretir: "$\\sqrt{3} - 1$" },
        { hata: "$\\tan 45^\\circ$ değerini $\\frac{\\sqrt{2}}{2}$ almak", uretir: "$\\frac{3}{2} - \\frac{\\sqrt{2}}{2}$" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "$2 \\cdot \\sin 60^\\circ \\cdot \\cos 30^\\circ - \\tan 45^\\circ$ işleminin sonucu kaçtır?",
        cevap: "$2 \\cdot \\frac{\\sqrt{3}}{2} \\cdot \\frac{\\sqrt{3}}{2} - 1 = 2 \\cdot \\frac{3}{4} - 1 = \\frac{3}{2} - 1 = \\frac{1}{2}$",
      },
    },
    {
      id: "trig10-04-ozel-ucgen",
      ad: "Özel üçgenlerde kenar bulma (30-60-90, 45-45-90)",
      aciklama:
        "Açıları $30^\\circ$-$60^\\circ$-$90^\\circ$ ya da $45^\\circ$-$45^\\circ$-$90^\\circ$ olan bir dik üçgenin tek kenarı verilir, diğerleri sorulur. 30-60-90 üçgeninde kenarlar $1 : \\sqrt{3} : 2$, 45-45-90 üçgeninde $1 : 1 : \\sqrt{2}$ oranındadır.",
      yontem: [
        "Üçgenin türünü açılarından belirle.",
        "Verilen kenarın hangi açının karşısında olduğuna bak.",
        "$30^\\circ$'nin karşısı hipotenüsün yarısıdır; $60^\\circ$'nin karşısı bunun $\\sqrt{3}$ katıdır.",
        "45-45-90 üçgeninde hipotenüs, dik kenarın $\\sqrt{2}$ katıdır.",
      ],
      celdiriciler: [
        { hata: "$30^\\circ$ ile $60^\\circ$'nin karşısındaki kenarları yer değiştirmek", uretir: "5 ile $5\\sqrt{3}$ ters yazılmış cevap" },
        { hata: "$60^\\circ$'nin karşısını hipotenüsün yarısı almak", uretir: "İki dik kenarı da 5 bulan sonuç" },
        { hata: "$\\sqrt{3}$ yerine $\\sqrt{2}$ ile çarpmak", uretir: "$5\\sqrt{2}$" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "Açıları $30^\\circ$, $60^\\circ$ ve $90^\\circ$ olan bir üçgenin hipotenüsü 10 cm'dir. Dik kenarların uzunluklarını bulunuz.",
        cevap: "$30^\\circ$'nin karşısı: $\\frac{10}{2} = 5$ cm. $60^\\circ$'nin karşısı: $5\\sqrt{3}$ cm",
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
        { hata: "Sinüs yerine kosinüs kullanmak", uretir: "$6 \\cdot \\cos 60^\\circ = 3$ m (duvardaki yükseklik yerine yerdeki uzaklık)" },
        { hata: "Tanjant kullanıp merdiveni komşu kenar saymak", uretir: "$6 \\cdot \\tan 60^\\circ = 6\\sqrt{3}$ m" },
        { hata: "$\\sin 60^\\circ$ değerini $\\frac{1}{2}$ almak", uretir: "3 m" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "6 m uzunluğundaki bir merdiven duvara dayalıdır ve yerle $60^\\circ$'lik açı yapmaktadır. Merdivenin duvara değdiği nokta yerden kaç metre yüksektedir?",
        cevap: "Yükseklik açının karşısında, merdiven hipotenüstür: $\\sin 60^\\circ = \\frac{h}{6} \\Rightarrow h = 6 \\cdot \\frac{\\sqrt{3}}{2} = 3\\sqrt{3}$ m",
      },
    },
    {
      id: "trig10-06-temel-ozdeslik",
      ad: "$\\sin^2 \\theta + \\cos^2 \\theta = 1$ özdeşliğiyle sadeleştirme",
      aciklama:
        "$\\sin \\theta$ ve $\\cos \\theta$ içeren bir ifadenin en sade hâli sorulur. Parantez kareleri açılır, $\\sin^2 \\theta + \\cos^2 \\theta$ görülen yere 1 yazılır; $\\tan \\theta$ varsa $\\frac{\\sin \\theta}{\\cos \\theta}$ olarak açılır.",
      yontem: [
        "Kare alınan parantezleri aç: $(a \\pm b)^2 = a^2 \\pm 2ab + b^2$.",
        "$\\sin^2 \\theta + \\cos^2 \\theta$ gruplarını bul ve 1 yaz.",
        "Zıt işaretli terimleri sadeleştir.",
        "$\\tan \\theta$ içeren ifadelerde $\\tan \\theta = \\frac{\\sin \\theta}{\\cos \\theta}$ yaz.",
      ],
      celdiriciler: [
        { hata: "$(\\sin \\theta - \\cos \\theta)^2$ açılımında orta terimi artı almak", uretir: "$2 + 4 \\sin \\theta \\cos \\theta$" },
        { hata: "$\\sin^2 \\theta$ ifadesini $\\sin(\\theta^2)$ gibi düşünmek", uretir: "Sadeleşmeyen ifade" },
        { hata: "$\\sin^2 \\theta + \\cos^2 \\theta$ yerine 2 yazmak", uretir: "4" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "$(\\sin \\theta + \\cos \\theta)^2 + (\\sin \\theta - \\cos \\theta)^2$ ifadesinin en sade hâli nedir?",
        cevap: "$(1 + 2 \\sin \\theta \\cos \\theta) + (1 - 2 \\sin \\theta \\cos \\theta) = 2$",
      },
    },
    {
      id: "trig10-07-tumler-acilar",
      ad: "Tümler açıların oranları",
      aciklama:
        "Toplamı $90^\\circ$ olan iki açının oranları birlikte verilir. Bir dik üçgende bir dar açının karşısındaki kenar, diğer dar açının komşusudur; bu yüzden $\\sin \\theta = \\cos(90^\\circ - \\theta)$ olur.",
      yontem: [
        "Açıların toplamının $90^\\circ$ olup olmadığına bak ($20^\\circ + 70^\\circ$).",
        "Birini diğerine çevir: $\\cos 70^\\circ = \\sin 20^\\circ$.",
        "Aynı olan oranları sadeleştir.",
        "Kalan özel açı değerlerini yaz.",
      ],
      celdiriciler: [
        { hata: "$\\frac{\\sin 20^\\circ}{\\cos 70^\\circ}$ oranını $\\frac{20}{70}$ gibi sadeleştirmek", uretir: "$\\frac{2}{7} + 1$" },
        { hata: "$\\sin 20^\\circ = \\sin 70^\\circ$ saymak", uretir: "Sadeleşmeyen ifade" },
        { hata: "$\\tan 45^\\circ$ değerini unutmak ya da 0 almak", uretir: "1" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "$\\frac{\\sin 20^\\circ}{\\cos 70^\\circ} + \\tan 45^\\circ$ işleminin sonucu kaçtır?",
        cevap: "$\\cos 70^\\circ = \\sin 20^\\circ \\Rightarrow \\frac{\\sin 20^\\circ}{\\sin 20^\\circ} + 1 = 1 + 1 = 2$",
      },
    },
  ],
};

export default kb;
