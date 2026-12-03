import type { TopicSoruTipleri } from "./types";

// ÜÇGENDE YARDIMCI ELEMANLAR (10. sınıf · Geometrik Şekiller). Kenarortay ve
// ağırlık merkezi, açıortay bağıntısı, yükseklik, kenar orta dikme ve bunların
// kesim noktaları. Arketipler MEB programındaki öğrenme çıktılarından ve okul
// sınavlarının alışılmış soru kalıplarından çıkarıldı (ÖSYM kataloğundan
// değil). Ordered easy→hard. Every örnek is hand-verified.
const kb: TopicSoruTipleri = {
  slug: "ucgende-yardimci-elemanlar-10",
  durum: "taslak",
  tipler: [
    {
      id: "yardimci10-01-agirlik-merkezi",
      ad: "Kenarortay ve ağırlık merkezi ($2 : 1$ oranı)",
      aciklama:
        "Bir kenarortayın uzunluğu ya da bir parçası verilir, diğer parçalar sorulur. Ağırlık merkezi $G$, her kenarortayı köşeden başlayarak $2 : 1$ oranında böler: köşe tarafındaki parça kenarortayın $\\frac{2}{3}$'ü, kenar tarafındaki $\\frac{1}{3}$'üdür.",
      yontem: [
        "Kenarortayın hangi köşeden çıktığını ve kenarı hangi orta noktada kestiğini yaz.",
        "Kenarortayı 3 eş parça gibi düşün.",
        "Köşe–$G$ parçası 2 parça, $G$–kenar parçası 1 parçadır.",
        "Verilen uzunluktan bir parçayı bul, isteneni hesapla.",
      ],
      celdiriciler: [
        { hata: "Oranı $1 : 1$ almak", uretir: "İki parçayı da $6$ bulan sonuç" },
        { hata: "Oranı ters uygulamak (köşe tarafını kısa almak)", uretir: "$|AG| = 4$, $|GD| = 8$" },
        { hata: "Verilen 12 cm'yi köşe tarafındaki parça saymak", uretir: "$|GD| = 6$" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "$ABC$ üçgeninde $[AD]$ kenarortay, $G$ ağırlık merkezi ve $|AD| = 12$ cm'dir. $|AG|$ ve $|GD|$ kaç cm'dir?",
        cevap: "$|AG| = 12 \\cdot \\frac{2}{3} = 8$ cm, $|GD| = 12 \\cdot \\frac{1}{3} = 4$ cm",
      },
    },
    {
      id: "yardimci10-02-aciortay-bagintisi",
      ad: "Açıortay bağıntısı",
      aciklama:
        "Bir iç açıortay karşı kenarı iki parçaya ayırır; parçaların oranı komşu kenarların oranına eşittir: $\\frac{|BD|}{|DC|} = \\frac{|AB|}{|AC|}$. Soru bir parçayı ya da bir kenarı ister.",
      yontem: [
        "Açıortayın hangi köşeden çıktığını belirle.",
        "Her parçayı kendi tarafındaki kenarla eşle: $B$ tarafındaki parça $AB$ ile.",
        "Oranı sadeleştir ve parçaları $k$ cinsinden yaz.",
        "Kenarın toplam uzunluğundan $k$'yi bul.",
      ],
      celdiriciler: [
        { hata: "Oranı ters kurmak ($\\frac{|BD|}{|DC|} = \\frac{|AC|}{|AB|}$)", uretir: "$|BD| = 9$, $|DC| = 6$" },
        { hata: "Açıortayı kenarortay sanmak", uretir: "$|BD| = |DC| = 7{,}5$" },
        { hata: "Parçaların oranı yerine farkını kullanmak", uretir: "Toplamı $15$ etmeyen parçalar" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "$ABC$ üçgeninde $|AB| = 8$ cm, $|AC| = 12$ cm ve $|BC| = 15$ cm'dir. $A$ açısının açıortayı $[BC]$'yi $D$ noktasında kesiyor. $|BD|$ kaç cm'dir?",
        cevap: "$\\frac{|BD|}{|DC|} = \\frac{8}{12} = \\frac{2}{3} \\Rightarrow |BD| = 2k$, $|DC| = 3k$, $5k = 15 \\Rightarrow k = 3 \\Rightarrow |BD| = 6$ cm",
      },
    },
    {
      id: "yardimci10-03-hipotenus-kenarortayi",
      ad: "Dik üçgende hipotenüse ait kenarortay",
      aciklama:
        "Dik üçgende dik köşeden hipotenüse çizilen kenarortay, hipotenüsün yarısı uzunluğundadır. Soru genellikle dik kenarları verir; önce hipotenüs bulunur.",
      yontem: [
        "Hipotenüsü Pisagor bağıntısıyla bul.",
        "Kenarortayın dik köşeden hipotenüse çizildiğini doğrula.",
        "Kenarortay $= \\frac{\\text{hipotenüs}}{2}$ yaz.",
        "Oluşan iki ikizkenar üçgeni açı sorularında kullan.",
      ],
      celdiriciler: [
        { hata: "Kuralı dik kenara ait kenarortaya uygulamak", uretir: "$3$ ya da $4$" },
        { hata: "Kenarortayı hipotenüse ait yükseklikle karıştırmak", uretir: "$4{,}8$" },
        { hata: "Hipotenüsü yarıya bölmeyi unutmak", uretir: "$10$" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      kombinasyon: ["tales-oklid-pisagor-9"],
      ornek: {
        soru: "Dik kenarları 6 cm ve 8 cm olan dik üçgende hipotenüse ait kenarortay kaç cm'dir?",
        cevap: "Hipotenüs: $\\sqrt{6^2 + 8^2} = 10$ cm $\\Rightarrow$ kenarortay $= \\frac{10}{2} = 5$ cm",
      },
    },
    {
      id: "yardimci10-04-ikizkenar",
      ad: "İkizkenar üçgende tepeden inen yükseklik",
      aciklama:
        "İkizkenar üçgende tepe köşesinden tabana inen yükseklik aynı zamanda kenarortay ve açıortaydır; tabanı iki eş parçaya böler. Oluşan dik üçgende Pisagor bağıntısı uygulanır.",
      yontem: [
        "Tepe köşesinden tabana yüksekliği indir.",
        "Tabanı ikiye böl.",
        "Eş kenar, yarım taban ve yükseklikten oluşan dik üçgeni yaz.",
        "Pisagor bağıntısıyla bilinmeyeni bul.",
      ],
      celdiriciler: [
        { hata: "Tabanı ikiye bölmeden Pisagor uygulamak", uretir: "$\\sqrt{13^2 - 10^2} = \\sqrt{69}$" },
        { hata: "Pisagor'da toplamak ($13^2 + 5^2$)", uretir: "$\\sqrt{194}$" },
        { hata: "Bu özelliği taban köşelerinden inen yüksekliklere de uygulamak", uretir: "Eş kenarı ikiye bölen yanlış şekil" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "$|AB| = |AC| = 13$ cm ve $|BC| = 10$ cm olan $ABC$ üçgeninde $A$ köşesinden $[BC]$'ye inen yükseklik kaç cm'dir?",
        cevap: "Yükseklik tabanı 5 ve 5 olarak böler $\\Rightarrow h = \\sqrt{13^2 - 5^2} = \\sqrt{144} = 12$ cm",
      },
    },
    {
      id: "yardimci10-05-ayni-alan",
      ad: "Yüksekliği alan eşitliğinden bulma",
      aciklama:
        "Bir üçgenin alanı hangi taban seçilirse seçilsin aynıdır: $a \\cdot h_a = b \\cdot h_b$. Bir tabana ait yükseklik bilinir, başka bir tabana ait yükseklik sorulur. Dik üçgende dik kenarlar birbirinin yüksekliğidir.",
      yontem: [
        "Alanı bilinen taban–yükseklik çiftiyle yaz.",
        "Aynı alanı istenen taban ve bilinmeyen yükseklikle yaz.",
        "İki ifadeyi eşitle; $\\frac{1}{2}$ çarpanları sadeleşir.",
        "Bilinmeyen yüksekliği çek.",
      ],
      celdiriciler: [
        { hata: "Hipotenüse ait yüksekliği kenarortayla karıştırmak", uretir: "$5$" },
        { hata: "Yüksekliği dik kenarların ortalaması almak", uretir: "$7$" },
        { hata: "Çarpımı hipotenüse bölmek yerine çıkarmak", uretir: "$48 - 10 = 38$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      kombinasyon: ["ucgende-alan-10"],
      ornek: {
        soru: "Dik kenarları 6 cm ve 8 cm olan dik üçgende hipotenüse ait yükseklik kaç cm'dir?",
        cevap: "Hipotenüs 10 cm. Alan eşitliği: $6 \\cdot 8 = 10 \\cdot h \\Rightarrow h = \\frac{48}{10} = 4{,}8$ cm",
      },
    },
    {
      id: "yardimci10-06-merkezler",
      ad: "Yardımcı elemanların kesim noktaları",
      aciklama:
        "Dört yardımcı elemanın kesim noktaları ve özellikleri sorulur: kenarortaylar ağırlık merkezinde, açıortaylar iç teğet çemberin merkezinde, yükseklikler diklik merkezinde, kenar orta dikmeler çevrel çemberin merkezinde kesişir.",
      yontem: [
        "Soruda verilen özelliği oku: köşelere mi, kenarlara mı eşit uzaklık?",
        "Köşelere eşit uzaklık kenar orta dikmeleri (çevrel çember) gösterir.",
        "Kenarlara eşit uzaklık açıortayları (iç teğet çember) gösterir.",
        "$2 : 1$ oranı kenarortayları, diklik ise yükseklikleri gösterir.",
      ],
      celdiriciler: [
        { hata: "Köşelere eşit uzaklığı ağırlık merkezine yormak", uretir: "Kenarortaylar" },
        { hata: "İç teğet ve çevrel çember merkezlerini yer değiştirmek", uretir: "Açıortaylar" },
        { hata: "Kenar orta dikmeyi köşeden geçmek zorunda sanmak", uretir: "Yükseklikler" },
      ],
      zorluk: "Kolay",
      sikCikar: false,
      ornek: {
        soru: "Bir üçgenin üç köşesine de eşit uzaklıkta olan nokta, hangi yardımcı elemanların kesim noktasıdır?",
        cevap: "Kenar orta dikmelerin kesim noktasıdır; bu nokta çevrel çemberin merkezidir",
      },
    },
  ],
};

export default kb;
