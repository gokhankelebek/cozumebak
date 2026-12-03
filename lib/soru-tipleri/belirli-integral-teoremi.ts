import type { TopicSoruTipleri } from "./types";

// Belirli İntegral ve Temel Teorem (AYT · İntegral). Newton–Leibniz hesabı,
// aralık özellikleri, parçalı/mutlak değerli integraller, tek-çift simetri
// kısayolu ve d/dx∫ (Leibniz) sorusu. Ordered easy→hard. Every örnek is
// hand-verified.
const kb: TopicSoruTipleri = {
  slug: "belirli-integral-teoremi",
  durum: "verified", // → "verified" after teacher sign-off
  tipler: [
    {
      id: "belirli-integral-teoremi-01-temel-teorem",
      ad: "Temel teorem: $F(b) - F(a)$ hesabı (Newton–Leibniz)",
      aciklama:
        "Antiderivatifi bulup üst sınırdan alt sınırı çıkarmak. Belirli integralin ısınma sorusu; $+C$ yazılmaz.",
      yontem: [
        "İntegrand'ın bir antiderivatifini $F(x)$ bul (belirsiz integraldeki gibi, $C$'siz).",
        "$\\int_a^b f(x)\\,dx = F(b) - F(a)$: ÖNCE üst sınır, SONRA alt sınır.",
        "$F(a)$ negatifse çıkarma işleminde işaret parantezine dikkat et.",
      ],
      celdiriciler: [
        { hata: "$F(a) - F(b)$ hesaplamak (sırayı ters almak)", uretir: "Doğru cevabın işaretçe tersi" },
        { hata: "$F(b) \\cdot F(a)$ veya sadece $F(b)$ hesaplamak", uretir: "Alt sınırın katkısı kadar kaymış değer" },
        { hata: "Belirli integrale $+C$ ekleyip şık aramak", uretir: "Sayı yerine $C$'li ifade — kavram karmaşası" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: { soru: "$\\int_1^3 (2x+1)\\,dx$ kaçtır?", cevap: "$\\left[x^2+x\\right]_1^3 = (9+3)-(1+1) = 10$" },
    },
    {
      id: "belirli-integral-teoremi-02-aralik-toplami",
      ad: "Aralık toplamı özelliği ($\\int_a^b + \\int_b^c = \\int_a^c$)",
      aciklama:
        "Fonksiyon verilmeden, integral değerleri verilerek ara aralık istenir; sınır ters çevrilirse işaret değişir ($\\int_b^a = -\\int_a^b$), sabit çarpan dışarı alınır.",
      yontem: [
        "Aralıkları sayı doğrusunda birleştir: $\\int_a^c = \\int_a^b + \\int_b^c$.",
        "İstenen parçayı yalnız bırak, bilinenleri yerine koy.",
        "Sınırlar ters verilmişse önce işareti düzelt; katsayı varsa en sonda çarp.",
      ],
      celdiriciler: [
        { hata: "Ters sınırlı integralde işaret değiştirmeyi unutmak", uretir: "Doğru cevabın işaretçe tersi" },
        { hata: "Aralıkları toplamak yerine değerleri çıkarma/toplama yönünü karıştırmak", uretir: "Bilinen iki değerin yanlış kombinasyonu (ör. $9-3$ yerine $9+3$)" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: { soru: "$\\int_1^4 f(x)\\,dx = 9$ ve $\\int_1^2 f(x)\\,dx = 3$ ise $\\int_2^4 f(x)\\,dx$ kaçtır?", cevap: "$\\int_1^4 = \\int_1^2 + \\int_2^4 \\Rightarrow 9 = 3 + \\int_2^4 \\Rightarrow 6$" },
    },
    {
      id: "belirli-integral-teoremi-03-parcali",
      ad: "Parçalı fonksiyonun belirli integrali",
      aciklama:
        "Tanımı kritik noktada değişen fonksiyon; integral, kritik noktadan bölünüp her parçada kendi kuralıyla hesaplanır.",
      yontem: [
        "Fonksiyonun kural değiştirdiği noktayı belirle; integral aralığının içindeyse aralığı oradan böl.",
        "Her alt aralıkta O aralıkta geçerli kuralı integralle.",
        "Parça sonuçlarını topla.",
      ],
      celdiriciler: [
        { hata: "Tek kuralı tüm aralığa uygulamak (bölmeyi atlamak)", uretir: "Örnekte $\\int_0^2 x^2\\,dx = \\frac{8}{3}$ — $\\frac{7}{3}$ yerine yanlış şık" },
        { hata: "Kritik noktada yanlış kuralı kullanmak ($\\le$/$<$ sınır karışıklığı)", uretir: "Sürekli fonksiyonlarda değer değişmez ama öğrenci güven kaybıyla yanlış bölme yapar" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: { soru: "$f(x) = x^2$ ($x<1$), $2x-1$ ($x \\ge 1$) ise $\\int_0^2 f(x)\\,dx$ kaçtır?", cevap: "$\\int_0^1 x^2\\,dx + \\int_1^2 (2x-1)\\,dx = \\frac{1}{3} + \\left[x^2-x\\right]_1^2 = \\frac{1}{3} + 2 = \\frac{7}{3}$" },
    },
    {
      id: "belirli-integral-teoremi-04-tek-cift",
      ad: "Tek–çift fonksiyon simetri kısayolu",
      aciklama:
        "Simetrik aralıkta ($-a$'dan $a$'ya) tek fonksiyonun integrali 0; çift fonksiyonunki $2 \\cdot \\int_0^a$. ÖSYM tek terimli 'boşa hesap' tuzağını buraya kurar.",
      yontem: [
        "Aralık $-a$'dan $a$'ya mı? Değilse kısayol YOK, normal hesapla.",
        "İntegrand'ı tek ve çift parçalara ayır: tek üsler ($x$, $x^3$, $\\sin x$) tek; çift üsler ve sabitler çift.",
        "Tek parçayı 0 say; çift parçayı $2\\int_0^a$ ile hesapla.",
      ],
      celdiriciler: [
        { hata: "Tek terimi de hesaba katmak (simetriyi görmemek)", uretir: "Zaman kaybı + işaret hatası riski; $x^3$ terimi zaten 0 verir" },
        { hata: "Kısayolu simetrik olmayan aralıkta (ör. 0'dan 2'ye) kullanmak", uretir: "Tek terimin gerçek katkısı yok sayılmış eksik değer" },
        { hata: "Çift parçada 2 katsayısını unutmak", uretir: "Doğru cevabın yarısı (örnekte 16 yerine 8)" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: { soru: "$\\int_{-2}^{2} (x^3+3x^2)\\,dx$ kaçtır?", cevap: "$x^3$ tek $\\Rightarrow 0$; $3x^2$ çift $\\Rightarrow 2\\int_0^2 3x^2\\,dx = 2 \\cdot \\left[x^3\\right]_0^2 = 2 \\cdot 8 = 16$" },
    },
    {
      id: "belirli-integral-teoremi-05-mutlak-deger",
      ad: "Mutlak değerli fonksiyonun integrali",
      aciklama:
        "$|f(x)|$ integrali, $f$'nin işaret değiştirdiği noktadan bölünür; negatif bölgede $-f$ integrallenir. Mutlak değeri 'yokmuş gibi' atmak klasik hatadır.",
      yontem: [
        "Mutlak değer içini 0'a eşitle, işaret değişim noktalarını bul.",
        "Aralığı bu noktalardan böl; içerinin negatif olduğu parçada $-(\\text{iç})$ yaz.",
        "Parçaları ayrı ayrı integralle ve topla — sonuç asla negatif çıkamaz.",
      ],
      celdiriciler: [
        { hata: "Mutlak değeri atıp doğrudan içini integrallemek", uretir: "Örnekte $\\int_0^3 (x-1)\\,dx = \\frac{3}{2}$ — $\\frac{5}{2}$ yerine en dolu yanlış şık" },
        { hata: "İşaret değişim noktasını yanlış bulmak veya bölmeden tek parçada |sonuç| almak", uretir: "$\\left|\\int f\\right| \\ne \\int |f|$ — parçaların birbirini götürdüğü küçük değer" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: { soru: "$\\int_0^3 |x-1|\\,dx$ kaçtır?", cevap: "$\\int_0^1 (1-x)\\,dx + \\int_1^3 (x-1)\\,dx = \\frac{1}{2} + 2 = \\frac{5}{2}$" },
    },
    {
      id: "belirli-integral-teoremi-06-leibniz",
      ad: "Değişken üst sınırlı integralin türevi ($\\frac{d}{dx} \\int_a^x f(t)\\,dt = f(x)$)",
      aciklama:
        "$F(x) = \\int_a^x f(t)\\,dt$ tanımlanır, $F'$ ya da $F' + F$ karışımı istenir. Kilit bilgiler: $F'(x) = f(x)$ ve $F(a) = 0$ (alt-üst sınır eşit). Üst sınır $g(x)$ ise zincir kuralı devreye girer.",
      yontem: [
        "$\\frac{d}{dx} \\int_a^x f(t)\\,dt = f(x)$: integrali HESAPLAMADAN, $t$ yerine $x$ yaz.",
        "Üst sınır bileşikse ($x^2$ gibi): $f(g(x)) \\cdot g'(x)$ — zincir kuralını unutma.",
        "$F(a)$ sorulursa sınırlar eşit demektir: $\\int_a^a = 0$.",
      ],
      celdiriciler: [
        { hata: "Önce integrali açıkça hesaplayıp sonra türev almak", uretir: "Doğru ama yavaş; işlem hatası riski — sınavda zaman tuzağı" },
        { hata: "Üst sınır bileşikken $g'(x)$ çarpanını unutmak", uretir: "$f(g(x))$ yalın hâli — zincirsiz eksik cevap" },
        { hata: "$F(a) = 0$ olduğunu görmeyip hesaplamaya girişmek", uretir: "Gereksiz işlem; toplam sorularında yanlış ekleme" },
      ],
      zorluk: "Zor",
      sikCikar: true,
      kombinasyon: ["turev-alma-kurallari", "integral-kavrami"],
      ornek: { soru: "$F(x) = \\int_1^x (t^2+2t)\\,dt$ ise $F'(3)$ kaçtır?", cevap: "$F'(x) = x^2+2x$, $F'(3) = 9+6 = 15$" },
    },
    {
      id: "belirli-integral-teoremi-07-parametreli-integral",
      ad: "Parametreli belirli integral (çarpımı açıp parametreyi bulma)",
      aciklama:
        "İntegrali alınan ifade iki çarpandan oluşur ve içinde bir parametre vardır; belirli integralin değeri verilir, parametre istenir. Çarpım açılır, terim terim integral alınır ve sınırlar yerine konur. Sonuç parametreye göre birinci dereceden bir denklemdir.",
      yontem: [
        "Çarpımı aç ve $x$'in kuvvetlerine göre düzenle.",
        "Terim terim integral al; parametre sabit gibi davranır.",
        "Sınırları yerine koy.",
        "Çıkan birinci dereceden denklemi çöz.",
      ],
      celdiriciler: [
        { hata: "Çarpımın integralini integrallerin çarpımı sanmak", uretir: "Parametreye göre farklı bir denklem" },
        { hata: "$a \\cdot x$ teriminin integralinde $\\frac{1}{2}$ çarpanını unutmak", uretir: "$a$'lı terimlerin sadeleşmesi, çözümsüz" },
        { hata: "Sabit kısmı (1) karşıya atarken işaret hatası yapmak", uretir: "26" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "$a$ bir gerçel sayı olmak üzere $(6x + a)(1 - x)$ ifadesinin 0'dan 1'e belirli integrali 12'ye eşittir. Buna göre $a$ kaçtır? A) 20  B) 22  C) 24  D) 26  E) 28",
        cevap: "$(6x + a)(1 - x) = -6x^2 + (6 - a)x + a$. İntegral: $-2x^3 + \\frac{(6 - a)x^2}{2} + ax$; 0'dan 1'e: $-2 + 3 - \\frac{a}{2} + a = 1 + \\frac{a}{2} = 12 \\Rightarrow a = 22 \\Rightarrow$ cevap B",
      },
    },
    {
      id: "belirli-integral-teoremi-08-birim-aralik-toplami",
      ad: "Birim aralık integralleri verilen fonksiyon ($f(kx)$ dönüşümüyle)",
      aciklama:
        "$f$'nin kuralı verilmez; yalnızca her $a$ tam sayısı için $a$'dan $a + 1$'e integralinin değeri bilinir. $f(kx)$'in integrali istenir. Önce $u = kx$ dönüşümüyle integral $f$'nin integraline çevrilir (sınırlar $k$ ile çarpılır, önüne $\\frac{1}{k}$ gelir), sonra aralık birim parçalara bölünüp verilen kural her parçada kullanılır.",
      yontem: [
        "$u = kx$ de: $dx = \\frac{du}{k}$, sınırlar $k$ ile çarpılır.",
        "Yeni aralığı tam sayıdan tam sayıya birim parçalara ayır.",
        "Her parçada verilen kuralı uygula ve topla.",
        "Toplamı $k$'ye böl.",
      ],
      celdiriciler: [
        { hata: "$\\frac{1}{k}$ çarpanını unutmak", uretir: "27" },
        { hata: "Sınırları $k$ ile çarpmayı unutmak ($-1$'den 2'ye toplayıp 3'e bölmek)", uretir: "1" },
        { hata: "Son birim aralığı da saymak ($a = 6$ dahil)", uretir: "$\\frac{40}{3}$" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      ornek: {
        soru: "Gerçel sayılar kümesi üzerinde tanımlı bir $f$ fonksiyonu, her $a$ tam sayısı için $a$'dan $a + 1$'e belirli integralinin $2a + 1$'e eşit olması koşulunu sağlamaktadır. Buna göre $f(3x)$ ifadesinin $-1$'den 2'ye belirli integrali kaçtır? A) 1  B) 3  C) 9  D) $\\frac{40}{3}$  E) 27",
        cevap: "$u = 3x \\Rightarrow$ integral $= \\frac{1}{3} \\cdot$ ($f$'nin $-3$'ten 6'ya integrali). Birim aralıklar $a = -3, -2, \\ldots, 5$: toplam $(2a + 1) = 2 \\cdot 9 + 9 = 27 \\Rightarrow \\frac{27}{3} = 9 \\Rightarrow$ cevap C",
      },
    },
  ],
};

export default kb;
