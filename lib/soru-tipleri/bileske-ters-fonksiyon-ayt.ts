import type { TopicSoruTipleri } from "./types";

// Bileşke ve Ters Fonksiyon (AYT · Fonksiyonlar). Teacher's catalogue of how
// ÖSYM asks this topic. Ordered easy→hard. Every örnek is hand-verified;
// celdiriciler map each classic wrong answer to the exact mistake behind it.
const kb: TopicSoruTipleri = {
  slug: "bileske-ters-fonksiyon-ayt",
  durum: "verified", // → "verified" after teacher sign-off
  tipler: [
    {
      id: "bileske-ters-01-bileske-deger",
      ad: "Bileşke değer hesabı: $(f \\circ g)(a)$",
      aciklama:
        "İki fonksiyon açık verilir, bir noktadaki bileşke değeri istenir. İşlem sağdan sola: önce iç fonksiyon. Konunun açılış sorusu.",
      yontem: [
        "$(f \\circ g)(a) = f(g(a))$: önce $g(a)$'yı hesapla.",
        "Çıkan sonucu $f$'ye girdi olarak ver.",
        "Sıra kritik — $f \\circ g$ ile $g \\circ f$ genelde farklıdır.",
      ],
      celdiriciler: [
        { hata: "Sırayı ters uygulayıp $(g \\circ f)(a)$ hesaplamak", uretir: "$f(2)=4$, $g(4)=17$ (doğrusu 13)" },
        { hata: "Bileşkeyi çarpım sanmak: $f(a) \\cdot g(a)$", uretir: "$4 \\cdot 5=20$" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "$f(x)=3x-2$ ve $g(x)=x^2+1$ ise $(f \\circ g)(2)$ kaçtır?",
        cevap: "$g(2)=4+1=5$; $f(5)=15-2=13$",
      },
    },
    {
      id: "bileske-ters-02-ters-hizli-okuma",
      ad: "$f^{-1}(a)=b \\Leftrightarrow f(b)=a$ hızlı değer okuma",
      aciklama:
        "Ters fonksiyonun bir noktadaki değeri istenir. Formül çıkarmaya gerek yok: $f^{-1}(a)=b$ demek $f(b)=a$ demektir; tek denklem çözülür.",
      yontem: [
        "$f^{-1}(a)=b$ yaz ve $f(b)=a$ denklemine çevir.",
        "$b$'yi çöz — ters fonksiyonun formülünü bulmak zaman kaybıdır.",
        "Kontrol: bulduğun $b$'yi $f$'ye koy, $a$ çıkmalı.",
      ],
      celdiriciler: [
        { hata: "$f^{-1}(7)$ yerine $f(7)$ hesaplamak", uretir: "$3 \\cdot 7+1=22$" },
        { hata: "Tersi çarpmaya göre ters sanmak: $\\frac{1}{f(7)}$", uretir: "$\\frac{1}{22}$" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "$f(x)=3x+1$ ise $f^{-1}(7)$ kaçtır?",
        cevap: "$f(b)=7 \\Rightarrow 3b+1=7 \\Rightarrow b=2$",
      },
    },
    {
      id: "bileske-ters-03-ters-formul",
      ad: "Ters fonksiyon formülü — $\\frac{ax+b}{cx+d}$ kalıbı",
      aciklama:
        "Doğrusal ya da rasyonel fonksiyonun tersinin formülü (veya tersinin bir değeri) istenir. $y$'yi $x$ cinsinden çözme alışkanlığı ölçülür.",
      yontem: [
        "$y=f(x)$ yaz, içler dışlar çarpımıyla paydadan kurtul.",
        "$x$'li terimleri bir tarafa topla, $x$ parantezine al, $x$'i çöz.",
        "Pratik kalıp: $f(x)=\\frac{ax+b}{cx+d} \\Rightarrow f^{-1}(x)=\\frac{-dx+b}{cx-a}$.",
      ],
      celdiriciler: [
        { hata: "Pratik kalıpta işaretleri karıştırmak: $\\frac{x-3}{x+2}$ yazmak", uretir: "$f^{-1}(3)=\\frac{0}{5}=0$ (doğrusu 6)" },
        { hata: "Ters yerine fonksiyonun kendisinde değer hesaplamak: $f(3)$", uretir: "$\\frac{9}{2}$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "$f(x)=\\frac{2x+3}{x-1}$ ise $f^{-1}(3)$ kaçtır?",
        cevap: "$f^{-1}(x)=\\frac{x+3}{x-2} \\Rightarrow f^{-1}(3)=\\frac{6}{1}=6$ (kontrol: $f(6)=\\frac{15}{5}=3$)",
      },
    },
    {
      id: "bileske-ters-04-bilinmeyen-fonksiyon",
      ad: "Bileşkeden bilinmeyen fonksiyonu bulma (değişken değiştirme)",
      aciklama:
        "$f$ ile $(f \\circ g)$ verilir $g$ istenir — ya da $f(2x+1)=\\dots$ biçiminde bileşik ifade verilip $f$ istenir. Değişken değiştirme ($t$ deyip $x$'i çözme) sorunun omurgası.",
      yontem: [
        "Dış fonksiyon biliniyorsa: $f(g(x))$ ifadesini aç, $g(x)$'i tek başına çöz.",
        "İç ifade karmaşıksa $t$ de: $t=2x+1 \\Rightarrow x=\\frac{t-1}{2}$, yerine koy.",
        "Bulduğun fonksiyonu bir noktada asıl eşitlikle sağlayarak doğrula.",
      ],
      celdiriciler: [
        { hata: "Verilen bileşkeyi $(g \\circ f)$ sanıp denklemi ters kurmak", uretir: "$g(x)=2x+7 \\Rightarrow g(3)=13$ (doğrusu 8)" },
        { hata: "$g(x)$'i çözerken sabiti unutmak: $3g(x)=6x+5$'ten $g(x)=2x+\\frac{5}{3}$'ü yanlış sadeleştirmek", uretir: "Tam sayı olmayan, şıklarla uyuşmayan değer" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "$f(x)=3x-1$ ve $(f \\circ g)(x)=6x+5$ ise $g(3)$ kaçtır?",
        cevap: "$3g(x)-1=6x+5 \\Rightarrow g(x)=2x+2 \\Rightarrow g(3)=8$",
      },
    },
    {
      id: "bileske-ters-05-grafik-nokta-okuma",
      ad: "Grafikten/noktadan ters fonksiyon değeri okuma",
      aciklama:
        "$f$'nin grafiği ya da geçtiği noktalar verilir; $f^{-1}$'in bir değeri (çoğu kez $f$ değeriyle karışık toplam) istenir. Kural: $(a,b)$ $f$'nin üzerindeyse $f^{-1}(b)=a$ — grafikler $y=x$ doğrusuna göre simetriktir.",
      yontem: [
        "Grafikteki her noktayı (girdi, çıktı) çifti olarak listele.",
        "$f^{-1}(b)$ soruluyorsa çıktısı $b$ olan noktanın girdisini oku.",
        "$y=x$ simetrisi: $f^{-1}$'in grafiği çizilmeden noktalar takas edilerek okunur.",
      ],
      celdiriciler: [
        { hata: "$y=x$ simetrisini unutup $f^{-1}(4)$ yerine grafikten $f(4)$ aramak", uretir: "Eldeki 7'yi kullanan $7+7=14$" },
        { hata: "Nokta koordinatlarını ters okumak: $(1,4)$'ten $f^{-1}(1)=4$ çıkarmak", uretir: "$4+7=11$" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      kombinasyon: ["fonksiyon-grafik-tyt"],
      ornek: {
        soru: "$f$'nin grafiği $(1,4)$ ve $(3,7)$ noktalarından geçiyor. $f^{-1}(4)+f(3)$ kaçtır?",
        cevap: "$(1,4)$ üzerinde $\\Rightarrow f^{-1}(4)=1$; $f(3)=7$; toplam 8",
      },
    },
    {
      id: "bileske-ters-08-kendisiyle-bileske",
      ad: "Fonksiyonun kendisiyle bileşkesi ($(f \\circ f)(a)$, büyük sayılarla)",
      aciklama:
        "Doğrusal bir $f$ fonksiyonu için $(f \\circ f)(a)$ istenir; sayılar bilerek büyük seçilir. Bileşkenin genel kuralını yazmaya gerek yoktur: $f$ iki kez art arda uygulanır. İlk sonucun yeni girdi olduğu unutulmamalıdır.",
      yontem: [
        "$f(a)$'yı hesapla.",
        "Çıkan sayıyı yeniden $f$'de yerine koy.",
        "Genel kural istenmedikçe $(f \\circ f)(x)$'i açma: $25x - 672$ gibi büyük katsayılar hata doğurur.",
      ],
      celdiriciler: [
        { hata: "$f$'yi bir kez uygulayıp durmak", uretir: "23" },
        { hata: "$(f \\circ f)(27)$ yerine $f(27) \\cdot f(27)$ hesaplamak", uretir: "529" },
        { hata: "$(f \\circ f)(27)$ yerine $2 \\cdot f(27)$ hesaplamak", uretir: "46" },
      ],
      zorluk: "Kolay",
      sikCikar: false,
      ornek: {
        soru: "Gerçel sayılar kümesi üzerinde tanımlı $f$ fonksiyonu için $f(x) = 5x - 112$ eşitliği sağlanıyor. Buna göre $(f \\circ f)(27)$ değeri kaçtır? A) 3  B) 13  C) 23  D) 46  E) 529",
        cevap: "$f(27) = 135 - 112 = 23$; $f(23) = 115 - 112 = 3 \\Rightarrow (f \\circ f)(27) = 3 \\Rightarrow$ cevap A",
      },
    },
    {
      id: "bileske-ters-06-karisik-deger",
      ad: "Bileşke + ters karışık değer: $f^{-1}(g(a))$ tarzı",
      aciklama:
        "İki fonksiyon verilir; $f^{-1}(g(a))$ ya da $(f \\circ g)^{-1}(a)$ gibi ters ve bileşkenin iç içe geçtiği bir değer istenir. İçten dışa sabırla ilerleme ölçülür.",
      yontem: [
        "En içteki hesaptan başla: önce $g(a)$'yı bul.",
        "$f^{-1}(\\text{sonuç})$ için $f(b)=\\text{sonuç}$ denklemini çöz — formül çıkarma.",
        "$(f \\circ g)^{-1}(a)$ istenirse bileşkeyi kur, sonucu $a$'ya eşitleyip $x$'i çöz.",
      ],
      celdiriciler: [
        { hata: "İçten dışa sırayı bozup $g(f^{-1}(a))$ hesaplamak", uretir: "$f^{-1}(7)=4$, $g(4)=6$ (doğrusu 5)" },
        { hata: "Ters almayı unutup $f(g(7))$ hesaplamak", uretir: "$f(9)=17$" },
      ],
      zorluk: "Zor",
      sikCikar: true,
      kombinasyon: ["fonksiyon-cesitleri-ayt"],
      ornek: {
        soru: "$f(x)=2x-1$ ve $g(x)=x+2$ ise $f^{-1}(g(7))$ kaçtır?",
        cevap: "$g(7)=9$; $f(b)=9 \\Rightarrow 2b-1=9 \\Rightarrow b=5$",
      },
    },
    {
      id: "bileske-ters-07-sira-kurali",
      ad: "$(f \\circ g)^{-1} = g^{-1} \\circ f^{-1}$ sıra tuzağı",
      aciklama:
        "Bileşkenin tersi istenir; şıklarda hem $g^{-1} \\circ f^{-1}$ hem $f^{-1} \\circ g^{-1}$ sonuçları bulunur. Kural: bileşkenin tersi, terslerin TERS SIRADA bileşkesidir (çorap-ayakkabı: giyerken çorap önce, çıkarırken ayakkabı önce).",
      yontem: [
        "$(f \\circ g)^{-1} = g^{-1} \\circ f^{-1}$ — sıra değişir; ezber yerine çorap-ayakkabı benzetmesini kullan.",
        "Değer soruluyorsa kuralsız da gider: bileşkeyi açık kur, $a$'ya eşitle, $x$'i çöz.",
        "İki yoldan biriyle çözüp diğeriyle sağlaması yap — sınavda 20 saniyelik sigorta.",
      ],
      celdiriciler: [
        { hata: "Sırayı korumak: $(g \\circ f)^{-1}$ için $g^{-1}(f^{-1}(x))$ yazmak", uretir: "$g^{-1}(\\frac{9}{2})=-\\frac{1}{2}$ (doğrusu 2)" },
        { hata: "Tersleri almadan yalnız sırayı değiştirmek: $(f \\circ g)(a)$ hesaplamak", uretir: "$f(g(9))=28$" },
      ],
      zorluk: "Zor",
      sikCikar: true,
      ornek: {
        soru: "$f(x)=2x$ ve $g(x)=x+5$ ise $(g \\circ f)^{-1}(9)$ kaçtır?",
        cevap: "$(g \\circ f)(x)=2x+5=9 \\Rightarrow x=2$ (kural: $f^{-1}(g^{-1}(9))=f^{-1}(4)=2$)",
      },
    },
  ],
};

export default kb;
