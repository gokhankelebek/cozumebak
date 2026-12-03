import type { TopicSoruTipleri } from "./types";

// Aritmetik Dizi (AYT · Diziler). Teacher's catalogue of how ÖSYM asks this
// topic. Diziler kümesinin en güvenilir ayağı; neredeyse her yıl bir aritmetik
// dizi sorusu vardır. Ordered easy→hard. Every örnek is hand-verified;
// celdiriciler map each classic wrong answer to the exact mistake behind it.
const kb: TopicSoruTipleri = {
  slug: "aritmetik-dizi-ayt",
  durum: "verified", // → "verified" after teacher sign-off
  tipler: [
    {
      id: "aritmetik-dizi-ayt-01-genel-terim",
      ad: "Genel terim formülüyle terim bulma ($a_n = a_1 + (n-1)d$)",
      aciklama:
        "İlk terim ve ortak fark verilir, uzak bir terim istenir. Formülün $(n-1)$ çarpanı tek kritik noktadır.",
      yontem: [
        "Formülü yaz: $a_n = a_1 + (n-1) \\cdot d$.",
        "$(n-1)$'i hesapla — $n$ değil! $a_{12}$ için 11 adım atılır.",
        "Değerleri koy, hesapla.",
      ],
      celdiriciler: [
        { hata: "$(n-1)$ yerine $n$ ile çarpmak ($a_1 + n \\cdot d$)", uretir: "$a_{12}$ için $5+36=41$" },
        { hata: "$(n-1)$ yerine $(n-2)$ almak", uretir: "$a_{12}$ için $5+30=35$" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: { soru: "$a_1=5$, $d=3$ olan aritmetik dizide $a_{12}$ kaçtır?", cevap: "$a_{12}=5+(12-1) \\cdot 3=5+33=38$" },
    },
    {
      id: "aritmetik-dizi-ayt-02-iki-terimden-sistem",
      ad: "İki terimden $a_1$ ve $d$ çıkarma",
      aciklama:
        "İki uzak terim verilir ($a_3=7$, $a_8=22$ tipi); $a_1$, $d$ veya üçüncü bir terim istenir. Kısa yol: iki terim arasındaki fark, indis farkı kadar $d$ içerir.",
      yontem: [
        "Terim farkını indis farkına bağla: $a_8 - a_3 = (8-3)d = 5d$.",
        "$d$'yi bul: $5d = 22-7 = 15 \\Rightarrow d = 3$.",
        "$a_1 = a_3 - 2d$ ile geri sar; istenen terimi genel terimle hesapla.",
      ],
      celdiriciler: [
        { hata: "Farkı indis farkı yerine büyük indise bölmek ($d=\\frac{15}{8}$)", uretir: "Kesirli, formüle oturmayan $d$" },
        { hata: "Geri sararken $a_1 = a_3 - 3d$ almak (2 yerine 3 adım)", uretir: "$a_1=-2$, $a_{15}=40$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "Bir aritmetik dizide $a_3=7$ ve $a_8=22$ ise $a_{15}$ kaçtır?",
        cevap: "$5d=15 \\Rightarrow d=3$; $a_1=7-2 \\cdot 3=1$; $a_{15}=1+14 \\cdot 3=43$",
      },
    },
    {
      id: "aritmetik-dizi-ayt-03-ardisik-uc-terim",
      ad: "Ardışık üç terim — aritmetik orta ($x$'li terimler)",
      aciklama:
        "$x$'e bağlı üç ifade sırayla aritmetik dizi oluşturur; $x$ veya terimler istenir. Ortanca terim, komşularının aritmetik ortalamasıdır.",
      yontem: [
        "Koşulu yaz: $2 \\cdot (\\text{ortanca}) = (\\text{baş}) + (\\text{son})$.",
        "$x$ denklemini çöz.",
        "Terimleri $x$ ile hesaplayıp farkların eşitliğini KONTROL et ($d$ aynı çıkmalı).",
      ],
      celdiriciler: [
        { hata: "2 katını unutup ortanca = baş + son yazmak", uretir: "$2x+2=6x-4 \\Rightarrow x=\\frac{3}{2}$" },
        { hata: "Geometrik orta koşulunu ($(\\text{ortanca})^2 = \\text{baş} \\cdot \\text{son}$) uygulamak", uretir: "İkinci dereceden ilgisiz denklem" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "$x-1$, $2x+2$, $5x-3$ sayıları bu sırayla aritmetik dizi oluşturuyorsa $x$ kaçtır?",
        cevap: "$2(2x+2)=(x-1)+(5x-3) \\Rightarrow 4x+4=6x-4 \\Rightarrow x=4$ (terimler 3, 10, 17; $d=7$)",
      },
    },
    {
      id: "aritmetik-dizi-ayt-04-toplam-sn",
      ad: "İlk $n$ terim toplamı ($S_n$)",
      aciklama:
        "$a_1$ ve $d$ (veya $a_1$ ve $a_n$) verilir, ilk $n$ terimin toplamı istenir. Sözel kılıflı hâli (tiyatro koltuğu, kule tuğlası) AYT'nin sevdiği ambalajdır.",
      yontem: [
        "Son terimi bul: $a_n = a_1 + (n-1)d$.",
        "Toplam formülünü uygula: $S_n = \\frac{n \\cdot (a_1 + a_n)}{2}$.",
        "Alternatif: $S_n = \\frac{n \\cdot (2a_1 + (n-1)d)}{2}$ — son terimi ayrıca bulmak istemezsen.",
      ],
      celdiriciler: [
        { hata: "2'ye bölmeyi unutmak ($S_n = n(a_1+a_n)$)", uretir: "$S_{20}$ için 1640" },
        { hata: "Son terimde $(n-1)$ yerine $n$ almak ($a_{20}=83$)", uretir: "$S_{20}$ için $10 \\cdot 86=860$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "$a_1=3$, $d=4$ olan aritmetik dizide ilk 20 terimin toplamı kaçtır?",
        cevap: "$a_{20}=3+19 \\cdot 4=79$; $S_{20}=\\frac{20 \\cdot (3+79)}{2}=10 \\cdot 82=820$",
      },
    },
    {
      id: "aritmetik-dizi-ayt-05-aritmetik-ortalar",
      ad: "İki sayı arasına aritmetik ortalar yerleştirme",
      aciklama:
        "$a$ ile $b$ arasına $k$ tane sayı yerleştirilip aritmetik dizi oluşturulur; $d$ veya ortalardan biri istenir. Toplam terim sayısı $k+2$'dir — kritik sayma budur.",
      yontem: [
        "Toplam terim sayısını kur: araya $k$ sayı girince dizi $k+2$ terimli olur.",
        "Son terimi bağla: $b = a + (k+1) \\cdot d$, $d$'yi çöz.",
        "İstenen ortayı $a$'dan adım adım ilerleyerek yaz.",
      ],
      celdiriciler: [
        { hata: "Farkı araya konan sayı adedine bölmek ($d=\\frac{24}{5}$)", uretir: "$d=4{,}8$ gibi kesirli değer" },
        { hata: "Terim sayısını $k+2$ yerine $k+2+1$ sayıp $d=\\frac{24}{7}$ almak", uretir: "$d \\approx 3{,}43$ gibi kesirli değer" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "5 ile 29 arasına aritmetik dizi oluşturacak biçimde 5 sayı yerleştiriliyor. Ortak fark $d$ kaçtır?",
        cevap: "Dizi 7 terimli: $29=5+6d \\Rightarrow d=4$ (ortalar 9, 13, 17, 21, 25)",
      },
    },
    {
      id: "aritmetik-dizi-ayt-06-sn-den-terim",
      ad: "Toplam formülünden terim ve $d$ çıkarma ($a_n = S_n - S_{n-1}$)",
      aciklama:
        "$S_n$, $n$'nin polinomu olarak verilir; bir terim ya da ortak fark istenir. $a_n = S_n - S_{n-1}$ bağıntısıyla genel terim çekilir; $d$, $n$'nin katsayısıdır.",
      yontem: [
        "$a_n = S_n - S_{n-1}$ farkını $n$ cinsinden aç ($n \\ge 2$).",
        "Sadeleştir: $S_n=3n^2+n$ için $a_n = 6n-2$ çıkar.",
        "$a_1 = S_1$ ile ilk terimi doğrula; $d = a_n$'deki $n$ katsayısıdır (burada 6).",
      ],
      celdiriciler: [
        { hata: "İstenen terimi doğrudan $S_n$'de yerine koymak", uretir: "$a_7$ için $S_7=154$" },
        { hata: "$S_{n-1}$ yerine $S_{n+1}$ ile fark almak (bir sonraki terimi bulmak)", uretir: "$a_8=46$" },
      ],
      zorluk: "Zor",
      sikCikar: true,
      kombinasyon: ["dizi-kavrami-ayt"],
      ornek: {
        soru: "Bir aritmetik dizide $S_n=3n^2+n$ olduğuna göre $a_7$ kaçtır?",
        cevap: "$a_n=S_n-S_{n-1}=6n-2 \\Rightarrow a_7=6 \\cdot 7-2=40$ (kontrol: $S_7-S_6=154-114=40$)",
      },
    },
    {
      id: "aritmetik-dizi-ayt-07-esit-uzaklik-simetri",
      ad: "Eşit uzaklık (indis toplamı) simetrisiyle toplam",
      aciklama:
        "$a_1$ ve $d$ tek tek bulunamayacak kadar az bilgi verilir; ama verilen terim çiftinin indis toplamı, istenen toplamın simetrisine denk düşer. AYT'nin zarif kısa-yol sorusu.",
      yontem: [
        "Kuralı hatırla: indis toplamları eşitse terim toplamları eşittir ($a_p+a_q = a_r+a_s$, $p+q=r+s$).",
        "İstenen $S_n$'yi uç çift üzerinden yaz: $S_n = \\frac{n \\cdot (a_1+a_n)}{2}$.",
        "$a_1+a_n$'yi verilen çifte eşitle ($4+12 = 1+15 = 16$) ve hesapla.",
      ],
      celdiriciler: [
        { hata: "2'ye bölmeyi unutmak ($S_{15}=15 \\cdot 30$)", uretir: "450" },
        { hata: "Terim sayısını indis toplamından bir fazla alıp $S_{16}$ hesaplamak", uretir: "$\\frac{16 \\cdot 30}{2}=240$" },
      ],
      zorluk: "Zor",
      sikCikar: true,
      ornek: {
        soru: "Bir aritmetik dizide $a_4+a_{12}=30$ olduğuna göre ilk 15 terimin toplamı $S_{15}$ kaçtır?",
        cevap: "$4+12=1+15$ olduğundan $a_1+a_{15}=30$; $S_{15}=\\frac{15 \\cdot 30}{2}=225$",
      },
    },
  ],
};

export default kb;
