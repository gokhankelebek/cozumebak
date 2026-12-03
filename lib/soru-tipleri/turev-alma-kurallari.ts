import type { TopicSoruTipleri } from "./types";

// Türev Alma Kuralları (AYT · Türev). Teacher's catalogue of how ÖSYM asks this
// topic. Ordered easy→hard. Every örnek is hand-verified; celdiriciler map each
// classic wrong answer to the exact mistake that produces it.
const kb: TopicSoruTipleri = {
  slug: "turev-alma-kurallari",
  durum: "verified", // → "verified" after teacher sign-off
  tipler: [
    {
      id: "turev-alma-01-kuvvet",
      ad: "Kuvvet kuralı (polinom türevi)",
      aciklama:
        "Polinom veya kuvvet toplamının türevi ve bir noktada değeri. Konunun ısınma sorusu.",
      yontem: [
        "Her terim için üssü katsayıyla çarp, üssü bir azalt: $(x^n)' = n \\cdot x^{n-1}$.",
        "Sabit terimin türevi $0$; $x$'in katsayısı sabit terime iner.",
        "İstenen noktayı türevde yerine koy.",
      ],
      celdiriciler: [
        { hata: "Sabit terimi türevde koruyup eklemek", uretir: "Doğru cevaptan sabit kadar sapma" },
        { hata: "Üssü azaltmadan yalnızca katsayıyla çarpmak", uretir: "Bir derece yüksek yanlış ifade" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: { soru: "$f(x)=2x^3-4x+1$ ise $f'(2)$ kaçtır?", cevap: "$f'(x)=6x^2-4$, $f'(2)=20$" },
    },
    {
      id: "turev-alma-02-negatif-kesirli-us",
      ad: "Negatif ve kesirli üslü (köklü / $1 \\div x$) türev",
      aciklama:
        "İfadeyi önce üslü biçime çevirmeyi gerektiren köklü ve paydada değişkenli türevler.",
      yontem: [
        "$\\sqrt{x} = x^{\\frac{1}{2}}$, $\\frac{1}{x} = x^{-1}$, $\\frac{1}{x^2} = x^{-2}$ biçiminde yaz.",
        "Kuvvet kuralını uygula; kesirli/negatif üste dikkat.",
        "Sonucu tekrar kök/kesir biçimine döndür.",
      ],
      celdiriciler: [
        { hata: "Negatif üsün türevinde işareti yanlış almak", uretir: "Doğru terimin işaretçe tersi" },
        { hata: "Kesirli üsü 1 azaltmak yerine sabit bırakmak", uretir: "Yanlış üslü ifade" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: { soru: "$f(x)=\\sqrt{x} + \\frac{1}{x}$ ise $f'(1)$ kaçtır?", cevap: "$f'(x)=\\frac{1}{2\\sqrt{x}} - \\frac{1}{x^2}$, $f'(1)=-\\frac{1}{2}$" },
    },
    {
      id: "turev-alma-03-carpim",
      ad: "Çarpım kuralı",
      aciklama: "İki çarpanın çarpımının türevi. En sık çeldirici: türevleri ayrı ayrı çarpmak.",
      yontem: [
        "$(f \\cdot g)' = f' \\cdot g + f \\cdot g'$.",
        "Çarpanları ve türevlerini ayrı yaz, formüle yerleştir.",
        "Sadeleştir, sonra noktayı koy.",
      ],
      celdiriciler: [
        { hata: "$(f \\cdot g)' = f' \\cdot g'$ sanmak", uretir: "Çarpanların türevlerinin çarpımı — çoğunlukla düşük dereceli, hatalı ifade" },
        { hata: "İkinci terimde $f \\cdot g'$ yerine $f' \\cdot g'$ yazmak", uretir: "Tek terimi yanlış toplam" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: { soru: "$f(x)=(x^2+1)(x-3)$ ise $f'(1)$ kaçtır?", cevap: "$f'(x)=2x(x-3)+(x^2+1)=3x^2-6x+1$, $f'(1)=-2$" },
    },
    {
      id: "turev-alma-04-bolum",
      ad: "Bölüm kuralı",
      aciklama: "Rasyonel ifadenin türevi. Pay sırası ve payda karesi kritik.",
      yontem: [
        "$\\left(\\frac{f}{g}\\right)' = \\frac{f' \\cdot g - f \\cdot g'}{g^2}$.",
        "Payda kesinlikle KARE alınır.",
        "Payı düzenle; işaret hatasına karşı iki kez kontrol et.",
      ],
      celdiriciler: [
        { hata: "Payı $f \\cdot g' - f' \\cdot g$ (ters sıra) yazmak", uretir: "Doğru cevabın işaretçe tersi" },
        { hata: "Paydanın karesini almayı unutmak", uretir: "Yanlış ölçekli değer" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: { soru: "$f(x)=\\frac{x+1}{x-1}$ ise $f'(3)$ kaçtır?", cevap: "$f'(x)=\\frac{-2}{(x-1)^2}$, $f'(3)=-\\frac{1}{2}$" },
    },
    {
      id: "turev-alma-05-zincir",
      ad: "Zincir kuralı (bileşke fonksiyon)",
      aciklama:
        "Dıştaki fonksiyonun türevi çarpı içteki fonksiyonun türevi. İç türevi unutmak konunun bir numaralı hatası.",
      yontem: [
        "Dış fonksiyonun türevini al, içi olduğu gibi bırak.",
        "İçteki fonksiyonun türeviyle çarp: $[g(h(x))]' = g'(h(x)) \\cdot h'(x)$.",
        "İç türevi ASLA unutma.",
      ],
      celdiriciler: [
        { hata: "İç türevi ($h'(x)$) unutmak", uretir: "Doğru cevabın iç türev katı kadar küçüğü" },
        { hata: "Üsü bir azaltmayı unutmak", uretir: "Bir derece yüksek yanlış ifade" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: { soru: "$f(x)=(2x-1)^4$ ise $f'(1)$ kaçtır?", cevap: "$f'(x)=4(2x-1)^3 \\cdot 2=8(2x-1)^3$, $f'(1)=8$" },
    },
    {
      id: "turev-alma-06-carpim-zincir",
      ad: "Çarpım + zincir birleşimi",
      aciklama:
        "Bir çarpanı bileşke olan çarpım. Gerçek sınav zorluğu burada; iki kuralın sırası şaşırılır.",
      yontem: [
        "Önce çarpım kuralını kur: $(u \\cdot v)' = u'v + uv'$.",
        "Bileşke olan çarpanın türevini zincir kuralıyla al.",
        "Ortak çarpan parantezine alıp sadeleştir.",
      ],
      celdiriciler: [
        { hata: "Bileşke çarpanda iç türevi unutmak", uretir: "İkinci terimi eksik hesaplanmış toplam" },
        { hata: "Yalnız çarpım ya da yalnız zincir uygulamak", uretir: "İki terimden biri eksik" },
      ],
      zorluk: "Zor",
      sikCikar: true,
      kombinasyon: ["ozel-fonksiyon-turevleri", "turevde-uygulamalar"],
      ornek: { soru: "$f(x)=x \\cdot (2x-1)^3$ ise $f'(1)$ kaçtır?", cevap: "$f'(x)=(2x-1)^3+6x(2x-1)^2$, $f'(1)=1+6=7$" },
    },
    {
      id: "turev-alma-07-katsayi-bulma",
      ad: "Türevden katsayı bulma (ters problem)",
      aciklama:
        "$f'$ ile ilgili bir koşul verilip fonksiyondaki bilinmeyen katsayı istenir. Kuralı ters yönde kullandırır.",
      yontem: [
        "Fonksiyonun türevini bilinmeyen katsayı cinsinden al.",
        "Verilen koşulu (ör. $f'(x_0)=k$) türevde yerine koy.",
        "Oluşan denklemi katsayı için çöz.",
      ],
      celdiriciler: [
        { hata: "Koşulu türev yerine fonksiyonda kullanmak", uretir: "İlgisiz bir katsayı değeri" },
        { hata: "Türev alırken katsayının üssünü yanlış indirmek", uretir: "Ölçekçe kaymış katsayı" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: { soru: "$f(x)=x^3+ax$ ve $f'(2)=15$ ise $a$ kaçtır?", cevap: "$f'(x)=3x^2+a$, $12+a=15 \\Rightarrow a=3$" },
    },
    {
      id: "turev-alma-08-toplamdan-parametre-carpim-turevi",
      ad: "Toplamın türevinden parametre, sonra çarpımın türevi",
      aciklama:
        "Aynı parametreyi hem üs hem katsayı olarak içeren iki fonksiyon verilir. Toplamlarının türevinin bir noktadaki değeri parametreyi verir; ardından çarpımlarının türevi aynı noktada istenir. Çarpımın türevi için iki fonksiyonun ve iki türevin o noktadaki değerleri ayrı ayrı hesaplanır.",
      yontem: [
        "Her fonksiyonun türevini al: $(x^a)' = a \\cdot x^{a-1}$, $(\\sqrt{x})' = \\frac{1}{2\\sqrt{x}}$.",
        "$(f + g)'(1) = f'(1) + g'(1)$ eşitliğinden parametreyi bul.",
        "$f(1)$, $g(1)$, $f'(1)$, $g'(1)$ değerlerini yaz.",
        "Çarpım kuralını uygula: $(f \\cdot g)'(1) = f'(1) \\cdot g(1) + f(1) \\cdot g'(1)$.",
      ],
      celdiriciler: [
        { hata: "Çarpımın türevini türevlerin çarpımı sanmak ($f'(1) \\cdot g'(1)$)", uretir: "$20$" },
        { hata: "Çarpım kuralında yalnızca ilk terimi yazmak", uretir: "$24$" },
        { hata: "Sabit terimin türevini 1 almak", uretir: "Tam sayı olmayan $a$" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "$a$ pozitif bir tam sayı olmak üzere pozitif gerçel sayılar kümesi üzerinde $f(x) = x^a + 1$ ve $g(x) = 2\\sqrt{x} + ax$ fonksiyonları tanımlanıyor. $(f + g)'(1) = 9$ olduğuna göre $(f \\cdot g)'(1)$ ifadesinin değeri kaçtır? A) $20$  B) $24$  C) $30$  D) $34$  E) $40$",
        cevap: "$f'(x) = a \\cdot x^{a-1}$, $g'(x) = \\frac{1}{\\sqrt{x}} + a \\Rightarrow (f + g)'(1) = 2a + 1 = 9 \\Rightarrow a = 4$. $f(1) = 2$, $g(1) = 6$, $f'(1) = 4$, $g'(1) = 5 \\Rightarrow (f \\cdot g)'(1) = 4 \\cdot 6 + 2 \\cdot 5 = 34 \\Rightarrow$ cevap D",
      },
    },
  ],
};

export default kb;
