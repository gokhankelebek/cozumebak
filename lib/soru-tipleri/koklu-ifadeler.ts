import type { TopicSoruTipleri } from "./types";

// Köklü İfadeler (TYT · Üslü-Köklü kümesi; köklü sorusu son 8 yılın 8'inde de
// çıktı — her yıl 1 soru). Teacher's catalogue of how ÖSYM asks this topic.
// Ordered easy→hard. Every örnek is hand-verified; celdiriciler map each
// classic wrong answer to the exact mistake behind it.
const kb: TopicSoruTipleri = {
  slug: "koklu-ifadeler",
  durum: "verified", // → "verified" after teacher sign-off
  tipler: [
    {
      id: "koklu-ifadeler-01-kok-disina-cikarma",
      ad: "Kök dışına çıkarma (kısmi kök: $\\sqrt{a^2 b} = a\\sqrt{b}$)",
      aciklama:
        "Kök içindeki sayının en büyük tam kare çarpanı dışarı alınır ($\\sqrt{72} = 6\\sqrt{2}$). Konunun temel refleksi; hemen her köklü sorunun ilk adımı.",
      yontem: [
        "Kök içini EN BÜYÜK tam kare çarpanına ayır: $72 = 36 \\cdot 2$.",
        "Tam kareyi dışarı al: $\\sqrt{36 \\cdot 2} = 6\\sqrt{2}$.",
        "Küçük çarpanla başladıysan ($4 \\cdot 18$ gibi) içeride hâlâ tam kare var demektir; tekrar sadeleştir.",
      ],
      celdiriciler: [
        { hata: "En büyük tam kareyi bulamayıp yarım sadeleştirmek ($\\sqrt{72} = 2\\sqrt{18}$ bırakmak)", uretir: "$2\\sqrt{18}$ — sade olmayan, şıklarla eşleşmeyen biçim" },
        { hata: "Tam kareyi köksüz dışarı alırken karekökünü almamak (36 çarpanını 36 olarak yazmak)", uretir: "$36\\sqrt{2}$" },
        { hata: "Kök içindeki çarpanları toplamak ($\\sqrt{36 \\cdot 2} = \\sqrt{38}$ gibi)", uretir: "$\\sqrt{38}$" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: { soru: "$\\sqrt{72}$ ifadesinin en sade biçimi nedir?", cevap: "$\\sqrt{72} = \\sqrt{36 \\cdot 2} = 6\\sqrt{2}$" },
    },
    {
      id: "koklu-ifadeler-02-benzer-kok-toplama",
      ad: "Köklü toplama-çıkarma (benzer kökleri birleştirme)",
      aciklama:
        "Kök içleri farklı görünen terimler ($\\sqrt{48}$, $\\sqrt{27}$, $\\sqrt{75}$) sadeleşince aynı köke iner; katsayılar toplanır. ÖSYM'nin en sevdiği köklü işlem kalıbı.",
      yontem: [
        "Her kökü ayrı ayrı sadeleştir: $\\sqrt{48} = 4\\sqrt{3}$, $\\sqrt{27} = 3\\sqrt{3}$, $\\sqrt{75} = 5\\sqrt{3}$.",
        "Benzer kökleri (kök içi aynı olanları) grupla; katsayıları işaretiyle topla.",
        "$\\sqrt{a} + \\sqrt{b} = \\sqrt{a+b}$ DEĞİLDİR; sadeleşmeden toplama yapılmaz.",
      ],
      celdiriciler: [
        { hata: "Kök içlerini doğrudan toplamak ($\\sqrt{48} + \\sqrt{27} - \\sqrt{75} = \\sqrt{0} = 0$ sanmak)", uretir: "0" },
        { hata: "Bir kökü yanlış sadeleştirmek ($\\sqrt{48} = 2\\sqrt{12}$ bırakıp katsayıyı 2 almak)", uretir: "Yanlış katsayı, ör. 0 veya $6\\sqrt{3}$" },
        { hata: "Çıkarmada işareti katsayıya taşımamak", uretir: "$4 + 3 + 5 = 12 \\Rightarrow 12\\sqrt{3}$" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: { soru: "$\\sqrt{48} + \\sqrt{27} - \\sqrt{75}$ işleminin sonucu kaçtır?", cevap: "$4\\sqrt{3} + 3\\sqrt{3} - 5\\sqrt{3} = 2\\sqrt{3}$" },
    },
    {
      id: "koklu-ifadeler-08-tam-kare-toplam-ic-kok",
      ad: "Tam karelerin kökleri toplamının kökü (sonucu tam sayı yapma)",
      aciklama:
        "Dış kökün içinde tam kare sayıların kökleri toplanır: $\\sqrt{\\sqrt{4} + \\sqrt{9} + \\dots}$. Sayılardan biri değiştirildiğinde (yerine 0 yazıldığında ya da silindiğinde) sonucun tam sayı olması istenir. İç kökler tek tek hesaplanır, toplam bulunur ve hangi terim çıkınca toplamın tam kare kaldığına bakılır.",
      yontem: [
        "İç kökleri hesapla ve topla ($\\sqrt{4} + \\sqrt{9} + \\sqrt{16} + \\sqrt{25} + \\sqrt{36} = 2 + 3 + 4 + 5 + 6 = 20$).",
        "Yerine 0 yazılan sayının kökü 0 olur; toplamdan o sayının KÖKÜ çıkar, kendisi değil.",
        "Toplamdan küçük tam kareleri yaz ($16, 9, 4, \\dots$) ve aradaki farkı bul: $20 - 16 = 4$.",
        "Kökü bu farka eşit olan sayıyı seç (kökü 4 olan sayı 16'dır).",
      ],
      celdiriciler: [
        { hata: "Toplamdan sayının kökünü değil kendisini çıkarmak ($20 - 4 = 16$)", uretir: "4" },
        { hata: "$\\sqrt{0} = 1$ sanmak ($20 - 5 + 1 = 16$)", uretir: "25" },
      ],
      zorluk: "Kolay",
      sikCikar: false,
      ornek: {
        soru: "$\\sqrt{\\sqrt{4} + \\sqrt{9} + \\sqrt{16} + \\sqrt{25} + \\sqrt{36}}$ işlemindeki beş sayıdan hangisinin yerine 0 yazılırsa işlemin sonucu bir tam sayı olur? A) 4  B) 9  C) 16  D) 25  E) 36",
        cevap: "Kökler 2, 3, 4, 5, 6; toplam 20. Tam kare kalması için $20 - 4 = 16$ olmalı; kökü 4 olan sayı 16'dır. $\\sqrt{16}$ yerine $\\sqrt{0} = 0$ gelir: $\\sqrt{2 + 3 + 5 + 6} = \\sqrt{16} = 4 \\Rightarrow$ cevap C) 16",
      },
    },
    {
      id: "koklu-ifadeler-03-kok-icine-alma-karsilastirma",
      ad: "Kök içine alma ve köklü büyüklük karşılaştırma ($a\\sqrt{b} = \\sqrt{a^2 b}$)",
      aciklama:
        "$3\\sqrt{5}$ ile $5\\sqrt{2}$ gibi katsayılı kökler kök içine alınarak ($\\sqrt{45}$ ile $\\sqrt{50}$) karşılaştırılır. Sıralama sorusu olarak da üç sayıyla gelir.",
      yontem: [
        "Katsayıyı karesiyle içeri al: $a\\sqrt{b} = \\sqrt{a^2 b}$ ($a > 0$).",
        "$3\\sqrt{5} = \\sqrt{45}$, $5\\sqrt{2} = \\sqrt{50}$.",
        "Aynı kök derecesinde artık yalnız kök içleri karşılaştırılır: $45 < 50 \\Rightarrow 3\\sqrt{5} < 5\\sqrt{2}$.",
      ],
      celdiriciler: [
        { hata: "Katsayıyı karesini almadan içeri sokmak ($3\\sqrt{5} = \\sqrt{15}$ yazmak)", uretir: "$\\sqrt{15}$ ile $\\sqrt{10}$ karşılaştırması — ters sıralama" },
        { hata: "Yalnız katsayılara bakmak ($5 > 3$ diye $5\\sqrt{2}$ demek — burada tesadüfen doğru, üç sayılı sıralamada yanıltır)", uretir: "Gerekçesiz, genellenince yanlış sıralama" },
        { hata: "Yalnız kök içlerine bakmak ($\\sqrt{5} > \\sqrt{2}$ diye $3\\sqrt{5}$ büyük demek)", uretir: "$3\\sqrt{5} > 5\\sqrt{2}$ — yanlış" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: { soru: "$3\\sqrt{5}$ ile $5\\sqrt{2}$ sayılarından hangisi daha büyüktür?", cevap: "$3\\sqrt{5} = \\sqrt{45}$, $5\\sqrt{2} = \\sqrt{50}$; $45 < 50 \\Rightarrow 5\\sqrt{2}$ daha büyüktür" },
    },
    {
      id: "koklu-ifadeler-04-carpma-bolme",
      ad: "Köklü çarpma-bölme ($\\sqrt{a} \\cdot \\sqrt{b} = \\sqrt{ab}$ birleştirme)",
      aciklama:
        "Aynı dereceli köklerde çarpma/bölme kök içlerini birleştirerek yapılır; sonuç çoğu zaman tam kareye iner. Karma işlem sorusu olarak gelir.",
      yontem: [
        "Çarpımda kök içlerini çarp: $\\sqrt{6} \\cdot \\sqrt{8} = \\sqrt{48}$.",
        "Bölmede kök içlerini böl: $\\frac{\\sqrt{48}}{\\sqrt{3}} = \\sqrt{16}$.",
        "Sonucu sadeleştir: $\\sqrt{16} = 4$. İçler birleştirilmeden ezbere işlem yapma.",
      ],
      celdiriciler: [
        { hata: "Kök içlerini toplamak ($\\sqrt{6} \\cdot \\sqrt{8} = \\sqrt{14}$ yazmak)", uretir: "$\\sqrt{\\frac{14}{3}}$ — şıklarda olmayan ifade" },
        { hata: "$\\sqrt{16}$'yı 8 sanmak (kökü ikiye bölme yanılgısı)", uretir: "8" },
        { hata: "Bölmede içleri bölmek yerine çıkarmak ($48 - 3 = 45$)", uretir: "$\\sqrt{45} = 3\\sqrt{5}$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: { soru: "$\\frac{\\sqrt{6} \\cdot \\sqrt{8}}{\\sqrt{3}}$ işleminin sonucu kaçtır?", cevap: "$\\frac{\\sqrt{48}}{\\sqrt{3}} = \\sqrt{16} = 4$" },
    },
    {
      id: "koklu-ifadeler-05-ardisik-tamsayi",
      ad: "Kökün ardışık tam sayılar arasına yerleştirilmesi ($\\sqrt{50}$ tipi)",
      aciklama:
        "Tam kare olmayan bir kökün hangi iki ardışık tam sayı arasında olduğu veya hangi tam sayıya daha yakın olduğu sorulur. Sayı doğrusu/eşitsizlik kılığında da gelir.",
      yontem: [
        "Kök içini saran iki tam kareyi bul: $81 < 90 < 100$.",
        "Karekök al: $9 < \\sqrt{90} < 10$.",
        "Yakınlık sorulursa kök içinin hangi tam kareye yakın olduğuna bak (90, 81'e 9 uzak, 100'e 10 uzak $\\Rightarrow$ 9'a ve 10'a yakınlık karşılaştırılır).",
      ],
      celdiriciler: [
        { hata: "Kök içini 2'ye bölerek tahmin etmek ($\\sqrt{90} \\approx 45$ sanmak)", uretir: "45 civarı — tamamen yanlış aralık" },
        { hata: "Tam kareleri yanlış anmak ($\\sqrt{90}$'ı 8 ile 9 arasına koymak)", uretir: "$8 < \\sqrt{90} < 9$" },
        { hata: "Aralığın uçlarını dahil etmek ($\\sqrt{81} = 9$ iken 90 için de eşitlik bırakmak)", uretir: "$9 \\le \\sqrt{90}$ gibi hatalı eşitsizlik" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: { soru: "$\\sqrt{90}$ sayısı hangi ardışık iki tam sayı arasındadır?", cevap: "$81 < 90 < 100 \\Rightarrow 9 < \\sqrt{90} < 10$, yani 9 ile 10 arasında" },
    },
    {
      id: "koklu-ifadeler-06-mutlak-deger-tuzagi",
      ad: "$\\sqrt{x^2} = |x|$ tuzağı (işaretli harfli ifadeler)",
      aciklama:
        "$x$'in işareti verilip $\\sqrt{x^2}$ veya $\\sqrt{ax^2}$ içeren ifade sadeleştirilir. $\\sqrt{x^2} = x$ yazan öğrenci işaret hatasına düşer; ÖSYM'nin bilinçli kurduğu ayrıntı sorusu.",
      yontem: [
        "$\\sqrt{x^2} = |x|$ — her zaman. $x$'in işaretine göre aç: $x < 0$ ise $|x| = -x$.",
        "Katsayılı biçimde önce tam kareyi ayır: $\\sqrt{9x^2} = 3|x|$.",
        "Verilen işaret bilgisiyle mutlak değeri kaldır, kalan cebiri topla.",
      ],
      celdiriciler: [
        { hata: "$\\sqrt{9x^2} = 3x$ yazmak (mutlak değeri atlamak)", uretir: "$3x - 2x = x$" },
        { hata: "$x < 0$ iken $|x| = x$ almak (işaret bilgisini kullanmamak)", uretir: "$x$" },
        { hata: "$\\sqrt{9x^2}$'de 9'un kökünü almamak ($9|x|$ yazmak)", uretir: "$-9x - 2x = -11x$" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      kombinasyon: ["uslu-ifadeler"],
      ornek: { soru: "$x < 0$ olmak üzere $\\sqrt{9x^2} - 2x$ ifadesinin eşiti nedir?", cevap: "$\\sqrt{9x^2} = 3|x| = -3x \\Rightarrow -3x - 2x = -5x$" },
    },
    {
      id: "koklu-ifadeler-09-koklu-denklem-zinciri",
      ad: "Köklü denklem çifti (kökü yeni bilinmeyen alma)",
      aciklama:
        "İki köklü denklem verilir; birincisi tek bilinmeyenlidir, ikincisi birincinin sonucunu kullanır. Her denklemde iki taraf kare alınır; kare alınınca kök tek başına kalır. Kareyi almadan önce tarafların negatif olamayacağına bakılır, çünkü kare alma geçersiz kök üretebilir.",
      yontem: [
        "Birinci denklemde iki tarafın karesini al: $x$'ler sadeleşir, $\\sqrt{x}$ tek başına kalır.",
        "$x$'i bul ve ikinci denklemde yerine koy.",
        "İkinci denklemde $\\sqrt{y}$'ye $s$ de; kare alınca $s$'ye bağlı ikinci dereceden denklem çıkar.",
        "Kökleri asıl denklemde dene: sol taraf negatif oluyorsa o kök atılır.",
      ],
      celdiriciler: [
        { hata: "$(\\sqrt{x} + 2)^2$ ifadesini $x + 4$ diye açmak (orta terimi unutmak)", uretir: "Çözümsüz bir eşitlik" },
        { hata: "$s$'yi bulup $y$ yerine yazmak ($y = 6$)", uretir: "22" },
        { hata: "$x$ yerine $\\sqrt{x}$'i kullanmak ($x = 4$)", uretir: "40" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "$x$ ve $y$ gerçel sayılar olmak üzere $\\sqrt{x} + 2 = \\sqrt{x + 20}$ ve $2\\sqrt{y} - \\sqrt{x} = \\sqrt{y + 28}$ eşitlikleri sağlanıyor. Buna göre $x + y$ toplamı kaçtır? A) 22  B) 40  C) 45  D) 52  E) 64",
        cevap: "$x + 4\\sqrt{x} + 4 = x + 20 \\Rightarrow \\sqrt{x} = 4 \\Rightarrow x = 16$. $\\sqrt{y} = s$ olsun: $2s - 4 = \\sqrt{s^2 + 28} \\Rightarrow 4s^2 - 16s + 16 = s^2 + 28 \\Rightarrow 3s^2 - 16s - 12 = 0 \\Rightarrow s = 6$ ($s = -\\frac{2}{3}$ olamaz) $\\Rightarrow y = 36$. Kontrol: $12 - 4 = 8 = \\sqrt{64}$ ✓. $x + y = 52 \\Rightarrow$ cevap D",
      },
    },
    {
      id: "koklu-ifadeler-07-ic-ice-kokler",
      ad: "İç içe kökler ($\\sqrt{a\\sqrt{a}}$ tipini kesirli üsse çevirme)",
      aciklama:
        "$\\sqrt{a\\sqrt{a}}$, kök içinde kök barındıran ifadeler. En sağlam yol kesirli üsse çevirmektir: $\\sqrt{a} = a^{1/2}$, kökün kökü üsleri çarpar. Zor bloğun köklü sorusu.",
      yontem: [
        "İçten dışa yaz: $5\\sqrt{5} = 5^1 \\cdot 5^{1/2} = 5^{3/2}$.",
        "Dış kökü üs çarpımıyla uygula: $\\sqrt{5^{3/2}} = 5^{3/4}$.",
        "Gerekirse kök yazımına dön: $5^{3/4} = \\sqrt[4]{5^3} = \\sqrt[4]{125}$.",
      ],
      celdiriciler: [
        { hata: "Kökün kökünde üsleri çarpmak yerine toplamak ($5^{3/2 + 1/2} = 5^2$ yazmak)", uretir: "25" },
        { hata: "İçteki çarpımı $5^{1/2} \\cdot 5^{1/2} = 5$ sanmak ($5^1$ çarpanını unutmak)", uretir: "$5^{1/2} = \\sqrt{5}$" },
        { hata: "$\\sqrt{5\\sqrt{5}} = 5\\sqrt{5}$ sanmak (dış kökü yok saymak)", uretir: "$5^{3/2}$" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      kombinasyon: ["uslu-ifadeler"],
      ornek: { soru: "$\\sqrt{5\\sqrt{5}}$ ifadesi 5'in kaçıncı kuvvetidir?", cevap: "$5\\sqrt{5} = 5^{3/2} \\Rightarrow \\sqrt{5^{3/2}} = 5^{3/4}$" },
    },
  ],
};

export default kb;
