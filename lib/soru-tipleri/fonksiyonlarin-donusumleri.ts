import type { TopicSoruTipleri } from "./types";

// FONKSİYONLARIN DÖNÜŞÜMLERİ (11. sınıf · Fonksiyonlarda İşlemler). Dikey ve
// yatay öteleme, birleşik öteleme, yansımalar, dikey gerilme, denklemden
// dönüşüm okuma, dönüşüm sırası. Arketipler MEB programındaki öğrenme
// çıktılarından ve okul sınavlarının alışılmış soru kalıplarından çıkarıldı
// (ÖSYM kataloğundan değil). Ordered easy→hard. Every örnek is hand-verified.
const kb: TopicSoruTipleri = {
  slug: "fonksiyonlarin-donusumleri",
  durum: "taslak",
  tipler: [
    {
      id: "donusum11-01-dikey-oteleme",
      ad: "Dikey öteleme",
      aciklama:
        "Bir fonksiyonun grafiği yukarı ya da aşağı ötelenir ve yeni fonksiyon sorulur. Sabit, fonksiyonun dışına eklenir: yukarı $k$ birim için $f(x) + k$, aşağı $k$ birim için $f(x) - k$.",
      yontem: [
        "Öteleme yukarıysa sabiti ekle, aşağıysa çıkar.",
        "Sabiti fonksiyonun tamamına, dışarıdan uygula.",
        "Sadeleştir.",
      ],
      celdiriciler: [
        { hata: "Sabiti $x$'in içine yazmak (yatay öteleme yapmak)", uretir: "$(x - 4)^2 + 1$" },
        { hata: "Aşağı ötelemede sabiti eklemek", uretir: "$x^2 + 5$" },
        { hata: "Sabitle çarpmak", uretir: "$-4x^2 - 4$" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "$f(x) = x^2 + 1$ fonksiyonunun grafiği 4 birim aşağı öteleniyor. Yeni fonksiyon nedir?",
        cevap: "$g(x) = f(x) - 4 = x^2 + 1 - 4 = x^2 - 3$",
      },
    },
    {
      id: "donusum11-02-yatay-oteleme",
      ad: "Yatay öteleme",
      aciklama:
        "Grafik sağa ya da sola ötelenir. Değişiklik $x$'in içine yazılır ve yönü sezginin tersidir: sağa $h$ birim için $f(x - h)$, sola $h$ birim için $f(x + h)$.",
      yontem: [
        "$x$ gördüğün her yere sağa öteleme için $(x - h)$, sola öteleme için $(x + h)$ yaz.",
        "Fonksiyonun dışındaki sabitlere dokunma.",
        "Bilinen bir noktayla kontrol et: köşe ya da tepe doğru yöne gitmiş mi?",
      ],
      celdiriciler: [
        { hata: "Sola ötelemeyi $(x - 3)$ yazmak", uretir: "$|x - 3|$" },
        { hata: "Sabiti dışarı yazmak (dikey öteleme yapmak)", uretir: "$|x| + 3$" },
        { hata: "Sabiti dışarıdan çıkarmak", uretir: "$|x| - 3$" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "$f(x) = |x|$ fonksiyonunun grafiği 3 birim sola öteleniyor. Yeni fonksiyon nedir?",
        cevap: "$g(x) = f(x + 3) = |x + 3|$. Köşe noktası $(0, 0)$'dan $(-3, 0)$'a gider.",
      },
    },
    {
      id: "donusum11-03-nokta-goruntusu",
      ad: "Birleşik ötelemede noktanın görüntüsü",
      aciklama:
        "$y = f(x)$ grafiği üzerindeki bir nokta verilir ve $g(x) = f(x - h) + k$ grafiğinde bu noktaya karşılık gelen nokta sorulur. Apsise $h$, ordinata $k$ eklenir.",
      yontem: [
        "İçerideki sabiti oku: $(x - h)$ grafiği $h$ birim sağa taşır, apsise $h$ eklenir.",
        "Dışarıdaki sabiti oku: $+k$ grafiği $k$ birim yukarı taşır, ordinata $k$ eklenir.",
        "Yeni noktayı yaz ve $g$'de yerine koyarak kontrol et.",
      ],
      celdiriciler: [
        { hata: "Yatay yönü ters almak (apsisten 3 çıkarmak)", uretir: "$(-1, 6)$" },
        { hata: "Dikey yönü ters almak", uretir: "$(5, 4)$" },
        { hata: "İki sabiti yer değiştirmek (apsise 1, ordinata 3 eklemek)", uretir: "$(3, 8)$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "$A(2, 5)$ noktası $y = f(x)$ grafiği üzerindedir. $g(x) = f(x - 3) + 1$ grafiğinde $A$'ya karşılık gelen nokta nedir?",
        cevap: "Grafik 3 birim sağa ve 1 birim yukarı ötelenir $\\Rightarrow (2 + 3, 5 + 1) = (5, 6)$. Kontrol: $g(5) = f(2) + 1 = 6$ ✓",
      },
    },
    {
      id: "donusum11-04-yansima",
      ad: "Eksenlere göre yansıma",
      aciklama:
        "Grafiğin $x$ ya da $y$ eksenine göre yansıması sorulur. $x$ eksenine göre yansımada fonksiyonun tamamı eksi ile çarpılır: $-f(x)$. $y$ eksenine göre yansımada $x$ yerine $-x$ yazılır: $f(-x)$.",
      yontem: [
        "Hangi eksene göre yansıma istendiğini belirle.",
        "$x$ ekseni için $-f(x)$: bütün terimlerin işareti değişir.",
        "$y$ ekseni için $f(-x)$: yalnız $x$'in tek kuvvetli terimlerinin işareti değişir.",
      ],
      celdiriciler: [
        { hata: "$y$ ekseni yerine $x$ eksenine göre yansıtmak ($-f(x)$)", uretir: "$-x^2 + 4x$" },
        { hata: "$(-x)^2$ ifadesini $-x^2$ almak", uretir: "$-x^2 + 4x$" },
        { hata: "İki yansımayı birlikte uygulamak ($-f(-x)$)", uretir: "$-x^2 - 4x$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "$f(x) = x^2 - 4x$ fonksiyonunun grafiğinin $y$ eksenine göre yansıması olan fonksiyon nedir?",
        cevap: "$g(x) = f(-x) = (-x)^2 - 4(-x) = x^2 + 4x$",
      },
    },
    {
      id: "donusum11-05-dikey-gerilme",
      ad: "Dikey gerilme ve sıkışma",
      aciklama:
        "$g(x) = a \\cdot f(x)$ dönüşümünde grafik üzerindeki bir noktanın görüntüsü ya da yeni fonksiyon sorulur. Apsisler değişmez, ordinatlar $a$ ile çarpılır; $x$ eksenini kesen noktalar yerinde kalır.",
      yontem: [
        "Noktanın apsisini aynen bırak.",
        "Ordinatı $a$ ile çarp.",
        "$a$ negatifse grafik ayrıca $x$ eksenine göre yansır.",
      ],
      celdiriciler: [
        { hata: "Ordinat yerine apsisi çarpmak", uretir: "$(6, -4)$" },
        { hata: "İki koordinatı da çarpmak", uretir: "$(6, -8)$" },
        { hata: "Çarpmak yerine toplamak", uretir: "$(3, -2)$" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "$A(3, -4)$ noktası $y = f(x)$ grafiği üzerindedir. $g(x) = 2 \\cdot f(x)$ grafiğinde $A$'ya karşılık gelen nokta nedir?",
        cevap: "Apsis değişmez, ordinat 2 ile çarpılır $\\Rightarrow (3, -8)$",
      },
    },
    {
      id: "donusum11-06-denklemden-okuma",
      ad: "Denklemden dönüşümleri okuma",
      aciklama:
        "$g(x) = -(x + 1)^2 + 4$ gibi bir fonksiyon verilir ve ana grafiğe ($y = x^2$, $y = |x|$, $y = \\sqrt{x}$) hangi dönüşümlerin uygulandığı sorulur. İçerideki sabit yatay ötelemeyi, baştaki eksi yansımayı, dışarıdaki sabit dikey ötelemeyi gösterir.",
      yontem: [
        "İçeriye bak: $(x + 1)$ sola 1 birim, $(x - 1)$ sağa 1 birim ötelemedir.",
        "Baştaki katsayıya bak: eksi işareti $x$ eksenine göre yansıma, büyüklüğü gerilmedir.",
        "Dışarıdaki sabite bak: $+4$ yukarı 4 birim ötelemedir.",
        "Tepe ya da köşe noktasının yeni yerini yazarak kontrol et.",
      ],
      celdiriciler: [
        { hata: "$(x + 1)$'i sağa öteleme saymak", uretir: "tepe $(1, 4)$" },
        { hata: "Yansıma yüzünden $+4$'ü aşağı öteleme saymak", uretir: "tepe $(-1, -4)$" },
        { hata: "Baştaki eksiyi $y$ eksenine göre yansıma saymak", uretir: "kollar yukarı" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "$g(x) = -(x + 1)^2 + 4$ fonksiyonunun grafiği, $y = x^2$ grafiğine hangi dönüşümler uygulanarak elde edilir?",
        cevap: "1 birim sola öteleme, $x$ eksenine göre yansıma, 4 birim yukarı öteleme. Tepe $(-1, 4)$, kollar aşağı.",
      },
    },
    {
      id: "donusum11-07-sira",
      ad: "Dönüşüm sırasının sonuca etkisi",
      aciklama:
        "Bir öteleme ile bir yansıma art arda uygulanır. Sıra değişince sonuç da değişebilir: yansıma, kendisinden önce yapılan dikey ötelemeyi de ters çevirir. Her adım bir önceki adımın sonucuna uygulanır.",
      yontem: [
        "İlk dönüşümü uygula ve ara fonksiyonu yaz.",
        "İkinci dönüşümü ara fonksiyonun tamamına uygula.",
        "Parantezi açıp sadeleştir.",
        "Bir noktayla (tepe gibi) kontrol et.",
      ],
      celdiriciler: [
        { hata: "Sırayı ters uygulamak (önce yansıt, sonra ötele)", uretir: "$-x^2 + 3$" },
        { hata: "Eksiyi yalnız $x^2$'ye uygulamak", uretir: "$-x^2 + 3$" },
        { hata: "Yansımayı $y$ eksenine göre yapmak", uretir: "$x^2 + 3$" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      ornek: {
        soru: "$f(x) = x^2$ grafiği önce 3 birim yukarı öteleniyor, sonra $x$ eksenine göre yansıtılıyor. Elde edilen fonksiyon nedir?",
        cevap: "Öteleme: $x^2 + 3$. Yansıma: $-(x^2 + 3) = -x^2 - 3$. Tepe $(0, 3)$'ten $(0, -3)$'e gider.",
      },
    },
  ],
};

export default kb;
