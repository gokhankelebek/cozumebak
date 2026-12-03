import type { TopicSoruTipleri } from "./types";

// Birinci Dereceden Denklem ve Eşitsizlikler (TYT · Cebir). Teacher's catalogue
// of how ÖSYM asks this topic. Ordered easy→hard. Every örnek is hand-verified;
// celdiriciler map each classic wrong answer to the exact mistake behind it.
const kb: TopicSoruTipleri = {
  slug: "birinci-derece-denklem-tyt",
  durum: "verified", // → "verified" after teacher sign-off
  tipler: [
    {
      id: "birinci-derece-denklem-01-tek-bilinmeyen",
      ad: "Tek bilinmeyenli denklem çözme (paydalı dahil)",
      aciklama:
        "$ax + b = cx + d$ veya paydalı biçim. Payda eşitleme + bilinmeyenleri tek tarafa toplama. Konunun giriş sorusu; TYT'de genelde hikâye içine gömülür.",
      yontem: [
        "Paydalı terim varsa tüm denklemi paydaların OKEK'i ile çarp — HER terimi çarpmayı unutma.",
        "Bilinmeyenleri bir tarafa, sabitleri diğer tarafa topla (taraf değiştiren işaret değiştirir).",
        "Katsayıya bölerek $x$'i yalnız bırak; sonucu denklemde doğrula.",
      ],
      celdiriciler: [
        { hata: "OKEK ile çarparken paydasız terimi çarpmamak", uretir: "$\\frac{x}{2} + \\frac{x}{3} = 10$ için $5x = 10 \\Rightarrow x = 2$ gibi küçük yanlış kök" },
        { hata: "Taraf değiştirirken işaret değiştirmemek", uretir: "Sabitler yanlış tarafta toplanmış, işaretçe kaymış kök" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: { soru: "$\\frac{x}{2} + \\frac{x}{3} = 10$ denkleminin çözümü kaçtır?", cevap: "$6$ ile çarp: $3x + 2x = 60 \\Rightarrow 5x = 60 \\Rightarrow x = 12$" },
    },
    {
      id: "birinci-derece-denklem-02-esitsizlik-yon",
      ad: "Birinci dereceden eşitsizlik (negatifle çarpınca yön değişir)",
      aciklama:
        "$ax + b < c$ biçimi; $a$ negatifken bölme/çarpma sırasında eşitsizliğin yönü değişir. TYT'nin bir numaralı eşitsizlik tuzağı.",
      yontem: [
        "Denklem gibi düzenle: bilinmeyenli terimleri topla, sabitleri karşıya at.",
        "Negatif katsayıyla bölerken veya çarparken eşitsizliğin YÖNÜNÜ ÇEVİR.",
        "İstenen 'en küçük/en büyük tam sayı' ise ucun dahil olup olmadığını ($<$, $\\le$) kontrol et.",
      ],
      celdiriciler: [
        { hata: "Negatife bölerken yönü çevirmemek", uretir: "$x > -3$ yerine $x < -3$; cevap kümesinin tam tersi" },
        { hata: "Açık uçlu eşitsizlikte ($<$) sınır değerini dahil saymak", uretir: "En küçük tam sayı sorusunda bir eksik değer ($-3$ gibi)" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: { soru: "$5 - 2x < 11$ eşitsizliğini sağlayan en küçük tam sayı kaçtır?", cevap: "$-2x < 6 \\Rightarrow x > -3$ (yön değişti); en küçük tam sayı $-2$" },
    },
    {
      id: "birinci-derece-denklem-03-iki-bilinmeyenli-sistem",
      ad: "İki bilinmeyenli denklem sistemi (yok etme / yerine koyma)",
      aciklama:
        "İki denklem, iki bilinmeyen; taraf tarafa toplayarak bir bilinmeyeni yok etme veya birinden çekip diğerine koyma. Genelde $x \\cdot y$, $x+y$ gibi bir birleşim istenir.",
      yontem: [
        "Katsayılar uygunsa denklemleri taraf tarafa topla/çıkar (yok etme).",
        "Değilse bir denklemden bir bilinmeyeni çek, diğerinde yerine koy.",
        "Bulunan değeri geri koyup ikinci bilinmeyeni bul; İSTENENİ ($x \\cdot y$, $x-y$...) hesapla — $x$'i bulup bırakma.",
      ],
      celdiriciler: [
        { hata: "Sadece $x$'i bulup soruda isteneni ($x \\cdot y$) hesaplamadan işaretlemek", uretir: "$x$ değeri şıklarda çeldirici olarak durur (örnekte $3$)" },
        { hata: "Taraf tarafa çıkarırken ikinci denklemin tüm işaretlerini değiştirmemek", uretir: "Yanlış tek bilinmeyenli denklem, kaymış kökler" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: { soru: "$2x + y = 7$ ve $x - y = 2$ olduğuna göre $x \\cdot y$ kaçtır?", cevap: "Taraf tarafa topla: $3x = 9 \\Rightarrow x = 3$, $y = 1 \\Rightarrow x \\cdot y = 3$" },
    },
    {
      id: "birinci-derece-denklem-04-aralik",
      ad: "Aralık dönüştürme ($x \\in [a,b]$ iken $mx+n$ hangi aralıkta)",
      aciklama:
        "$x$'in aralığı verilir, doğrusal bir ifadenin aralığı istenir. Eşitsizliğin üç tarafına aynı işlemler uygulanır; negatif katsayıda uçlar yer değiştirir.",
      yontem: [
        "Aralığı çift eşitsizlik olarak yaz: $a \\le x \\le b$.",
        "Üç tarafı da katsayıyla çarp (negatifse yönler değişir, uçlar yer değiştirir).",
        "Üç tarafa da sabiti ekle/çıkar; uç değerlerin dahilliğini koru.",
      ],
      celdiriciler: [
        { hata: "Sabiti yalnız bir uca uygulamak", uretir: "$[-5, 6]$ gibi tek ucu doğru aralık" },
        { hata: "Negatif katsayıyla çarpınca uçları yer değiştirmemek", uretir: "Ters yazılmış (büyük uç solda) imkânsız aralık" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      kombinasyon: ["mutlak-deger-tyt"],
      ornek: { soru: "$x \\in [-1, 3]$ olduğuna göre $2x - 3$ ifadesi hangi aralıktadır?", cevap: "$-1 \\le x \\le 3 \\Rightarrow -2 \\le 2x \\le 6 \\Rightarrow -5 \\le 2x-3 \\le 3$; aralık $[-5, 3]$" },
    },
    {
      id: "birinci-derece-denklem-07-yanlis-islem-ayni-sonuc",
      ad: "Yanlış işlemle aynı sonuç (iki koşuldan sayıları bulma)",
      aciklama:
        "İki sayı arasında yapılması gereken işlem yerine başka bir işlem yapılır ve sonuç yine doğru çıkar. Bu, iki sayı için iki denklem demektir: doğru işlem = verilen değer, yanlış işlem = aynı değer. Sayılar bulunduktan sonra ikinci bir işlem çifti (çarpma yerine toplama gibi) için fark sorulur.",
      yontem: [
        "İki koşulu yaz: $A \\div B = k$ ve $A - B = k$.",
        "Birinciden $A = k \\cdot B$ al, ikincide yerine koy: $k \\cdot B - B = k \\Rightarrow B = \\frac{k}{k - 1}$.",
        "$A$'yı bul; sayılar genellikle kesirli çıkar, bu normaldir.",
        "İstenen iki işlemi ayrı ayrı hesapla ve farkını al.",
      ],
      celdiriciler: [
        { hata: "Farkı almadan toplamı cevap diye vermek", uretir: "$\\frac{20}{3}$" },
        { hata: "Farkı almadan çarpımı cevap diye vermek", uretir: "$\\frac{64}{9}$" },
        { hata: "$B$'yi bulup orada durmak", uretir: "$\\frac{4}{3}$" },
        { hata: "$A$'yı bulup orada durmak", uretir: "$\\frac{16}{3}$" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      kombinasyon: ["rasyonel-sayilar"],
      ornek: {
        soru: "$A$ ve $B$ gerçel sayılardır. $A \\div B$ işlemini yapması gereken Ece, bölme yerine çıkarma yapıyor ve yine doğru cevap olan $4$'ü buluyor. Ece daha sonra $A \\times B$ işlemi yerine toplama yapıyor. Ece'nin bulduğu sonuç doğru cevaptan ne kadar azdır? A) $\\frac{4}{9}$  B) $\\frac{4}{3}$  C) $\\frac{16}{3}$  D) $\\frac{20}{3}$  E) $\\frac{64}{9}$",
        cevap: "$\\frac{A}{B} = 4$ ve $A - B = 4 \\Rightarrow A = 4B$, $3B = 4$, $B = \\frac{4}{3}$, $A = \\frac{16}{3}$. $A \\cdot B = \\frac{64}{9}$, $A + B = \\frac{20}{3} = \\frac{60}{9}$. Fark $\\frac{64}{9} - \\frac{60}{9} = \\frac{4}{9} \\Rightarrow$ cevap A",
      },
    },
    {
      id: "birinci-derece-denklem-08-dongusel-verme-esitleme",
      ad: "Döngüsel değişimle eşitleme (herkes birini verir, toplamlar eşitlenir)",
      aciklama:
        "Üç kişinin elinde üzerinde sayılar yazan paketler vardır. Her kişi bir paketini sıradaki kişiye verir ve sonunda toplamlar eşitlenir. Hedef toplam, genel toplamın üçte biridir. Her kişi için 'verdiği' ve 'aldığı' paket arasındaki fark bellidir; bu farkları sağlayan paketler kişilerin elindeki sayılardan aranır.",
      yontem: [
        "Üç kişinin toplamlarını ve genel toplamı bul; hedef, genel toplamın üçte biridir.",
        "Her kişi için denklem yaz: toplam $-$ verdiği $+$ aldığı $=$ hedef.",
        "Verilen paketleri tek bilinmeyene bağla ($b = a + 3$, $c = a + 2$ gibi).",
        "$a$ için adayları dene: bağlı paketlerin ikisi de ilgili kişinin elinde bulunmalı.",
      ],
      celdiriciler: [
        { hata: "Yalnızca bir koşulu kontrol edip ilk uyan adayı seçmek", uretir: "$6$" },
        { hata: "Hedef toplamı bulmadan toplamları ikişer ikişer eşitlemeye çalışmak", uretir: "Tutarsız, birden çok aday" },
        { hata: "Alınan paketi sormuş gibi cevaplamak", uretir: "$5$" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "Arda, Bora ve Cem'in dörder kutusu vardır. Kutuların içindeki bilye sayıları Arda'da $2, 3, 4, 6$; Bora'da $2, 5, 6, 7$; Cem'de $1, 2, 5, 8$'dir. Arda Bora'ya, Bora Cem'e, Cem de Arda'ya kutularından birini veriyor ve son durumda üçünün bilye sayıları eşitleniyor. Buna göre Arda'nın Bora'ya verdiği kutuda kaç bilye vardır? A) $2$  B) $3$  C) $4$  D) $5$  E) $6$",
        cevap: "Toplamlar $15$, $20$, $16$; genel toplam $51 \\Rightarrow$ hedef $17$. Arda $a$ verir, $c$ alır: $15 - a + c = 17 \\Rightarrow c = a + 2$. Bora $a$ alır, $b$ verir: $20 + a - b = 17 \\Rightarrow b = a + 3$. $a = 3$ için $c = 5$ (Cem'de var), $b = 6$ (Bora'da var) ✓; $a = 6$ için $c = 8$ var ama $b = 9$ yok; $a = 2$ ve $a = 4$ için $b$ ya da $c$ yok $\\Rightarrow$ cevap B) $3$",
      },
    },
    {
      id: "birinci-derece-denklem-05-cozum-kosulu",
      ad: "Çözümün olmaması / sonsuz olması (katsayı analizi)",
      aciklama:
        "$ax + b = cx + d$ biçiminde parametreli denklem: $x$'li katsayılar eşit, sabitler farklıysa çözüm yok; ikisi de eşitse her $x$ çözüm (sonsuz). Kavram bilgisi ölçen ayırt edici tip.",
      yontem: [
        "Denklemi $(a-c)x = d - b$ biçimine getir.",
        "Tek çözüm: $a \\ne c$. Çözüm yok: $a = c$ ve $d \\ne b$. Sonsuz çözüm: $a = c$ ve $d = b$.",
        "İstenen duruma göre parametre değerlerini yaz; birden çok koşul varsa hepsini birlikte sağlat.",
      ],
      celdiriciler: [
        { hata: "'Çözüm yok' ile 'sonsuz çözüm' koşullarını karıştırmak", uretir: "Sabitleri de eşitleyen (veya eşitlemeyen) yanlış parametre" },
        { hata: "Sonsuz çözümde yalnız $x$ katsayılarını eşitleyip sabitleri unutmak", uretir: "$a$ doğru, $b$ yanlış; toplam sorularında kaymış değer" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      ornek: { soru: "$ax + 3 = 2x + b$ denkleminin sonsuz çözümü olduğuna göre $a + b$ kaçtır?", cevap: "$a = 2$ ve $b = 3$ olmalı $\\Rightarrow a + b = 5$" },
    },
    {
      id: "birinci-derece-denklem-06-siralama",
      ad: "Sıralama eşitsizliği (işlemlerin sıralamaya etkisi)",
      aciklama:
        "Verilen bir aralıktaki $x$ için $x$, $x^2$, $\\frac{1}{x}$ gibi ifadelerin sıralanması. Negatif sayılarda kare alma ve ters alma sıralamayı bozar — kavramsal tuzak sorusu.",
      yontem: [
        "Aralıktan somut bir test değeri seç (ör. $-2 < x < -1$ için $x = -\\frac{3}{2}$).",
        "İstenen ifadeleri bu değerle hesapla ve sırala.",
        "Kural bilgisiyle doğrula: negatifte kare pozitife taşır; $-1$ ile $0$ arasına girmeyen negatifin tersi $-1$ ile $0$ arasındadır.",
      ],
      celdiriciler: [
        { hata: "Pozitif sayı alışkanlığıyla $x < x^2$ ise $\\frac{1}{x}$'i de en büyük sanmak", uretir: "$\\frac{1}{x}$ negatifken onu pozitif ifadelerin üstüne yazan yanlış sıralama" },
        { hata: "$x^2$ ile $x$'in sırasını $|x| < 1$ durumundaki gibi kurmak", uretir: "$x^2 < x$ gibi negatif $x$ için imkânsız sıralama" },
      ],
      zorluk: "Zor",
      sikCikar: true,
      kombinasyon: ["carpanlara-ayirma-tyt"],
      ornek: { soru: "$-2 < x < -1$ olduğuna göre $x$, $x^2$, $\\frac{1}{x}$ ifadelerinin doğru sıralaması nedir?", cevap: "$x = -\\frac{3}{2}$ için: $x = -1{,}5$; $\\frac{1}{x} = -\\frac{2}{3}$; $x^2 = 2{,}25 \\Rightarrow x < \\frac{1}{x} < x^2$" },
    },
  ],
};

export default kb;
