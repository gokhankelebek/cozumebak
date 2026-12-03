import type { TopicSoruTipleri } from "./types";

// Trigonometrik Denklemler (AYT · Trigonometri). Teacher's catalogue of how
// ÖSYM asks this topic. Ordered easy→hard. Every örnek is hand-verified;
// celdiriciler map each classic wrong answer to the exact mistake behind it.
const kb: TopicSoruTipleri = {
  slug: "trigonometrik-denklemler-ayt",
  durum: "verified", // → "verified" after teacher sign-off
  tipler: [
    {
      id: "trig-denklem-01-sinx-k",
      ad: "$\\sin x = k$ temel denklemi (iki kök ailesi)",
      aciklama:
        "$\\sin x=k$'nin çözümü İKİ ailedir: $x=\\alpha+2k\\pi$ ve $x=\\pi-\\alpha+2k\\pi$. Konunun giriş sorusu; ikinci aileyi (bütünler açıyı) unutmak bir numaralı hata.",
      yontem: [
        "$k$'yi özel açı değeriyle eşle: $\\sin\\alpha=k$ olan $\\alpha$'yı bul (ör. $\\sin x=\\frac{1}{2} \\Rightarrow \\alpha=\\frac{\\pi}{6}$).",
        "İki aileyi yaz: $x = \\alpha + 2k\\pi$ ve $x = \\pi - \\alpha + 2k\\pi$.",
        "Aralık verilmişse (genelde $[0, 2\\pi)$) $k$ değerlerini deneyip aralığa düşen kökleri listele.",
      ],
      celdiriciler: [
        { hata: "$\\pi-\\alpha$ ailesini (II. bölge kökünü) unutmak", uretir: "$\\sin x=\\frac{1}{2}$, $[0, 2\\pi)$ için tek kök $\\frac{\\pi}{6}$; kök toplamı $\\pi$ yerine $\\frac{\\pi}{6}$" },
        { hata: "sin simetrisi yerine cos simetrisi ($2\\pi-\\alpha$) kullanmak", uretir: "$\\frac{5\\pi}{6}$ yerine $\\frac{11\\pi}{6}$" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "$\\sin x = \\frac{1}{2}$ denkleminin $[0, 2\\pi)$ aralığındaki kökleri nelerdir?",
        cevap: "$x = \\frac{\\pi}{6}$ ve $x = \\pi - \\frac{\\pi}{6} = \\frac{5\\pi}{6}$",
      },
    },
    {
      id: "trig-denklem-02-cosx-k",
      ad: "$\\cos x = k$ temel denklemi (± simetri)",
      aciklama:
        "$\\cos x=k$'nin çözümü $x=\\pm\\alpha+2k\\pi$'dir; $[0, 2\\pi)$'de kökler $\\alpha$ ve $2\\pi-\\alpha$ olur (toplamları hep $2\\pi$). sin'in $\\pi-\\alpha$ simetrisiyle karıştırılır.",
      yontem: [
        "Denklemi $\\cos x=k$ biçimine getir (ör. $2\\cos x-\\sqrt{3}=0 \\Rightarrow \\cos x=\\frac{\\sqrt{3}}{2}$).",
        "$\\alpha$'yı bul, iki aileyi yaz: $x = \\pm\\alpha + 2k\\pi$.",
        "$[0, 2\\pi)$ içinde kökler $\\alpha$ ve $2\\pi-\\alpha$; kök toplamı istenirse doğrudan $2\\pi$.",
      ],
      celdiriciler: [
        { hata: "cos'a sin simetrisi ($\\pi-\\alpha$) uygulamak", uretir: "$\\cos x=\\frac{\\sqrt{3}}{2}$ için $\\frac{11\\pi}{6}$ yerine $\\frac{5\\pi}{6}$ (orada cos negatiftir)" },
        { hata: "$-\\alpha$ ailesini unutup tek kök almak", uretir: "Kök sayısı 2 yerine 1; toplam $2\\pi$ yerine $\\frac{\\pi}{6}$" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "$2\\cos x - \\sqrt{3} = 0$ denkleminin $[0, 2\\pi)$ aralığındaki kökleri nelerdir?",
        cevap: "$\\cos x=\\frac{\\sqrt{3}}{2} \\Rightarrow x = \\frac{\\pi}{6}$ ve $x = 2\\pi - \\frac{\\pi}{6} = \\frac{11\\pi}{6}$",
      },
    },
    {
      id: "trig-denklem-03-tanx-k",
      ad: "$\\tan x = k$ denklemi (periyot $\\pi$ tuzağı)",
      aciklama:
        "tan'ın periyodu $\\pi$'dir: çözüm TEK aile, $x=\\alpha+k\\pi$. Öğrenci $2\\pi$ periyot alışkanlığıyla $[0, 2\\pi)$'de kök kaçırır ya da olmayan kök üretir.",
      yontem: [
        "$\\tan x$'i yalnız bırak, $\\alpha$'yı bul (ör. $\\tan x=\\sqrt{3} \\Rightarrow \\alpha=\\frac{\\pi}{3}$).",
        "Tek aileyi yaz: $x = \\alpha + k\\pi$ (periyot $\\pi$, $2\\pi$ DEĞİL).",
        "$[0, 2\\pi)$ için $k=0$ ve $k=1$ dene: $\\alpha$ ve $\\alpha+\\pi$ — biri I./II., diğeri III./IV. bölgede.",
      ],
      celdiriciler: [
        { hata: "Periyodu $2\\pi$ alıp $\\alpha+\\pi$ kökünü atlamak", uretir: "$\\tan x=\\sqrt{3}$, $[0, 2\\pi)$ için tek kök $\\frac{\\pi}{3}$ ($\\frac{4\\pi}{3}$ kaçar)" },
        { hata: "tan pozitifken kökü II. bölgeye yazmak", uretir: "$\\frac{4\\pi}{3}$ yerine $\\frac{2\\pi}{3}$ (orada tan negatiftir)" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "$\\tan x = \\sqrt{3}$ denkleminin $[0, 2\\pi)$ aralığındaki kökleri nelerdir?",
        cevap: "$x = \\frac{\\pi}{3} + k\\pi \\Rightarrow x = \\frac{\\pi}{3}$ ve $x = \\frac{4\\pi}{3}$",
      },
    },
    {
      id: "trig-denklem-04-aralikta-kok-sayisi",
      ad: "Katlı açıda verilen aralıkta kök sayısı",
      aciklama:
        "$\\sin 2x=k$, $\\cos 3x=k$ gibi denklemlerde aralık, katlı açı için genişler: $x\\in[0, 2\\pi)$ ise $2x\\in[0, 4\\pi)$. Aralığı genişletmeyen öğrenci kök sayısını yarıya düşürür.",
      yontem: [
        "Katlı açıyı tek harf yap: $u=2x$; $x\\in[0, 2\\pi) \\Rightarrow u\\in[0, 4\\pi)$.",
        "Temel denklemi $u$ için çöz, GENİŞLEMİŞ aralıktaki tüm $u$ köklerini listele.",
        "Her $u$ kökünü ikiye böl ($x=\\frac{u}{2}$) ve say — kök sayısı katsayı kadar katlanır.",
      ],
      celdiriciler: [
        { hata: "Aralığı genişletmeyip $u$'yu $[0, 2\\pi)$'de çözmek", uretir: "$\\sin 2x=\\frac{1}{2}$ için 4 yerine 2 kök" },
        { hata: "$u$ köklerini 2'ye bölmeyi unutmak", uretir: "$\\frac{\\pi}{12}$ yerine $\\frac{\\pi}{6}$ ile başlayan yanlış kök listesi" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "$\\sin 2x = \\frac{1}{2}$ denkleminin $[0, 2\\pi)$ aralığında kaç kökü vardır?",
        cevap: "$2x\\in[0, 4\\pi)$: $2x = \\frac{\\pi}{6}, \\frac{5\\pi}{6}, \\frac{13\\pi}{6}, \\frac{17\\pi}{6} \\Rightarrow x = \\frac{\\pi}{12}, \\frac{5\\pi}{12}, \\frac{13\\pi}{12}, \\frac{17\\pi}{12} \\Rightarrow$ 4 kök",
      },
    },
    {
      id: "trig-denklem-05-carpanlara-ayirma",
      ad: "Çarpanlara ayrılan denklemler (her çarpan ayrı denklem)",
      aciklama:
        "$\\sin x(2\\cos x-1)=0$ tipinde her çarpan sıfıra eşitlenir. Kritik tuzak: denklemin iki yanını $\\sin x$ gibi bir çarpana BÖLMEK — o çarpanın kökleri kaybolur.",
      yontem: [
        "Her şeyi bir tarafa topla, ortak çarpan parantezine al.",
        "Her çarpanı ayrı ayrı sıfıra eşitle: $\\sin x=0$ ve $2\\cos x-1=0$.",
        "Her alt denklemin aralıktaki köklerini listele, birleştir (ortak kök varsa bir kez say).",
      ],
      celdiriciler: [
        { hata: "İki tarafı $\\sin x$'e bölmek ($\\sin x=0$ köklerini kaybetmek)", uretir: "4 yerine 2 kök (0 ve $\\pi$ kaybolur)" },
        { hata: "$2\\cos x-1=0$'ı $\\cos x=-\\frac{1}{2}$ diye çözmek (işaret)", uretir: "$\\frac{\\pi}{3}, \\frac{5\\pi}{3}$ yerine $\\frac{2\\pi}{3}, \\frac{4\\pi}{3}$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "$\\sin x \\cdot (2\\cos x - 1) = 0$ denkleminin $[0, 2\\pi)$ aralığında kaç kökü vardır?",
        cevap: "$\\sin x=0 \\Rightarrow x=0, \\pi$; $\\cos x=\\frac{1}{2} \\Rightarrow x=\\frac{\\pi}{3}, \\frac{5\\pi}{3} \\Rightarrow$ 4 kök",
      },
    },
    {
      id: "trig-denklem-06-iki-kat-aci-denklemi",
      ad: "İki kat açı içeren denklem ($\\sin 2x=\\cos x$ tipi)",
      aciklama:
        "$\\sin 2x=2\\sin x\\cos x$ açılımı yapılır, ortak çarpana alınır. Özdeşlik + çarpanlara ayırma birleşimi.",
      yontem: [
        "İki kat açıyı aç: $\\sin 2x=2\\sin x\\cos x$ (gerekirse $\\cos 2x$'in soruya uyan formunu seç).",
        "Her şeyi bir tarafa topla, ortak çarpana al — ASLA sadeleştirme (bölme) yapma.",
        "Her çarpanın köklerini aralıkta listele, birleştir.",
      ],
      celdiriciler: [
        { hata: "İki tarafı $\\cos x$'e bölüp $\\cos x=0$ köklerini kaybetmek", uretir: "4 yerine 2 kök ($\\frac{\\pi}{2}$ ve $\\frac{3\\pi}{2}$ kaybolur)" },
        { hata: "$\\sin 2x$'i $2\\sin x$ diye açmak", uretir: "$\\sin x$'li yanlış denklem; köklerle ilgisiz sonuç" },
      ],
      zorluk: "Zor",
      sikCikar: true,
      kombinasyon: ["trigonometrik-ozdeslikler-ayt"],
      ornek: {
        soru: "$\\sin 2x = \\cos x$ denkleminin $[0, 2\\pi)$ aralığında kaç kökü vardır?",
        cevap: "$\\cos x(2\\sin x-1)=0 \\Rightarrow \\cos x=0$: $\\frac{\\pi}{2}, \\frac{3\\pi}{2}$; $\\sin x=\\frac{1}{2}$: $\\frac{\\pi}{6}, \\frac{5\\pi}{6} \\Rightarrow$ 4 kök",
      },
    },
    {
      id: "trig-denklem-07-ikinci-derece",
      ad: "Kare içeren denklem (ikinci derece substitüsyon)",
      aciklama:
        "$2\\sin^2 x-\\sin x-1=0$ tipinde $\\sin x=t$ denir, ikinci derece denklem çözülür. $[-1,1]$ dışına düşen $t$ elenir; kalan her $t$ ayrı temel denklemdir.",
      yontem: [
        "$\\sin x=t$ (veya $\\cos x=t$) de; $t$ için ikinci derece denklemi çarpanlara ayır.",
        "$t$ köklerinden $[-1,1]$ dışında kalanı ELE — o kol çözüm vermez.",
        "Geçerli her $t$ için temel denklemi aralıkta çöz, kökleri birleştir.",
      ],
      celdiriciler: [
        { hata: "Çarpanlara ayırmayı $(2t+1)(t-1)$ yerine $(2t-1)(t+1)$ yapmak", uretir: "$\\sin x=\\frac{1}{2}$ ve $\\sin x=-1$ kolları: yanlış kök kümesi $\\left\\{\\frac{\\pi}{6}, \\frac{5\\pi}{6}, \\frac{3\\pi}{2}\\right\\}$" },
        { hata: "$[-1,1]$ dışındaki $t$ kökünü elemeden 'kök var' saymak", uretir: "cos'lu sürümlerde kök sayısı bir fazla" },
      ],
      zorluk: "Zor",
      sikCikar: true,
      kombinasyon: ["trigonometrik-ozdeslikler-ayt"],
      ornek: {
        soru: "$2\\sin^2 x - \\sin x - 1 = 0$ denkleminin $[0, 2\\pi)$ aralığında kaç kökü vardır?",
        cevap: "$(2\\sin x+1)(\\sin x-1)=0 \\Rightarrow \\sin x=1$: $\\frac{\\pi}{2}$; $\\sin x=-\\frac{1}{2}$: $\\frac{7\\pi}{6}, \\frac{11\\pi}{6} \\Rightarrow$ 3 kök",
      },
    },
    {
      id: "trig-denklem-08-carpana-ayrilan-kokler-toplami",
      ad: "Özdeşlikle çarpanlara ayrılan denklem (köklerin toplamı)",
      aciklama:
        "Denklemde $\\sin^2 x$, $\\cos^2 x$ ve $\\sin(2x)$ birlikte bulunur ve sağ taraf 1'dir. 1 yerine $\\sin^2 x + \\cos^2 x$ yazılınca terimler sadeleşir ve ortak çarpan parantezine alınabilir. Çarpanı bölerek sadeleştirmek kök kaybettirir; her çarpan ayrı ayrı sıfıra eşitlenir ve verilen aralıktaki bütün kökler toplanır.",
      yontem: [
        "$\\sin(2x) = 2\\sin x \\cdot \\cos x$ yaz; 1'i karşıya atıp $1 - \\cos^2 x = \\sin^2 x$ (ya da tersi) kullan.",
        "Ortak çarpanı paranteze al; bölerek sadeleştirme.",
        "Her çarpanı sıfıra eşitle ve aralıktaki kökleri bul.",
        "Aralığın uçlarının dahil olup olmadığına bak, sonra topla.",
      ],
      celdiriciler: [
        { hata: "$\\sin^2 x$'i bölerek sadeleştirip $\\sin x = 0$ kökünü kaybetmek", uretir: "$2\\pi$" },
        { hata: "$\\cos x = \\frac{1}{2}$ için yalnızca $\\frac{\\pi}{3}$'ü almak", uretir: "$\\frac{4\\pi}{3}$" },
        { hata: "Aralığa dahil olmayan 0 ve $2\\pi$'yi de saymak", uretir: "$5\\pi$" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "$0 < x < 2\\pi$ olmak üzere $\\cos^2 x + \\sin(2x) \\cdot \\sin x = 1$ eşitliğini sağlayan $x$ değerlerinin toplamı kaçtır? A) $\\frac{4\\pi}{3}$  B) $2\\pi$  C) $3\\pi$  D) $4\\pi$  E) $5\\pi$",
        cevap: "$\\sin(2x) \\cdot \\sin x = 2\\sin^2 x \\cdot \\cos x$ ve $1 - \\cos^2 x = \\sin^2 x \\Rightarrow 2\\sin^2 x \\cdot \\cos x = \\sin^2 x \\Rightarrow \\sin^2 x \\cdot (2\\cos x - 1) = 0$. $\\sin x = 0 \\Rightarrow x = \\pi$; $\\cos x = \\frac{1}{2} \\Rightarrow x = \\frac{\\pi}{3}, \\frac{5\\pi}{3}$. Toplam $\\pi + 2\\pi = 3\\pi \\Rightarrow$ cevap C",
      },
    },
  ],
};

export default kb;
