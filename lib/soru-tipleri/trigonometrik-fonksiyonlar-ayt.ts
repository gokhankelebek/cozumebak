import type { TopicSoruTipleri } from "./types";

// Trigonometrik Fonksiyonlar (AYT · Trigonometri). Teacher's catalogue of how
// ÖSYM asks this topic. Ordered easy→hard. Every örnek is hand-verified;
// celdiriciler map each classic wrong answer to the exact mistake behind it.
const kb: TopicSoruTipleri = {
  slug: "trigonometrik-fonksiyonlar-ayt",
  durum: "verified", // → "verified" after teacher sign-off
  tipler: [
    {
      id: "trig-fonk-01-ozel-acilar",
      ad: "Özel açı değerleriyle hesap ($30^\\circ$-$45^\\circ$-$60^\\circ$)",
      aciklama:
        "Tablodaki değerlerin doğrudan yerine konduğu işlem sorusu. Konunun ısınma sorusu; hız ve tablo hâkimiyeti sınanır.",
      yontem: [
        "Değerleri tablodan oku: $\\sin$ sırası $\\frac{\\sqrt{0}}{2}$, $\\frac{\\sqrt{1}}{2}$, $\\frac{\\sqrt{2}}{2}$, $\\frac{\\sqrt{3}}{2}$, $\\frac{\\sqrt{4}}{2}$; $\\cos$ aynı listenin tersi.",
        "$\\tan 30^\\circ = \\frac{\\sqrt{3}}{3}$, $\\tan 45^\\circ = 1$, $\\tan 60^\\circ = \\sqrt{3}$; $\\cot$, $\\tan$'ın çarpmaya göre tersi.",
        "İşlemi paydaları eşitleyerek dikkatle bitir; köklü çarpımlarda $\\sqrt{a} \\cdot \\sqrt{a} = a$.",
      ],
      celdiriciler: [
        { hata: "$\\sin 30^\\circ$ ile $\\sin 60^\\circ$ değerlerini birbiriyle karıştırmak", uretir: "Doğru cevabın işaretçe/değerce tersi ($\\frac{1}{2}$ yerine $-\\frac{1}{2}$)" },
        { hata: "$\\tan 30^\\circ = \\sqrt{3}$ sanmak ($\\tan 60^\\circ$ ile karıştırmak)", uretir: "3 kat büyük yanlış değer" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "$\\sin 60^\\circ \\cdot \\cos 30^\\circ - \\sin 30^\\circ \\cdot \\cos 60^\\circ$ işleminin sonucu kaçtır?",
        cevap: "$\\left(\\frac{\\sqrt{3}}{2}\\right)\\left(\\frac{\\sqrt{3}}{2}\\right) - \\left(\\frac{1}{2}\\right)\\left(\\frac{1}{2}\\right) = \\frac{3}{4} - \\frac{1}{4} = \\frac{1}{2}$",
      },
    },
    {
      id: "trig-fonk-02-max-min",
      ad: "$a \\cdot \\sin x + b$ biçiminin en büyük/en küçük değeri",
      aciklama:
        "$-1 \\le \\sin x \\le 1$ sınırından max–min bulma. Kısa ama garantili puan sorusu; toplam/çarpım biçiminde istenir.",
      yontem: [
        "$-1 \\le \\sin x \\le 1$ ($\\cos$ için de aynı) eşitsizliğini yaz.",
        "$a$ pozitifse $\\max = a + b$, $\\min = -a + b$; $a$ negatifse uçlar yer değiştirir.",
        "İstenen kombinasyonu (toplam, fark, çarpım) hesapla. Not: $\\max + \\min$ her zaman $2b$'dir.",
      ],
      celdiriciler: [
        { hata: "En küçük değer için $\\sin x = 0$ almak", uretir: "$\\min$'i $b$ sanmak ($2\\sin x + 3$'te toplamı 6 yerine 8 bulur)" },
        { hata: "Sabit terimi unutup yalnız $\\pm a$ uçlarını yazmak", uretir: "Toplamı 0 çıkaran yanlış çift" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "$f(x) = 2\\sin x + 3$ fonksiyonunun en büyük ve en küçük değerlerinin toplamı kaçtır?",
        cevap: "$\\max = 2 + 3 = 5$, $\\min = -2 + 3 = 1 \\Rightarrow$ toplam 6",
      },
    },
    {
      id: "trig-fonk-03-pisagor-ozdesligi",
      ad: "$\\sin^2 x + \\cos^2 x = 1$ ile değer hesabı (bölge işaretli)",
      aciklama:
        "$\\sin x$ (veya $\\cos x$) ve açının bölgesi verilir; diğer oranlar istenir. Karekökten çıkan $\\pm$ işaretini bölgeye göre seçmek sorunun asıl amacı.",
      yontem: [
        "Verilmeyeni özdeşlikten bul: $\\cos^2 x = 1 - \\sin^2 x$ (3-4-5, 5-12-13 üçlülerini tanı).",
        "Karekök iki işaretlidir; bölgeye göre TEK işareti seç (II'de $\\cos < 0$, III'te $\\sin < 0$ ...).",
        "$\\tan x = \\frac{\\sin x}{\\cos x}$ ile istenen orana geç; işaretin bölgeyle tutarlılığını kontrol et.",
      ],
      celdiriciler: [
        { hata: "Bölgeyi hiç kullanmayıp kökü pozitif almak", uretir: "$\\tan x = +\\frac{3}{4}$ (işaretçe ters cevap)" },
        { hata: "$\\cos^2 x = 1 - \\sin x$ yazmak (kareyi unutmak)", uretir: "Üçlüye uymayan bozuk kesir" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      kombinasyon: ["birim-cember-ayt", "trigonometrik-ozdeslikler-ayt"],
      ornek: {
        soru: "$x$, II. bölgede ve $\\sin x = \\frac{3}{5}$ ise $\\tan x$ kaçtır?",
        cevap: "$\\cos^2 x = 1 - \\frac{9}{25} = \\frac{16}{25}$, II. bölgede $\\cos x = -\\frac{4}{5} \\Rightarrow \\tan x = \\frac{\\frac{3}{5}}{-\\frac{4}{5}} = -\\frac{3}{4}$",
      },
    },
    {
      id: "trig-fonk-04-tan-verilen-oran",
      ad: "$\\tan x = k$ verilip $\\sin$–$\\cos$'lu oranın hesabı",
      aciklama:
        "Pay ve paydası $\\sin x$, $\\cos x$'te birinci dereceden (homojen) bir kesir verilir. Pay ve paydayı $\\cos x$'e bölmek soruyu tek satıra indirir.",
      yontem: [
        "Pay ve paydanın her terimini $\\cos x$'e böl ($\\cos x \\ne 0$).",
        "$\\frac{\\sin x}{\\cos x} = \\tan x$, $\\frac{\\cos x}{\\cos x} = 1$ yaz; kesir $\\tan x$ cinsine döner.",
        "$\\tan x = k$ değerini koy, hesapla. Sonuç bölgeden bağımsızdır.",
      ],
      celdiriciler: [
        { hata: "Paydayı unutup yalnız payı $\\tan x$ cinsine çevirmek", uretir: "$2\\tan x + 1 = 7$ gibi paydasız yanlış değer" },
        { hata: "Paydada $\\sin x - \\cos x$ yerine $\\cos x - \\sin x$ düzenlemek", uretir: "Doğru cevabın işaretçe tersi ($-\\frac{7}{2}$)" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "$\\tan x = 3$ ise $\\frac{2\\sin x + \\cos x}{\\sin x - \\cos x}$ ifadesinin değeri kaçtır?",
        cevap: "Pay-paydayı $\\cos x$'e böl: $\\frac{2\\tan x + 1}{\\tan x - 1} = \\frac{6 + 1}{3 - 1} = \\frac{7}{2}$",
      },
    },
    {
      id: "trig-fonk-05-periyot",
      ad: "Periyot bulma ($\\sin(ax+b)$, $\\cos(ax+b)$, $\\tan(ax+b)$)",
      aciklama:
        "İç fonksiyonu doğrusal olan trigonometrik fonksiyonun periyodu. Yalnız $x$'in katsayısı belirler; genlik ve faz şaşırtmacadır.",
      yontem: [
        "$\\sin$ ve $\\cos$ (tek kuvvet) için $T = \\frac{2\\pi}{|a|}$; $\\tan$ ve $\\cot$ için $T = \\frac{\\pi}{|a|}$.",
        "Genlik çarpanı, sabit terim ve faz kayması ($b$) periyodu DEĞİŞTİRMEZ.",
        "Toplam biçimindeki fonksiyonlarda her terimin periyodunu bul, ortak katını al.",
      ],
      celdiriciler: [
        { hata: "$T = 2\\pi \\cdot |a|$ almak (bölme yerine çarpma)", uretir: "$\\pi$ yerine $4\\pi$" },
        { hata: "$\\tan$'lı fonksiyonda da $\\frac{2\\pi}{|a|}$ kullanmak", uretir: "Doğru periyodun iki katı" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: { soru: "$f(x) = 3\\sin\\left(2x - \\frac{\\pi}{3}\\right) + 5$ fonksiyonunun periyodu kaçtır?", cevap: "$T = \\frac{2\\pi}{|2|} = \\pi$" },
    },
    {
      id: "trig-fonk-06-tanimsizlik",
      ad: "Tanımsızlık noktaları ($\\tan$, $\\cot$, $\\sec$, $\\csc$)",
      aciklama:
        "Fonksiyonun tanımsız olduğu $x$ değerleri istenir. Payda sıfır yapan açı aranır; iç fonksiyon varsa denklem içe kurulur.",
      yontem: [
        "$\\tan = \\frac{\\sin}{\\cos} \\Rightarrow \\cos = 0$ olan yerde tanımsız: $x = \\frac{\\pi}{2} + k\\pi$. $\\cot$ ve $\\csc$ için $\\sin = 0$: $x = k\\pi$.",
        "İç fonksiyon varsa denklemi içe yaz: $\\tan(ax)$ için $ax = \\frac{\\pi}{2} + k\\pi$, sonra $x$'i çöz.",
        "$k$'ye tam sayı değerleri verip istenen aralıktaki çözümleri listele.",
      ],
      celdiriciler: [
        { hata: "İçteki katsayıya bölmeyi unutmak ($\\tan 2x$ için $x = \\frac{\\pi}{2} + k\\pi$ demek)", uretir: "Yalnız $x = \\frac{\\pi}{2}$ — eksik ve yanlış küme" },
        { hata: "$\\tan$ yerine $\\cot$ koşulunu kullanmak ($\\sin 2x = 0$ çözmek)", uretir: "$(0, \\pi)$ aralığında $x = \\frac{\\pi}{2}$ — bambaşka nokta" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      kombinasyon: ["trigonometrik-denklemler-ayt"],
      ornek: {
        soru: "$f(x) = \\tan 2x$ fonksiyonu $(0, \\pi)$ aralığında hangi noktalarda tanımsızdır?",
        cevap: "$2x = \\frac{\\pi}{2} + k\\pi \\Rightarrow x = \\frac{\\pi}{4} + \\frac{k\\pi}{2} \\Rightarrow x = \\frac{\\pi}{4}$ ve $x = \\frac{3\\pi}{4}$",
      },
    },
    {
      id: "trig-fonk-07-grafik-okuma",
      ad: "Grafikten genlik ve periyot okuma",
      aciklama:
        "$y = a \\cdot \\sin(bx)$ (veya $\\cos$) grafiği verilir; $a$ ve $b$ (çoğu zaman $a \\cdot b$ ya da $a + b$) istenir. Grafiği formüle çevirme becerisi sınanır.",
      yontem: [
        "Genlik: $|a| = \\frac{\\max - \\min}{2}$; grafik $x$ eksenine simetrikse doğrudan tepe değeri.",
        "Periyodu grafikten TAM BİR dalga üzerinden oku; $b = \\frac{2\\pi}{T}$.",
        "Grafik $x = 0$'da 0'dan yukarı başlıyorsa $\\sin$, tepeden başlıyorsa $\\cos$ ailesindendir; yansımışsa $a < 0$.",
      ],
      celdiriciler: [
        { hata: "Genliği tepeden tepeye ($\\max - \\min = 8$) almak", uretir: "$a = 8 \\Rightarrow a \\cdot b = 16$" },
        { hata: "İki tam dalgayı tek dalga sanıp $T = 2\\pi$ okumak", uretir: "$b = 1 \\Rightarrow a \\cdot b = 4$" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      kombinasyon: ["fonksiyonlarin-donusumleri"],
      ornek: {
        soru: "Grafiği en büyük değeri 4, en küçük değeri $-4$ olan ve periyodu $\\pi$ olan $y = a \\cdot \\sin(bx)$ ($a, b > 0$) için $a \\cdot b$ kaçtır?",
        cevap: "$a = 4$, $b = \\frac{2\\pi}{\\pi} = 2 \\Rightarrow a \\cdot b = 8$",
      },
    },
  ],
};

export default kb;
