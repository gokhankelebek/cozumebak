import type { TopicSoruTipleri } from "./types";

// Ardışık Türev (AYT · Türev). Teacher's catalogue of how ÖSYM asks this
// topic. Ordered easy→hard. Every örnek is hand-verified; celdiriciler map each
// classic wrong answer to the exact mistake that produces it.
const kb: TopicSoruTipleri = {
  slug: "ardisik-turev",
  durum: "verified", // → "verified" after teacher sign-off
  tipler: [
    {
      id: "ardisik-turev-01-ikinci-turev",
      ad: "İkinci türev hesabı ve $f''(a)$ değeri",
      aciklama:
        "Polinomun türevi iki kez alınıp bir noktadaki değeri istenir. Konunun ısınma sorusu; tek risk işlem disiplini.",
      yontem: [
        "Birinci türevi al, sonucu YAZ (kafadan ikinciye atlama).",
        "Yazdığın $f'$'yü tekrar türet: $f''$.",
        "İstenen noktayı $f''$'de yerine koy.",
      ],
      celdiriciler: [
        { hata: "Birinci türevde durup $f'(a)$ vermek", uretir: "$f'(a)$ değeri" },
        { hata: "İkinci türette sabitleşen terimi ($x$'li terimin katsayısını) korumak", uretir: "Sabit kadar kaymış değer" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: { soru: "$f(x)=x^4-3x^2+2x$ ise $f''(1)$ kaçtır?", cevap: "$f'(x)=4x^3-6x+2$, $f''(x)=12x^2-6$, $f''(1)=6$" },
    },
    {
      id: "ardisik-turev-02-polinom-yuksek-mertebe",
      ad: "Polinomda yüksek mertebe türev ve sıfırlanma",
      aciklama:
        "$x^n$'in ardışık türevlerindeki katsayı zinciri $n(n-1)(n-2)\\cdots$ ve '$n$. dereceden polinomun $(n+1)$. türevi sıfırdır' bilgisi. Katsayı zincirini eksik çarpmak tipik hata.",
      yontem: [
        "Her türev dereceyi 1 düşürür: derece $n$ ise $(n+1)$. türev kesin $0$.",
        "$x^n$ için $k$. türev: $n(n-1)\\cdots(n-k+1) \\cdot x^{n-k}$ — katsayıları sırayla çarp.",
        "Küçük dereceli terimler yolda sıfırlanır; yalnız yaşayan terimleri taşı.",
      ],
      celdiriciler: [
        { hata: "Katsayı zincirinden bir çarpanı atlamak (ör. $120x$ yerine $60x$)", uretir: "Doğru cevabın tam böleni olan değer" },
        { hata: "Derecesi aşılan terimin sıfırlandığını görmeyip iz bırakmak", uretir: "Fazladan terimli yanlış ifade" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: { soru: "$f(x)=x^5-2x^3$ ise $f^{(4)}(1)$ kaçtır?", cevap: "$x^5 \\to 5 \\cdot 4 \\cdot 3 \\cdot 2 \\cdot x=120x$; $x^3$ terimi 4. türevde $0$. $f^{(4)}(1)=120$" },
    },
    {
      id: "ardisik-turev-03-hiz-ivme",
      ad: "Konum–hız–ivme (fiziksel yorum)",
      aciklama:
        "Konum fonksiyonu verilir; hız birinci, ivme ikinci türevdir. ÖSYM sıklıkla çapraz sorar: 'ivmenin sıfır olduğu andaki hız' gibi.",
      yontem: [
        "$v(t)=s'(t)$, $a(t)=s''(t)$ — hangi kelime hangi mertebe, önce bunu sabitle.",
        "Koşul hangi fonksiyona aitse (hız mı ivme mi) önce onu sıfırla/çöz, $t$'yi bul.",
        "Bulunan $t$'yi istenen DİĞER fonksiyonda değerlendir.",
      ],
      celdiriciler: [
        { hata: "İvmeyi birinci türev sanmak", uretir: "$v(t)$ değeri — bir mertebe eksik" },
        { hata: "$t$'yi bulduğu fonksiyonda değerlendirip istenen fonksiyona geçmemek", uretir: "$0$ (koşulun kendisi)" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      kombinasyon: ["turevde-uygulamalar"],
      ornek: { soru: "$s(t)=2t^3-3t^2$ (metre, saniye) ise $t=2$ anındaki ivme kaçtır?", cevap: "$v(t)=6t^2-6t$, $a(t)=12t-6$, $a(2)=18$ m/s²" },
    },
    {
      id: "ardisik-turev-04-rasyonel-koklu",
      ad: "Rasyonel/köklü ifadede ardışık türev",
      aciklama:
        "$\\frac{1}{x}$, $\\frac{1}{x^2}$ veya $\\sqrt{x}$ tipli ifadenin ikinci–üçüncü türevi. Negatif ve kesirli üste her adımda işaret ile katsayı takibi gerekir.",
      yontem: [
        "Üslü biçime çevir: $\\frac{1}{x} = x^{-1}$, $\\sqrt{x} = x^{\\frac{1}{2}}$.",
        "Her adımda üssü katsayıya çarp, üssü 1 azalt; İŞARETİ ayrıca yaz.",
        "$\\frac{1}{x}$ için örüntü: $(-1)^n \\cdot \\frac{n!}{x^{n+1}}$ — kontrol amaçlı kullan.",
      ],
      celdiriciler: [
        { hata: "Negatif üsten gelen işaret değişimini bir adımda kaçırmak", uretir: "Doğru cevabın işaretçe tersi" },
        { hata: "Katsayıları ($2, 6, 24 \\ldots$) biriktirmeyi unutmak", uretir: "Faktöriyel kadar küçük değer" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      kombinasyon: ["turev-alma-kurallari"],
      ornek: { soru: "$f(x)=\\frac{1}{x}$ ise $f'''(2)$ kaçtır?", cevap: "$f'=-x^{-2}$, $f''=2x^{-3}$, $f'''=-6x^{-4}$; $f'''(2)=-\\frac{6}{16}=-\\frac{3}{8}$" },
    },
    {
      id: "ardisik-turev-05-trig-dongu",
      ad: "Trigonometrik türev döngüsü ($n \\text{ mod } 4$)",
      aciklama:
        "$\\sin x$ ve $\\cos x$'in türevleri 4 adımda başa döner; $f^{(n)}$ sorulduğunda tek tek türev alınmaz, $n$'in 4'e bölümünden kalana bakılır. Büyük $n$ ($2026$ gibi) görünce panik yaptırmak için tasarlanır.",
      yontem: [
        "Döngüyü yaz: $\\sin \\to \\cos \\to -\\sin \\to -\\cos \\to \\sin$ (4 adım).",
        "$n \\text{ mod } 4$'ü hesapla; kalan kaç adım ilerleyeceğini söyler.",
        "$\\cos x$ için döngü aynı, başlangıç noktası farklı: $\\cos \\to -\\sin \\to -\\cos \\to \\sin$.",
      ],
      celdiriciler: [
        { hata: "$n \\text{ mod } 4$'ü yanlış hesaplamak (bir adım kaymak)", uretir: "Döngüde komşu fonksiyon (ör. $-\\cos x$ yerine $-\\sin x$)" },
        { hata: "$\\sin$ ve $\\cos$'un döngü başlangıcını karıştırmak", uretir: "Bir adım ötelenmiş cevap" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      kombinasyon: ["ozel-fonksiyon-turevleri"],
      ornek: { soru: "$f(x)=\\sin x$ ise $f^{(75)}(x)$ nedir?", cevap: "$75=4 \\cdot 18+3$, kalan $3$ → döngüde 3. adım: $f^{(75)}(x)=-\\cos x$" },
    },
    {
      id: "ardisik-turev-06-katsayi-bulma",
      ad: "İkinci türev koşulundan katsayı bulma (ters problem)",
      aciklama:
        "$f''$ ile ilgili koşullar verilip fonksiyondaki bilinmeyen katsayılar veya üst mertebe türev istenir. Koşulun HANGİ mertebeye ait olduğunu doğru okumak kritik.",
      yontem: [
        "Fonksiyonun $f''$'sünü bilinmeyen katsayılar cinsinden yaz.",
        "Her koşulu $f''$'de yerine koy; katsayı sayısı kadar denklem kur.",
        "Sistemi çöz, sonra asıl isteneni ($f'''$, $f''(c) \\ldots$) hesapla.",
      ],
      celdiriciler: [
        { hata: "$f''$ koşulunu $f$ veya $f'$'de kullanmak", uretir: "İlgisiz katsayı çifti" },
        { hata: "İkinci türevin katsayılarını yanlış indirmek (ör. $ax^3 \\to 3ax$)", uretir: "Ölçekçe kaymış katsayılar" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      kombinasyon: ["turev-alma-kurallari"],
      ornek: { soru: "$f(x)=ax^3+bx^2$, $f''(0)=4$ ve $f''(1)=10$ ise $f'''(x)$ nedir?", cevap: "$f''(x)=6ax+2b$; $2b=4 \\Rightarrow b=2$; $6a+4=10 \\Rightarrow a=1$; $f'''(x)=6$" },
    },
    {
      id: "ardisik-turev-07-ic-turev-carpani",
      ad: "İç türev çarpanlı örüntü: $\\sin(ax)$, $e^{ax}$",
      aciklama:
        "Bileşke fonksiyonda her türev bir $a$ çarpanı üretir: $f^{(n)}$'de $a^n$ birikir, trigde ayrıca döngü işler. Zincir kuralı ile ardışık türev birleşir.",
      yontem: [
        "Her türev adımında iç türev $a$ bir kez çarpan olarak çıkar: $n$. türevde $a^n$.",
        "$\\sin(ax)$ için ayrıca döngüyü işlet: $a^n$ çarpanı + $n \\text{ mod } 4$ fazı birlikte.",
        "İstenen noktayı en sonda koy; çarpanı ve fonksiyon değerini ayrı ayrı doğrula.",
      ],
      celdiriciler: [
        { hata: "İç türev çarpanını her adımda değil, yalnız bir kez almak", uretir: "$a^n$ yerine $a$ çarpanlı — çok küçük değer" },
        { hata: "$a^n$ çarpanını doğru alıp döngü/işareti unutmak", uretir: "Doğru büyüklük, yanlış işaret veya fonksiyon" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      kombinasyon: ["ozel-fonksiyon-turevleri", "turev-alma-kurallari"],
      ornek: { soru: "$f(x)=\\sin(2x)$ ise $f''\\left(\\frac{\\pi}{4}\\right)$ kaçtır?", cevap: "$f'(x)=2\\cos(2x)$, $f''(x)=-4\\sin(2x)$; $\\sin\\left(\\frac{\\pi}{2}\\right)=1 \\Rightarrow f''\\left(\\frac{\\pi}{4}\\right)=-4$" },
    },
    {
      id: "ardisik-turev-08-iki-kosuldan-ikinci-turev",
      ad: "İki koşuldan katsayıları bulup ikinci türevi hesaplama",
      aciklama:
        "Katsayıları bilinmeyen bir polinom çarpım biçiminde verilir; biri fonksiyonun, diğeri birinci türevin değeri olan iki koşul vardır. Çarpım açılıp polinom yazılır, iki koşuldan katsayılar bulunur ve ikinci türevin bir noktadaki değeri hesaplanır.",
      yontem: [
        "Çarpımı aç: $x^2(ax + b) = ax^3 + bx^2$.",
        "Birinci türevi al: $3ax^2 + 2bx$; iki koşulu denklem olarak yaz.",
        "Denklem sistemini çöz.",
        "İkinci türevi al: $6ax + 2b$; istenen noktada hesapla.",
      ],
      celdiriciler: [
        { hata: "İkinci türev yerine birinci türevi hesaplamak ($f'(2)$)", uretir: "$4$" },
        { hata: "İkinci türevde $2b$ terimini unutmak", uretir: "$-12$" },
        { hata: "Çarpımı açmadan türevi $2x \\cdot a$ diye almak", uretir: "Tutarsız katsayılar" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "$a$ ve $b$ gerçel sayılar olmak üzere $f(x) = x^2 \\cdot (ax + b)$ fonksiyonu için $f(1) = 3$ ve $f'(1) = 5$ olduğuna göre $f''(2)$ değeri kaçtır? A) $-12$  B) $-4$  C) $-1$  D) $4$  E) $8$",
        cevap: "$f(x) = ax^3 + bx^2$: $a + b = 3$. $f'(x) = 3ax^2 + 2bx$: $3a + 2b = 5 \\Rightarrow a = -1$, $b = 4$. $f''(x) = 6ax + 2b \\Rightarrow f''(2) = -12 + 8 = -4 \\Rightarrow$ cevap B",
      },
    },
  ],
};

export default kb;
