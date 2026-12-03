import type { TopicSoruTipleri } from "./types";

// İkinci Dereceden Denklemler (AYT · İkinci Dereceden Denklemler). Teacher's
// catalogue of how ÖSYM asks this topic. Ordered easy→hard. Every örnek is
// hand-verified; celdiriciler map each classic wrong answer to the exact
// mistake that produces it.
const kb: TopicSoruTipleri = {
  slug: "ikinci-derece-denklem-ayt",
  durum: "verified", // → "verified" after teacher sign-off
  tipler: [
    {
      id: "ikinci-derece-denklem-01-kok-bulma",
      ad: "Kök bulma (çarpanlara ayırma / formül)",
      aciklama:
        "Denklemin kökleri doğrudan istenir. Çarpanlara ayrılıyorsa ayır; ayrılmıyorsa diskriminant formülü. Konunun kapı sorusu.",
      yontem: [
        "Önce çarpanlara ayırmayı dene: $x^2+bx+c$'de çarpımı $c$, toplamı $-b$ olan iki sayı ara.",
        "Ayrılmıyorsa formül: $x = \\frac{-b \\pm \\sqrt{\\Delta}}{2a}$, $\\Delta = b^2-4ac$.",
        "Kökleri denklemde yerine koyup sağlamasını yap (10 saniyelik sigorta).",
      ],
      celdiriciler: [
        { hata: "Çarpanlardaki sayıları kök sanmak ($(x-2)(x-3)$'ten kökleri $-2$, $-3$ okumak)", uretir: "Doğru köklerin işaretçe tersleri" },
        { hata: "Formülde $-b$ yerine $b$ yazmak", uretir: "Kökler toplamı ters işaretli yanlış kök çifti" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      kombinasyon: ["carpanlara-ayirma-tyt"],
      ornek: { soru: "$x^2-5x+6=0$ denkleminin büyük kökü kaçtır?", cevap: "$(x-2)(x-3)=0 \\Rightarrow$ kökler $2$ ve $3$, büyük kök $3$" },
    },
    {
      id: "ikinci-derece-denklem-02-diskriminant",
      ad: "Diskriminantla kök varlığı / çift kök koşulu (parametre)",
      aciklama:
        "Parametreli denklemde 'çift (çakışık) kök', 'farklı iki reel kök' ya da 'reel kök yok' koşulu verilir. $\\Delta$'nın işareti üzerinden parametre çözülür.",
      yontem: [
        "$\\Delta = b^2-4ac$'yi parametre cinsinden yaz.",
        "Koşulu çevir: çift kök $\\Rightarrow$ $\\Delta=0$, farklı iki reel kök $\\Rightarrow$ $\\Delta>0$, reel kök yok $\\Rightarrow$ $\\Delta<0$.",
        "Denklemi/eşitsizliği parametre için çöz; 'tam sayı' gibi ek koşul varsa en son uygula.",
      ],
      celdiriciler: [
        { hata: "$\\Delta = b^2+4ac$ yazmak (işaret hatası)", uretir: "Parametrenin ters işaretli değeri" },
        { hata: "Çift kök için $\\Delta=0$ yerine $\\Delta>0$ kullanmak", uretir: "Tek değer yerine aralık — şıklarla eşleşmeyen sonuç" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: { soru: "$x^2-6x+m=0$ denkleminin çift kökü olduğuna göre $m$ kaçtır?", cevap: "$\\Delta=36-4m=0 \\Rightarrow m=9$" },
    },
    {
      id: "ikinci-derece-denklem-03-vieta",
      ad: "Vieta: kökler toplamı ve çarpımı",
      aciklama:
        "Kökleri bulmadan $x_1+x_2=-\\frac{b}{a}$ ve $x_1 \\cdot x_2=\\frac{c}{a}$ kullanılır; çoğu kez katsayıda bilinmeyen vardır. $a$'ya bölmeyi unutturan katsayılar bilerek seçilir.",
      yontem: [
        "Denklemi $ax^2+bx+c=0$ biçimine getir, $a$, $b$, $c$'yi netleştir.",
        "$x_1+x_2 = -\\frac{b}{a}$, $x_1 \\cdot x_2 = \\frac{c}{a}$ yaz — $a \\ne 1$ ise bölmeyi atlama.",
        "Verilen koşulu (toplam/çarpım değeri) formüle eşleyip bilinmeyeni çöz.",
      ],
      celdiriciler: [
        { hata: "$a$'ya bölmeyi unutmak ($x_1 \\cdot x_2=c$ sanmak)", uretir: "Doğru cevabın $a$ katı / $a$'da biri" },
        { hata: "Çarpım formülüne toplamın eksisini bulaştırmak ($x_1 \\cdot x_2=-\\frac{c}{a}$ yazmak)", uretir: "Doğru cevabın işaretçe tersi" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: { soru: "$2x^2-6x+k=0$ denkleminde köklerin çarpımı $5$ ise $k$ kaçtır?", cevap: "$x_1 \\cdot x_2=\\frac{k}{2}=5 \\Rightarrow k=10$" },
    },
    {
      id: "ikinci-derece-denklem-04-simetrik-ifade",
      ad: "Köklere bağlı simetrik ifade ($x_1^2+x_2^2$, $\\frac{1}{x_1}+\\frac{1}{x_2}$)",
      aciklama:
        "Kökler bulunmadan, istenen ifade toplam-çarpım cinsine çevrilir: $x_1^2+x_2^2=(x_1+x_2)^2-2x_1x_2$, $\\frac{1}{x_1}+\\frac{1}{x_2}=\\frac{x_1+x_2}{x_1x_2}$. ÖSYM'nin Vieta üstüne kurduğu standart ikinci adım.",
      yontem: [
        "Vieta ile $x_1+x_2$ ve $x_1 \\cdot x_2$'yi yaz.",
        "İstenen ifadeyi bu ikisine çevir: kare toplamı için $(\\text{toplam})^2-2(\\text{çarpım})$; ters toplamı için $\\frac{\\text{toplam}}{\\text{çarpım}}$.",
        "Sayıları yerine koy; kökleri TEK TEK bulmaya asla kalkışma.",
      ],
      celdiriciler: [
        { hata: "$x_1^2+x_2^2 = (x_1+x_2)^2$ sanmak ($2x_1x_2$'yi düşmemek)", uretir: "Doğru cevaptan $2x_1x_2$ kadar büyük değer" },
        { hata: "$-2x_1x_2$ yerine $+2x_1x_2$ almak", uretir: "Doğru cevaptan $4x_1x_2$ kadar sapmış değer" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: { soru: "$x^2-4x+2=0$ denkleminin kökleri $x_1$ ve $x_2$ ise $x_1^2+x_2^2$ kaçtır?", cevap: "$x_1^2+x_2^2=(x_1+x_2)^2-2x_1x_2=16-2 \\cdot 2=12$" },
    },
    {
      id: "ikinci-derece-denklem-05-bir-kok-verilen",
      ad: "Bir kökü verilen denklemde parametre + diğer kök",
      aciklama:
        "Parametreli denklemin bir kökü sayı olarak verilir; parametre ve/veya diğer kök istenir. Kökü yerine koy, sonra Vieta ile diğer köke geç. İki soruluk iş tek soruda.",
      yontem: [
        "Verilen kökü denklemde yerine koy, parametreyi çöz.",
        "Diğer kök için Vieta kullan: $x_2 =$ (kökler toplamı) $- x_1$ ya da $x_2 =$ (kökler çarpımı) $/ x_1$.",
        "Sorunun NEYİ istediğini işaretle: parametre mi, diğer kök mü? (En çok burada puan gider.)",
      ],
      celdiriciler: [
        { hata: "Parametreyi bulup diğer kök yerine parametreyi işaretlemek", uretir: "Parametrenin değeri (soru diğer kökü sorarken)" },
        { hata: "Kökü yerine koyarken bir terimin işaretini ters almak", uretir: "Yanlış parametre, ondan türeyen yanlış diğer kök" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "$x^2-7x+m=0$ denkleminin bir kökü $2$'dir. Diğer kökü kaçtır?",
        cevap: "$4-14+m=0 \\Rightarrow m=10$; kökler toplamı $7 \\Rightarrow$ diğer kök $7-2=5$",
      },
    },
    {
      id: "ikinci-derece-denklem-08-diskriminant-vieta-iliskisi",
      ad: "Diskriminant ile kökler toplamı arasında ilişki (parametre bulma)",
      aciklama:
        "Katsayıları bir parametreye bağlı denklemde diskriminantın kökler toplamının (ya da çarpımının) belirli bir katı olduğu söylenir; kökler çarpımı gibi başka bir değer istenir. Kökler toplamı çoğu zaman parametreden bağımsız bir sayı çıkar; diskriminant ise parametreye bağlı ikinci dereceden bir ifadedir. Parametrenin işaret koşulu iki adaydan birini eler.",
      yontem: [
        "Kökler toplamını ve çarpımını Vieta ile yaz: $-\\frac{b}{a}$ ve $\\frac{c}{a}$.",
        "Diskriminantı parametre cinsinden yaz: $b^2 - 4ac$.",
        "Verilen ilişkiyi kur ve parametre için çıkan denklemi çöz.",
        "İşaret koşuluna uyan değeri seç ve isteneni hesapla.",
      ],
      celdiriciler: [
        { hata: "İşaret koşulunu unutup $a = 1$ almak", uretir: "$-3$" },
        { hata: "Kökler çarpımında işareti kaçırmak ($\\frac{-3}{a}$ yerine $\\frac{3}{a}$)", uretir: "$-\\frac{3}{4}$" },
        { hata: "Kökler toplamını $-2$ almak (işaret hatası)", uretir: "Tam sayı olmayan $a$" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "$a$ negatif bir gerçel sayı olmak üzere $ax^2 - 2ax - 3 = 0$ denkleminin diskriminantı, kökler toplamının $8$ katına eşittir. Buna göre bu denklemin kökler çarpımı kaçtır? A) $-3$  B) $-\\frac{3}{4}$  C) $\\frac{1}{4}$  D) $\\frac{3}{4}$  E) $3$",
        cevap: "Kökler toplamı $\\frac{2a}{a} = 2$. $\\Delta = 4a^2 + 12a = 16 \\Rightarrow a^2 + 3a - 4 = 0 \\Rightarrow a = -4$ ($a = 1$ negatif değil). Kökler çarpımı $\\frac{-3}{a} = \\frac{3}{4} \\Rightarrow$ cevap D",
      },
    },
    {
      id: "ikinci-derece-denklem-06-denklem-kurma",
      ad: "Dönüştürülmüş kökleri verilen denklemi kurma",
      aciklama:
        "Kökleri $x_1$, $x_2$ olan denklemden, kökleri $2x_1$ ve $2x_2$ ya da $x_1+1$ ve $x_2+1$ gibi dönüşmüş yeni denklem istenir. $x^2-$(toplam)$x+$(çarpım)$=0$ kalıbı kurulur.",
      yontem: [
        "Eski denklemden Vieta ile $x_1+x_2$ ve $x_1 \\cdot x_2$'yi çıkar.",
        "Yeni köklerin toplamını ve çarpımını eskiler cinsinden hesapla (ör. $(x_1+1)(x_2+1)=x_1x_2+x_1+x_2+1$).",
        "Yeni denklemi yaz: $x^2 -$ (yeni toplam)$x +$ (yeni çarpım) $= 0$. Toplamın önündeki EKSİ kalıbın parçasıdır.",
      ],
      celdiriciler: [
        { hata: "$x^2-Sx+P$ kalıbında toplamın işaretini düz yazmak ($x^2+Sx+P$)", uretir: "Orta terimi işaretçe ters denklem" },
        { hata: "Yalnız toplamı dönüştürüp çarpımı eski bırakmak", uretir: "Sabit terimi yanlış denklem" },
      ],
      zorluk: "Zor",
      sikCikar: true,
      ornek: {
        soru: "$x^2-3x+1=0$ denkleminin kökleri $x_1$, $x_2$'dir. Kökleri $x_1+1$ ve $x_2+1$ olan denklem nedir?",
        cevap: "Yeni toplam$=3+2=5$, yeni çarpım$=1+3+1=5 \\Rightarrow x^2-5x+5=0$",
      },
    },
    {
      id: "ikinci-derece-denklem-07-ortak-kok",
      ad: "Ortak kök problemi",
      aciklama:
        "İki denklemin bir ortak kökü olduğu söylenir, parametre istenir. Kökü belli denklemin köklerini tek tek deneyip parametre denklemini kurmak en hızlı yol; ek koşul (tam sayı vb.) doğru dalı seçtirir.",
      yontem: [
        "Katsayıları belli olan denklemin köklerini bul.",
        "Her kökü parametreli denklemde yerine koy, her dal için parametreyi hesapla.",
        "Sorudaki ek koşulla (parametre tam sayı, pozitif vb.) doğru dalı seç.",
      ],
      celdiriciler: [
        { hata: "Ek koşulu görmeyip öteki kökten gelen kesirli parametrede kalmak", uretir: "Diğer dalın kesirli/koşula aykırı değeri" },
        { hata: "Kökü yerine koyarken kare almayı unutmak ($x^2$ yerine $x$ yazmak)", uretir: "Birinci dereceden yanlış denklemin ürettiği parametre" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      kombinasyon: ["ikinci-derece-denklem-sistemleri-11"],
      ornek: {
        soru: "$x^2-5x+6=0$ ile $x^2-ax+8=0$ denklemlerinin bir ortak kökü vardır. $a$ tam sayı olduğuna göre $a$ kaçtır?",
        cevap: "İlk denklemin kökleri $2$ ve $3$. $x=2$: $4-2a+8=0 \\Rightarrow a=6$ (tam sayı ✓); $x=3$: $a=\\frac{17}{3}$ (elenir). $a=6$",
      },
    },
  ],
};

export default kb;
