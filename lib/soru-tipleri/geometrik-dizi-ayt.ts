import type { TopicSoruTipleri } from "./types";

// Geometrik Dizi (AYT · Diziler). Teacher's catalogue of how ÖSYM asks this
// topic. Diziler kümesinin zor ayağı; sonsuz toplam ve aritmetik-geometrik
// karma sorular ayırt edici sorulardır. Ordered easy→hard. Every örnek is
// hand-verified; celdiriciler map each classic wrong answer to its mistake.
const kb: TopicSoruTipleri = {
  slug: "geometrik-dizi-ayt",
  durum: "verified", // → "verified" after teacher sign-off
  tipler: [
    {
      id: "geometrik-dizi-ayt-01-genel-terim",
      ad: "Genel terim formülüyle terim bulma ($a_n = a_1 \\cdot r^{n-1}$)",
      aciklama:
        "İlk terim ve ortak çarpan verilir, bir terim istenir. Üssün $(n-1)$ olması tek kritik noktadır.",
      yontem: [
        "Formülü yaz: $a_n = a_1 \\cdot r^{n-1}$.",
        "Üssü $(n-1)$ olarak hesapla — $a_6$ için $r$ beş kez çarpılır.",
        "Kuvveti alıp $a_1$ ile çarp.",
      ],
      celdiriciler: [
        { hata: "Üssü $n$ almak ($a_1 \\cdot r^n$)", uretir: "$a_6$ için $3 \\cdot 2^6 = 192$" },
        { hata: "Üssü $(n-2)$ almak", uretir: "$a_6$ için $3 \\cdot 2^4 = 48$" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: { soru: "$a_1 = 3$, $r = 2$ olan geometrik dizide $a_6$ kaçtır?", cevap: "$a_6 = 3 \\cdot 2^5 = 3 \\cdot 32 = 96$" },
    },
    {
      id: "geometrik-dizi-ayt-02-iki-terimden-r",
      ad: "İki terimden $r$ ve $a_1$ çıkarma",
      aciklama:
        "İki uzak terim verilir; $r$, $a_1$ veya üçüncü bir terim istenir. Kısa yol: terimlerin oranı, indis farkı kadar $r$ kuvveti verir.",
      yontem: [
        "Oranı kur: $\\frac{a_5}{a_2} = r^{5-2} = r^3$.",
        "$r$'yi çöz: $r^3 = \\frac{48}{6} = 8 \\Rightarrow r = 2$.",
        "$a_1 = \\frac{a_2}{r}$ ile geri sar; istenen terimi genel terimle hesapla.",
      ],
      celdiriciler: [
        { hata: "Oranı doğrudan $r$ sanmak ($r = 8$)", uretir: "Devasa, seçeneklere oturmayan terim değerleri" },
        { hata: "İndis farkını 3 yerine 5 almak ($r^5 = 8$)", uretir: "$r$ irrasyonel — soru 'çözülemiyor' hissi" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "Bir geometrik dizide $a_2 = 6$ ve $a_5 = 48$ ise $a_7$ kaçtır?",
        cevap: "$r^3 = \\frac{48}{6} = 8 \\Rightarrow r = 2$; $a_1 = \\frac{6}{2} = 3$; $a_7 = 3 \\cdot 2^6 = 192$",
      },
    },
    {
      id: "geometrik-dizi-ayt-03-ardisik-uc-terim",
      ad: "Ardışık üç terim — geometrik orta ($x$'li terimler)",
      aciklama:
        "$x$'e bağlı üç ifade sırayla geometrik dizi oluşturur. Ortanca terimin karesi, komşuların çarpımına eşittir.",
      yontem: [
        "Koşulu yaz: $(\\text{ortanca})^2 = (\\text{baş}) \\cdot (\\text{son})$.",
        "$x$ denklemini çöz; $x^2$ terimleri genelde sadeleşir.",
        "Terimleri hesaplayıp oranların eşitliğini KONTROL et ($r$ aynı çıkmalı; terimler 0 olmamalı).",
      ],
      celdiriciler: [
        { hata: "Aritmetik orta koşulunu ($2 \\cdot \\text{ortanca} = \\text{baş} + \\text{son}$) uygulamak", uretir: "$2x + 8 = 2x + 12 \\Rightarrow 8 = 12$ çelişkisi" },
        { hata: "Kare almadan $\\text{ortanca} = \\text{baş} \\cdot \\text{son}$ yazmak", uretir: "$x^2 + 11x - 4 = 0$ gibi ilgisiz denklem" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "$x$, $x+4$, $x+12$ sayıları bu sırayla geometrik dizi oluşturuyorsa $x$ kaçtır?",
        cevap: "$(x+4)^2 = x(x+12) \\Rightarrow x^2 + 8x + 16 = x^2 + 12x \\Rightarrow 16 = 4x \\Rightarrow x = 4$ (terimler $4, 8, 16$; $r = 2$)",
      },
    },
    {
      id: "geometrik-dizi-ayt-04-toplam-sn",
      ad: "İlk $n$ terim toplamı ($r \\ne 1$)",
      aciklama:
        "$a_1$ ve $r$ verilir, ilk $n$ terimin toplamı istenir. Formül $S_n = \\frac{a_1 \\cdot (r^n - 1)}{r - 1}$; pay ve paydadaki işaret uyumu kritiktir.",
      yontem: [
        "Formülü yaz: $S_n = \\frac{a_1 \\cdot (r^n - 1)}{r - 1}$ ($r > 1$ için bu biçim pratik).",
        "$r^n$ kuvvetini hesapla, formüle koy.",
        "$|r| < 1$ ise $S_n = \\frac{a_1 \\cdot (1 - r^n)}{1 - r}$ biçimi işaret hatasını önler.",
      ],
      celdiriciler: [
        { hata: "Pay ve paydada işaret uyumsuzluğu ($r^n - 1$ üstte, $1 - r$ altta)", uretir: "$S_5$ için $-242$" },
        { hata: "Toplam yerine son terimi hesaplamak", uretir: "$a_5 = 2 \\cdot 3^4 = 162$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "$a_1 = 2$, $r = 3$ olan geometrik dizide ilk 5 terimin toplamı kaçtır?",
        cevap: "$S_5 = \\frac{2 \\cdot (3^5 - 1)}{3 - 1} = \\frac{2 \\cdot 242}{2} = 242$",
      },
    },
    {
      id: "geometrik-dizi-ayt-05-geometrik-orta-simetri",
      ad: "Eşit uzaklık (indis toplamı) simetrisi — çarpım verisi",
      aciklama:
        "İki terimin çarpımı verilir; indis toplamının yarısındaki terim istenir. $a_p \\cdot a_q = \\left(a_{\\frac{p+q}{2}}\\right)^2$ özdeşliği $a_1$ ve $r$ bulunmadan sonuç verir.",
      yontem: [
        "Çarpımı aç: $a_3 \\cdot a_7 = (a_1 r^2)(a_1 r^6) = a_1^2 r^8 = (a_1 r^4)^2 = a_5^2$.",
        "Verilen değere eşitle: $a_5^2 = 81$.",
        "Karekök al; dizinin işaret bilgisine göre ($+$/$-$) kökü seç.",
      ],
      celdiriciler: [
        { hata: "Kareyi atlayıp $a_3 \\cdot a_7 = a_5$ sanmak", uretir: "$81$" },
        { hata: "Pozitiflik şartına bakmadan negatif kökü de geçerli saymak", uretir: "$-9$" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "Pozitif terimli bir geometrik dizide $a_3 \\cdot a_7 = 81$ olduğuna göre $a_5$ kaçtır?",
        cevap: "$a_3 \\cdot a_7 = a_5^2 = 81 \\Rightarrow a_5 = 9$ (pozitif terimli olduğundan $-9$ elenir)",
      },
    },
    {
      id: "geometrik-dizi-ayt-06-sonsuz-toplam",
      ad: "Sonsuz geometrik seri toplamı ($|r| < 1$)",
      aciklama:
        "$S = \\frac{a_1}{1-r}$ formülü; ya toplam istenir ya da toplamdan $r$/$a_1$ geri çözülür. Zıplayan top, boyanan kare gibi sözel kılıflarla da gelir.",
      yontem: [
        "Yakınsama şartını kontrol et: $|r| < 1$ olmalı, yoksa sonsuz toplam yoktur.",
        "Formülü uygula: $S = \\frac{a_1}{1-r}$.",
        "Ters soruda ($S$ ve $a_1$ verilip $r$ istenirse) denklemi $r$ için çöz.",
      ],
      celdiriciler: [
        { hata: "Paydayı $(1-r)$ yerine $r$ almak ($S = \\frac{a_1}{r}$)", uretir: "$\\frac{12}{r} = 16 \\Rightarrow r = \\frac{3}{4}$" },
        { hata: "$1 - r = \\frac{S}{a_1}$ kurmak (oranı ters çevirmek)", uretir: "$1 - r = \\frac{4}{3} \\Rightarrow r = -\\frac{1}{3}$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      kombinasyon: ["limit-kavrami"],
      ornek: {
        soru: "İlk terimi $12$ olan sonsuz geometrik serinin toplamı $16$ ise ortak çarpan $r$ kaçtır?",
        cevap: "$\\frac{12}{1-r} = 16 \\Rightarrow 1 - r = \\frac{3}{4} \\Rightarrow r = \\frac{1}{4}$ ($|r| < 1$ sağlanır)",
      },
    },
    {
      id: "geometrik-dizi-ayt-07-aritmetik-geometrik-karma",
      ad: "Aritmetik + geometrik karma (klasik dönüşüm sorusu)",
      aciklama:
        "Üç sayı aritmetik dizidir; birine sabit eklenince geometrik dizi oluşur. İki koşulun birlikte kullanıldığı, kümenin ayırt edici sorusu.",
      yontem: [
        "Aritmetik üçlüyü simetrik seç: $m-d$, $m$, $m+d$; toplam verildiyse $m$ hemen çıkar.",
        "Ekleme sonrası geometrik orta koşulunu yaz: $(\\text{ortanca})^2 = (\\text{yeni baş}) \\cdot (\\text{yeni son})$.",
        "$d$ denklemini çöz; birden fazla kök çıkarsa 'artan/pozitif' gibi ek şartla ele.",
      ],
      celdiriciler: [
        { hata: "$d = -6$ kökünü elemeden azalan diziyi ($12, 6, 0$) kabul etmek", uretir: "En büyük sayı olarak $12$" },
        { hata: "Eklemeyi yanlış terime yapmak (ortancaya 3 ekleyip $81 = 36 - d^2$ kurmak)", uretir: "Çözümsüz denklem" },
      ],
      zorluk: "Zor",
      sikCikar: true,
      kombinasyon: ["aritmetik-dizi-ayt", "ikinci-derece-denklem-ayt"],
      ornek: {
        soru: "Artan bir aritmetik dizi oluşturan üç sayının toplamı $18$'dir. Üçüncü sayıya 3 eklendiğinde sayılar geometrik dizi oluşturuyor. Aritmetik dizideki en büyük sayı kaçtır?",
        cevap: "$6-d$, $6$, $6+d$; $6^2 = (6-d)(9+d) \\Rightarrow d^2 + 3d - 18 = 0 \\Rightarrow d = 3$ (artan) $\\Rightarrow$ sayılar $3, 6, 9$; en büyük $9$ (kontrol: $3, 6, 12$ geometrik, $r = 2$)",
      },
    },
    {
      id: "geometrik-dizi-ayt-08-ortak-fark-esit-ortak-carpan",
      ad: "Ortak farkı ortak çarpana eşit iki dizi (terim eşleştirme)",
      aciklama:
        "Bir aritmetik dizinin ortak farkı ile bir geometrik dizinin ortak çarpanı aynı sayıdır ve geometrik dizinin ilk terimleri aritmetik dizinin belirli sıradaki terimlerine eşittir. Bu eşitliklerden iki denklem çıkar; taraf tarafa bölünce ilk terim sadeleşir ve ortak sayı bulunur. Sonra geometrik dizinin bir sonraki teriminin aritmetik dizide kaçıncı terim olduğu sorulur.",
      yontem: [
        "Ortak sayıya $t$, ortak ilk terime $g$ de; eşitlikleri yaz: $g + (m-1)t = g \\cdot t$ ve $g + (n-1)t = g \\cdot t^2$.",
        "Düzenle: $g(t-1) = (m-1)t$ ve $g(t^2-1) = (n-1)t$.",
        "İkinciyi birinciye böl: $t + 1 = \\frac{n-1}{m-1}$. $t$'yi, sonra $g$'yi bul.",
        "$g \\cdot t^3$ değerini aritmetik dizinin genel terimine eşitle ve $k$'yi çöz.",
      ],
      celdiriciler: [
        { hata: "Sıra numaralarının sabit artışla devam ettiğini varsaymak ($3, 9, 15$)", uretir: "$15$" },
        { hata: "Sıra numaralarındaki artışın sabit farkla büyüdüğünü varsaymak ($2, 6, 10$)", uretir: "$19$" },
        { hata: "$k - 1$ yerine $k$'yi kullanmak", uretir: "$26$" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      kombinasyon: ["aritmetik-dizi-ayt"],
      ornek: {
        soru: "Bir $(a_n)$ aritmetik dizisinin ortak farkı ile bir $(g_n)$ geometrik dizisinin ortak çarpanı aynı pozitif gerçel sayıya eşittir. $a_1 = g_1$, $a_3 = g_2$, $a_9 = g_3$ ve $a_k = g_4$ olduğuna göre $k$ kaçtır? A) $15$  B) $19$  C) $26$  D) $27$  E) $33$",
        cevap: "$g + 2t = g \\cdot t$ ve $g + 8t = g \\cdot t^2 \\Rightarrow g(t-1) = 2t$, $g(t^2-1) = 8t \\Rightarrow t + 1 = 4 \\Rightarrow t = 3$, $g = 3$. $g_4 = 3 \\cdot 27 = 81$. $a_k = 3 + (k-1) \\cdot 3 = 81 \\Rightarrow k = 27 \\Rightarrow$ cevap D",
      },
    },
  ],
};

export default kb;
