import type { TopicSoruTipleri } from "./types";

// Bölme ve Bölünebilme (TYT · Sayılar). ÖSYM'nin her yıl en az bir soru sorduğu
// çekirdek konu. Ordered easy→hard. Every örnek is hand-verified; celdiriciler
// map each classic wrong answer to the exact mistake that produces it.
const kb: TopicSoruTipleri = {
  slug: "bolme-bolunebilme",
  durum: "verified", // → "verified" after teacher sign-off
  tipler: [
    {
      id: "bolme-bolunebilme-01-bolme-ozdesligi",
      ad: "Bölme özdeşliği ($A = B \\cdot b + k$)",
      aciklama:
        "Bölünen, bölen, bölüm ve kalandan üçü verilir, dördüncüsü istenir. Kritik nokta $0 \\le \\text{kalan} < \\text{bölen}$ koşulu; ÖSYM bu koşulu bozan şıkla tuzak kurar.",
      yontem: [
        "Özdeşliği yaz: $\\text{Bölünen} = \\text{Bölen} \\cdot \\text{Bölüm} + \\text{Kalan}$.",
        "Kalan koşulunu denetle: $0 \\le \\text{kalan} < \\text{bölen}$ olmalı.",
        "Verilenleri yerine koy, bilinmeyeni çöz.",
        "Bölen ile bölüm yer değiştirmiş de sorulabilir; hangisinin bölen olduğunu kalandan anla (kalan bölenden küçük).",
      ],
      celdiriciler: [
        { hata: "Kalanı çıkarmak yerine eklemek ($A = B \\cdot b - k$ almak)", uretir: "Doğru cevaptan $2k$ eksik değer" },
        { hata: "Bölen ile bölümü karıştırmak", uretir: "$B$ ve $b$ farklıysa yanlış çarpım, kalan koşulunu bozan sayı" },
        { hata: "Kalanın bölenden büyük olabileceğini sanmak", uretir: "$\\text{Kalan} \\ge \\text{bölen}$ olan geçersiz şıkkı seçmek" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "Bir $A$ doğal sayısı 13 ile bölündüğünde bölüm 7, kalan 5 oluyor. $A$ kaçtır?",
        cevap: "$A = 13 \\cdot 7 + 5 = 91 + 5 = 96$ (kontrol: $0 \\le 5 < 13$ ✓)",
      },
    },
    {
      id: "bolme-bolunebilme-02-rakam-toplami",
      ad: "3 ve 9 ile bölünebilme (rakam bulma)",
      aciklama:
        "İçinde harf (bilinmeyen rakam) olan sayının 3'e veya 9'a tam bölünmesi istenir; rakamın alabileceği değer(ler) sorulur. Konunun en klasik açılış sorusu.",
      yontem: [
        "Rakamlar toplamını bilinmeyen cinsinden yaz.",
        "3 için toplam 3'ün katı, 9 için 9'un katı olmalı.",
        "Bilinmeyen bir rakamdır: $0 \\le a \\le 9$ sınırında kalan değerleri listele.",
        "Soru 'kaç değer alır' veya 'değerlerin toplamı' isteyebilir; dikkatle oku.",
      ],
      celdiriciler: [
        { hata: "$a = 0$ değerini unutmak", uretir: "3 kuralında bir eksik değer sayısı / eksik toplam" },
        { hata: "3 kuralı ile 9 kuralını karıştırmak", uretir: "9 istenirken 3'ün katlarını da saymak — fazla değer" },
        { hata: "Rakam sınırını (0–9) aşan değeri saymak", uretir: "Bir fazla değer sayısı" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "Üç basamaklı $5a2$ sayısı 9 ile tam bölünebildiğine göre $a$ kaçtır?",
        cevap: "$5 + a + 2 = 7 + a$; $7 \\le 7+a \\le 16$ aralığındaki tek 9 katı 9 $\\Rightarrow a = 2$ (sayı $522 = 9 \\cdot 58$)",
      },
    },
    {
      id: "bolme-bolunebilme-03-son-basamak",
      ad: "2, 4, 5, 8, 10 ile bölünebilme (son basamak kuralları)",
      aciklama:
        "Yalnızca son bir/iki/üç basamağa bakılan kurallar. 4 için son iki, 8 için son üç basamak; gerisi kalana etki etmez. Bilinmeyen rakam son iki basamakta ise dikkat gerektirir.",
      yontem: [
        "2 ve 5 ve 10: yalnız son rakama bak.",
        "4: son iki basamağın oluşturduğu sayı 4'ün katı (ya da 00) olmalı.",
        "8: son üç basamağın oluşturduğu sayı 8'in katı olmalı.",
        "Bilinmeyen için olası rakamları tek tek dene; 0–9 sınırını unutma.",
      ],
      celdiriciler: [
        { hata: "4 kuralında yalnız son rakama bakmak", uretir: "Son rakamı çift olan her sayıyı 4'e bölünür sanmak — fazla değer" },
        { hata: "8 kuralında son iki basamağa bakmak", uretir: "Eksik ya da fazla değer kümesi" },
        { hata: "0'ı geçerli rakam olarak saymamak", uretir: "Bir eksik değer sayısı" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "Dört basamaklı $47a6$ sayısı 4 ile tam bölünebildiğine göre $a$ kaç farklı değer alabilir?",
        cevap: "Son iki basamak $a6 = 10a+6$, 4'ün katı olmalı: 16, 36, 56, 76, 96 $\\Rightarrow a \\in \\{1,3,5,7,9\\}$, 5 farklı değer",
      },
    },
    {
      id: "bolme-bolunebilme-04-bilesik-bolen",
      ad: "Bileşik bölene bölünme (hem a hem b koşulu)",
      aciklama:
        "6, 12, 15, 36, 45 gibi bileşik bölenler aralarında asal çarpanlara ayrılır ($12 = 4 \\cdot 3$, $45 = 9 \\cdot 5$) ve her çarpanın kuralı aynı anda uygulanır. Genellikle iki bilinmeyen rakam verilir.",
      yontem: [
        "Böleni aralarında asal iki çarpana ayır: $6 = 2 \\cdot 3$, $12 = 4 \\cdot 3$, $15 = 3 \\cdot 5$, $36 = 4 \\cdot 9$, $45 = 9 \\cdot 5$.",
        "Önce güçlü kısıt olan koşulu uygula (son rakam kuralı genellikle daha az seçenek bırakır).",
        "Kalan koşulu bu seçenekler üzerinde dene; iki koşulu birden sağlayan değeri al.",
        "Dikkat: çarpanlar aralarında asal olmalı — 12 için $2 \\cdot 6$ ayrışımı YANLIŞ sonuç verebilir.",
      ],
      celdiriciler: [
        { hata: "Aralarında asal olmayan ayrışım kullanmak ($12 = 2 \\cdot 6$)", uretir: "Koşulu gereğinden gevşek tutup fazla değer bulmak" },
        { hata: "Koşullardan yalnız birini uygulamak", uretir: "Tek koşulu sağlayan ama diğerini bozan rakam" },
        { hata: "İki bilinmeyenli soruda koşulları ayrı rakamlara yanlış dağıtmak", uretir: "Rakam çifti yer değiştirmiş yanlış cevap" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      kombinasyon: ["asal-carpanlar-bolen-sayisi"],
      ornek: {
        soru: "Üç basamaklı $7a2$ sayısı 36 ile tam bölünebildiğine göre $a$ kaçtır?",
        cevap: "$36 = 4 \\cdot 9$. 4 koşulu: $a2$ sayısı 4'ün katı $\\Rightarrow a$ tek (12, 32, 52, 72, 92). 9 koşulu: $7+a+2 = 9+a \\Rightarrow a = 0$ veya 9. Ortak değer $a = 9$ ($792 = 36 \\cdot 22$)",
      },
    },
    {
      id: "bolme-bolunebilme-05-kalan-bulma",
      ad: "Kalanlı bölünebilme (9'a ve 11'e bölümden kalan)",
      aciklama:
        "Büyük bir sayının 9 (veya 3, 11) ile bölümünden kalanı, sayıyı bölmeden bulma. 9'a bölümden kalan = rakamlar toplamının 9'a bölümünden kalan; 11 için birlerden başlayan dönüşümlü toplam kullanılır.",
      yontem: [
        "9 (veya 3) için rakamlar toplamını al; toplam büyükse rakamlarını tekrar topla.",
        "Çıkan sonucun 9'a (3'e) bölümünden kalan, sayının kalanıdır.",
        "11 için birler basamağından başlayarak $+, -, +, \\dots$ işaretli toplamı hesapla; sonucu 11'e göre değerlendir (negatifse 11 ekle).",
        "5'e/4'e/8'e bölümden kalan istenirse yalnız son 1/2/3 basamağı böl.",
      ],
      celdiriciler: [
        { hata: "Rakam toplamının kendisini kalan sanmak", uretir: "Toplam 9'dan büyükken 9'un katını düşmemiş değer (ör. $24 \\Rightarrow$ kalan 24 yazmak)" },
        { hata: "11 kuralında dönüşümlü toplama soldan başlamak", uretir: "İşareti ters, 11 tamamlayanı yanlış kalan" },
        { hata: "Negatif dönüşümlü toplamı kalan olarak bırakmak", uretir: "$-3$ gibi geçersiz kalan; doğrusu $-3+11 = 8$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "38 274 sayısının 9 ile bölümünden kalan kaçtır?",
        cevap: "Rakamlar toplamı $3+8+2+7+4 = 24$; $24 = 9 \\cdot 2 + 6 \\Rightarrow$ kalan 6",
      },
    },
    {
      id: "bolme-bolunebilme-06-kalanlarla-islem",
      ad: "Kalanlarla işlem ($A+B$, $A \\cdot B$, $kA$'nın kalanı)",
      aciklama:
        "İki sayının aynı bölene göre kalanları verilir; toplamlarının, çarpımlarının veya katlarının kalanı istenir. Kalanlar üzerinde işlem yapılır, sonuç bölenden büyükse tekrar bölünür.",
      yontem: [
        "$A = b \\cdot k + r_1$, $B = b \\cdot m + r_2$ biçiminde yaz.",
        "İstenen ifadedeki işlemi kalanlara uygula: $A+B$ için $r_1+r_2$, $A \\cdot B$ için $r_1 \\cdot r_2$, $3A$ için $3r_1$.",
        "Çıkan sonuç bölene eşit veya büyükse bölene bölüp kalanı al.",
      ],
      celdiriciler: [
        { hata: "Kalan toplamı bölenden büyükken tekrar bölmemek", uretir: "$\\text{Kalan} \\ge \\text{bölen}$ olan geçersiz değer (ör. 7'ye bölmede kalan 9 yazmak)" },
        { hata: "Çarpım kalanında kalanları toplamak", uretir: "$r_1+r_2$'den gelen ilgisiz kalan" },
        { hata: "$kA$'da katsayıyı kalana uygulamamak", uretir: "Kalanı değişmeden bırakmak" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      kombinasyon: ["sayi-problemleri"],
      ornek: {
        soru: "$A$'nın 7 ile bölümünden kalan 3, $B$'nin 7 ile bölümünden kalan 6'dır. $2A + B$ toplamının 7 ile bölümünden kalan kaçtır?",
        cevap: "$2 \\cdot 3 + 6 = 12$; $12 = 7 \\cdot 1 + 5 \\Rightarrow$ kalan 5",
      },
    },
    {
      id: "bolme-bolunebilme-08-bolum-kalan-takasi",
      ad: "Yeni tanımlı bölme ilişkisi (bölüm ile kalan yer değiştirir)",
      aciklama:
        "Soru kendi tanımını verir: iki sayıdan biri $n$'ye bölündüğünde elde edilen bölüm ve kalan, diğerinin $n$'ye bölümünden kalan ve bölüme eşitse bu sayılara özel bir ad verilir. Sayılardan biri bilinir, diğeri istenir. Tanımı okuyup bölme özdeşliğini iki kez uygulamak yeterlidir.",
      yontem: [
        "Bilinen sayıyı $n$'ye böl: bölümü ve kalanı yaz ($43 = 8 \\cdot 5 + 3$).",
        "Aranan sayıda bölüm ile kalanı yer değiştir: bölüm 3, kalan 5.",
        "Bölme özdeşliğiyle sayıyı kur: $8 \\cdot 3 + 5 = 29$.",
        "Kalanın bölenden küçük olduğunu kontrol et ($5 < 8$).",
      ],
      celdiriciler: [
        { hata: "Böleni de değiştirip bölümle çarpmak ($5 \\cdot 3 + 8$)", uretir: "23" },
        { hata: "Yer değiştirmeden aynı bölüm ve kalanla kurmak", uretir: "43 (sayılar farklı olmalı)" },
        { hata: "Bölüm ile kalanı toplayıp bölenle çarpmak ($8 \\cdot (5 + 3)$)", uretir: "64" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "$n$ bir pozitif tam sayı olmak üzere, birbirinden farklı iki doğal sayıdan birinin $n$'ye bölünmesiyle elde edilen bölüm ve kalan, sırasıyla diğer sayının $n$'ye bölünmesiyle elde edilen kalan ve bölüme eşitse bu iki sayıya $n$-takas sayılar denir. $m$ ve 43 sayıları 8-takas sayılar olduğuna göre $m$ kaçtır? A) 23  B) 26  C) 29  D) 35  E) 64",
        cevap: "$43 = 8 \\cdot 5 + 3 \\Rightarrow$ bölüm 5, kalan 3. $m$ için bölüm 3, kalan 5 $\\Rightarrow m = 8 \\cdot 3 + 5 = 29 \\Rightarrow$ cevap C",
      },
    },
    {
      id: "bolme-bolunebilme-09-tekrarlayan-oruntu-harf-sayma",
      ad: "Tekrarlayan örüntüde harf sayma (iki farklı periyot)",
      aciklama:
        "Bir kelime boşluk bırakılmadan art arda yazılarak satırlar oluşturulur; her satırın belirli bir konumundaki harf yazılmaz. Belirli bir harfin kaç kez yazıldığı sorulur. İki periyot vardır: kelimenin uzunluğu ve satırın uzunluğu. Önce harfin toplam sayısı bulunur, sonra yazılmayan konumlara denk gelenler çıkarılır.",
      yontem: [
        "Toplam harf sayısını kelime uzunluğuna böl: tam tekrar sayısı ve artan harfler.",
        "Aranan harfin toplam sayısını bul (tam tekrarlar + artan kısımdakiler).",
        "Yazılmayan konumların kelime içindeki sırasını kalanla izle: her satırda sıra, satır uzunluğunun kalanı kadar kayar.",
        "Yazılmayan konumlardan aranan harfe denk gelenleri say ve toplamdan çıkar.",
      ],
      celdiriciler: [
        { hata: "Yazılmayan harfleri hiç düşmemek", uretir: "67" },
        { hata: "Her satırın kelimenin başından başladığını varsaymak", uretir: "75" },
        { hata: "Yazılmayan her harfi A sayıp 15 düşmek", uretir: "52" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      ornek: {
        soru: "KARADENİZ kelimesi arada hiç boşluk bırakılmadan tekrar edilerek her satırı 20 harften oluşan 15 satırlık bir sayfa hazırlanıyor. Arızalı bir yazıcı her satırın ilk harfini yazmıyor. Buna göre yazıcı bu sayfada toplam kaç adet A harfi yazmıştır? A) 52  B) 60  C) 64  D) 67  E) 75",
        cevap: "300 harf $= 33 \\cdot 9 + 3 \\Rightarrow$ A sayısı $33 \\cdot 2 + 1 = 67$ (artan KAR'da 1 tane). $k$. satırın ilk harfi kelimenin $(1 + 2(k - 1))$ sırasındaki harfidir (9'a göre kalan); A'lar 2. ve 4. sırada. 6., 7. ve 15. satırlar A ile başlar $\\Rightarrow$ 3 tanesi yazılmaz $\\Rightarrow 67 - 3 = 64 \\Rightarrow$ cevap C",
      },
    },
    {
      id: "bolme-bolunebilme-10-uc-kosullu-sayi",
      ad: "Sayı, rakam toplamı ve rakam çarpımı için üç bölünebilme koşulu",
      aciklama:
        "Üç basamaklı bir sayının kendisi bir sayıya, rakamları toplamı ikinci bir sayıya, rakamları çarpımı üçüncü bir sayıya bölünür; sayı ya da rakamlarla ilgili bir değer istenir. En kısıtlayıcı koşul rakam toplamıdır: üç rakamın toplamı en çok 27'dir. 11 ile bölünebilme kuralı bununla birleşince ortadaki rakam bulunur.",
      yontem: [
        "Rakam toplamının alabileceği değerleri yaz (17'nin katı ve en çok 27 ise yalnızca 17).",
        "11 kuralını uygula: $a - b + c$, 0 ya da 11'dir.",
        "İki denklemi taraf tarafa çıkar: $2b$ bulunur; tek sayı çıkan durumu ele.",
        "Kalan iki rakamın toplamı bilinir; çarpım koşulunu sağlayan ikiliyi seç.",
      ],
      celdiriciler: [
        { hata: "$a - b + c = 0$ durumunu elemeden kullanmak ($2b = 17$)", uretir: "Tam sayı olmayan rakam" },
        { hata: "Çarpım koşulunu kontrol etmeden ilk ikiliyi almak (5 ve 9: 539)", uretir: "135" },
        { hata: "Sayının kendisini cevap diye vermek", uretir: "737" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      kombinasyon: ["sayi-basamaklari"],
      ornek: {
        soru: "Üç basamaklı bir doğal sayının kendisi 11'e, rakamları çarpımı 7'ye, rakamları toplamı 17'ye tam bölünmektedir. Buna göre bu sayının rakamları çarpımı kaçtır? A) 105  B) 126  C) 135  D) 147  E) 168",
        cevap: "Rakamlar $a, b, c$: $a + b + c = 17$. 11 kuralı: $a - b + c = 0$ olsa $2b = 17$ olurdu; o hâlde $a - b + c = 11 \\Rightarrow 2b = 6 \\Rightarrow b = 3$, $a + c = 14$. Çarpım $3ac$, 7'ye bölünmeli $\\Rightarrow a$ ya da $c$ 7'dir $\\Rightarrow a = c = 7$. Sayı 737, rakamları çarpımı 147 $\\Rightarrow$ cevap D",
      },
    },
    {
      id: "bolme-bolunebilme-07-bolen-degisince",
      ad: "Bölen değişince kalan (ortak kalan / EKOK bağlantısı)",
      aciklama:
        "Bir sayının iki farklı bölene göre kalanları verilir, üçüncü bir bölene (genellikle EKOK'a) göre kalanı istenir. Kalanlar bölenlerden hep aynı miktar eksikse '+1 hilesi' devreye girer.",
      yontem: [
        "Kalanlar bölenlerden aynı miktar eksikse ($\\text{kalan} = \\text{bölen} - c$): sayıya $c$ ekle, $\\text{sayı}+c$ her bölenin katı olur.",
        "$\\text{Sayı} + c = \\text{EKOK}(\\text{bölenler}) \\cdot t$ yaz; $\\text{sayı} = \\text{EKOK} \\cdot t - c$.",
        "İstenen bölene göre yeniden düzenle: $\\text{EKOK} \\cdot t - c = \\text{EKOK} \\cdot (t-1) + (\\text{EKOK} - c) \\Rightarrow$ kalan $\\text{EKOK} - c$.",
        "Kalanlar eşitse (hepsi $k$): $\\text{sayı} = \\text{EKOK} \\cdot t + k$, kalan doğrudan $k$'dır ($k <$ yeni bölen ise).",
      ],
      celdiriciler: [
        { hata: "Kalanları toplayıp yeni kalan sanmak", uretir: "$5+7 = 12$ gibi yapıyla ilgisiz bir değer" },
        { hata: "Sayıyı $\\text{EKOK} \\cdot t - c$ yazıp kalanı $-c$ bırakmak", uretir: "Negatif 'kalan'; doğrusu $\\text{EKOK} - c$" },
        { hata: "EKOK yerine bölenlerin çarpımını almak", uretir: "Bölenler aralarında asal değilken yanlış modül (6 ve 8 için 48 almak; doğrusu 24)" },
      ],
      zorluk: "Zor",
      sikCikar: true,
      kombinasyon: ["ebob-ekok"],
      ornek: {
        soru: "Bir doğal sayı 6 ile bölündüğünde 5, 8 ile bölündüğünde 7 kalanını veriyor. Bu sayının 24 ile bölümünden kalan kaçtır?",
        cevap: "Her iki kalan bölenden 1 eksik $\\Rightarrow$ sayı$+1$ hem 6'nın hem 8'in katı, yani $\\text{EKOK}(6,8) = 24$'ün katı. Sayı $= 24t - 1 = 24(t-1) + 23 \\Rightarrow$ kalan 23",
      },
    },
  ],
};

export default kb;
