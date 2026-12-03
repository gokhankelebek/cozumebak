import type { TopicSoruTipleri } from "./types";

// TOPLAM-FARK VE İKİ KAT AÇI FORMÜLLERİ (11. sınıf · Trigonometri). Sinüs,
// kosinüs ve tanjantta toplam–fark, formülü tersten tanıma, iki kat açı.
// Arketipler MEB programındaki öğrenme çıktılarından ve okul sınavlarının
// alışılmış soru kalıplarından çıkarıldı (ÖSYM kataloğundan değil).
// Ordered easy→hard. Every örnek is hand-verified.
const kb: TopicSoruTipleri = {
  slug: "toplam-fark-formulleri",
  durum: "taslak",
  tipler: [
    {
      id: "toplamfark11-01-sinus-deger",
      ad: "Sinüs toplam formülüyle değer bulma",
      aciklama:
        "$\\sin 75^\\circ$, $\\sin 15^\\circ$, $\\sin 105^\\circ$ gibi tabloda olmayan bir değer sorulur. Açı iki özel açının toplamı ya da farkı olarak yazılır: $\\sin(a \\pm b) = \\sin a \\cdot \\cos b \\pm \\cos a \\cdot \\sin b$.",
      yontem: [
        "Açıyı iki özel açının toplamı ya da farkı olarak yaz ($75^\\circ = 45^\\circ + 30^\\circ$).",
        "$\\sin(a + b) = \\sin a \\cdot \\cos b + \\cos a \\cdot \\sin b$ formülünü aç.",
        "Özel açıların değerlerini yerine koy.",
        "Çarpımları yap ve tek kesirde topla.",
      ],
      celdiriciler: [
        { hata: "$\\sin(a + b) = \\sin a + \\sin b$ sanmak", uretir: "$\\frac{\\sqrt{2} + 1}{2}$" },
        { hata: "Ortadaki işareti eksi almak", uretir: "$\\frac{\\sqrt{6} - \\sqrt{2}}{4}$" },
        { hata: "Çarpımlarda paydaları çarpmayı unutmak (payda 2 kalır)", uretir: "$\\frac{\\sqrt{6} + \\sqrt{2}}{2}$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "$\\sin 75^\\circ$ kaçtır?",
        cevap: "$\\sin(45^\\circ + 30^\\circ) = \\left(\\frac{\\sqrt{2}}{2}\\right)\\left(\\frac{\\sqrt{3}}{2}\\right) + \\left(\\frac{\\sqrt{2}}{2}\\right)\\left(\\frac{1}{2}\\right) = \\frac{\\sqrt{6}}{4} + \\frac{\\sqrt{2}}{4} = \\frac{\\sqrt{6} + \\sqrt{2}}{4}$",
      },
    },
    {
      id: "toplamfark11-02-kosinus-deger",
      ad: "Kosinüs toplam formülüyle değer bulma",
      aciklama:
        "$\\cos 105^\\circ$, $\\cos 75^\\circ$, $\\cos 15^\\circ$ gibi bir değer sorulur. Kosinüste işaret ters döner: $\\cos(a + b) = \\cos a \\cdot \\cos b - \\sin a \\cdot \\sin b$, $\\cos(a - b) = \\cos a \\cdot \\cos b + \\sin a \\cdot \\sin b$.",
      yontem: [
        "Açıyı iki özel açının toplamı ya da farkı olarak yaz ($105^\\circ = 60^\\circ + 45^\\circ$).",
        "Kosinüs formülünü aç; toplamda aradaki işaret eksidir.",
        "Değerleri yerine koy ve çarp.",
        "Sonucun işaretini bölgeyle kontrol et ($105^\\circ$ II. bölgededir, kosinüs negatif çıkmalıdır).",
      ],
      celdiriciler: [
        { hata: "Toplam formülünde aradaki işareti artı almak", uretir: "$\\frac{\\sqrt{2} + \\sqrt{6}}{4}$" },
        { hata: "$\\cos(a + b) = \\cos a + \\cos b$ sanmak", uretir: "$\\frac{1 + \\sqrt{2}}{2}$" },
        { hata: "Çıkarmanın sırasını ters yazmak", uretir: "$\\frac{\\sqrt{6} - \\sqrt{2}}{4}$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "$\\cos 105^\\circ$ kaçtır?",
        cevap: "$\\cos(60^\\circ + 45^\\circ) = \\left(\\frac{1}{2}\\right)\\left(\\frac{\\sqrt{2}}{2}\\right) - \\left(\\frac{\\sqrt{3}}{2}\\right)\\left(\\frac{\\sqrt{2}}{2}\\right) = \\frac{\\sqrt{2}}{4} - \\frac{\\sqrt{6}}{4} = \\frac{\\sqrt{2} - \\sqrt{6}}{4}$",
      },
    },
    {
      id: "toplamfark11-03-tersten-tanima",
      ad: "Formülü tersten tanıma",
      aciklama:
        "$\\sin a \\cdot \\cos b + \\cos a \\cdot \\sin b$ ya da $\\cos a \\cdot \\cos b - \\sin a \\cdot \\sin b$ kalıbında, açıları özel olmayan bir ifade verilir. İfade açılmış bir toplam–fark formülüdür; tek bir trigonometrik değere toplanır.",
      yontem: [
        "İfadenin hangi formülün açılımı olduğunu belirle: $\\sin \\cdot \\cos$ çiftleri sinüs, $\\cos \\cdot \\cos$ ve $\\sin \\cdot \\sin$ çiftleri kosinüs formülüdür.",
        "Aradaki işarete bak: sinüste işaret aynı kalır, kosinüste ters döner.",
        "İfadeyi tek açı olarak yaz ve değerini bul.",
      ],
      celdiriciler: [
        { hata: "İfadeyi kosinüs formülü sanmak", uretir: "$\\frac{1}{2}$" },
        { hata: "Açıları toplamak yerine çıkarmak", uretir: "$\\sin 20^\\circ$" },
        { hata: "Kosinüsün fark formülü sanmak ($\\cos(40^\\circ - 20^\\circ)$)", uretir: "$\\cos 20^\\circ$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "$\\sin 20^\\circ \\cdot \\cos 40^\\circ + \\cos 20^\\circ \\cdot \\sin 40^\\circ$ ifadesinin değeri kaçtır?",
        cevap: "$\\sin(20^\\circ + 40^\\circ) = \\sin 60^\\circ = \\frac{\\sqrt{3}}{2}$",
      },
    },
    {
      id: "toplamfark11-04-tanjant",
      ad: "Tanjant toplam–fark formülü",
      aciklama:
        "$\\tan a$ ve $\\tan b$ verilir; $\\tan(a + b)$ ya da $\\tan(a - b)$ sorulur. $\\tan(a + b) = \\frac{\\tan a + \\tan b}{1 - \\tan a \\cdot \\tan b}$. Paydadaki işaret paydakinin tersidir.",
      yontem: [
        "Formülü yaz: toplamda pay artı, payda eksi; farkta pay eksi, payda artı.",
        "Değerleri yerine koy.",
        "Payı ve paydayı ayrı ayrı hesapla.",
        "Bölmeyi yap; payda 0 çıkıyorsa tanjant tanımsızdır.",
      ],
      celdiriciler: [
        { hata: "Paydada işareti artı almak ($1 + 6$)", uretir: "$\\frac{5}{7}$" },
        { hata: "$\\tan(a + b) = \\tan a + \\tan b$ sanmak", uretir: "5" },
        { hata: "Paydayı $1 - (\\tan a + \\tan b)$ yazmak", uretir: "$-\\frac{5}{4}$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "$\\tan a = 2$ ve $\\tan b = 3$ ise $\\tan(a + b)$ kaçtır?",
        cevap: "$\\frac{2 + 3}{1 - 2 \\cdot 3} = \\frac{5}{-5} = -1$",
      },
    },
    {
      id: "toplamfark11-05-sin-2a",
      ad: "$\\sin 2a$ hesaplama",
      aciklama:
        "$\\sin a$ ya da $\\cos a$ ile açının bölgesi verilir; $\\sin 2a$ sorulur. $\\sin 2a = 2 \\cdot \\sin a \\cdot \\cos a$ olduğundan önce eksik oran, işaretiyle birlikte bulunur.",
      yontem: [
        "Temel özdeşlikle eksik oranı bul.",
        "Bölgeye göre işaretini seç.",
        "$\\sin 2a = 2 \\cdot \\sin a \\cdot \\cos a$ formülünde yerine koy.",
      ],
      celdiriciler: [
        { hata: "II. bölgede kosinüsü pozitif almak", uretir: "$\\frac{120}{169}$" },
        { hata: "$\\sin 2a = 2 \\cdot \\sin a$ sanmak", uretir: "$\\frac{10}{13}$" },
        { hata: "Baştaki 2 çarpanını unutmak", uretir: "$-\\frac{60}{169}$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "$a$ açısı II. bölgededir ve $\\sin a = \\frac{5}{13}$'tür. $\\sin 2a$ kaçtır?",
        cevap: "$\\cos^2 a = 1 - \\frac{25}{169} = \\frac{144}{169}$; II. bölgede $\\cos a = -\\frac{12}{13}$. $\\sin 2a = 2 \\cdot \\left(\\frac{5}{13}\\right) \\cdot \\left(-\\frac{12}{13}\\right) = -\\frac{120}{169}$",
      },
    },
    {
      id: "toplamfark11-06-cos-2a",
      ad: "$\\cos 2a$ hesaplama",
      aciklama:
        "Yalnız $\\sin a$ ya da yalnız $\\cos a$ verilir; $\\cos 2a$ sorulur. $\\cos 2a$'nın üç biçiminden verilen orana uygun olanı seçilir: yalnız sinüs varsa $1 - 2 \\cdot \\sin^2 a$, yalnız kosinüs varsa $2 \\cdot \\cos^2 a - 1$. Bu yolda bölge bilgisine gerek kalmaz.",
      yontem: [
        "Hangi oranın verildiğine bak.",
        "$\\sin a$ verildiyse $\\cos 2a = 1 - 2 \\cdot \\sin^2 a$, $\\cos a$ verildiyse $\\cos 2a = 2 \\cdot \\cos^2 a - 1$ yaz.",
        "Kareyi al, 2 ile çarp, işlemi tamamla.",
      ],
      celdiriciler: [
        { hata: "İki biçimi karıştırmak ($2 \\cdot \\sin^2 a - 1$)", uretir: "$-\\frac{7}{8}$" },
        { hata: "2 çarpanını unutmak ($1 - \\sin^2 a$)", uretir: "$\\frac{15}{16}$" },
        { hata: "$\\cos 2a = 2 \\cdot \\cos a$ sanıp önce $\\cos a$'yı bulmak", uretir: "$\\frac{\\sqrt{15}}{2}$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "$\\sin a = \\frac{1}{4}$ ise $\\cos 2a$ kaçtır?",
        cevap: "$\\cos 2a = 1 - 2 \\cdot \\sin^2 a = 1 - 2 \\cdot \\left(\\frac{1}{16}\\right) = 1 - \\frac{1}{8} = \\frac{7}{8}$",
      },
    },
    {
      id: "toplamfark11-07-iki-aci",
      ad: "İki açının oranlarından $\\sin(a + b)$ ya da $\\cos(a + b)$",
      aciklama:
        "İki farklı açının birer oranı ve bölgeleri verilir; toplamlarının sinüsü ya da kosinüsü sorulur. Dört değer de ($\\sin a$, $\\cos a$, $\\sin b$, $\\cos b$) gerektiği için önce eksik iki oran bulunur.",
      yontem: [
        "Her açı için eksik oranı temel özdeşlikle bul.",
        "Bölgelere göre işaretleri seç.",
        "İstenen toplam–fark formülünü yaz.",
        "Dört değeri yerine koy, paydaları eşitleyip sonucu bul.",
      ],
      celdiriciler: [
        { hata: "$\\sin(a + b) = \\sin a + \\sin b$ sanmak", uretir: "$\\frac{99}{65}$ (1'den büyük, sinüs olamaz)" },
        { hata: "Aradaki işareti eksi almak", uretir: "$-\\frac{33}{65}$" },
        { hata: "Sinüs yerine kosinüs formülünü kullanmak", uretir: "$-\\frac{16}{65}$" },
      ],
      zorluk: "Zor",
      sikCikar: true,
      ornek: {
        soru: "$a$ ve $b$ dar açılardır. $\\sin a = \\frac{3}{5}$ ve $\\cos b = \\frac{5}{13}$ ise $\\sin(a + b)$ kaçtır?",
        cevap: "$\\cos a = \\frac{4}{5}$, $\\sin b = \\frac{12}{13}$. $\\sin(a + b) = \\left(\\frac{3}{5}\\right)\\left(\\frac{5}{13}\\right) + \\left(\\frac{4}{5}\\right)\\left(\\frac{12}{13}\\right) = \\frac{15}{65} + \\frac{48}{65} = \\frac{63}{65}$",
      },
    },
  ],
};

export default kb;
