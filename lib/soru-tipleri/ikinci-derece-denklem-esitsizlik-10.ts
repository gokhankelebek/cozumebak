import type { TopicSoruTipleri } from "./types";

// İKİNCİ DERECEDEN DENKLEM VE EŞİTSİZLİKLER (10. sınıf · Nicelikler ve
// Değişimler). Çarpanlara ayırma, kök formülü, diskriminantla kök sayısı,
// kök–katsayı ilişkileri ve işaret incelemesiyle eşitsizlik çözümü.
// Arketipler MEB programındaki öğrenme çıktılarından ve okul sınavlarının
// alışılmış soru kalıplarından çıkarıldı (ÖSYM kataloğundan değil). Ordered
// easy→hard. Every örnek is hand-verified.
const kb: TopicSoruTipleri = {
  slug: "ikinci-derece-denklem-esitsizlik-10",
  durum: "taslak",
  tipler: [
    {
      id: "denklem10-01-carpanlara-ayirma",
      ad: "Çarpanlara ayırarak denklem çözme",
      aciklama:
        "$x^2 + bx + c = 0$ biçiminde, katsayıları küçük tam sayılar olan bir denklem verilir ve çözüm kümesi istenir. Çarpımı $c$, toplamı $b$ olan iki sayı bulunabiliyorsa en hızlı yol çarpanlara ayırmaktır.",
      yontem: [
        "Denklemin bir tarafını $0$ yap.",
        "Çarpımı $c$, toplamı $b$ olan iki sayıyı bul.",
        "Denklemi $(x + m)(x + n) = 0$ biçiminde yaz.",
        "Her çarpanı ayrı ayrı $0$'a eşitle; köklerin işareti çarpandakinin tersidir.",
      ],
      celdiriciler: [
        { hata: "Çarpandaki sayıları işaret değiştirmeden kök diye yazmak", uretir: "$\\{-5, 2\\}$" },
        { hata: "Bir tarafı $0$ yapmadan $x(x - 3) = 10$ üzerinden $x = 10$ veya $x - 3 = 10$ demek", uretir: "$\\{10, 13\\}$" },
        { hata: "Yalnız pozitif kökü yazmak", uretir: "$\\{5\\}$" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "$x^2 - 3x - 10 = 0$ denkleminin çözüm kümesini bulunuz.",
        cevap: "Çarpımı $-10$, toplamı $-3$ olan sayılar $-5$ ve $2 \\Rightarrow (x - 5)(x + 2) = 0 \\Rightarrow \\text{Ç} = \\{-2, 5\\}$",
      },
    },
    {
      id: "denklem10-02-kok-formulu",
      ad: "Kök formülüyle çözme",
      aciklama:
        "Denklem tam sayılarla çarpanlarına ayrılmaz; kökler köklü sayı çıkar. $\\Delta = b^2 - 4ac$ hesaplanır ve $x = \\frac{-b \\pm \\sqrt{\\Delta}}{2a}$ formülü kullanılır.",
      yontem: [
        "$a$, $b$ ve $c$'yi işaretleriyle yaz.",
        "$\\Delta = b^2 - 4ac$ değerini hesapla.",
        "$x = \\frac{-b \\pm \\sqrt{\\Delta}}{2a}$ formülünde yerine yaz.",
        "$\\sqrt{\\Delta}$'yı sadeleştir, sonra payın tamamını $2a$'ya böl.",
      ],
      celdiriciler: [
        { hata: "$\\Delta$'da $-4ac$'nin işaretini ters almak ($16 + 4 = 20$)", uretir: "$x = 2 \\pm \\sqrt{5}$" },
        { hata: "Formülde $-b$ yerine $b$ yazmak", uretir: "$x = -2 \\pm \\sqrt{3}$" },
        { hata: "Payda yalnız köklü terimi $2a$'ya bölmek", uretir: "$x = 4 \\pm \\sqrt{3}$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "$x^2 - 4x + 1 = 0$ denkleminin köklerini bulunuz.",
        cevap: "$\\Delta = 16 - 4 = 12$, $x = \\frac{4 \\pm \\sqrt{12}}{2} = \\frac{4 \\pm 2\\sqrt{3}}{2} \\Rightarrow x = 2 \\pm \\sqrt{3}$",
      },
    },
    {
      id: "denklem10-03-kok-sayisi-parametre",
      ad: "Diskriminantla kök sayısı (parametreli)",
      aciklama:
        "Katsayılarından biri $m$ gibi bir parametre olan denklem verilir; iki farklı gerçek kökünün, çift kökünün ya da hiç gerçek kökünün olması için $m$'nin alacağı değerler sorulur. Karar $\\Delta$'nın işaretine göre verilir.",
      yontem: [
        "$\\Delta = b^2 - 4ac$ ifadesini $m$ cinsinden yaz.",
        "İstenene göre koşulu kur: iki farklı kök için $\\Delta > 0$, çift kök için $\\Delta = 0$, kök yok için $\\Delta < 0$.",
        "Oluşan denklemi ya da eşitsizliği $m$ için çöz.",
        "Negatif sayıya bölüyorsan eşitsizliğin yönünü çevir.",
      ],
      celdiriciler: [
        { hata: "İki farklı kök için $\\Delta \\ge 0$ almak", uretir: "$m \\le 9$" },
        { hata: "$-4$'e bölerken eşitsizliğin yönünü çevirmemek", uretir: "$m > 9$" },
        { hata: "$\\Delta$'yı $b^2 - ac$ diye hesaplamak", uretir: "$m < 36$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      kombinasyon: ["karesel-fonksiyonlar-10"],
      ornek: {
        soru: "$x^2 - 6x + m = 0$ denkleminin iki farklı gerçek kökü olduğuna göre $m$ hangi değerleri alabilir?",
        cevap: "$\\Delta = 36 - 4m > 0 \\Rightarrow 4m < 36 \\Rightarrow m < 9$",
      },
    },
    {
      id: "denklem10-04-kok-katsayi",
      ad: "Kök–katsayı ilişkileriyle ifade hesaplama",
      aciklama:
        "Kökler bulunmadan $x_1 + x_2$, $x_1 \\cdot x_2$, $x_1^2 + x_2^2$ ya da $\\frac{1}{x_1} + \\frac{1}{x_2}$ gibi bir ifadenin değeri istenir. Toplam $-\\frac{b}{a}$, çarpım $\\frac{c}{a}$ ile bulunur; diğer ifadeler bu ikisi cinsinden yazılır.",
      yontem: [
        "$x_1 + x_2 = -\\frac{b}{a}$ ve $x_1 \\cdot x_2 = \\frac{c}{a}$ değerlerini yaz.",
        "İstenen ifadeyi toplam ve çarpım cinsinden yaz: $x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1 x_2$.",
        "$\\frac{1}{x_1} + \\frac{1}{x_2}$ için payda eşitle: $\\frac{x_1 + x_2}{x_1 x_2}$.",
        "Değerleri yerine yazıp hesapla.",
      ],
      celdiriciler: [
        { hata: "$x_1^2 + x_2^2 = (x_1 + x_2)^2$ almak", uretir: "$25$" },
        { hata: "Çarpımın 2 katı yerine yalnız çarpımı çıkarmak", uretir: "$22$" },
        { hata: "$2x_1 x_2$'yi çıkarmak yerine eklemek", uretir: "$31$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "$x^2 - 5x + 3 = 0$ denkleminin kökleri $x_1$ ve $x_2$ olduğuna göre $x_1^2 + x_2^2$ kaçtır?",
        cevap: "$x_1 + x_2 = 5$, $x_1 \\cdot x_2 = 3 \\Rightarrow x_1^2 + x_2^2 = 5^2 - 2 \\cdot 3 = 19$",
      },
    },
    {
      id: "denklem10-05-bir-kok-verilen",
      ad: "Bir kökü verilen denklemde parametre ve diğer kök",
      aciklama:
        "Parametreli bir denklemin köklerinden biri verilir; parametre ve diğer kök istenir. Verilen kök denklemi sağlar; diğer kök, kökler toplamından ya da çarpımından bulunur.",
      yontem: [
        "Verilen kökü denklemde $x$ yerine yaz ve parametreyi bul.",
        "Kökler çarpımını $\\frac{c}{a}$ ile hesapla ($a$'ya bölmeyi unutma).",
        "Çarpımı bilinen köke bölerek diğer kökü bul.",
        "Kökler toplamı $-\\frac{b}{a}$ ile sağlamasını yap.",
      ],
      celdiriciler: [
        { hata: "Kökler çarpımını $\\frac{c}{a}$ yerine $c$ almak", uretir: "Diğer kök $-2$" },
        { hata: "Kökü yerine yazarken sabit terimin işaretini ters almak", uretir: "$m = -8$" },
        { hata: "Kökler toplamını $-\\frac{b}{a}$ yerine $-b$ almak", uretir: "Diğer kök $1$" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "$2x^2 + mx - 6 = 0$ denkleminin köklerinden biri $3$ olduğuna göre $m$'yi ve diğer kökü bulunuz.",
        cevap: "$18 + 3m - 6 = 0 \\Rightarrow m = -4$. Kökler çarpımı $\\frac{-6}{2} = -3 \\Rightarrow$ diğer kök $\\frac{-3}{3} = -1$",
      },
    },
    {
      id: "denklem10-06-esitsizlik",
      ad: "İkinci dereceden eşitsizliğin çözüm kümesi",
      aciklama:
        "$ax^2 + bx + c$ ifadesinin $0$'dan büyük ya da küçük olduğu $x$ değerleri istenir. Kökler bulunur ve \"ortada ters, dışta aynı\" kuralı uygulanır: ifade kökler arasında $a$'nın tersi, köklerin dışında $a$ ile aynı işaretlidir.",
      yontem: [
        "Eşitsizliğin bir tarafını $0$ yap ve ifadenin köklerini bul.",
        "Kökleri sayı doğrusuna küçükten büyüğe yerleştir.",
        "$a$'nın işaretine göre bölgelerin işaretini yaz: dışta $a$ ile aynı, ortada ters.",
        "İstenen işaretin olduğu bölgeyi seç; $\\le$ ve $\\ge$ için kökleri dâhil et, $<$ ve $>$ için etme.",
      ],
      celdiriciler: [
        { hata: "Negatif istenirken köklerin dışını almak", uretir: "$(-\\infty, -2] \\cup [4, \\infty)$" },
        { hata: "$\\le$ olduğu hâlde uç noktaları dışlamak", uretir: "$(-2, 4)$" },
        { hata: "Kökleri ters işaretli bulmak", uretir: "$[-4, 2]$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "$x^2 - 2x - 8 \\le 0$ eşitsizliğinin çözüm kümesini bulunuz.",
        cevap: "$(x - 4)(x + 2) = 0 \\Rightarrow$ kökler $-2$ ve $4$. $a > 0$ olduğundan ifade kökler arasında negatiftir $\\Rightarrow \\text{Ç} = [-2, 4]$",
      },
    },
    {
      id: "denklem10-07-kok-yok-esitsizlik",
      ad: "Kökü olmayan ifadede eşitsizlik",
      aciklama:
        "Eşitsizlikteki ikinci dereceden ifadenin diskriminantı negatiftir; işaret tablosuna yazacak kök yoktur. Bu durumda ifade her $x$ için $a$ ile aynı işaretlidir; çözüm kümesi ya bütün gerçek sayılar ya da boş kümedir.",
      yontem: [
        "$\\Delta = b^2 - 4ac$ değerini hesapla.",
        "$\\Delta < 0$ ise ifadenin işaret değiştirmediğini, her $x$ için $a$ ile aynı işaretli olduğunu yaz.",
        "İstenen işaret $a$'nın işaretiyle aynıysa çözüm $\\mathbb{R}$, tersiyse $\\emptyset$ olur.",
        "$\\Delta = 0$ ise ifade yalnız çift kökte $0$ olur; bu noktayı ayrıca değerlendir.",
      ],
      celdiriciler: [
        { hata: "\"Kök yok, öyleyse çözüm de yok\" demek", uretir: "$\\emptyset$" },
        { hata: "$\\Delta$'yı $16 + 20 = 36$ diye hesaplayıp $-1$ ve $5$ köklerini bulmak", uretir: "$(-\\infty, -1) \\cup (5, \\infty)$" },
        { hata: "$(x - 2)^2 > -1$ yazıp iki tarafın kökünü alarak $x > 2$ demek", uretir: "$(2, \\infty)$" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      ornek: {
        soru: "$x^2 - 4x + 5 > 0$ eşitsizliğinin çözüm kümesini bulunuz.",
        cevap: "$\\Delta = 16 - 20 = -4 < 0$ ve $a = 1 > 0 \\Rightarrow$ ifade her $x$ için pozitiftir $\\Rightarrow \\text{Ç} = \\mathbb{R}$",
      },
    },
  ],
};

export default kb;
