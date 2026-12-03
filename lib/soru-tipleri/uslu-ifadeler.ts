import type { TopicSoruTipleri } from "./types";

// Üslü İfadeler (TYT · Üslü-Köklü kümesi, ~2 soru/yıl). Teacher's catalogue of
// how ÖSYM asks this topic. Ordered easy→hard. Every örnek is hand-verified;
// celdiriciler map each classic wrong answer to the exact mistake behind it.
const kb: TopicSoruTipleri = {
  slug: "uslu-ifadeler",
  durum: "verified", // → "verified" after teacher sign-off
  tipler: [
    {
      id: "uslu-ifadeler-01-us-kurallari",
      ad: "Üs kuralları (çarpma-bölme-üssün üssü karışık)",
      aciklama:
        "Farklı görünen tabanları ($4, 8, 9, 27, \\ldots$) ortak tabana çevirip üsleri toplama/çıkarma ile sadeleştirme. Konunun ısınma sorusu; çoğu zaman tek kesirli ifade olarak gelir.",
      yontem: [
        "Tüm sayıları ortak asal tabana çevir: $4 = 2^2$, $8 = 2^3$, $9 = 3^2$, $27 = 3^3$.",
        "Üssün üssünde üsler ÇARPILIR: $(a^m)^n = a^{mn}$.",
        "Aynı tabanlı çarpmada üsler toplanır, bölmede çıkarılır: $a^m \\cdot a^n = a^{m+n}$, $\\frac{a^m}{a^n} = a^{m-n}$.",
        "Tek tabana inen ifadeyi hesapla.",
      ],
      celdiriciler: [
        { hata: "Çarpmada üsleri toplamak yerine çarpmak ($3^4 \\cdot 3^4 = 3^{16}$ yazmak)", uretir: "$\\frac{3^{16}}{3^6} = 3^{10}$ gibi aşırı büyük değer" },
        { hata: "Üssün üssünde üsleri çarpmak yerine toplamak ($9^2 = 3^{2+2} = 3^4$ tesadüfen doğru ama $27^2 = 3^5$ yazmak)", uretir: "$3^{4+4-5} = 3^3 = 27$" },
        { hata: "Bölmede üsleri çıkarmak yerine bölmek", uretir: "Kesirli üs, şıklarda olmayan değer" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: { soru: "$\\frac{3^4 \\cdot 9^2}{27^2}$ işleminin sonucu kaçtır?", cevap: "$9^2 = 3^4$, $27^2 = 3^6 \\Rightarrow 3^{4+4-6} = 3^2 = 9$" },
    },
    {
      id: "uslu-ifadeler-02-negatif-us",
      ad: "Negatif üs (ters çevirme)",
      aciklama:
        "$a^{-n} = \\frac{1}{a^n}$ ve kesirli tabanda pay-payda takası: $\\left(\\frac{a}{b}\\right)^{-n} = \\left(\\frac{b}{a}\\right)^n$. Genelde iki üç negatif üslü terimin toplamı sorulur.",
      yontem: [
        "Negatif üs sayıyı NEGATİF yapmaz; çarpmaya göre tersini alır: $a^{-n} = \\frac{1}{a^n}$.",
        "Kesirli tabanda pay ile paydayı değiştir, üssü pozitife çevir: $\\left(\\frac{a}{b}\\right)^{-n} = \\left(\\frac{b}{a}\\right)^n$.",
        "Her terimi ayrı hesapla, sonra payda eşitleyerek topla.",
      ],
      celdiriciler: [
        { hata: "$2^{-3} = -8$ sanmak (negatif üsü işaret sanmak)", uretir: "$-8 + 4 = -4$" },
        { hata: "$\\left(\\frac{1}{2}\\right)^{-2}$ ifadesinde ters çevirmeyi unutup $\\left(\\frac{1}{2}\\right)^2$ hesaplamak", uretir: "$\\frac{1}{8} + \\frac{1}{4} = \\frac{3}{8}$" },
        { hata: "$a^0 = 0$ sanmak (sıfır üs sorularda araya karışınca)", uretir: "Doğru cevaptan 1 eksik değer" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      kombinasyon: ["rasyonel-sayilar"],
      ornek: { soru: "$2^{-3} + \\left(\\frac{1}{2}\\right)^{-2}$ işleminin sonucu kaçtır?", cevap: "$\\frac{1}{8} + 2^2 = \\frac{1}{8} + 4 = \\frac{33}{8}$" },
    },
    {
      id: "uslu-ifadeler-03-parantez-isaret",
      ad: "Parantez–işaret tuzağı ($(-2)^4$ ile $-2^4$ farkı)",
      aciklama:
        "Negatif tabanın çift/tek kuvveti ile parantezsiz $-a^n$ yazımının karıştırılması üzerine kurulu işlem sorusu. ÖSYM bu ayrımı doğrudan işleme gömerek sorar.",
      yontem: [
        "Parantez VARSA üs eksiye de işler: $(-2)^4 = +16$, $(-2)^3 = -8$ (çift üs pozitif, tek üs negatif).",
        "Parantez YOKSA eksi üssün dışında kalır: $-2^4 = -(2^4) = -16$; sonuç her zaman negatif.",
        "Her terimi işaretiyle ayrı hesapla, en sonda topla; işaretleri iki kez kontrol et.",
      ],
      celdiriciler: [
        { hata: "$(-2)^4$'ü $-16$ sanmak (çift üs kuralını atlamak)", uretir: "$-16 + 8 - 1 = -9$" },
        { hata: "$-(-2^3)$ çift eksisini tek eksiye indirmek", uretir: "$16 - 8 - 1 = 7$" },
        { hata: "$(-1)^5 = +1$ sanmak", uretir: "$16 + 8 + 1 = 25$" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: { soru: "$(-2)^4 - (-2^3) + (-1)^5$ işleminin sonucu kaçtır?", cevap: "$16 - (-8) + (-1) = 16 + 8 - 1 = 23$" },
    },
    {
      id: "uslu-ifadeler-04-toplam-ortak-carpan",
      ad: "Üslü toplamda ortak çarpan ($2^n + 2^n = 2^{n+1}$)",
      aciklama:
        "Aynı üslü terimlerin toplamını tek üslü ifadeye indirme. Öğrencinin 'toplamada üsler toplanır' yanılgısını hedefler; TYT'de hem doğrudan hem denklem içinde gelir.",
      yontem: [
        "Eşit terimlerin toplamı çarpmadır: $a^n + a^n + \\ldots$ ($k$ tane) $= k \\cdot a^n$.",
        "$k$ sayısını da aynı tabanda yaz ($4 = 2^2$ gibi) ve üsleri topla.",
        "Kısayol: $2^n + 2^n = 2^{n+1}$, $3^n + 3^n + 3^n = 3^{n+1}$.",
      ],
      celdiriciler: [
        { hata: "Toplamada üsleri toplamak ($2^4 + 2^4 + 2^4 + 2^4 = 2^{16}$ sanmak)", uretir: "$2^{16} = 65536$" },
        { hata: "Tabanları toplamak ($8^4$ yazmak)", uretir: "$8^4 = 4096$" },
        { hata: "$4 \\cdot 2^4$'te 4'ü taban sanıp $4^5$ gibi birleştirmek", uretir: "1024" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      kombinasyon: ["uslu-denklemler"],
      ornek: { soru: "$2^4 + 2^4 + 2^4 + 2^4$ toplamı kaçtır?", cevap: "$4 \\cdot 2^4 = 2^2 \\cdot 2^4 = 2^6 = 64$" },
    },
    {
      id: "uslu-ifadeler-05-bilimsel-gosterim",
      ad: "10'un kuvvetleri ve bilimsel gösterim",
      aciklama:
        "$a \\cdot 10^n$ biçimindeki sayılarla çarpma/bölme/oran. ÖSYM bunu genelde günlük bağlama (uzaklık, veri boyutu, nüfus) gömer; katsayılar ve 10'un kuvvetleri ayrı ayrı işlenir.",
      yontem: [
        "Katsayıları kendi arasında, 10'un kuvvetlerini kendi arasında işle.",
        "Çarpmada üsler toplanır: $10^m \\cdot 10^n = 10^{m+n}$; bölmede çıkarılır.",
        "Sonucu bilimsel gösterime döndür: katsayı 1 ile 10 arasında olmalı ($0{,}3 \\cdot 10^3 = 3 \\cdot 10^2$ gibi).",
      ],
      celdiriciler: [
        { hata: "10'un kuvvetlerinde üsleri çarpmak ($10^{-3} \\cdot 10^5 = 10^{-15}$ yazmak)", uretir: "$6 \\cdot 10^{-15}$" },
        { hata: "Negatif üsle toplarken işaret hatası ($-3 + 5$ yerine $-3 - 5$)", uretir: "$6 \\cdot 10^{-8}$" },
        { hata: "Katsayı çarpımını unutup yalnız 10'un kuvvetini yazmak", uretir: "$10^2 = 100$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: { soru: "$(2 \\cdot 10^{-3}) \\cdot (3 \\cdot 10^5)$ işleminin sonucu kaçtır?", cevap: "$6 \\cdot 10^{-3+5} = 6 \\cdot 10^2 = 600$" },
    },
    {
      id: "uslu-ifadeler-06-a-cinsinden-yazma",
      ad: "Verilen üslü ifade cinsinden yazma ($a = 2^x$ tipi)",
      aciklama:
        "$a = 2^x$ (veya $3^n = 5$ gibi bir değer) verilir; başka bir üslü ifadenin $a$ cinsinden karşılığı istenir. Üs ayrıştırma refleksi ölçülür: $a^{m+n} = a^m \\cdot a^n$.",
      yontem: [
        "İstenen ifadeyi verilen tabana çevir: $8^x = (2^3)^x = (2^x)^3$.",
        "Üsteki toplamı çarpıma ayır: $2^{x+k} = 2^k \\cdot 2^x$.",
        "Her $2^x$ bloğu yerine $a$ koy; sayısal çarpanları önde topla.",
      ],
      celdiriciler: [
        { hata: "$8^{x+1}$'de üssü tabana dağıtmayıp $8a$ yazmak", uretir: "$8a$ ($a^3$ yerine $a$ kalır)" },
        { hata: "Sabiti unutmak: $8^{x+1} = 8^x \\cdot 8$'deki 8 çarpanını atlamak", uretir: "$a^3$" },
        { hata: "$(2^x)^3$'ü $2^{x+3}$ sanmak (üssün üssünde toplamak)", uretir: "$8a$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      kombinasyon: ["uslu-denklemler"],
      ornek: { soru: "$a = 2^x$ olduğuna göre $8^{x+1}$ ifadesinin $a$ cinsinden değeri nedir?", cevap: "$8^{x+1} = 8^x \\cdot 8 = (2^x)^3 \\cdot 8 = 8a^3$" },
    },
    {
      id: "uslu-ifadeler-08-sabit-oran-eksik-terim",
      ad: "Sabit oranla büyüyen niceliklerde eksik değer (10'un kuvvetleriyle)",
      aciklama:
        "Art arda gelen değerlerin oranı sabittir; bir tabloda ya da listede aralarında boşluk olan iki değer 10'un kuvvetleriyle verilir ve eksik değerlerden biri istenir. Verilen iki değer arasında kaç adım olduğu sayılır, oranın o kadarıncı kuvveti bulunur, kök alınarak tek adımın oranına inilir. Günlük hayat bağlamıyla (işlemci hızı, kapasite, nüfus) sorulur.",
      yontem: [
        "Sabit orana $r$ de; verilen iki değer arasındaki adım sayısını say (2. ve 4. değer arasında 2 adım).",
        "Büyük değeri küçüğe böl: sonuç $r$'nin adım sayısı kadar kuvvetidir ($r^2$).",
        "Kök al: katsayının kökünü ayrı, 10'un üssünün yarısını ayrı bul ($\\sqrt{25 \\cdot 10^4} = 5 \\cdot 10^2$).",
        "İstenen değer geride ise $r$'ye böl, ileride ise $r$ ile çarp.",
      ],
      celdiriciler: [
        { hata: "Katsayıyı atlayıp oranı yalnızca 10'un kuvvetinden bulmak ($r = 100$)", uretir: "$10^5$" },
        { hata: "Kök alırken katsayının kökünü almayı unutmak ($r = 25 \\cdot 10^2$)", uretir: "$4 \\cdot 10^3$" },
        { hata: "Kök almadan $r^2$ ile bölmek (tek adım saymak)", uretir: "40" },
        { hata: "Yönü karıştırıp bir sonraki değeri hesaplamak ($r$ ile çarpmak)", uretir: "$5 \\cdot 10^9$" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      kombinasyon: ["oran-oranti-tyt"],
      ornek: {
        soru: "Bir depolama aygıtının art arda üretilen dört modelinde, 1. modelden sonraki her modelin kapasitesinin bir önceki modelin kapasitesine oranı aynıdır. 2. modelin kapasitesi $10^7$ bayt, 4. modelin kapasitesi $25 \\cdot 10^{11}$ bayttır. Buna göre 1. modelin kapasitesi kaç bayttır? A) 40  B) $4 \\cdot 10^3$  C) $2 \\cdot 10^4$  D) $10^5$  E) $5 \\cdot 10^9$",
        cevap: "İki adım: $r^2 = \\frac{25 \\cdot 10^{11}}{10^7} = 25 \\cdot 10^4 \\Rightarrow r = 5 \\cdot 10^2 = 500$. 1. model $= \\frac{10^7}{500} = 2 \\cdot 10^4 \\Rightarrow$ cevap C",
      },
    },
    {
      id: "uslu-ifadeler-07-buyukluk-karsilastirma",
      ad: "Üslü büyüklük karşılaştırma (üsleri veya tabanları eşitleme)",
      aciklama:
        "$2^{40}$, $3^{30}$, $5^{20}$ gibi hem tabanı hem üssü farklı sayıların sıralanması. Üslerin OBEB'i ortak üs olarak dışarı alınır; kalan tabanlar karşılaştırılır.",
      yontem: [
        "Üslerin ortak bölenini bul (40, 30, 20 için 10) ve her sayıyı $(\\text{taban}^k)^{10}$ biçiminde yaz.",
        "$2^{40} = (2^4)^{10} = 16^{10}$, $3^{30} = (3^3)^{10} = 27^{10}$, $5^{20} = (5^2)^{10} = 25^{10}$.",
        "Üsler eşitlenince yalnız yeni tabanları sırala: $16 < 25 < 27$.",
      ],
      celdiriciler: [
        { hata: "Yalnız tabana bakmak (en büyük taban en büyük sayı sanmak)", uretir: "$5^{20}$ en büyük — yanlış sıralama" },
        { hata: "Yalnız üsse bakmak (en büyük üs en büyük sayı sanmak)", uretir: "$2^{40}$ en büyük — yanlış sıralama" },
        { hata: "$(2^4)^{10}$ dönüşümünde üsleri toplamak ($2^{14}$ yazmak)", uretir: "Karşılaştırılamayan karışık ifadeler" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      ornek: { soru: "$a = 2^{40}$, $b = 3^{30}$, $c = 5^{20}$ sayılarını küçükten büyüğe sıralayınız.", cevap: "$a = 16^{10}$, $b = 27^{10}$, $c = 25^{10} \\Rightarrow a < c < b$" },
    },
  ],
};

export default kb;
