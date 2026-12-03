import type { TopicSoruTipleri } from "./types";

// Sayı Problemleri (TYT · Problemler). Teacher's catalogue of how ÖSYM asks
// this topic. TYT'nin en büyük bloğunun çekirdeği: sözel cümleyi denkleme
// çevirme becerisi. Ordered easy→hard. Every örnek is hand-verified;
// celdiriciler map each classic wrong answer to the exact mistake behind it.
const kb: TopicSoruTipleri = {
  slug: "sayi-problemleri",
  durum: "verified", // → "verified" after teacher sign-off
  tipler: [
    {
      id: "sayi-problemleri-01-denkleme-cevirme",
      ad: "Cümleyi denkleme çevirme (katının fazlası/eksiği)",
      aciklama:
        "'Bir sayının 3 katının 5 fazlası 26'dır' tipi tek bilinmeyenli çeviri sorusu. Konunun kapı sorusu; kat=çarpma, fazlası/eksiği=toplama-çıkarma sözlüğü her şeyi belirler.",
      yontem: [
        "Aranan sayıya $x$ de; cümleyi SOLDAN SAĞA parça parça çevir.",
        "'3 katının 5 fazlası' = $3x+5$ (önce kat, sonra fazlası).",
        "Denklemi çöz, sonucu cümleye geri koyup sağla.",
      ],
      celdiriciler: [
        { hata: "'Katının fazlası'nı '$(x+5)$'in 3 katı' diye okumak: $3(x+5)=26$", uretir: "$x=\\frac{11}{3}$ — tam çıkmayan değer, en yakın şıkka savrulma" },
        { hata: "Sayı istenirken 3 katını işaretlemek", uretir: "7 yerine 21" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      kombinasyon: ["birinci-derece-denklem-tyt"],
      ornek: { soru: "Bir sayının 3 katının 5 fazlası 26 ise bu sayı kaçtır?", cevap: "$3x+5=26 \\Rightarrow 3x=21 \\Rightarrow x=7$ (sağlama: $3 \\cdot 7+5=26$)" },
    },
    {
      id: "sayi-problemleri-02-ardisik-sayilar",
      ad: "Ardışık sayılar (toplamdan sayı bulma)",
      aciklama:
        "Ardışık üç-dört sayının toplamı verilir, biri istenir. Kritik ayrım: ardışık TAM sayılar 1'er, ardışık TEK/ÇİFT sayılar 2'şer artar.",
      yontem: [
        "Ardışık tam sayılar: $x$, $x+1$, $x+2$ — tek/çift ise $x$, $x+2$, $x+4$.",
        "Toplamı denkleme dök, $x$'i çöz.",
        "İstenen 'en büyük' mü 'ortanca' mı — $x$'i değil onu ver.",
      ],
      celdiriciler: [
        { hata: "Tek sayıları $x$, $x+1$, $x+2$ diye 1'er artırmak", uretir: "$3x+3=45$'ten $x=14$ — tek olmayan sayı" },
        { hata: "En büyük istenirken en küçüğü ($x$'i) işaretlemek", uretir: "17 yerine 13" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      kombinasyon: ["ardisik-sayilar"],
      ornek: { soru: "Ardışık üç tek sayının toplamı 45 ise en büyüğü kaçtır?", cevap: "$x+(x+2)+(x+4)=45 \\Rightarrow 3x+6=45$, $x=13 \\Rightarrow$ en büyük 17 ($13+15+17=45$)" },
    },
    {
      id: "sayi-problemleri-03-toplam-fark",
      ad: "Toplam–fark tipi (iki bilinmeyenli sistem)",
      aciklama:
        "İki sayının toplamı ve farkı (ya da biri diğerinin katı) verilir. İki denklemli sistemin en yumuşak hâli; taraf tarafa toplamak bilinmeyeni anında düşürür.",
      yontem: [
        "Büyüğe $x$, küçüğe $y$ de: $x+y = 40$, $x-y = 12$.",
        "Taraf tarafa topla: $2x = 52 \\Rightarrow x = 26$.",
        "Pratik formül: büyük = $\\frac{\\text{toplam}+\\text{fark}}{2}$, küçük = $\\frac{\\text{toplam}-\\text{fark}}{2}$.",
      ],
      celdiriciler: [
        { hata: "Formülü ters kullanıp büyüğü $\\frac{\\text{toplam}-\\text{fark}}{2}$ ile hesaplamak", uretir: "26 yerine küçük sayı 14" },
        { hata: "Toplamın yarısına farkın tamamını eklemek ($20+12$)", uretir: "32" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: { soru: "İki sayının toplamı 40, farkı 12 ise büyük sayı kaçtır?", cevap: "Büyük = $\\frac{40+12}{2} = 26$ (sağlama: $26+14=40$, $26-14=12$)" },
    },
    {
      id: "sayi-problemleri-04-kesir-zinciri",
      ad: "Kesir problemleri ('kalanın ...si' zinciri)",
      aciklama:
        "Para/elma/yakıt hikâyesi: önce bütünün bir kesri, sonra KALANIN bir kesri harcanır, kalan miktar verilir. Tuzağın tamamı 'kalanın' kelimesinde gizlidir.",
      yontem: [
        "Bütüne $x$ de. Her adımda KALAN kesri çarp: $\\frac{1}{3}$ harcandıysa kalan $\\frac{2}{3} \\cdot x$.",
        "'Kalanın $\\frac{1}{4}$'ü' $\\Rightarrow$ elde kalan $\\frac{3}{4} \\cdot \\frac{2}{3} \\cdot x = \\frac{x}{2}$.",
        "Son kalanı verilen sayıya eşitle, $x$'i çöz; adım adım geri sağla.",
      ],
      celdiriciler: [
        { hata: "'Kalanın $\\frac{1}{4}$'ünü' bütünün $\\frac{1}{4}$'ü sanıp $1-\\frac{1}{3}-\\frac{1}{4}=\\frac{5}{12}$ ile kurmak", uretir: "$\\frac{5}{12}x=36$'dan $x=86{,}4$ — tam çıkmayan değer" },
        { hata: "İlk harcamadan sonraki ara kalanı cevap sanmak", uretir: "72 yerine 48" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      kombinasyon: ["rasyonel-sayilar", "oran-oranti-tyt"],
      ornek: {
        soru: "Bir kişi parasının önce $\\frac{1}{3}$'ünü, sonra kalanın $\\frac{1}{4}$'ünü harcıyor; geriye 36 TL kalıyor. Başlangıçtaki parası kaç TL'dir?",
        cevap: "Kalan = $\\frac{2}{3} \\cdot \\frac{3}{4} \\cdot x = \\frac{x}{2} = 36 \\Rightarrow x=72$ (sağlama: 72→24 harca, 48 kalır→12 harca, 36 kalır)",
      },
    },
    {
      id: "sayi-problemleri-05-basamak",
      ad: "Basamak problemleri (rakamları yer değiştirme)",
      aciklama:
        "İki basamaklı sayının rakamları yer değişince sayının 27 artması/azalması tipi. Fark HER ZAMAN $9(b-a)$'dır; bunu bilen soruyu 20 saniyede bitirir.",
      yontem: [
        "Sayıyı $10a+b$, yer değiştirmişini $10b+a$ yaz.",
        "Fark: $(10b+a)-(10a+b) = 9(b-a)$ — artışı buna eşitle.",
        "Rakam toplamı denklemiyle birleştirip $a$ ve $b$'yi çöz; $a$ rakam olmalı ($1$–$9$).",
      ],
      celdiriciler: [
        { hata: "Artışı ters yönde yazmak: $(10a+b)-(10b+a)=27$ kurmak", uretir: "$b-a=-3$'ten 63 — yani yer değiştirmiş sayının kendisi" },
        { hata: "9 parantezini görmeyip $b-a=27$ sanmak", uretir: "$b=15$ gibi rakam olamayacak değer" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      kombinasyon: ["sayi-basamaklari"],
      ornek: {
        soru: "İki basamaklı bir sayının rakamları yer değiştirince sayı 27 artıyor. Rakamları toplamı 9 ise bu sayı kaçtır?",
        cevap: "$9(b-a)=27 \\Rightarrow b-a=3$; $a+b=9 \\Rightarrow b=6$, $a=3 \\Rightarrow$ sayı 36 (sağlama: $63-36=27$)",
      },
    },
    {
      id: "sayi-problemleri-06-bolme-ozdesligi",
      ad: "Bölme özdeşliğiyle sayı bulma (bölüm–kalan)",
      aciklama:
        "'Büyük sayı küçüğe bölününce bölüm 4, kalan 7' tipi: bölme özdeşliği B = bölen⋅bölüm + kalan ile ikinci bilgi (fark/toplam) birleştirilir.",
      yontem: [
        "Özdeşliği yaz: Büyük = $4 \\cdot$ küçük $+ 7$.",
        "İkinci bilgiyi denkleme dök: Büyük $-$ küçük $= 58$.",
        "Yerine koy: $4k+7-k = 58 \\Rightarrow k$'yı çöz. Kalan < bölen kontrolünü yap.",
      ],
      celdiriciler: [
        { hata: "Kalanı çıkarmak: Büyük = $4k-7$ yazmak", uretir: "$3k-7=58$'den tam çıkmayan $k$" },
        { hata: "Farkı toplam okuyup Büyük + küçük = 58 kurmak", uretir: "$5k+7=58$'den kesirli değer" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      kombinasyon: ["bolme-bolunebilme"],
      ornek: {
        soru: "İki sayının farkı 58'dir. Büyük sayı küçüğe bölününce bölüm 4, kalan 7 oluyor. Küçük sayı kaçtır?",
        cevap: "$B=4k+7$ ve $B-k=58 \\Rightarrow 3k+7=58$, $k=17$ (sağlama: $B=75=4 \\cdot 17+7$, $75-17=58$, kalan $7<17$)",
      },
    },
    {
      id: "sayi-problemleri-08-ayni-uzunluk-iki-yazim",
      ad: "Aynı uzunluğu farklı sıralardan yazma (bilinmeyenler sadeleşir)",
      aciklama:
        "Bir duvara, rafa ya da şeride eş parçalar birkaç sıra hâlinde yerleştirilir; her sıra aynı toplam genişliği verir. Parçanın kenarı ve parçalar arası boşluk bilinmez, ama sıralar birbirine eşitlenince bu bilinmeyenler sadeleşir ve istenen uzaklık tek başına kalır. Öğrenciyi yanıltan şey 'veri eksik' duygusudur.",
      yontem: [
        "Parçanın kenarına $s$, komşu parçalar arası boşluğa $d$ de.",
        "Her sıra için toplam genişliği yaz (kenar boşlukları + parçalar + ara boşluklar).",
        "İki sırayı eşitleyip $d$'yi $s$ cinsinden bul.",
        "Üçüncü sırada yerine koy; $s$ sadeleşir ve istenen uzaklık sayı olarak çıkar.",
      ],
      celdiriciler: [
        { hata: "Son sırayı simetrik sanıp soldaki uzaklığı aynen yazmak", uretir: "6" },
        { hata: "Üçüncü sırada ara boşluğu bir kez saymak", uretir: "$s$'ye bağlı, sabit olmayan bir sonuç" },
        { hata: "$s$ ve $d$ bilinmediği için sorunun çözülemeyeceğini düşünmek", uretir: "Boş bırakılan soru" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      kombinasyon: ["birinci-derece-denklem-tyt"],
      ornek: {
        soru: "Dikdörtgen bir duvara eş kare tablolar üç sıra hâlinde asılmıştır. Birinci sırada bir tablo vardır ve duvarın sol ve sağ kenarına uzaklığı 40'ar cm'dir. İkinci sırada iki tablo vardır; soldaki tablo sol kenara 26 cm, sağdaki tablo sağ kenara 22 cm uzaklıktadır. Üçüncü sırada üç tablo vardır ve soldaki tablo sol kenara 6 cm uzaklıktadır. İkinci ve üçüncü sırada yan yana duran tablolar arasındaki uzaklıklar birbirine eşittir. Üçüncü sırada sağdaki tablonun duvarın sağ kenarına uzaklığı kaç cm'dir?",
        cevap: "Tablo kenarı $s$, ara boşluk $d$ olsun. $80 + s = 48 + 2s + d \\Rightarrow d = 32 - s$. Üçüncü sıra: $6 + 3s + 2d + x = 80 + s \\Rightarrow x = 74 - 2s - 2(32 - s) = 10$ cm",
      },
    },
    {
      id: "sayi-problemleri-09-sira-sutun-duzeni",
      ad: "Sıra–sütun düzeni (iki farklı çıkarma aynı sonucu verir)",
      aciklama:
        "Nesneler eşit sıralar ve sütunlar hâlinde dizilidir; toplam sayı bilinir. İki farklı çıkarma planının (birkaç sıra ve sütun) aynı sayıda nesne bıraktığı söylenir. Bu eşitlik sıra ile sütun arasında bir bağıntı verir; toplam sayıyla birlikte düzen bulunur.",
      yontem: [
        "Sıra sayısına $r$, sütun sayısına $c$ de: $r \\cdot c$ toplamı verir.",
        "$a$ sıra ve $b$ sütun çıkınca $(r - a)(c - b)$ nesne kalır; iki planı eşitle.",
        "Açınca $r \\cdot c$ sadeleşir ve $r$ ile $c$ arasında doğrusal bir bağıntı kalır.",
        "Bağıntıyı çarpımda yerine koy, düzeni bul ve kalanı hesapla.",
      ],
      celdiriciler: [
        { hata: "Çıkarılan sıra ve sütunun kesişimindeki nesneleri iki kez saymak", uretir: "27" },
        { hata: "Çıkarılanların sayısını cevap diye vermek", uretir: "36" },
        { hata: "Kalanı $(r - a) \\cdot c$ diye hesaplayıp sütunu unutmak", uretir: "33" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      kombinasyon: ["birinci-derece-denklem-tyt"],
      ornek: {
        soru: "Bir fidanlıkta 66 fidan, her sırada eşit sayıda ve her sütunda eşit sayıda fidan olacak biçimde dikilmiştir. Bahçıvan, 3 sıradaki ve 1 sütundaki tüm fidanları ya da 1 sıradaki ve 5 sütundaki tüm fidanları sökerse geriye aynı sayıda fidan kalacağını hesaplıyor. Buna göre geriye kaç fidan kalır? A) 27  B) 30  C) 33  D) 36  E) 40",
        cevap: "$(r - 3)(c - 1) = (r - 1)(c - 5) \\Rightarrow -r - 3c + 3 = -5r - c + 5 \\Rightarrow c = 2r - 1$. $r(2r - 1) = 66 \\Rightarrow r = 6$, $c = 11$. Kalan: $3 \\cdot 10 = 30$ (kontrol: $5 \\cdot 6 = 30$) $\\Rightarrow$ cevap B",
      },
    },
    {
      id: "sayi-problemleri-10-iki-sayim-bir-butun",
      ad: "Aynı bütün için iki sayım (toplam kullanım ve farklı öge sayısı)",
      aciklama:
        "Bir bütünün kesirle verilen kısımları birer, ikişer, üçer kez kullanılır. İki ayrı sayım verilir: toplam kullanım sayısı ve en az bir kez kullanılan farklı öge sayısı. Bu iki sayım iki denklem verir; bütün bulunur ve hiç kullanılmayan ögeler istenir.",
      yontem: [
        "Bütüne $n$, bilinmeyen gruba $x$ de; 'kalanın kesri'ni bütüne çevir (kalan $\\frac{3n}{4}$'ün $\\frac{1}{3}$'ü $\\frac{n}{4}$'tür).",
        "Kullanım denklemi: her grup, kullanım sayısıyla çarpılır.",
        "Farklı öge denklemi: her grup bir kez sayılır.",
        "İki denklemden $n$'yi bul; kullanılmayan = $n -$ farklı öge sayısı.",
      ],
      celdiriciler: [
        { hata: "Farklı kitap sayısını cevap diye vermek", uretir: "34" },
        { hata: "Üçer kez alınan kitap sayısında durmak", uretir: "10" },
        { hata: "Toplam kitap sayısında durmak", uretir: "48" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "Bir kitaplıktaki kitapların $\\frac{1}{4}$'ü birer kez, geriye kalan kitapların $\\frac{1}{3}$'ü ikişer kez, bazı kitaplar da üçer kez ödünç alınmıştır. Toplam 66 ödünç alma işlemi yapılmış ve 34 farklı kitap ödünç alınmıştır. Buna göre kitaplıktaki kaç kitap hiç ödünç alınmamıştır? A) 10  B) 14  C) 24  D) 34  E) 48",
        cevap: "$n$ kitap, $x$ tanesi üçer kez. İkişer kez alınanlar: $\\frac{3n}{4} \\cdot \\frac{1}{3} = \\frac{n}{4}$. $\\frac{n}{4} + 2 \\cdot \\frac{n}{4} + 3x = 66$ ve $\\frac{n}{4} + \\frac{n}{4} + x = 34 \\Rightarrow x = 34 - \\frac{n}{2} \\Rightarrow \\frac{3n}{4} + 102 - \\frac{3n}{2} = 66 \\Rightarrow n = 48$. Alınmayan: $48 - 34 = 14 \\Rightarrow$ cevap B",
      },
    },
    {
      id: "sayi-problemleri-11-toplamdan-yerlesim-olamaz",
      ad: "Toplam bilgisinden yerleşimi çıkarma ('hangisi olamaz')",
      aciklama:
        "Numaralı odalar, dolaplar ya da kutular iki sıraya rastgele dizilmiştir; iki kişi çıkışa doğru yürürken önünden geçtiği numaraları toplar ve toplamlar verilir. Kişilerin kendi numaralarının toplamının hangi değeri alamayacağı sorulur. Büyük toplam yerleşimi neredeyse tek biçimde kilitler; küçük toplam birkaç duruma ayrılır.",
      yontem: [
        "Büyük toplamdan başla: en fazla kaç odanın önünden geçilebildiğine bak ve o toplamı veren numaraları bul.",
        "Bu numaralar bir sırayı doldurur; o kişinin kendi odası sıranın sonundadır.",
        "Küçük toplamı parçalarına ayır ve her parçalanış için ikinci kişinin olası odalarını yaz.",
        "Bütün olası toplamları listele; şıklarda listede olmayan değer cevaptır.",
      ],
      celdiriciler: [
        { hata: "Küçük toplamın tek parçalanışını (yalnızca 4) düşünmek", uretir: "6" },
        { hata: "İki kişinin aynı sırada olabileceğini kontrol etmeden varsaymak", uretir: "Olmayan durumlardan gelen fazladan toplamlar" },
        { hata: "Geçilen odaların numaralarını kişilerin kendi numaraları sanmak", uretir: "Toplamları 4 ve 11 ile aramak" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      kombinasyon: ["mantik-tyt"],
      ornek: {
        soru: "Bir koridorun iki yanında üçer oda vardır ve odalar 1'den 6'ya kadar rakamlarla rastgele numaralandırılmıştır. Koridorun bir ucunda çıkış kapısı bulunur. Farklı odalarda kalan Ece ve Defne odalarından çıkıp çıkışa doğru yürümüş; kendi odaları hariç, kendi sıralarında önünden geçtikleri odaların numaralarını toplayarak biri 4, diğeri 11 sayısını bulmuştur. Buna göre Ece ve Defne'nin oda numaralarının toplamı aşağıdakilerden hangisi olamaz? A) 3  B) 4  C) 5  D) 6  E) 7",
        cevap: "11 yalnızca $5 + 6$ ile olur: bu kişi sırasının en sonundadır, önünde 5 ve 6 vardır, kendi odası $x \\in \\{1, 2, 3, 4\\}$. Diğer kişi karşı sıradadır (aynı sırada önünden 5 ya da 6 geçerdi). $4 = 4$ ise $x$ ile diğer oda $\\{1, 2, 3\\}$ içinden: toplam 3, 4 ya da 5. $4 = 1 + 3$ ise odalar 2 ve 4: toplam 6. Olası toplamlar 3, 4, 5, 6 $\\Rightarrow$ cevap E) 7",
      },
    },
    {
      id: "sayi-problemleri-07-esitsizlik-en-az-en-cok",
      ad: "En az / en çok — eşitsizlikli sayı sorusu",
      aciklama:
        "Toplam sabitken 'b en az kaçtır?' tipi. Denklem değil sınır mantığı ister: koşulu eşitsizliğe çevirip tam sayı sınırına yuvarlamak. TYT'nin eleyici sorusu.",
      yontem: [
        "Koşulu eşitsizlik olarak yaz: $a < b$ ve $a+b = 27$.",
        "$a$'yı yok et: $a = 27-b \\Rightarrow 27-b < b \\Rightarrow b > 13{,}5$.",
        "Tam sayı sınırına DOĞRU yönde yuvarla: $b$ en az 14. Uç değeri sağlayarak kontrol et.",
      ],
      celdiriciler: [
        { hata: "$13{,}5$'i aşağı yuvarlamak ($a<b$ koşulunu esnetmek)", uretir: "14 yerine 13 — o zaman $a=14>b$ olur, koşul bozulur" },
        { hata: "'En az' isterken 'en çok' mantığıyla $a$'yı 1 almak", uretir: "26" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      kombinasyon: ["birinci-derece-denklem-tyt"],
      ornek: {
        soru: "$a$ ve $b$ pozitif tam sayılar, $a < b$ ve $a+b = 27$ ise $b$ en az kaçtır?",
        cevap: "$27-b < b \\Rightarrow b > 13{,}5 \\Rightarrow b$ en az 14 (sağlama: $a=13$, $b=14 \\Rightarrow 13<14$ ve toplam 27)",
      },
    },
  ],
};

export default kb;
