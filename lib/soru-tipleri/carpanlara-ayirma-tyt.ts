import type { TopicSoruTipleri } from "./types";

// Çarpanlara Ayırma (TYT · Cebir). Teacher's catalogue of how ÖSYM asks this
// topic. Ordered easy→hard. Every örnek is hand-verified; celdiriciler map each
// classic wrong answer to the exact mistake that produces it.
const kb: TopicSoruTipleri = {
  slug: "carpanlara-ayirma-tyt",
  durum: "verified", // → "verified" after teacher sign-off
  tipler: [
    {
      id: "carpanlara-ayirma-01-ortak-carpan",
      ad: "Ortak çarpan parantezine alma",
      aciklama:
        "Terimlerin hepsinde ortak olan sayı/harf dışarı alınır. Sayısal biçimi ($a \\cdot b + a \\cdot c$ hızlı hesabı) TYT'nin ısınma sorusudur.",
      yontem: [
        "Her terimde ortak olan en büyük çarpanı belirle (katsayıların OBEB'i ve ortak harflerin en küçük üssü).",
        "Ortak çarpanı dışarı al, parantez içine kalanları yaz: $a \\cdot b + a \\cdot c = a(b + c)$.",
        "Sayısal soruda parantez içini önce topla, sonra çarp — asla tek tek büyük çarpım yapma.",
      ],
      celdiriciler: [
        { hata: "Ortak çarpanı dışarı alınca içeride 1 kalan terimi yazmamak (ör. $3x^2+3x = 3x(x)$ sanmak)", uretir: "Bir terimi eksik parantez, yanlış değer" },
        { hata: "Sayısal soruda dağıtmadan tek tek uzun çarpma yapıp işlem hatası", uretir: "Doğru cevaba yakın ama kaymış bir sayı" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: { soru: "$17 \\cdot 23 + 17 \\cdot 77$ işleminin sonucu kaçtır?", cevap: "$17(23+77) = 17 \\cdot 100 = 1700$" },
    },
    {
      id: "carpanlara-ayirma-02-iki-kare-farki",
      ad: "İki kare farkı $a^2-b^2$ (sayısal hızlı hesap)",
      aciklama:
        "$51^2-49^2$ tipi: büyük kareleri açmadan $(a-b)(a+b)$ ile saniyeler içinde hesaplatır. TYT'nin klasik zaman kazandıran sorusu.",
      yontem: [
        "$a^2-b^2 = (a-b)(a+b)$ özdeşliğini tanı — iki KARENİN FARKI olmalı.",
        "$a-b$ ve $a+b$ değerlerini ayrı ayrı hesapla.",
        "Çarp; genelde çarpanlardan biri 1, 2 veya 10'un katı çıkar.",
      ],
      celdiriciler: [
        { hata: "$a^2-b^2 = (a-b)^2$ sanmak", uretir: "$51^2-49^2$ için $2^2 = 4$ gibi çok küçük bir değer" },
        { hata: "$a^2+b^2$ toplamını da çarpanlara ayırmaya çalışmak", uretir: "Reel çarpanı olmayan ifadeye zorla $(a+b)(a-b)$ yazıp yanlış sonuç" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: { soru: "$51^2 - 49^2$ işleminin sonucu kaçtır?", cevap: "$(51-49)(51+49) = 2 \\cdot 100 = 200$" },
    },
    {
      id: "carpanlara-ayirma-03-tam-kare",
      ad: "Tam kare özdeşlikleri $(a \\pm b)^2$ — verilenden isteneni üretme",
      aciklama:
        "$a+b$ ve $a \\cdot b$ verilir; $a^2+b^2$ (veya $(a-b)^2$) istenir. Özdeşliği ters yönde, 'istenen $=$ bilinen$^2 \\mp 2ab$' biçiminde kullandırır.",
      yontem: [
        "$(a+b)^2 = a^2 + 2ab + b^2$ özdeşliğini yaz.",
        "İsteneni yalnız bırak: $a^2 + b^2 = (a+b)^2 - 2ab$.",
        "$(a-b)^2$ istenirse: $(a-b)^2 = (a+b)^2 - 4ab$ kestirmesini kullan.",
        "Verilenleri yerine koy, işaretlere dikkat ederek hesapla.",
      ],
      celdiriciler: [
        { hata: "$a^2+b^2 = (a+b)^2$ sanmak ($2ab$ terimini unutmak)", uretir: "Doğru cevaptan $2ab$ kadar büyük değer" },
        { hata: "$-2ab$ yerine $-ab$ çıkarmak", uretir: "Doğru cevaptan $ab$ kadar büyük değer" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: { soru: "$x + y = 6$ ve $x \\cdot y = 4$ olduğuna göre $x^2 + y^2$ kaçtır?", cevap: "$x^2+y^2 = (x+y)^2 - 2xy = 36 - 8 = 28$" },
    },
    {
      id: "carpanlara-ayirma-04-uc-terimli",
      ad: "Üç terimli çarpanlara ayırma $x^2+bx+c$",
      aciklama:
        "Çarpımı $c$, toplamı $b$ olan iki sayı aranır. 'Çarpanlarından biri hangisidir?' veya çarpan verilip diğeri istenerek sorulur.",
      yontem: [
        "Çarpımı $c$, toplamı $b$ olan iki sayı bul ($m$ ve $n$).",
        "$x^2 + bx + c = (x+m)(x+n)$ yaz.",
        "İşaret kuralı: $c$ pozitifse iki sayı aynı işaretli (işareti $b$ belirler); $c$ negatifse zıt işaretli.",
      ],
      celdiriciler: [
        { hata: "Çarpımı $c$ olan sayıları bulup toplam koşulunu kontrol etmemek", uretir: "$x^2-5x+6$ için $(x-1)(x-6)$ gibi yanlış çarpan çifti" },
        { hata: "İşaretleri ters dağıtmak: $(x+2)(x+3)$ yazmak", uretir: "Orta terimi $+5x$ olan yanlış açılım, çeldirici şık $x+2$ yerine $x-2$'nin işaret tersi" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      kombinasyon: ["birinci-derece-denklem-tyt"],
      ornek: { soru: "$x^2 - 5x + 6$ ifadesinin çarpanlarından biri aşağıdakilerden hangisidir?", cevap: "Çarpımı 6, toplamı $-5$ olan sayılar $-2$ ve $-3 \\Rightarrow (x-2)(x-3)$; çarpanlardan biri $x-2$" },
    },
    {
      id: "carpanlara-ayirma-05-gruplandirma",
      ad: "Gruplandırma yöntemi (dört terimli ifade)",
      aciklama:
        "$xy + ax + by + ab$ tipindeki dört terimli ifade ikişerli gruplanıp ortak parantez çıkarılır. Genelde 'çarpanlardan biri' veya değer sorusu olarak gelir.",
      yontem: [
        "Terimleri ortak çarpan çıkacak biçimde ikişerli grupla.",
        "Her gruptan ortak çarpanı al; iki grupta AYNI parantez kalmalı.",
        "Ortak parantezi dışarı al: $x(y+2) + 3(y+2) = (y+2)(x+3)$.",
        "Aynı parantez çıkmıyorsa gruplamayı değiştir.",
      ],
      celdiriciler: [
        { hata: "İkinci gruptan eksi ortak çarpan alırken içerideki işaretleri değiştirmemek", uretir: "Parantezler uyuşmaz; öğrenci yine de zorla çarpar, işaretçe bozuk çarpan" },
        { hata: "Parantezleri toplayıp $(x + y + 5)$ tek çarpan sanmak", uretir: "Çarpım yerine toplam yazılmış ilgisiz ifade" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: { soru: "$xy + 2x + 3y + 6$ ifadesinin çarpanlara ayrılmış biçimi nedir?", cevap: "$x(y+2) + 3(y+2) = (x+3)(y+2)$" },
    },
    {
      id: "carpanlara-ayirma-06-kup-fark-toplam",
      ad: "Küp farkı ve toplamı $a^3 \\pm b^3$",
      aciklama:
        "$a-b$ (veya $a+b$) ile $ab$ verilir, $a^3-b^3$ (veya $a^3+b^3$) istenir. $a^2 \\pm ab+b^2$ parçası tam kare özdeşliğiyle üretilir; iki özdeşlik zincirlenir.",
      yontem: [
        "$a^3 - b^3 = (a-b)(a^2 + ab + b^2)$ ve $a^3 + b^3 = (a+b)(a^2 - ab + b^2)$ formüllerini yaz.",
        "$a^2 + b^2$ değerini tam kareden üret: $a^2 + b^2 = (a-b)^2 + 2ab$.",
        "Parça değerleri formüle yerleştirip çarp.",
      ],
      celdiriciler: [
        { hata: "Orta terimin işaretini karıştırmak: $a^3-b^3 = (a-b)(a^2-ab+b^2)$ yazmak", uretir: "Doğru cevaptan $2ab(a-b)$ kadar küçük değer (örnekte $3 \\cdot 13 = 39$)" },
        { hata: "$a^3-b^3 = (a-b)^3$ sanmak", uretir: "Örnekte $3^3 = 27$ gibi bariz küçük değer" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      ornek: { soru: "$a - b = 3$ ve $a \\cdot b = 4$ olduğuna göre $a^3 - b^3$ kaçtır?", cevap: "$a^2+b^2 = 3^2 + 2 \\cdot 4 = 17 \\Rightarrow a^3-b^3 = (a-b)(a^2+ab+b^2) = 3(17+4) = 63$" },
    },
    {
      id: "carpanlara-ayirma-07-kesir-sadelestirme",
      ad: "Cebirsel kesir sadeleştirme",
      aciklama:
        "Pay ve payda ayrı ayrı çarpanlara ayrılıp ortak çarpan sadeleştirilir; sonra bir değer sorulur. Birden çok ayırma tekniği aynı soruda birleşir.",
      yontem: [
        "Payı ve paydayı ayrı ayrı çarpanlara ayır (iki kare farkı, üç terimli, ortak çarpan...).",
        "Ortak çarpanı sadeleştir — sadeleşen çarpanın sıfır olmadığı koşulunu ($x \\ne \\ldots$) unutma.",
        "Sade biçimde verilen değeri yerine koy.",
      ],
      celdiriciler: [
        { hata: "Sadeleştirmeden değeri doğrudan koyup $0/0$ belirsizliğine düşmek veya uzun işlemde hata yapmak", uretir: "Tanımsız sonuç ya da işlem hatasından gelen kaymış değer" },
        { hata: "Kesirde terim sadeleştirmek (çarpan yerine $x^2$'leri birbirine bölmek)", uretir: "Payın ve paydanın parçalarını ayrı ayrı sadeleyen tamamen yanlış ifade" },
      ],
      zorluk: "Zor",
      sikCikar: true,
      kombinasyon: ["mutlak-deger-tyt", "birinci-derece-denklem-tyt"],
      ornek: { soru: "$x \\ne -3$ ve $x \\ne 2$ için $\\frac{x^2-9}{x^2+x-6}$ ifadesinin $x = 4$ için değeri kaçtır?", cevap: "$\\frac{(x-3)(x+3)}{(x+3)(x-2)} = \\frac{x-3}{x-2}$; $x=4 \\Rightarrow \\frac{1}{2}$" },
    },
  ],
};

export default kb;
