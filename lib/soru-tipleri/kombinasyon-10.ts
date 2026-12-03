import type { TopicSoruTipleri } from "./types";

// KOMBİNASYON (10. sınıf · Sayma, Algoritma ve Bilişim). C(n, r) hesabı ve
// simetri, permütasyon–kombinasyon ayrımı, gruplardan seçim, belirli kişi
// koşulu, "en az" soruları ve geometrik sayma. Arketipler MEB programındaki
// öğrenme çıktılarından ve okul sınavlarının alışılmış soru kalıplarından
// çıkarıldı (ÖSYM kataloğundan değil). Ordered easy→hard. Every örnek is
// hand-verified.
const kb: TopicSoruTipleri = {
  slug: "kombinasyon-10",
  durum: "taslak",
  tipler: [
    {
      id: "kombinasyon10-01-hesap-simetri",
      ad: "$C(n, r)$ hesabı ve simetri",
      aciklama:
        "$n$ nesneden $r$ tanesinin kaç farklı şekilde seçileceği sorulur ve $r$ büyüktür. $C(n, r) = C(n, n - r)$ simetrisiyle küçük sayıya geçilir; pay $n$'den başlayan $r$ ardışık sayının çarpımı, payda $r!$'dir.",
      yontem: [
        "Sıranın önemli olmadığını gör: seçim yapılıyor, dizme yok.",
        "$r$ büyükse simetriyi kullan: $C(10, 7) = C(10, 3)$.",
        "Paya $n$'den başlayarak $r$ ardışık sayının çarpımını, paydaya $r!$ yaz.",
        "Sadeleştirip sonucu bul.",
      ],
      celdiriciler: [
        { hata: "Paydaya $r!$ yazmayı unutmak (permütasyon almak)", uretir: "720" },
        { hata: "Paydaya $3!$ yerine 3 yazmak", uretir: "240" },
        { hata: "$n$ ile $r$'yi çarpmak", uretir: "70" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "10 soruluk bir sınavda 7 soruyu cevaplayacak bir öğrenci, cevaplayacağı soruları kaç farklı şekilde seçebilir?",
        cevap: "$C(10, 7) = C(10, 3) = \\frac{10 \\cdot 9 \\cdot 8}{3 \\cdot 2 \\cdot 1} = 120$",
      },
    },
    {
      id: "kombinasyon10-02-permutasyon-farki",
      ad: "Permütasyon mu, kombinasyon mu?",
      aciklama:
        "Aynı gruptan iki farklı seçim sorulur: birinde seçilenler eşit konumdadır (ekip, komite), diğerinde her birine ayrı görev ya da sıra verilir. İlki kombinasyon, ikincisi permütasyondur.",
      yontem: [
        "Seçilen iki kişinin yerini değiştir: yeni bir durum oluşuyor mu?",
        "Oluşmuyorsa sıra önemsizdir: $C(n, r)$.",
        "Oluşuyorsa sıra önemlidir: $P(n, r)$.",
        "İkisi arasındaki bağı kontrol et: $P(n, r) = C(n, r) \\cdot r!$.",
      ],
      celdiriciler: [
        { hata: "İki durumu da kombinasyonla saymak", uretir: "84 ve 84" },
        { hata: "İki durumu da permütasyonla saymak", uretir: "504 ve 504" },
        { hata: "İki sonucu yer değiştirerek yazmak", uretir: "504 ve 84" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      kombinasyon: ["sayma-permutasyon-10"],
      ornek: {
        soru: "9 kişilik bir gruptan 3 kişilik bir ekip kaç farklı şekilde seçilir? Aynı gruptan bir başkan, bir yardımcı ve bir sekreter kaç farklı şekilde seçilir?",
        cevap: "Ekip: $C(9, 3) = 84$. Görevli seçim: $P(9, 3) = 9 \\cdot 8 \\cdot 7 = 504$",
      },
    },
    {
      id: "kombinasyon10-03-gruplardan-secim",
      ad: "Farklı gruplardan seçim",
      aciklama:
        "Kız–erkek, öğretmen–öğrenci gibi iki gruptan belirli sayıda kişi seçilerek ekip kurulur. Her gruptaki seçim ayrı kombinasyonla bulunur; ekipte iki seçim birlikte yapıldığı için sonuçlar çarpılır.",
      yontem: [
        "Her gruptan kaç kişi seçileceğini yaz.",
        "Birinci gruptaki seçimi kombinasyonla say.",
        "İkinci gruptaki seçimi kombinasyonla say.",
        "İki sonucu çarp.",
      ],
      celdiriciler: [
        { hata: "İki seçimin sonucunu toplamak", uretir: "19" },
        { hata: "Grupları ayırmadan 10 kişiden 3 kişi seçmek", uretir: "120" },
        { hata: "Yalnız erkekleri seçip kız seçimini unutmak", uretir: "15" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "6 erkek ve 4 kız öğrenci arasından 2 erkek ve 1 kızdan oluşan bir ekip kaç farklı şekilde kurulur?",
        cevap: "$C(6, 2) \\cdot C(4, 1) = 15 \\cdot 4 = 60$",
      },
    },
    {
      id: "kombinasyon10-04-belirli-kisi",
      ad: "Belirli kişi ekipte olsun ya da olmasın",
      aciklama:
        "Ekip seçilirken bir kişinin mutlaka bulunması, bir başkasının bulunmaması istenir. Kesin olan kişi ekibe yazılır, olmayacak kişi gruptan çıkarılır; kalan yerler kalan kişilerden seçilir.",
      yontem: [
        "Mutlaka olacak kişiyi ekibe yerleştir: hem kişi sayısı hem boş yer 1 azalır.",
        "Olmayacak kişiyi gruptan çıkar: kişi sayısı 1 daha azalır.",
        "Kalan boş yerleri kalan kişilerden kombinasyonla seç.",
      ],
      celdiriciler: [
        { hata: "Mutlaka olacak kişi için yer ayırmayıp 8 kişiden 4 kişi seçmek", uretir: "70" },
        { hata: "Olmayacak kişiyi gruptan çıkarmamak (9 kişiden 3)", uretir: "84" },
        { hata: "Koşulları hiç uygulamamak", uretir: "210" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "Aralarında Ayşe ve Burak'ın da bulunduğu 10 kişiden 4 kişilik bir ekip seçilecektir. Ayşe'nin ekipte olduğu, Burak'ın olmadığı kaç farklı ekip kurulabilir?",
        cevap: "Ayşe ekipte, Burak dışarıda: kalan 8 kişiden 3 kişi seçilir $\\Rightarrow C(8, 3) = 56$",
      },
    },
    {
      id: "kombinasyon10-05-geometrik-sayma",
      ad: "Noktalardan doğru ve üçgen sayısı",
      aciklama:
        "Herhangi üçü doğrusal olmayan $n$ nokta (örneğin bir çember üzerinde) verilir; köşeleri bu noktalar olan üçgen ya da bu noktalardan geçen doğru sayısı sorulur. Doğru 2, üçgen 3 noktanın sırasız seçimidir.",
      yontem: [
        "Şekli kaç noktanın belirlediğine karar ver: doğru için 2, üçgen için 3.",
        "Sıranın önemsiz olduğunu gör: $ABC$ ile $BCA$ aynı üçgendir.",
        "$C(n, 2)$ ya da $C(n, 3)$ değerini hesapla.",
      ],
      celdiriciler: [
        { hata: "Sıralı seçim yapmak ($7 \\cdot 6 \\cdot 5$)", uretir: "210" },
        { hata: "Üçgen yerine doğru sayısını bulmak", uretir: "21" },
        { hata: "Paydaya $3!$ yerine 3 yazmak", uretir: "70" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "Bir çember üzerinde 7 nokta işaretlenmiştir. Köşeleri bu noktalar olan kaç farklı üçgen çizilebilir?",
        cevap: "Çember üzerindeki noktaların herhangi üçü doğrusal değildir $\\Rightarrow C(7, 3) = \\frac{7 \\cdot 6 \\cdot 5}{6} = 35$",
      },
    },
    {
      id: "kombinasyon10-06-cnr-denklem",
      ad: "$C(n, r)$ içeren denklem",
      aciklama:
        "$C(n, 2) = k$ gibi bir eşitlikten $n$ istenir. Kombinasyon açılınca $\\frac{n(n - 1)}{2}$ çıkar; 2 karşıya çarpım olarak geçer ve ardışık iki sayının çarpımı aranır.",
      yontem: [
        "$C(n, 2) = \\frac{n(n - 1)}{2}$ yaz.",
        "İki tarafı 2 ile çarp.",
        "Çarpımı bu sayı olan ardışık iki sayıyı bul.",
        "$n$'nin pozitif tam sayı olduğunu kontrol et.",
      ],
      celdiriciler: [
        { hata: "2'ye bölmeyi unutup $n(n - 1) = 28$ yazmak", uretir: "Tam sayı çözüm bulamamak" },
        { hata: "$n(n + 1) = 56$ diye açmak", uretir: "$n = 7$" },
        { hata: "$C(n, 2) = 2n$ almak", uretir: "$n = 14$" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "$C(n, 2) = 28$ olduğuna göre $n$ kaçtır?",
        cevap: "$\\frac{n(n - 1)}{2} = 28 \\Rightarrow n(n - 1) = 56 = 8 \\cdot 7 \\Rightarrow n = 8$",
      },
    },
    {
      id: "kombinasyon10-07-en-az",
      ad: "\"En az bir\" koşullu seçim",
      aciklama:
        "Seçilen ekipte belirli bir gruptan en az bir kişi bulunması istenir. Durumları tek tek saymak yerine tümleyen kullanılır: bütün seçimlerden, o gruptan hiç kimsenin olmadığı seçimler çıkarılır.",
      yontem: [
        "Koşulsuz seçim sayısını bul.",
        "İstenmeyen durumu yaz: o gruptan hiç kimse yok.",
        "İstenmeyen durumun sayısını bul (yalnız diğer gruptan seçim).",
        "Koşulsuz sayıdan çıkar.",
      ],
      celdiriciler: [
        { hata: "Önce 1 kız, sonra kalan 8 kişiden 2 kişi seçmek (aynı ekibi birden çok saymak)", uretir: "112" },
        { hata: "Yalnız \"tam 1 kız\" durumunu saymak", uretir: "40" },
        { hata: "Hiç kız olmayan ekipleri çıkarmayı unutmak", uretir: "84" },
      ],
      zorluk: "Zor",
      sikCikar: true,
      ornek: {
        soru: "5 erkek ve 4 kız öğrenci arasından, içinde en az bir kız bulunan 3 kişilik bir ekip kaç farklı şekilde seçilir?",
        cevap: "Bütün ekipler $C(9, 3) = 84$, hiç kız olmayan ekipler $C(5, 3) = 10 \\Rightarrow 84 - 10 = 74$",
      },
    },
  ],
};

export default kb;
