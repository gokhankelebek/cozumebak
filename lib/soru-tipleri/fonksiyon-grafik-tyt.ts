import type { TopicSoruTipleri } from "./types";

// Fonksiyon Grafikleri ve İşlemleri (TYT · Fonksiyonlar). Grafikten değer
// okuma, doğrusal fonksiyonun kuralı, bileşke ve ters fonksiyon. Sayfada şekil
// yok; her örnek grafiği geçtiği noktalarla sözle tarif eder. Arketipler konu
// anlatımındaki kazanımlardan ve TYT'nin alışılmış soru kalıplarından
// çıkarıldı; ölçülmüş bir ÖSYM kataloğu değildir. Ordered easy→hard. Every
// örnek is hand-verified.
const kb: TopicSoruTipleri = {
  slug: "fonksiyon-grafik-tyt",
  durum: "taslak",
  tipler: [
    {
      id: "fgrafik-tyt-01-grafikten-deger",
      ad: "Grafikten değer okuma ($f(a)$ ve $f(f(a))$)",
      aciklama:
        "Grafiğin geçtiği noktalar verilir; $f(a)$ değerleri okunur ve çoğu zaman iç içe kullanılır. $(a, b)$ noktası grafikteyse $f(a) = b$ demektir: $x$ ekseninden girilir, $y$ ekseninden okunur. İç içe ifadede önce içteki değer bulunur, sonra o değer yeni girdi olur.",
      yontem: [
        "Her noktayı $f(x) = y$ biçiminde yaz.",
        "İç içe ifadede içten başla: önce $f(3)$, sonra bu sonucun görüntüsü.",
        "Bulduğun değerleri istenen işlemde yerine koy.",
      ],
      celdiriciler: [
        { hata: "$f(f(3))$ ifadesini $f(3) \\cdot f(3)$ diye hesaplamak", uretir: "5" },
        { hata: "Noktada $x$ ile $y$'yi ters okumak", uretir: "Grafikte olmayan bir değer aramak" },
        { hata: "$f(f(3))$ yerine yalnızca $f(3)$ yazmak", uretir: "5" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "$f$ fonksiyonunun grafiği $(-1, 4)$, $(0, 1)$, $(2, 5)$ ve $(3, 0)$ noktalarından geçmektedir. Buna göre $f(2) + f(f(3))$ toplamı kaçtır?",
        cevap: "$f(2) = 5$; $f(3) = 0 \\Rightarrow f(f(3)) = f(0) = 1$. Toplam $5 + 1 = 6$",
      },
    },
    {
      id: "fgrafik-tyt-02-iki-noktadan-kural",
      ad: "İki noktadan doğrusal fonksiyonun kuralı",
      aciklama:
        "Doğrusal bir fonksiyonun grafiğinden iki nokta okunur; kural $f(x) = ax + b$ biçiminde yazılır ve başka bir değer istenir. Eğim, $y$'deki değişimin $x$'teki değişime oranıdır; $b$ ise noktalardan biri yerine konarak bulunur.",
      yontem: [
        "Eğimi bul: $a = \\frac{y_2 - y_1}{x_2 - x_1}$.",
        "Noktalardan birini $f(x) = ax + b$'de yerine koy, $b$'yi çöz.",
        "Kuralı yaz ve istenen değeri hesapla.",
        "Diğer noktayla kontrol et.",
      ],
      celdiriciler: [
        { hata: "Eğimi ters çevirmek ($x$ farkını $y$ farkına bölmek)", uretir: "$a = \\frac{1}{3}$ ile yanlış kural" },
        { hata: "$b$'yi bulmadan $f(x) = 3x$ yazmak", uretir: "12" },
        { hata: "$b$'nin işaretini karıştırmak ($f(x) = 3x + 5$)", uretir: "17" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "Doğrusal $f$ fonksiyonunun grafiği $(2, 1)$ ve $(5, 10)$ noktalarından geçmektedir. Buna göre $f(4)$ kaçtır?",
        cevap: "$a = \\frac{10 - 1}{5 - 2} = 3$; $1 = 3 \\cdot 2 + b \\Rightarrow b = -5 \\Rightarrow f(x) = 3x - 5 \\Rightarrow f(4) = 7$",
      },
    },
    {
      id: "fgrafik-tyt-03-bileske-deger",
      ad: "Bileşke fonksiyonda değer hesabı ($(f \\circ g)(a)$)",
      aciklama:
        "İki fonksiyonun kuralı verilir ve $(f \\circ g)(a)$ istenir. $(f \\circ g)(a) = f(g(a))$ demektir: sağdaki fonksiyon önce uygulanır. Sıra değişirse sonuç da değişir; $f \\circ g$ ile $g \\circ f$ genellikle eşit değildir.",
      yontem: [
        "Önce içteki fonksiyonu hesapla: $g(a)$.",
        "Çıkan sayıyı dıştaki fonksiyonda yerine koy: $f(g(a))$.",
        "Kuralın tamamı istenmiyorsa bileşkenin genel ifadesini yazmaya gerek yoktur.",
      ],
      celdiriciler: [
        { hata: "Sırayı ters almak ($(g \\circ f)(2)$ hesaplamak)", uretir: "27" },
        { hata: "Bileşkeyi çarpım sanmak ($f(2) \\cdot g(2)$)", uretir: "30" },
        { hata: "Bileşkeyi toplam sanmak ($f(2) + g(2)$)", uretir: "11" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "$f(x) = 3x - 1$ ve $g(x) = x^2 + 2$ olduğuna göre $(f \\circ g)(2)$ kaçtır?",
        cevap: "$g(2) = 6 \\Rightarrow f(6) = 3 \\cdot 6 - 1 = 17$",
      },
    },
    {
      id: "fgrafik-tyt-04-ters-fonksiyon-degeri",
      ad: "Ters fonksiyonun değeri ($f^{-1}(b)$)",
      aciklama:
        "$f^{-1}(b)$ istenir. Ters fonksiyonun kuralını bulmak şart değildir: $f^{-1}(b) = a$ demek $f(a) = b$ demektir. $f(x) = b$ denklemi çözülür.",
      yontem: [
        "$f^{-1}(b) = a$ ise $f(a) = b$ yaz.",
        "$f(x) = b$ denklemini çöz.",
        "Kural istenirse $y = f(x)$ yazıp $x$'i yalnız bırak, sonra $x$ ile $y$'yi değiştir.",
      ],
      celdiriciler: [
        { hata: "$f^{-1}(9)$ yerine $f(9)$ hesaplamak", uretir: "29" },
        { hata: "Ters fonksiyonu $\\frac{1}{f(x)}$ sanmak", uretir: "$\\frac{1}{29}$" },
        { hata: "Tersini alırken işlem sırasını bozmak ($\\frac{9}{4} + 7$)", uretir: "$\\frac{37}{4}$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "$f(x) = 4x - 7$ olduğuna göre $f^{-1}(9)$ kaçtır?",
        cevap: "$4x - 7 = 9 \\Rightarrow 4x = 16 \\Rightarrow x = 4 \\Rightarrow f^{-1}(9) = 4$",
      },
    },
    {
      id: "fgrafik-tyt-05-bileskeden-fonksiyon",
      ad: "Bileşkeden fonksiyon bulma ($f$ ve $f \\circ g$ verilir, $g$ istenir)",
      aciklama:
        "$f$'nin kuralı ve $(f \\circ g)(x)$ verilir; $g(x)$ istenir. $(f \\circ g)(x) = f(g(x))$ olduğundan $f$'nin kuralında $x$ yerine $g(x)$ yazılır ve $g(x)$ bilinmeyen gibi çözülür.",
      yontem: [
        "$f(x)$ kuralında $x$ yerine $g(x)$ yaz: $f(g(x)) = 2 \\cdot g(x) + 1$.",
        "Bunu verilen bileşkeye eşitle.",
        "$g(x)$'i yalnız bırak.",
        "Bulduğun $g$'yi $f$'de yerine koyup kontrol et.",
      ],
      celdiriciler: [
        { hata: "$g(x) = (f \\circ g)(x) - f(x)$ diye çıkarmak", uretir: "$4x - 4$" },
        { hata: "Sabiti karşıya atmadan 2'ye bölmek", uretir: "$3x - 1$" },
        { hata: "Verileni $(g \\circ f)(x)$ gibi okumak", uretir: "$3x - 6$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "$f(x) = 2x + 1$ ve $(f \\circ g)(x) = 6x - 3$ olduğuna göre $g(x)$ nedir?",
        cevap: "$2 \\cdot g(x) + 1 = 6x - 3 \\Rightarrow 2 \\cdot g(x) = 6x - 4 \\Rightarrow g(x) = 3x - 2$",
      },
    },
    {
      id: "fgrafik-tyt-06-grafikten-bileske-ters",
      ad: "Grafikten bileşke ve ters fonksiyon okuma",
      aciklama:
        "Kural verilmez; yalnızca grafik (ya da geçtiği noktalar) vardır. $(f \\circ f)(a)$ için grafik iki kez okunur. $f^{-1}(b)$ için ters yönde okunur: $y$ ekseninde $b$'den girilir, $x$ ekseninde karşılığı bulunur. Aranan değer verilen noktalar arasında değilse doğrunun kuralı yazılır.",
      yontem: [
        "$(f \\circ f)(a)$: önce $f(a)$'yı oku, sonra bu değerin görüntüsünü oku.",
        "$f^{-1}(b)$: $f(x) = b$ olan $x$'i bul.",
        "Nokta doğrudan verilmemişse iki noktadan kuralı yaz ve denklemi çöz.",
      ],
      celdiriciler: [
        { hata: "$f^{-1}(1)$ yerine $f(1)$ okumak", uretir: "$\\frac{7}{2}$" },
        { hata: "$(f \\circ f)(4)$ yerine $f(4) \\cdot f(4)$ hesaplamak", uretir: "2" },
        { hata: "$f^{-1}(1)$'i $\\frac{1}{f(1)}$ sanmak", uretir: "$\\frac{8}{3}$" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "Doğrusal $f$ fonksiyonunun grafiği $(0, 2)$ ve $(4, 0)$ noktalarından geçmektedir. Buna göre $(f \\circ f)(4) + f^{-1}(1)$ toplamı kaçtır?",
        cevap: "$f(4) = 0$, $f(0) = 2 \\Rightarrow (f \\circ f)(4) = 2$. $f(x) = 2 - \\frac{x}{2}$; $2 - \\frac{x}{2} = 1 \\Rightarrow x = 2 \\Rightarrow f^{-1}(1) = 2$. Toplam 4",
      },
    },
    {
      id: "fgrafik-tyt-07-etiketsiz-grafik-eslestirme",
      ad: "Etiketsiz grafikleri bileşke eşitliğinden eşleştirme",
      aciklama:
        "Aynı aralıkta tanımlı üç doğrusal fonksiyonun grafiği verilir, ama hangi grafiğin $f$, $g$, $h$ olduğu söylenmez. Bileşkelerle yazılmış bir eşitlik zinciri eşleştirmeyi belirler. Anahtar: sabit olmayan doğrusal fonksiyon bire birdir, yani $f(u) = f(v)$ ise $u = v$'dir. Eşleştirmeden sonra başka bileşke değerleri sorulur.",
      yontem: [
        "$(f \\circ g)(1) = (f \\circ h)(1)$ eşitliğinden $g(1) = h(1)$ çıkar: bitiş değerleri eşit olan iki grafik $g$ ve $h$'dir, kalan grafik $f$'dir.",
        "Kalan eşitlikle $g$ ile $h$'yi ayır: $(g \\circ h)(1) = (f \\circ g)(1)$ koşulunu iki aday için de dene.",
        "Eşleştirme bitince istenen bileşkeleri içten dışa doğru grafikten oku.",
        "Her ara değerin tanım aralığında kaldığını kontrol et.",
      ],
      celdiriciler: [
        { hata: "$g$ ile $h$'yi ters eşleştirmek", uretir: "$\\frac{11}{8}$" },
        { hata: "Bileşkede sırayı ters okumak ($(f \\circ g)(1)$ hesaplamak)", uretir: "Eşitlik zincirindeki ortak değer olan $\\frac{3}{8}$'i kullanmak" },
        { hata: "Grafikleri çizim sırasına göre $f$, $g$, $h$ diye adlandırmak", uretir: "Eşitliği sağlamayan bir eşleştirme" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      ornek: {
        soru: "$[0, 1]$ aralığında tanımlı doğrusal $f$, $g$ ve $h$ fonksiyonlarının grafikleri, hangisinin hangi fonksiyona ait olduğu belirtilmeden şöyle veriliyor: birinci grafik $(0, 1)$ ve $(1, \\frac{1}{2})$ noktalarını, ikinci grafik $(0, \\frac{3}{4})$ ve $(1, 0)$ noktalarını, üçüncü grafik $(0, \\frac{1}{4})$ ve $(1, \\frac{1}{2})$ noktalarını birleştiriyor. $(f \\circ g)(1) = (f \\circ h)(1) = (g \\circ h)(1)$ olduğuna göre $(g \\circ f)(1) + (h \\circ g)(1)$ toplamı kaçtır?",
        cevap: "$f$ bire bir $\\Rightarrow g(1) = h(1) \\Rightarrow$ $g$ ve $h$, bitişi $\\frac{1}{2}$ olan birinci ve üçüncü grafik; $f$ ikinci grafik. $(f \\circ g)(1) = f(\\frac{1}{2}) = \\frac{3}{8}$. $g(\\frac{1}{2}) = \\frac{3}{8}$ olmalı: üçüncü grafikte $\\frac{1}{4} + \\frac{1}{8} = \\frac{3}{8}$ ✓ (birincide $\\frac{3}{4}$) $\\Rightarrow$ $g$ üçüncü, $h$ birinci. $(g \\circ f)(1) = g(0) = \\frac{1}{4}$, $(h \\circ g)(1) = h(\\frac{1}{2}) = \\frac{3}{4} \\Rightarrow$ toplam 1",
      },
    },
    {
      id: "fgrafik-tyt-08-etiketsiz-grafik-esitsizlik",
      ad: "Etiketsiz grafikleri eşitsizliklerden eşleştirme (aralık bulma)",
      aciklama:
        "Aynı aralıkta tanımlı üç doğrusal fonksiyonun grafikleri verilir; hangisinin $f$, $g$, $h$ olduğu söylenmez. $a < b$ için verilen eşitsizlik zincirleri önce hangi fonksiyonların artan olduğunu, sonra grafiklerin birbirine göre konumunu belirler. Kesişim noktalarının apsisleri $a$ ve $b$ için aralık verir; $a + b$'nin alabileceği değer sorulur.",
      yontem: [
        "$f(a) < f(b)$ ve $h(a) < h(b)$ gibi eşitsizlikler $f$ ve $h$'nin artan olduğunu söyler: azalan grafik $g$'dir.",
        "$g(a) < h(a)$: $a$ noktasında $h$, $g$'nin üstündedir; iki aday için de bunun hangi aralıkta olduğunu kesişim noktasından oku.",
        "$f(b) < g(b)$: $b$ noktasında $f$, $g$'nin altındadır; aynı şekilde aralığı oku.",
        "$a < b$ koşuluyla çelişen eşleştirmeyi ele; kalan eşleştirmede $a + b$'nin aralığını yaz.",
      ],
      celdiriciler: [
        { hata: "$f$ ile $h$'yi ters eşleştirmek ($a < b$ ile çelişir)", uretir: "Çözümsüz sanmak" },
        { hata: "$a$ ve $b$'yi kesişim noktalarına eşit almak ($a = 6$, $b = 9$)", uretir: "Sınır değer olan 12 ya da 18" },
        { hata: "Yalnızca $a$ için aralık bulup $b$'yi serbest bırakmak", uretir: "Aralık dışı bir toplam" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      ornek: {
        soru: "$[0, 12]$ aralığında tanımlı doğrusal $f$, $g$ ve $h$ fonksiyonlarının grafikleri, hangisinin hangi fonksiyona ait olduğu belirtilmeden şöyle veriliyor: birinci grafik $(0, 0)$ ve $(12, 12)$ noktalarını, ikinci grafik $(0, 8)$ ve $(12, 4)$ noktalarını, üçüncü grafik $(0, 2)$ ve $(12, 6)$ noktalarını birleştiriyor. $0 < a < b < 12$ olmak üzere $f(a) < f(b) < g(b)$ ve $g(a) < h(a) < h(b)$ eşitsizlikleri sağlanıyor. Buna göre $a + b$ toplamı aşağıdakilerden hangisine eşit olabilir? A) 9  B) 11  C) 12  D) 15  E) 18",
        cevap: "$f$ ve $h$ artan $\\Rightarrow$ $g$ azalan olan ikinci grafik. İkinci grafik birinciyi $x = 6$'da, üçüncüyü $x = 9$'da keser. $h$ birinci grafik ise $g(a) < h(a) \\Rightarrow a > 6$; $f$ üçüncü grafik olur ve $f(b) < g(b) \\Rightarrow b < 9$: $6 < a < b < 9 \\Rightarrow 12 < a + b < 18$. Diğer eşleştirmede $a > 9$ ve $b < 6$ çıkar, $a < b$ ile çelişir $\\Rightarrow$ cevap D) 15",
      },
    },
  ],
};

export default kb;
