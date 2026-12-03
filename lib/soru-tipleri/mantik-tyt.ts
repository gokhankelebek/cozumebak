import type { TopicSoruTipleri } from "./types";

// MANTIK (TYT · Kümeler ve Mantık). TYT konusu etiketli, ama 2018-2025 AYT
// kâğıtlarında 6 gerçek mantık sorusu ölçüldü. Ölçülen üç gerçek eğilim:
//   • Altısında da bileşik önermenin doğruluk değeri VERİLİR, önermelerin
//     değerleri geri çıkarılır. Yön daima tersinedir; ileri hesap sorulmaz.
//   • Önermeler soyut p, q değil; bölünebilme, asallık, basamak, işaret,
//     küme üyeliği cümleleridir. Mantık kilidi açar, geri kalan sayı taramadır.
//   • Koşullu önerme baskın: 6 sorunun 5'i "ise" üzerine kurulu.
// Ordered easy→hard. Her örnek elle doğrulandı; celdiriciler gerçek sorularda
// ölçülmüş öğrenci hatalarından alındı.
const kb: TopicSoruTipleri = {
  slug: "mantik-tyt",
  durum: "verified",
  tipler: [
    {
      id: "mantik-tyt-01-bilesik-onerme-degeri",
      ad: "Bileşik önermenin doğruluk değerini hesaplama",
      aciklama:
        "Önermelerin doğruluk değerleri bilinir (ya da 5 asaldır gibi doğrudan görülür), bileşiğin değeri istenir. Sınavın ısınma tipi ama asıl işlevi altyapı olmaktır: tabloyu ezberlemeden diğer altı tipin hiçbiri çözülmez. Bilinmesi gereken tek satır: koşullu önerme yalnız $1 \\Rightarrow 0$ halinde yanlıştır.",
      yontem: [
        "Her önermenin değerini ayrı ayrı yaz ($1$ doğru, $0$ yanlış); değillenmişleri hemen çevir.",
        "İçten dışa hesapla: önce parantez, sonra $\\land$ ve $\\lor$, en son $\\Rightarrow$.",
        "Koşullu için tek kural: yalnız $1 \\Rightarrow 0$ yanlıştır, diğer üç durum doğrudur. Özellikle $0 \\Rightarrow 0$ ve $0 \\Rightarrow 1$ doğrudur.",
        "'Ancak ve ancak' başka tablodur: iki değer aynıysa doğru, farklıysa yanlıştır.",
      ],
      celdiriciler: [
        { hata: "Öncülü yanlış olan koşulluyu da yanlış saymak ($0 \\Rightarrow 0$'ı yanlış sanmak)", uretir: "Koşullunun değerini öncülün değerine eşitleyen ters sonuç" },
        { hata: "Değillemeyi içteki önermeye değil bileşiğin tamamına uygulamak", uretir: "$p \\land q'$ yerine $(p \\land q)'$ hesabı — çoğu satırda ters değer" },
        { hata: "'ise' yerine 'ancak ve ancak' tablosunu kullanmak", uretir: "$0 \\Rightarrow 1$ durumunda $1$ yerine $0$" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "$p$: \"5 bir asal sayıdır\", $q$: \"4 bir tek sayıdır\" önermeleri veriliyor. Buna göre $(p \\land q') \\Rightarrow q$ bileşik önermesinin doğruluk değeri nedir?",
        cevap: "$p = 1$, $q = 0 \\Rightarrow q' = 1 \\Rightarrow p \\land q' = 1 \\land 1 = 1 \\Rightarrow 1 \\Rightarrow 0 = 0$, yani önerme YANLIŞTIR",
      },
    },
    {
      id: "mantik-tyt-02-kosullunun-yanlisligi",
      ad: "Koşullu önermenin yanlışlığından geri çıkarım",
      aciklama:
        "Konunun bir numaralı tipi. Bir bileşik koşullunun YANLIŞ olduğu söylenir, önermelerin doğruluk değerleri istenir. Yanlışlık tek bir kapı açar: öncül doğru, hüküm yanlış. Bu tek hamle çoğu zaman bütün önermeleri kilitler — şıklardan deneme yapmaya gerek kalmaz.",
      yontem: [
        "Yanlış koşullu $\\Rightarrow$ öncül $1$, hüküm $0$. Başka ihtimal yoktur; buradan başla.",
        "Öncül 've' ile bağlıysa $1$ olması için HER bileşen $1$ olmalı — burası en çok değer kilitleyen adımdır.",
        "Hüküm 'veya' ile bağlıysa $0$ olması için HER bileşen $0$ olmalı.",
        "Öncül 'veya', hüküm 've' ise değerler tek tek kilitlenmez; o zaman durumları listele.",
        "Kilitlenen değerleri önermelerin metnine geri taşı ve sayısal koşulu çöz.",
      ],
      celdiriciler: [
        { hata: "Önermelerin doğruluk değerlerini serbest sanıp şıklardan deneme yapmak", uretir: "Tek çözümü görmeyip birden çok şıkkı 'olabilir' diye elemekte zorlanmak" },
        { hata: "Bileşiğin yanlışlığını 'içindeki önermelerin hepsi yanlış' diye okumak", uretir: "$p = q = r = 0$ dizilimi" },
        { hata: "'Ve' ile bağlı öncülün $1$ olması için birinin $1$ olmasını yeterli saymak", uretir: "$p = 1$, $q = 0$ gibi eksik kilitlenmiş, koşulu bozan dizilim" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      kombinasyon: ["sayi-basamaklari", "bolme-bolunebilme"],
      ornek: {
        soru: "$p$, $q$ ve $r$ önermeleri için $(p \\land q) \\Rightarrow r$ bileşik önermesi yanlıştır. Buna göre $p$, $q$ ve $r$'nin doğruluk değerleri sırasıyla nedir?",
        cevap: "Yanlış koşullu $\\Rightarrow$ öncül $1$, hüküm $0 \\Rightarrow p \\land q = 1 \\Rightarrow p = 1$ ve $q = 1$; $r = 0 \\Rightarrow (1, 1, 0)$ — tek çözüm",
      },
    },
    {
      id: "mantik-tyt-03-kosullunun-degili",
      ad: "Koşullu önermenin değili: $(p \\Rightarrow q)' \\equiv p \\land q'$",
      aciklama:
        "Bileşiğin içinde bir koşullunun DEĞİLİ geçer ve bu değilin doğru olduğu verilir. Kural tek satırdır: $(p \\Rightarrow q)' \\equiv p \\land q'$. Yani koşullunun değilinin doğru olması, öncülün doğru ve hükmün yanlış olduğu tek senaryoyu bırakır. Konunun en çok yanlış ezberlenen kuralı — öğrenci $p' \\land q$ der.",
      yontem: [
        "Kuralı yaz: $(p \\Rightarrow q)' \\equiv p \\land q'$. Değilin doğru olması $\\Rightarrow p = 1$, $q = 0$.",
        "Bunun neden böyle olduğunu hatırla: koşullu zaten yalnız $1 \\Rightarrow 0$'da yanlıştır; değili doğruysa koşullu yanlıştır, yani tam o durumdayız.",
        "Karşıt tersini ($q' \\Rightarrow p'$) değille karıştırma: karşıt ters, önermenin DENGİDİR, değili değil.",
        "Kilitlenen değerleri önerme metnine taşı: $p$'yi sağlayan, $q$'yu sağlamayan sayıları/elemanları tara.",
      ],
      celdiriciler: [
        { hata: "$(p \\Rightarrow q)'$ ifadesini $p' \\land q$ sanmak", uretir: "Öncül–hüküm rolleri ters; $p$'yi sağlamayıp $q$'yu sağlayanlar taranır" },
        { hata: "Değil yerine karşıt tersi ($q' \\Rightarrow p'$) almak", uretir: "Denk önermeyle çalışıp hiçbir değeri kilitleyememek" },
        { hata: "$(p \\Rightarrow q)'$ ifadesini $p' \\lor q$ sanmak (koşullunun açılımıyla karıştırmak)", uretir: "Önermenin kendisi ile değilini yer değiştirmek — tam ters senaryo" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      kombinasyon: ["kumeler-tyt", "bolme-bolunebilme"],
      ornek: {
        soru: "Bir $x$ doğal sayısı için $p$: \"$x$ çift sayıdır\", $q$: \"$x$, 6 ile bölünür\" önermeleri veriliyor. $(p \\Rightarrow q)'$ önermesi doğru olduğuna göre, $x$'in alabileceği en küçük iki basamaklı değer kaçtır?",
        cevap: "$(p \\Rightarrow q)' = 1 \\Rightarrow p = 1$ ve $q = 0 \\Rightarrow x$ çift ama 6'ya bölünmez $\\Rightarrow$ iki basamaklılar $10, 14, 16, \\ldots \\Rightarrow$ en küçüğü 10 ($10$ çift, $10 = 6 \\cdot 1 + 4$)",
      },
    },
    {
      id: "mantik-tyt-04-de-morgan",
      ad: "De Morgan: bileşik önermenin değili",
      aciklama:
        "Değilleme parantezin dışındadır: $(p \\lor q)'$ ya da $(p \\land q)'$. Kural bağlacı da çevirir: $(p \\lor q)' \\equiv p' \\land q'$, $(p \\land q)' \\equiv p' \\lor q'$. Değillenmiş 'veya' iki yasağa birden çevrilir ve iki değeri birden kilitler — sorunun asıl gücü buradadır. Öğrenci değili yalnız ilk bileşene uygular, bir yasağı kaçırır.",
      yontem: [
        "Değili parantezin İÇİNE dağıt ve bağlacı çevir: 'veya' → 've', 've' → 'veya'.",
        "Değillenmiş 'veya' doğruysa iki bileşen de yanlıştır: iki yasak birden elde edersin.",
        "Değillenmiş 've' doğruysa yalnız en az biri yanlıştır: tek değer kilitlenmez, durumları ayır.",
        "Elde ettiğin yasakları önerme metnine taşı ve kalan tek dağılımı seç.",
      ],
      celdiriciler: [
        { hata: "Değillemeyi parantezin yalnız ilk bileşenine uygulamak", uretir: "$p' \\lor q$ hesabı — ikinci yasak hiç kurulmaz, çözüm tekleşmez" },
        { hata: "$(p \\lor q)'$ ifadesini $p' \\lor q'$ sanmak (bağlacı çevirmemek)", uretir: "'Veya' kalınca $p$ ile $q$'dan yalnız birinin yanlış olduğu gevşek koşul" },
        { hata: "$(p \\land q)'$ ifadesini $p' \\land q'$ sanmak", uretir: "İki yasak birden — oysa yalnız birinin yanlış olması yeterlidir; doğru dağılımlar elenir" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      kombinasyon: ["kumeler-tyt"],
      ornek: {
        soru: "$p$, $q$ ve $r$ önermeleri için $(p \\lor q)' \\land r$ bileşik önermesi doğrudur. Buna göre $p$, $q$ ve $r$'nin doğruluk değerleri sırasıyla nedir?",
        cevap: "'Ve' ile bağlı bileşik doğru $\\Rightarrow (p \\lor q)' = 1$ ve $r = 1$; $(p \\lor q)' \\equiv p' \\land q' = 1 \\Rightarrow p = 0$ ve $q = 0 \\Rightarrow (0, 0, 1)$",
      },
    },
    {
      id: "mantik-tyt-05-sayi-ozellikli-onermeler",
      ad: "Önermeler sayı özelliği olunca (değeri kilitle, sayıyı tara)",
      aciklama:
        "Önermeler bölünebilme, asallık, tek-çift ya da basamak cümleleridir; bileşiğin doğruluk değeri verilir ve sayının kendisi (ya da tüm değerlerinin toplamı) istenir. Soru iki katmanlıdır: önce mantık değerleri kilitler, sonra geriye basit bir tarama kalır. $(p \\lor q) \\Rightarrow (p \\land q)$ kalıbı ölçülen kâğıtlarda birden çok kez göründü: yanlış olması 'tam olarak biri doğru' demektir.",
      yontem: [
        "Önce mantığı bitir: bileşiğin verilen değerinden $p$ ve $q$'nun değerlerini kilitle; sayıya hiç bakma.",
        "$(p \\lor q) \\Rightarrow (p \\land q)$ yanlışsa: $p \\lor q = 1$ ama $p \\land q = 0 \\Rightarrow$ tam olarak biri doğrudur.",
        "Kilitlenen değeri cümleye çevir: '$p$ doğru, $q$ yanlış' $\\Rightarrow$ 3'e bölünür ama 4'e bölünmez.",
        "Verilen aralıkta koşulu sağlayan TÜM sayıları listele — soru 'değerlerinin toplamı' derse tek çözüm arama.",
        "İkisini birden sağlayan sayıları listeden at; en sık yapılan hata onları içeride bırakmaktır.",
      ],
      celdiriciler: [
        { hata: "'Bileşik yanlıştır' bilgisini '$p$ de $q$ da yanlıştır' diye okumak", uretir: "Hiçbir koşulu sağlamayan sayıların toplamı — tümleyen listenin cevabı" },
        { hata: "Tüm çözümleri toplamak yerine ilk bulduğu sayıyı işaretlemek", uretir: "Listenin en küçük elemanı, şıkta hazır bekler" },
        { hata: "İkisini birden sağlayan sayıyı da listeye katmak", uretir: "Doğru cevap + o sayı kadar fazla toplam" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      kombinasyon: ["bolme-bolunebilme", "sayi-basamaklari", "tek-cift-sayilar", "asal-carpanlar-bolen-sayisi"],
      ornek: {
        soru: "Bir $A$ doğal sayısı için $p$: \"$A$, 3 ile bölünür\", $q$: \"$A$, 4 ile bölünür\" önermeleri veriliyor. $(p \\lor q) \\Rightarrow (p \\land q)$ önermesi yanlış ve $20 < A < 30$ olduğuna göre, $A$'nın alabileceği değerlerin toplamı kaçtır?",
        cevap: "Yanlış $\\Rightarrow p \\lor q = 1$, $p \\land q = 0 \\Rightarrow$ tam olarak biri doğru. 21–29 arasında 3'ün katları 21, 24, 27; 4'ün katları 24, 28; ikisini birden sağlayan 24 elenir $\\Rightarrow \\{21, 27, 28\\} \\Rightarrow 21 + 27 + 28 = 76$",
      },
    },
    {
      id: "mantik-tyt-06-ic-ice-kosullu",
      ad: "İç içe koşullu önerme (parantez yeri)",
      aciklama:
        "Koşullu, koşullunun içine girer: $p \\Rightarrow (q \\Rightarrow r)$ gibi. Yanlışlık kuralı iki kez uygulanır ve üç önermeyi tek bir dizilime çiviler. Parantezin yeri sonucu değiştirir: $p \\Rightarrow (q \\Rightarrow r)$ yanlışsa tek çözüm vardır, $(p \\Rightarrow q) \\Rightarrow r$ yanlışsa üç dizilim kalır. Soldan sağa okumak burada kaybettirir.",
      yontem: [
        "Parantezi işaretle; hangi koşullunun dışta olduğunu belirle. İşlem içten dışa değil, DIŞTAN içe çözülür.",
        "Dıştaki koşullu yanlış $\\Rightarrow$ öncülü $1$, hükmü $0$. Hüküm bir koşulluysa aynı kuralı ona da uygula.",
        "$p \\Rightarrow (q \\Rightarrow r)$ yanlış $\\Rightarrow p = 1$ ve $(q \\Rightarrow r) = 0 \\Rightarrow q = 1$, $r = 0$. Üç değer de kilitlenir.",
        "$(p \\Rightarrow q) \\Rightarrow r$ yanlış $\\Rightarrow (p \\Rightarrow q) = 1$ ve $r = 0$; bu $(p, q)$ için üç ihtimal bırakır — tek çözüm bekleme.",
      ],
      celdiriciler: [
        { hata: "Parantezi göz ardı edip soldan sağa okumak", uretir: "$p \\Rightarrow (q \\Rightarrow r)$ ile $(p \\Rightarrow q) \\Rightarrow r$'yi aynı sanmak; tek çözüm yerine üç dizilim (ya da tersi)" },
        { hata: "İç içe koşullunun yanlışlığını 'hepsi yanlış' sanmak", uretir: "$p = q = r = 0$" },
        { hata: "Dıştaki koşulludan $p = 1$'i çıkarıp içteki koşullunun $0$ olması gerektiğini atlamak", uretir: "$q$ ile $r$'yi serbest bırakıp şık taramasına düşmek" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      kombinasyon: ["bolme-bolunebilme", "sayi-basamaklari"],
      ornek: {
        soru: "$p$, $q$ ve $r$ önermeleri için $p \\Rightarrow (q \\Rightarrow r)$ bileşik önermesi yanlıştır. Buna göre $p$, $q$ ve $r$'nin doğruluk değerleri sırasıyla nedir?",
        cevap: "Dıştaki koşullu yanlış $\\Rightarrow p = 1$ ve $(q \\Rightarrow r) = 0$; içteki koşullu yanlış $\\Rightarrow q = 1$ ve $r = 0 \\Rightarrow (1, 1, 0)$. Not: $(p \\Rightarrow q) \\Rightarrow r$ yanlış olsaydı $r = 0$ ve $p \\Rightarrow q = 1$ olur, $(p, q)$ için $(0, 0)$, $(0, 1)$, $(1, 1)$ üç ihtimali kalırdı",
      },
    },
    {
      id: "mantik-tyt-07-atama-ve-uyelik",
      ad: "Önermeler atama ya da küme üyeliği olunca",
      aciklama:
        "Önermeler 'Ali'nin kalemi kırmızıdır' ya da '$x$, $A \\cap B$ kümesinin elemanıdır' gibi cümlelerdir; bileşiğin doğruluk değeri verilip dağılım veya elemanın yeri istenir. Mantık yasakları üretir, birebir eşleme kısıtı ya da küme yapısı gerisini tamamlar. Ölçülen kâğıtlarda mantığın permütasyon ve kümelerle kaynaştığı yer burasıdır.",
      yontem: [
        "Her önermeyi tabloya çevir: kim–ne (ya da eleman–küme) satır sütun olsun.",
        "Bileşiğin değerinden yasakları çıkar; değillenmiş 'veya' varsa De Morgan ile iki yasağa aç.",
        "Birebir dağıtım kısıtını kullan: bir renk tek kişiye, bir kişiye tek renk. Yasaklardan sonra kalan tek dağılımı seç.",
        "Küme üyeliğinde anlamı aç: $x \\notin A \\cap B$ demek 'ikisinde birden yok' demektir, 'ikisinde de yok' demek DEĞİLDİR.",
      ],
      celdiriciler: [
        { hata: "Değillemeyi 'veya'nın yalnız bir bileşenine uygulamak", uretir: "Tek yasakla çalışıp birden çok dağılımı geçerli sanmak" },
        { hata: "Birebir eşleme kısıtını kullanmamak", uretir: "Yasakları sağlayan ama aynı rengi iki kişiye veren dağılımlar" },
        { hata: "$x \\notin A \\cap B$ ifadesini '$x$ ne $A$'da ne $B$'de' diye okumak", uretir: "Birleşim üyeliğini de eleyip elemana yer bırakmamak (çözümsüz sanmak)" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      kombinasyon: ["permutasyon-kombinasyon-tyt", "kumeler-tyt"],
      ornek: {
        soru: "Ali, Berk ve Can'a kırmızı, mavi ve yeşil kalemler birebir dağıtılıyor. $p$: \"Ali'nin kalemi kırmızıdır\", $q$: \"Berk'in kalemi mavidir\" önermeleri için $(p \\lor q)'$ önermesi doğrudur ve Can'ın kalemi yeşildir. Buna göre Ali'nin kalemi hangi renktir?",
        cevap: "$(p \\lor q)' = 1 \\Rightarrow p' \\land q' = 1 \\Rightarrow$ Ali kırmızı DEĞİL ve Berk mavi DEĞİL. Can yeşil $\\Rightarrow$ Ali'ye kalan kırmızı veya mavi; kırmızı yasak $\\Rightarrow$ Ali MAVİ, Berk kırmızı (Berk mavi değil koşulu sağlanır)",
      },
    },
    {
      id: "mantik-tyt-08-dizilim-onermeleri",
      ad: "Önermeler dizilim koşulu olunca (sıradaki yerleri bulma)",
      aciklama:
        "Yan yana dizilmiş kişi ya da nesneler için 'X ile Y arasında tam k kişi vardır' biçiminde önermeler verilir; bileşik önermenin doğruluk değeri bilinir ve dizilimle ilgili bir soru sorulur. Önce mantık adımıyla her önermenin değeri bulunur, sonra doğru olanlar konum koşuluna, yanlış olanlar yasağa çevrilir.",
      yontem: [
        "Bileşik önermeden her önermenin değerini çıkar: $(p \\land q) \\Rightarrow r$ yanlışsa $p$ ve $q$ doğru, $r$ yanlıştır.",
        "Doğru önermeleri konum farkına çevir: arada tam 1 kişi varsa sıra numaraları 2 farklıdır.",
        "En kısıtlı kişiyi yerleştir (iki koşulda birden geçen kişi).",
        "Yanlış önermeyi yasak olarak uygula ve kalan yerleri doldur; dizilimin ayna görüntüsü aynı cevabı verir.",
      ],
      celdiriciler: [
        { hata: "Yanlış olan $r$ önermesini doğru gibi kullanmak", uretir: "N" },
        { hata: "'Arasında tam 1 kişi var' ifadesini yan yana olmak diye okumak", uretir: "L" },
        { hata: "Koşullu önermenin yanlışlığında öncülü de yanlış almak", uretir: "Tek dizilime inmeyen, belirsiz sonuç" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      kombinasyon: ["permutasyon-kombinasyon-tyt"],
      ornek: {
        soru: "$K$, $L$, $M$, $N$ ve $P$ adlı beş kişi yan yana dizilmiştir. $p$: \"$K$ ile $L$ arasında tam olarak 1 kişi vardır\", $q$: \"$L$ ile $M$ arasında tam olarak 1 kişi vardır\", $r$: \"$M$ ile $N$ yan yanadır\" önermeleri veriliyor. $(p \\land q) \\Rightarrow r$ önermesi yanlış olduğuna göre $M$'nin hemen yanında kim durmaktadır? A) $K$  B) $L$  C) $N$  D) $P$  E) Belirlenemez",
        cevap: "Koşullu yanlış $\\Rightarrow p$ ve $q$ doğru, $r$ yanlış. $K$ ve $M$, $L$'den ikişer sıra uzakta $\\Rightarrow L$ ortada (3.), $K$ ve $M$ uçlarda. $M$ uçta olduğundan tek komşusu vardır; $r$ yanlış olduğu için bu kişi $N$ değildir, $L$ ve $K$ da değildir $\\Rightarrow P$. Dizilim: $M\\ P\\ L\\ N\\ K$ (ya da tersi) $\\Rightarrow$ cevap D",
      },
    },
    {
      id: "mantik-tyt-09-sayi-turu-onermeleri",
      ad: "Önermeler sayı türü olunca (rasyonel, irrasyonel, tam sayı)",
      aciklama:
        "Önermeler '$a$ irrasyoneldir', '$a \\cdot b$ rasyoneldir', '$\\frac{b}{c}$ tam sayıdır' gibi sayı türü cümleleridir. Bileşik önermenin doğruluk değeri verilir; şıklardaki sayı üçlülerinden hangisinin uyduğu sorulur. Önce mantık adımıyla her önermenin değeri bulunur, sonra şıklar köklü sayı işlemleriyle taranır.",
      yontem: [
        "Bileşik önermeyi çöz: $(p \\Rightarrow q') \\lor r$ yanlışsa $p$ doğru, $q'$ yanlış ($q$ doğru) ve $r$ yanlıştır.",
        "Koşulları sade yaz: $a$ irrasyonel, $a \\cdot b$ rasyonel, $\\frac{b}{c}$ tam sayı değil.",
        "Kökleri sadeleştir ($\\sqrt{12} = 2\\sqrt{3}$, $\\sqrt{27} = 3\\sqrt{3}$) ve her şıkta çarpımı ve bölümü hesapla.",
        "Üç koşulu birlikte sağlayan tek şıkkı seç.",
      ],
      celdiriciler: [
        { hata: "$r$'yi doğru almak ($\\frac{b}{c}$ tam sayı olan şıkkı seçmek)", uretir: "A ya da E" },
        { hata: "$q'$ yanlışken $q$'yu da yanlış almak ($a \\cdot b$ irrasyonel aramak)", uretir: "D" },
        { hata: "Koşullu önermenin yanlışlığında $p$'yi yanlış almak ($a$ rasyonel aramak)", uretir: "C" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "$a$, $b$ ve $c$ gerçel sayıları ile ilgili $p$: \"$a$ sayısı bir irrasyonel sayıdır\", $q$: \"$a \\cdot b$ sayısı bir rasyonel sayıdır\", $r$: \"$\\frac{b}{c}$ sayısı bir tam sayıdır\" önermeleri veriliyor. $(p \\Rightarrow q') \\lor r$ önermesi yanlış olduğuna göre $a$, $b$ ve $c$ sayıları sırasıyla aşağıdakilerden hangisi olabilir? A) $\\sqrt{2}, \\sqrt{8}, \\sqrt{2}$  B) $\\sqrt{3}, \\sqrt{12}, \\sqrt{27}$  C) $2, \\sqrt{2}, \\sqrt{8}$  D) $\\sqrt{5}, \\sqrt{10}, \\sqrt{40}$  E) $\\sqrt{6}, \\sqrt{6}, \\sqrt{6}$",
        cevap: "$p$ doğru, $q$ doğru, $r$ yanlış: $a$ irrasyonel, $a \\cdot b$ rasyonel, $\\frac{b}{c}$ tam sayı değil. A: $4$ rasyonel ama $\\frac{\\sqrt{8}}{\\sqrt{2}} = 2$ tam sayı ✗. B: $\\sqrt{3} \\cdot \\sqrt{12} = 6$ rasyonel, $\\frac{\\sqrt{12}}{\\sqrt{27}} = \\frac{2}{3}$ tam sayı değil ✓. C: $a$ rasyonel ✗. D: $\\sqrt{50}$ irrasyonel ✗. E: bölüm $1$ ✗ $\\Rightarrow$ cevap B",
      },
    },
  ],
};

export default kb;
