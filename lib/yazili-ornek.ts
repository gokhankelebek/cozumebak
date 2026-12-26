// ─────────────────────────────────────────────────────────────────────────────
// çözümebak — YAZILI SINAVLAR: çözümlü örnek sorular
//
// Açık uçlu, adım adım çözümlü örnek sorular; /yazili-sinavlar/<slug>
// sayfasında "Örnek sorular ve çözümleri" bölümünü besler. Sorular özgündür
// (MEB ya da herhangi bir yayının sorusu değildir) ve o sınavın konu
// kapsamındaki başlıklara göre dağıtılmıştır. Matematik $...$ içinde LaTeX ile yazılır ve <MathText> ile KaTeX'e çevrilir;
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
  // ── 9. Sınıf · 1. dönem 2. yazılı ──
  // Dağılım ve sıra MEB'in kılavuzundaki tabloyla aynı: 9.1.3, 9.1.4, 9.2.1 ×3, 9.2.2, 9.2.3 ×2.
  "9-sinif-matematik-2-yazili": [
    {
      konu: "Sayı kümelerinin özellikleri",
      soru: "“İki negatif tam sayının farkı her zaman negatif tam sayıdır.” önermesinin yanlış olduğunu bir karşıt örnekle gösteriniz.",
      cozum: [
        "Küçük olanı büyük olandan çıkarmayı dene: $-2$ ve $-5$ negatif tam sayılardır, $-5 < -2$'dir.",
        "$-2 - (-5) = -2 + 5 = 3$.",
        "$3$ negatif değildir. Önerme yanlıştır; negatif tam sayılar kümesi çıkarma işlemine göre kapalı değildir.",
      ],
      cevap: "Örneğin $-2 - (-5) = 3$ ve $3$ negatif değildir (sonucu $0$ ya da pozitif olan başka bir örnek de olur).",
    },
    {
      konu: "İşlem özelliklerini cebirsel ifade etme",
      soru: "a) $(x + 7)^2$ ifadesinin açılımını yazınız. b) $103^2$ işleminin sonucunu $103 = 100 + 3$ eşitliğinden ve tam kare özdeşliğinden yararlanarak bulunuz.",
      cozum: [
        "Tam kare özdeşliği: $(a + b)^2 = a^2 + 2ab + b^2$.",
        "a) $a = x$ ve $b = 7$: $(x + 7)^2 = x^2 + 2 \\cdot x \\cdot 7 + 7^2 = x^2 + 14x + 49$.",
        "b) $a = 100$ ve $b = 3$: $103^2 = 100^2 + 2 \\cdot 100 \\cdot 3 + 3^2$.",
        "b) $10\\,000 + 600 + 9 = 10\\,609$.",
      ],
      cevap: "a) $x^2 + 14x + 49$ · b) $10\\,609$",
    },
    {
      konu: "Doğrusal fonksiyonlar",
      soru: "İçinde 30 m³ su bulunan bir havuza 10 saat boyunca saatte 18 m³ su akıtılıyor. a) $x$ saat sonra havuzdaki su miktarını metreküp cinsinden veren $f$ fonksiyonunun kuralını yazınız. b) $f$ fonksiyonunun tanım kümesi $[0, 10]$ olduğuna göre görüntü kümesini bulunuz.",
      cozum: [
        "a) Başlangıçta $30$ m³ su var, $x$ saatte $18x$ m³ su ekleniyor: $f(x) = 18x + 30$.",
        "b) $x$'in katsayısı pozitif olduğu için $f$ artandır; en küçük değerini $x = 0$, en büyük değerini $x = 10$ iken alır.",
        "b) $f(0) = 30$ ve $f(10) = 18 \\cdot 10 + 30 = 210$. Görüntü kümesi $[30, 210]$.",
      ],
      cevap: "a) $f(x) = 18x + 30$ · b) $[30, 210]$",
    },
    {
      konu: "Doğrusal fonksiyonlar",
      soru: "Grafiği $(1, 9)$ ve $(4, -3)$ noktalarından geçen doğrusal $f$ fonksiyonunun kuralını yazınız ve $f(10)$ değerini bulunuz.",
      cozum: [
        "Eğim: $\\dfrac{-3 - 9}{4 - 1} = \\dfrac{-12}{3} = -4$.",
        "$f(x) = -4x + b$ biçimindedir; $(1, 9)$ noktasını yerine koy: $9 = -4 \\cdot 1 + b \\Rightarrow b = 13$.",
        "Kural: $f(x) = -4x + 13$. Kontrol: $f(4) = -16 + 13 = -3$.",
        "$f(10) = -4 \\cdot 10 + 13 = -27$.",
      ],
      cevap: "$f(x) = -4x + 13$ ve $f(10) = -27$",
    },
    {
      konu: "Doğrusal fonksiyonlar",
      soru: "Gerçek sayılarda tanımlı $f(x) = 7x - 21$ fonksiyonu veriliyor. a) $f$ fonksiyonunun sıfırını bulunuz. b) $f$ fonksiyonunun pozitif ve negatif olduğu aralıkları yazınız.",
      cozum: [
        "a) $7x - 21 = 0 \\Rightarrow 7x = 21 \\Rightarrow x = 3$.",
        "b) $x$'in katsayısı pozitif olduğu için $f$ artandır: sıfırından önce negatif, sıfırından sonra pozitif değer alır.",
        "b) $f$, $(-\\infty, 3)$ aralığında negatif, $(3, \\infty)$ aralığında pozitiftir. $f(3) = 0$ olduğundan $3$ iki aralıkta da yoktur.",
        "Kontrol: $f(0) = -21 < 0$ ve $f(4) = 7 > 0$.",
      ],
      cevap: "a) $x = 3$ · b) $(3, \\infty)$ aralığında pozitif, $(-\\infty, 3)$ aralığında negatif",
    },
    {
      konu: "Mutlak değer fonksiyonu",
      soru: "Gerçek sayılarda tanımlı $f(x) = |x + 4| + 1$ fonksiyonu veriliyor. a) $f$'nin minimum noktasını ve görüntü kümesini yazınız. b) $f(x) = 6$ eşitliğini sağlayan $x$ değerlerini bulunuz.",
      cozum: [
        "a) $|x + 4|$ en az $0$ olur, bu da $x = -4$ iken gerçekleşir. $f(-4) = 1$ olduğundan minimum noktası $(-4, 1)$'dir.",
        "a) Fonksiyon $1$ ve $1$'den büyük bütün değerleri alır: görüntü kümesi $[1, \\infty)$.",
        "b) $|x + 4| + 1 = 6 \\Rightarrow |x + 4| = 5$.",
        "b) İki durum var: $x + 4 = 5 \\Rightarrow x = 1$ ve $x + 4 = -5 \\Rightarrow x = -9$.",
      ],
      cevap: "a) Minimum noktası $(-4, 1)$, görüntü kümesi $[1, \\infty)$ · b) $x = -9$ veya $x = 1$",
    },
    {
      konu: "Denklem ve eşitsizlik problemleri",
      soru: "Bir bilgi yarışmasının son bölümüne mavi takım 45, yeşil takım 20 puanla başlıyor. Bu bölümde mavi takım her turda 8, yeşil takım her turda 13 puan kazanıyor. a) $t$ tur sonra takımların puanlarını veren $f$ (mavi takım) ve $g$ (yeşil takım) fonksiyonlarının kurallarını yazınız. b) Kaç tur sonra iki takımın puanının eşit olacağını denklem kurarak bulunuz.",
      cozum: [
        "a) Mavi takım: $f(t) = 8t + 45$. Yeşil takım: $g(t) = 13t + 20$.",
        "b) Puanlar eşit olsun: $8t + 45 = 13t + 20$.",
        "b) $25 = 5t \\Rightarrow t = 5$.",
        "Kontrol: $f(5) = 40 + 45 = 85$ ve $g(5) = 65 + 20 = 85$.",
      ],
      cevap: "a) $f(t) = 8t + 45$, $g(t) = 13t + 20$ · b) 5 tur sonra",
    },
    {
      konu: "Denklem ve eşitsizlik problemleri",
      soru: "En fazla 900 kg yük taşıyabilen bir kamyonete 150 kg'lık bir makine yüklenmiştir. Kamyonete ayrıca her biri 40 kg olan kolilerden en çok kaç tane yüklenebileceğini eşitsizlik kurarak bulunuz.",
      cozum: [
        "Koli sayısı $x$ olsun. Toplam yük $40x + 150$ kg'dır ve $900$ kg'ı geçemez: $40x + 150 \\le 900$.",
        "$40x \\le 750 \\Rightarrow x \\le 18{,}75$.",
        "Koli sayısı tam sayıdır; $18{,}75$'i geçmeyen en büyük tam sayı $18$'dir.",
        "Kontrol: $40 \\cdot 18 + 150 = 870 \\le 900$, ama $40 \\cdot 19 + 150 = 910 > 900$.",
      ],
      cevap: "En çok 18 koli",
    },
  ],
  // ── 10. Sınıf · 1. dönem 2. yazılı ──
  "10-sinif-matematik-2-yazili": [
    {
      konu: "Dik üçgende trigonometrik oranlar",
      soru: "$\\alpha$ bir dar açı ve $\\sin \\alpha = \\dfrac{3}{5}$ olduğuna göre $\\cos \\alpha + \\tan \\alpha$ toplamını bulunuz.",
      cozum: [
        "Karşı kenarı 3, hipotenüsü 5 olan bir dik üçgen çiz. Pisagor'dan komşu kenar $\\sqrt{25 - 9} = 4$'tür.",
        "$\\cos \\alpha = \\dfrac{\\text{komşu}}{\\text{hipotenüs}} = \\dfrac{4}{5}$.",
        "$\\tan \\alpha = \\dfrac{\\text{karşı}}{\\text{komşu}} = \\dfrac{3}{4}$.",
        "$\\dfrac{4}{5} + \\dfrac{3}{4} = \\dfrac{16}{20} + \\dfrac{15}{20} = \\dfrac{31}{20}$.",
      ],
      cevap: "$\\dfrac{31}{20}$",
    },
    {
      konu: "Açıortay bağıntısı",
      soru: "$ABC$ üçgeninde $|AB| = 6$ cm, $|AC| = 9$ cm ve $|BC| = 10$ cm'dir. $A$ açısının açıortayı $BC$ kenarını $D$ noktasında kesiyor. $|BD|$ uzunluğunu bulunuz.",
      cozum: [
        "İç açıortay, karşı kenarı komşu kenarların oranında böler: $\\dfrac{|BD|}{|DC|} = \\dfrac{|AB|}{|AC|} = \\dfrac{6}{9} = \\dfrac{2}{3}$.",
        "$|BD| = 2k$ ve $|DC| = 3k$ de. $2k + 3k = 10 \\Rightarrow k = 2$.",
        "$|BD| = 2 \\cdot 2 = 4$ cm, $|DC| = 6$ cm.",
      ],
      cevap: "$|BD| = 4$ cm",
    },
    {
      konu: "Üçgende alan",
      soru: "İki kenarının uzunlukları 8 cm ve 10 cm, bu kenarlar arasındaki açının ölçüsü $30^\\circ$ olan üçgenin alanını bulunuz.",
      cozum: [
        "İki kenar ve aradaki açı verildiğinde alan $\\dfrac{1}{2} \\cdot a \\cdot b \\cdot \\sin C$ formülüyle bulunur.",
        "Alan $= \\dfrac{1}{2} \\cdot 8 \\cdot 10 \\cdot \\sin 30^\\circ$.",
        "$\\sin 30^\\circ = \\dfrac{1}{2}$ olduğundan alan $= \\dfrac{1}{2} \\cdot 8 \\cdot 10 \\cdot \\dfrac{1}{2} = 20$.",
      ],
      cevap: "$20$ cm²",
    },
    {
      konu: "Kosinüs teoremi",
      soru: "Bir üçgenin iki kenarı 5 cm ve 8 cm, bu kenarlar arasındaki açı $60^\\circ$'dir. Üçüncü kenarın uzunluğunu bulunuz.",
      cozum: [
        "Kosinüs teoremi: $c^2 = a^2 + b^2 - 2ab \\cdot \\cos C$.",
        "$c^2 = 5^2 + 8^2 - 2 \\cdot 5 \\cdot 8 \\cdot \\cos 60^\\circ = 25 + 64 - 80 \\cdot \\dfrac{1}{2}$.",
        "$c^2 = 89 - 40 = 49$.",
        "$c = 7$.",
      ],
      cevap: "7 cm",
    },
    {
      konu: "Sinüs teoremi",
      soru: "$ABC$ üçgeninde $m(\\widehat{A}) = 30^\\circ$, $m(\\widehat{B}) = 45^\\circ$ ve $A$ açısının karşısındaki kenar $a = 6$ cm'dir. $B$ açısının karşısındaki $b$ kenarının uzunluğunu bulunuz.",
      cozum: [
        "Sinüs teoremi: $\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B}$.",
        "$\\dfrac{6}{\\sin 30^\\circ} = \\dfrac{b}{\\sin 45^\\circ} \\Rightarrow \\dfrac{6}{1/2} = \\dfrac{b}{\\sqrt{2}/2}$.",
        "$12 = \\dfrac{b}{\\sqrt{2}/2} \\Rightarrow b = 12 \\cdot \\dfrac{\\sqrt{2}}{2}$.",
        "$b = 6\\sqrt{2}$.",
      ],
      cevap: "$6\\sqrt{2}$ cm",
    },
    {
      konu: "İki kategorik değişkenli veriler",
      soru: "50 öğrencilik bir sınıfta 20 kız, 30 erkek öğrenci vardır. Kızların 12'si, erkeklerin 15'i spor kulübüne üyedir. a) Cinsiyet ve kulüp üyeliği için çapraz tabloyu oluşturunuz. b) Kızların ve erkeklerin yüzde kaçının kulübe üye olduğunu bulunuz. c) Kulüp üyeliği ile cinsiyet arasında bir ilişki görünüyor mu?",
      cozum: [
        "a) Kız: 12 üye, 8 üye değil (toplam 20). Erkek: 15 üye, 15 üye değil (toplam 30). Sütun toplamları: 27 üye, 23 üye değil; genel toplam 50.",
        "b) Her satırı kendi toplamına böl: kızlarda $\\dfrac{12}{20} = \\%60$, erkeklerde $\\dfrac{15}{30} = \\%50$.",
        "c) Üyelik oranı iki grupta farklıdır (oranlar eşit olsaydı ilişki olmazdı). Bu veride kızların üye olma oranı daha yüksektir; yani iki değişken ilişkili görünüyor.",
        "Karşılaştırma sayılarla değil oranlarla yapılır: üye erkek sayısı (15) üye kız sayısından (12) fazladır, ama erkeklerin sayısı da fazladır.",
      ],
      cevap: "b) Kızlarda %60, erkeklerde %50 · c) Evet; üyelik oranı kızlarda daha yüksek.",
    },
    {
      konu: "Başkalarının oluşturduğu verileri inceleme",
      soru: "Bir okul gazetesinde şu cümle yer alıyor: “Kütüphane kartı olan 60 öğrencinin 36'sı 10. sınıf, 24'ü 9. sınıf öğrencisidir; demek ki 10. sınıflar okumaya daha ilgili.” Okulda 180 tane 10. sınıf ve 80 tane 9. sınıf öğrencisi olduğuna göre bu yorumu değerlendiriniz.",
      cozum: [
        "Yorum, kart sahiplerinin sayısını karşılaştırıyor; ama iki sınıf düzeyinin öğrenci sayıları eşit değildir.",
        "Her sınıf düzeyinde kart sahibi olma oranına bak: 10. sınıflarda $\\dfrac{36}{180} = \\%20$, 9. sınıflarda $\\dfrac{24}{80} = \\%30$.",
        "Oran 9. sınıflarda daha yüksektir; veriler gazetedeki yorumun tersini gösteriyor.",
        "Ayrıca kart sahibi olmak, okumaya ilgiyi tek başına ölçmez; bu veriden böyle bir sonuç çıkarmak için başka bilgi gerekir.",
      ],
      cevap: "Yorum hatalıdır: kart sahibi olma oranı 9. sınıflarda %30, 10. sınıflarda %20'dir.",
    },
    {
      konu: "Asal çarpanlar ve bölen sayısı",
      soru: "360 sayısını asal çarpanlarına ayırınız ve pozitif bölenlerinin sayısını bulunuz.",
      cozum: [
        "$360 = 36 \\cdot 10 = (2^2 \\cdot 3^2) \\cdot (2 \\cdot 5) = 2^3 \\cdot 3^2 \\cdot 5^1$.",
        "Pozitif bölen sayısı, üslerin birer fazlasının çarpımıdır: $(3 + 1)(2 + 1)(1 + 1)$.",
        "$4 \\cdot 3 \\cdot 2 = 24$.",
      ],
      cevap: "$360 = 2^3 \\cdot 3^2 \\cdot 5$; pozitif bölen sayısı 24",
    },
    {
      konu: "EBOB–EKOK problemleri",
      soru: "Uzunlukları 48 m ve 60 m olan iki top kumaş, hiç artmayacak biçimde eşit uzunlukta ve mümkün olan en uzun parçalara ayrılacaktır. Bir parçanın uzunluğunu ve toplam parça sayısını bulunuz.",
      cozum: [
        "Parçalar eşit ve en uzun olacağı için EBOB aranır.",
        "$48 = 2^4 \\cdot 3$ ve $60 = 2^2 \\cdot 3 \\cdot 5$; ortak asal çarpanların en küçük üsleri alınır: $\\text{EBOB}(48, 60) = 2^2 \\cdot 3 = 12$.",
        "Bir parça 12 m'dir.",
        "Parça sayısı: $48 \\div 12 + 60 \\div 12 = 4 + 5 = 9$.",
      ],
      cevap: "Bir parça 12 m, toplam 9 parça",
    },
    {
      konu: "Bölünebilme kuralları",
      soru: "Dört basamaklı $4a7b$ sayısı hem 5'e hem 9'a tam bölünüyor. $a$'nın alabileceği değerleri bulunuz.",
      cozum: [
        "5'e bölünme: son rakam 0 ya da 5 olmalıdır; $b = 0$ veya $b = 5$.",
        "9'a bölünme: rakamlar toplamı 9'un katı olmalıdır. Toplam $4 + a + 7 + b = 11 + a + b$.",
        "$b = 0$ ise $11 + a$, 9'un katı olmalı: $a$ bir rakam olduğundan $11 + a = 18 \\Rightarrow a = 7$.",
        "$b = 5$ ise $16 + a$, 9'un katı olmalı: $16 + a = 18 \\Rightarrow a = 2$.",
      ],
      cevap: "$a = 2$ veya $a = 7$",
    },
    {
      konu: "Fonksiyon olma şartları",
      soru: "$f$ ilişkisinin tanım kümesi $[-2, 3]$, değer kümesi $[0, 25]$ ve kuralı $y = 5x + 7$'dir. $g$ ilişkisinin tanım kümesi $[-5, 6]$, değer kümesi $\\mathbb{R}$'dir; grafiği, uç noktaları dahil iki doğru parçasından oluşur: biri $(-5, -2)$ ile $(1, 4)$ noktalarını, diğeri $(1, 2)$ ile $(6, -3)$ noktalarını birleştirir. a) $f$ bir fonksiyon mudur? Gerekçesiyle açıklayınız. b) $g$ bir fonksiyon mudur? Gerekçesiyle açıklayınız. c) $g$'nin grafiğinden yalnızca $(1, 2)$ noktası çıkarılırsa elde edilen $h$ ilişkisi, aynı tanım ve değer kümeleriyle bir fonksiyon olur mu? Olursa görüntü kümesini bulunuz.",
      cozum: [
        "Önce şartı yaz: tanım kümesindeki her elemanın değer kümesinde bir ve yalnız bir karşılığı olmalıdır. Karşılığı olmayan ya da birden fazla karşılığı olan tek bir eleman bile bu şartı bozar.",
        "a) Kural her $x$ için tek bir $y$ verir; ama bu $y$ değer kümesinde de olmalıdır. Tanım kümesinin sol ucunu dene: $x = -2$ için $y = 5 \\cdot (-2) + 7 = -3$.",
        "$-3 \\notin [0, 25]$ olduğundan tanım kümesindeki $x = -2$ elemanının değer kümesinde karşılığı yoktur. $f$ fonksiyon değildir.",
        "b) İki doğru parçasının da $x = 1$'de bir ucu vardır: $(1, 4)$ ve $(1, 2)$ noktalarının ikisi de grafiktedir. Tanım kümesindeki $x = 1$ elemanı hem $4$ hem $2$ ile, yani birden fazla elemanla eşleşir. $g$ fonksiyon değildir.",
        "c) $(1, 2)$ çıkarılınca $x = 1$'in tek karşılığı $4$ olur. Birinci parça $[-5, 1]$ aralığındaki, ikinci parça $(1, 6]$ aralığındaki her $x$ için tek bir $y$ verir. Bu iki aralığın ortak elemanı yoktur ve birleşimleri tanım kümesi $[-5, 6]$'dır. Her elemanın $\\mathbb{R}$'de bir ve yalnız bir karşılığı olduğundan $h$ bir fonksiyondur.",
        "Görüntü kümesi için $y$ değerlerine bak: birinci parçada $y$, $[-2, 4]$ aralığındaki; ikinci parçada $(1, 2)$ noktası olmadığı için $[-3, 2)$ aralığındaki bütün değerleri alır. Görüntü kümesi bu ikisinin birleşimidir: $[-2, 4] \\cup [-3, 2) = [-3, 4]$.",
      ],
      cevap: "a) Fonksiyon değildir; $x = -2$'nin değer kümesinde karşılığı yoktur · b) Fonksiyon değildir; $x = 1$'in iki karşılığı vardır · c) Fonksiyondur; görüntü kümesi $[-3, 4]$",
    },
    {
      konu: "Karesel fonksiyonlar",
      soru: "$f(x) = x^2 - 6x + 5$ fonksiyonunun a) tepe noktasını, b) $x$ eksenini kestiği noktaları, c) en küçük değerini bulunuz.",
      cozum: [
        "Tam kareye tamamla: $x^2 - 6x + 5 = (x^2 - 6x + 9) - 4 = (x - 3)^2 - 4$.",
        "a) Tepe noktası $(3, -4)$'tür.",
        "b) $(x - 3)^2 - 4 = 0 \\Rightarrow (x - 3)^2 = 4 \\Rightarrow x - 3 = 2$ veya $x - 3 = -2 \\Rightarrow x = 5$ veya $x = 1$. Grafik $x$ eksenini $(1, 0)$ ve $(5, 0)$ noktalarında keser.",
        "c) Baş katsayı pozitif olduğu için parabolün kolları yukarı bakar; en küçük değer tepe noktasının ordinatıdır: $-4$.",
      ],
      cevap: "a) $(3, -4)$ · b) $(1, 0)$ ve $(5, 0)$ · c) $-4$",
    },
  ],
  // ── 11. Sınıf · 1. dönem 2. yazılı ──
  "11-sinif-matematik-2-yazili": [
    {
      konu: "Çokgenler",
      soru: "İç açılarının ölçüleri toplamı $1440^\\circ$ olan dışbükey çokgenin kenar sayısını ve köşegen sayısını bulunuz.",
      cozum: [
        "$n$ kenarlı dışbükey çokgende iç açılar toplamı $(n - 2) \\cdot 180^\\circ$'dir.",
        "$(n - 2) \\cdot 180 = 1440 \\Rightarrow n - 2 = 8 \\Rightarrow n = 10$.",
        "Köşegen sayısı $\\dfrac{n(n - 3)}{2} = \\dfrac{10 \\cdot 7}{2} = 35$.",
      ],
      cevap: "10 kenar, 35 köşegen",
    },
    {
      konu: "Düzgün çokgenler",
      soru: "Bir dış açısının ölçüsü $24^\\circ$ olan düzgün çokgenin kenar sayısını ve bir iç açısının ölçüsünü bulunuz.",
      cozum: [
        "Dışbükey çokgende dış açılar toplamı $360^\\circ$'dir; düzgün çokgende bütün dış açılar eşittir.",
        "$n = 360 \\div 24 = 15$.",
        "Bir iç açı ile bir dış açı bütünlerdir: $180^\\circ - 24^\\circ = 156^\\circ$.",
      ],
      cevap: "15 kenar; bir iç açı $156^\\circ$",
    },
    {
      konu: "Paralelkenar",
      soru: "Bir paralelkenarın komşu iki açısının ölçüleri $(3x + 10)^\\circ$ ve $(2x - 5)^\\circ$'dir. Paralelkenarın açılarının ölçülerini bulunuz.",
      cozum: [
        "Paralelkenarda komşu açılar bütünlerdir: $(3x + 10) + (2x - 5) = 180$.",
        "$5x + 5 = 180 \\Rightarrow x = 35$.",
        "Açılar: $3 \\cdot 35 + 10 = 115^\\circ$ ve $2 \\cdot 35 - 5 = 65^\\circ$.",
        "Karşılıklı açılar eş olduğundan dört açı $115^\\circ$, $65^\\circ$, $115^\\circ$, $65^\\circ$'dir.",
      ],
      cevap: "$115^\\circ$ ve $65^\\circ$",
    },
    {
      konu: "Eşkenar dörtgen",
      soru: "Köşegen uzunlukları 10 cm ve 24 cm olan eşkenar dörtgenin alanını ve çevresini bulunuz.",
      cozum: [
        "Alan, köşegenlerin çarpımının yarısıdır: $\\dfrac{10 \\cdot 24}{2} = 120$ cm².",
        "Köşegenler birbirini dik ortalar; yarım köşegenler 5 cm ve 12 cm'dir ve bir kenarla dik üçgen oluşturur.",
        "Kenar $= \\sqrt{5^2 + 12^2} = \\sqrt{169} = 13$ cm.",
        "Çevre $= 4 \\cdot 13 = 52$ cm.",
      ],
      cevap: "Alan 120 cm², çevre 52 cm",
    },
    {
      konu: "Yamuk",
      soru: "İkizkenar bir yamuğun paralel kenarları 6 cm ve 14 cm, yan kenarları 5'er cm'dir. Yamuğun alanını bulunuz.",
      cozum: [
        "Kısa tabanın uçlarından uzun tabana dikmeler indir. Uzun tabanda iki yanda kalan parçalar eşittir: $\\dfrac{14 - 6}{2} = 4$ cm.",
        "Yan kenar, bu 4 cm'lik parça ve yükseklik bir dik üçgen oluşturur: $h = \\sqrt{5^2 - 4^2} = 3$ cm.",
        "Alan $= \\dfrac{(a + c) \\cdot h}{2} = \\dfrac{(6 + 14) \\cdot 3}{2}$.",
        "Alan $= 30$ cm².",
      ],
      cevap: "30 cm²",
    },
    {
      konu: "Korelasyon",
      soru: "Bir araştırmada öğrencilerin günlük ekran süresi ile sınav puanı arasındaki korelasyon katsayısı $r = -0{,}85$ bulunmuştur. a) İlişkinin yönünü ve gücünü yorumlayınız. b) Bu sonuca bakarak “ekran süresi sınav puanını düşürür” denebilir mi? Açıklayınız.",
      cozum: [
        "$r$'nin işareti negatiftir: ekran süresi arttıkça sınav puanı azalma eğilimindedir (ters yönlü ilişki).",
        "$|r| = 0{,}85$ değeri 1'e yakındır; ilişki güçlüdür. Serpme diyagramında noktalar, aşağı doğru inen bir doğrunun çevresinde sık toplanır.",
        "b) Denemez. Korelasyon iki değişkenin birlikte değiştiğini gösterir, birinin diğerine neden olduğunu göstermez.",
        "İkisini birlikte etkileyen başka bir etken olabilir (örneğin uyku süresi ya da ders çalışmaya ayrılan zaman).",
      ],
      cevap: "a) Negatif yönlü, güçlü ilişki · b) Hayır; korelasyon nedensellik göstermez.",
    },
    {
      konu: "Derece–radyan dönüşümü",
      soru: "a) $150^\\circ$'yi radyan cinsinden yazınız. b) $\\dfrac{7\\pi}{4}$ radyanı derece cinsinden yazınız.",
      cozum: [
        "$180^\\circ = \\pi$ radyan eşitliği kullanılır.",
        "a) $150^\\circ = 150 \\cdot \\dfrac{\\pi}{180} = \\dfrac{5\\pi}{6}$ radyan.",
        "b) $\\dfrac{7\\pi}{4} = \\dfrac{7 \\cdot 180^\\circ}{4} = 7 \\cdot 45^\\circ = 315^\\circ$.",
      ],
      cevap: "a) $\\dfrac{5\\pi}{6}$ · b) $315^\\circ$",
    },
    {
      konu: "Birim çember ve trigonometrik fonksiyonlar",
      soru: "$210^\\circ$'lik açının bitim kenarının birim çemberde hangi bölgede olduğunu belirleyiniz; $\\sin 210^\\circ$ ve $\\cos 210^\\circ$ değerlerini bulunuz.",
      cozum: [
        "$180^\\circ < 210^\\circ < 270^\\circ$ olduğundan açı üçüncü bölgededir.",
        "Üçüncü bölgede hem sinüs hem kosinüs negatiftir.",
        "Referans açı $210^\\circ - 180^\\circ = 30^\\circ$'dir: $\\sin 30^\\circ = \\dfrac{1}{2}$, $\\cos 30^\\circ = \\dfrac{\\sqrt{3}}{2}$.",
        "İşaretleri ekle: $\\sin 210^\\circ = -\\dfrac{1}{2}$, $\\cos 210^\\circ = -\\dfrac{\\sqrt{3}}{2}$.",
      ],
      cevap: "Üçüncü bölge; $\\sin 210^\\circ = -\\dfrac{1}{2}$, $\\cos 210^\\circ = -\\dfrac{\\sqrt{3}}{2}$",
    },
  ],
  // ── 12. Sınıf · 1. dönem 2. yazılı ──
  "12-sinif-matematik-2-yazili": [
    {
      konu: "Logaritma kuralları",
      soru: "$\\log_2 48 - \\log_2 3 + \\log_2 \\dfrac{1}{2}$ işleminin sonucunu bulunuz.",
      cozum: [
        "Aynı tabanda fark bölmeye dönüşür: $\\log_2 48 - \\log_2 3 = \\log_2 \\dfrac{48}{3} = \\log_2 16$.",
        "$\\log_2 16 = 4$, çünkü $2^4 = 16$.",
        "$\\log_2 \\dfrac{1}{2} = -1$, çünkü $2^{-1} = \\dfrac{1}{2}$.",
        "$4 + (-1) = 3$.",
      ],
      cevap: "$3$",
    },
    {
      konu: "Logaritmik denklemler",
      soru: "$\\log_3 (x - 1) + \\log_3 (x + 1) = 1$ denkleminin çözüm kümesini bulunuz.",
      cozum: [
        "Tanım koşulu: $x - 1 > 0$ ve $x + 1 > 0$, yani $x > 1$.",
        "Toplam çarpıma dönüşür: $\\log_3 [(x - 1)(x + 1)] = 1 \\Rightarrow x^2 - 1 = 3^1$.",
        "$x^2 = 4 \\Rightarrow x = 2$ veya $x = -2$.",
        "$x = -2$ tanım koşulunu sağlamaz, elenir. $x = 2$ için kontrol: $\\log_3 1 + \\log_3 3 = 0 + 1 = 1$ ✓.",
      ],
      cevap: "Ç.K. $= \\{2\\}$",
    },
    {
      konu: "Aritmetik dizi",
      soru: "Bir aritmetik dizide $a_3 = 11$ ve $a_8 = 31$'dir. Dizinin genel terimini ve ilk 10 teriminin toplamını bulunuz.",
      cozum: [
        "$a_8 - a_3 = 5d \\Rightarrow 31 - 11 = 5d \\Rightarrow d = 4$.",
        "$a_3 = a_1 + 2d \\Rightarrow 11 = a_1 + 8 \\Rightarrow a_1 = 3$.",
        "Genel terim: $a_n = a_1 + (n - 1)d = 3 + 4(n - 1) = 4n - 1$.",
        "$a_{10} = 39$ ve $S_{10} = \\dfrac{10 \\cdot (a_1 + a_{10})}{2} = 5 \\cdot (3 + 39) = 210$.",
      ],
      cevap: "$a_n = 4n - 1$ ve $S_{10} = 210$",
    },
    {
      konu: "Geometrik dizi",
      soru: "Bir geometrik dizide $a_2 = 6$ ve $a_5 = 48$'dir. Dizinin ortak çarpanını, ilk terimini ve ilk 6 teriminin toplamını bulunuz.",
      cozum: [
        "$\\dfrac{a_5}{a_2} = r^3 \\Rightarrow \\dfrac{48}{6} = r^3 \\Rightarrow r^3 = 8 \\Rightarrow r = 2$.",
        "$a_2 = a_1 \\cdot r \\Rightarrow 6 = 2a_1 \\Rightarrow a_1 = 3$.",
        "İlk $n$ terim toplamı: $S_n = a_1 \\cdot \\dfrac{r^n - 1}{r - 1}$.",
        "$S_6 = 3 \\cdot \\dfrac{2^6 - 1}{2 - 1} = 3 \\cdot 63 = 189$.",
      ],
      cevap: "$r = 2$, $a_1 = 3$ ve $S_6 = 189$",
    },
    {
      konu: "Toplam–fark formülleri",
      soru: "$\\sin 75^\\circ$ değerini toplam formülü yardımıyla bulunuz.",
      cozum: [
        "$75^\\circ = 45^\\circ + 30^\\circ$ olarak yaz.",
        "$\\sin(a + b) = \\sin a \\cdot \\cos b + \\cos a \\cdot \\sin b$.",
        "$\\sin 75^\\circ = \\sin 45^\\circ \\cdot \\cos 30^\\circ + \\cos 45^\\circ \\cdot \\sin 30^\\circ = \\dfrac{\\sqrt{2}}{2} \\cdot \\dfrac{\\sqrt{3}}{2} + \\dfrac{\\sqrt{2}}{2} \\cdot \\dfrac{1}{2}$.",
        "$\\sin 75^\\circ = \\dfrac{\\sqrt{6}}{4} + \\dfrac{\\sqrt{2}}{4} = \\dfrac{\\sqrt{6} + \\sqrt{2}}{4}$.",
      ],
      cevap: "$\\dfrac{\\sqrt{6} + \\sqrt{2}}{4}$",
    },
    {
      konu: "İki kat açı formülleri",
      soru: "$x$ bir dar açı ve $\\sin x = \\dfrac{3}{5}$ olduğuna göre $\\sin 2x$ ve $\\cos 2x$ değerlerini bulunuz.",
      cozum: [
        "$x$ dar açı olduğundan $\\cos x$ pozitiftir: $\\cos x = \\sqrt{1 - \\dfrac{9}{25}} = \\dfrac{4}{5}$.",
        "$\\sin 2x = 2 \\cdot \\sin x \\cdot \\cos x = 2 \\cdot \\dfrac{3}{5} \\cdot \\dfrac{4}{5} = \\dfrac{24}{25}$.",
        "$\\cos 2x = \\cos^2 x - \\sin^2 x = \\dfrac{16}{25} - \\dfrac{9}{25} = \\dfrac{7}{25}$.",
        "Kontrol: $\\left(\\dfrac{24}{25}\\right)^2 + \\left(\\dfrac{7}{25}\\right)^2 = \\dfrac{576 + 49}{625} = 1$ ✓.",
      ],
      cevap: "$\\sin 2x = \\dfrac{24}{25}$ ve $\\cos 2x = \\dfrac{7}{25}$",
    },
    {
      konu: "Trigonometrik denklemler",
      soru: "$2\\cos x + 1 = 0$ denkleminin $[0, 2\\pi)$ aralığındaki çözüm kümesini bulunuz.",
      cozum: [
        "$\\cos x = -\\dfrac{1}{2}$.",
        "Kosinüs ikinci ve üçüncü bölgede negatiftir. Referans açı $\\dfrac{\\pi}{3}$'tür, çünkü $\\cos \\dfrac{\\pi}{3} = \\dfrac{1}{2}$.",
        "İkinci bölge: $x = \\pi - \\dfrac{\\pi}{3} = \\dfrac{2\\pi}{3}$. Üçüncü bölge: $x = \\pi + \\dfrac{\\pi}{3} = \\dfrac{4\\pi}{3}$.",
        "İki değer de $[0, 2\\pi)$ aralığındadır.",
      ],
      cevap: "Ç.K. $= \\left\\{\\dfrac{2\\pi}{3}, \\dfrac{4\\pi}{3}\\right\\}$",
    },
    {
      konu: "Trigonometrik denklemler",
      soru: "$\\sin 2x = \\dfrac{\\sqrt{3}}{2}$ denkleminin genel çözümünü bulunuz.",
      cozum: [
        "$\\sin \\theta = \\dfrac{\\sqrt{3}}{2}$ eşitliğini sağlayan açılar $\\theta = \\dfrac{\\pi}{3} + 2k\\pi$ ve $\\theta = \\pi - \\dfrac{\\pi}{3} + 2k\\pi = \\dfrac{2\\pi}{3} + 2k\\pi$ biçimindedir ($k$ tam sayı).",
        "$\\theta$ yerine $2x$ yaz: $2x = \\dfrac{\\pi}{3} + 2k\\pi$ veya $2x = \\dfrac{2\\pi}{3} + 2k\\pi$.",
        "Her iki tarafı 2'ye böl; periyot da ikiye bölünür: $x = \\dfrac{\\pi}{6} + k\\pi$ veya $x = \\dfrac{\\pi}{3} + k\\pi$.",
      ],
      cevap: "$x = \\dfrac{\\pi}{6} + k\\pi$ veya $x = \\dfrac{\\pi}{3} + k\\pi$ ($k \\in \\mathbb{Z}$)",
    },
    {
      konu: "Dönüşümler",
      soru: "$A(3, -2)$ noktası önce 4 birim sola ve 5 birim yukarı öteleniyor, sonra elde edilen nokta $y$ eksenine göre yansıtılıyor. Son noktanın koordinatlarını bulunuz. Bu son nokta orijin etrafında pozitif yönde $90^\\circ$ döndürülürse hangi nokta elde edilir?",
      cozum: [
        "Öteleme: $(3 - 4, -2 + 5) = (-1, 3)$.",
        "$y$ eksenine göre yansımada apsisin işareti değişir: $(-1, 3) \\to (1, 3)$.",
        "Orijin etrafında pozitif yönde $90^\\circ$ dönme $(x, y) \\to (-y, x)$ kuralıyla yapılır.",
        "$(1, 3) \\to (-3, 1)$.",
      ],
      cevap: "Yansımadan sonra $(1, 3)$; döndürmeden sonra $(-3, 1)$",
    },
  ],
};

export function getOrnekSorular(slug: string): OrnekSoru[] {
  return ORNEK_SORULAR[slug] ?? [];
}
