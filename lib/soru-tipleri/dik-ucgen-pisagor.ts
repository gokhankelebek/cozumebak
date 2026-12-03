import type { TopicSoruTipleri } from "./types";

// Dik Üçgen ve Pisagor (TYT · Temel Geometri). Teacher's catalogue of how ÖSYM
// asks this topic. Ordered easy→hard. Every örnek is hand-verified AND
// geometrically realizable (triangle inequality + Pythagorean consistency
// checked); celdiriciler map each classic wrong answer to the exact mistake.
const kb: TopicSoruTipleri = {
  slug: "dik-ucgen-pisagor",
  durum: "verified", // → "verified" after teacher sign-off
  tipler: [
    {
      id: "dik-ucgen-pisagor-01-pisagor-uclusu",
      ad: "Pisagor üçlüsüyle kenar bulma (3-4-5, 5-12-13, 8-15-17)",
      aciklama:
        "İki kenar verilir, üçüncü kenar istenir; sayılar bir Pisagor üçlüsü veya tam katıdır. Konunun ısınma sorusu — üçlüyü gören hesapsız çözer.",
      yontem: [
        "Verilen kenarların hangisinin hipotenüs olduğunu belirle (dik açının karşısı, en uzun kenar).",
        "Sayıları ezberdeki üçlülerle eşle: 3-4-5, 5-12-13, 8-15-17, 7-24-25 ve tam katları (6-8-10, 9-12-15...).",
        "Üçlü görünmüyorsa Pisagor'u yaz: dik kenarlar $a$, $b$ ve hipotenüs $c$ için $a^2+b^2=c^2$.",
        "Hipotenüs verilmişse ÇIKAR: $a^2=c^2-b^2$. Toplama, yalnız iki dik kenar verilince yapılır.",
      ],
      celdiriciler: [
        { hata: "Hipotenüs verilmişken kareleri toplamak (çıkarmak yerine)", uretir: "$\\sqrt{306}$ gibi şıklara uymayan köklü değer" },
        { hata: "Üçlüyü yanlış eşlemek: 9 ve 15'i 8-15-17'ye oturtmak", uretir: "17 (doğru cevap 12 iken)" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "Bir dik üçgende hipotenüs 15 birim, dik kenarlardan biri 9 birimdir. Diğer dik kenar kaç birimdir?",
        cevap: "$a^2=15^2-9^2=225-81=144 \\Rightarrow a=12$ (3-4-5 üçlüsünün 3 katı: 9-12-15)",
      },
    },
    {
      id: "dik-ucgen-pisagor-02-ozel-acili",
      ad: "Özel açılı üçgenler ($30^\\circ$-$60^\\circ$-$90^\\circ$ ve $45^\\circ$-$45^\\circ$-$90^\\circ$)",
      aciklama:
        "Açılar verilir, bir kenardan diğeri istenir. Kenar ORANLARI sabittir: 30-60-90'da $x : x\\sqrt{3} : 2x$, 45-45-90'da $x : x : x\\sqrt{2}$. Hangi kenarın hangi açının karşısında olduğu sorunun tamamıdır.",
      yontem: [
        "$30^\\circ$-$60^\\circ$-$90^\\circ$: en kısa kenar ($x$) $30^\\circ$'nin karşısında, $x\\sqrt{3}$ $60^\\circ$'nin karşısında, hipotenüs $2x$.",
        "Hipotenüs HER ZAMAN en kısa kenarın iki katıdır — bu tek başına çok soru çözer.",
        "$45^\\circ$-$45^\\circ$-$90^\\circ$: ikizkenar dik üçgen; dik kenarlar eşit ($x$), hipotenüs $x\\sqrt{2}$.",
        "Verilen kenarı doğru orana yerleştir, $x$'i çek, istenen kenarı yaz.",
      ],
      celdiriciler: [
        { hata: "$30^\\circ$ ve $60^\\circ$ karşılarını karıştırmak ($x\\sqrt{3}$'ü $30^\\circ$ karşısına yazmak)", uretir: "$6\\sqrt{3}$ yerine 6, ya da tersine $\\sqrt{3}$ kat fazlası" },
        { hata: "45-45-90'da hipotenüsü $2x$ sanmak (30-60-90 ile karıştırmak)", uretir: "$x\\sqrt{2}$ yerine $2x$ — $\\sqrt{2}$ katı yerine 2 katı" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "Bir $30^\\circ$-$60^\\circ$-$90^\\circ$ üçgeninde hipotenüs 12 cm'dir. $60^\\circ$'lik açının karşısındaki kenar kaç cm'dir?",
        cevap: "Hipotenüs $2x=12 \\Rightarrow x=6$; $60^\\circ$ karşısı $x\\sqrt{3}=6\\sqrt{3}$",
      },
    },
    {
      id: "dik-ucgen-pisagor-03-alan-yukseklik",
      ad: "Dik üçgende alan (dik kenarlar ↔ hipotenüse yükseklik)",
      aciklama:
        "Alan iki yoldan yazılır: (dik kenar × dik kenar)/2 = (hipotenüs × hipotenüse yükseklik)/2. ÖSYM iki ifadeyi eşitletip yüksekliği sorar.",
      yontem: [
        "Dik kenarlar $a$, $b$ ise Alan $= \\frac{a \\cdot b}{2}$ — hipotenüs alana girmez.",
        "Hipotenüsü Pisagor'la (veya üçlüden) bul.",
        "Aynı alanı hipotenüs üzerinden yaz: Alan $= \\frac{c \\cdot h}{2}$.",
        "İki ifadeyi eşitle: $h = \\frac{a \\cdot b}{c}$.",
      ],
      celdiriciler: [
        { hata: "Alanı dik kenar × hipotenüs / 2 diye kurmak", uretir: "$\\frac{6 \\cdot 10}{2} = 30$ (doğrusu 24)" },
        { hata: "Hipotenüse yüksekliği dik kenarlardan biri sanmak", uretir: "$\\frac{24}{5}$ yerine 6 veya 8" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "Dik kenarları 6 ve 8 birim olan dik üçgende hipotenüse ait yükseklik kaç birimdir?",
        cevap: "Alan $= \\frac{6 \\cdot 8}{2} = 24$; hipotenüs 10 (6-8-10) $\\Rightarrow h = \\frac{2 \\cdot 24}{10} = \\frac{24}{5}$",
      },
    },
    {
      id: "dik-ucgen-pisagor-04-oklid",
      ad: "Öklid bağıntıları ($h^2 = p \\cdot k$, $b^2 = p \\cdot c$)",
      aciklama:
        "Dik açıdan hipotenüse yükseklik inince hipotenüs $p$ ve $k$ parçalarına ayrılır. Yükseklik için $h^2=p \\cdot k$; dik kenar için (o kenara BİTİŞİK parça ile) $b^2=p \\cdot c$. Şekilde parça-kenar eşlemesi sorunun kalbidir.",
      yontem: [
        "Şekli tarif eden metinden $p$ ve $k$ parçalarını belirle (yüksekliğin ayırdığı iki hipotenüs parçası).",
        "Yükseklik isteniyorsa: $h^2 = p \\cdot k$ — parçaların ÇARPIMI, toplamı değil.",
        "Dik kenar isteniyorsa: o kenarın değdiği parça ile tüm hipotenüsü çarp: $b^2 = p \\cdot (p+k)$.",
        "Sonucun karekökünü al; çıkan üçgenin üçlü olup olmadığını kontrol et.",
      ],
      celdiriciler: [
        { hata: "$h^2 = p+k$ sanmak (çarpım yerine toplam)", uretir: "$\\sqrt{13}$ gibi köklü, şıklara uymayan değer" },
        { hata: "Dik kenar bağıntısında kenarı karşı parçayla eşlemek", uretir: "$b^2=9 \\cdot 13$ gibi yanlış çarpım — $\\sqrt{117}$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "Dik üçgende dik açıdan hipotenüse inen yükseklik, hipotenüsü 4 ve 9 birimlik iki parçaya ayırıyor. Yükseklik kaç birimdir?",
        cevap: "$h^2 = 4 \\cdot 9 = 36 \\Rightarrow h = 6$",
      },
    },
    {
      id: "dik-ucgen-pisagor-05-gercek-hayat",
      ad: "Gerçek hayat kurgusu (merdiven-duvar, direk-halat)",
      aciklama:
        "Merdiven, halat, uçurtma ipi hipotenüstür; duvar/direk ve zemin dik kenarlardır. Kurulan üçgenin GERÇEKLEŞEBİLİR olması şart: hipotenüs iki dik kenardan da uzun olmalı. Soru çoğu kez bir üçlünün katına oturur.",
      yontem: [
        "Metinden dik üçgeni çiz: eğik eleman (merdiven/halat) = hipotenüs, duvar/direk ve zemin = dik kenarlar.",
        "Sağlama: hipotenüs her iki dik kenardan da büyük mü? Değilse kurguyu yanlış okumuşsundur.",
        "Pisagor'u uygula; sayılar genelde 3-4-5, 5-12-13 katıdır.",
        "İki konumlu sorularda (merdiven kayıyor) her konum için ayrı üçgen kur, istenen FARKI hesapla.",
      ],
      celdiriciler: [
        { hata: "Merdiven boyunu dik kenar sanıp kareleri toplamak", uretir: "$\\sqrt{136}$ gibi köklü değer (doğrusu 8)" },
        { hata: "Kenarları doğrudan çıkarmak: $10-6$", uretir: "4 (Pisagor'suz 'kestirme')" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      kombinasyon: ["dik-ucgen-trigonometri-10"],
      ornek: {
        soru: "10 m uzunluğundaki bir merdiven düz zeminde dik bir duvara yaslanıyor. Merdivenin alt ucu duvarın dibinden 6 m uzakta olduğuna göre, merdivenin duvara değdiği nokta zeminden kaç m yüksektedir?",
        cevap: "$h^2 = 10^2-6^2 = 100-36 = 64 \\Rightarrow h = 8$ (6-8-10 üçgeni; hipotenüs 10 > 8 ve 6, kurgu geçerli)",
      },
    },
    {
      id: "dik-ucgen-pisagor-08-tam-sayi-alanli-ikizkenar",
      ad: "Tam sayı kenarlı ve tam sayı alanlı ikizkenar üçgen",
      aciklama:
        "Soru yeni bir tanım verir: kenarları ve alanı tam sayı olan üçgen. Çevresi bilinen ikizkenar bir üçgenin kenarının hangi değerleri alabileceği sorulur. Tabana inen yükseklik üçgeni iki eş dik üçgene böler; alanın tam sayı olması için bu dik üçgenin kenarları bir Pisagor üçlüsü olmalıdır.",
      yontem: [
        "Verilen uzunluğu hem eş kenar hem taban olarak dene; çevreden diğer kenarları bul.",
        "Taban tek sayı çıkarsa çevre koşulu bozulur ($2a + b$ çift olmalı); o durumu ele.",
        "Yüksekliği hesapla: $h^2 = a^2 - \\left(\\frac{b}{2}\\right)^2$. Tam kare değilse ele.",
        "Tam kare ise alan $\\frac{b}{2} \\cdot h$ tam sayıdır; değer uygundur.",
      ],
      celdiriciler: [
        { hata: "Verilen uzunluğu yalnızca eş kenar olarak denemek", uretir: "Tabanda geçerli olan değerleri kaçırmak" },
        { hata: "Kenarlar tam sayı ise alanın da tam sayı olacağını varsaymak", uretir: "I, II ve III" },
        { hata: "Yükseklikte $b$ yerine $\\frac{b}{2}$ almayı unutmak", uretir: "Hiçbiri" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      kombinasyon: ["ucgenler-tyt"],
      ornek: {
        soru: "Hem kenar uzunlukları birim türünden hem de alanı birimkare türünden tam sayı olan üçgene tam üçgen deniyor. Çevresi 64 birim olan ikizkenar bir tam üçgenin kenarlarından birinin uzunluğu I. 17, II. 20, III. 26 değerlerinden hangilerine eşit olabilir? A) Yalnız I  B) Yalnız II  C) I ve II  D) II ve III  E) I, II ve III",
        cevap: "17: eş kenar ise taban 30, $h^2 = 289 - 225 = 64 \\Rightarrow h = 8$, alan 120 ✓. 20: eş kenar ise taban 24, $h^2 = 400 - 144 = 256 \\Rightarrow h = 16$, alan 192 ✓. 26: eş kenar ise taban 12, $h^2 = 640$ (tam kare değil); taban ise eş kenar 19, $h^2 = 361 - 169 = 192$ (değil) ✗ $\\Rightarrow$ cevap C",
      },
    },
    {
      id: "dik-ucgen-pisagor-09-merdiven-korkulugu",
      ad: "Basamaklı yapıda eğik uzunluk (merdiven korkuluğu)",
      aciklama:
        "Eş basamaklı bir merdivenin basamak genişliği ve yüksekliği verilir; iki ucu basamakların belirli yükseklikteki noktalarına bağlı düz bir korkuluğun uzunluğu sorulur. Korkuluk bir dik üçgenin hipotenüsüdür: yatay kenar basamak genişliklerinin, düşey kenar basamak yüksekliklerinin toplamından ve uçlardaki yükseklik farkından oluşur.",
      yontem: [
        "Korkuluğun iki ucu arasındaki yatay uzaklığı bul: aradaki basamak genişliklerini say.",
        "Düşey farkı bul: aradaki basamak yüksekliklerini topla, uçların basamaktan yüksekliklerinin farkını ekle ya da çıkar.",
        "Pisagor'u uygula; önce ortak çarpanı ayırıp üçlüyü tanı (120 ve 50: $10 \\cdot (12, 5, 13)$).",
      ],
      celdiriciler: [
        { hata: "Uçlardaki yükseklik farkını hesaba katmamak (düşey 40)", uretir: "$40\\sqrt{10}$" },
        { hata: "Basamak yüksekliğini beş kez saymak (düşey 60)", uretir: "$60\\sqrt{5}$" },
        { hata: "Yatay ve düşey uzunlukları toplamak", uretir: "170" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "Beş basamaklı bir merdivende her basamağın üst yüzünün genişliği 24 cm, yan yüzünün yüksekliği 10 cm'dir. Düz bir korkuluk, ilk basamağın ön ucunun 5 cm yukarısından başlayıp son basamağın arka ucunun 15 cm yukarısında bitmektedir. Buna göre korkuluğun uzunluğu kaç cm'dir? A) 120  B) 125  C) 130  D) 135  E) 170",
        cevap: "Yatay uzaklık $5 \\cdot 24 = 120$ cm. İlk ve son basamağın üst yüzleri arasında 4 basamak yüksekliği vardır: 40 cm; uçlardaki fark $15 - 5 = 10$ cm $\\Rightarrow$ düşey 50 cm. $\\sqrt{120^2 + 50^2} = 10 \\cdot 13 = 130 \\Rightarrow$ cevap C",
      },
    },
    {
      id: "dik-ucgen-pisagor-06-ic-ice",
      ad: "İç içe dik üçgenler (ortak kenar zinciri)",
      aciklama:
        "İki dik üçgen ortak bir kenarla zincirlenir: birincinin hipotenüsü ikincinin dik kenarı olur. Ara kenar iki kez Pisagor'la taşınır. Sınavın orta-üst bandı.",
      yontem: [
        "Şekli tarif eden metinden iki üçgeni ve ORTAK kenarı belirle.",
        "Birinci üçgende Pisagor'la ortak kenarı bul.",
        "Bu değeri ikinci üçgene taşı, ikinci Pisagor'u yaz.",
        "Her adımda üçlü kontrolü yap (3-4-5 ve 5-12-13 zinciri klasiktir).",
      ],
      celdiriciler: [
        { hata: "Ara hipotenüsü Pisagor'suz $3+4=7$ almak", uretir: "$\\sqrt{193}$ gibi şıklara uymayan değer" },
        { hata: "İkinci üçgende bulunacak kenarı dik kenar sanıp $12^2-5^2$ yapmak", uretir: "$\\sqrt{119}$ (doğrusu 13)" },
      ],
      zorluk: "Zor",
      sikCikar: true,
      kombinasyon: ["ucgende-benzerlik-alan"],
      ornek: {
        soru: "$\\triangle ABC$'de $B$ açısı $90^\\circ$, $AB=3$, $BC=4$ birimdir. $C$ noktasında $AC$'ye dik olan $[CD]$ için $CD=12$ birimdir. $AD$ kaç birimdir?",
        cevap: "$AC^2 = 3^2+4^2 = 25 \\Rightarrow AC = 5$; $\\triangle ACD$'de $AD^2 = 5^2+12^2 = 169 \\Rightarrow AD = 13$",
      },
    },
    {
      id: "dik-ucgen-pisagor-07-cevre-alan-birlesik",
      ad: "Çevre/alan ile birleşik ters problem",
      aciklama:
        "Hipotenüs ve çevre (ya da kenar toplamı) verilir, alan istenir. Kenarlar tek tek bulunmaz; $(a+b)^2$ açılımıyla $a \\cdot b$'ye ulaşılır. Özdeşlik ile Pisagor'un birlikte kullanıldığı seçici soru.",
      yontem: [
        "Çevreden hipotenüsü düş: $a+b$ değerini bul.",
        "İki eşitliği yan yana yaz: $a+b$ bilinen, $a^2+b^2 = c^2$ (Pisagor).",
        "$(a+b)^2 = a^2+b^2+2ab$ açılımından $2ab$'yi çek.",
        "Alan $= \\frac{a \\cdot b}{2}$ — $2ab$ bulunduysa 4'e böl.",
      ],
      celdiriciler: [
        { hata: "$a \\cdot b$'yi bulup 2'ye bölmeyi unutmak ($a \\cdot b$'yi alan sanmak)", uretir: "60 (doğrusu 30)" },
        { hata: "$a+b=17$'den kenarları 8 ve 9 diye tahmin etmek", uretir: "36 — Pisagor'u sağlamayan kenarlar" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      kombinasyon: ["carpanlara-ayirma-tyt"],
      ornek: {
        soru: "Bir dik üçgenin hipotenüsü 13 birim, çevresi 30 birimdir. Bu üçgenin alanı kaç birim karedir?",
        cevap: "$a+b = 30-13 = 17$; $(a+b)^2 = 289 = a^2+b^2+2ab = 169+2ab \\Rightarrow ab = 60 \\Rightarrow$ Alan $= 30$ (üçgen 5-12-13)",
      },
    },
  ],
};

export default kb;
