import type { TopicSoruTipleri } from "./types";

// Hareket Problemleri (TYT · Problemler). Teacher's catalogue of how ÖSYM asks
// this topic. Ordered easy→hard. Every örnek is hand-verified; celdiriciler map
// each classic wrong answer to the exact mistake that produces it. Tek formül
// vardır: yol = hız × zaman — bütün tipler bu bağıntının hangi hızla (toplam,
// fark, bağıl, ortalama) kurulacağını sorar.
const kb: TopicSoruTipleri = {
  slug: "hareket-problemleri",
  durum: "verified", // → "verified" after teacher sign-off
  tipler: [
    {
      id: "hareket-01-yol-hiz-zaman",
      ad: "Yol = hız × zaman (birim çevirmeli temel hesap)",
      aciklama:
        "Tek araç, tek yolculuk; üç nicelikten ikisi verilir. TYT'nin tuzağı dakika-saat karışıklığıdır — süre neredeyse hep dakika verilir.",
      yontem: [
        "$x = v \\cdot t$ bağıntısını yaz; istenmeyeni yalnız bırak.",
        "Birimleri eşitle: dakikayı 60'a bölerek saate çevir ($40$ dk $= \\frac{40}{60} = \\frac{2}{3}$ saat).",
        "Gerekirse m/s ↔ km/sa çevir: km/sa değeri 18'e bölüp 5 ile çarparak m/s yap.",
      ],
      celdiriciler: [
        { hata: "Dakikayı saate çevirmeden çarpmak", uretir: "$72 \\cdot 40 = 2880$ gibi ölçeksiz dev sayı" },
        { hata: "Dakikayı 100'e bölmek ($0{,}40$ saat sanmak)", uretir: "$72 \\cdot 0{,}4 = 28{,}8$ — doğrusu $48$" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: { soru: "Saatte 72 km hızla giden bir araç 40 dakikada kaç km yol alır?", cevap: "$t = \\frac{40}{60} = \\frac{2}{3}$ saat; $x = 72 \\cdot \\frac{2}{3} = 48$ km" },
    },
    {
      id: "hareket-02-zit-yon",
      ad: "Zıt yönde hareket (hızlar toplanır)",
      aciklama:
        "Birbirine doğru ya da birbirinden uzağa hareket eden iki araç; karşılaşma veya belirli uzaklığa gelme süresi istenir. Aradaki mesafe her saat ($v_1 + v_2$) kadar değişir.",
      yontem: [
        "Yaklaşma/uzaklaşma hızı = $v_1 + v_2$.",
        "Kapanacak (ya da açılacak) mesafeyi belirle.",
        "$t = \\text{mesafe} \\div (v_1 + v_2)$; ara mesafe verilmişse önce farkı al.",
      ],
      celdiriciler: [
        { hata: "Hızların farkını almak (aynı yön formülünü kullanmak)", uretir: "$\\frac{360}{20} = 18$ saat — doğrusu $3$" },
        { hata: "Karşılaşma anında iki aracın eşit yol aldığını sanmak", uretir: "$\\frac{360}{2} = 180$ km üzerinden kurulmuş yanlış süreler" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: { soru: "Aralarında 360 km bulunan iki araç aynı anda 70 km/sa ve 50 km/sa hızlarla birbirine doğru hareket ediyor. Kaç saat sonra karşılaşırlar?", cevap: "$t = \\frac{360}{70+50} = \\frac{360}{120} = 3$ saat" },
    },
    {
      id: "hareket-03-tren-kopru",
      ad: "Tünel/köprü geçen tren (kendi boyu + köprü boyu)",
      aciklama:
        "Uzunluğu olan araç bir köprüyü/tüneli TAMAMEN geçer. Alınan yol köprü boyu değil, köprü + tren boyudur; son vagon çıkana kadar geçiş bitmez.",
      yontem: [
        "Alınacak yol = tren boyu + köprü boyu.",
        "$t = (L_{\\text{tren}} + L_{\\text{köprü}}) \\div v$; hız m/s, boylar metre — birimler zaten uyumludur.",
        "'Tünelin içinde tamamen kaybolma' sorulursa yol = tünel − tren olur; fiili dikkatle oku.",
      ],
      celdiriciler: [
        { hata: "Tren boyunu ihmal edip yalnız köprü boyunu almak", uretir: "$\\frac{600}{25} = 24$ saniye — doğrusu $32$" },
        { hata: "Yalnız tren boyunu almak (köprüyü unutmak)", uretir: "$\\frac{200}{25} = 8$ saniye" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: { soru: "200 m uzunluğundaki bir tren 25 m/s hızla 600 m'lik bir köprüyü kaç saniyede tamamen geçer?", cevap: "yol $= 200 + 600 = 800$ m; $t = \\frac{800}{25} = 32$ saniye" },
    },
    {
      id: "hareket-04-ayni-yon-takip",
      ad: "Aynı yönde takip (hızlar farkı ile yetişme)",
      aciklama:
        "Önde giden araca arkadaki daha hızlı araç yetişir. Aradaki açık her saat ($v_2 - v_1$) kadar kapanır; hızları toplayan öğrenci klasik kurbandır.",
      yontem: [
        "Kapanma hızı = hızlı − yavaş ($v_2 - v_1$).",
        "Aradaki açığı belirle (verilmişse doğrudan, verilmemişse önce hesapla).",
        "Yetişme süresi $t = \\text{açık} \\div (v_2 - v_1)$.",
      ],
      celdiriciler: [
        { hata: "Aynı yönde de hızları toplamak", uretir: "$\\frac{150}{90+60} = 1$ saat — doğrusu $5$" },
        { hata: "Açığı yalnız hızlı aracın hızına bölmek", uretir: "$\\frac{150}{90} \\approx 1{,}67$ saat" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: { soru: "Bir araç 150 km öndeki 60 km/sa hızlı kamyonu 90 km/sa hızla takip ediyor. Kaç saatte yetişir?", cevap: "$t = \\frac{150}{90-60} = \\frac{150}{30} = 5$ saat" },
    },
    {
      id: "hareket-05-gecikmeli-cikis",
      ad: "Gecikmeli çıkış (önce yola çıkanın açtığı ara)",
      aciklama:
        "Aynı noktadan biri önce çıkar; ikinci araç sonradan aynı yönde hareket edip yetişir. Takip probleminin iki aşamalısı: önce açılan arayı hesapla, sonra kapat. Sürenin KİME göre istendiği ikinci tuzaktır.",
      yontem: [
        "Açılan ara = birinci aracın hızı × gecikme süresi.",
        "Kapanma hızı = $v_2 - v_1$; yetişme süresi = ara $\\div (v_2 - v_1)$.",
        "Cevabı sorunun saatine bağla: 'otomobilin çıkışından' ile 'kamyonun çıkışından' farklı sayılardır.",
      ],
      celdiriciler: [
        { hata: "Süreyi yanlış araca göre vermek (ilk aracın toplam süresini yazmak)", uretir: "5 yerine $3 + 5 = 8$ saat" },
        { hata: "Açılan arayı hız farkı yerine hızlı aracın hızına bölmek", uretir: "$\\frac{150}{80} = 1{,}875$ saat" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      kombinasyon: ["birinci-derece-denklem-tyt"],
      ornek: { soru: "Bir kamyon 50 km/sa hızla yola çıkıyor; 3 saat sonra aynı noktadan 80 km/sa hızla bir otomobil aynı yönde hareket ediyor. Otomobil çıkışından kaç saat sonra kamyona yetişir?", cevap: "ara $= 50 \\cdot 3 = 150$ km; $t = \\frac{150}{80-50} = 5$ saat" },
    },
    {
      id: "hareket-08-gidip-gelen-arac-ara-nokta",
      ad: "Gidip gelen aracın ara noktadan geçiş saatleri",
      aciklama:
        "İki uç arasında sabit hızla gidip gelen bir araç, her uca vardığında belirli bir süre bekler. Yol üzerindeki bir ara noktadan art arda geçiş saatlerinden bazıları verilir, bir sonraki geçiş saati istenir. Ara nokta yolu iki parçaya böler; art arda iki geçiş arasındaki süre hangi uca gidildiğine göre değişir.",
      yontem: [
        "Ara noktanın iki uca uzaklığını süre olarak adlandır: $A$ tarafı $x$, $C$ tarafı $y$.",
        "Bir geçişten sonraki geçişe kadar geçen süre, gidilen uca göre $2x$ + bekleme ya da $2y$ + beklemedir.",
        "Verilen geçiş saatlerinden $x$ ve $y$'yi bul.",
        "Sıradaki geçiş hangi uçtan dönülerek olacaksa o süreyi ekle.",
      ],
      celdiriciler: [
        { hata: "Geçişler arasındaki sürenin hep aynı olduğunu varsaymak (140 dakika eklemek)", uretir: "16.00" },
        { hata: "Uçtaki beklemeyi eklememek", uretir: "14.40" },
        { hata: "Son geçişe tüm turun süresini ($2x + 2y + 2$ bekleme) eklemek", uretir: "17.20" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      ornek: {
        soru: "Doğrusal bir yol üzerindeki $A$ ve $C$ durakları arasında $B$ durağı bulunmaktadır. $A$ ile $C$ arasında sabit hızla çalışan bir servis aracı, $A$ ve $C$ duraklarından her birine varışından 20 dakika sonra aynı yoldan aynı hızla geri dönmektedir. $A$ durağından saat 09.00'da hareket eden araç $B$ durağından 2. kez saat 11.20'de, 3. kez saat 13.40'ta geçmektedir. Buna göre araç $B$ durağından 4. kez saat kaçta geçer? A) 14.40  B) 15.00  C) 15.20  D) 16.00  E) 17.20",
        cevap: "$A$–$B$ süresi $x$, $B$–$C$ süresi $y$ dakika olsun. 2. geçiş: $x + 2y + 20 = 140 \\Rightarrow x + 2y = 120$. 2. ve 3. geçiş arası: $2x + 20 = 140 \\Rightarrow x = 60$, $y = 30$. 3. ve 4. geçiş arası: $2y + 20 = 80$ dakika $\\Rightarrow$ 13.40 + 80 dk = 15.00 $\\Rightarrow$ cevap B",
      },
    },
    {
      id: "hareket-09-oran-araligindan-hiz",
      ad: "Süre oranı aralığından hız aralığı (iki eşitsizliğin kesişimi)",
      aciklama:
        "Aynı sabit hızla iki farklı günde alınan yollar verilir. Günün hareket edilmeyen süresinin hareket edilen süreye oranının belirli bir aralıkta olduğu söylenir ve hızın alabileceği değer sorulur. Oran aralığı önce hareket süresinin aralığına, sonra her gün için hız aralığına çevrilir; iki aralığın kesişimi cevabı verir.",
      yontem: [
        "Hareket süresine $t$ de: oran $\\frac{24 - t}{t} = \\frac{24}{t} - 1$'dir.",
        "Oran aralığını $t$ aralığına çevir ($3 < \\frac{24}{t} - 1 < 5 \\Rightarrow 4 < t < 6$).",
        "Her gün için $t = \\frac{\\text{yol}}{\\text{hız}}$ yaz ve hız aralığını bul.",
        "İki aralığın kesişimini al ve şıklarla karşılaştır.",
      ],
      celdiriciler: [
        { hata: "Yalnızca ilk günün koşulunu kullanmak", uretir: "5" },
        { hata: "Yalnızca ikinci günün koşulunu kullanmak", uretir: "7" },
        { hata: "Oranı hareket süresinin tüm güne oranı sanmak", uretir: "Şıklardan hiçbirinin uymadığı küçük bir hız" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      kombinasyon: ["birinci-derece-denklem-tyt"],
      ornek: {
        soru: "Bir yürüyüşçü aynı sabit hızla yürüdüğü iki günün birinde 27 km, diğerinde 33 km yol almıştır. Bu iki günün her birinde yürümediği sürenin yürüdüğü süreye oranı 3 ile 5 arasındadır. Buna göre yürüyüşçünün bir saatte aldığı yol kilometre türünden aşağıdakilerden hangisi olabilir? A) 4  B) 5  C) 6  D) 7  E) 8",
        cevap: "$3 < \\frac{24}{t} - 1 < 5 \\Rightarrow 4 < t < 6$. Birinci gün: $4 < \\frac{27}{v} < 6 \\Rightarrow 4{,}5 < v < 6{,}75$. İkinci gün: $4 < \\frac{33}{v} < 6 \\Rightarrow 5{,}5 < v < 8{,}25$. Kesişim $5{,}5 < v < 6{,}75 \\Rightarrow v = 6 \\Rightarrow$ cevap C",
      },
    },
    {
      id: "hareket-06-ortalama-hiz",
      ad: "Gidiş-dönüş ortalama hız (harmonik ortalama)",
      aciklama:
        "Eşit yol farklı hızlarla gidilip dönülür, ortalama hız istenir. Ortalama hız = toplam yol ÷ toplam süre; hızların aritmetik ortalaması DEĞİLDİR — TYT'nin en meşhur çeldiricisi seçeneklerde her zaman durur.",
      yontem: [
        "Tek yön için hızların ortak katı bir mesafe seç (60 ve 40 için 120 km).",
        "Her yönün süresini hesapla, topla.",
        "Ortalama = toplam yol ÷ toplam süre; kestirme: $v_{\\text{ort}} = \\frac{2 \\cdot v_1 \\cdot v_2}{v_1 + v_2}$.",
      ],
      celdiriciler: [
        { hata: "Aritmetik ortalama almak: $(v_1 + v_2) \\div 2$", uretir: "$\\frac{60+40}{2} = 50$ — doğrusu $48$" },
        { hata: "Süreleri eşit varsayıp yolları ortalamak", uretir: "Aritmetik ortalamayla aynı kapıya çıkan 50" },
      ],
      zorluk: "Zor",
      sikCikar: true,
      ornek: { soru: "Bir araç iki şehir arasını gidişte 60 km/sa, dönüşte 40 km/sa hızla alıyor. Yolculuğun tamamı için ortalama hız kaç km/sa'tir?", cevap: "Tek yön 120 km al: süreler $2 + 3 = 5$ saat, yol 240 km $\\Rightarrow \\frac{240}{5} = 48$ km/sa" },
    },
    {
      id: "hareket-07-akinti",
      ad: "Akıntıda / yürüyen bantta hız ($v \\pm$ akıntı)",
      aciklama:
        "Nehirde kayık ya da yürüyen bantta yolcu: akıntı yönünde hızlar toplanır, akıntıya karşı çıkarılır. Gidiş-dönüş sorulduğunda iki yönün süreleri ayrı hesaplanır — tek hızla götürmek en pahalı hatadır.",
      yontem: [
        "Akıntı yönü hızı = $v_{\\text{tekne}} + v_{\\text{akıntı}}$; akıntıya karşı = $v_{\\text{tekne}} - v_{\\text{akıntı}}$.",
        "Her yönün süresini ayrı hesapla: $t = \\text{yol} \\div \\text{etkin hız}$.",
        "Toplam süre = süreler toplamı; verilen süreden akıntı hızı da geri çözülebilir.",
      ],
      celdiriciler: [
        { hata: "İki yönde de durgun su hızını kullanmak", uretir: "$\\frac{48}{10} = 4{,}8$ saat — doğrusu $5$" },
        { hata: "Akıntıyı her iki yönde de eklemek", uretir: "$\\frac{48}{12} = 4$ saat" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      kombinasyon: ["oran-oranti-tyt"],
      ornek: { soru: "Durgun sudaki hızı 10 km/sa olan kayık, akıntı hızı 2 km/sa olan nehirde 24 km gidip başlangıç noktasına dönüyor. Yolculuk toplam kaç saat sürer?", cevap: "Gidiş: $\\frac{24}{12} = 2$ saat; dönüş: $\\frac{24}{8} = 3$ saat $\\Rightarrow$ toplam 5 saat" },
    },
  ],
};

export default kb;
