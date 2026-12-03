import type { TopicSoruTipleri } from "./types";

// Sayı Basamakları (TYT · Temel Kavramlar kümesi). Teacher's catalogue of how
// ÖSYM asks digit/place-value patterns. Ordered easy→hard. Every örnek is
// hand-verified; celdiriciler map each classic wrong answer to its mistake.
const kb: TopicSoruTipleri = {
  slug: "sayi-basamaklari",
  durum: "verified", // → "verified" after teacher sign-off
  tipler: [
    {
      id: "sayi-basamaklari-01-basamak-degeri",
      ad: "Basamak değeri ile sayı (rakam) değeri ayrımı",
      aciklama:
        "Bir rakamın basamak değeri, sayı değeri ya da ikisinin farkı/toplamı sorulur. Tanım sorusudur; tuzak iki kavramı birbirine karıştırtmaktır.",
      yontem: [
        "Rakamın bulunduğu basamağı belirle: birler, onlar, yüzler…",
        "Basamak değeri = rakam $\\cdot$ basamağın kuvveti (onlarsa $\\cdot 10$, yüzlerse $\\cdot 100$).",
        "Sayı değeri rakamın kendisidir; istenen fark/toplamı hesapla.",
      ],
      celdiriciler: [
        { hata: "Basamak değeri yerine sayı değerini vermek", uretir: "347'de 4 için cevap 4" },
        { hata: "Basamağı yanlış sayıp bir alt kuvvetle çarpmak", uretir: "Onlar basamağı için $4 \\cdot 100 = 400$" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "347 sayısında 4 rakamının basamak değeri kaçtır?",
        cevap: "4 onlar basamağında $\\Rightarrow 4 \\cdot 10 = 40$",
      },
    },
    {
      id: "sayi-basamaklari-02-cozumleme",
      ad: "İki/üç basamaklı sayının çözümlenmesi (10a+b kurulumu)",
      aciklama:
        "$ab$ veya $abc$ biçimindeki sayı, rakamları toplamının katı gibi bir koşulla verilir. Sayıyı $10a+b$ ($100a+10b+c$) diye açmak tüm konunun temel refleksidir.",
      yontem: [
        "$ab = 10a+b$, $abc = 100a+10b+c$ çözümlemesini yaz.",
        "Verilen koşulu denkleme çevir: 'rakamları toplamının $k$ katı' $\\Rightarrow 10a+b = k(a+b)$.",
        "Denklemi düzenleyip rakam sınırlarını ($a$: 1–9, $b$: 0–9) kullanarak çöz.",
      ],
      celdiriciler: [
        { hata: "$ab$ sayısını $a \\cdot b$ çarpımı sanmak", uretir: "Kurulamayan ya da saçma denklem" },
        { hata: "$a=0$ çözümünü kabul etmek (iki basamaklıda $a \\ge 1$)", uretir: "Tek basamaklı geçersiz 'çözüm'" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "İki basamaklı bir sayı, rakamları toplamının 4 katıdır. Rakamları toplamı 9 olduğuna göre bu sayı kaçtır?",
        cevap: "Sayı = $4 \\cdot 9 = 36$ ($3+6=9$ sağlar; $36=4 \\cdot 9$ ✓)",
      },
    },
    {
      id: "sayi-basamaklari-03-yer-degistirme-9",
      ad: "Rakamları yer değiştirme farkı: ab − ba = 9(a−b)",
      aciklama:
        "İki basamaklı sayı ile tersinin farkı verilir; $a-b$ ya da sayının kendisi istenir. Farkın daima 9'un katı olduğunu bilen, çözümlemeyi yazmadan bitirir.",
      yontem: [
        "$ab - ba = (10a+b) - (10b+a) = 9(a-b)$ özdeşliğini kur.",
        "Verilen farkı 9'a böl: $a-b$ bulunur.",
        "Sayı istenirse $a-b$'yi ikinci koşulla (ör. $a+b$) birleştirip $a$ ve $b$'yi çöz.",
      ],
      celdiriciler: [
        { hata: "Farkı $10(a-b)$ sanmak", uretir: "45 fark için $a-b = 4{,}5$ çıkmazı" },
        { hata: "$a-b$ yerine $b-a$ hesaplamak (hangi sayının büyük olduğunu karıştırmak)", uretir: "İşaretçe ters değer: $-5$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "İki basamaklı $ab$ sayısı ile $ba$ sayısının farkı 45 olduğuna göre $a-b$ kaçtır?",
        cevap: "$9(a-b)=45 \\Rightarrow a-b=5$",
      },
    },
    {
      id: "sayi-basamaklari-04-ab-arti-ba-11",
      ad: "ab + ba tipi toplamlar: 11(a+b)",
      aciklama:
        "İki basamaklı sayı ile tersinin toplamı verilir; $a+b$ istenir. Toplamın daima 11'in katı olduğu gerçeği hem çözüm hem eleme aracıdır (11'e bölünmeyen toplam imkânsız).",
      yontem: [
        "$ab + ba = (10a+b) + (10b+a) = 11(a+b)$ özdeşliğini kur.",
        "Verilen toplamı 11'e böl: $a+b$ bulunur.",
        "Sayı adedi istenirse $a+b$'yi sağlayan $(a,b)$ rakam çiftlerini say ($a \\ge 1$, $b \\ge 1$ tersinin de iki basamaklı olması için — soruya göre $b \\ge 0$).",
      ],
      celdiriciler: [
        { hata: "Toplamı $10(a+b)$ veya $12(a+b)$ sanmak", uretir: "132 için $a+b = 13{,}2$ veya 11" },
        { hata: "$a+b$ yerine sayının kendisini aramak", uretir: "Şıklardaki iki basamaklı değerlere sapmak" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "İki basamaklı $ab$ ve $ba$ sayıları için $ab + ba = 132$ olduğuna göre $a+b$ kaçtır?",
        cevap: "$11(a+b)=132 \\Rightarrow a+b=12$",
      },
    },
    {
      id: "sayi-basamaklari-05-uc-basamak-99",
      ad: "Üç basamaklıda yüzler-birler değişimi: abc − cba = 99(a−c)",
      aciklama:
        "Üç basamaklı sayının yüzler ile birler rakamı yer değiştirir, fark verilir. Onlar basamağının farkta yok olduğunu görmek sorunun kalbidir.",
      yontem: [
        "$abc - cba = (100a+10b+c) - (100c+10b+a) = 99(a-c)$; $b$ sadeleşir, farkı etkilemez.",
        "Verilen farkı 99'a böl: $a-c$ bulunur.",
        "Fark 99'un katı değilse soru kurgusu/okuma yanlıştır; 99, 198, 297, … dışında fark olamaz.",
      ],
      celdiriciler: [
        { hata: "Farkı $100(a-c)$ sanmak", uretir: "297 için $a-c = 2{,}97$ çıkmazı" },
        { hata: "$b$ rakamının farkı etkilediğini sanıp $b$'yi aramak", uretir: "Çözümsüz denklem, zaman kaybı" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "Üç basamaklı $abc$ sayısı ile $cba$ sayısının farkı 297 olduğuna göre $a-c$ kaçtır?",
        cevap: "$99(a-c)=297 \\Rightarrow a-c=3$",
      },
    },
    {
      id: "sayi-basamaklari-07-on-bir-kati-rakam-toplami",
      ad: "11 ile çarpımın rakamları toplamı (elde koşulu)",
      aciklama:
        "İki basamaklı $AB$ sayısının 11 katının rakamları toplamı verilir, $A + B$ istenir. $AB \\cdot 11$ çarpımında ortadaki basamak $A + B$'dir; $A + B$ 10'dan küçükse rakamlar toplamı $2(A + B)$, yani çift olur. Verilen toplam tekse elde vardır ve hesap değişir. Soru bu ayrımı görmeyi ölçer.",
      yontem: [
        "$AB \\cdot 11$'i yaz: elde yoksa rakamlar $A$, $A + B$, $B$ olur; toplam $2(A + B)$ çifttir.",
        "Verilen toplam tekse $A + B \\ge 10$'dur: rakamlar $A + 1$, $A + B - 10$, $B$ olur.",
        "Bu durumda rakamlar toplamı $2(A + B) - 9$'dur; verilen değere eşitle.",
        "$A + B$'yi bul ve bir örnekle doğrula ($47 \\cdot 11 = 517$).",
      ],
      celdiriciler: [
        { hata: "Eldeyi görmeyip $2(A + B) = 13$'ü yuvarlamak", uretir: "6 ya da 7" },
        { hata: "Rakamlar toplamını doğrudan $A + B$ sanmak", uretir: "13" },
        { hata: "Elde durumunda 9 yerine 10 düşmek ($2(A + B) - 10 = 13$)", uretir: "Tam sayı çıkmayan sonuç, 12'ye yuvarlama" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "İki basamaklı $AB$ doğal sayısının 11 katının rakamları toplamı 13'tür. Buna göre $A + B$ toplamı kaçtır? A) 7  B) 9  C) 11  D) 12  E) 13",
        cevap: "Elde olmasaydı rakamlar toplamı $2(A + B)$ çift olurdu; 13 tek olduğundan $A + B \\ge 10$. Rakamlar $A + 1$, $A + B - 10$, $B$ $\\Rightarrow$ toplam $2(A + B) - 9 = 13 \\Rightarrow A + B = 11 \\Rightarrow$ cevap C (kontrol: $47 \\cdot 11 = 517$, $5 + 1 + 7 = 13$)",
      },
    },
    {
      id: "sayi-basamaklari-08-toplamin-rakam-kosulu",
      ad: "Basamaklı toplamada rakam koşulu (eldeyi parite belirler)",
      aciklama:
        "Birer rakamı bilinmeyen iki sayı toplanır; toplamın rakamlarının hepsinin tek (ya da çift) ve birbirinden farklı olduğu söylenir. Bilinen rakamların toplamı yanlış paritede çıkıyorsa o basamağa elde gelmek zorundadır. Bu gözlem bilinmeyen rakamı birkaç adaya indirir.",
      yontem: [
        "Toplamayı basamak basamak yaz; her basamakta bilinen rakamların toplamına bak.",
        "Bilinen toplam istenen paritede değilse alt basamaktan elde gelmelidir: bu, alt basamaktaki bilinmeyeni sınırlar.",
        "Kalan adayları dene; rakamların farklı olma koşulunu uygula.",
        "En soldaki basamakta elde çıkarsa yeni bir rakam (1) oluşur; onu da kontrol et.",
      ],
      celdiriciler: [
        { hata: "Onlar basamağına elde gelmesi gerektiğini görmeyip $A$'yı küçük seçmek", uretir: "Onlar basamağı çift kalan toplamlar" },
        { hata: "Rakamların farklı olma koşulunu unutmak ($B = 4$ ile 779)", uretir: "7" },
        { hata: "Yüzler basamağında eldeye izin vermek ($B = 6$ ile 979)", uretir: "9" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "Üç basamaklı $36A$ ve üç basamaklı $B16$ doğal sayılarının toplamından elde edilen sayının rakamları, birbirinden farklı tek sayılardır. Buna göre $A + B$ toplamı kaçtır? A) 5  B) 6  C) 7  D) 8  E) 9",
        cevap: "Onlar basamağı $6 + 1 = 7$ tektir; elde gelirse çift olur, o hâlde birlerden elde gelmez: $A + 6 < 10$ ve tek $\\Rightarrow A = 1$ ya da $A = 3$ (birler 7 ya da 9). Onlar basamağı 7 olduğundan birler 7 olamaz $\\Rightarrow A = 3$, birler 9. Yüzler $3 + B$ tek, 7 ve 9'dan farklı ve tek basamak $\\Rightarrow B = 2$ (yüzler 5). $363 + 216 = 579 \\Rightarrow A + B = 5 \\Rightarrow$ cevap A",
      },
    },
    {
      id: "sayi-basamaklari-06-kosullu-sistem",
      ad: "Basamak koşullarından sayıyı bulma (iki koşullu sistem)",
      aciklama:
        "Rakamları toplamı ve yer değiştirince artma/azalma miktarı birlikte verilir; sayının kendisi istenir. $9(b-a)$ özdeşliği + toplam koşulu iki bilinmeyenli sistemi kurar. Ters sayıyı işaretletmek ÖSYM'nin klasik son tuzağıdır.",
      yontem: [
        "'Yer değiştirince $S$ artıyor' $\\Rightarrow ba - ab = 9(b-a) = S$; $b-a$'yı bul.",
        "Rakam toplamı koşuluyla ($a+b$) sistemi kur; taraf tarafa toplayıp $a$ ve $b$'yi çöz.",
        "Soru İLK sayıyı mı, YENİ sayıyı mı istiyor — son adımda mutlaka geri dön ve doğrula.",
      ],
      celdiriciler: [
        { hata: "İstenen $ab$ iken ters çevrilmiş $ba$'yı işaretlemek", uretir: "48 yerine 84" },
        { hata: "Artışı $9(a-b)$ kurmak (artma/azalma yönünü karıştırmak)", uretir: "$a-b=4$'ten türeyen 84'lük ters çözüm" },
        { hata: "Sistemi çözerken $2b$ yerine $2a$ bulmak", uretir: "Rakamları yer değiştirmiş yanlış çift" },
      ],
      zorluk: "Zor",
      sikCikar: true,
      kombinasyon: ["sayi-problemleri", "bolme-bolunebilme"],
      ornek: {
        soru: "İki basamaklı bir sayının rakamları toplamı 12'dir. Rakamları yer değiştirdiğinde sayı 36 artıyor. Buna göre ilk sayı kaçtır?",
        cevap: "$9(b-a)=36 \\Rightarrow b-a=4$; $a+b=12 \\Rightarrow b=8$, $a=4 \\Rightarrow$ sayı 48 ($84-48=36$ ✓)",
      },
    },
  ],
};

export default kb;
