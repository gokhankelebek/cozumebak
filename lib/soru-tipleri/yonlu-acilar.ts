import type { TopicSoruTipleri } from "./types";

// YÖNLÜ AÇILAR VE BİRİM ÇEMBER (11. sınıf · Trigonometri). Derece–radyan
// dönüşümü, esas ölçü (derece ve radyan), negatif açılar, açının bölgesi.
// Arketipler MEB programındaki öğrenme çıktılarından ve okul sınavlarının
// alışılmış soru kalıplarından çıkarıldı (ÖSYM kataloğundan değil).
// Ordered easy→hard. Every örnek is hand-verified.
const kb: TopicSoruTipleri = {
  slug: "yonlu-acilar",
  durum: "taslak",
  tipler: [
    {
      id: "yonlu11-01-derece-radyan",
      ad: "Dereceyi radyana çevirme",
      aciklama:
        "Derece cinsinden bir açı verilir, radyan karşılığı sorulur. $180^\\circ = \\pi$ radyan eşitliği kullanılır; açı $\\frac{\\pi}{180}$ ile çarpılır.",
      yontem: [
        "$180^\\circ = \\pi$ radyan eşitliğini yaz.",
        "Açıyı $\\frac{\\pi}{180}$ ile çarp.",
        "Kesri sadeleştir; $\\pi$'yi sonuçta bırak.",
      ],
      celdiriciler: [
        { hata: "Bir tam turu $\\pi$ saymak ($360^\\circ = \\pi$)", uretir: "$\\frac{5\\pi}{12}$" },
        { hata: "Sonuçta $\\pi$'yi yazmayı unutmak", uretir: "$\\frac{5}{6}$" },
        { hata: "Çarpanı ters kullanmak ($\\frac{180}{\\pi}$ ile çarpmak)", uretir: "$\\frac{27000}{\\pi}$" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "$150^\\circ$ kaç radyandır?",
        cevap: "$150 \\cdot \\frac{\\pi}{180} = \\frac{5\\pi}{6}$ radyan",
      },
    },
    {
      id: "yonlu11-02-radyan-derece",
      ad: "Radyanı dereceye çevirme",
      aciklama:
        "$\\pi$'li bir radyan ölçüsü verilir, derece karşılığı sorulur. En kısa yol $\\pi$ yerine $180^\\circ$ yazmaktır.",
      yontem: [
        "$\\pi$ gördüğün yere $180^\\circ$ yaz.",
        "Çarpma ve bölmeyi yap.",
        "Sonucun birimini derece olarak yaz.",
      ],
      celdiriciler: [
        { hata: "$\\pi$ yerine $360^\\circ$ yazmak", uretir: "$630^\\circ$" },
        { hata: "Paydaya bölmeyi unutmak ($7 \\cdot 180$)", uretir: "$1260^\\circ$" },
        { hata: "$\\pi$'yi $3{,}14$ alıp sonucu derece sanmak", uretir: "yaklaşık $5{,}5^\\circ$" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "$\\frac{7\\pi}{4}$ radyan kaç derecedir?",
        cevap: "$\\frac{7 \\cdot 180^\\circ}{4} = 7 \\cdot 45^\\circ = 315^\\circ$",
      },
    },
    {
      id: "yonlu11-03-esas-olcu-derece",
      ad: "Pozitif açının esas ölçüsü",
      aciklama:
        "$360^\\circ$'den büyük bir açı verilir ve $[0^\\circ, 360^\\circ)$ aralığındaki esas ölçüsü sorulur. Açıdan tam turlar atılır; pratikte açı 360'a bölünür ve kalan alınır.",
      yontem: [
        "Açıyı 360'a böl.",
        "Bölümü değil kalanı al.",
        "Kalanın $0^\\circ$ ile $360^\\circ$ arasında olduğunu kontrol et.",
      ],
      celdiriciler: [
        { hata: "Kalan yerine bölümü (tur sayısını) cevap sanmak", uretir: "2" },
        { hata: "Bir tur eksik atmak ($1000 - 360$)", uretir: "$640^\\circ$" },
        { hata: "Bir tur fazla atmak ($1000 - 1080$)", uretir: "$-80^\\circ$" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "$1000^\\circ$ açısının esas ölçüsü kaç derecedir?",
        cevap: "$1000 = 360 \\cdot 2 + 280 \\Rightarrow$ esas ölçü $280^\\circ$",
      },
    },
    {
      id: "yonlu11-04-negatif-esas-olcu",
      ad: "Negatif açının esas ölçüsü",
      aciklama:
        "Negatif yönlü bir açı verilir. Esas ölçü negatif olamaz; pozitif bir değere ulaşana kadar $360^\\circ$ eklenir.",
      yontem: [
        "Açıya $360^\\circ$ ekle.",
        "Sonuç hâlâ negatifse bir kez daha $360^\\circ$ ekle.",
        "İlk pozitif değer esas ölçüdür; $360^\\circ$'den küçük olduğunu kontrol et.",
      ],
      celdiriciler: [
        { hata: "İşareti atıp pozitif açı gibi çözmek ($500 - 360$)", uretir: "$140^\\circ$" },
        { hata: "Bir tur ekleyip negatif sonuçta durmak", uretir: "$-140^\\circ$" },
        { hata: "Kalan 140'ı 360 yerine 180'den çıkarmak", uretir: "$40^\\circ$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "$-500^\\circ$ açısının esas ölçüsü kaç derecedir?",
        cevap: "$-500 + 360 = -140$, $-140 + 360 = 220 \\Rightarrow$ esas ölçü $220^\\circ$",
      },
    },
    {
      id: "yonlu11-05-esas-olcu-radyan",
      ad: "Radyan cinsinden esas ölçü",
      aciklama:
        "$\\pi$'li büyük bir açı verilir ve $[0, 2\\pi)$ aralığındaki esas ölçüsü sorulur. Atılan tam tur $\\pi$ değil $2\\pi$'dir; bu yüzden pay, paydanın iki katına bölünür.",
      yontem: [
        "$2\\pi$'yi aynı paydayla yaz (payda 4 ise $2\\pi = \\frac{8\\pi}{4}$).",
        "Payı bu sayıya (paydanın 2 katına) böl ve kalanı al.",
        "Kalanı paya yaz; sonucun $2\\pi$'den küçük olduğunu kontrol et.",
      ],
      celdiriciler: [
        { hata: "Payı paydanın kendisine bölmek ($23 = 4 \\cdot 5 + 3$), yani $2\\pi$ yerine $\\pi$ atmak", uretir: "$\\frac{3\\pi}{4}$" },
        { hata: "Bir tur eksik atmak ($\\frac{23\\pi}{4} - \\frac{8\\pi}{4}$)", uretir: "$\\frac{15\\pi}{4}$" },
        { hata: "Bir tur fazla atmak ($\\frac{23\\pi}{4} - \\frac{24\\pi}{4}$)", uretir: "$-\\frac{\\pi}{4}$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "$\\frac{23\\pi}{4}$ açısının esas ölçüsü kaç radyandır?",
        cevap: "$2\\pi = \\frac{8\\pi}{4}$; $23 = 8 \\cdot 2 + 7 \\Rightarrow \\frac{23\\pi}{4} - \\frac{16\\pi}{4} = \\frac{7\\pi}{4}$",
      },
    },
    {
      id: "yonlu11-06-bolge",
      ad: "Açının hangi bölgede olduğunu bulma",
      aciklama:
        "Büyük ya da negatif bir açı verilir ve standart konumda bitim kenarının hangi bölgeye düştüğü sorulur. Önce esas ölçü bulunur, sonra $90^\\circ$'lik aralıklara bakılır.",
      yontem: [
        "Açının esas ölçüsünü bul.",
        "$0^\\circ$–$90^\\circ$ I., $90^\\circ$–$180^\\circ$ II., $180^\\circ$–$270^\\circ$ III., $270^\\circ$–$360^\\circ$ IV. bölgedir.",
        "Esas ölçü $0^\\circ$, $90^\\circ$, $180^\\circ$ ya da $270^\\circ$ ise açı bir eksen üzerindedir, hiçbir bölgede değildir.",
      ],
      celdiriciler: [
        { hata: "Negatif işareti atıp $1130^\\circ$'nin bölgesini bulmak (esas ölçü $50^\\circ$)", uretir: "I. bölge" },
        { hata: "$270^\\circ$–$360^\\circ$ aralığını III. bölge saymak", uretir: "III. bölge" },
        { hata: "Bölgeleri saat yönünde numaralandırmak", uretir: "I. bölge" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "$-1130^\\circ$ açısının bitim kenarı hangi bölgededir?",
        cevap: "$-1130 + 4 \\cdot 360 = -1130 + 1440 = 310^\\circ$; $270^\\circ < 310^\\circ < 360^\\circ \\Rightarrow$ IV. bölge",
      },
    },
  ],
};

export default kb;
