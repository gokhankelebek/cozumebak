import type { TopicSoruTipleri } from "./types";

// Birim Çember (AYT · Trigonometri). Teacher's catalogue of how ÖSYM asks this
// topic. Ordered easy→hard. Every örnek is hand-verified; celdiriciler map each
// classic wrong answer to the exact mistake that produces it.
const kb: TopicSoruTipleri = {
  slug: "birim-cember-ayt",
  durum: "verified", // → "verified" after teacher sign-off
  tipler: [
    {
      id: "birim-cember-01-derece-radyan",
      ad: "Derece–radyan dönüşümü",
      aciklama:
        "Verilen açıyı derece↔radyan çevirme. Konunun ısınma sorusu; çoğu zaman başka bir tipin ilk adımı olarak da gelir.",
      yontem: [
        "Temel eşitliği yaz: $180^\\circ = \\pi$ radyan.",
        "Dereceden radyana: derece $\\cdot \\frac{\\pi}{180}$. Radyandan dereceye: radyan $\\cdot \\frac{180}{\\pi}$.",
        "Kesri mutlaka sadeleştir; ÖSYM cevabı hep sadeleşmiş biçimde verir.",
      ],
      celdiriciler: [
        { hata: "Ters oranla çarpmak (dereceden radyana $\\frac{180}{\\pi}$ kullanmak)", uretir: "$\\pi$'siz, anlamsız büyük bir sayı" },
        { hata: "$360^\\circ = \\pi$ sanmak (tam turla yarım turu karıştırmak)", uretir: "Doğru cevabın yarısı ($\\frac{5\\pi}{6}$ yerine $\\frac{5\\pi}{12}$)" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: { soru: "$150^\\circ$'lik açı kaç radyandır?", cevap: "$150 \\cdot \\frac{\\pi}{180} = \\frac{15\\pi}{18} = \\frac{5\\pi}{6}$" },
    },
    {
      id: "birim-cember-02-esas-olcu-derece",
      ad: "Esas ölçü (derece, negatif ve büyük açılar)",
      aciklama:
        "Verilen açıyı $[0^\\circ, 360^\\circ)$ aralığına indirme. Negatif açı verildiğinde $360^\\circ$'nin katları EKLENİR; işaret yönetimi sorunun kalbi.",
      yontem: [
        "Pozitif büyük açıda $360^\\circ$'nin katlarını çıkar (360'a böl, kalanı al).",
        "Negatif açıda sonuç $[0^\\circ, 360^\\circ)$ aralığına girene dek $360^\\circ$ ekle.",
        "Sonucun $0^\\circ$ ile $360^\\circ$ arasında olduğunu mutlaka kontrol et.",
      ],
      celdiriciler: [
        { hata: "Negatif açıda yeterince $360^\\circ$ eklemeyip negatif bırakmak", uretir: "$-280^\\circ$ gibi aralık dışı değer" },
        { hata: "$-1000^\\circ$ yerine $1000^\\circ$'nin esas ölçüsünü alıp işareti yok saymak", uretir: "$280^\\circ$ (doğru cevabın $360^\\circ$'ye tümleri)" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: { soru: "$-1000^\\circ$'lik açının esas ölçüsü kaç derecedir?", cevap: "$-1000^\\circ + 3 \\cdot 360^\\circ = -1000^\\circ + 1080^\\circ = 80^\\circ$" },
    },
    {
      id: "birim-cember-03-esas-olcu-radyan",
      ad: "Esas ölçü (radyan, $\\frac{k\\pi}{n}$ biçimi)",
      aciklama:
        "$\\frac{k\\pi}{n}$ biçimindeki açıyı $[0, 2\\pi)$ aralığına indirme. $2\\pi$'yi aynı paydayla yazıp payda tam tur aramak işlemi mekanikleştirir.",
      yontem: [
        "$2\\pi$'yi açının paydasıyla yaz: payda $n$ ise $2\\pi = \\frac{2n\\pi}{n}$.",
        "Payı $2n$'ye böl; kalan $k'$ için esas ölçü $\\frac{k'\\pi}{n}$ olur.",
        "Sonucun $[0, 2\\pi)$ aralığında kaldığını kontrol et.",
      ],
      celdiriciler: [
        { hata: "Tam turu $2\\pi$ yerine $\\pi$ almak (mod $\\pi$ hesaplamak)", uretir: "$\\frac{\\pi}{4}$ gibi yarı tur indirgenmiş yanlış değer" },
        { hata: "Bir tur eksik atmak", uretir: "$\\frac{13\\pi}{4}$ gibi $2\\pi$'yi aşan değer" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: { soru: "$\\frac{29\\pi}{4}$ radyanlık açının esas ölçüsü kaç radyandır?", cevap: "$2\\pi = \\frac{8\\pi}{4}$; $29 = 3 \\cdot 8 + 5 \\Rightarrow \\frac{29\\pi}{4} - \\frac{24\\pi}{4} = \\frac{5\\pi}{4}$" },
    },
    {
      id: "birim-cember-04-bolge-isaret",
      ad: "Bölge belirleme ve işaret üçlüsü",
      aciklama:
        "Açının (gerekirse önce esas ölçüsü alınarak) hangi bölgede olduğu ve o bölgede $\\sin$/$\\cos$/$\\tan$ işaretleri. Çoğu zaman esas ölçüyle birleşik gelir.",
      yontem: [
        "Önce esas ölçüyü al; bölge kararı hep $[0^\\circ, 360^\\circ)$ üzerinden verilir.",
        "Bölgeleri sınırlarıyla ezbere bil: I (0–90), II (90–180), III (180–270), IV (270–360).",
        "İşaret kuralı: I'de hepsi $+$, II'de yalnız $\\sin$ $+$, III'te yalnız $\\tan$ (ve $\\cot$) $+$, IV'te yalnız $\\cos$ $+$.",
      ],
      celdiriciler: [
        { hata: "Esas ölçü almadan büyük açının bölgesine bakmak", uretir: "Rastgele yanlış bölge numarası" },
        { hata: "III. bölgede $\\tan$'ı da negatif sanmak ($\\sin$ ve $\\cos$ negatif diye)", uretir: "Üç işareti de $-$ olan yanlış üçlü" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      kombinasyon: ["trigonometrik-fonksiyonlar-ayt"],
      ornek: {
        soru: "$940^\\circ$'lik açı hangi bölgededir; $\\sin$, $\\cos$ ve $\\tan$ işaretleri nedir?",
        cevap: "$940^\\circ - 720^\\circ = 220^\\circ \\Rightarrow$ III. bölge; $\\sin < 0$, $\\cos < 0$, $\\tan > 0$",
      },
    },
    {
      id: "birim-cember-05-nokta-koordinati",
      ad: "Birim çember üzerinde nokta koordinatı",
      aciklama:
        "$\\theta$ açısına karşılık gelen $P$ noktasının koordinatları: $P(\\cos\\theta, \\sin\\theta)$. Sıra ve bölge işareti birlikte sınanır.",
      yontem: [
        "Tanımı yaz: apsis $= \\cos\\theta$, ordinat $= \\sin\\theta$ (sıra asla değişmez).",
        "Açının referans açısını bul, özel açı değerini oku.",
        "Bölgeye göre her koordinatın işaretini ayrı ayrı belirle.",
      ],
      celdiriciler: [
        { hata: "Koordinat sırasını ($\\sin\\theta, \\cos\\theta$) diye ters yazmak", uretir: "$\\left(\\frac{\\sqrt{3}}{2}, -\\frac{1}{2}\\right)$ — bileşenleri yer değiştirmiş nokta" },
        { hata: "II. bölgede kosinüsü pozitif almak", uretir: "$\\left(\\frac{1}{2}, \\frac{\\sqrt{3}}{2}\\right)$ — I. bölge noktası" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      kombinasyon: ["trigonometrik-fonksiyonlar-ayt"],
      ornek: { soru: "Birim çember üzerinde $120^\\circ$'ye karşılık gelen $P$ noktasının koordinatları nedir?", cevap: "$P(\\cos 120^\\circ, \\sin 120^\\circ) = \\left(-\\frac{1}{2}, \\frac{\\sqrt{3}}{2}\\right)$" },
    },
    {
      id: "birim-cember-06-tan-cot-ekseni",
      ad: "Tanjant ve kotanjant eksenlerini okuma",
      aciklama:
        "$x = 1$ doğrusu (tanjant ekseni) ve $y = 1$ doğrusu (kotanjant ekseni) üzerinden değer okuma. Şekilli sorularda hangi eksenin hangisi olduğu sınanır.",
      yontem: [
        "Tanjant ekseni: çembere $(1, 0)$'da teğet dikey doğru; açının bitim kenarının uzantısı bu doğruyu $(1, \\tan\\theta)$'da keser.",
        "Kotanjant ekseni: $(0, 1)$'de teğet yatay doğru; kesim noktası $(\\cot\\theta, 1)$ olur.",
        "Değeri referans açıdan oku, işareti açının bölgesine göre ver.",
      ],
      celdiriciler: [
        { hata: "II. bölgede referans açının işaretini korumak ($\\tan 135^\\circ = +1$ demek)", uretir: "Doğru cevabın işaretçe tersi" },
        { hata: "Tanjant ekseniyle kotanjant eksenini karıştırmak", uretir: "$\\tan\\theta$ yerine $\\cot\\theta$ değeri" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: { soru: "Tanjant ekseni yardımıyla $\\tan 135^\\circ$ kaçtır?", cevap: "$\\tan 135^\\circ = \\tan(180^\\circ - 45^\\circ) = -\\tan 45^\\circ = -1$" },
    },
    {
      id: "birim-cember-07-aci-siralama",
      ad: "Karışık birimli açı karşılaştırma/sıralama",
      aciklama:
        "Biri radyan biri derece verilen açıları sıralatır. Tuzak, '1 radyan' gibi $\\pi$'siz sayının derece sanılması; 1 radyan $\\approx 57{,}3^\\circ$.",
      yontem: [
        "Tüm açıları TEK birime çevir (genelde derece pratik).",
        "$\\pi$'siz radyan için 1 rad $= \\frac{180^\\circ}{\\pi} \\approx 57{,}3^\\circ$ yaklaşımını kullan.",
        "Aynı birimde küçükten büyüğe sırala; istenen sıralama yönüne dikkat et.",
      ],
      celdiriciler: [
        { hata: "1 radyanı $1^\\circ$ sanmak", uretir: "Radyanlı açıyı en küçüğe koyan yanlış sıralama" },
        { hata: "$\\pi \\approx 3{,}14$ yerine $\\pi = 3$ alıp sınırda yanlış karar vermek", uretir: "Yakın açılar ters sıralanmış cevap" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      ornek: {
        soru: "$a = \\frac{\\pi}{4}$ radyan, $b = 1$ radyan, $c = 60^\\circ$ açılarını küçükten büyüğe sıralayınız.",
        cevap: "$\\frac{\\pi}{4} = 45^\\circ$, 1 rad $\\approx 57{,}3^\\circ$, $c = 60^\\circ \\Rightarrow a < b < c$",
      },
    },
  ],
};

export default kb;
