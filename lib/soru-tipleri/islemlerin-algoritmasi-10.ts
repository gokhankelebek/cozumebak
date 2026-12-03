import type { TopicSoruTipleri } from "./types";

// İŞLEMLERİN ALGORİTMİK YAPISI (10. sınıf · Sayma, Algoritma ve Bilişim).
// Bir kuralı adımlara dökme, adımları izleme, adımlardan kural yazma, sıranın
// etkisi, tersten izleme, bileşke ve döngü. Arketipler MEB programındaki
// öğrenme çıktılarından ve okul sınavlarının alışılmış soru kalıplarından
// çıkarıldı (ÖSYM kataloğundan değil). Ordered easy→hard. Every örnek is
// hand-verified.
const kb: TopicSoruTipleri = {
  slug: "islemlerin-algoritmasi-10",
  durum: "taslak",
  tipler: [
    {
      id: "algoritma10-01-adimlara-dokme",
      ad: "Bir fonksiyonu işlem adımlarına dökme",
      aciklama:
        "Bir fonksiyonun kuralı verilir ve $x$ girdisinden çıktıya götüren adımların sırayla yazılması istenir. Adımların sırası işlem önceliğini izler: önce parantez içi, sonra üs, sonra çarpma–bölme, en son toplama–çıkarma.",
      yontem: [
        "$x$'e en önce uygulanan işlemi bul (en içteki parantez).",
        "İşlem önceliğine göre dışarı doğru ilerle.",
        "Her adımda tek bir işlem yaz.",
        "Bir sayı deneyerek adımların kuralla aynı sonucu verdiğini kontrol et.",
      ],
      celdiriciler: [
        { hata: "Önce kare alıp sonra $1$ eklemek", uretir: "$2(x^2 + 1) - 7$" },
        { hata: "$2$ ile çarpmayı kare almadan önce yapmak", uretir: "$(2(x + 1))^2 - 7$" },
        { hata: "$7$'yi çıkarmayı çarpmadan önce yapmak", uretir: "$2((x + 1)^2 - 7)$" },
      ],
      zorluk: "Kolay",
      sikCikar: false,
      ornek: {
        soru: "$f(x) = 2(x + 1)^2 - 7$ fonksiyonunun $x$ girdisi için çıktısını veren işlem adımlarını sırayla yazınız.",
        cevap: "$x$'i al → $1$ ekle → karesini al → $2$ ile çarp → $7$ çıkar → sonucu yaz",
      },
    },
    {
      id: "algoritma10-02-izleme",
      ad: "Adımları izleyerek çıktıyı bulma",
      aciklama:
        "Birkaç atama satırından oluşan bir algoritma ve bir girdi verilir; çıktı sorulur. Her satırda yalnız o satırdaki değişken hesaplanır ve sonraki satırlarda güncel değerler kullanılır.",
      yontem: [
        "Değişkenler için bir tablo aç.",
        "Satırları yukarıdan aşağı sırayla işle.",
        "Her satırda sağ taraftaki değişkenlerin o andaki değerini kullan.",
        "\"Yaz\" denilen değişkenin son değerini cevap olarak ver.",
      ],
      celdiriciler: [
        { hata: "Son satırda $a$ yerine $x$'i kullanmak ($16 - 2 \\cdot 2$)", uretir: "$12$" },
        { hata: "$a^2$'yi $2a$ diye hesaplamak", uretir: "$0$" },
        { hata: "Son satırı atlayıp $b$'yi yazmak", uretir: "$16$" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "\"$a = 3x - 2$; $b = a^2$; $c = b - 2a$; $c$'yi yaz\" algoritmasının $x = 2$ için çıktısı kaçtır?",
        cevap: "$a = 3 \\cdot 2 - 2 = 4$, $b = 4^2 = 16$, $c = 16 - 2 \\cdot 4 = 8 \\Rightarrow$ çıktı $8$",
      },
    },
    {
      id: "algoritma10-03-kural-yazma",
      ad: "Adımlardan fonksiyon kuralı yazma",
      aciklama:
        "Sözle ya da akış şemasıyla verilen adımların hangi fonksiyonu hesapladığı sorulur. Her adım o ana kadarki sonucun tamamına uygulanır; bu yüzden çarpma ve bölme adımlarından önceki sonuç paranteze alınır.",
      yontem: [
        "$x$ ile başla ve ilk işlemi yaz.",
        "Her yeni adımı önceki sonucun tamamına uygula; gerekiyorsa parantez koy.",
        "Son ifadeyi $f(x)$ olarak yaz.",
        "Parantezleri açıp sadeleştir.",
      ],
      celdiriciler: [
        { hata: "$3$ ile çarparken parantez koymamak ($3x - 2 + 5$)", uretir: "$f(x) = 3x + 3$" },
        { hata: "Yalnız çıkarılan sayıyı $3$ ile çarpmak ($x - 6 + 5$)", uretir: "$f(x) = x - 1$" },
        { hata: "$5$'i de parantezin içine almak ($3(x - 2 + 5)$)", uretir: "$f(x) = 3x + 9$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "\"$x$'i al; $2$ çıkar; sonucu $3$ ile çarp; $5$ ekle; sonucu yaz\" algoritması hangi fonksiyonu hesaplar?",
        cevap: "$f(x) = 3(x - 2) + 5 = 3x - 6 + 5 \\Rightarrow f(x) = 3x - 1$",
      },
    },
    {
      id: "algoritma10-04-siranin-etkisi",
      ad: "Adım sırasının sonuca etkisi",
      aciklama:
        "Aynı işlemleri farklı sırayla yapan iki algoritma verilir ve aynı girdi için çıktıları karşılaştırılır. İşlemler aynı olsa da sıra değişince hesaplanan fonksiyon değişir.",
      yontem: [
        "Her algoritmayı girdi için ayrı ayrı izle.",
        "İstersen kurallarını yaz: $A$ için $2x + 5$, $B$ için $2(x + 5)$.",
        "Çıktıları karşılaştır ya da farkını al.",
      ],
      celdiriciler: [
        { hata: "İşlemler aynı diye çıktıları eşit saymak", uretir: "$0$" },
        { hata: "Farkı değil $B$'nin çıktısını yazmak", uretir: "$16$" },
        { hata: "Farkı ters sırada almak ($A - B$)", uretir: "$-5$" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "$A$ algoritması \"$2$ ile çarp, sonra $5$ ekle\", $B$ algoritması \"$5$ ekle, sonra $2$ ile çarp\" adımlarından oluşuyor. $x = 3$ için $B$'nin çıktısı $A$'nın çıktısından kaç fazladır?",
        cevap: "$A$: $3 \\cdot 2 = 6$, $6 + 5 = 11$. $B$: $3 + 5 = 8$, $8 \\cdot 2 = 16 \\Rightarrow$ fark $16 - 11 = 5$",
      },
    },
    {
      id: "algoritma10-05-bileske",
      ad: "Fonksiyonları art arda uygulama",
      aciklama:
        "İki fonksiyon ve bir uygulama sırası verilir: \"önce $g$, sonra $f$\". Bu, $f(g(x))$ bileşkesidir; içteki fonksiyon önce çalışır ve çıktısı dıştakinin girdisi olur.",
      yontem: [
        "Hangi fonksiyonun önce uygulanacağını belirle.",
        "Girdiyi önce o fonksiyona ver ve sonucu bul.",
        "Bu sonucu ikinci fonksiyonun girdisi olarak kullan.",
        "$f(g(x))$ yazımında içteki fonksiyonun önce çalıştığını unutma.",
      ],
      celdiriciler: [
        { hata: "Sırayı ters uygulamak (önce $f$, sonra $g$)", uretir: "$9$" },
        { hata: "İki fonksiyonun değerlerini çarpmak ($f(2) \\cdot g(2)$)", uretir: "$20$" },
        { hata: "$g(2)$'yi bulup $f$'yi uygulamadan bırakmak", uretir: "$5$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "$f(x) = x^2$ ve $g(x) = 2x + 1$ için \"önce $g$, sonra $f$ uygula\" algoritmasının $x = 2$ için çıktısı kaçtır?",
        cevap: "$g(2) = 5$, $f(5) = 25 \\Rightarrow$ çıktı $25$ (yani $f(g(2))$)",
      },
    },
    {
      id: "algoritma10-06-tersten-izleme",
      ad: "Çıktıdan girdiyi bulma",
      aciklama:
        "Algoritmanın adımları ve çıktısı verilir; girdi sorulur. Adımlar sondan başa doğru, her işlemin tersi uygulanarak geri alınır.",
      yontem: [
        "Adımları sırayla yaz.",
        "Çıktıdan başla ve son adımın ters işlemini uygula.",
        "Aynı şekilde ilk adıma kadar geri git: çarpmanın tersi bölme, çıkarmanın tersi toplama.",
        "Bulduğun girdiyi algoritmada ileri doğru izleyerek kontrol et.",
      ],
      celdiriciler: [
        { hata: "Ters işlemleri baştan sona sırayla uygulamak ($\\frac{7}{3}$, $+ 4$, $\\cdot 2$)", uretir: "$\\frac{38}{3}$" },
        { hata: "$7$'yi girdi sanıp algoritmayı ileri doğru çalıştırmak", uretir: "$\\frac{17}{2}$" },
        { hata: "Geri giderken $4$'ü eklemek yerine çıkarmak", uretir: "$\\frac{10}{3}$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      kombinasyon: ["ters-fonksiyon"],
      ornek: {
        soru: "\"$x$'i al; $3$ ile çarp; $4$ çıkar; $2$'ye böl; sonucu yaz\" algoritmasının çıktısı $7$ olduğuna göre girdi kaçtır?",
        cevap: "Geriye doğru: $7 \\cdot 2 = 14$, $14 + 4 = 18$, $\\frac{18}{3} = 6 \\Rightarrow$ girdi $6$",
      },
    },
    {
      id: "algoritma10-07-dongu",
      ad: "Döngü içeren algoritmayı izleme",
      aciklama:
        "Bir koşul sağlandığı sürece tekrarlanan adımlar verilir ve çıktı sorulur. Her turda değişkenlerin değeri güncellenir; döngünün kaç kez çalıştığını koşuldaki karşılaştırma ($\\le$ mi, $<$ mi) belirler.",
      yontem: [
        "Başlangıç değerlerini yaz.",
        "Her turdan önce koşulu kontrol et.",
        "Koşul sağlanıyorsa adımları sırayla uygula ve yeni değerleri yaz.",
        "Koşul bozulduğunda dur ve istenen değişkeni yaz.",
      ],
      celdiriciler: [
        { hata: "Koşulu $i < 8$ gibi okuyup son turu atlamak", uretir: "$12$" },
        { hata: "$i = 10$ için bir tur daha çalıştırmak", uretir: "$30$" },
        { hata: "$i$'yi $t$'ye eklemeden önce artırmak", uretir: "$28$" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      ornek: {
        soru: "\"$t = 0$; $i = 2$; $i \\le 8$ olduğu sürece: $t = t + i$, $i = i + 2$; $t$'yi yaz\" algoritmasının çıktısı kaçtır?",
        cevap: "$i = 2, 4, 6, 8$ için sırayla $t = 2, 6, 12, 20$; $i = 10$ olunca döngü durur $\\Rightarrow$ çıktı $20$",
      },
    },
  ],
};

export default kb;
