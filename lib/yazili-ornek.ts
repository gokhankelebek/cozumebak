// ─────────────────────────────────────────────────────────────────────────────
// çözümebak — YAZILI SINAVLAR: çözümlü örnek sorular
//
// Açık uçlu, adım adım çözümlü örnek sorular; /yazili-sinavlar/<slug>
// sayfasında "Örnek sorular ve çözümleri" bölümünü besler. Sorular özgündür
// (MEB ya da herhangi bir yayının sorusu değildir) ve o sınavın konu
// kapsamındaki başlıklara göre dağıtılmıştır. Matematik düz unicode ile yazılır;
// şekle dayanan sorular sözle anlatılır.
// ─────────────────────────────────────────────────────────────────────────────

export interface OrnekSoru {
  /** Konu etiketi: "Üslü ifadeler", "Kosinüs teoremi" … */
  konu: string;
  soru: string;
  /** Kâğıda yazılacak sırayla çözüm adımları. */
  cozum: string[];
  cevap: string;
}

export const ORNEK_SORULAR: Record<string, OrnekSoru[]> = {
  // ── 9. Sınıf · 1. dönem 2. yazılı ──────────────────────────────────────────
  "9-sinif-matematik-2-yazili": [
    {
      konu: "Üslü ifadeler",
      soru: "(2⁵ · 4⁻²) ÷ 8⁻¹ işleminin sonucunu bulunuz.",
      cozum: [
        "Bütün tabanları 2'ye çevir: 4⁻² = (2²)⁻² = 2⁻⁴ ve 8⁻¹ = (2³)⁻¹ = 2⁻³.",
        "Çarpımda üsler toplanır: 2⁵ · 2⁻⁴ = 2¹.",
        "Bölmede üsler çıkarılır: 2¹ ÷ 2⁻³ = 2¹⁻⁽⁻³⁾ = 2⁴.",
        "2⁴ = 16.",
      ],
      cevap: "16",
    },
    {
      konu: "Köklü ifadeler",
      soru: "√48 − √27 + √12 işleminin sonucunu en sade biçimde yazınız.",
      cozum: [
        "Her kökün içini tam kare çarpanına ayır: √48 = √(16·3) = 4√3, √27 = √(9·3) = 3√3, √12 = √(4·3) = 2√3.",
        "Kök içleri aynı olduğu için katsayılar toplanıp çıkarılır: 4√3 − 3√3 + 2√3 = (4 − 3 + 2)√3.",
        "Sonuç 3√3.",
      ],
      cevap: "3√3",
    },
    {
      konu: "Paydayı rasyonel yapma",
      soru: "6 / (√5 − √2) ifadesinin paydasını rasyonel yapınız.",
      cozum: [
        "Paydanın eşleniği √5 + √2'dir; pay ve paydayı bununla çarp.",
        "Payda: (√5 − √2)(√5 + √2) = 5 − 2 = 3.",
        "Pay: 6(√5 + √2).",
        "Sadeleştir: 6(√5 + √2) / 3 = 2(√5 + √2).",
      ],
      cevap: "2√5 + 2√2",
    },
    {
      konu: "Gerçek sayılar ve aralıklar",
      soru: "A = [−2, 5) ve B = (1, 8] aralıkları veriliyor. A ∩ B ve A ∪ B kümelerini aralık olarak yazınız; A ∩ B kümesinde kaç tam sayı olduğunu bulunuz.",
      cozum: [
        "İki aralığı aynı sayı doğrusunda göster: A, −2'den (dahil) 5'e (hariç); B, 1'den (hariç) 8'e (dahil).",
        "Ortak kısım 1 ile 5 arasıdır; 1 B'de, 5 A'da olmadığı için ikisi de hariçtir: A ∩ B = (1, 5).",
        "Birleşim en soldaki uçtan en sağdaki uca uzanır: A ∪ B = [−2, 8].",
        "(1, 5) aralığındaki tam sayılar 2, 3 ve 4'tür.",
      ],
      cevap: "A ∩ B = (1, 5), A ∪ B = [−2, 8]; kesişimde 3 tam sayı vardır.",
    },
    {
      konu: "Doğrusal fonksiyonlar",
      soru: "Bir taksinin açılış ücreti 30 TL, kilometre başına ücreti 18 TL'dir. a) x kilometrelik yolculuğun ücretini veren f fonksiyonunun kuralını yazınız. b) 12 km'lik yolculuğun ücretini bulunuz. c) 300 TL ile en çok kaç kilometre gidilebileceğini bulunuz.",
      cozum: [
        "Sabit kısım 30, kilometreye bağlı kısım 18x'tir: f(x) = 18x + 30.",
        "b) f(12) = 18·12 + 30 = 216 + 30 = 246.",
        "c) 18x + 30 = 300 ⇒ 18x = 270 ⇒ x = 15.",
        "Kuraldaki 18 eğimdir ve her kilometrede ücretin 18 TL arttığını gösterir; 30 ise x = 0 iken ödenen açılış ücretidir.",
      ],
      cevap: "a) f(x) = 18x + 30 · b) 246 TL · c) 15 km",
    },
    {
      konu: "Doğrusal fonksiyonlar",
      soru: "Grafiği (1, 5) ve (4, 11) noktalarından geçen doğrusal f fonksiyonunun kuralını yazınız ve f(10) değerini bulunuz.",
      cozum: [
        "Eğim: (11 − 5) / (4 − 1) = 6 / 3 = 2.",
        "f(x) = 2x + b biçimindedir; (1, 5) noktasını yerine koy: 5 = 2·1 + b ⇒ b = 3.",
        "Kural: f(x) = 2x + 3. Kontrol: f(4) = 8 + 3 = 11 ✓.",
        "f(10) = 2·10 + 3 = 23.",
      ],
      cevap: "f(x) = 2x + 3 ve f(10) = 23",
    },
    {
      konu: "Mutlak değer fonksiyonları",
      soru: "f(x) = |x − 3| + 2 fonksiyonu için a) grafiğin tepe noktasını ve fonksiyonun en küçük değerini bulunuz. b) f(x) = 6 eşitliğini sağlayan x değerlerini bulunuz.",
      cozum: [
        "y = |x| grafiği 3 birim sağa ve 2 birim yukarı ötelenmiştir; tepe noktası (3, 2)'dir.",
        "|x − 3| en az 0 olabilir; bu yüzden fonksiyonun en küçük değeri 2'dir.",
        "b) |x − 3| + 2 = 6 ⇒ |x − 3| = 4.",
        "İki durum yazılır: x − 3 = 4 ⇒ x = 7 ve x − 3 = −4 ⇒ x = −1.",
      ],
      cevap: "a) Tepe noktası (3, 2), en küçük değer 2 · b) x = −1 veya x = 7",
    },
    {
      konu: "Eşitsizlik problemleri",
      soru: "250 TL'si olan Elif, 40 TL'lik bir kalem kutusu ve tanesi 24 TL olan defterlerden almak istiyor. Elif en çok kaç defter alabilir? Eşitsizliği kurarak çözünüz.",
      cozum: [
        "Defter sayısı x olsun. Toplam harcama 24x + 40'tır ve 250'yi geçemez: 24x + 40 ≤ 250.",
        "24x ≤ 210 ⇒ x ≤ 8,75.",
        "Defter sayısı tam sayı olmalıdır; 8,75'i geçmeyen en büyük tam sayı 8'dir.",
        "Kontrol: 24·8 + 40 = 232 ≤ 250 ✓, 24·9 + 40 = 256 > 250 ✗.",
      ],
      cevap: "En çok 8 defter",
    },
  ],

  // ── 10. Sınıf · 1. dönem 2. yazılı ─────────────────────────────────────────
  "10-sinif-matematik-2-yazili": [
    {
      konu: "Dik üçgende trigonometrik oranlar",
      soru: "α bir dar açı ve sin α = 3/5 olduğuna göre cos α + tan α toplamını bulunuz.",
      cozum: [
        "Karşı kenarı 3, hipotenüsü 5 olan bir dik üçgen çiz. Pisagor'dan komşu kenar √(25 − 9) = 4'tür.",
        "cos α = komşu / hipotenüs = 4/5.",
        "tan α = karşı / komşu = 3/4.",
        "4/5 + 3/4 = 16/20 + 15/20 = 31/20.",
      ],
      cevap: "31/20",
    },
    {
      konu: "Açıortay bağıntısı",
      soru: "ABC üçgeninde |AB| = 6 cm, |AC| = 9 cm ve |BC| = 10 cm'dir. A açısının açıortayı BC kenarını D noktasında kesiyor. |BD| uzunluğunu bulunuz.",
      cozum: [
        "İç açıortay, karşı kenarı komşu kenarların oranında böler: |BD| / |DC| = |AB| / |AC| = 6/9 = 2/3.",
        "|BD| = 2k ve |DC| = 3k de. 2k + 3k = 10 ⇒ k = 2.",
        "|BD| = 2·2 = 4 cm, |DC| = 6 cm.",
      ],
      cevap: "|BD| = 4 cm",
    },
    {
      konu: "Üçgende alan",
      soru: "İki kenarının uzunlukları 8 cm ve 10 cm, bu kenarlar arasındaki açının ölçüsü 30° olan üçgenin alanını bulunuz.",
      cozum: [
        "İki kenar ve aradaki açı verildiğinde alan = ½ · a · b · sin C formülüyle bulunur.",
        "Alan = ½ · 8 · 10 · sin 30°.",
        "sin 30° = ½ olduğundan alan = ½ · 8 · 10 · ½ = 20.",
      ],
      cevap: "20 cm²",
    },
    {
      konu: "Kosinüs teoremi",
      soru: "Bir üçgenin iki kenarı 5 cm ve 8 cm, bu kenarlar arasındaki açı 60°'dir. Üçüncü kenarın uzunluğunu bulunuz.",
      cozum: [
        "Kosinüs teoremi: c² = a² + b² − 2ab·cos C.",
        "c² = 5² + 8² − 2·5·8·cos 60° = 25 + 64 − 80·½.",
        "c² = 89 − 40 = 49.",
        "c = 7.",
      ],
      cevap: "7 cm",
    },
    {
      konu: "Sinüs teoremi",
      soru: "ABC üçgeninde m(A) = 30°, m(B) = 45° ve A açısının karşısındaki kenar a = 6 cm'dir. B açısının karşısındaki b kenarının uzunluğunu bulunuz.",
      cozum: [
        "Sinüs teoremi: a / sin A = b / sin B.",
        "6 / sin 30° = b / sin 45° ⇒ 6 / (1/2) = b / (√2/2).",
        "12 = b / (√2/2) ⇒ b = 12 · √2/2.",
        "b = 6√2.",
      ],
      cevap: "6√2 cm",
    },
    {
      konu: "Asal çarpanlar ve bölen sayısı",
      soru: "360 sayısını asal çarpanlarına ayırınız ve pozitif bölenlerinin sayısını bulunuz.",
      cozum: [
        "360 = 36 · 10 = (2² · 3²) · (2 · 5) = 2³ · 3² · 5¹.",
        "Pozitif bölen sayısı, üslerin birer fazlasının çarpımıdır: (3 + 1)(2 + 1)(1 + 1).",
        "4 · 3 · 2 = 24.",
      ],
      cevap: "360 = 2³ · 3² · 5; pozitif bölen sayısı 24",
    },
    {
      konu: "EBOB–EKOK problemleri",
      soru: "Uzunlukları 48 m ve 60 m olan iki top kumaş, hiç artmayacak biçimde eşit uzunlukta ve mümkün olan en uzun parçalara ayrılacaktır. Bir parçanın uzunluğunu ve toplam parça sayısını bulunuz.",
      cozum: [
        "Parçalar eşit ve en uzun olacağı için EBOB aranır.",
        "48 = 2⁴ · 3 ve 60 = 2² · 3 · 5; ortak asal çarpanların en küçük üsleri alınır: EBOB(48, 60) = 2² · 3 = 12.",
        "Bir parça 12 m'dir.",
        "Parça sayısı: 48 ÷ 12 + 60 ÷ 12 = 4 + 5 = 9.",
      ],
      cevap: "Bir parça 12 m, toplam 9 parça",
    },
    {
      konu: "Bölünebilme kuralları",
      soru: "Dört basamaklı 4a7b sayısı hem 5'e hem 9'a tam bölünüyor. a'nın alabileceği değerleri bulunuz.",
      cozum: [
        "5'e bölünme: son rakam 0 ya da 5 olmalıdır; b = 0 veya b = 5.",
        "9'a bölünme: rakamlar toplamı 9'un katı olmalıdır. Toplam 4 + a + 7 + b = 11 + a + b.",
        "b = 0 ise 11 + a, 9'un katı olmalı: a bir rakam olduğundan 11 + a = 18 ⇒ a = 7.",
        "b = 5 ise 16 + a, 9'un katı olmalı: 16 + a = 18 ⇒ a = 2.",
      ],
      cevap: "a = 2 veya a = 7",
    },
    {
      konu: "Karesel fonksiyonlar",
      soru: "f(x) = x² − 6x + 5 fonksiyonunun a) tepe noktasını, b) x eksenini kestiği noktaları, c) en küçük değerini bulunuz.",
      cozum: [
        "Tam kareye tamamla: x² − 6x + 5 = (x² − 6x + 9) − 4 = (x − 3)² − 4.",
        "a) Tepe noktası (3, −4)'tür.",
        "b) (x − 3)² − 4 = 0 ⇒ (x − 3)² = 4 ⇒ x − 3 = 2 veya x − 3 = −2 ⇒ x = 5 veya x = 1. Grafik x eksenini (1, 0) ve (5, 0) noktalarında keser.",
        "c) Baş katsayı pozitif olduğu için parabolün kolları yukarı bakar; en küçük değer tepe noktasının ordinatıdır: −4.",
      ],
      cevap: "a) (3, −4) · b) (1, 0) ve (5, 0) · c) −4",
    },
  ],

  // ── 11. Sınıf · 1. dönem 2. yazılı ─────────────────────────────────────────
  "11-sinif-matematik-2-yazili": [
    {
      konu: "Çokgenler",
      soru: "İç açılarının ölçüleri toplamı 1440° olan dışbükey çokgenin kenar sayısını ve köşegen sayısını bulunuz.",
      cozum: [
        "n kenarlı dışbükey çokgende iç açılar toplamı (n − 2) · 180°'dir.",
        "(n − 2) · 180 = 1440 ⇒ n − 2 = 8 ⇒ n = 10.",
        "Köşegen sayısı n(n − 3) / 2 = 10 · 7 / 2 = 35.",
      ],
      cevap: "10 kenar, 35 köşegen",
    },
    {
      konu: "Düzgün çokgenler",
      soru: "Bir dış açısının ölçüsü 24° olan düzgün çokgenin kenar sayısını ve bir iç açısının ölçüsünü bulunuz.",
      cozum: [
        "Dışbükey çokgende dış açılar toplamı 360°'dir; düzgün çokgende bütün dış açılar eşittir.",
        "n = 360 ÷ 24 = 15.",
        "Bir iç açı ile bir dış açı bütünlerdir: 180° − 24° = 156°.",
      ],
      cevap: "15 kenar; bir iç açı 156°",
    },
    {
      konu: "Paralelkenar",
      soru: "Bir paralelkenarın komşu iki açısının ölçüleri (3x + 10)° ve (2x − 5)°'dir. Paralelkenarın açılarının ölçülerini bulunuz.",
      cozum: [
        "Paralelkenarda komşu açılar bütünlerdir: (3x + 10) + (2x − 5) = 180.",
        "5x + 5 = 180 ⇒ x = 35.",
        "Açılar: 3·35 + 10 = 115° ve 2·35 − 5 = 65°.",
        "Karşılıklı açılar eş olduğundan dört açı 115°, 65°, 115°, 65°'dir.",
      ],
      cevap: "115° ve 65°",
    },
    {
      konu: "Eşkenar dörtgen",
      soru: "Köşegen uzunlukları 10 cm ve 24 cm olan eşkenar dörtgenin alanını ve çevresini bulunuz.",
      cozum: [
        "Alan, köşegenlerin çarpımının yarısıdır: 10 · 24 / 2 = 120 cm².",
        "Köşegenler birbirini dik ortalar; yarım köşegenler 5 cm ve 12 cm'dir ve bir kenarla dik üçgen oluşturur.",
        "Kenar = √(5² + 12²) = √169 = 13 cm.",
        "Çevre = 4 · 13 = 52 cm.",
      ],
      cevap: "Alan 120 cm², çevre 52 cm",
    },
    {
      konu: "Yamuk",
      soru: "İkizkenar bir yamuğun paralel kenarları 6 cm ve 14 cm, yan kenarları 5'er cm'dir. Yamuğun alanını bulunuz.",
      cozum: [
        "Kısa tabanın uçlarından uzun tabana dikmeler indir. Uzun tabanda iki yanda kalan parçalar eşittir: (14 − 6) / 2 = 4 cm.",
        "Yan kenar, bu 4 cm'lik parça ve yükseklik bir dik üçgen oluşturur: h = √(5² − 4²) = 3 cm.",
        "Alan = (a + c) · h / 2 = (6 + 14) · 3 / 2.",
        "Alan = 30 cm².",
      ],
      cevap: "30 cm²",
    },
    {
      konu: "Korelasyon",
      soru: "Bir araştırmada öğrencilerin günlük ekran süresi ile sınav puanı arasındaki korelasyon katsayısı r = −0,85 bulunmuştur. a) İlişkinin yönünü ve gücünü yorumlayınız. b) Bu sonuca bakarak “ekran süresi sınav puanını düşürür” denebilir mi? Açıklayınız.",
      cozum: [
        "r'nin işareti negatiftir: ekran süresi arttıkça sınav puanı azalma eğilimindedir (ters yönlü ilişki).",
        "|r| = 0,85 değeri 1'e yakındır; ilişki güçlüdür. Serpme diyagramında noktalar, aşağı doğru inen bir doğrunun çevresinde sık toplanır.",
        "b) Denemez. Korelasyon iki değişkenin birlikte değiştiğini gösterir, birinin diğerine neden olduğunu göstermez.",
        "İkisini birlikte etkileyen başka bir etken olabilir (örneğin uyku süresi ya da ders çalışmaya ayrılan zaman).",
      ],
      cevap: "a) Negatif yönlü, güçlü ilişki · b) Hayır; korelasyon nedensellik göstermez.",
    },
    {
      konu: "Derece–radyan dönüşümü",
      soru: "a) 150°'yi radyan cinsinden yazınız. b) 7π/4 radyanı derece cinsinden yazınız.",
      cozum: [
        "180° = π radyan eşitliği kullanılır.",
        "a) 150° = 150 · π/180 = 5π/6 radyan.",
        "b) 7π/4 = 7 · 180°/4 = 7 · 45° = 315°.",
      ],
      cevap: "a) 5π/6 · b) 315°",
    },
    {
      konu: "Birim çember ve trigonometrik fonksiyonlar",
      soru: "210°'lik açının bitim kenarının birim çemberde hangi bölgede olduğunu belirleyiniz; sin 210° ve cos 210° değerlerini bulunuz.",
      cozum: [
        "180° < 210° < 270° olduğundan açı üçüncü bölgededir.",
        "Üçüncü bölgede hem sinüs hem kosinüs negatiftir.",
        "Referans açı 210° − 180° = 30°'dir: sin 30° = 1/2, cos 30° = √3/2.",
        "İşaretleri ekle: sin 210° = −1/2, cos 210° = −√3/2.",
      ],
      cevap: "Üçüncü bölge; sin 210° = −1/2, cos 210° = −√3/2",
    },
  ],

  // ── 12. Sınıf · 1. dönem 2. yazılı ─────────────────────────────────────────
  "12-sinif-matematik-2-yazili": [
    {
      konu: "Logaritma kuralları",
      soru: "log₂ 48 − log₂ 3 + log₂ (1/2) işleminin sonucunu bulunuz.",
      cozum: [
        "Aynı tabanda fark bölmeye dönüşür: log₂ 48 − log₂ 3 = log₂ (48/3) = log₂ 16.",
        "log₂ 16 = 4, çünkü 2⁴ = 16.",
        "log₂ (1/2) = −1, çünkü 2⁻¹ = 1/2.",
        "4 + (−1) = 3.",
      ],
      cevap: "3",
    },
    {
      konu: "Logaritmik denklemler",
      soru: "log₃ (x − 1) + log₃ (x + 1) = 1 denkleminin çözüm kümesini bulunuz.",
      cozum: [
        "Tanım koşulu: x − 1 > 0 ve x + 1 > 0, yani x > 1.",
        "Toplam çarpıma dönüşür: log₃ [(x − 1)(x + 1)] = 1 ⇒ x² − 1 = 3¹.",
        "x² = 4 ⇒ x = 2 veya x = −2.",
        "x = −2 tanım koşulunu sağlamaz, elenir. x = 2 için kontrol: log₃ 1 + log₃ 3 = 0 + 1 = 1 ✓.",
      ],
      cevap: "Ç.K. = {2}",
    },
    {
      konu: "Aritmetik dizi",
      soru: "Bir aritmetik dizide a₃ = 11 ve a₈ = 31'dir. Dizinin genel terimini ve ilk 10 teriminin toplamını bulunuz.",
      cozum: [
        "a₈ − a₃ = 5d ⇒ 31 − 11 = 5d ⇒ d = 4.",
        "a₃ = a₁ + 2d ⇒ 11 = a₁ + 8 ⇒ a₁ = 3.",
        "Genel terim: aₙ = a₁ + (n − 1)d = 3 + 4(n − 1) = 4n − 1.",
        "a₁₀ = 39 ve S₁₀ = 10 · (a₁ + a₁₀) / 2 = 5 · (3 + 39) = 210.",
      ],
      cevap: "aₙ = 4n − 1 ve S₁₀ = 210",
    },
    {
      konu: "Geometrik dizi",
      soru: "Bir geometrik dizide a₂ = 6 ve a₅ = 48'dir. Dizinin ortak çarpanını, ilk terimini ve ilk 6 teriminin toplamını bulunuz.",
      cozum: [
        "a₅ / a₂ = r³ ⇒ 48 / 6 = r³ ⇒ r³ = 8 ⇒ r = 2.",
        "a₂ = a₁ · r ⇒ 6 = 2a₁ ⇒ a₁ = 3.",
        "İlk n terim toplamı: Sₙ = a₁ · (rⁿ − 1) / (r − 1).",
        "S₆ = 3 · (2⁶ − 1) / (2 − 1) = 3 · 63 = 189.",
      ],
      cevap: "r = 2, a₁ = 3 ve S₆ = 189",
    },
    {
      konu: "Toplam–fark formülleri",
      soru: "sin 75° değerini toplam formülü yardımıyla bulunuz.",
      cozum: [
        "75° = 45° + 30° olarak yaz.",
        "sin(a + b) = sin a · cos b + cos a · sin b.",
        "sin 75° = sin 45° · cos 30° + cos 45° · sin 30° = (√2/2)(√3/2) + (√2/2)(1/2).",
        "sin 75° = √6/4 + √2/4 = (√6 + √2) / 4.",
      ],
      cevap: "(√6 + √2) / 4",
    },
    {
      konu: "İki kat açı formülleri",
      soru: "x bir dar açı ve sin x = 3/5 olduğuna göre sin 2x ve cos 2x değerlerini bulunuz.",
      cozum: [
        "x dar açı olduğundan cos x pozitiftir: cos x = √(1 − 9/25) = 4/5.",
        "sin 2x = 2 · sin x · cos x = 2 · (3/5) · (4/5) = 24/25.",
        "cos 2x = cos²x − sin²x = 16/25 − 9/25 = 7/25.",
        "Kontrol: (24/25)² + (7/25)² = (576 + 49) / 625 = 1 ✓.",
      ],
      cevap: "sin 2x = 24/25 ve cos 2x = 7/25",
    },
    {
      konu: "Trigonometrik denklemler",
      soru: "2cos x + 1 = 0 denkleminin [0, 2π) aralığındaki çözüm kümesini bulunuz.",
      cozum: [
        "cos x = −1/2.",
        "Kosinüs ikinci ve üçüncü bölgede negatiftir. Referans açı π/3'tür, çünkü cos(π/3) = 1/2.",
        "İkinci bölge: x = π − π/3 = 2π/3. Üçüncü bölge: x = π + π/3 = 4π/3.",
        "İki değer de [0, 2π) aralığındadır.",
      ],
      cevap: "Ç.K. = {2π/3, 4π/3}",
    },
    {
      konu: "Trigonometrik denklemler",
      soru: "sin 2x = √3/2 denkleminin genel çözümünü bulunuz.",
      cozum: [
        "sin θ = √3/2 eşitliğini sağlayan açılar θ = π/3 + 2kπ ve θ = π − π/3 + 2kπ = 2π/3 + 2kπ biçimindedir (k tam sayı).",
        "θ yerine 2x yaz: 2x = π/3 + 2kπ veya 2x = 2π/3 + 2kπ.",
        "Her iki tarafı 2'ye böl; periyot da ikiye bölünür: x = π/6 + kπ veya x = π/3 + kπ.",
      ],
      cevap: "x = π/6 + kπ veya x = π/3 + kπ (k ∈ ℤ)",
    },
    {
      konu: "Dönüşümler",
      soru: "A(3, −2) noktası önce 4 birim sola ve 5 birim yukarı öteleniyor, sonra elde edilen nokta y eksenine göre yansıtılıyor. Son noktanın koordinatlarını bulunuz. Bu son nokta orijin etrafında pozitif yönde 90° döndürülürse hangi nokta elde edilir?",
      cozum: [
        "Öteleme: (3 − 4, −2 + 5) = (−1, 3).",
        "y eksenine göre yansımada apsisin işareti değişir: (−1, 3) → (1, 3).",
        "Orijin etrafında pozitif yönde 90° dönme (x, y) → (−y, x) kuralıyla yapılır.",
        "(1, 3) → (−3, 1).",
      ],
      cevap: "Yansımadan sonra (1, 3); döndürmeden sonra (−3, 1)",
    },
  ],
};

export function getOrnekSorular(slug: string): OrnekSoru[] {
  return ORNEK_SORULAR[slug] ?? [];
}
