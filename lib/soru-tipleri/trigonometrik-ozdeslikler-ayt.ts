import type { TopicSoruTipleri } from "./types";

// Trigonometrik Özdeşlikler (AYT · Trigonometri). Teacher's catalogue of how
// ÖSYM asks this topic. Ordered easy→hard. Every örnek is hand-verified;
// celdiriciler map each classic wrong answer to the exact mistake behind it.
// Not: Maarif modelinde kapsam daralsa da mevcut YKS'de (~2027'ye dek) sorulmaya
// devam ediyor; site geçiş notunu zaten gösteriyor.
const kb: TopicSoruTipleri = {
  slug: "trigonometrik-ozdeslikler-ayt",
  durum: "verified", // → "verified" after teacher sign-off
  tipler: [
    {
      id: "trig-ozdeslik-01-sadelestirme",
      ad: "Temel özdeşliklerle sadeleştirme",
      aciklama:
        "$\\sin^2 x + \\cos^2 x = 1$ ve $\\tan x = \\frac{\\sin x}{\\cos x}$ ile karışık görünen ifadeyi tek sayıya ya da tek fonksiyona indirme. Konunun ısınma sorusu.",
      yontem: [
        "$\\tan x$, $\\cot x$, $\\sec x$, $\\csc x$'i $\\sin$ ve $\\cos$ cinsinden yaz.",
        "$\\sin^2 x + \\cos^2 x = 1$ (ve türevleri $1 - \\cos^2 x = \\sin^2 x$, $1 - \\sin^2 x = \\cos^2 x$) ile topla/sadeleştir.",
        "Sonuç çoğu zaman sabit ya da tek bir trigonometrik fonksiyondur; öyle çıkmıyorsa dönüşümü kontrol et.",
      ],
      celdiriciler: [
        { hata: "$\\tan x = \\frac{\\cos x}{\\sin x}$ (ters) yazmak", uretir: "$\\sin^2 x$ yerine $\\cos^2 x$'li terim — örnekte $1$ yerine $2\\cos^2 x$" },
        { hata: "$\\sin^2 x + \\cos^2 x = 1$'i $\\sin x + \\cos x = 1$ sanmak", uretir: "İfade sadeleşmez; rastgele uzun bir sonuç" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "$\\sin x \\cdot \\cos x \\cdot \\tan x + \\cos^2 x$ ifadesinin eşiti kaçtır?",
        cevap: "$\\tan x = \\frac{\\sin x}{\\cos x} \\Rightarrow \\sin x \\cdot \\cos x \\cdot \\tan x = \\sin^2 x$; $\\sin^2 x + \\cos^2 x = 1$",
      },
    },
    {
      id: "trig-ozdeslik-02-toplam-fark-deger",
      ad: "Toplam-fark formülüyle özel açı hesabı ($75^\\circ$, $105^\\circ$, $15^\\circ$)",
      aciklama:
        "Tabloda olmayan açının ($75^\\circ = 45^\\circ + 30^\\circ$, $15^\\circ = 45^\\circ - 30^\\circ$ gibi) $\\sin$/$\\cos$/$\\tan$ değerini toplam-fark formülüyle hesaplatma.",
      yontem: [
        "Açıyı iki özel açının toplamı/farkı olarak yaz: $75^\\circ = 45^\\circ + 30^\\circ$, $105^\\circ = 60^\\circ + 45^\\circ$, $15^\\circ = 45^\\circ - 30^\\circ$.",
        "Formülü uygula: $\\sin(a \\pm b) = \\sin a \\cdot \\cos b \\pm \\cos a \\cdot \\sin b$, $\\cos(a \\pm b) = \\cos a \\cdot \\cos b \\mp \\sin a \\cdot \\sin b$.",
        "Özel açı değerlerini koy, $\\frac{\\sqrt{6} \\pm \\sqrt{2}}{4}$ biçimindeki sonucu düzenle.",
      ],
      celdiriciler: [
        { hata: "$\\sin(a + b) = \\sin a + \\sin b$ sanmak", uretir: "$\\sin 75^\\circ$ için $\\frac{\\sqrt{2} + 1}{2} \\approx 1{,}21$ — $1$'den büyük, imkânsız değer" },
        { hata: "$\\cos$ formülündeki işareti ters almak ($\\cos(a + b)$'de $+$ kullanmak)", uretir: "$\\frac{\\sqrt{6} + \\sqrt{2}}{4}$ ile $\\frac{\\sqrt{6} - \\sqrt{2}}{4}$ birbirine karışır" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "$\\sin 75^\\circ$ kaçtır?",
        cevap: "$\\sin(45^\\circ + 30^\\circ) = \\sin 45^\\circ \\cos 30^\\circ + \\cos 45^\\circ \\sin 30^\\circ = \\frac{\\sqrt{6} + \\sqrt{2}}{4}$",
      },
    },
    {
      id: "trig-ozdeslik-03-toplam-fark-pisagor",
      ad: "Verilen sin/cos'tan toplam-fark değeri (3-4-5, 5-12-13)",
      aciklama:
        "Dar açılar için $\\sin a$ ve $\\cos b$ verilir; önce Pisagor'la eksik değerler bulunur, sonra $\\sin(a \\pm b)$ ya da $\\cos(a \\pm b)$ istenir. AYT'nin klasik trigonometri sorusu.",
      yontem: [
        "Dar açı bilgisiyle eksikleri tamamla: $\\sin a = \\frac{3}{5} \\Rightarrow \\cos a = \\frac{4}{5}$, $\\cos b = \\frac{5}{13} \\Rightarrow \\sin b = \\frac{12}{13}$ (hepsi pozitif).",
        "İstenen formülü yaz ve yerine koy: $\\sin(a + b) = \\sin a \\cdot \\cos b + \\cos a \\cdot \\sin b$.",
        "Paydaları eşitle ($65$ gibi), payları topla.",
      ],
      celdiriciler: [
        { hata: "Fark formülünü uygulamak (işaret karıştırma)", uretir: "$\\frac{63}{65}$ yerine $\\sin(a - b) = -\\frac{33}{65}$ (ya da $\\frac{33}{65}$)" },
        { hata: "Pisagor adımını atlayıp verilenleri doğrudan çarpmak", uretir: "Yalnız $\\frac{15}{65}$ gibi tek terimlik eksik sonuç" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      kombinasyon: ["dik-ucgen-trigonometri-10"],
      ornek: {
        soru: "$a$ ve $b$ dar açı, $\\sin a = \\frac{3}{5}$ ve $\\cos b = \\frac{5}{13}$ ise $\\sin(a + b)$ kaçtır?",
        cevap: "$\\cos a = \\frac{4}{5}$, $\\sin b = \\frac{12}{13}$; $\\sin(a + b) = \\frac{3}{5} \\cdot \\frac{5}{13} + \\frac{4}{5} \\cdot \\frac{12}{13} = \\frac{15}{65} + \\frac{48}{65} = \\frac{63}{65}$",
      },
    },
    {
      id: "trig-ozdeslik-04-iki-kat-aci",
      ad: "İki kat açı formülleri ($\\sin 2x$ ve $\\cos 2x$'in üç formu)",
      aciklama:
        "$\\sin x$ veya $\\cos x$ verilir; $\\sin 2x = 2\\sin x \\cos x$ ya da $\\cos 2x$ istenir. $\\cos 2x$'in üç formu ($\\cos^2 x - \\sin^2 x$, $2\\cos^2 x - 1$, $1 - 2\\sin^2 x$) arasından soruya uyanı seçmek işin özüdür.",
      yontem: [
        "Eksik değeri Pisagor'la bul (bölge/dar açı bilgisine göre işaret seç).",
        "$\\sin 2x = 2\\sin x \\cdot \\cos x$; $\\cos 2x$ için verilene uyan formu seç: yalnız $\\sin$ verilmişse $1 - 2\\sin^2 x$, yalnız $\\cos$ verilmişse $2\\cos^2 x - 1$.",
        "Değerleri koy, sadeleştir.",
      ],
      celdiriciler: [
        { hata: "$\\sin 2x = 2\\sin x$ sanmak ($\\cos$ çarpanını unutmak)", uretir: "$\\sin x = \\frac{3}{5}$ için $\\frac{6}{5}$ — $1$'den büyük, imkânsız değer" },
        { hata: "$\\cos 2x = \\sin^2 x - \\cos^2 x$ (ters sıra) yazmak", uretir: "Doğru cevabın işaretçe tersi: $\\frac{7}{25}$ yerine $-\\frac{7}{25}$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "$x$ dar açı ve $\\sin x = \\frac{3}{5}$ ise $\\sin 2x$ kaçtır?",
        cevap: "$\\cos x = \\frac{4}{5}$; $\\sin 2x = 2 \\cdot \\frac{3}{5} \\cdot \\frac{4}{5} = \\frac{24}{25}$",
      },
    },
    {
      id: "trig-ozdeslik-05-kare-alma",
      ad: "$\\sin x \\pm \\cos x$ verilip $\\sin x \\cdot \\cos x$ (veya $\\sin 2x$) isteme — kare alma",
      aciklama:
        "$\\sin x + \\cos x$ ya da $\\sin x - \\cos x$'in değeri verilir; $\\sin x \\cdot \\cos x$ veya $\\sin 2x$ istenir. Refleks: iki tarafın karesini al, $\\sin^2 x + \\cos^2 x = 1$'i kullan.",
      yontem: [
        "Verilen eşitliğin iki tarafının karesini al.",
        "Açılımda $\\sin^2 x + \\cos^2 x = 1$ yaz: $(\\sin x \\pm \\cos x)^2 = 1 \\pm 2\\sin x \\cdot \\cos x$.",
        "$2\\sin x \\cdot \\cos x$'i çöz; $\\sin 2x$ istenirse bu zaten $\\sin 2x$'tir.",
      ],
      celdiriciler: [
        { hata: "$\\sin x - \\cos x$'in karesinde çift çarpımın işaretini $+$ almak", uretir: "$\\frac{3}{8}$ yerine $-\\frac{3}{8}$" },
        { hata: "Açılımda $\\sin^2 x + \\cos^2 x = 1$'i yazmayı unutmak", uretir: "$2\\sin x \\cos x = \\frac{1}{4} \\Rightarrow \\frac{1}{8}$ gibi ölçeği kaymış değer" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "$\\sin x - \\cos x = \\frac{1}{2}$ ise $\\sin x \\cdot \\cos x$ kaçtır?",
        cevap: "Kare al: $1 - 2\\sin x \\cos x = \\frac{1}{4} \\Rightarrow 2\\sin x \\cos x = \\frac{3}{4} \\Rightarrow \\sin x \\cos x = \\frac{3}{8}$",
      },
    },
    {
      id: "trig-ozdeslik-06-yarim-aci-sadelestirme",
      ad: "İki kat açıyla kesirli ifade sadeleştirme ($1 \\pm \\cos 2x$ kalıbı)",
      aciklama:
        "$\\frac{1 - \\cos 2x}{\\sin 2x}$, $\\frac{\\sin 2x}{1 + \\cos 2x}$ gibi kesirler; $1 - \\cos 2x = 2\\sin^2 x$ ve $1 + \\cos 2x = 2\\cos^2 x$ kalıplarıyla $\\tan x$/$\\cot x$'e iner. Kalıbı görmeyen öğrenci soruda boğulur.",
      yontem: [
        "$1 - \\cos 2x = 2\\sin^2 x$, $1 + \\cos 2x = 2\\cos^2 x$, $\\sin 2x = 2\\sin x \\cos x$ dönüşümlerini uygula.",
        "$2$'ler ve ortak çarpanlar sadeleşir; geriye $\\tan x$ ya da $\\cot x$ kalır.",
        "Sayısal değer istenirse verilen açıyı/oranı en son koy.",
      ],
      celdiriciler: [
        { hata: "$1 - \\cos 2x = 2\\cos^2 x$ sanmak (kalıpları takas etmek)", uretir: "$\\tan x$ yerine $\\cot x$" },
        { hata: "$1 - \\cos 2x$'te $\\cos 2x = 1 - 2\\sin^2 x$ yerine $\\cos^2 x - \\sin^2 x$ koyup açılımı yarım bırakmak", uretir: "Sadeleşmeyen karmaşık kesir; şıklarda 'hiçbiri'ye kaçış" },
      ],
      zorluk: "Zor",
      sikCikar: true,
      kombinasyon: ["trigonometrik-denklemler-ayt"],
      ornek: {
        soru: "$\\frac{1 - \\cos 2x}{\\sin 2x}$ ifadesinin en sade hali nedir?",
        cevap: "$\\frac{2\\sin^2 x}{2\\sin x \\cos x} = \\frac{\\sin x}{\\cos x} = \\tan x$",
      },
    },
    {
      id: "trig-ozdeslik-07-carpim-toplam",
      ad: "Toplam↔çarpım dönüşümleri ($\\sin A \\pm \\sin B$, $\\cos A \\pm \\cos B$)",
      aciklama:
        "$\\sin 75^\\circ + \\sin 15^\\circ$ gibi toplamı çarpıma çevirip özel açılardan değer hesaplatma. Formül ezberi değil, $\\frac{A + B}{2}$ ve $\\frac{A - B}{2}$ kurgusu ölçülür.",
      yontem: [
        "Dönüşümü yaz: $\\sin A + \\sin B = 2\\sin\\frac{A + B}{2} \\cdot \\cos\\frac{A - B}{2}$; $\\cos A + \\cos B = 2\\cos\\frac{A + B}{2} \\cdot \\cos\\frac{A - B}{2}$.",
        "Yarı toplam ve yarı farkı hesapla — çoğunlukla $45^\\circ$, $30^\\circ$ gibi özel açı çıkar.",
        "Özel açı değerlerini koyup çarp.",
      ],
      celdiriciler: [
        { hata: "$\\sin A + \\sin B = \\sin(A + B)$ sanmak", uretir: "$\\sin 75^\\circ + \\sin 15^\\circ$ için $\\sin 90^\\circ = 1$" },
        { hata: "$\\cos A - \\cos B$ dönüşümündeki eksi işaretini ($-2\\sin \\cdot \\sin$) unutmak", uretir: "Doğru cevabın işaretçe tersi" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      ornek: {
        soru: "$\\sin 75^\\circ + \\sin 15^\\circ$ kaçtır?",
        cevap: "$2\\sin 45^\\circ \\cdot \\cos 30^\\circ = 2 \\cdot \\frac{\\sqrt{2}}{2} \\cdot \\frac{\\sqrt{3}}{2} = \\frac{\\sqrt{6}}{2}$",
      },
    },
    {
      id: "trig-ozdeslik-08-dorduncu-kuvvet-sadelestirme",
      ad: "Dördüncü kuvvetli ifadeyi sadeleştirme ($\\sin^4 + \\cos^4$ ve $\\sin^2 2x$)",
      aciklama:
        "Pay ya da paydada $\\sin^4 x$, $\\cos^4 x$ ve $\\sin^2(2x)$ birlikte bulunur. Anahtar özdeşlik: $\\sin^4 x + \\cos^4 x = 1 - 2\\sin^2 x \\cdot \\cos^2 x = 1 - \\frac{1}{2}\\sin^2(2x)$. Bu yüzden $\\sin^4 x + \\cos^4 x + \\frac{1}{2}\\sin^2(2x) = 1$'dir. Farklar ise iki kare farkıyla $\\cos(2x)$'e iner: $\\cos^4 x - \\sin^4 x = \\cos(2x)$.",
      yontem: [
        "$\\sin^2(2x) = 4\\sin^2 x \\cdot \\cos^2 x$ yaz.",
        "Dördüncü kuvvetlerin toplamını tam kareye tamamla: $(\\sin^2 x + \\cos^2 x)^2$.",
        "Farkları iki kare farkıyla aç.",
        "Kalan ifadeyi iki kat açı formülleriyle tek fonksiyona indir.",
      ],
      celdiriciler: [
        { hata: "$\\sin^4 x + \\cos^4 x = 1$ sanmak", uretir: "Sadeleşmeyen bir pay" },
        { hata: "Paydadaki $6\\sin x \\cdot \\cos x$'i $\\sin(2x)$ saymak ($3$ çarpanını unutmak)", uretir: "$3\\operatorname{cosec}(2x)$" },
        { hata: "$\\frac{1}{\\sin(2x)}$ ifadesini $\\sec(2x)$ diye adlandırmak", uretir: "$\\sec(2x)$" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "$\\frac{3\\sin^4 x + 3\\cos^4 x + \\frac{3}{2}\\sin^2(2x)}{6\\sin x \\cdot \\cos x}$ ifadesinin sadeleştirilmiş biçimi aşağıdakilerden hangisidir? A) $\\sin(2x)$  B) $\\cos(2x)$  C) $\\sec(2x)$  D) $\\operatorname{cosec}(2x)$  E) $\\tan(2x)$",
        cevap: "$\\frac{3}{2}\\sin^2(2x) = 6\\sin^2 x \\cdot \\cos^2 x \\Rightarrow$ pay $= 3(\\sin^4 x + 2\\sin^2 x \\cdot \\cos^2 x + \\cos^4 x) = 3(\\sin^2 x + \\cos^2 x)^2 = 3$. Payda $3\\sin(2x) \\Rightarrow \\frac{1}{\\sin(2x)} = \\operatorname{cosec}(2x) \\Rightarrow$ cevap D",
      },
    },
    {
      id: "trig-ozdeslik-09-carpimlardan-toplam-aci",
      ad: "$\\cos x \\cdot \\cos y$ ve $\\sin x \\cdot \\sin y$ verilince $\\sin(x + y)$",
      aciklama:
        "İki çarpım verilir: $\\cos x \\cdot \\cos y$ ve $\\sin x \\cdot \\sin y$. İstenen $\\sin x \\cdot \\cos y + \\cos x \\cdot \\sin y$, yani $\\sin(x + y)$'dir; ama verilenlerden doğrudan çıkmaz. Çarpımların farkı $\\cos(x + y)$'yi verir; açıların aralığı bilindiği için $\\sin(x + y)$ Pisagor özdeşliğiyle bulunur.",
      yontem: [
        "İsteneni tanı: $\\sin x \\cdot \\cos y + \\cos x \\cdot \\sin y = \\sin(x + y)$.",
        "$\\cos(x + y) = \\cos x \\cdot \\cos y - \\sin x \\cdot \\sin y$ hesapla.",
        "$x$ ve $y$ dar açı olduğundan $x + y$, $0$ ile $\\pi$ arasındadır: $\\sin(x + y)$ pozitiftir.",
        "$\\sin^2(x + y) = 1 - \\cos^2(x + y)$'den sonucu bul.",
      ],
      celdiriciler: [
        { hata: "Çarpımları toplayıp $\\cos(x - y)$'yi cevap vermek", uretir: "$\\frac{11}{13}$" },
        { hata: "$\\cos(x + y)$'yi cevap diye vermek", uretir: "$\\frac{5}{13}$" },
        { hata: "Yalnızca $\\cos x \\cdot \\cos y$ değerini yazmak", uretir: "$\\frac{8}{13}$" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "$x$ ve $y$ dar açılar olmak üzere $\\cos x \\cdot \\cos y = \\frac{8}{13}$ ve $\\sin x \\cdot \\sin y = \\frac{3}{13}$ olduğu biliniyor. Buna göre $\\sin x \\cdot \\cos y + \\cos x \\cdot \\sin y$ değeri kaçtır? A) $\\frac{5}{13}$  B) $\\frac{8}{13}$  C) $\\frac{11}{13}$  D) $\\frac{12}{13}$  E) $1$",
        cevap: "$\\cos(x + y) = \\frac{8}{13} - \\frac{3}{13} = \\frac{5}{13}$. $0 < x + y < \\pi \\Rightarrow \\sin(x + y) > 0 \\Rightarrow \\sin(x + y) = \\frac{12}{13} \\Rightarrow$ cevap D",
      },
    },
  ],
};

export default kb;
