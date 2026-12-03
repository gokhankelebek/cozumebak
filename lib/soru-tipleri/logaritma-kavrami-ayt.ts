import type { TopicSoruTipleri } from "./types";

// Logaritma Kavramı (AYT · Üstel-Logaritma). Teacher's catalogue of how ÖSYM
// asks this topic. Ordered easy→hard. Every örnek is hand-verified; celdiriciler
// map each classic wrong answer to the exact mistake that produces it.
const kb: TopicSoruTipleri = {
  slug: "logaritma-kavrami-ayt",
  durum: "verified", // → "verified" after teacher sign-off
  tipler: [
    {
      id: "logaritma-kavrami-01-tanim-cevirme",
      ad: "Tanım: üs ↔ logaritma çevirme ve temel değerler",
      aciklama:
        "$\\log_a b=c \\Leftrightarrow a^c=b$ tanımıyla doğrudan değer hesaplama: $\\log_2 8$, $\\log 1000$, $\\log_5\\left(\\frac{1}{25}\\right)$ gibi. Konunun kapı sorusu.",
      yontem: [
        "Soruyu üs diliyle oku: $\\log_a b$ = '$a$'yı $b$ yapan üs'.",
        "$b$'yi tabanın kuvveti olarak yaz: $8=2^3$, $1000=10^3$, $\\frac{1}{25}=5^{-2}$.",
        "Üs cevaptır; $\\log$ yazımında taban belirtilmemişse taban $10$, $\\ln$'de taban $e$'dir.",
      ],
      celdiriciler: [
        { hata: "$\\log_a b$'de taban ile içi karıştırmak ($b$'yi $a$ yapan üs aramak)", uretir: "Doğru cevabın çarpmaya göre tersi (ör. $3$ yerine $\\frac{1}{3}$)" },
        { hata: "$\\frac{1}{25}$ gibi kesirlerde negatif üsü pozitif almak", uretir: "Doğru cevabın işaretçe tersi" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: { soru: "$\\log_2 32 + \\log 1000$ toplamı kaçtır?", cevap: "$32=2^5 \\Rightarrow \\log_2 32=5$; $1000=10^3 \\Rightarrow \\log 1000=3$; toplam 8" },
    },
    {
      id: "logaritma-kavrami-02-ters-ozdeslikler",
      ad: "$\\log_a(a^x)=x$ ve $a^{\\log_a x}=x$ özdeşlikleri",
      aciklama:
        "Üstel ile logaritmanın birbirini yok ettiği hazır özdeşlikler. Karışık görünen ifade iki satırda sadeleşir; hız sorusudur.",
      yontem: [
        "$\\log_a(a^x)=x$: taban içerideki tabanla aynıysa üs doğrudan dışarı çıkar.",
        "$a^{\\log_a x}=x$: üs katındaki log tabanla aynıysa ifade içine eşittir.",
        "Tabanlar aynı DEĞİLSE özdeşlik uygulanmaz; önce taban değiştirme gerekir.",
      ],
      celdiriciler: [
        { hata: "Tabanlar farklıyken özdeşliği uygulamak (ör. $2^{\\log_4 x}=x$ sanmak)", uretir: "İçerideki sayının kendisi — sadeleşmemiş yanlış değer" },
        { hata: "$a^{\\log_a x}$ ifadesini $\\log_a x$ sanmak", uretir: "$x$ yerine logaritmanın kendisi" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: { soru: "$\\log_4(4^7) - 2^{\\log_2 3}$ ifadesinin değeri kaçtır?", cevap: "$\\log_4(4^7)=7$ ve $2^{\\log_2 3}=3 \\Rightarrow 7-3=4$" },
    },
    {
      id: "logaritma-kavrami-03-tanim-araligi",
      ad: "Tanım aralığı (iç$>0$, taban$>0$ ve taban$\\ne 1$)",
      aciklama:
        "$\\log_{g(x)} h(x)$ ifadesinin tanımlı olduğu $x$ aralığı. Üç koşul birden: iç$>0$, taban$>0$, taban$\\ne 1$; taban$\\ne 1$ koşulunu unutturma sorusudur.",
      yontem: [
        "İç fonksiyon için $h(x)>0$ eşitsizliğini çöz.",
        "Taban değişken içeriyorsa $g(x)>0$ VE $g(x)\\ne 1$ koşullarını ekle.",
        "Tüm koşulların kesişimini al; tam sayı sayısı isteniyorsa aralıktan çıkarılan noktaya dikkat et.",
      ],
      celdiriciler: [
        { hata: "Taban$\\ne 1$ koşulunu ($g(x)=1$ yapan $x$'i) atlamak", uretir: "Bir fazla tam sayı — klasik yanlış şık" },
        { hata: "İç için $h(x)\\ge 0$ yazmak (sıfırı dahil etmek)", uretir: "Sınır noktasını içeren yanlış aralık" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      kombinasyon: ["ikinci-derece-esitsizlik-ayt"],
      ornek: { soru: "$f(x)=\\log_{x-2}(8-x)$ tanımlı olduğuna göre $x$ kaç farklı tam sayı değeri alır?", cevap: "$x-2>0$, $x-2\\ne 1$, $8-x>0 \\Rightarrow 2<x<8$ ve $x\\ne 3$; tam sayılar $4,5,6,7 \\Rightarrow$ 4 tane" },
    },
    {
      id: "logaritma-kavrami-04-kurallar",
      ad: "Log kuralları ile ifade açma / birleştirme",
      aciklama:
        "Çarpım→toplam, bölüm→fark, üs→katsayı kurallarıyla ifadeyi sadeleştirip tek log altında toplama. Tanımla birlikte konunun bel kemiği.",
      yontem: [
        "$\\log_a(x \\cdot y)=\\log_a x+\\log_a y$; $\\log_a\\left(\\frac{x}{y}\\right)=\\log_a x-\\log_a y$; $\\log_a(x^n)=n \\cdot \\log_a x$.",
        "Toplamları tek log altında birleştir, içi hesapla.",
        "Sonuç tabanın tam kuvvetiyse tanımdan değeri yaz.",
      ],
      celdiriciler: [
        { hata: "$\\log(x+y)=\\log x+\\log y$ sanmak (toplamın logunu dağıtmak)", uretir: "Kural dışı sadeleştirme — tutarsız değer" },
        { hata: "$\\log_a x \\cdot \\log_a y$ ile $\\log_a(x \\cdot y)$'yi karıştırmak", uretir: "Toplam yerine çarpım — büyük yanlış değer" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: { soru: "$\\log 4 + \\log 25$ toplamı kaçtır?", cevap: "$\\log(4 \\cdot 25)=\\log 100=2$" },
    },
    {
      id: "logaritma-kavrami-05-a-b-turetme",
      ad: "$\\log 2=a$, $\\log 3=b$ verilip başka log türetme",
      aciklama:
        "10 tabanında iki değer verilir; istenen sayı 2, 3 ve 10'un çarpım/bölümü olarak yazılıp $a,b$ cinsinden türetilir. $\\log 5=1-a$ bu tipin anahtarıdır.",
      yontem: [
        "İstenen sayıyı çarpanlara ayır: $45=3^2 \\cdot 5$, $12=2^2 \\cdot 3$, $6=2 \\cdot 3$.",
        "$5$'i $\\frac{10}{2}$ olarak yaz: $\\log 5=\\log 10-\\log 2=1-a$.",
        "Kuralları uygula, $a$ ve $b$ cinsinden topla.",
      ],
      celdiriciler: [
        { hata: "$\\log 5$'i doğrudan $5 \\cdot \\log 1$ gibi kurmaya çalışmak yerine $1-a$'yı bilmemek", uretir: "$a,b$ cinsinden yazılamayan/eksik ifade — yanlış şık eleme" },
        { hata: "$\\log 9=2b$ yerine $\\log 9=b^2$ yazmak (üs kuralını çarpım sanmak)", uretir: "Katsayı yerine kare — $b^2$ içeren yanlış şık" },
      ],
      zorluk: "Zor",
      sikCikar: true,
      ornek: { soru: "$\\log 2=a$ ve $\\log 3=b$ ise $\\log 45$'in $a,b$ türünden eşiti nedir?", cevap: "$45=3^2 \\cdot 5 \\Rightarrow \\log 45=2b+\\log 5=2b+(1-a)=2b-a+1$" },
    },
    {
      id: "logaritma-kavrami-06-taban-degistirme",
      ad: "Taban değiştirme formülü",
      aciklama:
        "$\\log_a b=\\frac{\\log_c b}{\\log_c a}$ ile farklı tabanları ortak tabana toplama; $\\log_a b \\cdot \\log_b c=\\log_a c$ zincir sadeleşmesi de bu tipin hızlı hali.",
      yontem: [
        "Ortak tabanı, sorudaki sayıların kuvvet ilişkisine göre seç (8 ve 49 varsa taban 2 ve 7 düşün).",
        "$\\log_a b=\\frac{\\log_c b}{\\log_c a}$ yaz; üsleri katsayı olarak dışarı al.",
        "Zincir çarpımlarında ardışık paydalar sadeleşir: $\\log_a b \\cdot \\log_b c=\\log_a c$; ayrıca $\\log_a b=\\frac{1}{\\log_b a}$.",
      ],
      celdiriciler: [
        { hata: "Formülü ters kurmak: $\\log_a b=\\frac{\\log_c a}{\\log_c b}$", uretir: "Doğru cevabın çarpmaya göre tersi" },
        { hata: "$\\log_8 49$'da üsleri dışarı alırken $\\frac{2}{3}$ yerine $\\frac{3}{2}$ ile çarpmak", uretir: "Katsayısı ters çevrilmiş ifade ($\\frac{2x}{3}$ yerine $\\frac{3x}{2}$)" },
      ],
      zorluk: "Zor",
      sikCikar: true,
      kombinasyon: ["logaritmik-denklem-ayt"],
      ornek: { soru: "$\\log_2 7=x$ olduğuna göre $\\log_8 49$'un $x$ türünden eşiti nedir?", cevap: "$\\log_8 49=\\frac{\\log_2 49}{\\log_2 8}=\\frac{2\\log_2 7}{3}=\\frac{2x}{3}$" },
    },
    {
      id: "logaritma-kavrami-07-faktoriyelli-esitlik",
      ad: "Faktöriyelli logaritma eşitliği (bölümü üsse çevirme)",
      aciklama:
        "Pay ve paydasında logaritma bulunan bir kesir bir sayıya eşitlenir; içlerde faktöriyeller vardır. Payda karşıya çarpılır, katsayı üs olarak içeri alınır ve logaritmaların farkı bölüme çevrilir. Böylece logaritmalar kalkar ve geriye faktöriyellerle bir bölme işlemi kalır.",
      yontem: [
        "İçler dışlar çarpımı yap: $\\log(8!) - \\log M = 2 \\cdot \\log(4!)$.",
        "Katsayıyı üs yap: $2 \\cdot \\log(4!) = \\log((4!)^2)$.",
        "Farkı bölüme çevir: $\\log\\left(\\frac{8!}{M}\\right) = \\log((4!)^2) \\Rightarrow \\frac{8!}{M} = (4!)^2$.",
        "Faktöriyelleri sadeleştirerek $M$'yi bul.",
      ],
      celdiriciler: [
        { hata: "$2 \\cdot \\log(4!)$ ifadesini $\\log(2 \\cdot 4!)$ sanmak", uretir: "840" },
        { hata: "Katsayı $2$'yi hiç kullanmamak ($\\frac{8!}{4!}$)", uretir: "1680" },
        { hata: "$(4!)^2$ yerine $8!$ yazmak (faktöriyelin karesini açmak)", uretir: "1" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "$\\frac{\\log(8!) - \\log M}{\\log(4!)} = 2$ eşitliğini sağlayan $M$ gerçel sayısı kaçtır? A) 1  B) 35  C) 70  D) 840  E) 1680",
        cevap: "$\\log\\left(\\frac{8!}{M}\\right) = \\log((4!)^2) \\Rightarrow M = \\frac{8!}{(4!)^2} = \\frac{40320}{576} = 70 \\Rightarrow$ cevap C",
      },
    },
    {
      id: "logaritma-kavrami-08-logaritmik-olcek",
      ad: "Logaritmik ölçek (aynı tabanın kuvvetleri olan sayılar)",
      aciklama:
        "Aralarında çok büyük fark olan sayılar, logaritmaları alınarak aynı grafikte gösterilir. Taban verilmez; 'hangi tabana göre alınırsa alınsın' denir. Taban değişince bütün logaritmalar aynı sayıyla çarpılır, yani oranları değişmez. Sayılar ortak bir tabanın kuvvetleri olarak yazılınca logaritmaların oranı üslerin oranıdır.",
      yontem: [
        "Sayıları ortak bir tabanın kuvvetleri olarak yaz ($36 = 6^2$, $216 = 6^3$, $279\\,936 = 6^7$).",
        "Logaritmaların oranı üslerin oranıdır: $2 : 3 : 7$.",
        "Verilen sütun yüksekliğinden bir birimin kaç cm olduğunu bul.",
        "Diğer sütunların yüksekliklerini hesapla ve topla.",
      ],
      celdiriciler: [
        { hata: "Yükseklikleri sayıların kendisiyle orantılı almak", uretir: "Bir sütunu ölçülemeyecek kadar kısa, diğerini çok uzun bulmak" },
        { hata: "Üç sütunun toplamını vermek", uretir: "24" },
        { hata: "Sütunların eşit aralıklı olduğunu varsayıp ortadakinin iki katını almak", uretir: "12" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "$a = 36$, $b = 216$ ve $c = 279\\,936$ sayıları arasındaki farklar çok büyük olduğu için bu sayıların 1'den büyük aynı bir tam sayı tabanına göre logaritmaları alınıyor ve sonuçlar küçükten büyüğe sıralanmış bir sütun grafiğinde gösteriliyor. Ortadaki sütunun yüksekliği 6 cm olduğuna göre diğer iki sütunun yükseklikleri toplamı kaç cm'dir? A) 12  B) 14  C) 16  D) 18  E) 24",
        cevap: "$36 = 6^2$, $216 = 6^3$, $279\\,936 = 6^7 \\Rightarrow$ logaritmalar $2 : 3 : 7$ oranındadır (taban ne olursa olsun). 3 birim 6 cm $\\Rightarrow$ 1 birim 2 cm. Diğer sütunlar 4 cm ve 14 cm $\\Rightarrow$ toplam 18 $\\Rightarrow$ cevap D",
      },
    },
  ],
};

export default kb;
