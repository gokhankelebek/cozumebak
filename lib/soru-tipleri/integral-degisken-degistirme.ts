import type { TopicSoruTipleri } from "./types";

// İntegralde Değişken Değiştirme (AYT · İntegral). u-dönüşümünün tüm sınav
// kılıkları: klasik iç fonksiyon, du katsayı ayarı, köklü/üslü iç, f′/f = ln|f|,
// trigonometrik dönüşüm ve belirli integralde sınır dönüştürme tuzağı.
// Ordered easy→hard. Every örnek is hand-verified.
const kb: TopicSoruTipleri = {
  slug: "integral-degisken-degistirme",
  durum: "verified", // → "verified" after teacher sign-off
  tipler: [
    {
      id: "integral-degisken-degistirme-01-klasik-u",
      ad: "$u$ = iç fonksiyon klasiği (türev yanında hazır)",
      aciklama:
        "İç fonksiyonun türevi çarpan olarak integrand'da hazır durur: $\\int 2x(x^2+1)^5 \\, dx$ gibi. Dönüşümün tanıtım sorusu.",
      yontem: [
        "Parantez içindeki (üs alınan) ifadeyi $u$ seç: $u = x^2+1$.",
        "$du = 2x \\cdot dx$ olduğunu gör; integrand'daki $2x \\cdot dx$ bloğu tam $du$'dur.",
        "$\\int u^5 \\, du = \\frac{u^6}{6} + C$ hesapla, $u$'yu GERİ KOY: sonuç $x$ cinsinden yazılır.",
      ],
      celdiriciler: [
        { hata: "$2x$ çarpanını yok sayıp parantezi ayrıca, $2x$'i ayrıca integrallemek (çarpımı terim terim integrallenir sanmak)", uretir: "$x^2 \\cdot \\frac{(x^2+1)^6}{6}$ gibi fazladan çarpanlı, türevi integrand'ı tutmayan ifade" },
        { hata: "Sonucu $u$ cinsinden bırakmak", uretir: "$\\frac{u^6}{6} + C$ — şıklarda $x$'li karşılığı bulamayıp yanlış eşleştirme" },
        { hata: "$u^6$'yı 6'ya bölmeyi unutmak", uretir: "$(x^2+1)^6 + C$ — 6 kat büyük ifade" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: { soru: "$\\int 2x(x^2+1)^5 \\, dx$ aşağıdakilerden hangisidir?", cevap: "$\\frac{(x^2+1)^6}{6} + C$ ($u=x^2+1$, $du=2x \\, dx$)" },
    },
    {
      id: "integral-degisken-degistirme-02-katsayi-ayari",
      ad: "$du$ katsayı ayarlama ($\\frac{1}{2}$, $\\frac{1}{3}$ çarpanı)",
      aciklama:
        "İç fonksiyonun türevi integrand'da eksik katsayıyla durur: $\\int x \\cdot \\cos(x^2) \\, dx$'te $du=2x \\, dx$ ama elimizde sadece $x \\, dx$ var. Sabitle çarpıp bölerek ayarlanır.",
      yontem: [
        "$u$ = iç fonksiyon seç, $du$'yu yaz: $u = x^2 \\Rightarrow du = 2x \\cdot dx$.",
        "Elindeki diferansiyeli $du$ cinsinden çöz: $x \\cdot dx = \\frac{du}{2}$.",
        "Sabiti integralin önüne al: $\\int x \\cdot \\cos(x^2) \\, dx = \\frac{1}{2}\\int \\cos u \\, du = \\frac{1}{2} \\sin u + C$; $u$'yu geri koy.",
      ],
      celdiriciler: [
        { hata: "$\\frac{1}{2}$ çarpanını hiç yazmamak ($x \\, dx$'i doğrudan $du$ saymak)", uretir: "$\\sin(x^2)+C$ — doğrunun 2 katı, en dolu çeldirici şık" },
        { hata: "Ayarı ters yapmak ($\\frac{1}{2}$ yerine 2 ile çarpmak)", uretir: "$2\\sin(x^2)+C$ — 4 kat hatalı" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: { soru: "$\\int x \\cdot \\cos(x^2) \\, dx$ aşağıdakilerden hangisidir?", cevap: "$\\frac{1}{2} \\cdot \\sin(x^2) + C$ ($u=x^2$, $x \\, dx = \\frac{du}{2}$)" },
    },
    {
      id: "integral-degisken-degistirme-03-koklu-ic",
      ad: "Köklü / üslü iç fonksiyon ($x \\cdot \\sqrt{x^2+a}$ tipi)",
      aciklama:
        "Kök içinde $x^2$, dışında $x$ çarpanı: $\\int x\\sqrt{x^2+9} \\, dx$. Katsayı ayarı + kesirli üs kuvvet kuralı birlikte çalışır; belirli hâliyle de sorulur.",
      yontem: [
        "$u$ = kök içi seç: $u = x^2+9 \\Rightarrow du = 2x \\cdot dx \\Rightarrow x \\cdot dx = \\frac{du}{2}$.",
        "$\\frac{1}{2}\\int \\sqrt{u} \\, du = \\frac{1}{2} \\cdot \\frac{u^{\\frac{3}{2}}}{\\frac{3}{2}} = \\frac{1}{3}u^{\\frac{3}{2}} + C$.",
        "Belirli integralde $u$ sınırlarını hesapla ve $u$ üzerinden bitir ($x$'e dönmene gerek yok).",
      ],
      celdiriciler: [
        { hata: "$\\sqrt{u}$'nun integralinde $\\frac{3}{2}$'ye bölmeyi unutmak", uretir: "$\\frac{1}{2} \\cdot u^{\\frac{3}{2}}$ katsayılı — $\\frac{3}{2}$ kat hatalı değer" },
        { hata: "$\\frac{1}{2}$ katsayı ayarını atlamak", uretir: "Doğru cevabın 2 katı ($\\frac{98}{3}$ yerine $\\frac{196}{3}$)" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: { soru: "$\\int_0^4 x \\cdot \\sqrt{x^2+9} \\, dx$ kaçtır?", cevap: "$u=x^2+9$, sınırlar $9 \\to 25$: $\\frac{1}{2}\\int_9^{25} \\sqrt{u} \\, du = \\frac{1}{3}\\left(25^{\\frac{3}{2}}-9^{\\frac{3}{2}}\\right) = \\frac{125-27}{3} = \\frac{98}{3}$" },
    },
    {
      id: "integral-degisken-degistirme-04-lnf",
      ad: "$\\frac{f'}{f}$ biçimi ($\\int \\frac{f'}{f} \\, dx = \\ln|f| + C$)",
      aciklama:
        "Payın, paydanın türevi olduğu kesir: $\\int \\frac{3x^2}{x^3+1} \\, dx$. Payı görünce türev-payda ilişkisini fark etmek sorunun tamamıdır.",
      yontem: [
        "Paydanın türevini al ve payla karşılaştır; katsayı farkı varsa ayarla.",
        "Kural: $\\int \\frac{f'(x)}{f(x)} \\, dx = \\ln|f(x)| + C$.",
        "$e^x$'li kesirlerde de aynı desen: $\\int \\frac{e^x}{e^x+1} \\, dx = \\ln(e^x+1)+C$.",
      ],
      celdiriciler: [
        { hata: "Kesiri bölüm kuralı/kuvvet kuralıyla integrallemeye çalışmak", uretir: "$-\\frac{1}{x^3+1}$ benzeri $\\ln$'siz yanlış ifade" },
        { hata: "Pay ile payda türevi arasındaki katsayıyı ayarlamamak (pay $x^2$ iken)", uretir: "3 kat hatalı: $3\\ln|x^3+1|$ yerine $\\ln|x^3+1|$ gereken yerde karışıklık" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: { soru: "$\\int \\frac{3x^2}{x^3+1} \\, dx$ aşağıdakilerden hangisidir?", cevap: "$\\ln|x^3+1| + C$ (pay = paydanın türevi)" },
    },
    {
      id: "integral-degisken-degistirme-05-trigonometrik",
      ad: "Trigonometrik değişken değiştirme ($u = \\sin x$ temel hâli)",
      aciklama:
        "$\\int \\sin^n x \\cdot \\cos x \\, dx$ deseni: $\\cos x \\, dx$ bloğu, $u = \\sin x$ dönüşümünün hazır $du$'sudur. $\\frac{\\pi}{2}$'li sınırlarla belirli hâli klasiktir.",
      yontem: [
        "$\\cos x \\, dx$'i gör, $u = \\sin x$ seç: $du = \\cos x \\cdot dx$.",
        "$\\int u^n \\, du = \\frac{u^{n+1}}{n+1} + C$; geri koy: $\\frac{\\sin^{n+1} x}{n+1} + C$.",
        "Belirli integralde sınırları $u$'ya çevir: $x=0 \\Rightarrow u=0$, $x=\\frac{\\pi}{2} \\Rightarrow u=1$.",
      ],
      celdiriciler: [
        { hata: "$\\cos x$'i de ayrıca integrallemek ($\\sin x$ çarpanı eklemek)", uretir: "Fazladan çarpanlı, türevi tutmayan ifade" },
        { hata: "$u = \\cos x$ seçip işaret yönetimini karıştırmak", uretir: "İşaretçe ters ya da desenle uyuşmayan sonuç" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      kombinasyon: ["trigonometrik-fonksiyonlar-ayt"],
      ornek: { soru: "$\\int_0^{\\frac{\\pi}{2}} \\sin^3 x \\cdot \\cos x \\, dx$ kaçtır?", cevap: "$u=\\sin x$, sınırlar $0 \\to 1$: $\\int_0^1 u^3 \\, du = \\frac{1}{4}$" },
    },
    {
      id: "integral-degisken-degistirme-06-sinir-donusumu",
      ad: "Belirli integralde sınır dönüşümü (klasik tuzak)",
      aciklama:
        "Belirli integralde $u$ dönüşümü yapılınca SINIRLAR DA dönüşür. $x$ sınırlarını $u$'lu integralde aynen kullanmak, konunun bir numaralı tuzağıdır; ÖSYM çeldiriciyi tam bu hatadan kurar.",
      yontem: [
        "$u$ ve $du$'yu belirle: $u = x^2+1 \\Rightarrow du = 2x \\cdot dx$.",
        "Sınırları $u$'ya çevir: $x=0 \\Rightarrow u=1$, $x=1 \\Rightarrow u=2$. Artık integralin her şeyi $u$ dünyasında.",
        "$u$ üzerinden hesapla ve BİTİR; belirli integralde $x$'e geri dönmek gereksizdir.",
      ],
      celdiriciler: [
        { hata: "Sınırları dönüştürmeden $x$ sınırlarını $u$'lu integralde kullanmak", uretir: "$\\int_0^1 u^3 \\, du = \\frac{1}{4}$ — doğru cevap $\\frac{15}{4}$ iken sınavın en dolu yanlış şıkkı" },
        { hata: "$u$'lu sonucu $x$'e çevirip $x$ sınırlarını koyduktan sonra bir de $u$ sınırı uygulamak (çifte dönüşüm)", uretir: "Tutarsız, şıklarla eşleşmeyen değer — zaman kaybettirir" },
      ],
      zorluk: "Zor",
      sikCikar: true,
      kombinasyon: ["belirli-integral-teoremi"],
      ornek: { soru: "$\\int_0^1 2x(x^2+1)^3 \\, dx$ kaçtır?", cevap: "$u=x^2+1$, sınırlar $1 \\to 2$: $\\int_1^2 u^3 \\, du = \\frac{2^4-1^4}{4} = \\frac{15}{4}$" },
    },
  ],
};

export default kb;
