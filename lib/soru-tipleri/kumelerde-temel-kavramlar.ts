import type { TopicSoruTipleri } from "./types";

// KÜMELER VE SAYI KÜMELERİ (9. sınıf · Sayılar). Küme gösterimleri, eleman ve
// alt küme, alt küme sayısı, sayı kümeleri (ℕ, ℤ, ℚ, ℝ) ve aralarındaki
// kapsama. Arketipler MEB programındaki öğrenme çıktılarından ve okul
// sınavlarının alışılmış soru kalıplarından çıkarıldı (ÖSYM kataloğundan
// değil). Ordered easy→hard. Every örnek is hand-verified.
const kb: TopicSoruTipleri = {
  slug: "kumelerde-temel-kavramlar",
  durum: "taslak",
  tipler: [
    {
      id: "kume9-01-gosterim",
      ad: "Kümeyi liste yöntemiyle yazma ve eleman sayısı",
      aciklama:
        "Ortak özellik yöntemiyle verilen bir küme liste yöntemiyle yazdırılır ve eleman sayısı sorulur. Koşul dikkatle okunur: sınır dâhil mi, 0 doğal sayı olarak sayılıyor mu, aynı eleman iki kez mi yazıldı?",
      yontem: [
        "Koşulu sağlayan en küçük ve en büyük elemanı bul.",
        "Sınırın dâhil olup olmadığına bak ($<$ ile $\\le$ farkı).",
        "Elemanları sırayla yaz; tekrar edeni bir kez yaz.",
        "Elemanları say: $s(A)$.",
      ],
      celdiriciler: [
        { hata: "0'ı doğal sayı saymamak", uretir: "Bir eksik eleman" },
        { hata: "Sınırdaki sayıyı da almak ($x < 12$ iken 12'yi yazmak)", uretir: "Bir fazla eleman" },
        { hata: "Tekrar eden elemanı iki kez saymak", uretir: "Olduğundan büyük eleman sayısı" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "$A = \\{x : x \\text{ çift doğal sayı ve } x < 12\\}$ kümesini liste yöntemiyle yazıp eleman sayısını bulunuz.",
        cevap: "$A = \\{0, 2, 4, 6, 8, 10\\} \\Rightarrow s(A) = 6$",
      },
    },
    {
      id: "kume9-02-eleman-alt-kume",
      ad: "$\\in$ ile $\\subseteq$ ayrımı (doğru–yanlış)",
      aciklama:
        "Bir küme ve birkaç ifade verilir; hangilerinin doğru olduğu sorulur. $\\in$ bir elemanla küme arasında, $\\subseteq$ iki küme arasında kullanılır. Boş küme her kümenin alt kümesidir.",
      yontem: [
        "Simgenin solundaki şeye bak: eleman mı, küme mi?",
        "Eleman ise $\\in$, süslü parantezli bir küme ise $\\subseteq$ kullanılmalıdır.",
        "$\\subseteq$ için soldaki kümenin her elemanının sağdaki kümede olduğunu kontrol et.",
        "$\\emptyset \\subseteq A$ ve $A \\subseteq A$ ifadelerinin her zaman doğru olduğunu hatırla.",
      ],
      celdiriciler: [
        { hata: "$\\{2\\} \\in A$ ifadesini doğru saymak", uretir: "Bir fazla doğru ifade" },
        { hata: "$3 \\subseteq A$ ifadesini doğru saymak", uretir: "Bir fazla doğru ifade" },
        { hata: "$\\emptyset \\subseteq A$ ifadesini yanlış saymak", uretir: "Bir eksik doğru ifade" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "$A = \\{1, 2, 3\\}$ için $2 \\in A$, $\\{2\\} \\subseteq A$, $\\{2\\} \\in A$, $\\emptyset \\subseteq A$, $3 \\subseteq A$ ifadelerinden kaç tanesi doğrudur?",
        cevap: "$2 \\in A$ doğru, $\\{2\\} \\subseteq A$ doğru, $\\{2\\} \\in A$ yanlış, $\\emptyset \\subseteq A$ doğru, $3 \\subseteq A$ yanlış $\\Rightarrow$ 3 tanesi doğrudur",
      },
    },
    {
      id: "kume9-03-alt-kume-sayisi",
      ad: "Alt küme ve öz alt küme sayısı",
      aciklama:
        "$n$ elemanlı bir kümenin alt küme sayısı $2^n$, öz alt küme sayısı $2^n - 1$'dir (kümenin kendisi sayılmaz). Soru ya eleman sayısını verip alt küme sayısını ister ya da tersini.",
      yontem: [
        "Kümenin eleman sayısını bul: $n$.",
        "Alt küme sayısını hesapla: $2^n$.",
        "Öz alt küme isteniyorsa 1 çıkar.",
        "Tersine soruda alt küme sayısını 2'nin kuvveti olarak yaz ve $n$'yi oku.",
      ],
      celdiriciler: [
        { hata: "$2^n$ yerine $2 \\cdot n$ hesaplamak", uretir: "32 yerine 10, 31 yerine 9" },
        { hata: "$2^n$ yerine $n^2$ hesaplamak", uretir: "32 yerine 25" },
        { hata: "Öz alt kümede 1 çıkarmayı unutmak", uretir: "Bir fazla sonuç" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "5 elemanlı bir kümenin alt küme sayısı ile öz alt küme sayısını bulunuz.",
        cevap: "$n = 5 \\Rightarrow$ alt küme sayısı $2^5 = 32$, öz alt küme sayısı $32 - 1 = 31$",
      },
    },
    {
      id: "kume9-04-belirli-eleman",
      ad: "Belirli elemanı içeren ya da içermeyen alt kümeler",
      aciklama:
        "Bir kümenin, verilen bir elemanı içeren (ya da içermeyen) alt kümelerinin sayısı sorulur. O elemanın durumu bellidir; seçim yalnız geri kalan elemanlar için yapılır, bu yüzden üs 1 azalır.",
      yontem: [
        "Durumu belli olan elemanları ayır.",
        "Geri kalan eleman sayısını bul: $n - k$.",
        "Bu elemanlarla oluşan alt küme sayısını hesapla: $2^{n-k}$.",
        "'İçeren' ve 'içermeyen' sayıların toplamının $2^n$ olduğunu kontrol et.",
      ],
      celdiriciler: [
        { hata: "Üssü azaltmadan $2^n$ yazmak", uretir: "İki katı sonuç (32)" },
        { hata: "Tüm alt kümelerden 1 çıkarmak ($2^n - 1$)", uretir: "31" },
        { hata: "İki elemanın durumu belliyken üssü 1 azaltmak", uretir: "Olması gerekenin iki katı" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "$A = \\{a, b, c, d, e\\}$ kümesinin alt kümelerinden kaç tanesinde $a$ elemanı bulunur?",
        cevap: "$a$ kesin alındığından seçim kalan 4 eleman için yapılır $\\Rightarrow 2^4 = 16$",
      },
    },
    {
      id: "kume9-05-siniflandirma",
      ad: "Sayıları sayı kümelerine yerleştirme",
      aciklama:
        "Karışık bir sayı listesi verilir; rasyonel, irrasyonel ya da tam sayı olanların sayısı sorulur. Önce her sayı sadeleştirilir: tam kare kökler tam sayıdır, sonlu ve devirli ondalıklar rasyoneldir.",
      yontem: [
        "Kökleri sadeleştir: $\\sqrt{16} = 4$ bir tam sayıdır.",
        "Ondalık sayılarda açılımın sonlu ya da devirli olup olmadığına bak.",
        "Kesir olarak yazılabilen her sayıyı rasyonel say (tam sayılar dâhil).",
        "Geriye kalan devirsiz sonsuz ondalıklar ($\\sqrt{7}$, $\\pi$) irrasyoneldir.",
      ],
      celdiriciler: [
        { hata: "$\\sqrt{16}$'yı kök gördüğü için irrasyonel saymak", uretir: "Bir eksik rasyonel sayı" },
        { hata: "Devirli ondalığı irrasyonel saymak", uretir: "Bir eksik rasyonel sayı" },
        { hata: "Tam sayıları ve 0'ı rasyonel saymamak", uretir: "Yalnız kesirli olanları sayan küçük sonuç" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      kombinasyon: ["koklu-ifadeler-9"],
      ornek: {
        soru: "$-4$, $0$, $\\frac{3}{7}$, $\\sqrt{16}$, $\\sqrt{7}$, $0{,}333\\ldots$, $\\pi$ sayılarından kaç tanesi rasyoneldir?",
        cevap: "$-4$, $0$, $\\frac{3}{7}$, $\\sqrt{16} = 4$ ve $0{,}333\\ldots = \\frac{1}{3}$ rasyoneldir; $\\sqrt{7}$ ve $\\pi$ irrasyoneldir $\\Rightarrow$ 5 tanesi rasyoneldir",
      },
    },
    {
      id: "kume9-06-kapsama",
      ad: "Sayı kümeleri arasındaki kapsama (doğru–yanlış)",
      aciklama:
        "$\\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{Q} \\subset \\mathbb{R}$ zinciriyle ilgili ifadelerin doğruluğu sorulur. Zincir yalnız soldan sağa okunur: her doğal sayı tam sayıdır ama her tam sayı doğal sayı değildir. İrrasyonel sayılar $\\mathbb{R}$'nin içinde, $\\mathbb{Q}$'nun dışındadır.",
      yontem: [
        "Zinciri yaz: $\\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{Q} \\subset \\mathbb{R}$.",
        "'Her … sayı … sayıdır' ifadesinde soldaki kümenin zincirde daha içte olup olmadığına bak.",
        "Yanlış olduğunu düşündüğün ifade için bir karşı örnek bul ($\\frac{1}{2}$ rasyoneldir ama tam sayı değildir).",
        "İrrasyonel sayıların hiçbir rasyonel sayıyla ortak olmadığını hatırla.",
      ],
      celdiriciler: [
        { hata: "Zinciri ters okumak (her rasyonel sayı tam sayıdır)", uretir: "Bir fazla doğru ifade" },
        { hata: "$\\sqrt{2}$'yi rasyonel saymak", uretir: "Bir fazla doğru ifade" },
        { hata: "0'ı doğal sayı saymamak", uretir: "Bir eksik doğru ifade" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "I. Her tam sayı rasyoneldir. II. Her rasyonel sayı tam sayıdır. III. $\\sqrt{2} \\in \\mathbb{Q}$. IV. $0 \\in \\mathbb{N}$. Bu ifadelerden hangileri doğrudur?",
        cevap: "I doğru (her tam sayı $\\frac{a}{1}$ biçiminde yazılır), II yanlış ($\\frac{1}{2}$), III yanlış ($\\sqrt{2}$ irrasyoneldir), IV doğru $\\Rightarrow$ I ve IV",
      },
    },
  ],
};

export default kb;
