import type { TopicSoruTipleri } from "./types";

// Özel Fonksiyon Türevleri (AYT · Türev): trigonometrik, üstel ve logaritmik
// fonksiyonların türevleri, tekil ve zincir kuralıyla. Ordered easy→hard;
// every örnek hand-verified.
const kb: TopicSoruTipleri = {
  slug: "ozel-fonksiyon-turevleri",
  durum: "verified",
  tipler: [
    {
      id: "ozel-turev-01-trigonometrik",
      ad: "Temel trigonometrik türevler",
      aciklama:
        "$\\sin$, $\\cos$, $\\tan$, $\\cot$ temel türevleri ve toplamları. $(\\sin x)' = \\cos x$, $(\\cos x)' = -\\sin x$, $(\\tan x)' = \\frac{1}{\\cos^2 x}$, $(\\cot x)' = -\\frac{1}{\\sin^2 x}$.",
      yontem: [
        "Her terimin türevini tablodan al; işaretlere dikkat: $(\\cos x)'$ negatiftir.",
        "$\\tan$ ve $\\cot$ türevlerinde payda karesi ($\\frac{1}{\\cos^2 x}$, $\\frac{1}{\\sin^2 x}$).",
        "İstenen açıyı yerine koy (radyan).",
      ],
      celdiriciler: [
        { hata: "$(\\cos x)'$ türevini $+\\sin x$ almak", uretir: "Doğru cevaptan işaretçe sapma" },
        { hata: "$(\\tan x)' = \\frac{1}{\\cos x}$ sanmak (kare unutmak)", uretir: "Ölçekçe yanlış değer" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: { soru: "$f(x) = 2\\sin x + \\cos x$ ise $f'(0)$ kaçtır?", cevap: "$f'(x) = 2\\cos x - \\sin x$, $f'(0) = 2$" },
    },
    {
      id: "ozel-turev-02-ustel",
      ad: "Üstel fonksiyon türevi ($e^x$, $a^x$)",
      aciklama: "$(e^x)' = e^x$, $(a^x)' = a^x \\cdot \\ln a$. En sık hata: üstel ile kuvvet kuralını karıştırmak.",
      yontem: [
        "$e^x$'in türevi kendisidir.",
        "$a^x$'in türevi $a^x \\cdot \\ln a$ — $\\ln a$ çarpanını unutma.",
        "Noktayı yerine koy ($a^0 = 1$).",
      ],
      celdiriciler: [
        { hata: "$(a^x)' = x \\cdot a^{x-1}$ (kuvvet kuralı) sanmak", uretir: "Tümüyle yanlış, tabanı üsse indiren ifade" },
        { hata: "$(a^x)'$'de $\\ln a$ çarpanını unutmak", uretir: "$\\ln a$ katı kadar hatalı değer" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: { soru: "$f(x) = e^x + 2^x$ ise $f'(0)$ kaçtır?", cevap: "$f'(x) = e^x + 2^x \\cdot \\ln 2$, $f'(0) = 1 + \\ln 2$" },
    },
    {
      id: "ozel-turev-03-logaritma",
      ad: "Logaritma fonksiyonu türevi ($\\ln x$, $\\log_a x$)",
      aciklama: "$(\\ln x)' = \\frac{1}{x}$, $(\\log_a x)' = \\frac{1}{x \\cdot \\ln a}$.",
      yontem: [
        "$\\ln x$'in türevi $\\frac{1}{x}$.",
        "$\\log_a x$ için paydaya $\\ln a$ ekle: $\\frac{1}{x \\cdot \\ln a}$.",
        "Noktayı yerine koy.",
      ],
      celdiriciler: [
        { hata: "$(\\ln x)' = \\ln x$ veya $x \\cdot \\ln x$ sanmak", uretir: "Tümüyle yanlış ifade" },
        { hata: "$\\log_a x$ türevinde $\\ln a$'yı unutmak", uretir: "$\\ln a$ katı kadar hatalı" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: { soru: "$f(x) = \\ln x + x$ ise $f'(1)$ kaçtır?", cevap: "$f'(x) = \\frac{1}{x} + 1$, $f'(1) = 2$" },
    },
    {
      id: "ozel-turev-04-zincir-trig",
      ad: "Zincir kuralıyla trigonometrik türev",
      aciklama: "İçi fonksiyon olan trigonometrik ifade: $\\sin(g(x))$ gibi. İç türev şart.",
      yontem: [
        "Dış türevi al: $[\\sin(g)]' = \\cos(g) \\cdot g'$.",
        "İç fonksiyonun türeviyle çarp.",
        "İç türevi asla unutma.",
      ],
      celdiriciler: [
        { hata: "İç türevi unutmak", uretir: "Doğru cevabın iç-türev katı kadar küçüğü" },
        { hata: "$\\cos(3x)$ yerine $\\cos(x)$ yazmak", uretir: "Yanlış argümanlı değer" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      kombinasyon: ["toplam-fark-formulleri"],
      ornek: { soru: "$f(x) = \\sin(3x)$ ise $f'(0)$ kaçtır?", cevap: "$f'(x) = 3\\cos(3x)$, $f'(0) = 3$" },
    },
    {
      id: "ozel-turev-05-zincir-ustel",
      ad: "Zincir kuralıyla üstel türev",
      aciklama: "$e^{g(x)}$ veya $a^{g(x)}$. $[e^g]' = e^g \\cdot g'$.",
      yontem: [
        "$e^{g(x)}$'in türevi kendisi çarpı iç türev: $e^{g(x)} \\cdot g'(x)$.",
        "İç fonksiyonun türevini ayrı hesapla.",
        "Noktayı yerine koy.",
      ],
      celdiriciler: [
        { hata: "İç türevi unutmak ($(e^{x^2})' = e^{x^2}$ sanmak)", uretir: "$2x$ katı kadar eksik değer" },
        { hata: "Üsü kuvvet kuralıyla indirmek", uretir: "Yanlış polinomsal ifade" },
      ],
      zorluk: "Zor",
      sikCikar: true,
      ornek: { soru: "$f(x) = e^{x^2}$ ise $f'(1)$ kaçtır?", cevap: "$f'(x) = 2x \\cdot e^{x^2}$, $f'(1) = 2e$" },
    },
    {
      id: "ozel-turev-06-zincir-log",
      ad: "Zincir kuralıyla logaritmik türev",
      aciklama: "$\\ln(g(x))$ türevi $= \\frac{g'(x)}{g(x)}$. Sık hata: bölme yapısını $g'$ ile çarpmayı unutmak.",
      yontem: [
        "$[\\ln(g(x))]' = \\frac{1}{g(x)} \\cdot g'(x) = \\frac{g'(x)}{g(x)}$.",
        "Pay iç türev, payda iç fonksiyon.",
        "Sadeleştir, noktayı koy.",
      ],
      celdiriciler: [
        { hata: "$\\frac{1}{g(x)}$ yazıp $g'(x)$ ile çarpmayı unutmak", uretir: "İç türev katı kadar eksik değer" },
        { hata: "Payı/paydayı ters yazmak", uretir: "Tersine çevrilmiş hatalı ifade" },
      ],
      zorluk: "Zor",
      sikCikar: true,
      ornek: { soru: "$f(x) = \\ln(x^2+1)$ ise $f'(1)$ kaçtır?", cevap: "$f'(x) = \\frac{2x}{x^2+1}$, $f'(1) = 1$" },
    },
    {
      id: "ozel-turev-07-carpim-ozel",
      ad: "Çarpım/bölüm ile özel fonksiyon birleşimi",
      aciklama:
        "Bir çarpanı özel fonksiyon olan çarpım (ör. $x^2 \\cdot e^x$). Çarpım kuralı + özel fonksiyon türevi birlikte.",
      yontem: [
        "Çarpım kuralını kur: $(u \\cdot v)' = u'v + uv'$.",
        "Özel fonksiyon çarpanının türevini doğru al ($e^x \\to e^x$, $\\sin x \\to \\cos x, \\ldots$).",
        "Ortak çarpan parantezine al, noktayı koy.",
      ],
      celdiriciler: [
        { hata: "Özel fonksiyon çarpanının türevini yanlış almak", uretir: "İkinci terimi hatalı toplam" },
        { hata: "Çarpım yerine türevleri ayrı çarpmak", uretir: "Yapısal olarak yanlış, küçük değer" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      kombinasyon: ["turev-alma-kurallari"],
      ornek: { soru: "$f(x) = x^2 \\cdot e^x$ ise $f'(1)$ kaçtır?", cevap: "$f'(x) = e^x(x^2 + 2x)$, $f'(1) = 3e$" },
    },
  ],
};

export default kb;
