import type { TopicSoruTipleri } from "./types";

// TRİGONOMETRİK DENKLEMLER (11. sınıf · Trigonometri). sin x = a, cos x = a,
// tan x = a genel çözümleri, çözümsüz denklemler, belirli aralıkta çözüm,
// açısı ax olan denklemler, çarpanlara ayırma. Arketipler MEB programındaki
// öğrenme çıktılarından ve okul sınavlarının alışılmış soru kalıplarından
// çıkarıldı (ÖSYM kataloğundan değil). Ordered easy→hard. Every örnek is
// hand-verified.
const kb: TopicSoruTipleri = {
  slug: "trigonometrik-denklemler",
  durum: "taslak",
  tipler: [
    {
      id: "trigdenk11-01-cozum-var-mi",
      ad: "Denklemin çözümü var mı?",
      aciklama:
        "Düzenlenince sin x ya da cos x'in −1 ile 1 dışındaki bir değere eşitlendiği denklem verilir. Sinüs ve kosinüs bu aralığın dışına çıkamadığı için çözüm kümesi boştur.",
      yontem: [
        "sin x ya da cos x'i yalnız bırak.",
        "Bulduğun değer [−1, 1] aralığında mı, kontrol et.",
        "Aralığın dışındaysa çözüm kümesi boş kümedir; tanjantta böyle bir sınır yoktur.",
      ],
      celdiriciler: [
        { hata: "cos x = 3⁄2 değerini 1'e yuvarlayıp çözmek", uretir: "x = 2kπ" },
        { hata: "3⁄2'yi √3⁄2 ile karıştırmak", uretir: "x = ±π⁄6 + 2kπ" },
        { hata: "Aynı sınırı tanjanta da uygulamak (tan x = 2 çözümsüz demek)", uretir: "tan x = 2 için “çözüm yok”" },
      ],
      zorluk: "Kolay",
      sikCikar: false,
      ornek: {
        soru: "2⋅cos x − 3 = 0 denkleminin çözüm kümesi nedir?",
        cevap: "cos x = 3⁄2. Kosinüs en çok 1 olabilir, 3⁄2 > 1 ⇒ çözüm kümesi boş kümedir (∅)",
      },
    },
    {
      id: "trigdenk11-02-sin",
      ad: "sin x = a denkleminin genel çözümü",
      aciklama:
        "Sinüsü verilen bir değere eşit olan bütün açılar sorulur. Birim çemberde aynı ordinata sahip iki nokta vardır: α ve π − α. İki çözüm ailesi de 2kπ ile yazılır.",
      yontem: [
        "Sinüsü a olan bir α açısı bul.",
        "Birinci aile: x = α + 2kπ.",
        "İkinci aile: x = (π − α) + 2kπ.",
        "k ∈ ℤ yazmayı unutma.",
      ],
      celdiriciler: [
        { hata: "Yalnız birinci aileyi yazmak", uretir: "x = π⁄3 + 2kπ" },
        { hata: "İkinci çözümü kosinüs kuralıyla −α almak", uretir: "x = ±π⁄3 + 2kπ" },
        { hata: "Periyodu kπ almak", uretir: "x = π⁄3 + kπ (4π⁄3 gibi yanlış açılar da girer)" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "sin x = √3⁄2 denkleminin genel çözümünü yazınız.",
        cevap: "α = π⁄3 ⇒ x = π⁄3 + 2kπ veya x = π − π⁄3 + 2kπ = 2π⁄3 + 2kπ, k ∈ ℤ",
      },
    },
    {
      id: "trigdenk11-03-cos",
      ad: "cos x = a denkleminin genel çözümü",
      aciklama:
        "Kosinüsü verilen bir değere eşit olan bütün açılar sorulur. Aynı apsise sahip iki nokta x eksenine göre simetriktir: α ve −α. Değer negatifse α II. bölgeden seçilir.",
      yontem: [
        "Kosinüsü a olan bir α açısı bul; a negatifse α = π − (referans açı).",
        "Genel çözüm: x = ±α + 2kπ.",
        "k ∈ ℤ yaz.",
      ],
      celdiriciler: [
        { hata: "Eksi işaretini görmeyip α = π⁄3 almak", uretir: "x = ±π⁄3 + 2kπ" },
        { hata: "Sinüs kuralını kullanmak (α ve π − α)", uretir: "x = 2π⁄3 + 2kπ veya x = π⁄3 + 2kπ" },
        { hata: "Yalnız pozitif açıyı yazmak", uretir: "x = 2π⁄3 + 2kπ" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "cos x = −1⁄2 denkleminin genel çözümünü yazınız.",
        cevap: "cos(π⁄3) = 1⁄2 olduğundan α = π − π⁄3 = 2π⁄3 ⇒ x = ±2π⁄3 + 2kπ, k ∈ ℤ",
      },
    },
    {
      id: "trigdenk11-04-tan",
      ad: "tan x = a denkleminin genel çözümü",
      aciklama:
        "Tanjantı verilen bir değere eşit olan açılar sorulur. Tanjantın periyodu π olduğu için tek bir aile yeter: x = α + kπ.",
      yontem: [
        "Tanjantı a olan bir α açısı bul.",
        "Genel çözüm: x = α + kπ.",
        "k ∈ ℤ yaz; ikinci bir aile yazmaya gerek yoktur.",
      ],
      celdiriciler: [
        { hata: "Periyodu 2kπ almak", uretir: "x = π⁄4 + 2kπ (5π⁄4 gibi çözümler kaybolur)" },
        { hata: "Sinüs kuralını uygulayıp π − α eklemek", uretir: "x = 3π⁄4 + kπ (tan 3π⁄4 = −1, çözüm değildir)" },
        { hata: "tan x = 1 için α = π⁄2 almak", uretir: "x = π⁄2 + kπ (tanjant burada tanımsızdır)" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "tan x = 1 denkleminin genel çözümünü yazınız.",
        cevap: "tan(π⁄4) = 1 ⇒ x = π⁄4 + kπ, k ∈ ℤ",
      },
    },
    {
      id: "trigdenk11-05-aralik",
      ad: "Belirli aralıkta çözüm kümesi",
      aciklama:
        "Denklemin [0, 2π) gibi bir aralıktaki çözümleri istenir. Değerin işaretine göre çözümlerin hangi iki bölgede olduğu belirlenir, referans açı o bölgelere taşınır.",
      yontem: [
        "Referans açıyı bul (işareti yok sayarak).",
        "Değerin işaretine göre bölgeleri belirle: sinüs negatifse III. ve IV. bölge.",
        "III. bölgede π + referans, IV. bölgede 2π − referans yaz.",
        "Çözümlerin verilen aralıkta olduğunu kontrol et.",
      ],
      celdiriciler: [
        { hata: "Eksi işaretini görmeyip I. ve II. bölgeden çözmek", uretir: "{π⁄6, 5π⁄6}" },
        { hata: "Yalnız bir bölgeyi yazmak", uretir: "{7π⁄6}" },
        { hata: "Negatif açıyı aralığa taşımamak", uretir: "{−π⁄6, 7π⁄6}" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "sin x = −1⁄2 denkleminin [0, 2π) aralığındaki çözüm kümesini bulunuz.",
        cevap: "Referans açı π⁄6; sinüs III. ve IV. bölgede negatiftir ⇒ x = π + π⁄6 = 7π⁄6 ve x = 2π − π⁄6 = 11π⁄6. Ç.K. = {7π⁄6, 11π⁄6}",
      },
    },
    {
      id: "trigdenk11-06-kat-aci",
      ad: "Açısı 2x, 3x olan denklemler",
      aciklama:
        "sin 2x = a ya da cos 3x = a biçiminde bir denklemin belirli aralıktaki çözümleri istenir. Önce 2x için genel çözüm yazılır, sonra periyotla birlikte her şey 2'ye bölünür. Bu yüzden çözüm sayısı artar.",
      yontem: [
        "İçteki açıyı (2x) tek bilinmeyen gibi düşün ve genel çözümü yaz.",
        "Eşitliğin tamamını, periyot dahil, x'in katsayısına böl.",
        "k = 0, 1, 2, … vererek aralıktaki çözümleri sırala.",
        "Aralığın dışına çıkınca dur.",
      ],
      celdiriciler: [
        { hata: "Periyodu bölmemek (x = π⁄4 + 2kπ)", uretir: "{π⁄4}" },
        { hata: "Açıyı 2'ye bölmek yerine 2 ile çarpmak", uretir: "{π}" },
        { hata: "2x = π⁄2'yi çözüm sanıp x'e geçmemek", uretir: "{π⁄2}" },
      ],
      zorluk: "Zor",
      sikCikar: true,
      ornek: {
        soru: "sin 2x = 1 denkleminin [0, 2π) aralığındaki çözüm kümesini bulunuz.",
        cevap: "2x = π⁄2 + 2kπ ⇒ x = π⁄4 + kπ. k = 0 için π⁄4, k = 1 için 5π⁄4. Ç.K. = {π⁄4, 5π⁄4}",
      },
    },
    {
      id: "trigdenk11-07-carpan",
      ad: "Çarpanlara ayrılan denklemler",
      aciklama:
        "İçinde sin²x ile sin x (ya da cos²x ile cos x) bulunan bir denklem verilir. Ortak çarpan paranteze alınır ya da t = sin x denilerek ikinci dereceden denklem çözülür; her çarpan ayrı bir temel denklem verir.",
      yontem: [
        "Bütün terimleri bir tarafa topla.",
        "Ortak çarpanı paranteze al ya da çarpanlara ayır.",
        "Her çarpanı sıfıra eşitle.",
        "Çıkan temel denklemleri ayrı ayrı çöz ve çözümleri birleştir.",
      ],
      celdiriciler: [
        { hata: "İki tarafı sin x'e bölmek (sin x = 0 çözümleri kaybolur)", uretir: "{π⁄6, 5π⁄6}" },
        { hata: "sin x = 1⁄2 için yalnız π⁄6'yı yazmak", uretir: "{0, π⁄6, π}" },
        { hata: "sin x = 0 için yalnız 0'ı yazmak", uretir: "{0, π⁄6, 5π⁄6}" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      ornek: {
        soru: "2⋅sin²x − sin x = 0 denkleminin [0, 2π) aralığındaki çözüm kümesini bulunuz.",
        cevap: "sin x⋅(2⋅sin x − 1) = 0 ⇒ sin x = 0 veya sin x = 1⁄2. sin x = 0 için x = 0, π; sin x = 1⁄2 için x = π⁄6, 5π⁄6. Ç.K. = {0, π⁄6, 5π⁄6, π}",
      },
    },
  ],
};

export default kb;
