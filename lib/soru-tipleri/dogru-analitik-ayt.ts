import type { TopicSoruTipleri } from "./types";

// Doğrunun Analitik İncelenmesi (AYT · Analitik Geometri). Teacher's catalogue
// of how ÖSYM asks this topic — AYT'nin en yüksek ağırlıklı kümesinin (İleri
// Geometri) taşıyıcı kolonu. Ordered easy→hard. Every örnek is hand-verified;
// celdiriciler map each classic wrong answer to the exact mistake behind it.
const kb: TopicSoruTipleri = {
  slug: "dogru-analitik-ayt",
  durum: "verified", // → "verified" after teacher sign-off
  tipler: [
    {
      id: "dogru-analitik-01-uzaklik-orta-nokta",
      ad: "İki nokta arası uzaklık ve orta nokta",
      aciklama:
        "İki nokta verilir; aradaki uzaklık, orta nokta veya bunlardan türeyen basit bir değer istenir. Konunun kapı sorusu; 3-4-5 ve 6-8-10 üçlüleri ÖSYM'nin klasiğidir.",
      yontem: [
        "Uzaklık: $|AB| = \\sqrt{(x_2-x_1)^2 + (y_2-y_1)^2}$. Önce farkları al, sonra karele.",
        "Orta nokta: $M = \\left(\\frac{x_1+x_2}{2}, \\frac{y_1+y_2}{2}\\right)$ — koordinatların ortalaması.",
        "Farklar 3-4, 6-8, 5-12 gibi Pisagor üçlüsü veriyorsa kökü hesapsız yaz.",
      ],
      celdiriciler: [
        { hata: "Karekök almayı unutup uzaklığın karesini bırakmak", uretir: "Doğru cevabın karesi ($10$ yerine $100$)" },
        { hata: "Farkları karelemeden mutlak değerce toplamak ($|\\Delta x|+|\\Delta y|$)", uretir: "Uzaklıktan büyük yanlış değer ($10$ yerine $14$)" },
        { hata: "Orta noktada koordinatları toplamayıp farkın yarısını almak", uretir: "Merkez yerine yarı-vektör noktası" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "$A(-2,3)$ ve $B(4,11)$ noktaları için $|AB|$ uzunluğu ve $[AB]$'nin orta noktası nedir?",
        cevap: "$|AB|=\\sqrt{6^2+8^2}=\\sqrt{100}=10$; orta nokta $\\left(\\frac{-2+4}{2}, \\frac{3+11}{2}\\right)=(1,7)$",
      },
    },
    {
      id: "dogru-analitik-02-egim",
      ad: "Eğim (iki noktadan veya eğim açısından)",
      aciklama:
        "İki noktadan geçen doğrunun eğimi ya da eğim açısı verilip $m = \\tan\\alpha$ bağlantısı sorulur. $45^\\circ$, $135^\\circ$, $60^\\circ$ gibi özel açılar tercih edilir.",
      yontem: [
        "İki noktadan: $m = \\frac{y_2-y_1}{x_2-x_1}$. Pay ve paydada AYNI sırayla fark al.",
        "Açıdan: $m = \\tan\\alpha$. $\\alpha=45^\\circ \\Rightarrow m=1$, $\\alpha=135^\\circ \\Rightarrow m=-1$, $\\alpha=60^\\circ \\Rightarrow m=\\sqrt{3}$.",
        "Dik doğrunun eğimi tanımsız ($x=a$), yatay doğrunun eğimi $0$ ($y=b$).",
      ],
      celdiriciler: [
        { hata: "Oranı ters kurmak: $\\frac{\\Delta x}{\\Delta y}$", uretir: "Doğru eğimin çarpmaya göre tersi ($2$ yerine $\\frac{1}{2}$)" },
        { hata: "Payda ve paydada farklı sıra: $\\frac{y_2-y_1}{x_1-x_2}$", uretir: "Doğru eğimin işaretçe tersi" },
        { hata: "$135^\\circ$ için $\\tan$ değerini $+1$ almak", uretir: "$-1$ yerine $1$" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "$A(2,5)$ ve $B(6,13)$ noktalarından geçen doğrunun eğimi kaçtır?",
        cevap: "$m=\\frac{13-5}{6-2}=\\frac{8}{4}=2$",
      },
    },
    {
      id: "dogru-analitik-03-dogru-denklemi",
      ad: "Doğru denklemi yazma (nokta-eğim / iki nokta / eksen kesim)",
      aciklama:
        "Bir nokta ve eğim, iki nokta ya da eksen kesim noktaları verilip doğrunun denklemi veya denklemden bir kesim noktası istenir.",
      yontem: [
        "Nokta-eğim: $y - y_0 = m(x - x_0)$. En güvenli kalıp budur.",
        "İki nokta verilirse önce eğimi hesapla, sonra noktalardan birini kullan.",
        "Eksen kesimleri $(a,0)$ ve $(0,b)$ ise: $\\frac{x}{a} + \\frac{y}{b} = 1$.",
        "$y$ eksenini kestiği yer için $x=0$, $x$ eksenini kestiği yer için $y=0$ koy.",
      ],
      celdiriciler: [
        { hata: "Nokta-eğim kalıbında $x_0$'ın işaretini ters yazmak", uretir: "Sabiti kaymış yanlış denklem ($n=-1$ yerine $n=7$)" },
        { hata: "$\\frac{x}{a} + \\frac{y}{b} = 1$ kalıbında $a$ ile $b$'yi yer değiştirmek", uretir: "Eksenleri ters kesen doğru" },
        { hata: "Kesim noktası sorulunca yanlış değişkeni sıfırlamak", uretir: "$y$ kesimi yerine $x$ kesimi" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "$A(2,3)$ noktasından geçen ve eğimi $2$ olan doğru $y$ eksenini hangi noktada keser?",
        cevap: "$y-3=2(x-2) \\Rightarrow y=2x-1$; $x=0$ için $y=-1$, nokta $(0,-1)$",
      },
    },
    {
      id: "dogru-analitik-04-paralel-dik",
      ad: "Paralellik ve diklik koşulları",
      aciklama:
        "İki doğrunun paralel ($m_1=m_2$) veya dik ($m_1 \\cdot m_2=-1$) olması koşulundan bilinmeyen katsayı bulunur. ÖSYM'nin bu konudaki bir numaralı sorusu.",
      yontem: [
        "$ax+by+c=0$ biçimindeki doğrunun eğimi $m = -\\frac{a}{b}$. Önce iki eğimi de çıkar.",
        "Paralellik: $m_1 = m_2$ (ve doğrular çakışık olmamalı: $c$ oranları farklı).",
        "Diklik: $m_1 \\cdot m_2 = -1$, yani biri diğerinin negatif tersi.",
        "Kurduğun denklemi bilinmeyen için çöz; sonucu iki eğimi çarparak sağla.",
      ],
      celdiriciler: [
        { hata: "Diklik koşulunu $m_1 \\cdot m_2=1$ sanmak", uretir: "İşareti ters bilinmeyen ($a=3$ yerine $a=-1$)" },
        { hata: "Diklik yerine paralellik koşulunu uygulamak", uretir: "$m_1=m_2$'den çıkan ilgisiz değer ($a=\\frac{1}{2}$)" },
        { hata: "Genel denklemde eğimi $-\\frac{a}{b}$ yerine $\\frac{a}{b}$ almak", uretir: "İşaretçe ters eğimle kurulmuş denklem" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "$d_1$: $y=(a-1)x+2$ doğrusu $d_2$: $x+2y-6=0$ doğrusuna dik ise $a$ kaçtır?",
        cevap: "$m_2=-\\frac{1}{2}$; $(a-1) \\cdot \\left(-\\frac{1}{2}\\right)=-1 \\Rightarrow a-1=2 \\Rightarrow a=3$",
      },
    },
    {
      id: "dogru-analitik-05-noktanin-dogruya-uzakligi",
      ad: "Noktanın doğruya uzaklığı",
      aciklama:
        "Bir noktanın $ax+by+c=0$ doğrusuna uzaklığı $\\frac{|ax_0+by_0+c|}{\\sqrt{a^2+b^2}}$ formülüyle istenir; paralel iki doğru arası uzaklık da aynı formülün uzantısıdır. Katsayılar hemen her zaman 3-4-5 verir.",
      yontem: [
        "Doğruyu mutlaka $ax+by+c=0$ biçimine getir ($y$'yi yalnız bırakma!).",
        "$d = \\frac{|ax_0+by_0+c|}{\\sqrt{a^2+b^2}}$. Payda mutlak değer, paydada karekök şart.",
        "Paralel iki doğru arası uzaklık: birinden bir nokta seç, diğerine uzaklığını al.",
      ],
      celdiriciler: [
        { hata: "Paydada karekök almayıp $a^2+b^2$ ile bölmek", uretir: "Doğru cevabın $\\frac{1}{\\sqrt{a^2+b^2}}$ katı ($2$ yerine $\\frac{2}{5}$)" },
        { hata: "Payda mutlak değeri unutmak", uretir: "Negatif 'uzaklık' — işaretli yanlış değer" },
        { hata: "Doğruyu sıfıra eşitlemeden $y=mx+n$ halindeki katsayıları formüle sokmak", uretir: "Yanlış $a$, $b$, $c$ ile hesaplanmış ilgisiz sayı" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      kombinasyon: ["cember-analitik-ayt"],
      ornek: {
        soru: "$P(1,2)$ noktasının $3x-4y+15=0$ doğrusuna uzaklığı kaç birimdir?",
        cevap: "$d=\\frac{|3 \\cdot 1-4 \\cdot 2+15|}{\\sqrt{3^2+4^2}}=\\frac{|10|}{5}=2$",
      },
    },
    {
      id: "dogru-analitik-06-kesisim-ucgen-alani",
      ad: "İki doğrunun kesişimi ve üçgen alanı",
      aciklama:
        "Doğruların kendi aralarında veya eksenlerle sınırladığı üçgenin alanı istenir. Kesişim noktası + eksen kesimleri bulunup $\\frac{1}{2} \\cdot$ taban $\\cdot$ yükseklik kurulur.",
      yontem: [
        "Kesişim için denklemleri ortak çöz ($y$'leri eşitle veya taraf tarafa yok et).",
        "Eksen kesimlerini bul: $x=0$ ve $y=0$ koyarak köşeleri çıkar.",
        "Taban ekseni üzerine oturt; yükseklik, kesişim noktasının eksene uzaklığıdır.",
        "Alan $= \\frac{1}{2} \\cdot |\\text{taban}| \\cdot |\\text{yükseklik}|$. Köşe koordinatlarıyla determinant formülü de kullanılabilir.",
      ],
      celdiriciler: [
        { hata: "Yükseklik olarak kesişim noktasının ordinatı yerine apsisini almak", uretir: "Yanlış yükseklikle yarıya inen alan ($12$ yerine $6$)" },
        { hata: "$\\frac{1}{2}$ ile çarpmayı unutmak", uretir: "Doğru alanın iki katı ($12$ yerine $24$)" },
        { hata: "Kesişimi çözerken denklemlerden birini yanlış taşımak", uretir: "Kaymış köşeyle kurulmuş yakın ama yanlış alan" },
      ],
      zorluk: "Zor",
      sikCikar: true,
      kombinasyon: ["dogruyu-oranla-bolme-10"],
      ornek: {
        soru: "$d_1$: $y=2x$ ve $d_2$: $y=-x+6$ doğruları ile $x$ ekseninin sınırladığı üçgenin alanı kaç birim karedir?",
        cevap: "Köşeler $(0,0)$, $(6,0)$ ve kesişim $2x=-x+6 \\Rightarrow (2,4)$; Alan $=\\frac{1}{2} \\cdot 6 \\cdot 4=12$",
      },
    },
    {
      id: "dogru-analitik-07-simetri",
      ad: "Simetri (noktaya ve doğruya göre)",
      aciklama:
        "Bir noktanın başka bir noktaya, eksenlere veya $y=x$ / $x=a$ / $y=b$ gibi özel doğrulara göre simetriği istenir. Noktaya göre simetride merkez, iki noktanın ORTASIDIR — formül buradan kurulur.",
      yontem: [
        "$M(a,b)$ noktasına göre $A(x,y)$'nin simetriği: $A' = (2a-x, 2b-y)$.",
        "$x$ eksenine göre $(x,-y)$; $y$ eksenine göre $(-x,y)$; orijine göre $(-x,-y)$.",
        "$y=x$ doğrusuna göre koordinatlar yer değiştirir: $(x,y) \\to (y,x)$.",
        "$x=a$ doğrusuna göre $(2a-x, y)$; $y=b$ doğrusuna göre $(x, 2b-y)$.",
      ],
      celdiriciler: [
        { hata: "Noktaya göre simetride $2a-x$ yerine iki noktanın ortalamasını almak", uretir: "Simetrik yerine orta nokta ($(-1,10)$ yerine $(2,1)$)" },
        { hata: "Yalnızca bir koordinatın simetriğini alıp diğerini sabit bırakmak", uretir: "Tek koordinatı doğru, öbürü orijinal kalmış nokta" },
        { hata: "$y=x$ simetrisinde koordinatları değiştirirken işaret de çevirmek", uretir: "$(y,x)$ yerine $(-y,-x)$" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      ornek: {
        soru: "$A(3,-2)$ noktasının $M(1,4)$ noktasına göre simetriği hangi noktadır?",
        cevap: "$A'=(2 \\cdot 1-3, 2 \\cdot 4-(-2))=(-1, 10)$",
      },
    },
    {
      id: "dogru-analitik-08-eksen-kesen-dogru-parcalari",
      ad: "Doğru parçası hangi ekseni kesiyor? (bölge takibi)",
      aciklama:
        "Eksenler üzerinde olmayan noktalar art arda doğru parçalarıyla birleştirilir; her parçanın hangi eksenleri kestiği söylenir. Yalnızca $x$ eksenini kesen parça $y$'nin işaretini, yalnızca $y$ eksenini kesen parça $x$'in işaretini, ikisini birden kesen parça iki işareti de değiştirir. İlk noktanın bölgesinden başlanıp her noktanın bölgesi sırayla bulunur.",
      yontem: [
        "İlk noktanın koordinat işaretlerini yaz: $(+, +)$ gibi.",
        "Yalnız $x$ ekseni kesiliyorsa ikinci işareti, yalnız $y$ ekseni kesiliyorsa birinci işareti değiştir.",
        "İki eksen de kesiliyorsa iki işareti de değiştir.",
        "Aynı işaret çiftine sahip iki noktayı bul.",
      ],
      celdiriciler: [
        { hata: "İki ekseni kesen parçada yalnızca bir işareti değiştirmek", uretir: "$A$ ile $E$" },
        { hata: "Bölgeleri saymadan son noktanın ilk noktayla aynı bölgeye döndüğünü varsaymak", uretir: "$A$ ile $E$" },
        { hata: "Yalnız $y$ eksenini kesen iki parçayı tek parça gibi sayıp bir işaret değişimini atlamak", uretir: "$A$ ile $C$ ya da $C$ ile $E$" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "Dik koordinat düzleminde eksenler üzerinde olmayan $A$, $B$, $C$, $D$ ve $E$ noktalarından $A$ birinci bölgededir. $[AB]$ doğru parçası $x$ ve $y$ eksenlerini, $[BC]$ doğru parçası yalnızca $y$ eksenini, $[CD]$ doğru parçası yalnızca $y$ eksenini, $[DE]$ doğru parçası yalnızca $x$ eksenini kesmektedir. Buna göre hangi iki nokta aynı bölgededir? A) $A$ ile $C$  B) $A$ ile $E$  C) $B$ ile $D$  D) $B$ ile $E$  E) $C$ ile $E$",
        cevap: "$A$ $(+, +)$. $[AB]$ iki ekseni keser $\\Rightarrow$ $B$ $(-, -)$. $[BC]$ yalnız $y$ eksenini keser $\\Rightarrow$ $C$ $(+, -)$. $[CD]$ yalnız $y$ eksenini keser $\\Rightarrow$ $D$ $(-, -)$. $[DE]$ yalnız $x$ eksenini keser $\\Rightarrow$ $E$ $(-, +)$. $B$ ve $D$ üçüncü bölgededir $\\Rightarrow$ cevap C",
      },
    },
    {
      id: "dogru-analitik-09-paralel-dogrular-eksen-farki",
      ad: "Paralel iki doğru arası uzaklık (eksen kesim farklarından)",
      aciklama:
        "Paralel iki doğrunun denklemi verilmez; $x$ eksenini kestikleri noktalar arasındaki uzaklık ve $y$ eksenini kestikleri noktalar arasındaki uzaklık bilinir. Doğrulardan biri öteki doğrunun kesim noktasına taşınınca bu iki uzaklık bir dik üçgenin dik kenarları olur; doğrular arası uzaklık bu dik üçgenin hipotenüse ait yüksekliğidir.",
      yontem: [
        "İki farkı dik kenar kabul eden dik üçgeni düşün (hipotenüs doğrulardan birinin üzerindedir).",
        "Hipotenüsü Pisagor'la bul.",
        "Hipotenüse ait yükseklik = dik kenarların çarpımı ⁄ hipotenüs.",
        "Bu yükseklik doğrular arası uzaklıktır.",
      ],
      celdiriciler: [
        { hata: "Hipotenüsü uzaklık diye vermek", uretir: "$25$" },
        { hata: "Kısa dik kenarı uzaklık diye vermek", uretir: "$15$" },
        { hata: "İki farkın ortalamasını almak", uretir: "$17{,}5$" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "Dik koordinat düzleminde birbirine paralel olan $d_1$ ve $d_2$ doğrularının $x$ eksenini kestiği noktalar arasındaki uzaklık 15 birim, $y$ eksenini kestiği noktalar arasındaki uzaklık 20 birimdir. Buna göre $d_1$ ve $d_2$ doğruları arasındaki uzaklık kaç birimdir? A) $10$  B) $12$  C) $15$  D) $17{,}5$  E) $25$",
        cevap: "Dik kenarları $15$ ve $20$ olan dik üçgenin hipotenüsü $25$'tir; hipotenüse ait yükseklik $\\frac{15 \\cdot 20}{25} = 12 \\Rightarrow$ doğrular arası uzaklık $12 \\Rightarrow$ cevap B",
      },
    },
    {
      id: "dogru-analitik-10-orijinden-gecen-dogru-kose-degmesi",
      ad: "Orijinden geçen doğrunun şekillere tek noktada değmesi (köşeden geçiş)",
      aciklama:
        "Bir dikdörtgen ve ona bitişik küçük bir kare vardır; orijinden geçen bir doğrunun her birini yalnızca birer noktada kestiği söylenir. Bir doğru çokgeni tek noktada kesiyorsa bir köşesinden geçiyor ve içine girmiyordur. Önce dikdörtgenin hangi köşesinin buna uygun olduğu bulunur; doğru belirlenince karenin konumu da belirlenir.",
      yontem: [
        "Dikdörtgenin köşelerini orijinle birleştir: doğrunun dikdörtgenin içine girmediği köşeyi seç.",
        "Doğrunun denklemini yaz.",
        "Karenin doğruya değebileceği köşeyi bul (kenarı üzerinde durduğu kenardan uzak olan köşe).",
        "Karenin köşelerini yaz ve orijine en uzak olanı seç.",
      ],
      celdiriciler: [
        { hata: "Doğruyu dikdörtgenin karşı köşesinden geçirmek (içinden geçer)", uretir: "Tek noktada kesmeyen doğru" },
        { hata: "Kareyi doğrunun dikdörtgene değdiği köşeye yerleştirmek (aynı nokta olur)", uretir: "$11$" },
        { hata: "Doğruya değen köşeyi en uzak nokta sanmak", uretir: "$12$" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      ornek: {
        soru: "Dik koordinat düzleminde köşeleri $A(6, 0)$, $B(11, 0)$, $C(11, 3)$ ve $D(6, 3)$ olan bir dikdörtgen çiziliyor. Sonra bir kenarı bu dikdörtgenin uzun kenarlarından biri üzerinde bulunan ve alanı 1 birimkare olan bir kare çiziliyor. Orijinden geçen bir doğrunun kare ve dikdörtgenin her birini birbirinden farklı yalnızca birer noktada kestiği görülüyor. Buna göre karenin orijine en uzak noktasının koordinatları toplamı kaçtır? A) $11$  B) $12$  C) $13$  D) $14$  E) $15$",
        cevap: "Dikdörtgeni tek noktada kesen orijinli doğru $D(6, 3)$ köşesinden geçer: $y = \\frac{x}{2}$ ($C$'den geçen doğru içinden geçer, $y = 0$ ise bir kenarı kapsar). Kare üst kenarın üzerindedir ($3 \\le y \\le 4$); doğru $y = 4$'te $x = 8$'den geçer $\\Rightarrow$ karenin sol üst köşesi $(8, 4)$, kare $8 \\le x \\le 9$. En uzak nokta $(9, 4) \\Rightarrow$ toplam $13 \\Rightarrow$ cevap C",
      },
    },
    {
      id: "dogru-analitik-11-ardisik-simetri-dikdortgen",
      ad: "Ardışık iki eksen simetrisiyle dikdörtgenin köşeleri",
      aciklama:
        "Bir dikdörtgenin köşesi önce düşey bir doğruya ($x = b$), sonra yatay bir doğruya ($y = k$) göre yansıtılarak diğer köşeler elde edilir. Düşey doğruya göre simetride $y$ değişmez, $x$ simetri doğrusuna göre yansır; yatay doğruya göre simetride $x$ değişmez. Köşe koordinatları ve çevre bilgisinden bilinmeyenler bulunur.",
      yontem: [
        "$x = b$'ye göre simetri: $(a, y) \\to (2b - a, y)$.",
        "$y = k$'ye göre simetri: $(x, y) \\to (x, 2k - y)$.",
        "Son köşeyi verilen koordinatlarla eşitle.",
        "Kenar uzunluklarını koordinat farklarından yaz ve çevreyi kullan.",
      ],
      celdiriciler: [
        { hata: "Simetride $2b - a$ yerine $b - a$ yazmak", uretir: "$b$'yi iki kat büyük bulmak" },
        { hata: "Çevreyi kenarların toplamı (yarı çevre) gibi kullanmak", uretir: "$a$'yı negatif bulmak" },
        { hata: "$c$'yi $2 \\cdot 5 - 3$ yerine $5 + 3$ hesaplamak", uretir: "$23$" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "$a$, $b$ ve $c$ pozitif gerçel sayılar olmak üzere dik koordinat düzleminde $ABCD$ dikdörtgeninin $A(a, 3)$ köşesinin $x = b$ doğrusuna göre simetriği $B$ köşesi, $B$ köşesinin $y = 5$ doğrusuna göre simetriği ise $C(12, c)$ köşesidir. $ABCD$ dikdörtgeninin çevresi 20 birim olduğuna göre $a + b + c$ toplamı kaçtır? A) $20$  B) $21$  C) $22$  D) $23$  E) $24$",
        cevap: "$B(2b - a, 3)$, $C(2b - a, 7) \\Rightarrow c = 7$ ve $2b - a = 12$. Yükseklik $7 - 3 = 4$, çevre $20 \\Rightarrow$ genişlik $6 \\Rightarrow a = 12 - 6 = 6$, $b = 9$. Toplam $6 + 9 + 7 = 22 \\Rightarrow$ cevap C",
      },
    },
  ],
};

export default kb;
