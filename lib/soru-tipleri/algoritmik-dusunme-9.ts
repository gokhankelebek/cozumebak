import type { TopicSoruTipleri } from "./types";

// ALGORİTMİK DÜŞÜNME (9. sınıf · Algoritma ve Bilişim). Algoritmanın
// özellikleri, akış şeması sembolleri, sıralı adımlar, koşul ve döngü
// izleme. Arketipler MEB programındaki öğrenme çıktılarından ve okul
// sınavlarının alışılmış soru kalıplarından çıkarıldı (ÖSYM kataloğundan
// değil). Ordered easy→hard. Every örnek is hand-verified.
const kb: TopicSoruTipleri = {
  slug: "algoritmik-dusunme-9",
  durum: "taslak",
  tipler: [
    {
      id: "algo9-01-ozellikler",
      ad: "Algoritmanın özellikleri",
      aciklama:
        "Bir adım listesi verilir ve algoritma olup olmadığı ya da hangi özelliğin eksik olduğu sorulur. Algoritmanın adımları belirli (tek anlamlı), sonlu ve sıralı olmalıdır; girdiden çıktıya ulaşmalıdır.",
      yontem: [
        "Her adımı oku: iki kişi aynı adımı farklı uygulayabilir mi? Uygulayabiliyorsa belirli değildir.",
        "Adımların bir yerde bitip bitmediğine bak (sonluluk).",
        "Sıranın açık olup olmadığına bak.",
        "Eksik olan özelliği adıyla yaz.",
      ],
      celdiriciler: [
        { hata: "Adım sayısı az diye sonluluğun eksik olduğunu söylemek", uretir: "Sonluluk" },
        { hata: "Belirsiz adımı fark etmeyip listeyi algoritma saymak", uretir: "Eksik yok" },
        { hata: "\"Bir sayı al\" adımını belirsiz saymak", uretir: "1. adım belirsiz" },
      ],
      zorluk: "Kolay",
      sikCikar: false,
      ornek: {
        soru: "\"1. Bir sayı al. 2. Sayıyı uygun bir sayıyla çarp. 3. Sonucu yaz.\" adımları bir algoritma için hangi özelliği taşımaz?",
        cevap: "2. adımda \"uygun bir sayı\" tek anlamlı değildir $\\Rightarrow$ belirlilik (kesinlik) özelliği eksiktir",
      },
    },
    {
      id: "algo9-02-akis-semasi-sembol",
      ad: "Akış şeması sembolünü seçme",
      aciklama:
        "Bir adım verilir ve akış şemasında hangi sembolle gösterileceği sorulur. Başla ve bitir oval, işlem ve atama dikdörtgen, koşul sorusu eşkenar dörtgendir. Karar sembolünden Evet ve Hayır olmak üzere iki ok çıkar.",
      yontem: [
        "Adımın türünü belirle: başlangıç–bitiş, hesaplama ya da soru.",
        "Soru biçimindeki adımlar (… mı?) karardır: eşkenar dörtgen.",
        "Hesaplama ve atamalar işlemdir: dikdörtgen.",
        "Başla ve bitir adımları ovaldir.",
      ],
      celdiriciler: [
        { hata: "Koşul sorusunu işlem saymak", uretir: "Üçü de dikdörtgen" },
        { hata: "İşlem ile kararın sembolünü yer değiştirmek", uretir: "$t = a + b$ eşkenar dörtgen, \"$x > 0$ mı?\" dikdörtgen" },
        { hata: "Bitir adımını işlem saymak", uretir: "Bitir dikdörtgen" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "Bir akış şemasında \"$t = a + b$\", \"$x > 0$ mı?\" ve \"Bitir\" adımları hangi sembollerle gösterilir?",
        cevap: "$t = a + b$: dikdörtgen (işlem). \"$x > 0$ mı?\": eşkenar dörtgen (karar). Bitir: oval",
      },
    },
    {
      id: "algo9-03-sirali-cikti",
      ad: "Sıralı adımların çıktısı",
      aciklama:
        "Koşul ve döngü içermeyen, birkaç atamadan oluşan bir algoritmanın çıktısı sorulur. Adımlar sırayla uygulanır ve her adımda değişkenlerin o andaki değeri kullanılır.",
      yontem: [
        "Girdiyi yaz.",
        "Her atamayı sırayla hesapla; işlem önceliğine uy.",
        "Sonraki adımlarda yeni değerleri kullan.",
        "\"Yaz\" denilen değişkenin değerini ver.",
      ],
      celdiriciler: [
        { hata: "Son adımı atlayıp $y$'yi yazmak", uretir: "10" },
        { hata: "$3x - 2$ yerine $3x + 2$ hesaplamak", uretir: "18" },
        { hata: "Çıktı olarak girdiyi yazmak", uretir: "4" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "\"$x = 4$ al; $y = 3x - 2$ hesapla; $z = y + x$ hesapla; $z$'yi yaz\" algoritmasının çıktısı kaçtır?",
        cevap: "$y = 3 \\cdot 4 - 2 = 10$, $z = 10 + 4 = 14 \\Rightarrow$ çıktı 14",
      },
    },
    {
      id: "algo9-04-kosul",
      ad: "Koşullu algoritmanın çıktısı",
      aciklama:
        "\"Eğer … ise … değilse …\" yapısındaki bir algoritma ve bir ya da iki girdi verilir. Her girdi için önce koşul sınanır, sonra yalnız ilgili dal uygulanır.",
      yontem: [
        "Girdiyi koşulda yerine yaz: doğru mu, yanlış mı?",
        "Doğruysa \"ise\" dalını, yanlışsa \"değilse\" dalını uygula.",
        "Öbür dalı hiç hesaplama.",
        "Her girdi için bu işlemi baştan yap.",
      ],
      celdiriciler: [
        { hata: "Dalları ters uygulamak", uretir: "3,5 ve 31" },
        { hata: "Her iki girdiye de \"değilse\" dalını uygulamak", uretir: "22 ve 31" },
        { hata: "Her iki girdiye de \"ise\" dalını uygulamak", uretir: "3,5 ve 5" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "\"$x$ al; eğer $x$ çift ise $y = \\frac{x}{2}$, değilse $y = 3x + 1$; $y$'yi yaz\" algoritmasının $x = 7$ ve $x = 10$ için çıktılarını bulunuz.",
        cevap: "$x = 7$ tek: $y = 3 \\cdot 7 + 1 = 22$. $x = 10$ çift: $y = \\frac{10}{2} = 5$",
      },
    },
    {
      id: "algo9-05-sinir-degeri",
      ad: "Koşulda sınır değeri",
      aciklama:
        "Girdi tam koşuldaki sınır değerine eşittir ve çıktı sorulur. Sonucu, koşulda \"$>$\" mi yoksa \"$\\ge$\" mi yazdığı belirler; sözle anlatılan kural ile yazılan koşulun uyuşup uyuşmadığı da sorulabilir.",
      yontem: [
        "Koşuldaki karşılaştırma işaretini dikkatle oku.",
        "Sınır değerini yerine yaz: $50 > 50$ yanlış, $50 \\ge 50$ doğrudur.",
        "Buna göre hangi dalın çalışacağını belirle.",
        "Kural \"50 ve üzeri\" diyorsa koşulun $\\ge$ olması gerektiğini belirt.",
      ],
      celdiriciler: [
        { hata: "\"$>$\" işaretini \"$\\ge$\" gibi okumak", uretir: "Geçti" },
        { hata: "Sınır değerinde iki dalın da çalıştığını düşünmek", uretir: "Geçti ve Kaldı" },
        { hata: "Koşulu düzeltirken $n > 49{,}5$ gibi dolaylı bir yol önermek", uretir: "$n > 49{,}5$" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "Notu 50 ve üzeri olanların geçtiği bir sınav için \"$n$ al; eğer $n > 50$ ise 'Geçti' yaz, değilse 'Kaldı' yaz\" algoritması yazılmıştır. $n = 50$ için çıktı nedir? Algoritma kurala uygun mudur?",
        cevap: "$50 > 50$ yanlıştır $\\Rightarrow$ çıktı \"Kaldı\". Kurala uygun değildir; koşul $n \\ge 50$ olmalıdır",
      },
    },
    {
      id: "algo9-06-dongu-izleme",
      ad: "Döngünün çıktısını izleyerek bulma",
      aciklama:
        "Bir sayaçla çalışan döngü verilir ve çıktı sorulur. Her turda önce koşul denetlenir, sonra gövdedeki adımlar sırayla uygulanır; değişkenlerin değerleri tur tur bir tabloya yazılır.",
      yontem: [
        "Başlangıç değerlerini tabloya yaz.",
        "Koşulu denetle; sağlanıyorsa gövdeyi uygula.",
        "Gövdede her atamada değişkenin o andaki değerini kullan.",
        "Koşul bozulunca dur ve istenen değeri yaz.",
      ],
      celdiriciler: [
        { hata: "Son turu atlamak ($k \\le 3$ yerine $k < 3$)", uretir: "8" },
        { hata: "$k = 4$ için bir tur daha çalıştırmak", uretir: "42" },
        { hata: "Her turda $s$ yerine başlangıç değerini kullanmak ($2 \\cdot 1 + 3$)", uretir: "5" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "\"$s = 1$; $k = 1$; $k \\le 3$ olduğu sürece: $s = 2s + k$, $k = k + 1$; $s$'yi yaz\" algoritmasının çıktısı kaçtır?",
        cevap: "$k = 1$: $s = 3$. $k = 2$: $s = 8$. $k = 3$: $s = 19$. $k = 4$ olunca döngü durur $\\Rightarrow$ çıktı 19",
      },
    },
    {
      id: "algo9-07-tur-sayisi",
      ad: "Döngü kaç kez çalışır?",
      aciklama:
        "Sayaç yerine değeri değişen bir değişkene bağlı koşulla çalışan döngü verilir ve gövdenin kaç kez çalıştığı sorulur. Koşul her turun başında denetlenir; değişken koşulu hiç bozmayacaksa döngü sonsuza gider.",
      yontem: [
        "Değişkenin değerini her turdan sonra yaz.",
        "Her turdan önce koşulu denetle.",
        "Koşulun ilk kez bozulduğu yerde dur; o ana kadarki tur sayısını say.",
        "Değişken koşula hiç yaklaşmıyorsa döngünün bitmeyeceğini belirt.",
      ],
      celdiriciler: [
        { hata: "$x = 12{,}5$ için koşulu sağlanmıyor sayıp erken durmak", uretir: "3" },
        { hata: "Koşul bozulduktan sonra bir tur daha saymak", uretir: "5" },
        { hata: "Tur sayısı yerine $x$'in son değerini yazmak", uretir: "6,25" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      ornek: {
        soru: "\"$x = 100$; $x > 10$ olduğu sürece: $x = \\frac{x}{2}$\" döngüsünde gövde kaç kez çalışır?",
        cevap: "$x$ sırasıyla $50$, $25$, $12{,}5$ ve $6{,}25$ olur; $6{,}25 > 10$ sağlanmadığı için döngü durur $\\Rightarrow$ 4 kez",
      },
    },
  ],
};

export default kb;
