import type { TopicSoruTipleri } from "./types";

// Üçgenler (TYT · Temel Geometri). Teacher's catalogue of how ÖSYM asks this
// topic. Real exam questions are figure-based; each örnek describes the figure
// verbally, matching the site's quiz convention. Ordered easy→hard. Every örnek
// is hand-verified (açılar 180°'ye tamamlanarak denetlendi); celdiriciler map
// each classic wrong answer to the exact mistake that produces it.
const kb: TopicSoruTipleri = {
  slug: "ucgenler-tyt",
  durum: "verified", // → "verified" after teacher sign-off
  tipler: [
    {
      id: "ucgenler-tyt-01-ic-acilar-toplami",
      ad: "İç açılar toplamı $180^\\circ$ (oranlı / eksik açı)",
      aciklama:
        "İki açı verilip üçüncüsü istenir ya da açılar oranla ($1:2:3$ gibi) verilir. Konunun ısınma sorusu; oranlı versiyonda $k$'yı cevap sanmak klasik hatadır.",
      yontem: [
        "Oran verilmişse açıları $k$ cinsinden yaz: $k$, $2k$, $3k$ gibi.",
        "İç açılar toplamını kur: $\\text{toplam} = 180^\\circ$, $k$'yı çöz.",
        "İstenen AÇIYI hesapla — $k$'nın kendisi neredeyse hiçbir zaman cevap değildir.",
      ],
      celdiriciler: [
        { hata: "$k$'yı bulup cevap sanmak", uretir: "$k$ değeri (ör. $90^\\circ$ yerine $30$)" },
        { hata: "İç açılar toplamını $360^\\circ$ almak (dörtgenle karıştırmak)", uretir: "Doğru cevabın iki katı ölçekli değer" },
        { hata: "En büyük açı istenirken en küçük oranın açısını vermek", uretir: "En küçük açı (ör. $30^\\circ$)" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "$\\triangle ABC$'nin iç açılarının ölçüleri 1, 2 ve 3 sayılarıyla orantılıdır. En büyük iç açının ölçüsü kaç derecedir?",
        cevap: "$k + 2k + 3k = 180^\\circ \\Rightarrow k = 30^\\circ$; açılar $30^\\circ$, $60^\\circ$, $90^\\circ$ — en büyüğü $90^\\circ$",
      },
    },
    {
      id: "ucgenler-tyt-02-dis-aci",
      ad: "Dış açı = komşu olmayan iç açılar toplamı",
      aciklama:
        "Bir dış açı ile bir iç açı verilir, üçüncü iç açı sorulur (ya da tersi). Dış açının komşu OLMAYAN iki iç açının toplamına eşit olduğu bağıntı kullanılır; dış açılar toplamının $360^\\circ$ olduğu da aynı kalıbın sorusudur.",
      yontem: [
        "Dış açıyı yaz: $\\text{dış}(B) = m(A) + m(C)$ ($B$'ye komşu olmayan içler).",
        "Verilenleri yerine koy, bilinmeyen iç açıyı çöz.",
        "Kontrol: dış açı + komşu iç açı $= 180^\\circ$ ve üç iç açı toplamı $180^\\circ$ sağlanmalı.",
      ],
      celdiriciler: [
        { hata: "Dış açıyı iç açı sanıp üç 'iç' açıyı $180^\\circ$'ye tamamlamak", uretir: "$180^\\circ - (\\text{iç} + \\text{dış})$ (ör. $70^\\circ$ yerine $10^\\circ$)" },
        { hata: "Dış açının bütünlerini (komşu iç açıyı) bulup istenen açı sanmak", uretir: "$180^\\circ - \\text{dış açı}$ (ör. $60^\\circ$)" },
        { hata: "Dış açılar toplamını $180^\\circ$ sanmak", uretir: "Yarı ölçekli yanlış değer" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "$\\triangle ABC$'de $m(A) = 50^\\circ$ ve $B$ köşesindeki dış açının ölçüsü $120^\\circ$'dir. $m(C)$ kaç derecedir?",
        cevap: "$\\text{Dış}(B) = m(A) + m(C) \\Rightarrow 120^\\circ = 50^\\circ + m(C) \\Rightarrow m(C) = 70^\\circ$ (kontrol: iç $B = 60^\\circ$, $50 + 60 + 70 = 180$ ✓)",
      },
    },
    {
      id: "ucgenler-tyt-03-ucgen-esitsizligi",
      ad: "Üçgen eşitsizliği (kaç farklı tam sayı değeri)",
      aciklama:
        "İki kenar verilir; üçüncü kenarın alabileceği tam sayı değerlerinin sayısı, en büyüğü ya da en küçüğü istenir. $|b-c| < a < b+c$ bağıntısı — sınır değerlerin DAHİL OLMADIĞI en kritik ayrıntıdır.",
      yontem: [
        "Aralığı yaz: $|b-c| < x < b+c$ (iki sınır da açık aralık, dahil değil).",
        "Tam sayı isteniyorsa aralıktaki tam sayıları say: $(\\text{üst} - \\text{alt} - 1)$ formülü açık aralıkta işe yarar.",
        "En küçük/en büyük tam değer isteniyorsa sınıra EN YAKIN ama sınırda olmayan tam sayıyı al.",
      ],
      celdiriciler: [
        { hata: "Sınır değerleri dahil etmek ($\\le$ kullanmak)", uretir: "Doğru sayının 2 fazlası (ör. 9 yerine 11)" },
        { hata: "Yalnız $x < b+c$ koşulunu kullanıp alt sınırı unutmak", uretir: "Fazladan küçük değerler sayılmış sonuç (ör. 13)" },
        { hata: "Alt sınırı $b-c$ yerine $b+c-1$ gibi ezber değerle kurmak", uretir: "Kaymış aralıktan yanlış sayım" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "Kenar uzunlukları 5, 9 ve $x$ birer tam sayıdır. $x$ kaç farklı değer alabilir?",
        cevap: "$9-5 < x < 9+5 \\Rightarrow 4 < x < 14$; $x \\in \\{5, 6, \\dots, 13\\}$ — 9 farklı değer",
      },
    },
    {
      id: "ucgenler-tyt-04-aci-kenar",
      ad: "Açı–kenar ilişkisi (kenar sıralaması)",
      aciklama:
        "Üçgenin açıları verilir (ya da hesaplattırılır), kenarların büyükten küçüğe sıralaması istenir. Kural: büyük açının KARŞISINDA büyük kenar bulunur — açıya komşu kenarla karıştırılır.",
      yontem: [
        "Eksik açıyı $180^\\circ$'den tamamla; üç açıyı da bil.",
        "Her açının karşısındaki kenarı eşleştir: $m(A)$ karşısı $|BC| = a$, $m(B)$ karşısı $|AC| = b$, $m(C)$ karşısı $|AB| = c$.",
        "Açı sıralamasını aynen kenarlara taşı: en büyük açı $\\Rightarrow$ en uzun kenar.",
      ],
      celdiriciler: [
        { hata: "Büyük açının karşısına küçük kenar koymak (ilişkiyi ters kurmak)", uretir: "Doğru sıralamanın tam tersi" },
        { hata: "Açının karşı kenarı yerine komşu kenarını eşleştirmek ($A \\leftrightarrow |AB|$ sanmak)", uretir: "Karışık, kısmen doğru görünen sıralama" },
        { hata: "Üçüncü açıyı hesaplamadan verilen iki açıyla sıralamak", uretir: "Eksik karşılaştırmadan yanlış sıra" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "$\\triangle ABC$'de $m(A) = 70^\\circ$ ve $m(B) = 60^\\circ$'dir. Kenarları büyükten küçüğe sıralayınız.",
        cevap: "$m(C) = 50^\\circ$; $70^\\circ > 60^\\circ > 50^\\circ \\Rightarrow a > b > c$, yani $|BC| > |AC| > |AB|$",
      },
    },
    {
      id: "ucgenler-tyt-05-ikizkenar",
      ad: "İkizkenar üçgende açı–kenar özellikleri",
      aciklama:
        "İki kenarı eş üçgende taban açılarının eşitliği kullanılır: tepe açısı verilip taban açısı istenir ya da tersi. Hangi açının tepe, hangilerinin taban olduğu şekil okunmadan karıştırılır — eşit kenarların KARŞISINDAKİ açılar eşittir.",
      yontem: [
        "Eş kenarları belirle: $|AB| = |AC|$ ise taban $BC$'dir ve $m(B) = m(C)$ (eşit kenarların karşı açıları).",
        "İç açılar toplamını kur: $\\text{tepe} + 2 \\times \\text{taban} = 180^\\circ$.",
        "İstenen açıyı çöz; ikizkenarda tepeden inen yükseklik aynı zamanda açıortay ve kenarortaydır.",
      ],
      celdiriciler: [
        { hata: "Tepe açısını taban açısı sanmak (eşit açıları yanlış köşelere koymak)", uretir: "Tepe açısının kendisi (ör. $70^\\circ$ yerine $40^\\circ$)" },
        { hata: "$180^\\circ$'den tepe açısını çıkarıp İKİYE BÖLMEYİ unutmak", uretir: "Taban açılarının toplamı (ör. $140^\\circ$)" },
        { hata: "$|AB| = |AC|$ iken $m(A) = m(B)$ yazmak", uretir: "Yanlış denklem, tutarsız açılar" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "$\\triangle ABC$'de $|AB| = |AC|$ ve tepe açısı $m(A) = 40^\\circ$'dir. Taban açısı $m(B)$ kaç derecedir?",
        cevap: "$m(B) = m(C) = \\frac{180^\\circ - 40^\\circ}{2} = 70^\\circ$ (kontrol: $40 + 70 + 70 = 180$ ✓)",
      },
    },
    {
      id: "ucgenler-tyt-06-eskenar",
      ad: "Eşkenar üçgen: yükseklik ve alan bağıntısı",
      aciklama:
        "Bir kenarı $a$ olan eşkenar üçgende yükseklik $h = \\frac{a\\sqrt{3}}{2}$ ve $\\text{alan} = \\frac{a^2\\sqrt{3}}{4}$ bağıntıları. Yükseklik indirildiğinde oluşan $30^\\circ$–$60^\\circ$–$90^\\circ$ dik üçgeni görmek çözümün özüdür; formüller birbirine karıştırılır.",
      yontem: [
        "Tepeden yükseklik indir: tabanı ortalar, $30^\\circ$–$60^\\circ$–$90^\\circ$ dik üçgen oluşur.",
        "Yükseklik: $h = \\frac{a\\sqrt{3}}{2}$ (dik üçgende $\\frac{a}{2}$, $h$, $a$ kenarlarından Pisagor ile de çıkar).",
        "Alan: $\\frac{\\text{taban} \\times \\text{yükseklik}}{2} = \\frac{a \\cdot \\frac{a\\sqrt{3}}{2}}{2} = \\frac{a^2\\sqrt{3}}{4}$.",
      ],
      celdiriciler: [
        { hata: "Alan formülünde 4 yerine 2'ye bölmek ($\\frac{a^2\\sqrt{3}}{2}$ kullanmak)", uretir: "Doğru alanın iki katı (ör. $9\\sqrt{3}$ yerine $18\\sqrt{3}$)" },
        { hata: "Yüksekliği $a\\sqrt{3}$ sanmak (2'ye bölmeyi unutmak)", uretir: "İki kat yükseklik ve ondan türeyen dört kat alan" },
        { hata: "Yükseklik yerine kenarın yarısını kullanmak", uretir: "$\\frac{a^2}{4}$'lü köksüz yanlış alan" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "Bir kenarının uzunluğu 6 cm olan eşkenar üçgenin yüksekliği kaç cm, alanı kaç cm²'dir?",
        cevap: "$h = \\frac{6\\sqrt{3}}{2} = 3\\sqrt{3}$ cm; Alan $= \\frac{6^2\\sqrt{3}}{4} = 9\\sqrt{3}$ cm² (kontrol: $\\frac{6 \\cdot 3\\sqrt{3}}{2} = 9\\sqrt{3}$ ✓)",
      },
    },
    {
      id: "ucgenler-tyt-08-acilara-gore-siniflandirma",
      ad: "Üçgenleri açılarına ve kenarlarına göre sınıflandırma",
      aciklama:
        "Birkaç üçgenin açıları (şekilde ya da doğrudan) verilir ve hangisinin dar açılı çeşitkenar üçgen olduğu sorulur. İki koşul birlikte aranır: üç açı da $90^\\circ$'den küçük olmalı ve üç açı birbirinden farklı olmalıdır (açılar farklıysa kenarlar da farklıdır). Her üçgenin üçüncü açısı bulunmadan karar verilmez.",
      yontem: [
        "Her üçgenin üçüncü açısını bul: $180^\\circ -$ (diğer ikisinin toplamı).",
        "Bir açısı $90^\\circ$ ya da daha büyük olanları ele (dik ya da geniş açılı).",
        "İki açısı eşit olanları ele (ikizkenar ya da eşkenar).",
        "Kalan üçgen dar açılı çeşitkenardır.",
      ],
      celdiriciler: [
        { hata: "Verilen iki açı dar diye üçüncüye bakmadan dar açılı saymak", uretir: "D" },
        { hata: "Üçüncü açının verilenlerden birine eşit çıktığını fark etmemek", uretir: "A" },
        { hata: "Eşkenar üçgeni çeşitkenar saymak", uretir: "B" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "Beş üçgenin ikişer açısı şöyle veriliyor: A üçgeni $50^\\circ$ ve $65^\\circ$, B üçgeni $60^\\circ$ ve $60^\\circ$, C üçgeni $90^\\circ$ ve $40^\\circ$, D üçgeni $35^\\circ$ ve $40^\\circ$, E üçgeni $45^\\circ$ ve $60^\\circ$. Buna göre bu üçgenlerden hangisi dar açılı çeşitkenar üçgendir?",
        cevap: "Üçüncü açılar: A $65^\\circ$ (ikizkenar), B $60^\\circ$ (eşkenar), C $50^\\circ$ (dik üçgen), D $105^\\circ$ (geniş açılı), E $75^\\circ$ ($45^\\circ$, $60^\\circ$, $75^\\circ$: hepsi dar ve farklı) $\\Rightarrow$ E",
      },
    },
    {
      id: "ucgenler-tyt-09-yer-degistiren-kenar-uzunluklari",
      ad: "Yanlış yazılmış kenar uzunlukları (üçgen eşitsizliğiyle düzeltme)",
      aciklama:
        "Bir kenarı ortak olan iki üçgenin kenar uzunlukları şekle yazılmıştır; sayılardan ikisi birbirinin yerine yazılmıştır. Yazıldığı hâliyle üçgenler kurulamaz. Hangi iki sayı yer değiştirirse iki üçgenin de üçgen eşitsizliğini sağladığı aranır.",
      yontem: [
        "Her üçgeni yazıldığı hâliyle üçgen eşitsizliğiyle kontrol et: iki kısa kenarın toplamı uzun kenardan büyük olmalı.",
        "İki üçgen de bozuksa yer değiştirme iki üçgen arasında olmalıdır.",
        "Olası değişimleri dene: her denemede iki üçgeni de yeniden kontrol et.",
        "Uyan değişimdeki iki sayıyı topla.",
      ],
      celdiriciler: [
        { hata: "İki kenarın toplamı üçüncüye EŞİT olduğunda üçgen kurulabileceğini sanmak", uretir: "Hata yok sanmak" },
        { hata: "Yalnızca bir üçgeni düzelten değişimi seçmek (4 ile 5)", uretir: "9" },
        { hata: "Ortak kenarı değiştirmek (3 ile 8)", uretir: "11" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "Bir kenarı ortak olan iki üçgenin kenar uzunlukları bir krokiye yazılmıştır. Ortak kenar 3, birinci üçgenin diğer kenarları 4 ve 7, ikinci üçgenin diğer kenarları 5 ve 8 birim olarak görünmektedir. Bu beş sayıdan üçü doğru, ikisi ise yanlışlıkla birbirinin yerine yazılmıştır. Buna göre birbirinin yerine yazılan iki sayının toplamı kaçtır? A) 9  B) 10  C) 11  D) 12  E) 13",
        cevap: "Yazıldığı hâliyle $3 + 4 = 7$ ve $3 + 5 = 8$ olduğundan iki üçgen de kurulamaz. 4 ile 8 yer değişirse üçgenler $(3, 8, 7)$ ve $(3, 5, 4)$ olur; 7 ile 5 yer değişirse $(3, 4, 5)$ ve $(3, 7, 8)$ olur. İki durumda da toplam 12 $\\Rightarrow$ cevap D",
      },
    },
    {
      id: "ucgenler-tyt-07-ic-merkez",
      ad: "İç açıortayların kesişimi: $m(BPC) = 90^\\circ + \\frac{A}{2}$ kalıbı",
      aciklama:
        "$B$ ve $C$ köşelerinden çizilen iç açıortaylar üçgenin içinde (iç merkezde) kesişir; tepe açısı verilip açıortayların arasındaki açı sorulur. Ezber bağıntı $90^\\circ + \\frac{A}{2}$'dir ama ÖSYM türetmeyi bilmeyeni cebirsel varyasyonlarla eler. Kenarortayların kesişimi (ağırlık merkezi, $2:1$ bölme) ile karıştırılmamalıdır.",
      yontem: [
        "$m(B) + m(C) = 180^\\circ - m(A)$ yaz.",
        "Açıortaylar yarısını alır: $\\frac{B}{2} + \\frac{C}{2} = \\frac{180^\\circ - A}{2} = 90^\\circ - \\frac{A}{2}$.",
        "$BPC$ üçgeninde: $m(BPC) = 180^\\circ - \\left(\\frac{B}{2} + \\frac{C}{2}\\right) = 90^\\circ + \\frac{A}{2}$.",
      ],
      celdiriciler: [
        { hata: "Dış açıortay formülünü kullanmak: $90^\\circ - \\frac{A}{2}$", uretir: "$90^\\circ - \\frac{A}{2}$ (ör. $125^\\circ$ yerine $55^\\circ$)" },
        { hata: "Açıortayları unutup $m(BPC) = 180^\\circ - m(A)$ almak", uretir: "$180^\\circ - A$ (ör. $110^\\circ$)" },
        { hata: "$\\frac{B}{2} + \\frac{C}{2}$ toplamını cevap sanmak", uretir: "$90^\\circ - \\frac{A}{2}$ ile aynı yanlış değer (ör. $55^\\circ$)" },
      ],
      zorluk: "Zor",
      sikCikar: true,
      kombinasyon: ["acilar-dogrular"],
      ornek: {
        soru: "$\\triangle ABC$'de $m(A) = 70^\\circ$'dir. $B$ ve $C$ köşelerindeki iç açıortaylar üçgenin içinde $P$ noktasında kesişiyor. $m(BPC)$ kaç derecedir?",
        cevap: "$m(BPC) = 90^\\circ + \\frac{70^\\circ}{2} = 125^\\circ$ (kontrol: $B + C = 110^\\circ$, yarıları $55^\\circ$, $180^\\circ - 55^\\circ = 125^\\circ$ ✓)",
      },
    },
    {
      id: "ucgenler-tyt-10-cevrelerden-ortak-kenar",
      ad: "Çevrelerden ortak kenarı bulma (ikizkenar üçgeni ikiye bölen doğru parçası)",
      aciklama:
        "İkizkenar bir üçgen, tepe noktasından tabana inen bir doğru parçasıyla iki üçgene ayrılmıştır; üç üçgenin çevreleri verilir. Küçük iki çevrenin toplamı, büyük çevreye ortak doğru parçasının iki katı eklenmiş hâlidir; buradan ortak parça bulunur. Sonra tepe noktasından inen yükseklik çizilerek iki Pisagor bağıntısı kurulur ve kenarlar çıkar.",
      yontem: [
        "Ortak parça $d$: $\\frac{\\text{küçük çevrelerin toplamı} - \\text{büyük çevre}}{2}$.",
        "Eş kenara $L$, tabanın parçalarına $p$ ve $q$ de: $L + p$ ve $L + q$ çevrelerden bulunur.",
        "Yüksekliği indir: $d^2 = L^2 - p \\cdot q$ bağıntısını kullan (iki Pisagor'un farkından çıkar).",
        "$L$, $p$ ve $q$'yu bul; yüksekliği ve alanı hesapla.",
      ],
      celdiriciler: [
        { hata: "Ortak parçayı bir kez saymak ($d = 25$)", uretir: "Üçgen eşitsizliğine uymayan kenarlar" },
        { hata: "Ortak parçayı yükseklik sanmak ($\\frac{10 \\cdot 12{,}5}{2}$)", uretir: "62,5" },
        { hata: "Alan yerine tabanı ya da yüksekliği vermek", uretir: "10 ya da 12" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      kombinasyon: ["dik-ucgen-pisagor"],
      ornek: {
        soru: "Çevre uzunlukları 27 ve 34 birim olan iki üçgen, birer kenarları ortak olacak biçimde birleştirilerek çevre uzunluğu 36 birim olan bir ikizkenar üçgen elde ediliyor; ortak kenar ikizkenar üçgenin tepe noktasını tabanındaki bir noktaya birleştirmektedir. Buna göre elde edilen ikizkenar üçgenin alanı kaç birimkaredir? A) 48  B) 54  C) 60  D) 62,5  E) 65",
        cevap: "Ortak kenar $d = \\frac{27 + 34 - 36}{2} = 12{,}5$. Eş kenar $L$, taban parçaları $p$ ve $q$: $L + p = 14{,}5$, $L + q = 21{,}5$. $d^2 = L^2 - p \\cdot q \\Rightarrow 156{,}25 = L^2 - (14{,}5 - L)(21{,}5 - L) = 36L - 311{,}75 \\Rightarrow L = 13$, $p = 1{,}5$, $q = 8{,}5$. Taban 10, yükseklik $\\sqrt{169 - 25} = 12$ $\\Rightarrow$ alan 60 $\\Rightarrow$ cevap C",
      },
    },
  ],
};

export default kb;
