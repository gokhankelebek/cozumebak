import type { TopicSoruTipleri } from "./types";

// Sonsuzda Limit ve Asimptot (AYT · Limit ve Süreklilik). Teacher's catalogue of
// how ÖSYM asks this topic. Ordered easy→hard. Every örnek is hand-verified;
// celdiriciler map each classic wrong answer to the exact mistake that produces it.
const kb: TopicSoruTipleri = {
  slug: "sonsuzda-limit-asimptot",
  durum: "verified", // → "verified" after teacher sign-off
  tipler: [
    {
      id: "sonsuzda-limit-01-dereceler-esit",
      ad: "Rasyonel fonksiyonda $x \\to \\infty$ limiti (dereceler eşit)",
      aciklama:
        "Pay ve payda derecesi eşit rasyonel ifadenin sonsuzdaki limiti. Cevap baş katsayıların oranı; konunun ısınma sorusu.",
      yontem: [
        "Pay ve paydanın derecesini karşılaştır; eşitse limit baş katsayıların oranıdır.",
        "İstersen kanıtla: pay ve paydayı en büyük kuvvete böl, $\\frac{1}{x}$'li terimler $0$'a gider.",
        "Düşük dereceli terimler ve sabitler sonucu ETKİLEMEZ.",
      ],
      celdiriciler: [
        { hata: "Baş katsayılar yerine sabit terimlerin oranını almak", uretir: "Sabitlerin oranı — burada $-\\frac{1}{5}$ gibi ilgisiz bir kesir" },
        { hata: "$x$'i yerine büyük sayı koyup elde işlem yapmaya çalışmak", uretir: "Yuvarlama kaynaklı yakın ama yanlış bir değer, zaman kaybı" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "$\\lim_{x \\to \\infty} \\frac{4x^2+3x-1}{2x^2+5}$ kaçtır?",
        cevap: "Dereceler eşit ($2 = 2$); limit baş katsayıların oranı $\\frac{4}{2} = 2$",
      },
    },
    {
      id: "sonsuzda-limit-02-dereceler-farkli",
      ad: "Derece karşılaştırma: pay $<$ payda $\\to 0$, pay $>$ payda $\\to \\pm\\infty$",
      aciklama:
        "Dereceler farklıysa limit ya $0$ ya da $\\pm\\infty$. pay $>$ payda durumunda işaret, baş katsayıların işareti ve limitin yönüyle ($x \\to \\infty$ mu $-\\infty$ mu) belirlenir.",
      yontem: [
        "Pay derecesi $<$ payda derecesi $\\Rightarrow$ limit $0$.",
        "Pay derecesi $>$ payda derecesi $\\Rightarrow$ limit $\\pm\\infty$; işareti baş katsayı oranı ve yön belirler.",
        "$x \\to -\\infty$ ise tek dereceli baş terimlerin işaret değiştirdiğini unutma.",
      ],
      celdiriciler: [
        { hata: "Dereceleri hiç karşılaştırmadan katsayı oranı almak", uretir: "$0$ olacak limitte $\\frac{3}{1} = 3$ gibi bir kesir" },
        { hata: "pay $>$ payda ve $x \\to -\\infty$ iken işaret analizini atlamak", uretir: "$+\\infty$ yerine $-\\infty$ (veya tersi)" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "$\\lim_{x \\to \\infty} \\frac{3x+5}{x^2+1}$ kaçtır?",
        cevap: "Pay derecesi 1 $<$ payda derecesi 2 $\\Rightarrow$ limit $0$",
      },
    },
    {
      id: "sonsuzda-limit-03-yatay-asimptot-parametre",
      ad: "Yatay asimptottan parametre bulma",
      aciklama:
        "Rasyonel fonksiyonun yatay asimptotu verilir, katsayıdaki bilinmeyen istenir. Yatay asimptot = $x \\to \\pm\\infty$ limitidir; dereceler eşitse baş katsayı oranı.",
      yontem: [
        "Yatay asimptot $y = k \\Leftrightarrow \\lim_{x \\to \\infty} f(x) = k$.",
        "Dereceler eşitse baş katsayıların oranını $k$'ya eşitle.",
        "Bilinmeyeni çöz; soru çoğunlukla $a$'nın kendisini değil $2a - 3$ gibi bir ifadeyi ister — son adımı atlama.",
      ],
      celdiriciler: [
        { hata: "Yatay asimptotu payda sıfırıyla karıştırmak", uretir: "Parametre yerine düşey asimptot apsisi üzerinden ilgisiz değer" },
        { hata: "$a$'yı bulup soruda istenen ifadeyi hesaplamayı unutmak", uretir: "İstenen $2a+1$ iken seçeneklerde duran $a$ değeri" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "$f(x) = \\frac{(2a+1)x^2 + x}{3x^2 - 2}$ fonksiyonunun yatay asimptotu $y = 3$ ise $a$ kaçtır?",
        cevap: "Dereceler eşit $\\Rightarrow \\frac{2a+1}{3} = 3 \\Rightarrow 2a + 1 = 9 \\Rightarrow a = 4$",
      },
    },
    {
      id: "sonsuzda-limit-04-dusey-asimptot-sadelesme",
      ad: "Düşey asimptot bulma (sadeleşen çarpan tuzağı)",
      aciklama:
        "Payda sıfırları düşey asimptot ADAYIDIR, garantisi değil. Pay ile sadeleşen çarpanın sıfırı asimptot değil deliktir; ÖSYM bu tuzağı çok sever.",
      yontem: [
        "Pay ve paydayı çarpanlarına ayır.",
        "Ortak çarpanları sadeleştir; sadeleşen çarpanın sıfırında DELİK vardır, asimptot yoktur.",
        "Sadeleşmiş paydayı sıfır yapan (payı sıfır yapmayan) $x$ değerleri düşey asimptottur.",
      ],
      celdiriciler: [
        { hata: "Paydanın her sıfırını düşey asimptot saymak", uretir: "Asimptot sayısını 1 fazla bulmak (delik de sayılmış)" },
        { hata: "Payın sıfırını düşey asimptot sanmak", uretir: "Pay kökünden gelen ilgisiz bir apsis" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      kombinasyon: ["limit-hesaplama"],
      ornek: {
        soru: "$f(x) = \\frac{x-2}{x^2-4}$ fonksiyonunun düşey asimptotu hangi doğrudur?",
        cevap: "$x^2 - 4 = (x-2)(x+2)$; $(x-2)$ sadeleşir $\\Rightarrow f(x) = \\frac{1}{x+2}$. $x = 2$ delik, tek düşey asimptot $x = -2$",
      },
    },
    {
      id: "sonsuzda-limit-05-asimptotlardan-parametre",
      ad: "Düşey + yatay asimptot birlikte: iki parametre",
      aciklama:
        "$f(x) = \\frac{ax+b}{x+c}$ tipinde hem düşey hem yatay asimptot verilip katsayılar istenir. İki bilgi iki denklem üretir.",
      yontem: [
        "Düşey asimptot $x = d \\Rightarrow$ payda $x = d$'de sıfır: paydadan bir denklem.",
        "Yatay asimptot $y = k \\Rightarrow$ baş katsayıların oranı $k$: paydan bir denklem.",
        "Bilinmeyenleri çöz, istenen ifadeyi (toplam/çarpım) hesapla.",
      ],
      celdiriciler: [
        { hata: "Düşey asimptot $x = -2$ iken paydaya $b = -2$ yazmak (işaret)", uretir: "$b$'nin işaretçe tersi, toplam/çarpım kayması" },
        { hata: "Yatay asimptot bilgisini pay sıfırına bağlamak", uretir: "$a$ için kökten türetilmiş ilgisiz değer" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "$f(x) = \\frac{ax+1}{x+b}$ fonksiyonunun düşey asimptotu $x = -2$, yatay asimptotu $y = 3$ ise $a + b$ kaçtır?",
        cevap: "Payda: $-2 + b = 0 \\Rightarrow b = 2$; yatay: $\\frac{a}{1} = 3 \\Rightarrow a = 3$. $a + b = 5$",
      },
    },
    {
      id: "sonsuzda-limit-06-eslenik",
      ad: "$\\infty - \\infty$ belirsizliği: köklü fark (eşlenik)",
      aciklama:
        "$\\lim_{x \\to \\infty} \\left(\\sqrt{x^2+bx} - x\\right)$ tipi. Doğrudan $\\infty - \\infty$ belirsizliği; eşlenikle çarpıp bölerek kurtarılır. Hızlı sonuç: $\\frac{b}{2}$.",
      yontem: [
        "Eşleniği $\\left(\\sqrt{x^2+bx} + x\\right)$ ile çarp ve böl: pay $x^2 + bx - x^2 = bx$ olur.",
        "Pay ve paydayı $x$'e böl: $\\frac{b}{\\sqrt{1+\\frac{b}{x}}+1}$.",
        "$x \\to \\infty$ iken $\\frac{b}{x} \\to 0 \\Rightarrow$ limit $\\frac{b}{1+1} = \\frac{b}{2}$. Kontrol için bu kısayolu ezberle.",
      ],
      celdiriciler: [
        { hata: "$\\sqrt{x^2+bx} \\approx x$ deyip farkı doğrudan $0$ saymak", uretir: "0 (belirsizlik çözülmeden verilen cevap)" },
        { hata: "Eşlenikten sonra paydayı unutup limiti $b$ almak", uretir: "Doğru cevabın 2 katı ($6x/\\ldots$ yerine 6)" },
      ],
      zorluk: "Zor",
      sikCikar: true,
      kombinasyon: ["limit-hesaplama"],
      ornek: {
        soru: "$\\lim_{x \\to \\infty} \\left(\\sqrt{x^2+6x} - x\\right)$ kaçtır?",
        cevap: "Eşlenikle: $\\frac{6x}{\\sqrt{x^2+6x}+x} = \\frac{6}{\\sqrt{1+\\frac{6}{x}}+1} \\to \\frac{6}{2} = 3$",
      },
    },
    {
      id: "sonsuzda-limit-07-eksi-sonsuz-kok",
      ad: "$x \\to -\\infty$'da köklü ifade ($|x|$ işaret tuzağı)",
      aciklama:
        "$\\sqrt{a^2x^2+\\ldots}$ içeren ifadenin $x \\to -\\infty$ limiti. $\\sqrt{x^2} = |x|$ ve $x<0$ için $|x| = -x$ olduğundan işaret değişir; konunun en seçici sorusu.",
      yontem: [
        "Kökün içinden $x^2$'yi çek: $\\sqrt{a^2x^2+bx} = |x| \\cdot \\sqrt{a^2+\\frac{b}{x}}$.",
        "$x \\to -\\infty$ için $|x| = -x$ yaz — kritik adım budur.",
        "Pay ve paydayı $x$'e bölüp $\\frac{1}{x}$'li terimleri $0$'a gönder; işareti son kez kontrol et.",
      ],
      celdiriciler: [
        { hata: "$x \\to -\\infty$ iken $|x| = x$ almak (işareti unutmak)", uretir: "Doğru cevabın işaretçe tersi ($-2$ yerine $+2$)" },
        { hata: "Yönü hiç düşünmeden katsayı oranı yazmak", uretir: "Pozitif katsayı oranı — işaretsiz yanlış değer" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      ornek: {
        soru: "$\\lim_{x \\to -\\infty} \\frac{\\sqrt{4x^2+x}}{x+3}$ kaçtır?",
        cevap: "$\\sqrt{4x^2+x} = |x|\\sqrt{4+\\frac{1}{x}} = -x\\sqrt{4+\\frac{1}{x}}$ ($x<0$). Bölünce $-\\frac{\\sqrt{4}}{1} = -2$",
      },
    },
  ],
};

export default kb;
