import type { TopicSoruTipleri } from "./types";

// İntegralde Alan (AYT · İntegral). İntegral kümesinin en çok soru üreten
// konusu: eğri altı alan, eksen altı işaret tuzağı, iki eğri arası "üst eksi
// alt", parabol-doğru klasiği, y-eksenine göre alan ve parametre bulma.
// Ordered easy→hard. Every örnek is hand-verified.
const kb: TopicSoruTipleri = {
  slug: "integralde-alan",
  durum: "verified", // → "verified" after teacher sign-off
  tipler: [
    {
      id: "integralde-alan-01-egri-alti",
      ad: "Eğri altı alan ($x$ ekseni üstünde)",
      aciklama:
        "$f(x) \\ge 0$ aralığında eğri ile $x$ ekseni arasındaki alan doğrudan belirli integraldir. Konunun giriş sorusu.",
      yontem: [
        "Aralıkta $f$'nin işaretini kontrol et: $f(x) \\ge 0$ ise alan $= \\int_a^b f(x)\\,dx$, ekstra işlem yok.",
        "Antiderivatifi bul, Newton–Leibniz uygula.",
        "Cevap birimkare cinsinden pozitif bir sayıdır.",
      ],
      celdiriciler: [
        { hata: "Sınırları yanlış yerleştirmek ($F(a)-F(b)$)", uretir: "Negatif 'alan' — işaretçe ters değer" },
        { hata: "Antiderivatifte $n+1$'e bölmeyi unutmak", uretir: "Örnekte 9 yerine 27 — 3 kat hatalı" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: { soru: "$y=x^2$ eğrisi, $x$ ekseni, $x=0$ ve $x=3$ doğruları arasındaki alan kaç birimkaredir?", cevap: "$\\int_0^3 x^2\\,dx = \\left[\\frac{x^3}{3}\\right]_0^3 = 9$" },
    },
    {
      id: "integralde-alan-02-eksen-alti",
      ad: "$x$ ekseni altındaki bölge (negatif integral tuzağı)",
      aciklama:
        "Bölge eksenin altındaysa integral negatif çıkar; alan mutlak değerdir. İntegral sonucunu doğrudan alan sanmak konunun bir numaralı hatasıdır.",
      yontem: [
        "Aralıkta $f$'nin işaretine bak: $f(x) \\le 0$ ise bölge eksen altındadır.",
        "Alan $= \\left|\\int_a^b f(x)\\,dx\\right| = -\\int_a^b f(x)\\,dx$.",
        "Eğri aralık içinde eksen kesiyorsa, kesim noktasından bölüp her parçanın mutlak değerini topla — asla tek integralde götürme.",
      ],
      celdiriciler: [
        { hata: "İntegral sonucunu (negatif sayıyı) alan olarak vermek", uretir: "Örnekte $-\\frac{16}{3}$ — 'alan negatif olamaz' kontrolünü atlayan şık" },
        { hata: "Eksen kesen bölgede tek integral kurmak (parçaların birbirini götürmesi)", uretir: "Gerçek alandan küçük, hatta 0 çıkan değer — tek fonksiyonda $\\int_{-a}^{a} = 0$ tuzağı" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      kombinasyon: ["belirli-integral-teoremi"],
      ornek: { soru: "$y=x^2-4$ eğrisi, $x$ ekseni, $x=0$ ve $x=2$ doğruları arasındaki alan kaç birimkaredir?", cevap: "$\\int_0^2 (x^2-4)\\,dx = \\frac{8}{3}-8 = -\\frac{16}{3}$; alan $\\left|-\\frac{16}{3}\\right| = \\frac{16}{3}$" },
    },
    {
      id: "integralde-alan-03-iki-egri",
      ad: "İki eğri arasındaki alan (üst − alt)",
      aciklama:
        "Kesişim noktaları bulunur, aralıkta hangi eğrinin üstte olduğu belirlenir, (üst $-$ alt) integrallenir. Eğriler eksen altına insе bile üst$-$alt farkı işi kendiliğinden halleder.",
      yontem: [
        "Eğrileri eşitle, kesişim apsislerini bul — bunlar integralin sınırlarıdır.",
        "Aralıktan bir deneme değeri seçip üst/alt eğriyi belirle.",
        "$A = \\int (\\text{üst} - \\text{alt})\\,dx$; fark aralık boyunca pozitifse mutlak değere gerek yok.",
      ],
      celdiriciler: [
        { hata: "Üst-altı ters yazmak (alt $-$ üst)", uretir: "Doğru cevabın işaretçe tersi — 'negatif alan' alarmı kaçırılırsa yanlış şık" },
        { hata: "Kesişim noktalarını bulmadan verilen/uydurulan sınırlarla integrallemek", uretir: "Fazladan ya da eksik bölge katılmış değer" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: { soru: "$y=2x$ doğrusu ile $y=x^2$ parabolü arasında kalan bölgenin alanı kaç birimkaredir?", cevap: "Kesişim: $x=0, 2$; $A=\\int_0^2 (2x-x^2)\\,dx = \\left[x^2-\\frac{x^3}{3}\\right]_0^2 = 4-\\frac{8}{3} = \\frac{4}{3}$" },
    },
    {
      id: "integralde-alan-04-parabol-dogru",
      ad: "Parabol–doğru arası alan klasiği",
      aciklama:
        "ÖSYM'nin standart alan sorusu: bir parabol ile bir doğrunun sınırladığı bölge. Fark fonksiyonu ikinci dereceden olur; kökleri kesişim apsisleridir.",
      yontem: [
        "Parabol $=$ doğru denkleminden fark fonksiyonunu kur; kökleri (kesişimleri) bul.",
        "Kökler arasında (üst $-$ alt) $=$ fark fonksiyonunun pozitif hâli; integralle.",
        "Hız kontrolü: kökler $x_1$, $x_2$ ve baş katsayı $a$ için alan $= |a| \\cdot \\frac{(x_2-x_1)^3}{6}$ — sonucunu bu formülle sağla.",
      ],
      celdiriciler: [
        { hata: "Fark yerine yalnız parabolü integrallemek", uretir: "Doğrunun altındaki bölge unutulmuş, ilgisiz değer" },
        { hata: "Fark fonksiyonunun işaretini ters kurup sonucu negatif bulmak", uretir: "Örnekte $-\\frac{9}{2}$ — mutlak değer refleksi yoksa yanlış işaretli şık" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      kombinasyon: ["parabol-ayt"],
      ornek: { soru: "$y=x^2-2x$ parabolü ile $y=x$ doğrusu arasındaki alan kaç birimkaredir?", cevap: "Kesişim: $x^2-3x=0 \\Rightarrow x=0, 3$; $A=\\int_0^3 (3x-x^2)\\,dx = \\frac{27}{2}-9 = \\frac{9}{2}$ (sağlama: $1 \\cdot \\frac{3^3}{6} = \\frac{9}{2}$)" },
    },
    {
      id: "integralde-alan-05-y-eksenine-gore",
      ad: "$y$ eksenine göre alan ($x = g(y)$ ile $dy$ integrali)",
      aciklama:
        "Bölge $y$ ekseni ve yatay doğrularla sınırlıysa eğri $x = g(y)$ biçimine çevrilir, $dy$ ile integrallenir. $x$-$y$ rollerinin değişmesi öğrenciyi şaşırtır.",
      yontem: [
        "Eğriyi $x = g(y)$ biçiminde çöz ($y=\\sqrt{x} \\Rightarrow x=y^2$).",
        "Sınırlar $y$ değerleridir: yatay doğrular ve kesişimlerden oku.",
        "$A = \\int (\\text{sağdaki} - \\text{soldaki})\\,dy$; $y$ ekseni sınır ise soldaki $x=0$'dır.",
      ],
      celdiriciler: [
        { hata: "$dx$ ile kurup $x$ sınırları kullanmak (bölgeyi yanlış okumak)", uretir: "Tamamlayıcı bölgenin alanı — örnekte $\\frac{8}{3}$ yerine dikdörtgenden kalan $4 \\cdot 2-\\frac{8}{3}$ karışıklığı" },
        { hata: "$x = g(y)$'ye çevirirken kare/karekök hatası ($x=y^2$ yerine $x=\\sqrt{y}$)", uretir: "Yanlış integrand, tutarsız değer" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      ornek: { soru: "$y=\\sqrt{x}$ eğrisi, $y$ ekseni ve $y=2$ doğrusu arasındaki alan kaç birimkaredir?", cevap: "$x=y^2$; $A=\\int_0^2 y^2\\,dy = \\left[\\frac{y^3}{3}\\right]_0^2 = \\frac{8}{3}$" },
    },
    {
      id: "integralde-alan-06-parametre",
      ad: "Alan verilip parametre bulma (ters problem)",
      aciklama:
        "Alan sayısal olarak verilir, eğri/doğrudaki $k$ parametresi istenir. Alan integrali $k$ cinsinden kurulup denkleme dönüştürülür — sınavın seçici sorusu.",
      yontem: [
        "Kesişimleri $k$ cinsinden bul (sınırlar da $k$'ye bağlı çıkar).",
        "Alanı $k$ cinsinden integralle; tek değişkenli ifadeye indirge.",
        "Verilen alana eşitle, $k$'yi çöz; $k$ üzerindeki koşulu ($k>0$ gibi) uygula.",
      ],
      celdiriciler: [
        { hata: "Sınırları $k$'ye bağlamayıp sabit sayı almak", uretir: "$k$'siz ya da yanlış dereceli denklem — çözümsüzlük paniği" },
        { hata: "$k^{3/2} = 27$ tipi denklemde her iki tarafın $\\frac{2}{3}$. kuvvetini yanlış almak ($k=3$ sanmak)", uretir: "Örnekte 9 yerine 3 — en dolu çeldirici şık" },
      ],
      zorluk: "Zor",
      sikCikar: true,
      kombinasyon: ["parabol-ayt", "belirli-integral-teoremi"],
      ornek: { soru: "$k>0$ olmak üzere $y=x^2$ parabolü ile $y=k$ doğrusu arasındaki alan 36 birimkare ise $k$ kaçtır?", cevap: "Kesişim $x=\\pm\\sqrt{k}$; $A=\\int_{-\\sqrt{k}}^{\\sqrt{k}} (k-x^2)\\,dx = \\frac{4}{3}k^{3/2} = 36 \\Rightarrow k^{3/2}=27 \\Rightarrow k=9$" },
    },
    {
      id: "integralde-alan-07-uc-bolge-siralama",
      ad: "İki eğrinin ayırdığı bölgeleri sıralama (dikdörtgen içinde)",
      aciklama:
        "Orijinde ve bir noktada daha kesişen iki eğri, köşeleri orijin ve kesişim noktası olan dikdörtgeni üç bölgeye ayırır: üstteki eğrinin üstü, iki eğrinin arası ve alttaki eğrinin altı. Bölgelerin alanlarının sıralaması sorulur. Her eğrinin altındaki alan integralle, kalan bölgeler çıkarmayla bulunur.",
      yontem: [
        "Kesişim noktasını bul; dikdörtgenin alanını hesapla.",
        "Alttaki eğrinin altındaki alanı integralle bul.",
        "Üstteki eğrinin altındaki alanı bul; farkı aradaki bölgedir.",
        "Dikdörtgenden üstteki eğrinin altını çıkar: en üstteki bölge.",
      ],
      celdiriciler: [
        { hata: "Şekle bakarak göz kararı sıralamak", uretir: "$M < K < S$" },
        { hata: "Aradaki bölge için integralleri toplamak", uretir: "$M$'yi en büyük bulmak" },
        { hata: "Üstteki bölgeyi dikdörtgenden değil eğriler farkından hesaplamak", uretir: "$K = M$" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "Dik koordinat düzleminde $y = x^2$ ve $y = 3x$ fonksiyonlarının grafikleri orijinde ve $(3, 9)$ noktasında kesişmektedir. Köşeleri $(0, 0)$, $(3, 0)$, $(3, 9)$ ve $(0, 9)$ olan dikdörtgende $y = 3x$ doğrusunun üstünde kalan bölgenin alanı $K$, iki grafik arasında kalan bölgenin alanı $M$, $y = x^2$ eğrisinin altında kalan bölgenin alanı $S$'dir. Buna göre $K$, $M$ ve $S$'nin doğru sıralanışı nedir?",
        cevap: "Dikdörtgen 27. $S$: $x^2$'nin $0$'dan $3$'e integrali $= 9$. Doğrunun altı: $3 \\cdot \\frac{9}{2} = 13{,}5 \\Rightarrow M = 13{,}5 - 9 = 4{,}5$. $K = 27 - 13{,}5 = 13{,}5 \\Rightarrow M < S < K$",
      },
    },
  ],
};

export default kb;
