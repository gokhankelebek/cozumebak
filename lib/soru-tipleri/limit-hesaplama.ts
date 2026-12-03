import type { TopicSoruTipleri } from "./types";

// Limit Hesaplama (AYT · Limit). Teacher's catalogue of how ÖSYM asks this
// topic. Ordered easy→hard. Every örnek is hand-verified; celdiriciler map each
// classic wrong answer to the exact mistake that produces it.
const kb: TopicSoruTipleri = {
  slug: "limit-hesaplama",
  durum: "verified", // → "verified" after teacher sign-off
  tipler: [
    {
      id: "limit-hesaplama-01-yerine-koyma",
      ad: "Doğrudan yerine koyma",
      aciklama:
        "Payda sıfırlanmıyorsa limit fonksiyon değeridir. Konunun ısınma sorusu; ilk hamle her soruda yerine koymaktır.",
      yontem: [
        "$x=a$'yı ifadede yerine koy.",
        "Payda 0 değilse sonuç budur — ek işlem arama.",
        "$\\frac{0}{0}$ çıkarsa belirsizlik var demektir; çarpanlara ayırma ya da eşleniğe geç.",
      ],
      celdiriciler: [
        { hata: "Yerine koymadan refleksle çarpanlara ayırmaya girişmek", uretir: "Gereksiz işlemde yapılan hesap hatası" },
        { hata: "Paydayı kontrol etmeden pay/payda ayrı sadeleştirmek", uretir: "Yanlış kesir değeri" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: { soru: "$\\lim_{x \\to 2} \\frac{x^2+3x-1}{x+1}$ kaçtır?", cevap: "Payda $3 \\ne 0$; $\\frac{4+6-1}{3} = \\frac{9}{3} = 3$" },
    },
    {
      id: "limit-hesaplama-02-carpanlara-ayirma",
      ad: "$\\frac{0}{0}$ belirsizliği — çarpanlara ayırma",
      aciklama:
        "Yerine koyunca $\\frac{0}{0}$ çıkan rasyonel ifade. Pay ve payda $(x-a)$ ortak çarpanını taşır; sadeleştirilip tekrar yerine konur.",
      yontem: [
        "Yerine koy, $\\frac{0}{0}$ olduğunu tespit et — bu 'limit yok' demek DEĞİLDİR.",
        "Pay ve paydayı çarpanlarına ayır; ikisinde de $(x-a)$ çarpanı çıkmalı.",
        "$(x-a)$'yı sadeleştir ($x \\ne a$ olduğundan serbest), sonra $x=a$'yı koy.",
      ],
      celdiriciler: [
        { hata: "$\\frac{0}{0}$ görünce 'limit yoktur' demek", uretir: "'Tanımsız/limit yok' şeklinde yanlış yargı" },
        { hata: "Paydayı yanlış çarpanlara ayırmak (örnekte $x^2-4x+3 = (x-3)(x+1)$ sanmak)", uretir: "$\\frac{6}{4} = \\frac{3}{2}$ gibi yanlış kesir" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      kombinasyon: ["carpanlara-ayirma-tyt", "sureklilik"],
      ornek: {
        soru: "$\\lim_{x \\to 3} \\frac{x^2-9}{x^2-4x+3}$ kaçtır?",
        cevap: "$\\frac{(x-3)(x+3)}{(x-3)(x-1)} = \\frac{x+3}{x-1}$, $x=3$'te $\\frac{6}{2} = 3$",
      },
    },
    {
      id: "limit-hesaplama-03-eslenik",
      ad: "$\\frac{0}{0}$ belirsizliği — köklü ifadede eşlenik",
      aciklama:
        "Kök içeren $\\frac{0}{0}$ belirsizliği. Kökü taşıyan kısmın eşleniğiyle pay ve payda BİRLİKTE çarpılır; ortak çarpan açığa çıkar.",
      yontem: [
        "$(\\sqrt{A}-B)(\\sqrt{A}+B) = A-B^2$ özdeşliğiyle kökü kaldır; eşleniği hem paya hem paydaya yaz.",
        "Ortaya çıkan $(x-a)$ ortak çarpanını sadeleştir.",
        "Kalan ifadede $x=a$'yı yerine koy; paydadaki $(\\sqrt{\\ldots} + B)$ artık sıfır değildir.",
      ],
      celdiriciler: [
        { hata: "Eşleniği yalnız paya uygulayıp paydaya yazmamak", uretir: "Örnekte $\\frac{x}{x} = 1$ gibi ölçeksiz yanlış değer" },
        { hata: "Sadeleşme sonrası paydadaki $+B$'yi unutmak ($\\frac{1}{\\sqrt{16}}$ yazmak)", uretir: "$\\frac{1}{4}$ (doğrusu $\\frac{1}{8}$)" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      kombinasyon: ["koklu-ifadeler"],
      ornek: {
        soru: "$\\lim_{x \\to 0} \\frac{\\sqrt{x+16}-4}{x}$ kaçtır?",
        cevap: "Eşlenikle: $\\frac{x}{x(\\sqrt{x+16}+4)} = \\frac{1}{\\sqrt{x+16}+4}$, $x=0$'da $\\frac{1}{4+4} = \\frac{1}{8}$",
      },
    },
    {
      id: "limit-hesaplama-04-limit-ozellikleri",
      ad: "Limit özellikleriyle birleşik hesap",
      aciklama:
        "$\\lim f$ ve $\\lim g$ sayı olarak verilir; toplam/çarpım/bölüm kombinasyonunun limiti istenir. Fonksiyon formülü yoktur, yalnız özellikler kullanılır.",
      yontem: [
        "Verilen limit değerlerini harf gibi düşün: $\\lim f = L$, $\\lim g = M$.",
        "İstenen ifadede limiti içeri dağıt: toplam, fark, çarpım, sabitle çarpım doğrudan; bölümde payda limiti $\\ne 0$ kontrolü yap.",
        "Sayıları yerine koyup tek kesirde topla.",
      ],
      celdiriciler: [
        { hata: "Çarpımın limitini toplamın limiti gibi almak ($f \\cdot g$ yerine $f+g$)", uretir: "Örnekte $\\frac{2}{3}$ yerine $\\frac{4}{5}$" },
        { hata: "Payda limitinin 0 olup olmadığını kontrol etmemek", uretir: "Geçersiz bölme — savunulamaz sonuç" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "$\\lim_{x \\to 1} f(x)=3$ ve $\\lim_{x \\to 1} g(x)=2$ ise $\\lim_{x \\to 1} \\frac{2f(x)-g(x)}{f(x) \\cdot g(x)}$ kaçtır?",
        cevap: "Pay $2 \\cdot 3-2=4$, payda $3 \\cdot 2=6 \\ne 0$; sonuç $\\frac{4}{6} = \\frac{2}{3}$",
      },
    },
    {
      id: "limit-hesaplama-05-trigonometrik",
      ad: "Trigonometrik limit ($\\frac{\\sin x}{x}$ kalıbı)",
      aciklama:
        "$\\lim_{x \\to 0} \\frac{\\sin x}{x} = 1$ temel limitine dayanan sorular. Sinüs argümanı ile payda eşlenerek katsayı oranı ortaya çıkarılır.",
      yontem: [
        "$\\frac{\\sin(kx)}{x}$ biçimine getir; $k$ ile çarpıp bölerek argümanı paydaya eşle: $\\frac{\\sin(kx)}{kx} \\to 1$.",
        "Geriye kalan katsayı oranını yaz: $\\lim_{x \\to 0} \\frac{\\sin(ax)}{bx} = \\frac{a}{b}$.",
        "$\\tan(kx)$ de aynı kalıba girer: $\\frac{\\tan(kx)}{kx} \\to 1$.",
      ],
      celdiriciler: [
        { hata: "$\\frac{\\sin x}{x} = 1$ diye her oranı 1 saymak", uretir: "Örnekte $\\frac{5}{3}$ yerine 1" },
        { hata: "Katsayı oranını ters kurmak ($\\frac{b}{a}$)", uretir: "Örnekte $\\frac{3}{5}$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      kombinasyon: ["trigonometrik-fonksiyonlar", "turevin-tanimi"],
      ornek: { soru: "$\\lim_{x \\to 0} \\frac{\\sin 5x}{3x}$ kaçtır?", cevap: "$\\frac{5}{3} \\cdot \\frac{\\sin 5x}{5x} \\to \\frac{5}{3} \\cdot 1 = \\frac{5}{3}$" },
    },
    {
      id: "limit-hesaplama-06-degisken-degistirme",
      ad: "Değişken değiştirmeli / bileşik limit",
      aciklama:
        "Kök dereceleri uyuşmayan ya da bileşke yapıdaki $\\frac{0}{0}$ limitleri. Uygun $u$ dönüşümüyle ifade polinom oranına çevrilir.",
      yontem: [
        "Kökleri tek seferde kaldıracak dönüşümü seç (örnekte $u = \\sqrt[3]{x}$, yani $x = u^3$).",
        "Limit noktasını da dönüştür: $x \\to a$ iken $u \\to$ ilgili değer.",
        "Yeni ifadeyi çarpanlara ayırıp sadeleştir; $u$ değerini yerine koy.",
      ],
      celdiriciler: [
        { hata: "$u^3-1 = (u-1)(u^2+u+1)$ açılımını $(u-1)(u^2+1)$ yazmak", uretir: "Örnekte $\\frac{1}{3}$ yerine $\\frac{1}{2}$" },
        { hata: "Limit noktasını dönüştürmeyi unutup $u \\to a$ almak", uretir: "Yanlış noktada hesaplanmış değer" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      kombinasyon: ["koklu-ifadeler", "carpanlara-ayirma-tyt"],
      ornek: {
        soru: "$\\lim_{x \\to 1} \\frac{\\sqrt[3]{x}-1}{x-1}$ kaçtır?",
        cevap: "$u=\\sqrt[3]{x} \\Rightarrow \\frac{u-1}{u^3-1} = \\frac{1}{u^2+u+1}$, $u \\to 1$'de $\\frac{1}{3}$",
      },
    },
    {
      id: "limit-hesaplama-07-sonlu-limitten-parametre",
      ad: "Sonlu limitten parametre bulma (payda sıfırsa pay da sıfır)",
      aciklama:
        "Parametreli iki fonksiyon için iki limit bilgisi verilir. Birincisi paydadaki fonksiyonun limit noktasında sıfır olduğunu gösterir. İkinci limit sonlu bir sayı olduğuna göre pay da o noktada sıfır olmalıdır; bu, ilk parametreyi verir. Sonra ortak çarpan sadeleştirilip limit hesaplanır ve kalan parametre bulunur.",
      yontem: [
        "Çarpımın limiti sıfırsa çarpanlardan biri sıfırdır; hangisinin sıfır olamayacağına bak (pozitif terimler).",
        "Bölümün limiti sonlu ve payda sıfıra gidiyorsa pay da sıfıra gider: buradan limit noktasını bul.",
        "Payı çarpanlarına ayır, ortak çarpanı sadeleştir.",
        "Kalan ifadede yerine koyup verilen limite eşitle.",
      ],
      celdiriciler: [
        { hata: "Pay sıfır olmalı koşulunu kullanmayıp $a$'yı bulamamak", uretir: "Yarım kalan çözüm" },
        { hata: "$b$ ve $c$'den yalnızca birini toplama katmak", uretir: "12" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      ornek: {
        soru: "$a$, $b$ ve $c$ pozitif gerçel sayılar olmak üzere $f(x) = ax^2 + 3$ ve $g(x) = (x - b)(x - c)$ fonksiyonları için $x \\to a$ iken $(f \\cdot g)(x)$ ifadesinin limiti $0$, $\\frac{f(x) - 30}{g(x)}$ ifadesinin limiti $-3$'tür. Buna göre $a + b + c$ toplamı kaçtır? A) 9  B) 12  C) 13  D) 15  E) 18",
        cevap: "$f(a) = a^3 + 3 > 0$ olduğundan $g(a) = 0$: $a$, $b$ ya da $c$'ye eşittir ($b = a$ diyelim). İkinci limit sonlu $\\Rightarrow f(a) = 30 \\Rightarrow a^3 = 27 \\Rightarrow a = 3$. $\\frac{3x^2 - 27}{(x - 3)(x - c)} = \\frac{3(x + 3)}{x - c} \\to \\frac{18}{3 - c} = -3 \\Rightarrow c = 9$. Toplam $3 + 3 + 9 = 15 \\Rightarrow$ cevap D",
      },
    },
  ],
};

export default kb;
