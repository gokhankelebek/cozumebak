import type { TopicSoruTipleri } from "./types";

// Çemberin Analitik İncelenmesi (AYT · Analitik Geometri). Teacher's catalogue
// of how ÖSYM asks this topic — analitik kümesinin (İleri Geometri) ikinci
// taşıyıcı kolonu; doğru analitiğiyle sürekli beraber sorulur. Ordered
// easy→hard. Every örnek is hand-verified; celdiriciler map each classic wrong
// answer to the exact mistake behind it.
const kb: TopicSoruTipleri = {
  slug: "cember-analitik-ayt",
  durum: "verified", // → "verified" after teacher sign-off
  tipler: [
    {
      id: "cember-analitik-01-merkez-yaricap",
      ad: "Merkez ve yarıçap okuma (standart / genel denklem)",
      aciklama:
        "$(x-a)^2 + (y-b)^2 = r^2$ biçiminden merkez-yarıçap okumak ya da $x^2 + y^2 + Dx + Ey + F = 0$ genel denklemini tamkareye tamamlamak. Konunun açılış sorusu; işaretler asıl tuzaktır.",
      yontem: [
        "Standart biçim: merkez $(a, b)$, yarıçap $r$ — parantez içindeki işaretlerin TERSİ okunur.",
        "Genel denklem: merkez $\\left(-\\frac{D}{2}, -\\frac{E}{2}\\right)$.",
        "Yarıçap: $r = \\sqrt{\\left(\\frac{D}{2}\\right)^2 + \\left(\\frac{E}{2}\\right)^2 - F}$. $F$'nin işaretine dikkat.",
        "Emin olmak için bulduğun merkez ve $r$ ile denklemi geri aç.",
      ],
      celdiriciler: [
        { hata: "Merkezi $\\left(-\\frac{D}{2}, -\\frac{E}{2}\\right)$ yerine $\\left(\\frac{D}{2}, \\frac{E}{2}\\right)$ okumak", uretir: "İşaretleri ters merkez ($(3,-2)$ yerine $(-3,2)$)" },
        { hata: "Yarıçap formülünde $-F$ yerine $+F$ yazmak", uretir: "$r = 4$ yerine $\\sqrt{10}$ gibi kök içinde kalan değer" },
        { hata: "$r^2$ ile $r$'yi karıştırıp $r^2$ değerini yarıçap sanmak", uretir: "Doğru yarıçapın karesi" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "$x^2 + y^2 - 6x + 4y - 3 = 0$ çemberinin merkezi ve yarıçapı nedir?",
        cevap: "Merkez $(3,-2)$; $r = \\sqrt{3^2 + 2^2 + 3} = \\sqrt{16} = 4$",
      },
    },
    {
      id: "cember-analitik-02-nokta-konum",
      ad: "Noktanın çembere göre konumu (iç / üzerinde / dış)",
      aciklama:
        "Verilen noktanın çemberin içinde mi, üzerinde mi, dışında mı olduğu ya da bu konuma göre bir parametre aralığı sorulur. Kural: noktayı denklemde yerine koy, $r^2$ ile karşılaştır.",
      yontem: [
        "Noktayı $x^2 + y^2$ (veya $(x-a)^2 + (y-b)^2$) ifadesinde yerine koy.",
        "Sonuç $< r^2 \\Rightarrow$ iç bölge; $= r^2 \\Rightarrow$ çember üzerinde; $> r^2 \\Rightarrow$ dış bölge.",
        "Alternatif: noktanın merkeze uzaklığını hesapla, $r$ ile karşılaştır — ikisini KARIŞTIRMA.",
      ],
      celdiriciler: [
        { hata: "Yerine koyma sonucunu $r^2$ yerine $r$ ile karşılaştırmak", uretir: "Konumun yanlış sınıflanması ($25 > \\sqrt{20}$ diye 'üzerinde/dışında' karmaşası)" },
        { hata: "Eşitsizlik yönünü ters yorumlamak (küçükse dışında sanmak)", uretir: "İç ile dışın yer değiştirmesi" },
      ],
      zorluk: "Kolay",
      sikCikar: false,
      ornek: {
        soru: "$P(4,3)$ noktası $x^2 + y^2 = 20$ çemberine göre nerededir?",
        cevap: "$4^2 + 3^2 = 25 > 20$ olduğundan $P$ çemberin dış bölgesindedir",
      },
    },
    {
      id: "cember-analitik-03-teget-dogru-uzaklik",
      ad: "Çembere teğet doğru (merkez uzaklığı $= r$)",
      aciklama:
        "Bir doğrunun çembere teğet olması koşulundan yarıçap, alan ya da doğrudaki bir katsayı bulunur. Altın kural: merkezin doğruya uzaklığı yarıçapa eşittir.",
      yontem: [
        "Merkez ve yarıçapı çıkar (gerekirse tamkareye tamamla).",
        "Merkezin doğruya uzaklığını yaz: $d = \\frac{|ax_0 + by_0 + c|}{\\sqrt{a^2 + b^2}}$.",
        "Teğetlik: $d = r$. Bilinmeyeni bu denklemden çöz.",
        "Alan istenirse $\\pi r^2$, çevre istenirse $2\\pi r$ ile bitir.",
      ],
      celdiriciler: [
        { hata: "Uzaklık formülünde paydada karekök almamak", uretir: "$r$'nin $\\frac{1}{\\sqrt{a^2 + b^2}}$ katı (3 yerine $\\frac{3}{5}$)" },
        { hata: "Teğetlik koşulunu $d = 2r$ (çap) ile kurmak", uretir: "Doğru yarıçapın yarısı" },
        { hata: "Alan sorulduğunda $\\pi r^2$ yerine $2\\pi r$ hesaplamak", uretir: "Alan yerine çevre değeri" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      kombinasyon: ["dogru-analitik-ayt"],
      ornek: {
        soru: "Merkezi $M(2,1)$ olan çember $4x - 3y + 10 = 0$ doğrusuna teğet olduğuna göre yarıçapı kaçtır?",
        cevap: "$r = \\frac{|4 \\cdot 2 - 3 \\cdot 1 + 10|}{\\sqrt{4^2 + 3^2}} = \\frac{|15|}{5} = 3$",
      },
    },
    {
      id: "cember-analitik-04-uzerindeki-noktadan-teget",
      ad: "Üzerindeki noktadan teğet denklemi",
      aciklama:
        "Çember ÜZERİNDEKİ bir noktadan çizilen teğetin eğimi veya denklemi istenir. Kilit fikir: teğet, o noktaya çizilen yarıçapa diktir.",
      yontem: [
        "Merkez ile teğet noktası arasındaki yarıçapın eğimini hesapla.",
        "Teğetin eğimi bunun negatif tersidir: $m_{\\text{teğet}} = -\\frac{1}{m_{\\text{yarıçap}}}$.",
        "Nokta-eğim kalıbıyla teğeti yaz: $y - y_0 = m_{\\text{teğet}}(x - x_0)$.",
        "Merkezi orijinde olan çemberde kestirme: $x \\cdot x_0 + y \\cdot y_0 = r^2$.",
      ],
      celdiriciler: [
        { hata: "Teğet eğimi olarak yarıçapın eğimini kullanmak", uretir: "Dik yerine yarıçap doğrultusunda doğru ($-\\frac{3}{4}$ yerine $\\frac{4}{3}$)" },
        { hata: "Kestirme formülü $x \\cdot x_0 + y \\cdot y_0 = r^2$ yerine $= r$ yazmak", uretir: "Ölçeği bozuk teğet denklemi ($3x + 4y = 5$)" },
        { hata: "Negatif tersini alırken yalnız işaret değiştirip ters çevirmemek", uretir: "$m = -\\frac{4}{3}$ gibi dik olmayan eğim" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      kombinasyon: ["dogru-analitik-ayt", "teget-normal"],
      ornek: {
        soru: "$x^2 + y^2 = 25$ çemberine üzerindeki $A(3,4)$ noktasından çizilen teğetin denklemi nedir?",
        cevap: "Yarıçap eğimi $\\frac{4}{3} \\Rightarrow$ teğet eğimi $-\\frac{3}{4}$; $y - 4 = -\\frac{3}{4}(x - 3) \\Rightarrow 3x + 4y = 25$",
      },
    },
    {
      id: "cember-analitik-05-dogru-cember-kesisim",
      ad: "Doğru–çember kesişimi (uzaklık / diskriminant)",
      aciklama:
        "Doğrunun çemberi kesip kesmediği, teğet olduğu parametre değeri ya da kiriş üzerinde bir sorgu. İki yol: merkez uzaklığını $r$ ile karşılaştırmak veya denklemleri ortak çözüp diskriminanta bakmak.",
      yontem: [
        "Hızlı yol: $d$ = merkezin doğruya uzaklığı. $d < r \\Rightarrow$ iki noktada keser, $d = r \\Rightarrow$ teğet, $d > r \\Rightarrow$ kesmez.",
        "Cebirsel yol: doğruyu çemberde yerine koy, ikinci derece denklem kur; $\\Delta > 0$ keser, $\\Delta = 0$ teğet, $\\Delta < 0$ kesmez.",
        "Kiriş orta noktası gerekiyorsa köklerin toplamından (Vieta) apsis ortalamasını al.",
      ],
      celdiriciler: [
        { hata: "Teğetlikte $k = r^2$ yerine $k = r$ (yarıçapın kendisi) almak", uretir: "8 yerine $2\\sqrt{2}$" },
        { hata: "Uzaklık hesabında $\\sqrt{2}$'ye bölmeyi unutmak ($d = 4$ sanmak)", uretir: "$k = 16$" },
        { hata: "Diskriminant koşullarını ters okumak ($\\Delta < 0$'ı teğet sanmak)", uretir: "Yanlış konum sınıflaması / boş çözüm aralığı" },
      ],
      zorluk: "Zor",
      sikCikar: true,
      kombinasyon: ["dogru-analitik-ayt"],
      ornek: {
        soru: "$x^2 + y^2 = k$ çemberi $x + y = 4$ doğrusuna teğet olduğuna göre $k$ kaçtır?",
        cevap: "$d = \\frac{|-4|}{\\sqrt{2}} = 2\\sqrt{2} = r \\Rightarrow k = r^2 = (2\\sqrt{2})^2 = 8$",
      },
    },
    {
      id: "cember-analitik-06-iki-cemberin-konumu",
      ad: "İki çemberin birbirine göre konumu",
      aciklama:
        "Merkezler arası uzaklık ile yarıçap toplamı/farkı karşılaştırılır: dıştan teğet, içten teğet, kesişme ya da ayrık olma koşulundan bilinmeyen bulunur.",
      yontem: [
        "İki merkezi ve iki yarıçapı çıkar; merkezler arası uzaklığı $d$ hesapla.",
        "$d = r_1 + r_2 \\Rightarrow$ dıştan teğet; $d = |r_1 - r_2| \\Rightarrow$ içten teğet.",
        "$|r_1 - r_2| < d < r_1 + r_2 \\Rightarrow$ iki noktada kesişir; $d > r_1 + r_2 \\Rightarrow$ ayrık (dışta).",
        "Soru hangi konumu veriyorsa o eşitliği/eşitsizliği kur, bilinmeyeni çöz.",
      ],
      celdiriciler: [
        { hata: "Dıştan teğet yerine içten teğet koşulunu ($d = |r_1 - r_2|$) kurmak", uretir: "$r = 8$ yerine $r = 12$" },
        { hata: "Merkezler arası uzaklığı koordinat farklarının toplamıyla ($6+8$) hesaplamak", uretir: "$d = 14$ üzerinden kurulmuş yanlış denklem" },
        { hata: "Kesişme koşulunda eşitsizliğin yalnız bir tarafını yazmak", uretir: "Eksik (yarım) parametre aralığı" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      ornek: {
        soru: "Merkezi $M_1(0,0)$, yarıçapı 2 olan çember ile merkezi $M_2(6,8)$, yarıçapı $r$ olan çember dıştan teğet ise $r$ kaçtır?",
        cevap: "$d = \\sqrt{6^2 + 8^2} = 10$; dıştan teğet: $2 + r = 10 \\Rightarrow r = 8$",
      },
    },
    {
      id: "cember-analitik-07-en-yakin-en-uzak",
      ad: "Çember üzerindeki noktanın bir noktaya en yakın / en uzak uzaklığı",
      aciklama:
        "Çember üzerinde gezen bir noktanın sabit bir noktaya uzaklığının en küçük/en büyük değeri istenir. Sır: uzaklık daima merkez üzerinden ölçülür — merkez uzaklığına $r$ eklenir ya da çıkarılır.",
      yontem: [
        "Merkez ve yarıçapı çıkar (genel denklemse tamkareye tamamla).",
        "Sabit noktanın merkeze uzaklığını hesapla: $d = |PM|$.",
        "Nokta dışarıdaysa: en yakın $= d - r$, en uzak $= d + r$.",
        "Nokta içerideyse: en yakın $= r - d$, en uzak $= d + r$. Önce iç/dış kontrolü yap.",
      ],
      celdiriciler: [
        { hata: "Yarıçapı hesaba katmayıp merkez uzaklığını cevap vermek", uretir: "15 yerine 10" },
        { hata: "En uzak istenirken $d - r$ (en yakın) hesaplamak", uretir: "15 yerine 5" },
        { hata: "Genel denklemden $r$'yi çıkarırken $-F$ işaretini kaçırmak", uretir: "Yanlış yarıçapla kaymış uzaklıklar" },
      ],
      zorluk: "Zor",
      sikCikar: true,
      kombinasyon: ["dogru-analitik-ayt"],
      ornek: {
        soru: "$A(8,11)$ noktasının $x^2 + y^2 - 4x - 6y - 12 = 0$ çemberi üzerindeki noktalara uzaklığının en büyük değeri kaçtır?",
        cevap: "Merkez $(2,3)$, $r = \\sqrt{4 + 9 + 12} = 5$; $|AM| = \\sqrt{6^2 + 8^2} = 10 \\Rightarrow$ en uzak $= 10 + 5 = 15$",
      },
    },
    {
      id: "cember-analitik-08-otelemeden-merkez-yaricap",
      ad: "Öteleme bilgilerinden merkez ve yarıçap (eksen üzerindeki kiriş)",
      aciklama:
        "Çemberin denklemi verilmez; bir eksene teğet olduğu ve iki ayrı öteleme sonucunda ne olduğu söylenir. Yatay ötelemeden sonra $y$ eksenini aynı noktalarda kesmesi, merkezin $y$ eksenine göre simetrik konuma geçtiğini gösterir; düşey ötelemeden sonra merkezin $x$ eksenine gelmesi yarıçapı verir. Merkez ve yarıçap bulununca eksen üzerindeki kiriş Pisagor'la hesaplanır.",
      yontem: [
        "Merkeze $(h, k)$ de; eksene teğetlik $|k| = r$ verir.",
        "Yatay öteleme: yeni merkezin apsisi $-h$ olmalı; öteleme miktarı $2|h|$'dir.",
        "Düşey öteleme merkezi $x$ eksenine getiriyorsa öteleme miktarı $|k| = r$'dir.",
        "$y$ eksenindeki kiriş: $2\\sqrt{r^2 - h^2}$.",
      ],
      celdiriciler: [
        { hata: "Öteleme miktarını $h$ sanmak ($h = 10$)", uretir: "$2\\sqrt{69}$" },
        { hata: "Kirişin yarısını cevap vermek", uretir: "12" },
        { hata: "Kirişi $2r$ sanmak", uretir: "26" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      ornek: {
        soru: "Dik koordinat düzleminde $x$ eksenine teğet olan bir çember $y$ eksenini 2 noktada kesmektedir. Bu çember 10 birim sağa kaydırılırsa $y$ eksenini aynı noktalarda keseceği, 13 birim yukarı kaydırılırsa merkezinin $x$ ekseni üzerinde olacağı görülüyor. Buna göre başlangıçtaki çemberin $y$ eksenini kestiği noktalar arasındaki uzaklık kaç birimdir? A) 10  B) 12  C) $2\\sqrt{69}$  D) 24  E) 26",
        cevap: "Merkez $(h, k)$: 10 birim sağa kayınca apsis $-h$ olmalı $\\Rightarrow h + 10 = -h \\Rightarrow h = -5$. 13 birim yukarı kayınca $k + 13 = 0 \\Rightarrow k = -13$ ve $r = 13$. Kiriş $2\\sqrt{169 - 25} = 24$ $\\Rightarrow$ cevap D",
      },
    },
  ],
};

export default kb;
