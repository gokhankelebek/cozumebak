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
        "Düzenlenince $\\sin x$ ya da $\\cos x$'in $-1$ ile $1$ dışındaki bir değere eşitlendiği denklem verilir. Sinüs ve kosinüs bu aralığın dışına çıkamadığı için çözüm kümesi boştur.",
      yontem: [
        "$\\sin x$ ya da $\\cos x$'i yalnız bırak.",
        "Bulduğun değer $[-1, 1]$ aralığında mı, kontrol et.",
        "Aralığın dışındaysa çözüm kümesi boş kümedir; tanjantta böyle bir sınır yoktur.",
      ],
      celdiriciler: [
        { hata: "$\\cos x = \\frac{3}{2}$ değerini 1'e yuvarlayıp çözmek", uretir: "$x = 2k\\pi$" },
        { hata: "$\\frac{3}{2}$'yi $\\frac{\\sqrt{3}}{2}$ ile karıştırmak", uretir: "$x = \\pm\\frac{\\pi}{6} + 2k\\pi$" },
        { hata: "Aynı sınırı tanjanta da uygulamak ($\\tan x = 2$ çözümsüz demek)", uretir: "$\\tan x = 2$ için “çözüm yok”" },
      ],
      zorluk: "Kolay",
      sikCikar: false,
      ornek: {
        soru: "$2 \\cdot \\cos x - 3 = 0$ denkleminin çözüm kümesi nedir?",
        cevap: "$\\cos x = \\frac{3}{2}$. Kosinüs en çok 1 olabilir, $\\frac{3}{2} > 1 \\Rightarrow$ çözüm kümesi boş kümedir ($\\emptyset$)",
      },
    },
    {
      id: "trigdenk11-02-sin",
      ad: "$\\sin x = a$ denkleminin genel çözümü",
      aciklama:
        "Sinüsü verilen bir değere eşit olan bütün açılar sorulur. Birim çemberde aynı ordinata sahip iki nokta vardır: $\\alpha$ ve $\\pi - \\alpha$. İki çözüm ailesi de $2k\\pi$ ile yazılır.",
      yontem: [
        "Sinüsü $a$ olan bir $\\alpha$ açısı bul.",
        "Birinci aile: $x = \\alpha + 2k\\pi$.",
        "İkinci aile: $x = (\\pi - \\alpha) + 2k\\pi$.",
        "$k \\in \\mathbb{Z}$ yazmayı unutma.",
      ],
      celdiriciler: [
        { hata: "Yalnız birinci aileyi yazmak", uretir: "$x = \\frac{\\pi}{3} + 2k\\pi$" },
        { hata: "İkinci çözümü kosinüs kuralıyla $-\\alpha$ almak", uretir: "$x = \\pm\\frac{\\pi}{3} + 2k\\pi$" },
        { hata: "Periyodu $k\\pi$ almak", uretir: "$x = \\frac{\\pi}{3} + k\\pi$ ($\\frac{4\\pi}{3}$ gibi yanlış açılar da girer)" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "$\\sin x = \\frac{\\sqrt{3}}{2}$ denkleminin genel çözümünü yazınız.",
        cevap: "$\\alpha = \\frac{\\pi}{3} \\Rightarrow x = \\frac{\\pi}{3} + 2k\\pi$ veya $x = \\pi - \\frac{\\pi}{3} + 2k\\pi = \\frac{2\\pi}{3} + 2k\\pi$, $k \\in \\mathbb{Z}$",
      },
    },
    {
      id: "trigdenk11-03-cos",
      ad: "$\\cos x = a$ denkleminin genel çözümü",
      aciklama:
        "Kosinüsü verilen bir değere eşit olan bütün açılar sorulur. Aynı apsise sahip iki nokta $x$ eksenine göre simetriktir: $\\alpha$ ve $-\\alpha$. Değer negatifse $\\alpha$ II. bölgeden seçilir.",
      yontem: [
        "Kosinüsü $a$ olan bir $\\alpha$ açısı bul; $a$ negatifse $\\alpha = \\pi - (\\text{referans açı})$.",
        "Genel çözüm: $x = \\pm\\alpha + 2k\\pi$.",
        "$k \\in \\mathbb{Z}$ yaz.",
      ],
      celdiriciler: [
        { hata: "Eksi işaretini görmeyip $\\alpha = \\frac{\\pi}{3}$ almak", uretir: "$x = \\pm\\frac{\\pi}{3} + 2k\\pi$" },
        { hata: "Sinüs kuralını kullanmak ($\\alpha$ ve $\\pi - \\alpha$)", uretir: "$x = \\frac{2\\pi}{3} + 2k\\pi$ veya $x = \\frac{\\pi}{3} + 2k\\pi$" },
        { hata: "Yalnız pozitif açıyı yazmak", uretir: "$x = \\frac{2\\pi}{3} + 2k\\pi$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "$\\cos x = -\\frac{1}{2}$ denkleminin genel çözümünü yazınız.",
        cevap: "$\\cos\\left(\\frac{\\pi}{3}\\right) = \\frac{1}{2}$ olduğundan $\\alpha = \\pi - \\frac{\\pi}{3} = \\frac{2\\pi}{3} \\Rightarrow x = \\pm\\frac{2\\pi}{3} + 2k\\pi$, $k \\in \\mathbb{Z}$",
      },
    },
    {
      id: "trigdenk11-04-tan",
      ad: "$\\tan x = a$ denkleminin genel çözümü",
      aciklama:
        "Tanjantı verilen bir değere eşit olan açılar sorulur. Tanjantın periyodu $\\pi$ olduğu için tek bir aile yeter: $x = \\alpha + k\\pi$.",
      yontem: [
        "Tanjantı $a$ olan bir $\\alpha$ açısı bul.",
        "Genel çözüm: $x = \\alpha + k\\pi$.",
        "$k \\in \\mathbb{Z}$ yaz; ikinci bir aile yazmaya gerek yoktur.",
      ],
      celdiriciler: [
        { hata: "Periyodu $2k\\pi$ almak", uretir: "$x = \\frac{\\pi}{4} + 2k\\pi$ ($\\frac{5\\pi}{4}$ gibi çözümler kaybolur)" },
        { hata: "Sinüs kuralını uygulayıp $\\pi - \\alpha$ eklemek", uretir: "$x = \\frac{3\\pi}{4} + k\\pi$ ($\\tan \\frac{3\\pi}{4} = -1$, çözüm değildir)" },
        { hata: "$\\tan x = 1$ için $\\alpha = \\frac{\\pi}{2}$ almak", uretir: "$x = \\frac{\\pi}{2} + k\\pi$ (tanjant burada tanımsızdır)" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "$\\tan x = 1$ denkleminin genel çözümünü yazınız.",
        cevap: "$\\tan\\left(\\frac{\\pi}{4}\\right) = 1 \\Rightarrow x = \\frac{\\pi}{4} + k\\pi$, $k \\in \\mathbb{Z}$",
      },
    },
    {
      id: "trigdenk11-05-aralik",
      ad: "Belirli aralıkta çözüm kümesi",
      aciklama:
        "Denklemin $[0, 2\\pi)$ gibi bir aralıktaki çözümleri istenir. Değerin işaretine göre çözümlerin hangi iki bölgede olduğu belirlenir, referans açı o bölgelere taşınır.",
      yontem: [
        "Referans açıyı bul (işareti yok sayarak).",
        "Değerin işaretine göre bölgeleri belirle: sinüs negatifse III. ve IV. bölge.",
        "III. bölgede $\\pi + \\text{referans}$, IV. bölgede $2\\pi - \\text{referans}$ yaz.",
        "Çözümlerin verilen aralıkta olduğunu kontrol et.",
      ],
      celdiriciler: [
        { hata: "Eksi işaretini görmeyip I. ve II. bölgeden çözmek", uretir: "$\\{\\frac{\\pi}{6}, \\frac{5\\pi}{6}\\}$" },
        { hata: "Yalnız bir bölgeyi yazmak", uretir: "$\\{\\frac{7\\pi}{6}\\}$" },
        { hata: "Negatif açıyı aralığa taşımamak", uretir: "$\\{-\\frac{\\pi}{6}, \\frac{7\\pi}{6}\\}$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "$\\sin x = -\\frac{1}{2}$ denkleminin $[0, 2\\pi)$ aralığındaki çözüm kümesini bulunuz.",
        cevap: "Referans açı $\\frac{\\pi}{6}$; sinüs III. ve IV. bölgede negatiftir $\\Rightarrow x = \\pi + \\frac{\\pi}{6} = \\frac{7\\pi}{6}$ ve $x = 2\\pi - \\frac{\\pi}{6} = \\frac{11\\pi}{6}$. Ç.K. $= \\{\\frac{7\\pi}{6}, \\frac{11\\pi}{6}\\}$",
      },
    },
    {
      id: "trigdenk11-06-kat-aci",
      ad: "Açısı $2x$, $3x$ olan denklemler",
      aciklama:
        "$\\sin 2x = a$ ya da $\\cos 3x = a$ biçiminde bir denklemin belirli aralıktaki çözümleri istenir. Önce $2x$ için genel çözüm yazılır, sonra periyotla birlikte her şey 2'ye bölünür. Bu yüzden çözüm sayısı artar.",
      yontem: [
        "İçteki açıyı ($2x$) tek bilinmeyen gibi düşün ve genel çözümü yaz.",
        "Eşitliğin tamamını, periyot dahil, $x$'in katsayısına böl.",
        "$k = 0, 1, 2, \\ldots$ vererek aralıktaki çözümleri sırala.",
        "Aralığın dışına çıkınca dur.",
      ],
      celdiriciler: [
        { hata: "Periyodu bölmemek ($x = \\frac{\\pi}{4} + 2k\\pi$)", uretir: "$\\{\\frac{\\pi}{4}\\}$" },
        { hata: "Açıyı 2'ye bölmek yerine 2 ile çarpmak", uretir: "$\\{\\pi\\}$" },
        { hata: "$2x = \\frac{\\pi}{2}$'yi çözüm sanıp $x$'e geçmemek", uretir: "$\\{\\frac{\\pi}{2}\\}$" },
      ],
      zorluk: "Zor",
      sikCikar: true,
      ornek: {
        soru: "$\\sin 2x = 1$ denkleminin $[0, 2\\pi)$ aralığındaki çözüm kümesini bulunuz.",
        cevap: "$2x = \\frac{\\pi}{2} + 2k\\pi \\Rightarrow x = \\frac{\\pi}{4} + k\\pi$. $k = 0$ için $\\frac{\\pi}{4}$, $k = 1$ için $\\frac{5\\pi}{4}$. Ç.K. $= \\{\\frac{\\pi}{4}, \\frac{5\\pi}{4}\\}$",
      },
    },
    {
      id: "trigdenk11-07-carpan",
      ad: "Çarpanlara ayrılan denklemler",
      aciklama:
        "İçinde $\\sin^2 x$ ile $\\sin x$ (ya da $\\cos^2 x$ ile $\\cos x$) bulunan bir denklem verilir. Ortak çarpan paranteze alınır ya da $t = \\sin x$ denilerek ikinci dereceden denklem çözülür; her çarpan ayrı bir temel denklem verir.",
      yontem: [
        "Bütün terimleri bir tarafa topla.",
        "Ortak çarpanı paranteze al ya da çarpanlara ayır.",
        "Her çarpanı sıfıra eşitle.",
        "Çıkan temel denklemleri ayrı ayrı çöz ve çözümleri birleştir.",
      ],
      celdiriciler: [
        { hata: "İki tarafı $\\sin x$'e bölmek ($\\sin x = 0$ çözümleri kaybolur)", uretir: "$\\{\\frac{\\pi}{6}, \\frac{5\\pi}{6}\\}$" },
        { hata: "$\\sin x = \\frac{1}{2}$ için yalnız $\\frac{\\pi}{6}$'yı yazmak", uretir: "$\\{0, \\frac{\\pi}{6}, \\pi\\}$" },
        { hata: "$\\sin x = 0$ için yalnız $0$'ı yazmak", uretir: "$\\{0, \\frac{\\pi}{6}, \\frac{5\\pi}{6}\\}$" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      ornek: {
        soru: "$2 \\cdot \\sin^2 x - \\sin x = 0$ denkleminin $[0, 2\\pi)$ aralığındaki çözüm kümesini bulunuz.",
        cevap: "$\\sin x \\cdot (2 \\cdot \\sin x - 1) = 0 \\Rightarrow \\sin x = 0$ veya $\\sin x = \\frac{1}{2}$. $\\sin x = 0$ için $x = 0, \\pi$; $\\sin x = \\frac{1}{2}$ için $x = \\frac{\\pi}{6}, \\frac{5\\pi}{6}$. Ç.K. $= \\{0, \\frac{\\pi}{6}, \\frac{5\\pi}{6}, \\pi\\}$",
      },
    },
  ],
};

export default kb;
