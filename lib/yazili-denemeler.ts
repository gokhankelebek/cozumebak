// ─────────────────────────────────────────────────────────────────────────────
// çözümebak — YAZILI SINAVLAR: yazdırılabilir deneme sınavları
//
// Her sınıf sayfası için tam bir yazılı kâğıdı düzeninde denemeler: 8 açık uçlu
// soru, 100 puan, ardından çözümlü cevap anahtarı. Web sayfası
// /yazili-sinavlar/<slug>/deneme-<no>, PDF'i /yazili/<slug>-deneme-<no>.pdf
// (scripts/make-exam-pdfs.mjs üretir; içerik değişince yeniden çalıştır).
// Sorular özgündür; matematik $...$ içinde LaTeX ile yazılır.
// ─────────────────────────────────────────────────────────────────────────────

export interface DenemeSoru {
  puan: number;
  konu: string;
  soru: string;
  cozum: string[];
  cevap: string;
}

export interface Deneme {
  no: number;
  /** Önerilen süre, dakika. */
  sure: number;
  sorular: DenemeSoru[];
}

export const DENEMELER: Record<string, Deneme[]> = {
  "9-sinif-matematik-2-yazili": [
    {
      no: 1,
      sure: 40,
      sorular: [
        {
          puan: 12,
          konu: "Üslü ifadeler",
          soru: "$\\dfrac{3^{-2} \\cdot 9^2}{27}$ işleminin sonucunu bulunuz.",
          cozum: [
            "Tabanları 3'e çevir: $9^2 = (3^2)^2 = 3^4$ ve $27 = 3^3$.",
            "$\\dfrac{3^{-2} \\cdot 3^4}{3^3} = \\dfrac{3^2}{3^3} = 3^{-1}$.",
            "$3^{-1} = \\dfrac{1}{3}$.",
          ],
          cevap: "$\\dfrac{1}{3}$",
        },
        {
          puan: 12,
          konu: "Köklü ifadeler",
          soru: "$\\sqrt{50} + \\sqrt{18} - \\sqrt{32}$ işleminin sonucunu en sade biçimde yazınız.",
          cozum: [
            "$\\sqrt{50} = 5\\sqrt{2}$, $\\sqrt{18} = 3\\sqrt{2}$, $\\sqrt{32} = 4\\sqrt{2}$.",
            "$5\\sqrt{2} + 3\\sqrt{2} - 4\\sqrt{2} = 4\\sqrt{2}$.",
          ],
          cevap: "$4\\sqrt{2}$",
        },
        {
          puan: 12,
          konu: "Paydayı rasyonel yapma",
          soru: "$\\dfrac{4}{\\sqrt{7} + \\sqrt{3}}$ ifadesinin paydasını rasyonel yapınız.",
          cozum: [
            "Pay ve paydayı eşlenik olan $\\sqrt{7} - \\sqrt{3}$ ile çarp.",
            "Payda: $(\\sqrt{7} + \\sqrt{3})(\\sqrt{7} - \\sqrt{3}) = 7 - 3 = 4$.",
            "$\\dfrac{4(\\sqrt{7} - \\sqrt{3})}{4} = \\sqrt{7} - \\sqrt{3}$.",
          ],
          cevap: "$\\sqrt{7} - \\sqrt{3}$",
        },
        {
          puan: 12,
          konu: "Gerçek sayılar ve aralıklar",
          soru: "$-3 \\le 2x - 1 < 7$ eşitsizliğinin çözüm kümesini aralık olarak yazınız ve bu aralıktaki tam sayıların toplamını bulunuz.",
          cozum: [
            "Her tarafa 1 ekle: $-2 \\le 2x < 8$.",
            "Her tarafı 2'ye böl: $-1 \\le x < 4$. Çözüm kümesi $[-1, 4)$ aralığıdır.",
            "Aralıktaki tam sayılar $-1, 0, 1, 2, 3$'tür; toplamları 5'tir.",
          ],
          cevap: "$[-1, 4)$; tam sayıların toplamı 5",
        },
        {
          puan: 13,
          konu: "Doğrusal fonksiyonlar",
          soru: "Bir depoda 600 litre su vardır ve depodan her dakika 25 litre su boşalmaktadır. a) Depo boşalana kadar geçen $t$ dakika için kalan su miktarını veren $f$ fonksiyonunun kuralını yazınız. b) 8 dakika sonra depoda kaç litre su kalır? c) Depo kaç dakikada tamamen boşalır?",
          cozum: [
            "Başlangıç değeri 600, her dakikadaki değişim $-25$'tir: $f(t) = 600 - 25t$.",
            "b) $f(8) = 600 - 25 \\cdot 8 = 400$.",
            "c) $600 - 25t = 0 \\Rightarrow t = 24$.",
            "Model $0 \\le t \\le 24$ aralığında geçerlidir. Eğim $-25$'tir: depodaki su her dakika 25 litre azalır.",
          ],
          cevap: "a) $f(t) = 600 - 25t$ ($0 \\le t \\le 24$) · b) 400 litre · c) 24 dakika",
        },
        {
          puan: 13,
          konu: "Doğrusal fonksiyonlar",
          soru: "$f$ doğrusal bir fonksiyondur. $f(2) = 1$ ve $f(5) = 10$ olduğuna göre $f$ fonksiyonunun kuralını yazınız ve $f(x) = 25$ eşitliğini sağlayan $x$ değerini bulunuz.",
          cozum: [
            "Eğim: $\\dfrac{10 - 1}{5 - 2} = 3$.",
            "$f(x) = 3x + b$; $f(2) = 1 \\Rightarrow 6 + b = 1 \\Rightarrow b = -5$. Kural: $f(x) = 3x - 5$.",
            "$3x - 5 = 25 \\Rightarrow x = 10$.",
          ],
          cevap: "$f(x) = 3x - 5$ ve $x = 10$",
        },
        {
          puan: 13,
          konu: "Mutlak değer fonksiyonları",
          soru: "$f(x) = |x + 2| - 3$ fonksiyonunun a) grafiğinin tepe noktasını, b) $x$ eksenini kestiği noktaları, c) $y$ eksenini kestiği noktayı bulunuz.",
          cozum: [
            "$y = |x|$ grafiği 2 birim sola ve 3 birim aşağı ötelenmiştir; tepe noktası $(-2, -3)$'tür.",
            "b) $|x + 2| - 3 = 0 \\Rightarrow |x + 2| = 3 \\Rightarrow x = 1$ veya $x = -5$. Noktalar $(1, 0)$ ve $(-5, 0)$.",
            "c) $f(0) = |2| - 3 = -1$. Nokta $(0, -1)$.",
          ],
          cevap: "a) $(-2, -3)$ · b) $(-5, 0)$ ve $(1, 0)$ · c) $(0, -1)$",
        },
        {
          puan: 13,
          konu: "Eşitsizlik problemleri",
          soru: "Bir otoparkta ilk saat için 40 TL, sonraki her saat için 15 TL ücret alınmaktadır. Aracını bu otoparka bırakan ve en fazla 130 TL ödemek isteyen bir sürücü, aracını en çok kaç saat bırakabilir? Eşitsizliği kurarak çözünüz.",
          cozum: [
            "Araç $x$ saat kalsın ($x \\ge 1$). Ücret $40 + 15(x - 1)$'dir.",
            "$40 + 15(x - 1) \\le 130 \\Rightarrow 15(x - 1) \\le 90 \\Rightarrow x - 1 \\le 6$.",
            "$x \\le 7$. Kontrol: $40 + 15 \\cdot 6 = 130$ ✓.",
          ],
          cevap: "En çok 7 saat",
        },
      ],
    },
    {
      no: 2,
      sure: 40,
      sorular: [
        {
          puan: 12,
          konu: "Üslü ifadeler",
          soru: "$\\left(\\dfrac{2}{3}\\right)^{-2} \\cdot \\left(\\dfrac{3}{2}\\right)^{-3}$ işleminin sonucunu bulunuz.",
          cozum: [
            "Negatif üs kesri ters çevirir: $\\left(\\dfrac{2}{3}\\right)^{-2} = \\left(\\dfrac{3}{2}\\right)^{2}$ ve $\\left(\\dfrac{3}{2}\\right)^{-3} = \\left(\\dfrac{2}{3}\\right)^{3}$.",
            "$\\dfrac{9}{4} \\cdot \\dfrac{8}{27} = \\dfrac{72}{108}$.",
            "Sadeleştir: $\\dfrac{72}{108} = \\dfrac{2}{3}$.",
          ],
          cevap: "$\\dfrac{2}{3}$",
        },
        {
          puan: 12,
          konu: "Köklü ifadeler",
          soru: "$2\\sqrt{75} - 3\\sqrt{12} + \\sqrt{27}$ işleminin sonucunu en sade biçimde yazınız.",
          cozum: [
            "$\\sqrt{75} = 5\\sqrt{3}$, $\\sqrt{12} = 2\\sqrt{3}$, $\\sqrt{27} = 3\\sqrt{3}$.",
            "$2 \\cdot 5\\sqrt{3} - 3 \\cdot 2\\sqrt{3} + 3\\sqrt{3} = 10\\sqrt{3} - 6\\sqrt{3} + 3\\sqrt{3}$.",
            "Sonuç $7\\sqrt{3}$.",
          ],
          cevap: "$7\\sqrt{3}$",
        },
        {
          puan: 12,
          konu: "Köklü ifadeler ve mutlak değer",
          soru: "$\\sqrt{(\\sqrt{5} - 3)^2} + \\sqrt{5}$ işleminin sonucunu bulunuz.",
          cozum: [
            "$\\sqrt{a^2} = |a|$ olduğundan $\\sqrt{(\\sqrt{5} - 3)^2} = |\\sqrt{5} - 3|$.",
            "$\\sqrt{5} < 3$ olduğu için $\\sqrt{5} - 3$ negatiftir: $|\\sqrt{5} - 3| = 3 - \\sqrt{5}$.",
            "$3 - \\sqrt{5} + \\sqrt{5} = 3$.",
          ],
          cevap: "$3$",
        },
        {
          puan: 12,
          konu: "Gerçek sayılar ve aralıklar",
          soru: "$A = (-\\infty, 3]$ ve $B = (-1, 6)$ aralıkları veriliyor. $A \\cap B$, $A \\cup B$ ve $A \\setminus B$ kümelerini aralık olarak yazınız.",
          cozum: [
            "İki aralığı aynı sayı doğrusunda göster.",
            "Ortak kısım $-1$'den (hariç) 3'e (dahil) kadardır: $A \\cap B = (-1, 3]$.",
            "Birleşim soldan sınırsız, sağda 6'ya (hariç) kadardır: $A \\cup B = (-\\infty, 6)$.",
            "$A$'da olup $B$'de olmayanlar $-1$ ve solundakilerdir: $A \\setminus B = (-\\infty, -1]$.",
          ],
          cevap: "$A \\cap B = (-1, 3]$, $A \\cup B = (-\\infty, 6)$, $A \\setminus B = (-\\infty, -1]$",
        },
        {
          puan: 13,
          konu: "Doğrusal fonksiyonlar",
          soru: "Doğrusal bir $f$ fonksiyonu için $f(0) = 5$, $f(2) = 11$, $f(4) = 17$ ve $f(6) = 23$ değerleri veriliyor. a) $f$ fonksiyonunun kuralını yazınız. b) $f(15)$ değerini bulunuz. c) $f(x) = 65$ eşitliğini sağlayan $x$ değerini bulunuz.",
          cozum: [
            "$x$ 2 arttığında $f(x)$ 6 artıyor; eğim $\\dfrac{6}{2} = 3$'tür.",
            "$f(0) = 5$ olduğundan kural $f(x) = 3x + 5$'tir.",
            "b) $f(15) = 45 + 5 = 50$.",
            "c) $3x + 5 = 65 \\Rightarrow x = 20$.",
          ],
          cevap: "a) $f(x) = 3x + 5$ · b) 50 · c) $x = 20$",
        },
        {
          puan: 13,
          konu: "Denklem problemleri",
          soru: "Bir sınıftaki öğrenciler sıralara ikişer ikişer oturursa 6 öğrenci ayakta kalıyor; üçer üçer oturursa 2 sıra boş kalıyor ve diğer sıraların her birinde tam 3 öğrenci oturuyor. Sınıftaki sıra sayısını ve öğrenci sayısını bulunuz.",
          cozum: [
            "Sıra sayısı $s$ olsun. İkişer oturulunca öğrenci sayısı $2s + 6$'dır.",
            "Üçer oturulunca $s - 2$ sıra dolar; öğrenci sayısı $3(s - 2)$'dir.",
            "$2s + 6 = 3(s - 2) \\Rightarrow 2s + 6 = 3s - 6 \\Rightarrow s = 12$.",
            "Öğrenci sayısı $2 \\cdot 12 + 6 = 30$. Kontrol: $3 \\cdot 10 = 30$ ✓.",
          ],
          cevap: "12 sıra, 30 öğrenci",
        },
        {
          puan: 13,
          konu: "Mutlak değer fonksiyonları",
          soru: "$f(x) = |x - 4| - 1$ fonksiyonu için a) grafiğin tepe noktasını yazınız. b) $f(1) + f(6)$ toplamını bulunuz. c) $f(x) = 2$ eşitliğini sağlayan $x$ değerlerini bulunuz.",
          cozum: [
            "$y = |x|$ grafiği 4 birim sağa ve 1 birim aşağı ötelenmiştir; tepe noktası $(4, -1)$'dir.",
            "b) $f(1) = |-3| - 1 = 2$ ve $f(6) = |2| - 1 = 1$; toplam 3.",
            "c) $|x - 4| - 1 = 2 \\Rightarrow |x - 4| = 3 \\Rightarrow x = 7$ veya $x = 1$.",
          ],
          cevap: "a) $(4, -1)$ · b) 3 · c) $x = 1$ veya $x = 7$",
        },
        {
          puan: 13,
          konu: "Eşitsizlik problemleri",
          soru: "Bir kargo firması 5 kilograma kadar olan paketler için 60 TL, 5 kilogramı aşan her kilogram için ayrıca 12 TL almaktadır. Ağırlığı tam sayı olan bir paket için en fazla 150 TL ödemek isteyen biri, en çok kaç kilogramlık paket gönderebilir?",
          cozum: [
            "Paket $x$ kilogram olsun ($x > 5$). Ücret $60 + 12(x - 5)$'tir.",
            "$60 + 12(x - 5) \\le 150 \\Rightarrow 12(x - 5) \\le 90 \\Rightarrow x - 5 \\le 7{,}5$.",
            "$x \\le 12{,}5$; ağırlık tam sayı olduğundan en çok 12'dir.",
            "Kontrol: $60 + 12 \\cdot 7 = 144 \\le 150$ ✓, 13 kg için $60 + 12 \\cdot 8 = 156 > 150$ ✗.",
          ],
          cevap: "En çok 12 kilogram",
        },
      ],
    },
  ],
  "10-sinif-matematik-2-yazili": [
    {
      no: 1,
      sure: 40,
      sorular: [
        {
          puan: 12,
          konu: "Dik üçgende trigonometrik oranlar",
          soru: "$\\alpha$ bir dar açı ve $\\tan \\alpha = \\dfrac{5}{12}$ olduğuna göre $\\sin \\alpha + \\cos \\alpha$ toplamını bulunuz.",
          cozum: [
            "Karşı kenarı 5, komşu kenarı 12 olan bir dik üçgen çiz. Hipotenüs $\\sqrt{25 + 144} = 13$'tür.",
            "$\\sin \\alpha = \\dfrac{5}{13}$ ve $\\cos \\alpha = \\dfrac{12}{13}$.",
            "$\\dfrac{5}{13} + \\dfrac{12}{13} = \\dfrac{17}{13}$.",
          ],
          cevap: "$\\dfrac{17}{13}$",
        },
        {
          puan: 12,
          konu: "Üçgende alan",
          soru: "$ABC$ üçgeninde $|AB| = 6$ cm, $|AC| = 10$ cm ve $m(\\widehat{A}) = 60^\\circ$'dir. Üçgenin alanını bulunuz.",
          cozum: [
            "Alan $= \\dfrac{1}{2} \\cdot |AB| \\cdot |AC| \\cdot \\sin A$.",
            "Alan $= \\dfrac{1}{2} \\cdot 6 \\cdot 10 \\cdot \\sin 60^\\circ = 30 \\cdot \\dfrac{\\sqrt{3}}{2}$.",
            "Alan $= 15\\sqrt{3}$.",
          ],
          cevap: "$15\\sqrt{3}$ cm²",
        },
        {
          puan: 12,
          konu: "Kosinüs teoremi",
          soru: "Bir üçgenin iki kenarı 7 cm ve 8 cm, bu kenarlar arasındaki açı $120^\\circ$'dir. Üçüncü kenarın uzunluğunu bulunuz.",
          cozum: [
            "$c^2 = a^2 + b^2 - 2ab \\cdot \\cos C$.",
            "$c^2 = 49 + 64 - 2 \\cdot 7 \\cdot 8 \\cdot \\cos 120^\\circ$ ve $\\cos 120^\\circ = -\\dfrac{1}{2}$.",
            "$c^2 = 113 + 56 = 169$.",
            "$c = 13$.",
          ],
          cevap: "13 cm",
        },
        {
          puan: 12,
          konu: "Kenarortay ve ağırlık merkezi",
          soru: "Dik kenarları 6 cm ve 8 cm olan bir dik üçgende a) hipotenüse ait kenarortayın uzunluğunu, b) ağırlık merkezinin dik açının köşesine uzaklığını bulunuz.",
          cozum: [
            "Hipotenüs $\\sqrt{36 + 64} = 10$ cm'dir.",
            "Dik üçgende hipotenüse ait kenarortay hipotenüsün yarısıdır: $\\dfrac{10}{2} = 5$ cm.",
            "Ağırlık merkezi kenarortayı köşeden itibaren $2 : 1$ oranında böler; köşeye uzaklık kenarortayın $\\dfrac{2}{3}$'üdür.",
            "$\\dfrac{2}{3} \\cdot 5 = \\dfrac{10}{3}$ cm.",
          ],
          cevap: "a) 5 cm · b) $\\dfrac{10}{3}$ cm",
        },
        {
          puan: 13,
          konu: "Asal çarpanlar ve bölen sayısı",
          soru: "180 sayısının a) pozitif bölenlerinin sayısını, b) pozitif tek bölenlerinin sayısını, c) pozitif çift bölenlerinin sayısını bulunuz.",
          cozum: [
            "$180 = 2^2 \\cdot 3^2 \\cdot 5$.",
            "a) $(2 + 1)(2 + 1)(1 + 1) = 18$.",
            "b) Tek bölenlerde 2 çarpanı bulunmaz; $3^2 \\cdot 5$'in bölenleri sayılır: $(2 + 1)(1 + 1) = 6$.",
            "c) Çift bölenler $18 - 6 = 12$ tanedir.",
          ],
          cevap: "a) 18 · b) 6 · c) 12",
        },
        {
          puan: 13,
          konu: "EBOB–EKOK problemleri",
          soru: "Bir okulda iki zil sırasıyla 12 dakikada ve 18 dakikada bir çalmaktadır. İki zil saat 08.00'de birlikte çaldığına göre a) ilk kez yeniden saat kaçta birlikte çalarlar? b) 08.00'den sonra 12.00'ye kadar kaç kez birlikte çalarlar?",
          cozum: [
            "Birlikte çalma aralığı ortak kattır; en küçüğü aranır: $\\text{EKOK}(12, 18)$.",
            "$12 = 2^2 \\cdot 3$ ve $18 = 2 \\cdot 3^2 \\Rightarrow \\text{EKOK} = 2^2 \\cdot 3^2 = 36$ dakika. İlk birlikte çalma 08.36'dadır.",
            "08.00 ile 12.00 arası 240 dakikadır. $240 \\div 36 = 6$ tam, kalan 24.",
            "Birlikte çalma saatleri 08.36, 09.12, 09.48, 10.24, 11.00 ve 11.36'dır: 6 kez.",
          ],
          cevap: "a) 08.36 · b) 6 kez",
        },
        {
          puan: 13,
          konu: "Bölünebilme kuralları",
          soru: "Beş basamaklı $2a53b$ sayısı 12 ile tam bölünüyor. Bu koşulu sağlayan kaç farklı $(a, b)$ rakam ikilisi vardır?",
          cozum: [
            "12 ile bölünme için sayı hem 4'e hem 3'e bölünmelidir.",
            "4'e bölünme: son iki basamak $3b$, 4'ün katı olmalı. 32 ve 36 uygundur: $b = 2$ veya $b = 6$.",
            "3'e bölünme: rakamlar toplamı $2 + a + 5 + 3 + b = 10 + a + b$, 3'ün katı olmalı.",
            "$b = 2$ için $12 + a$: $a \\in \\{0, 3, 6, 9\\}$. $b = 6$ için $16 + a$: $a \\in \\{2, 5, 8\\}$. Toplam $4 + 3 = 7$ ikili.",
          ],
          cevap: "7",
        },
        {
          puan: 13,
          konu: "Karesel fonksiyonlar",
          soru: "$f(x) = -x^2 + 4x + 5$ fonksiyonunun a) tepe noktasını, b) $x$ eksenini kestiği noktaları, c) en büyük değerini bulunuz.",
          cozum: [
            "$-x^2 + 4x + 5 = -(x^2 - 4x) + 5 = -(x - 2)^2 + 4 + 5 = -(x - 2)^2 + 9$.",
            "a) Tepe noktası $(2, 9)$'dur.",
            "b) $-(x - 2)^2 + 9 = 0 \\Rightarrow (x - 2)^2 = 9 \\Rightarrow x = 5$ veya $x = -1$. Noktalar $(-1, 0)$ ve $(5, 0)$.",
            "c) Baş katsayı negatif olduğundan kollar aşağı bakar; en büyük değer 9'dur.",
          ],
          cevap: "a) $(2, 9)$ · b) $(-1, 0)$ ve $(5, 0)$ · c) 9",
        },
      ],
    },
    {
      no: 2,
      sure: 40,
      sorular: [
        {
          puan: 12,
          konu: "Dik üçgende trigonometrik oranlar",
          soru: "$ABC$ üçgeninde $m(\\widehat{B}) = 90^\\circ$, $|AB| = 8$ cm ve $|BC| = 15$ cm'dir. $\\sin A + \\cos C$ toplamını bulunuz.",
          cozum: [
            "Hipotenüs $|AC| = \\sqrt{64 + 225} = 17$ cm'dir.",
            "$\\sin A = \\dfrac{\\text{karşı}}{\\text{hipotenüs}} = \\dfrac{|BC|}{|AC|} = \\dfrac{15}{17}$.",
            "$\\cos C = \\dfrac{\\text{komşu}}{\\text{hipotenüs}} = \\dfrac{|BC|}{|AC|} = \\dfrac{15}{17}$. ($A$ ile $C$ tümler olduğu için $\\sin A = \\cos C$.)",
            "Toplam $\\dfrac{30}{17}$.",
          ],
          cevap: "$\\dfrac{30}{17}$",
        },
        {
          puan: 12,
          konu: "Açıortay bağıntısı",
          soru: "$ABC$ üçgeninde $|AB| = 8$ cm ve $|AC| = 12$ cm'dir. $A$ açısının açıortayı $BC$ kenarını $D$ noktasında kesiyor ve $|BD| = 4$ cm'dir. $|BC|$ uzunluğunu bulunuz.",
          cozum: [
            "İç açıortay bağıntısı: $\\dfrac{|BD|}{|DC|} = \\dfrac{|AB|}{|AC|}$.",
            "$\\dfrac{4}{|DC|} = \\dfrac{8}{12} \\Rightarrow |DC| = 6$ cm.",
            "$|BC| = |BD| + |DC| = 4 + 6 = 10$ cm.",
          ],
          cevap: "10 cm",
        },
        {
          puan: 12,
          konu: "Üçgende alan",
          soru: "$ABC$ üçgeninde $|BC| = 10$ cm, $|AB| = 12$ cm ve $A$ köşesinden $BC$ doğrusuna inen yükseklik 6 cm'dir. a) Üçgenin alanını bulunuz. b) $C$ köşesinden $AB$ doğrusuna inen yüksekliği bulunuz.",
          cozum: [
            "a) Alan $= \\dfrac{10 \\cdot 6}{2} = 30$ cm².",
            "Aynı alan başka bir taban ve o tabana ait yükseklikle de yazılır: $\\dfrac{12 \\cdot h}{2} = 30$.",
            "b) $6h = 30 \\Rightarrow h = 5$ cm.",
          ],
          cevap: "a) 30 cm² · b) 5 cm",
        },
        {
          puan: 12,
          konu: "Sinüs teoremi",
          soru: "$ABC$ üçgeninde $m(\\widehat{A}) = 60^\\circ$, $m(\\widehat{B}) = 45^\\circ$ ve $B$ açısının karşısındaki kenar $b = 4\\sqrt{2}$ cm'dir. $A$ açısının karşısındaki $a$ kenarının uzunluğunu bulunuz.",
          cozum: [
            "$\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B}$.",
            "$\\dfrac{a}{\\sqrt{3}/2} = \\dfrac{4\\sqrt{2}}{\\sqrt{2}/2} = 8$.",
            "$a = 8 \\cdot \\dfrac{\\sqrt{3}}{2} = 4\\sqrt{3}$.",
          ],
          cevap: "$4\\sqrt{3}$ cm",
        },
        {
          puan: 13,
          konu: "Kosinüs teoremi",
          soru: "Kenar uzunlukları 3 cm, 5 cm ve 7 cm olan üçgenin en büyük açısının ölçüsünü bulunuz.",
          cozum: [
            "En büyük açı en uzun kenarın (7 cm) karşısındadır.",
            "$7^2 = 3^2 + 5^2 - 2 \\cdot 3 \\cdot 5 \\cdot \\cos C \\Rightarrow 49 = 34 - 30\\cos C$.",
            "$\\cos C = -\\dfrac{15}{30} = -\\dfrac{1}{2}$.",
            "$C = 120^\\circ$.",
          ],
          cevap: "$120^\\circ$",
        },
        {
          puan: 13,
          konu: "EBOB–EKOK problemleri",
          soru: "Kenar uzunlukları 84 cm ve 126 cm olan dikdörtgen biçimindeki bir karton, hiç artmayacak biçimde eş karelere ayrılacaktır. En az kaç kare elde edilir ve bir karenin kenarı kaç santimetredir?",
          cozum: [
            "Kare sayısının en az olması için kare en büyük olmalıdır; kenar $\\text{EBOB}(84, 126)$'dır.",
            "$84 = 2^2 \\cdot 3 \\cdot 7$ ve $126 = 2 \\cdot 3^2 \\cdot 7 \\Rightarrow \\text{EBOB} = 2 \\cdot 3 \\cdot 7 = 42$.",
            "Kare sayısı: $\\dfrac{84}{42} \\cdot \\dfrac{126}{42} = 2 \\cdot 3 = 6$.",
          ],
          cevap: "6 kare; bir karenin kenarı 42 cm",
        },
        {
          puan: 13,
          konu: "Asal çarpanlar ve bölen sayısı",
          soru: "$a$ negatif olmayan bir tam sayı olmak üzere, $n = 2^a \\cdot 3 \\cdot 7^2$ sayısının 30 tane pozitif böleni vardır. $a$ değerini ve $n$ sayısını bulunuz.",
          cozum: [
            "Pozitif bölen sayısı $(a + 1)(1 + 1)(2 + 1) = 6(a + 1)$'dir.",
            "$6(a + 1) = 30 \\Rightarrow a = 4$.",
            "$n = 2^4 \\cdot 3 \\cdot 7^2 = 16 \\cdot 3 \\cdot 49 = 2352$.",
          ],
          cevap: "$a = 4$ ve $n = 2352$",
        },
        {
          puan: 13,
          konu: "Karesel fonksiyonlar",
          soru: "Tepe noktası $(2, -3)$ olan ve $(0, 5)$ noktasından geçen parabolün denklemi $f(x) = a(x - 2)^2 - 3$ biçimindedir. a) $a$ değerini bulunuz. b) $f(4)$ değerini bulunuz. c) Fonksiyonun en küçük değerini yazınız.",
          cozum: [
            "a) $(0, 5)$ noktasını yerine koy: $5 = a(0 - 2)^2 - 3 \\Rightarrow 4a = 8 \\Rightarrow a = 2$.",
            "$f(x) = 2(x - 2)^2 - 3$.",
            "b) $f(4) = 2 \\cdot 4 - 3 = 5$.",
            "c) $a > 0$ olduğundan kollar yukarı bakar; en küçük değer tepe noktasının ordinatıdır: $-3$.",
          ],
          cevap: "a) $a = 2$ · b) 5 · c) $-3$",
        },
      ],
    },
  ],
  "11-sinif-matematik-2-yazili": [
    {
      no: 1,
      sure: 40,
      sorular: [
        {
          puan: 12,
          konu: "Çokgenler",
          soru: "Köşegen sayısı 54 olan dışbükey çokgenin kenar sayısını ve iç açılarının ölçüleri toplamını bulunuz.",
          cozum: [
            "$\\dfrac{n(n - 3)}{2} = 54 \\Rightarrow n^2 - 3n - 108 = 0$.",
            "$(n - 12)(n + 9) = 0 \\Rightarrow n = 12$ (kenar sayısı pozitiftir).",
            "İç açılar toplamı $(12 - 2) \\cdot 180^\\circ = 1800^\\circ$.",
          ],
          cevap: "12 kenar; iç açılar toplamı $1800^\\circ$",
        },
        {
          puan: 12,
          konu: "Düzgün çokgenler",
          soru: "Bir iç açısının ölçüsü $140^\\circ$ olan düzgün çokgenin kenar sayısını ve köşegen sayısını bulunuz.",
          cozum: [
            "Bir dış açı $180^\\circ - 140^\\circ = 40^\\circ$'dir.",
            "$n = \\dfrac{360}{40} = 9$.",
            "Köşegen sayısı $\\dfrac{9 \\cdot 6}{2} = 27$.",
          ],
          cevap: "9 kenar, 27 köşegen",
        },
        {
          puan: 12,
          konu: "Dikdörtgen",
          soru: "Köşegen uzunluğu 13 cm ve bir kenarı 5 cm olan dikdörtgenin alanını ve çevresini bulunuz.",
          cozum: [
            "Köşegen ile iki kenar bir dik üçgen oluşturur: diğer kenar $\\sqrt{13^2 - 5^2} = \\sqrt{144} = 12$ cm.",
            "Alan $= 5 \\cdot 12 = 60$ cm².",
            "Çevre $= 2(5 + 12) = 34$ cm.",
          ],
          cevap: "Alan 60 cm², çevre 34 cm",
        },
        {
          puan: 12,
          konu: "Paralelkenar",
          soru: "Kenar uzunlukları 8 cm ve 10 cm, bu kenarlar arasındaki açının ölçüsü $30^\\circ$ olan paralelkenarın a) alanını, b) 10 cm'lik kenarına ait yüksekliğini bulunuz.",
          cozum: [
            "a) Alan $= a \\cdot b \\cdot \\sin \\theta = 8 \\cdot 10 \\cdot \\sin 30^\\circ = 40$ cm².",
            "b) Alan $=$ taban $\\cdot$ yükseklik: $10 \\cdot h = 40$.",
            "$h = 4$ cm.",
          ],
          cevap: "a) 40 cm² · b) 4 cm",
        },
        {
          puan: 13,
          konu: "Yamuk",
          soru: "Bir dik yamuğun paralel kenarları 5 cm ve 11 cm, bu kenarlara dik olan kenarı 8 cm'dir. Yamuğun alanını ve çevresini bulunuz.",
          cozum: [
            "Yükseklik, tabanlara dik olan kenardır: $h = 8$ cm. Alan $= \\dfrac{(5 + 11) \\cdot 8}{2} = 64$ cm².",
            "Eğik kenar için kısa tabanın ucundan uzun tabana dikme indir: yatay parça $11 - 5 = 6$ cm, dikey parça 8 cm.",
            "Eğik kenar $\\sqrt{6^2 + 8^2} = 10$ cm.",
            "Çevre $= 5 + 11 + 8 + 10 = 34$ cm.",
          ],
          cevap: "Alan 64 cm², çevre 34 cm",
        },
        {
          puan: 13,
          konu: "Kare",
          soru: "Köşegen uzunluğu $6\\sqrt{2}$ cm olan karenin bir kenarını, alanını ve çevresini bulunuz.",
          cozum: [
            "Bir kenarı $a$ olan karenin köşegeni $a\\sqrt{2}$'dir: $a\\sqrt{2} = 6\\sqrt{2} \\Rightarrow a = 6$ cm.",
            "Alan $= 6^2 = 36$ cm².",
            "Çevre $= 4 \\cdot 6 = 24$ cm.",
          ],
          cevap: "Kenar 6 cm, alan 36 cm², çevre 24 cm",
        },
        {
          puan: 13,
          konu: "Korelasyon",
          soru: "Üç ayrı araştırmada bulunan korelasyon katsayıları $r_1 = 0{,}92$, $r_2 = -0{,}15$ ve $r_3 = -0{,}78$'dir. a) Her ilişkinin yönünü yazınız. b) İlişkileri en güçlüden en zayıfa doğru sıralayınız.",
          cozum: [
            "Yönü işaret belirler: $r_1$ pozitif (aynı yönlü), $r_2$ ve $r_3$ negatif (ters yönlü) ilişkidir.",
            "Gücü mutlak değer belirler: $|r_1| = 0{,}92$, $|r_3| = 0{,}78$, $|r_2| = 0{,}15$.",
            "1'e en yakın olan en güçlüdür: $r_1$, sonra $r_3$, en zayıf $r_2$.",
            "Negatif işaret ilişkinin zayıf olduğu anlamına gelmez; $r_3$ güçlü bir ters yönlü ilişkidir.",
          ],
          cevap: "a) $r_1$ pozitif; $r_2$ ve $r_3$ negatif · b) $r_1$, $r_3$, $r_2$",
        },
        {
          puan: 13,
          konu: "Radyan ve birim çember",
          soru: "$\\dfrac{5\\pi}{3}$ radyanlık açının a) derece cinsinden ölçüsünü, b) birim çemberde bulunduğu bölgeyi, c) sinüs ve kosinüs değerlerini bulunuz.",
          cozum: [
            "a) $\\dfrac{5\\pi}{3} = \\dfrac{5 \\cdot 180^\\circ}{3} = 300^\\circ$.",
            "b) $270^\\circ < 300^\\circ < 360^\\circ$ olduğundan açı dördüncü bölgededir.",
            "c) Referans açı $360^\\circ - 300^\\circ = 60^\\circ$'dir. Dördüncü bölgede sinüs negatif, kosinüs pozitiftir.",
            "$\\sin 300^\\circ = -\\dfrac{\\sqrt{3}}{2}$ ve $\\cos 300^\\circ = \\dfrac{1}{2}$.",
          ],
          cevap: "a) $300^\\circ$ · b) dördüncü bölge · c) $\\sin = -\\dfrac{\\sqrt{3}}{2}$, $\\cos = \\dfrac{1}{2}$",
        },
      ],
    },
    {
      no: 2,
      sure: 40,
      sorular: [
        {
          puan: 12,
          konu: "Çokgenler",
          soru: "İç açılarının ölçüleri toplamı, dış açılarının ölçüleri toplamının 3 katı olan dışbükey çokgenin kenar sayısını ve köşegen sayısını bulunuz.",
          cozum: [
            "Dış açılar toplamı her dışbükey çokgende $360^\\circ$'dir.",
            "$(n - 2) \\cdot 180 = 3 \\cdot 360 = 1080 \\Rightarrow n - 2 = 6 \\Rightarrow n = 8$.",
            "Köşegen sayısı $\\dfrac{8 \\cdot 5}{2} = 20$.",
          ],
          cevap: "8 kenar, 20 köşegen",
        },
        {
          puan: 12,
          konu: "Düzgün altıgen",
          soru: "Bir kenarı 4 cm olan düzgün altıgenin a) bir iç açısının ölçüsünü, b) alanını bulunuz.",
          cozum: [
            "a) İç açılar toplamı $(6 - 2) \\cdot 180^\\circ = 720^\\circ$; bir iç açı $\\dfrac{720^\\circ}{6} = 120^\\circ$.",
            "b) Düzgün altıgen, kenarı 4 cm olan 6 eşkenar üçgenden oluşur.",
            "Bir eşkenar üçgenin alanı $\\dfrac{a^2\\sqrt{3}}{4} = \\dfrac{16\\sqrt{3}}{4} = 4\\sqrt{3}$ cm².",
            "Altıgenin alanı $6 \\cdot 4\\sqrt{3} = 24\\sqrt{3}$ cm².",
          ],
          cevap: "a) $120^\\circ$ · b) $24\\sqrt{3}$ cm²",
        },
        {
          puan: 12,
          konu: "Paralelkenar",
          soru: "$ABCD$ paralelkenarında köşegenler $E$ noktasında kesişiyor. $|AE| = 2x + 1$, $|EC| = x + 6$, $|BE| = 3y - 2$ ve $|ED| = y + 4$ olduğuna göre $|AC|$ ve $|BD|$ uzunluklarını bulunuz.",
          cozum: [
            "Paralelkenarda köşegenler birbirini ortalar: $|AE| = |EC|$ ve $|BE| = |ED|$.",
            "$2x + 1 = x + 6 \\Rightarrow x = 5$; $|AE| = 11$ ve $|AC| = 22$.",
            "$3y - 2 = y + 4 \\Rightarrow y = 3$; $|BE| = 7$ ve $|BD| = 14$.",
          ],
          cevap: "$|AC| = 22$ ve $|BD| = 14$",
        },
        {
          puan: 12,
          konu: "Eşkenar dörtgen",
          soru: "Çevresi 40 cm ve bir köşegeni 12 cm olan eşkenar dörtgenin diğer köşegenini ve alanını bulunuz.",
          cozum: [
            "Bir kenar $\\dfrac{40}{4} = 10$ cm'dir.",
            "Köşegenler birbirini dik ortalar: yarım köşegen 6 cm, kenar 10 cm olan dik üçgende diğer yarım köşegen $\\sqrt{100 - 36} = 8$ cm.",
            "Diğer köşegen $2 \\cdot 8 = 16$ cm.",
            "Alan $= \\dfrac{12 \\cdot 16}{2} = 96$ cm².",
          ],
          cevap: "Diğer köşegen 16 cm, alan 96 cm²",
        },
        {
          puan: 13,
          konu: "Yamuk",
          soru: "Paralel kenarları 7 cm ve 15 cm, yüksekliği 6 cm olan yamuğun a) orta tabanının uzunluğunu, b) alanını bulunuz.",
          cozum: [
            "a) Orta taban, paralel kenarların toplamının yarısıdır: $\\dfrac{7 + 15}{2} = 11$ cm.",
            "b) Alan $=$ orta taban $\\cdot$ yükseklik $= 11 \\cdot 6$.",
            "Alan $= 66$ cm².",
          ],
          cevap: "a) 11 cm · b) 66 cm²",
        },
        {
          puan: 13,
          konu: "Dikdörtgen",
          soru: "Çevresi 36 cm olan bir dikdörtgenin uzun kenarı kısa kenarının 2 katıdır. Dikdörtgenin alanını ve köşegen uzunluğunu bulunuz.",
          cozum: [
            "Kısa kenar $x$, uzun kenar $2x$ olsun: $2(x + 2x) = 36 \\Rightarrow x = 6$.",
            "Kenarlar 6 cm ve 12 cm; alan $6 \\cdot 12 = 72$ cm².",
            "Köşegen $\\sqrt{6^2 + 12^2} = \\sqrt{180} = 6\\sqrt{5}$ cm.",
          ],
          cevap: "Alan 72 cm², köşegen $6\\sqrt{5}$ cm",
        },
        {
          puan: 13,
          konu: "Serpme diyagramı",
          soru: "Beş öğrencinin haftalık ders çalışma süresi (saat) ve sınav puanı şöyledir: $(1, 50)$, $(2, 60)$, $(3, 65)$, $(4, 75)$, $(5, 85)$. a) Bu veriler serpme diyagramında gösterildiğinde ilişkinin yönü ve gücü için ne söylenir? b) Korelasyon katsayısının işareti nedir ve değeri hangi sayıya yakındır? c) Haftada 6 saat çalışan bir öğrencinin puanı kesin olarak söylenebilir mi?",
          cozum: [
            "a) Çalışma süresi arttıkça puan da artıyor: ilişki pozitif yönlüdür. Noktalar yükselen bir doğrunun çok yakınında dizilir: ilişki güçlüdür.",
            "b) Korelasyon katsayısı pozitiftir ve 1'e yakındır.",
            "c) Hayır. Eğilime bakarak yaklaşık bir tahmin yapılabilir (90 civarı), ama korelasyon tek bir öğrencinin puanını kesin vermez.",
          ],
          cevap: "a) Pozitif yönlü, güçlü · b) pozitif, 1'e yakın · c) Hayır, yalnızca tahmin edilir.",
        },
        {
          puan: 13,
          konu: "Esas ölçü ve birim çember",
          soru: "$780^\\circ$'lik açının a) esas ölçüsünü, b) radyan cinsinden ölçüsünü, c) sinüs ve kosinüs değerlerini bulunuz.",
          cozum: [
            "a) $780^\\circ = 2 \\cdot 360^\\circ + 60^\\circ$; esas ölçü $60^\\circ$'dir.",
            "b) $780^\\circ = 780 \\cdot \\dfrac{\\pi}{180} = \\dfrac{13\\pi}{3}$ radyan.",
            "c) Trigonometrik değerler esas ölçününkilerle aynıdır: $\\sin 780^\\circ = \\sin 60^\\circ = \\dfrac{\\sqrt{3}}{2}$ ve $\\cos 780^\\circ = \\cos 60^\\circ = \\dfrac{1}{2}$.",
          ],
          cevap: "a) $60^\\circ$ · b) $\\dfrac{13\\pi}{3}$ · c) $\\sin = \\dfrac{\\sqrt{3}}{2}$, $\\cos = \\dfrac{1}{2}$",
        },
      ],
    },
  ],
  "12-sinif-matematik-2-yazili": [
    {
      no: 1,
      sure: 40,
      sorular: [
        {
          puan: 12,
          konu: "Logaritma kuralları",
          soru: "$\\log_2 12 + \\log_2 6 - 2\\log_2 3$ işleminin sonucunu bulunuz.",
          cozum: [
            "$2\\log_2 3 = \\log_2 3^2 = \\log_2 9$.",
            "$\\log_2 12 + \\log_2 6 - \\log_2 9 = \\log_2 \\dfrac{12 \\cdot 6}{9} = \\log_2 8$.",
            "$\\log_2 8 = 3$.",
          ],
          cevap: "$3$",
        },
        {
          puan: 12,
          konu: "Logaritmik denklemler",
          soru: "$\\log_2 (x + 3) + \\log_2 (x - 3) = 4$ denkleminin çözüm kümesini bulunuz.",
          cozum: [
            "Tanım koşulu: $x + 3 > 0$ ve $x - 3 > 0$, yani $x > 3$.",
            "$\\log_2 [(x + 3)(x - 3)] = 4 \\Rightarrow x^2 - 9 = 2^4 = 16$.",
            "$x^2 = 25 \\Rightarrow x = 5$ veya $x = -5$.",
            "$x = -5$ tanım koşulunu sağlamaz. Kontrol: $\\log_2 8 + \\log_2 2 = 3 + 1 = 4$ ✓.",
          ],
          cevap: "Ç.K. $= \\{5\\}$",
        },
        {
          puan: 12,
          konu: "Aritmetik dizi",
          soru: "Bir aritmetik dizide $a_5 = 17$ ve $a_{12} = 45$'tir. Dizinin genel terimini ve ilk 20 teriminin toplamını bulunuz.",
          cozum: [
            "$a_{12} - a_5 = 7d \\Rightarrow 28 = 7d \\Rightarrow d = 4$.",
            "$a_5 = a_1 + 4d \\Rightarrow 17 = a_1 + 16 \\Rightarrow a_1 = 1$.",
            "$a_n = 1 + 4(n - 1) = 4n - 3$.",
            "$a_{20} = 77$ ve $S_{20} = \\dfrac{20 \\cdot (1 + 77)}{2} = 780$.",
          ],
          cevap: "$a_n = 4n - 3$ ve $S_{20} = 780$",
        },
        {
          puan: 12,
          konu: "Geometrik dizi",
          soru: "Bir geometrik dizide $a_1 = 2$ ve $a_4 = 54$'tür. Dizinin ortak çarpanını, altıncı terimini ve ilk 5 teriminin toplamını bulunuz.",
          cozum: [
            "$a_4 = a_1 \\cdot r^3 \\Rightarrow 54 = 2r^3 \\Rightarrow r^3 = 27 \\Rightarrow r = 3$.",
            "$a_6 = 2 \\cdot 3^5 = 486$.",
            "$S_5 = a_1 \\cdot \\dfrac{r^5 - 1}{r - 1} = 2 \\cdot \\dfrac{243 - 1}{2} = 242$.",
          ],
          cevap: "$r = 3$, $a_6 = 486$ ve $S_5 = 242$",
        },
        {
          puan: 13,
          konu: "Toplam–fark formülleri",
          soru: "$\\cos 15^\\circ$ değerini fark formülü yardımıyla bulunuz.",
          cozum: [
            "$15^\\circ = 45^\\circ - 30^\\circ$.",
            "$\\cos(a - b) = \\cos a \\cdot \\cos b + \\sin a \\cdot \\sin b$.",
            "$\\cos 15^\\circ = \\dfrac{\\sqrt{2}}{2} \\cdot \\dfrac{\\sqrt{3}}{2} + \\dfrac{\\sqrt{2}}{2} \\cdot \\dfrac{1}{2} = \\dfrac{\\sqrt{6} + \\sqrt{2}}{4}$.",
          ],
          cevap: "$\\dfrac{\\sqrt{6} + \\sqrt{2}}{4}$",
        },
        {
          puan: 13,
          konu: "İki kat açı formülleri",
          soru: "$x$ bir dar açı ve $\\cos x = \\dfrac{5}{13}$ olduğuna göre $\\sin 2x$ ve $\\cos 2x$ değerlerini bulunuz.",
          cozum: [
            "$\\sin x = \\sqrt{1 - \\dfrac{25}{169}} = \\dfrac{12}{13}$ ($x$ dar açı olduğundan pozitif).",
            "$\\sin 2x = 2 \\cdot \\dfrac{12}{13} \\cdot \\dfrac{5}{13} = \\dfrac{120}{169}$.",
            "$\\cos 2x = \\cos^2 x - \\sin^2 x = \\dfrac{25}{169} - \\dfrac{144}{169} = -\\dfrac{119}{169}$.",
          ],
          cevap: "$\\sin 2x = \\dfrac{120}{169}$ ve $\\cos 2x = -\\dfrac{119}{169}$",
        },
        {
          puan: 13,
          konu: "Trigonometrik denklemler",
          soru: "$2\\sin x - \\sqrt{3} = 0$ denkleminin $[0, 2\\pi)$ aralığındaki çözüm kümesini bulunuz.",
          cozum: [
            "$\\sin x = \\dfrac{\\sqrt{3}}{2}$.",
            "Sinüs birinci ve ikinci bölgede pozitiftir; referans açı $\\dfrac{\\pi}{3}$'tür.",
            "$x = \\dfrac{\\pi}{3}$ veya $x = \\pi - \\dfrac{\\pi}{3} = \\dfrac{2\\pi}{3}$.",
          ],
          cevap: "Ç.K. $= \\left\\{\\dfrac{\\pi}{3}, \\dfrac{2\\pi}{3}\\right\\}$",
        },
        {
          puan: 13,
          konu: "Dönüşümler",
          soru: "$A(2, 5)$ noktası önce $x$ eksenine göre yansıtılıyor, sonra elde edilen nokta 3 birim sağa ve 4 birim yukarı öteleniyor. Son olarak bu noktanın orijine göre simetriği alınıyor. Her adımda elde edilen noktanın koordinatlarını yazınız.",
          cozum: [
            "$x$ eksenine göre yansımada ordinatın işareti değişir: $(2, 5) \\to (2, -5)$.",
            "Öteleme: $(2 + 3, -5 + 4) = (5, -1)$.",
            "Orijine göre simetride iki koordinatın da işareti değişir: $(5, -1) \\to (-5, 1)$.",
          ],
          cevap: "Sırasıyla $(2, -5)$, $(5, -1)$ ve $(-5, 1)$",
        },
      ],
    },
    {
      no: 2,
      sure: 40,
      sorular: [
        {
          puan: 12,
          konu: "Logaritma kuralları",
          soru: "$\\log_5 0{,}2 + \\log_4 8$ işleminin sonucunu bulunuz.",
          cozum: [
            "$0{,}2 = \\dfrac{1}{5} = 5^{-1}$ olduğundan $\\log_5 0{,}2 = -1$.",
            "$\\log_4 8 = \\dfrac{\\log_2 8}{\\log_2 4} = \\dfrac{3}{2}$.",
            "$-1 + \\dfrac{3}{2} = \\dfrac{1}{2}$.",
          ],
          cevap: "$\\dfrac{1}{2}$",
        },
        {
          puan: 12,
          konu: "Logaritmik eşitsizlikler",
          soru: "$\\log_3 (2x - 1) < 2$ eşitsizliğinin çözüm kümesini bulunuz.",
          cozum: [
            "Tanım koşulu: $2x - 1 > 0 \\Rightarrow x > \\dfrac{1}{2}$.",
            "Taban $3 > 1$ olduğundan eşitsizlik yön değiştirmez: $2x - 1 < 3^2 = 9$.",
            "$2x < 10 \\Rightarrow x < 5$.",
            "İki koşul birlikte: $\\dfrac{1}{2} < x < 5$.",
          ],
          cevap: "Ç.K. $= \\left(\\dfrac{1}{2}, 5\\right)$",
        },
        {
          puan: 12,
          konu: "Aritmetik dizi",
          soru: "Bir aritmetik dizinin ilk $n$ teriminin toplamı $S_n = 2n^2 + 3n$'dir. Dizinin ilk terimini, ortak farkını ve onuncu terimini bulunuz.",
          cozum: [
            "$a_1 = S_1 = 2 + 3 = 5$.",
            "$S_2 = 8 + 6 = 14 \\Rightarrow a_2 = S_2 - S_1 = 9$; ortak fark $d = 9 - 5 = 4$.",
            "$a_{10} = a_1 + 9d = 5 + 36 = 41$.",
            "Kontrol: $S_{10} - S_9 = 230 - 189 = 41$ ✓.",
          ],
          cevap: "$a_1 = 5$, $d = 4$ ve $a_{10} = 41$",
        },
        {
          puan: 12,
          konu: "Geometrik dizi",
          soru: "$x$, $x + 4$ ve $x + 12$ sayıları bu sırayla bir geometrik dizinin ardışık üç terimidir. $x$ değerini ve dizinin ortak çarpanını bulunuz.",
          cozum: [
            "Ardışık üç terimde ortadaki terimin karesi, diğer ikisinin çarpımına eşittir: $(x + 4)^2 = x(x + 12)$.",
            "$x^2 + 8x + 16 = x^2 + 12x \\Rightarrow 4x = 16 \\Rightarrow x = 4$.",
            "Terimler 4, 8, 16'dır; ortak çarpan $r = 2$.",
          ],
          cevap: "$x = 4$ ve $r = 2$",
        },
        {
          puan: 13,
          konu: "Toplam–fark formülleri",
          soru: "$\\alpha$ ve $\\beta$ dar açılardır. $\\sin \\alpha = \\dfrac{3}{5}$ ve $\\cos \\beta = \\dfrac{5}{13}$ olduğuna göre $\\sin(\\alpha + \\beta)$ değerini bulunuz.",
          cozum: [
            "$\\cos \\alpha = \\dfrac{4}{5}$ ve $\\sin \\beta = \\dfrac{12}{13}$ (açılar dar olduğundan pozitif).",
            "$\\sin(\\alpha + \\beta) = \\sin \\alpha \\cdot \\cos \\beta + \\cos \\alpha \\cdot \\sin \\beta$.",
            "$\\dfrac{3}{5} \\cdot \\dfrac{5}{13} + \\dfrac{4}{5} \\cdot \\dfrac{12}{13} = \\dfrac{15}{65} + \\dfrac{48}{65} = \\dfrac{63}{65}$.",
          ],
          cevap: "$\\dfrac{63}{65}$",
        },
        {
          puan: 13,
          konu: "İki kat açı formülleri",
          soru: "$\\sin x + \\cos x = \\dfrac{1}{2}$ olduğuna göre $\\sin 2x$ değerini bulunuz.",
          cozum: [
            "Eşitliğin iki tarafının karesini al: $\\sin^2 x + 2\\sin x \\cdot \\cos x + \\cos^2 x = \\dfrac{1}{4}$.",
            "$\\sin^2 x + \\cos^2 x = 1$ ve $2\\sin x \\cdot \\cos x = \\sin 2x$ olduğundan $1 + \\sin 2x = \\dfrac{1}{4}$.",
            "$\\sin 2x = -\\dfrac{3}{4}$.",
          ],
          cevap: "$-\\dfrac{3}{4}$",
        },
        {
          puan: 13,
          konu: "Trigonometrik denklemler",
          soru: "$\\cos 2x = \\dfrac{1}{2}$ denkleminin $[0, \\pi)$ aralığındaki çözüm kümesini bulunuz.",
          cozum: [
            "$x \\in [0, \\pi)$ ise $2x \\in [0, 2\\pi)$'dir.",
            "$[0, 2\\pi)$ aralığında $\\cos \\theta = \\dfrac{1}{2}$ için $\\theta = \\dfrac{\\pi}{3}$ veya $\\theta = \\dfrac{5\\pi}{3}$.",
            "$2x = \\dfrac{\\pi}{3} \\Rightarrow x = \\dfrac{\\pi}{6}$ ve $2x = \\dfrac{5\\pi}{3} \\Rightarrow x = \\dfrac{5\\pi}{6}$.",
          ],
          cevap: "Ç.K. $= \\left\\{\\dfrac{\\pi}{6}, \\dfrac{5\\pi}{6}\\right\\}$",
        },
        {
          puan: 13,
          konu: "Dönüşümler",
          soru: "$P(-3, 4)$ noktası orijin etrafında pozitif yönde $90^\\circ$ döndürülüyor, sonra elde edilen nokta $y = x$ doğrusuna göre yansıtılıyor. Her adımda elde edilen noktanın koordinatlarını yazınız.",
          cozum: [
            "Orijin etrafında pozitif yönde $90^\\circ$ dönme: $(x, y) \\to (-y, x)$.",
            "$(-3, 4) \\to (-4, -3)$.",
            "$y = x$ doğrusuna göre yansımada koordinatlar yer değiştirir: $(x, y) \\to (y, x)$.",
            "$(-4, -3) \\to (-3, -4)$.",
          ],
          cevap: "Sırasıyla $(-4, -3)$ ve $(-3, -4)$",
        },
      ],
    },
  ],
};

export function getDenemeler(slug: string): Deneme[] {
  return DENEMELER[slug] ?? [];
}

export function getDeneme(slug: string, no: number): Deneme | undefined {
  return getDenemeler(slug).find((d) => d.no === no);
}

/** Public path of the generated PDF. */
export function denemePdfPath(slug: string, no: number): string {
  return `/yazili/${slug}-deneme-${no}.pdf`;
}
