import type { TopicSoruTipleri } from "./types";

// SAYMA YÖNTEMLERİ VE PERMÜTASYON (10. sınıf · Sayma, Algoritma ve Bilişim).
// Toplama ve çarpma kuralı, faktöriyel, rakamlarla sayı yazma, P(n, r) ve
// koşullu dizilişler. Arketipler MEB programındaki öğrenme çıktılarından ve
// okul sınavlarının alışılmış soru kalıplarından çıkarıldı (ÖSYM kataloğundan
// değil). Ordered easy→hard. Every örnek is hand-verified.
const kb: TopicSoruTipleri = {
  slug: "sayma-permutasyon-10",
  durum: "taslak",
  tipler: [
    {
      id: "sayma10-01-toplama-carpma",
      ad: "Toplama mı, çarpma mı?",
      aciklama:
        "İki ayrı gruptan seçim yapılır ve kaç farklı seçim olduğu sorulur. \"Hem biri hem öteki\" (art arda iki seçim) ise sayılar çarpılır; \"ya biri ya öteki\" (yalnız bir seçim) ise toplanır.",
      yontem: [
        "Kaç seçim yapıldığına bak: iki gruptan da birer tane mi, toplamda bir tane mi?",
        "İki gruptan da seçiliyorsa (ve) seçenek sayılarını çarp.",
        "Yalnız birinden seçiliyorsa (veya) seçenek sayılarını topla.",
      ],
      celdiriciler: [
        { hata: "\"ve\" durumunda toplamak", uretir: "8" },
        { hata: "\"veya\" durumunda çarpmak", uretir: "15" },
        { hata: "İki sorunun cevabını yer değiştirerek yazmak", uretir: "8 ve 15" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "Bir kantinde 5 çeşit sandviç ve 3 çeşit içecek vardır. Bir sandviç ve bir içecek kaç farklı şekilde seçilir? Bir sandviç veya bir içecek kaç farklı şekilde seçilir?",
        cevap: "Bir sandviç ve bir içecek: $5 \\cdot 3 = 15$. Bir sandviç veya bir içecek: $5 + 3 = 8$",
      },
    },
    {
      id: "sayma10-02-faktoriyel",
      ad: "Faktöriyelli ifadeyi sadeleştirme",
      aciklama:
        "Faktöriyeller içeren bir kesrin ya da toplamın değeri istenir. Faktöriyeller tek tek hesaplanmaz; büyük olan, küçük olan cinsinden açılır ve sadeleştirilir: $n! = n \\cdot (n - 1)!$.",
      yontem: [
        "İfadedeki en küçük faktöriyeli belirle.",
        "Diğerlerini onun cinsinden yaz: $8! = 8 \\cdot 7 \\cdot 6!$, $7! = 7 \\cdot 6!$.",
        "Ortak faktöriyeli paranteze al ve sadeleştir.",
        "Kalan çarpma ve toplama işlemlerini yap.",
      ],
      celdiriciler: [
        { hata: "$8! - 7! = (8 - 7)! = 1!$ almak", uretir: "$\\frac{1}{720}$" },
        { hata: "Yalnız ilk terimi $6!$'e bölmek", uretir: "56" },
        { hata: "$\\frac{8!}{6!} = 8$ ve $\\frac{7!}{6!} = 7$ diye sadeleştirmek", uretir: "1" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "$\\frac{8! - 7!}{6!}$ işleminin sonucu kaçtır?",
        cevap: "$8! = 56 \\cdot 6!$ ve $7! = 7 \\cdot 6! \\Rightarrow \\frac{56 \\cdot 6! - 7 \\cdot 6!}{6!} = 56 - 7 = 49$",
      },
    },
    {
      id: "sayma10-03-permutasyon",
      ad: "Sıralı seçim: $P(n, r)$",
      aciklama:
        "$n$ kişi ya da nesne arasından $r$ tanesi, sıra ya da görev farkı gözetilerek seçilir: başkan–yardımcı–sayman, birinci–ikinci–üçüncü, yan yana dizme. Sıra önemli olduğundan permütasyon kullanılır: $P(n, r) = \\frac{n!}{(n - r)!}$.",
      yontem: [
        "Seçilenlerin yer değiştirmesi yeni bir durum oluşturuyor mu diye sor; oluşturuyorsa permütasyon.",
        "$n$ ve $r$'yi belirle.",
        "$n$'den başlayıp $r$ tane ardışık sayıyı çarp: $P(7, 3) = 7 \\cdot 6 \\cdot 5$.",
        "Hepsi dizilecekse sonuç $n!$'dir.",
      ],
      celdiriciler: [
        { hata: "Sırayı önemsiz sayıp kombinasyon almak", uretir: "35" },
        { hata: "Aynı kişinin birden çok göreve gelebileceğini düşünmek", uretir: "343" },
        { hata: "$n$ ile $r$'yi çarpmak", uretir: "21" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      kombinasyon: ["kombinasyon-10"],
      ornek: {
        soru: "7 kişilik bir kulüpte başkan, başkan yardımcısı ve sayman kaç farklı şekilde seçilebilir? (Bir kişi yalnız bir görev alabilir.)",
        cevap: "Görevler farklı olduğundan sıra önemlidir: $P(7, 3) = 7 \\cdot 6 \\cdot 5 = 210$",
      },
    },
    {
      id: "sayma10-04-rakamlarla-sayi",
      ad: "Rakamlarla sayı yazma (0 varken)",
      aciklama:
        "İçinde 0 da bulunan rakamlarla, rakamları farklı kaç tane $n$ basamaklı sayı yazılabileceği sorulur. Baş basamağa 0 gelemez; saymaya bu kısıtlı basamaktan başlanır.",
      yontem: [
        "Basamakları kutular hâlinde çiz.",
        "Baş basamağa 0 dışındaki rakamlardan kaç tane gelebileceğini yaz.",
        "Sonraki basamaklarda 0 serbesttir; kullanılan rakamları eksilterek ilerle.",
        "Kutulardaki sayıları çarp.",
      ],
      celdiriciler: [
        { hata: "Baş basamağa 0'ın da gelebileceğini saymak", uretir: "360" },
        { hata: "0'ı hiçbir basamakta kullanmamak", uretir: "120" },
        { hata: "Rakamların tekrar edebileceğini düşünmek", uretir: "1080" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "$0, 1, 2, 3, 4, 5$ rakamları kullanılarak rakamları farklı dört basamaklı kaç sayı yazılabilir?",
        cevap: "Binler basamağı 0 olamaz: 5 seçenek. Sonraki basamaklar sırayla 5, 4, 3 seçenek $\\Rightarrow 5 \\cdot 5 \\cdot 4 \\cdot 3 = 300$",
      },
    },
    {
      id: "sayma10-05-pnr-denklem",
      ad: "$P(n, r)$ içeren denklem",
      aciklama:
        "$P(n, 2) = k$ gibi bir eşitlikten $n$ istenir. Permütasyon açılınca ardışık iki sayının çarpımı çıkar; $n$ pozitif tam sayı olmalıdır.",
      yontem: [
        "$P(n, 2) = n \\cdot (n - 1)$ yaz.",
        "Çarpımı verilen sayıya eşitle.",
        "Çarpımı o sayı olan ardışık iki sayıyı bul (ya da denklemi çöz).",
        "Negatif kökü at; $n$ pozitif tam sayıdır.",
      ],
      celdiriciler: [
        { hata: "$P(n, 2) = 2n$ almak", uretir: "$n = 21$" },
        { hata: "$P(n, 2) = n(n + 1)$ açmak", uretir: "$n = 6$" },
        { hata: "Denklemin negatif kökünü de cevaba yazmak", uretir: "$n = 7$ veya $n = -6$" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      kombinasyon: ["ikinci-derece-denklem-esitsizlik-10"],
      ornek: {
        soru: "$P(n, 2) = 42$ olduğuna göre $n$ kaçtır?",
        cevap: "$n(n - 1) = 42 \\Rightarrow 7 \\cdot 6 = 42 \\Rightarrow n = 7$",
      },
    },
    {
      id: "sayma10-06-yan-yana",
      ad: "Yan yana gelme ve gelmeme koşullu dizilişler",
      aciklama:
        "Bir sıraya dizilen kişilerden bazılarının yan yana olması ya da olmaması istenir. Yan yana olacaklar tek bir blok sayılır; \"yan yana olmasın\" koşulu için bütün dizilişlerden yan yana olanlar çıkarılır.",
      yontem: [
        "Yan yana olacakları tek nesne (blok) say ve nesneleri diz.",
        "Blok içindekilerin kendi aralarındaki dizilişiyle çarp.",
        "\"Yan yana olmasın\" isteniyorsa koşulsuz diziliş sayısını bul.",
        "Koşulsuz sayıdan yan yana olanların sayısını çıkar.",
      ],
      celdiriciler: [
        { hata: "Yan yana olanların sayısını cevap diye yazmak", uretir: "48" },
        { hata: "Blok içindeki yer değiştirmeyi unutmak ($120 - 24$)", uretir: "96" },
        { hata: "Blok içini çarpmak yerine toplamak ($120 - 26$)", uretir: "94" },
      ],
      zorluk: "Zor",
      sikCikar: true,
      ornek: {
        soru: "Aralarında Ali ve Banu'nun da bulunduğu 5 kişi, Ali ile Banu yan yana gelmemek koşuluyla bir sıraya kaç farklı şekilde dizilir?",
        cevap: "Koşulsuz: $5! = 120$. Yan yana: $4! \\cdot 2! = 48 \\Rightarrow$ yan yana olmayan $120 - 48 = 72$",
      },
    },
    {
      id: "sayma10-07-kosullu-sayi",
      ad: "Çift ya da tek sayı yazma (0 varken)",
      aciklama:
        "0'ın da bulunduğu rakamlarla, rakamları farklı kaç çift (ya da tek) sayı yazılabileceği sorulur. Hem birler hem baş basamak kısıtlıdır ve 0 ikisini de etkiler; birler basamağı 0 olanlar ile olmayanlar ayrı sayılıp toplanır.",
      yontem: [
        "Birler basamağına gelebilecek rakamları belirle.",
        "Birler basamağı 0 olan sayıları say: baş basamakta 0 sorunu kalmaz.",
        "Birler basamağı 0 dışında çift olanları say: baş basamağa 0 ve kullanılan rakam gelemez.",
        "İki durumu topla.",
      ],
      celdiriciler: [
        { hata: "Durumlara ayırmadan birler 3, yüzler 5, onlar 4 seçenek deyip çarpmak", uretir: "60" },
        { hata: "Birler basamağı 0 olanlarda da yüzler basamağını 4 seçenek saymak", uretir: "48" },
        { hata: "Birler basamağı 0 olan sayıları hiç saymamak", uretir: "32" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      ornek: {
        soru: "$0, 1, 2, 3, 4, 5$ rakamları kullanılarak rakamları farklı üç basamaklı kaç çift sayı yazılabilir?",
        cevap: "Birler 0: $5 \\cdot 4 = 20$. Birler 2 veya 4: yüzler 4, onlar 4 seçenek $\\Rightarrow 2 \\cdot 4 \\cdot 4 = 32$. Toplam $20 + 32 = 52$",
      },
    },
  ],
};

export default kb;
