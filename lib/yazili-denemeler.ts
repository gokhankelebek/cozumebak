// ─────────────────────────────────────────────────────────────────────────────
// çözümebak — YAZILI SINAVLAR: yazdırılabilir deneme sınavları
//
// Her sınıf sayfası için tam bir yazılı kâğıdı düzeninde denemeler: 8 açık uçlu
// soru, 100 puan, ardından çözümlü cevap anahtarı. Web sayfası
// /yazili-sinavlar/<slug>/deneme-<no>, PDF'i /yazili/<slug>-deneme-<no>.pdf
// (scripts/make-exam-pdfs.mjs üretir; içerik değişince yeniden çalıştır).
// Sorular özgündür; matematik $...$ içinde LaTeX ile yazılır.
// ─────────────────────────────────────────────────────────────────────────────

import type { Sekil } from "@/lib/sorular/sekil";

export interface DenemeSoru {
  puan: number;
  konu: string;
  soru: string;
  /** Figure printed with the question (a graph or diagram to read). Figure engine spec; reviewed on /dev/sekiller. */
  sekil?: Sekil;
  /** Blank squared coordinate plane printed under the question for the student to draw on (integer window). */
  izgara?: { x: [number, number]; y: [number, number]; /** axis names, default x and y (e.g. ["t (dk)", "Konum (m)"]) */ adlar?: [string, string] };
  /** Height of the printed answer space in mm, when the standard one (30, student PDF 27) is too small. */
  bosluk?: number;
  cozum: string[];
  /** Figure printed in the answer key (the graph the student was asked to draw). Reviewed on /dev/sekiller. */
  cozumSekli?: Sekil;
  cevap: string;
  /** Scoring rubric for this question, shown under the answer in the key (e.g. "Kural (3), grafik (4), ..."). */
  puanlama?: string;
  /** Programme outcome the question measures (e.g. "MAT.9.2.1"), shown in the key heading. */
  cikti?: string;
}

export interface Deneme {
  no: number;
  /** Short level or theme label shown beside "Deneme N" (e.g. "Grafik ve Yorumlama"). */
  etiket?: string;
  /** Extra instruction line printed under the standard one on the exam paper. */
  not?: string;
  /**
   * Set only on the deneme that follows MEB's official distribution table: makes
   * it the grade's recommended one (callout link, badge on the class page). The
   * text is shown on the deneme's own page in place of the grade's `denemeNotu`.
   */
  resmiTabloNotu?: string;
  /** Önerilen süre, dakika. */
  sure: number;
  sorular: DenemeSoru[];
}

export const DENEMELER: Record<string, Deneme[]> = {
  "9-sinif-matematik-2-yazili": [
    {
      no: 1,
      etiket: "Temel Tekrar",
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
      etiket: "Pekiştirme",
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
    {
      no: 3,
      etiket: "Grafik ve Yorumlama",
      not: "Grafiklerde eksenleri ve önemli noktaları belirtiniz. Özgün çalışmadır. Resmî MEB sınavı değildir.",
      sure: 40,
      sorular: [
        {
          puan: 10,
          konu: "Köklü ifadeler",
          cikti: "MAT.9.1.1",
          soru: "Bir öğrenci, $\\sqrt{16 + 9} = \\sqrt{16} + \\sqrt{9}$ eşitliğinin doğru olduğunu savunuyor. a) Eşitliğin iki tarafını ayrı ayrı hesaplayarak öğrencinin iddiasını değerlendiriniz. b) $\\sqrt{72} - 2\\sqrt{8}$ ifadesini en sade biçimde yazınız. İşleminizi gösteriniz.",
          cozum: [
            "a) Sol taraf: önce kökün içini topla. $\\sqrt{16 + 9} = \\sqrt{25} = 5$.",
            "a) Sağ taraf: kökleri ayrı ayrı al. $\\sqrt{16} + \\sqrt{9} = 4 + 3 = 7$.",
            "a) $5 \\ne 7$ olduğundan eşitlik yanlıştır; öğrencinin iddiası doğru değildir.",
            "b) Kök içlerini tam kare çarpanla yaz: $\\sqrt{72} = \\sqrt{36 \\cdot 2} = 6\\sqrt{2}$ ve $\\sqrt{8} = \\sqrt{4 \\cdot 2} = 2\\sqrt{2}$.",
            "b) $2\\sqrt{8} = 2 \\cdot 2\\sqrt{2} = 4\\sqrt{2}$.",
            "b) Kök içleri aynı olan terimleri çıkar: $6\\sqrt{2} - 4\\sqrt{2} = 2\\sqrt{2}$.",
          ],
          cevap: "a) Sol taraf $5$, sağ taraf $7$; iddia yanlıştır · b) $2\\sqrt{2}$",
          puanlama: "İki tarafı hesaplama (3), karşılaştırma (2), kökleri sadeleştirme (3), sonuç (2).",
        },
        {
          puan: 10,
          konu: "Gerçek sayılar ve aralıklar",
          cikti: "MAT.9.1.2",
          soru: "$A = [-4, 3)$ ve $B = (-1, 5]$ aralıkları veriliyor. a) $A \\cap B$ ve $A \\cup B$ kümelerini aralık biçiminde yazınız. b) $A \\setminus B$ kümesini aşağıdaki sayı doğrusunda gösteriniz. Uç noktaların bu kümeye ait olup olmadığını gerekçeleriyle açıklayınız.",
          sekil: {
            aciklama: "−5'ten 6'ya kadar tam sayıların işaretlendiği boş sayı doğrusu",
            boyut: [340, 60],
            noktalar: {},
            sayiDogrusu: { x: [-5.7, 6.7], tikler: [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6] },
          },
          cozum: [
            "İki aralığı aynı sayı doğrusunda düşün: $A$, $-4$'ten (dâhil) $3$'e (hariç); $B$, $-1$'den (hariç) $5$'e (dâhil) kadardır. İkisi $-1$ ile $3$ arasında örtüşür.",
            "a) Kesişim örtüşen kısımdır. $-1$, $B$'de yoktur; $3$, $A$'da yoktur. İki uç da hariçtir: $A \\cap B = (-1, 3)$.",
            "a) Birleşim: $-4$'ten $5$'e kadar her sayı en az bir aralıktadır. $-4$, $A$'da; $5$, $B$'de vardır. İki uç da dâhildir: $A \\cup B = [-4, 5]$.",
            "b) $A \\setminus B$, $A$'da olup $B$'de olmayan sayıların kümesidir: $A$'nın $-4$ ile $-1$ arasındaki kısmı kalır.",
            "b) $-4$: $A$'da var, $B$'de yok ($-4 < -1$). Kümeye aittir.",
            "b) $-1$: $A$'da var; $B$'de yok, çünkü $B$'nin bu ucu açıktır. Kümeye aittir.",
            "b) $A \\setminus B = [-4, -1]$. Sayı doğrusunda $-4$ ile $-1$ arası işaretlenir; iki uca da dolu nokta konur.",
          ],
          cozumSekli: {
            aciklama: "Sayı doğrusunda [−4, −1] kapalı aralığı: −4 ve −1 dolu nokta, araları işaretli",
            boyut: [340, 60],
            noktalar: { P: [-4, 0], Q: [-1, 0] },
            sayiDogrusu: { x: [-5.7, 6.7], tikler: [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6] },
            dogrular: [{ p: ["P", "Q"], vurgu: true }],
            isaretli: ["P", "Q"],
            gizli: ["P", "Q"],
          },
          cevap: "a) $A \\cap B = (-1, 3)$, $A \\cup B = [-4, 5]$ · b) $A \\setminus B = [-4, -1]$; $-4$ ve $-1$ kümeye aittir",
          puanlama: "Kesişim (2), birleşim (2), sayı doğrusu (3), uç noktaların gerekçesi (3).",
        },
        {
          puan: 10,
          konu: "Sayı kümeleri",
          cikti: "MAT.9.1.3",
          soru: "Ece, “İki irrasyonel sayının toplamı her zaman irrasyoneldir.” diyor. Ece'nin iddiasını bir karşıt örnekle çürütünüz. Seçtiğiniz sayıların ve toplamlarının hangi sayı kümelerine ait olduğunu açıklayınız.",
          cozum: [
            "İddia “her zaman” dediği için onu çürütmeye tek bir karşıt örnek yeter: toplamı irrasyonel olmayan iki irrasyonel sayı bul.",
            "$\\sqrt{2}$ ve $-\\sqrt{2}$ sayılarını seç. $2$ tam kare olmadığından $\\sqrt{2}$ irrasyoneldir.",
            "$-\\sqrt{2}$ de irrasyoneldir. Nedeni: $-\\sqrt{2}$ rasyonel olsaydı, onun $-1$ ile çarpımı olan $\\sqrt{2}$ de rasyonel olurdu, çünkü iki rasyonel sayının çarpımı rasyoneldir. Oysa $\\sqrt{2}$ rasyonel değildir.",
            "Topla: $\\sqrt{2} + (-\\sqrt{2}) = 0$.",
            "$0$ bir tam sayıdır ve $0 = \\dfrac{0}{1}$ biçiminde yazılabildiği için rasyoneldir. Bir gerçek sayı ya rasyonel ya da irrasyonel olduğundan $0$ irrasyonel değildir.",
            "İki irrasyonel sayının toplamı rasyonel çıktı; Ece'nin iddiası yanlıştır.",
          ],
          cevap: "Karşıt örnek: $\\sqrt{2}$ ve $-\\sqrt{2}$ irrasyoneldir; toplamları $0$ bir tam sayıdır, yani rasyoneldir. İddia yanlıştır. (Koşulu sağlayan başka bir karşıt örnek de olur.)",
          puanlama: "İki uygun irrasyonel sayı (4), rasyonel toplam (3), çıkarım (3).",
        },
        {
          puan: 15,
          konu: "Doğrusal fonksiyonlar",
          cikti: "MAT.9.2.1",
          soru: "Gerçek sayılarda tanımlı $f(x) = x$ ve $g(x) = -2 \\cdot f(x - 1) + 4$ fonksiyonları veriliyor. a) $g$ fonksiyonunun kuralını sadeleştiriniz. $f$ ve $g$ fonksiyonlarının grafiklerini aşağıdaki koordinat sisteminde çiziniz. b) $g$ fonksiyonunun sıfırını bulunuz. $g$'nin artan mı, azalan mı olduğunu ve bire bir olup olmadığını gerekçeleriyle açıklayınız.",
          izgara: { x: [-3, 7], y: [-4, 8] },
          cozum: [
            "a) $f$ her sayıyı kendisiyle eşler: $f(x - 1) = x - 1$.",
            "a) Yerine koy ve parantezi aç: $g(x) = -2(x - 1) + 4 = -2x + 2 + 4 = -2x + 6$.",
            "a) $f$'nin grafiği için iki nokta: $f(0) = 0$ ve $f(4) = 4$. $(0, 0)$ ve $(4, 4)$ noktalarından geçen doğruyu çiz.",
            "a) $g$'nin grafiği için eksenleri kestiği noktaları bul: $g(0) = 6$ olduğundan $(0, 6)$; $g(3) = -6 + 6 = 0$ olduğundan $(3, 0)$. Bu iki noktadan geçen doğruyu çiz.",
            "b) Sıfırı: $-2x + 6 = 0 \\Rightarrow 2x = 6 \\Rightarrow x = 3$.",
            "b) $x$'in katsayısı $-2 < 0$ olduğundan $g$ azalandır: $x$ bir birim arttığında $g(x)$ iki birim azalır.",
            "b) $g$ bire birdir: $g(x_1) = g(x_2)$ ise $-2x_1 + 6 = -2x_2 + 6$ olur, buradan $x_1 = x_2$ çıkar. Yani farklı $x$ değerlerinin görüntüleri de farklıdır.",
            "Şekilde kesikli çizgi $f$'nin, düz çizgi $g$'nin grafiğidir.",
          ],
          cozumSekli: {
            aciklama: "f(x) = x doğrusu kesikli çizgiyle, g(x) = −2x + 6 doğrusu düz çizgiyle; g doğrusu (0, 6) ve (3, 0) noktalarından geçiyor",
            boyut: [270, 310],
            eksen: { x: [-3.6, 7.6], y: [-4.6, 8.6] },
            noktalar: { A: [0, 6], B: [3, 0] },
            egriler: [
              { f: (x) => x, x: [-3, 7], kesik: true, metin: "f", metinX: 6.4, metinYonu: 135 },
              { f: (x) => -2 * x + 6, x: [-1, 5], vurgu: true, metin: "g", metinX: 4.6, metinYonu: 0 },
            ],
            isaretli: ["A", "B"],
            etiketMetni: { A: "(0, 6)", B: "(3, 0)" },
            etiketYonu: { A: 20, B: 45 },
          },
          cevap: "a) $g(x) = -2x + 6$; grafiği $(0, 6)$ ve $(3, 0)$ noktalarından geçen doğrudur · b) Sıfırı $x = 3$; $g$ azalandır ve bire birdir",
          puanlama: "Kural (3), $f$ grafiği (2), $g$ grafiği (4), sıfır (2), azalanlık (2), bire birlik (2).",
        },
        {
          puan: 15,
          konu: "Doğrusal fonksiyonlar",
          cikti: "MAT.9.2.1",
          soru: "Aşağıda $[-2, 4]$ aralığında tanımlı doğrusal $f$ fonksiyonunun grafiği verilmiştir; grafiğin uç noktalarının koordinatları şekilde yazılıdır. a) Grafikten yararlanarak $f$ fonksiyonunun kuralını bulunuz. b) Fonksiyonun görüntü kümesini ve pozitif olduğu aralığı yazınız. c) $f(a) = -1$ ise $f(a - 2)$ değerini bulunuz.",
          sekil: {
            aciklama: "Koordinat düzleminde (−2, 4) noktasından (4, −2) noktasına inen doğru parçası; iki uç da dolu nokta",
            boyut: [280, 280],
            eksen: { x: [-3.4, 5.4], y: [-3.4, 5.4] },
            noktalar: { A: [-2, 4], B: [4, -2] },
            dogrular: [{ p: ["A", "B"], vurgu: true }],
            isaretli: ["A", "B"],
            etiketMetni: { A: "(−2, 4)", B: "(4, −2)" },
            etiketYonu: { A: 45, B: 225 },
          },
          cozum: [
            "a) Grafiğin uç noktaları $(-2, 4)$ ve $(4, -2)$'dir. Eğim: $\\dfrac{-2 - 4}{4 - (-2)} = \\dfrac{-6}{6} = -1$.",
            "a) $f(x) = -x + b$ yaz ve $(-2, 4)$ noktasını yerine koy: $4 = -(-2) + b \\Rightarrow 4 = 2 + b \\Rightarrow b = 2$. Kural: $f(x) = -x + 2$.",
            "a) Kontrol: $f(4) = -4 + 2 = -2$; öteki uç da kuralı sağlar.",
            "b) Eğim negatif olduğundan $f$ azalandır; kapalı aralıkta en büyük ve en küçük değerini uç noktalarda alır: $f(-2) = 4$ ve $f(4) = -2$. Görüntü kümesi $[-2, 4]$.",
            "b) Görüntü kümesi burada tanım kümesiyle aynı aralık çıktı, çünkü uç noktalardan birinin apsisi ötekinin ordinatıdır: $(-2, 4)$ ve $(4, -2)$.",
            "b) Sıfırı: $-x + 2 = 0 \\Rightarrow x = 2$. $f$ azalan olduğundan $x < 2$ için pozitiftir. Tanım kümesi $-2$'den başlar; $x = 2$ için değer $0$ olduğundan $2$ hariçtir. Pozitif olduğu aralık $[-2, 2)$.",
            "c) $f(a) = -1 \\Rightarrow -a + 2 = -1 \\Rightarrow a = 3$. $3$ tanım kümesindedir.",
            "c) $a - 2 = 1$ de tanım kümesindedir: $f(a - 2) = f(1) = -1 + 2 = 1$.",
          ],
          cevap: "a) $f(x) = -x + 2$ · b) Görüntü kümesi $[-2, 4]$; pozitif olduğu aralık $[-2, 2)$ · c) $f(a - 2) = 1$",
          puanlama: "Kural (5), görüntü (3), pozitiflik (3), $a$ değeri (2), sonuç (2).",
        },
        {
          puan: 15,
          konu: "Mutlak değer fonksiyonları",
          cikti: "MAT.9.2.2",
          soru: "Gerçek sayılarda tanımlı $m(x) = |x - 1| - 3$ fonksiyonu veriliyor. a) $m$ fonksiyonunun grafiğini aşağıdaki koordinat sisteminde çiziniz. Minimum noktasını ve görüntü kümesini yazınız. b) Fonksiyonun azalan ve artan olduğu aralıkları belirleyiniz. c) $m(x) < 0$ eşitsizliğinin çözüm kümesini bulunuz.",
          izgara: { x: [-4, 6], y: [-4, 4] },
          cozum: [
            "a) Mutlak değerin içini sıfır yap: $x - 1 = 0 \\Rightarrow x = 1$ ve $m(1) = 0 - 3 = -3$. Grafiğin kırıldığı nokta $(1, -3)$'tür.",
            "a) Parçalı gösterim: $x < 1$ için $m(x) = -(x - 1) - 3 = -x - 2$; $x \\ge 1$ için $m(x) = x - 1 - 3 = x - 4$. Grafik, $(1, -3)$ noktasında birleşen iki doğrunun parçalarından oluşur.",
            "a) Her parça için bir nokta daha bul: $m(-4) = |-5| - 3 = 2$ ve $m(6) = |5| - 3 = 2$. $(-4, 2)$ ile $(1, -3)$ noktalarını, sonra $(1, -3)$ ile $(6, 2)$ noktalarını birleştir: V biçimindeki grafik çıkar.",
            "a) Kontrol için eksenleri kestiği noktalar: $|x - 1| = 3$ ise $x - 1 = 3$ veya $x - 1 = -3$, yani $x = 4$ veya $x = -2$; ayrıca $m(0) = |-1| - 3 = -2$. Grafik $(-2, 0)$, $(4, 0)$ ve $(0, -2)$ noktalarından geçer.",
            "a) $|x - 1| \\ge 0$ olduğundan $m(x) \\ge -3$'tür ve $m(1) = -3$. Minimum noktası $(1, -3)$, görüntü kümesi $[-3, \\infty)$.",
            "b) Grafik minimum noktasına kadar alçalır, sonra yükselir: $(-\\infty, 1]$ için azalan, $[1, \\infty)$ için artan.",
            "c) $m(x) < 0 \\Rightarrow |x - 1| - 3 < 0 \\Rightarrow |x - 1| < 3$. $|x - 1|$, sayı doğrusunda $x$ ile $1$ arasındaki uzaklıktır; $1$'e uzaklığı $3$'ten küçük olan sayılar $1 - 3 = -2$ ile $1 + 3 = 4$ arasındadır.",
            "c) Uçlar hariçtir: $m(-2) = 0$ ve $m(4) = 0$; $0 < 0$ yanlıştır. Çözüm kümesi $(-2, 4)$. Grafikte de aynısı görülür: grafiğin $x$ ekseninin altında kalan kısmı iki sıfırın arasındadır.",
          ],
          cozumSekli: {
            aciklama: "m(x) = |x − 1| − 3 grafiği: minimum noktası (1, −3); x eksenini (−2, 0) ve (4, 0), y eksenini (0, −2) noktasında kesen V",
            boyut: [320, 270],
            eksen: { x: [-4.6, 6.6], y: [-4.6, 4.6] },
            noktalar: { T: [1, -3], P: [-2, 0], Q: [4, 0], R: [0, -2] },
            egriler: [{ f: (x) => Math.abs(x - 1) - 3, x: [-4, 6], vurgu: true }],
            isaretli: ["T", "P", "Q", "R"],
            etiketMetni: { T: "(1, −3)", P: "(−2, 0)", Q: "(4, 0)", R: "(0, −2)" },
            etiketYonu: { T: 270, P: 45, Q: 135, R: 215 },
          },
          cevap: "a) Minimum noktası $(1, -3)$; görüntü kümesi $[-3, \\infty)$ · b) $(-\\infty, 1]$ için azalan, $[1, \\infty)$ için artan · c) $(-2, 4)$",
          puanlama: "Grafik (4), minimum noktası (2), görüntü (2), değişim aralıkları (4), eşitsizlik (3).",
        },
        {
          puan: 15,
          konu: "Doğrusal fonksiyon problemleri",
          cikti: "MAT.9.2.3",
          soru: "Bir mum yakıldıktan sonra boyu sabit hızla kısalmaktadır. Tabloda farklı zamanlarda ölçülen boyları verilmiştir. $$\\begin{array}{l|ccc} \\text{Geçen süre (saat)} & 1 & 3 & 5 \\\\ \\hline \\text{Mumun boyu (cm)} & 17 & 13 & 9 \\end{array}$$ a) Mumun bir saatte kaç santimetre kısaldığını ve ilk boyunu bulunuz. b) $t$ saat sonra mumun boyunu veren fonksiyonun kuralını yazınız. c) Mumun boyu 4 cm olduğunda söndürüldüğüne göre kaç saat yandığını bulunuz. Bu süreç için fonksiyonun tanım kümesini yazınız.",
          cozum: [
            "a) Tablodan iki sütun al: 1. saatte boy 17 cm, 3. saatte 13 cm'dir. $3 - 1 = 2$ saatte boy $17 - 13 = 4$ cm kısalmıştır; mum bir saatte $\\dfrac{4}{2} = 2$ cm kısalır.",
            "a) Kontrol: 3. saatten 5. saate de $13 - 9 = 4$ cm kısalmıştır.",
            "a) İlk boy, 1. saatteki boydan bir saatlik kısalma kadar fazladır: $17 + 2 = 19$ cm.",
            "b) Başlangıç değeri $19$, saatlik değişim $-2$'dir: $B(t) = 19 - 2t$.",
            "c) $19 - 2t = 4 \\Rightarrow 2t = 15 \\Rightarrow t = \\dfrac{15}{2} = 7{,}5$. Mum $7{,}5$ saat yanmıştır.",
            "c) $t$ en az $0$, en çok $\\dfrac{15}{2}$ olabilir: tanım kümesi $\\left[0, \\dfrac{15}{2}\\right]$.",
          ],
          cevap: "a) Saatte 2 cm; ilk boyu 19 cm · b) $B(t) = 19 - 2t$ · c) $7{,}5$ saat; tanım kümesi $\\left[0, \\dfrac{15}{2}\\right]$",
          puanlama: "Değişim (3), ilk boy (3), kural (3), süre (3), tanım kümesi (3).",
        },
        {
          puan: 10,
          konu: "Denklem ve eşitsizlik problemleri",
          cikti: "MAT.9.2.3",
          soru: "Bir okul kulübü rozet yaptıracaktır. A firması 180 TL hazırlık ücreti ve rozet başına 6 TL, B firması ise hazırlık ücreti almadan rozet başına 10 TL istemektedir. a) Kaç rozet için iki firmanın toplam ücretleri eşit olur? b) Kulübün bütçesi 500 TL'dir. A firmasının hem daha ucuz olduğu hem de bütçeyi aşmadığı rozet sayılarını eşitsizlik kurarak belirleyiniz.",
          cozum: [
            "Rozet sayısı $n$ olsun. A firmasının ücreti $180 + 6n$ TL, B firmasının ücreti $10n$ TL'dir.",
            "a) $180 + 6n = 10n \\Rightarrow 180 = 4n \\Rightarrow n = 45$. Kontrol: $180 + 6 \\cdot 45 = 450$ ve $10 \\cdot 45 = 450$.",
            "b) A daha ucuz olsun: $180 + 6n < 10n \\Rightarrow 180 < 4n \\Rightarrow n > 45$.",
            "b) Bütçe aşılmasın: $180 + 6n \\le 500 \\Rightarrow 6n \\le 320 \\Rightarrow n \\le \\dfrac{320}{6} = \\dfrac{160}{3}$. Burada $53 < \\dfrac{160}{3} < 54$'tür.",
            "b) Rozet sayısı tam sayıdır. $n > 45$ ve $n \\le \\dfrac{160}{3}$ koşullarını birlikte sağlayan tam sayılar $46, 47, \\dots, 53$'tür.",
            "b) Kontrol: 53 rozet için A'nın ücreti $180 + 6 \\cdot 53 = 498 \\le 500$; 54 rozet için $180 + 6 \\cdot 54 = 504 > 500$.",
          ],
          cevap: "a) 45 rozet · b) 46'dan 53'e kadar olan tam sayılar: 46, 47, 48, 49, 50, 51, 52, 53",
          puanlama: "Eşitlik ve sonuç (3), ucuzluk koşulu (3), bütçe koşulu (2), ortak tam sayı çözümü (2).",
        },
      ],
    },
    {
      no: 4,
      etiket: "Modelleme ve Problemler",
      not: "Grafiklerde eksenleri ve önemli noktaları belirtiniz. Özgün çalışmadır. Resmî MEB sınavı değildir.",
      sure: 40,
      sorular: [
        {
          puan: 10,
          konu: "Köklü ifadeler",
          cikti: "MAT.9.1.1",
          soru: "Kare biçimindeki iki panonun alanları $72\\ \\text{cm}^2$ ve $32\\ \\text{cm}^2$ olarak ölçülüyor. Panolar, alt kenarları aynı yatay doğru üzerinde olacak biçimde aralarında boşluk bırakılmadan yan yana yerleştiriliyor. a) Panoların kenar uzunluklarını en sade köklü biçimde yazınız. b) Toplam genişliğin 14 cm'den büyük olup olmadığını hesap makinesi kullanmadan gerekçelendiriniz.",
          cozum: [
            "a) Karenin alanı kenar uzunluğunun karesidir; kenar uzunluğu alanın kareköküdür: $\\sqrt{72}$ cm ve $\\sqrt{32}$ cm.",
            "a) Kök içlerini tam kare çarpanla yaz: $\\sqrt{72} = \\sqrt{36 \\cdot 2} = 6\\sqrt{2}$ ve $\\sqrt{32} = \\sqrt{16 \\cdot 2} = 4\\sqrt{2}$.",
            "b) Panolar boşluksuz yan yana durduğundan toplam genişlik kenar uzunluklarının toplamıdır: $6\\sqrt{2} + 4\\sqrt{2} = 10\\sqrt{2}$ cm.",
            "b) Katsayıyı kök içine taşı: $10\\sqrt{2} = \\sqrt{100 \\cdot 2} = \\sqrt{200}$. $14$'ü de kök olarak yaz: $14 = \\sqrt{196}$.",
            "b) $10\\sqrt{2}$ ve $14$ pozitiftir; pozitif iki sayıdan karesi büyük olan daha büyüktür. $(10\\sqrt{2})^2 = 200$ ve $14^2 = 196$; $200 > 196$ olduğundan $10\\sqrt{2} > 14$.",
          ],
          cevap: "a) $6\\sqrt{2}$ cm ve $4\\sqrt{2}$ cm · b) Toplam genişlik $10\\sqrt{2}$ cm'dir ve 14 cm'den büyüktür, çünkü $200 > 196$",
          puanlama: "İki kenar (4), toplam genişlik (2), gerekçeli karşılaştırma (4).",
        },
        {
          puan: 10,
          konu: "Gerçek sayılar ve aralıklar",
          cikti: "MAT.9.1.2",
          soru: "Bir serada sıcaklık $16\\,^\\circ\\text{C}$'nin altına düşmediğinde ve $24\\,^\\circ\\text{C}$'yi aşmadığında A bitkisi için uygundur. B bitkisi için sıcaklığın $19\\,^\\circ\\text{C}$'den yüksek ve $27\\,^\\circ\\text{C}$'den düşük olması gerekir. a) İki bitki için uygun sıcaklık aralıklarını ayrı ayrı yazınız. b) Her iki bitki için de uygun olan sıcaklıkları aralık biçiminde gösteriniz. c) Yalnız A bitkisine uygun sıcaklık aralığını belirleyiniz. $19\\,^\\circ\\text{C}$'nin bu aralıkta olup olmadığını açıklayınız.",
          cozum: [
            "a) Sıcaklığı $x$ ile göster (birim $^\\circ\\text{C}$). A bitkisi: sıcaklık $16$'nın altına düşmüyor ve $24$'ü aşmıyor, yani $16 \\le x \\le 24$. İki uç da dâhildir: $A = [16, 24]$.",
            "a) B bitkisi: sıcaklık $19$'dan yüksek ve $27$'den düşük, yani $19 < x < 27$. İki uç da hariçtir: $B = (19, 27)$.",
            "b) İki bitkiye de uygun sıcaklıklar kesişimdir. İki aralık $19$ ile $24$ arasında örtüşür. $19$, $B$'de yoktur: hariç. $24$ ikisinde de vardır: dâhil. $A \\cap B = (19, 24]$.",
            "c) Yalnız A bitkisine uygun sıcaklıklar, $A$'da olup $B$'de olmayanlardır: $A \\setminus B$. $A$'nın $16$ ile $19$ arasındaki kısmı kalır.",
            "c) $16$: $A$'da var, $B$'de yok; dâhil. $19$: $A$'da var ($16 \\le 19 \\le 24$); $B$'de yok, çünkü B bitkisi için sıcaklık $19$'dan yüksek olmalıdır; dâhil. $A \\setminus B = [16, 19]$.",
            "c) Yani $19\\,^\\circ\\text{C}$ bu aralıktadır: bu sıcaklık A bitkisine uygundur, B bitkisine uygun değildir.",
          ],
          cevap: "a) $A = [16, 24]$, $B = (19, 27)$ · b) $(19, 24]$ · c) $[16, 19]$; $19\\,^\\circ\\text{C}$ bu aralıktadır",
          puanlama: "İki aralık (4), kesişim (2), fark (2), sınır değer yorumu (2).",
        },
        {
          puan: 10,
          konu: "Sayı kümeleri",
          cikti: "MAT.9.1.3",
          soru: "Bir öğrenci, “İki tam sayının bölümü her zaman tam sayıdır.” iddiasında bulunuyor. Bölenin sıfır olmadığı biliniyor. a) İddiayı bir karşıt örnekle çürütünüz. b) Bölünen ve bölen rasyonel sayı olduğunda bölümün neden daima rasyonel olduğunu kesir gösteriminden yararlanarak açıklayınız.",
          cozum: [
            "a) $3$ ve $2$ tam sayıdır, bölen sıfır değildir; ama $3 : 2 = \\dfrac{3}{2}$ tam sayı değildir. Bu karşıt örnek iddiayı çürütür.",
            "b) Rasyonel sayı, payı ve paydası tam sayı olan, paydası sıfır olmayan bir kesirle yazılabilen sayıdır. Bölünen $\\dfrac{a}{b}$, bölen $\\dfrac{c}{d}$ olsun: $a, b, c, d$ tam sayıdır, $b \\ne 0$ ve $d \\ne 0$.",
            "b) Bölen sıfır olmadığından $c \\ne 0$'dır.",
            "b) Bir kesre bölmek, o kesrin ters çevrilmişiyle çarpmaktır: $$\\dfrac{a}{b} : \\dfrac{c}{d} = \\dfrac{a}{b} \\cdot \\dfrac{d}{c} = \\dfrac{a \\cdot d}{b \\cdot c}$$",
            "b) İki tam sayının çarpımı tam sayı olduğundan $a \\cdot d$ ve $b \\cdot c$ tam sayıdır. $b \\ne 0$ ve $c \\ne 0$ olduğundan $b \\cdot c \\ne 0$. Bölüm, paydası sıfır olmayan ve payı ile paydası tam sayı olan bir kesirdir; yani rasyoneldir.",
            "Not: $\\mathbb{Q}$ kümesinin bölme işlemine göre kapalı sayılmamasının nedeni sıfıra bölmenin tanımsız olmasıdır. Bu soruda bölen sıfır olamadığından o durum dışarıda kalır ve bölüm rasyonel çıkar.",
          ],
          cevap: "a) Örneğin $3 : 2 = \\dfrac{3}{2}$ tam sayı değildir · b) $\\dfrac{a}{b} : \\dfrac{c}{d} = \\dfrac{a \\cdot d}{b \\cdot c}$; pay ve payda tam sayı, payda sıfırdan farklı olduğundan bölüm rasyoneldir",
          puanlama: "Karşıt örnek (3), koşullar (2), bölme işlemi (3), gerekçe (2).",
        },
        {
          puan: 15,
          konu: "Doğrusal fonksiyonlar",
          cikti: "MAT.9.2.1",
          soru: "Bir dalgıç su yüzeyinin 6 m altından sabit hızla yükseliyor. İki dakika sonra yüzeyin 2 m altındadır. Su yüzeyi 0 m, yüzeyin altındaki konumlar negatif kabul ediliyor. a) Dalgıcın konumunu zamana bağlı olarak veren doğrusal fonksiyonun kuralını bulunuz. b) Yüzeye ulaşana kadar geçen süreyi bulunuz ve bu sürece ait grafiği aşağıdaki koordinat sisteminde çiziniz. c) Başlangıç ve bitiş anları dâhil olmak üzere tanım ve görüntü kümelerini yazınız.",
          izgara: { x: [0, 5], y: [-7, 1], adlar: ["t (dk)", "Konum (m)"] },
          cozum: [
            "a) Zamanı $t$ (dakika), konumu $h(t)$ (metre) ile göster. Başlangıçta $h(0) = -6$, iki dakika sonra $h(2) = -2$'dir.",
            "a) Dakikadaki değişim (eğim): $\\dfrac{-2 - (-6)}{2 - 0} = \\dfrac{4}{2} = 2$. Başlangıç değeri $-6$ olduğundan $h(t) = 2t - 6$.",
            "b) Yüzeyde konum $0$'dır: $2t - 6 = 0 \\Rightarrow t = 3$. Dalgıç 3 dakikada yüzeye ulaşır.",
            "b) Grafik için iki uç nokta: $(0, -6)$ ve $(3, 0)$. Süreç $t = 0$ ile $t = 3$ arasında olduğundan grafik bu iki noktayı birleştiren doğru parçasıdır; iki uç da dolu noktadır.",
            "c) Tanım kümesi: $0 \\le t \\le 3$, yani $[0, 3]$.",
            "c) Eğim pozitif olduğundan $h$ artandır; en küçük değeri $h(0) = -6$, en büyük değeri $h(3) = 0$'dır. Görüntü kümesi $[-6, 0]$.",
          ],
          cozumSekli: {
            aciklama: "Zaman–konum grafiği: (0, −6) noktasından (3, 0) noktasına yükselen doğru parçası; iki uç da dolu nokta",
            boyut: [250, 300],
            eksen: { x: [-0.8, 5.4], y: [-7.4, 1.4], adlar: ["t (dk)", "Konum (m)"] },
            noktalar: { A: [0, -6], B: [3, 0] },
            dogrular: [{ p: ["A", "B"], vurgu: true }],
            isaretli: ["A", "B"],
            etiketMetni: { A: "(0, −6)", B: "(3, 0)" },
            etiketYonu: { A: 350, B: 45 },
          },
          cevap: "a) $h(t) = 2t - 6$ · b) 3 dakika; grafik $(0, -6)$ ile $(3, 0)$ noktalarını birleştiren doğru parçasıdır · c) Tanım kümesi $[0, 3]$, görüntü kümesi $[-6, 0]$",
          puanlama: "Hız (3), kural (2), süre (2), grafik (4), tanım kümesi (2), görüntü kümesi (2).",
        },
        {
          puan: 15,
          konu: "Doğrusal fonksiyon problemleri",
          cikti: "MAT.9.2.3",
          soru: "Grafik, bir deponun boşaltılması sırasında geçen süre ile depoda kalan su miktarı arasındaki doğrusal ilişkiyi göstermektedir. Düşey eksende birim yüz litredir. a) Dakikada kaç litre su boşaltıldığını bulunuz. b) $t$ dakika sonra depoda kalan su miktarını litre cinsinden veren kuralı yazınız. c) Depoda en fazla 225 litre su kaldığı zaman aralığını depo boşalana kadar belirleyiniz.",
          sekil: {
            aciklama: "Zaman (dakika) ile depoda kalan su miktarı (yüz litre) grafiği: düşey ekseni 6'da, yatay ekseni 8'de kesen, alçalan doğru parçası",
            boyut: [300, 240],
            eksen: { x: [-0.8, 11], y: [-0.8, 7.2], adlar: ["t (dk)", "Su miktarı (yüz litre)"] },
            noktalar: { A: [0, 6], B: [8, 0] },
            dogrular: [{ p: ["A", "B"], vurgu: true }],
            isaretli: ["A", "B"],
            etiketMetni: { A: "6", B: "8" },
            etiketYonu: { A: 180, B: 270 },
          },
          cozum: [
            "a) Grafik düşey ekseni $6$'da keser: başlangıçta depoda $6 \\cdot 100 = 600$ litre su vardır. Yatay ekseni $8$'de keser: depo 8 dakikada boşalır.",
            "a) 8 dakikada 600 litre boşaldığına göre dakikada $\\dfrac{600}{8} = 75$ litre su boşaltılır.",
            "b) Başlangıç değeri $600$, dakikadaki değişim $-75$'tir: $S(t) = 600 - 75t$, $0 \\le t \\le 8$.",
            "b) Kontrol: $S(8) = 600 - 75 \\cdot 8 = 0$.",
            "c) $600 - 75t \\le 225 \\Rightarrow -75t \\le -375$.",
            "c) İki tarafı $-75$'e böl; negatif sayıya bölündüğü için eşitsizlik yön değiştirir: $t \\ge 5$.",
            "c) Depo $t = 8$'de boşaldığından $5 \\le t \\le 8$ olur. Zaman aralığı $[5, 8]$'dir. Kontrol: $S(5) = 600 - 375 = 225$.",
          ],
          cevap: "a) Dakikada 75 litre · b) $S(t) = 600 - 75t$ ($0 \\le t \\le 8$) · c) $[5, 8]$: 5. dakikadan 8. dakikaya kadar",
          puanlama: "Hız ve birim (4), kural (4), eşitsizlik (3), çözüm (2), zaman sınırları (2).",
        },
        {
          puan: 15,
          konu: "Mutlak değer fonksiyonları",
          cikti: "MAT.9.2.2",
          soru: "Düz bir yolun başlangıcı 0. kilometre, bitişi 8. kilometredir. Yolun 3. kilometresinde bir sağlık noktası vardır. a) $x$ konumunun sağlık noktasına uzaklığını veren $d$ fonksiyonunu mutlak değerle ifade edip grafiğini aşağıdaki koordinat sisteminde çiziniz. b) Uzaklığın en büyük değerini ve bu değerin alındığı konumu bulunuz. c) Sağlık noktasına uzaklığı en çok 2 km olan konumları aralık biçiminde yazınız.",
          izgara: { x: [0, 8], y: [0, 6], adlar: ["x (km)", "d(x) (km)"] },
          cozum: [
            "a) Sayı doğrusunda $x$ ile $3$ arasındaki uzaklık $|x - 3|$'tür. Yol 0. kilometreden 8. kilometreye kadar olduğundan $d(x) = |x - 3|$, tanım kümesi $[0, 8]$.",
            "a) Mutlak değerin içini sıfır yap: $x = 3$ ve $d(3) = 0$. Grafiğin kırıldığı nokta $(3, 0)$'dır. Parçalı gösterim: $0 \\le x < 3$ için $d(x) = -(x - 3) = 3 - x$; $3 \\le x \\le 8$ için $d(x) = x - 3$.",
            "a) Uçlardaki değerler: $d(0) = |-3| = 3$ ve $d(8) = |5| = 5$. $(0, 3)$ ile $(3, 0)$ noktalarını, sonra $(3, 0)$ ile $(8, 5)$ noktalarını doğru parçalarıyla birleştir. Grafik bu iki uçta biter.",
            "b) $d$, $[0, 3]$ için azalan, $[3, 8]$ için artandır; en büyük değer uçlardan birindedir. $d(0) = 3$ ve $d(8) = 5$ olduğundan en büyük uzaklık 5 km'dir ve 8. kilometrede alınır.",
            "c) Koşul: $|x - 3| \\le 2$. $3$'e uzaklığı en çok $2$ olan sayılar $3 - 2 = 1$ ile $3 + 2 = 5$ arasındadır. İşaret $\\le$ olduğundan uçlar dâhildir: $|1 - 3| = 2$ ve $|5 - 3| = 2$.",
            "c) Aralık $[1, 5]$'tir; tamamı yolun üzerindedir, çünkü $0 \\le 1$ ve $5 \\le 8$.",
          ],
          cozumSekli: {
            aciklama: "d(x) = |x − 3| grafiği, 0 ile 8 arasında: (0, 3), (3, 0) ve (8, 5) noktalarını birleştiren V",
            boyut: [320, 250],
            eksen: { x: [-0.8, 9.2], y: [-0.8, 6.6], adlar: ["x (km)", "d(x) (km)"] },
            noktalar: { A: [0, 3], B: [3, 0], C: [8, 5] },
            egriler: [{ f: (x) => Math.abs(x - 3), x: [0, 8], vurgu: true }],
            isaretli: ["A", "B", "C"],
            etiketMetni: { A: "(0, 3)", B: "(3, 0)", C: "(8, 5)" },
            etiketYonu: { A: 45, B: 270, C: 90 },
          },
          cevap: "a) $d(x) = |x - 3|$, $0 \\le x \\le 8$; grafik $(0, 3)$, $(3, 0)$ ve $(8, 5)$ noktalarını birleştirir · b) En büyük uzaklık 5 km, 8. kilometrede · c) $[1, 5]$",
          puanlama: "Kural (3), grafik (4), maksimum ve konum (4), aralık ve gerekçe (4).",
        },
        {
          puan: 15,
          konu: "Doğrusal fonksiyon problemleri",
          cikti: "MAT.9.2.3",
          soru: "İki atölyenin aynı tür defter için aldığı ücretler aşağıda verilmiştir. Her atölye bir kez sabit hazırlık ücreti ve her defter için sabit bir birim ücret almaktadır. $$\\begin{array}{l|ccc} \\text{Defter sayısı} & 10 & 20 & 30 \\\\ \\hline \\text{A atölyesi (TL)} & 260 & 420 & 580 \\\\ \\text{B atölyesi (TL)} & 340 & 460 & 580 \\end{array}$$ a) Her atölyenin $n$ defter için istediği toplam ücreti veren kuralı bulunuz. b) Bir öğrenci “30 defterde fiyatlar eşitse daha fazla defter aldığımızda da eşit olur.” diyor. Öğrencinin iddiasını tüm $n > 30$ değerleri için inceleyiniz.",
          cozum: [
            "a) A atölyesi: defter sayısı 10'dan 20'ye çıkınca ücret $420 - 260 = 160$ TL artıyor. Birim ücret $\\dfrac{160}{10} = 16$ TL'dir.",
            "a) 10 defterin birim ücretleri $10 \\cdot 16 = 160$ TL tutar; sabit ücret $260 - 160 = 100$ TL'dir. Kural: $A(n) = 100 + 16n$.",
            "a) B atölyesi: aynı aralıkta ücret $460 - 340 = 120$ TL artıyor. Birim ücret $\\dfrac{120}{10} = 12$ TL, sabit ücret $340 - 10 \\cdot 12 = 220$ TL'dir. Kural: $B(n) = 220 + 12n$.",
            "a) Üçüncü sütunla kontrol: $A(30) = 100 + 480 = 580$ ve $B(30) = 220 + 360 = 580$.",
            "b) İki ücretin farkına bak: $A(n) - B(n) = (100 + 16n) - (220 + 12n) = 4n - 120 = 4(n - 30)$.",
            "b) $n > 30$ ise $n - 30 > 0$, dolayısıyla $4(n - 30) > 0$'dır: 30'dan fazla her defter sayısında A atölyesi daha pahalı, B atölyesi daha ucuzdur. Örneğin $A(40) = 740$ ve $B(40) = 700$.",
            "b) Fark yalnızca $n = 30$ için sıfırdır; öğrencinin iddiası yanlıştır.",
          ],
          cevap: "a) $A(n) = 100 + 16n$, $B(n) = 220 + 12n$ · b) $A(n) - B(n) = 4(n - 30)$; $n > 30$ için fark pozitiftir, B atölyesi daha ucuzdur; iddia yanlıştır",
          puanlama: "Birim ücretler (4), sabit ücretler (4), kurallar (2), farkın işareti (3), yorum (2).",
        },
        {
          puan: 10,
          konu: "Eşitsizlik problemleri",
          cikti: "MAT.9.2.3",
          soru: "Bir okul gezisi için otobüsün toplam ücreti 3600 TL'dir. Geziye katılan her öğrenci 180 TL ödeyecektir. Her öğrenci için ayrıca 45 TL müze bileti alınacaktır. Otobüste öğrenciler için 32 koltuk ayrılmıştır. a) Toplanan paranın otobüs ve müze giderlerini karşılaması için gereken en az öğrenci sayısını eşitsizlik kurarak bulunuz. b) Kapasiteyi de dikkate alarak olası öğrenci sayılarını yazınız. Bulduğunuz en küçük sayının neden yeterli olduğunu ve bir eksiğinin neden yetmediğini gösteriniz.",
          cozum: [
            "a) Öğrenci sayısı $n$ olsun. Toplanan para $180n$ TL'dir; giderler otobüs için 3600 TL, müze biletleri için $45n$ TL'dir.",
            "a) $180n \\ge 3600 + 45n \\Rightarrow 135n \\ge 3600 \\Rightarrow n \\ge \\dfrac{3600}{135} = \\dfrac{80}{3}$.",
            "a) $26 < \\dfrac{80}{3} < 27$ ve öğrenci sayısı tam sayı olduğundan en az 27 öğrenci gerekir.",
            "b) Öğrenciler için 32 koltuk vardır: $n \\le 32$. Olası sayılar 27, 28, 29, 30, 31 ve 32'dir.",
            "b) 27 öğrenci: müze biletinden sonra öğrenci başına $180 - 45 = 135$ TL kalır. $27 \\cdot 135 = 3645$ TL, 3600 TL'lik otobüs ücretini karşılar.",
            "b) 26 öğrenci: $26 \\cdot 135 = 3510$ TL kalır; $3510 < 3600$ olduğundan otobüs ücretine yetmez.",
          ],
          cevap: "a) En az 27 öğrenci · b) 27, 28, 29, 30, 31, 32; 27 öğrenciyle biletlerden sonra 3645 TL kalır ve yeter, 26 öğrenciyle 3510 TL kalır ve yetmez",
          puanlama: "Eşitsizlik (3), alt sınır (2), olası sayılar (2), iki değerin kontrolü (3).",
        },
      ],
    },
    {
      no: 5,
      etiket: "Kılavuz Dağılımı",
      not: "Grafiklerde eksenleri ve önemli noktaları belirtiniz. Özgün çalışmadır. Resmî MEB sınavı değildir.",
      resmiTabloNotu:
        "Bu denemede her konudan gelen soru sayısı, MEB'in kılavuzundaki konu–soru dağılım tablosuna uyar. Soruları MEB değil, çözümebak hazırladı. Kılavuz hangi konunun 10, hangisinin 15 puan olduğunu söylemiyor; buradaki puanları biz seçtik.",
      sure: 40,
      sorular: [
        {
          puan: 10,
          konu: "Sayı kümelerinin özellikleri",
          cikti: "MAT.9.1.3",
          soru: "a) $\\dfrac{1}{3}$ ile $\\dfrac{1}{2}$ arasında bir rasyonel sayı bulunuz. b) “$a$ ve $b$ tam sayı ve $a < b$ ise $a^2 < b^2$ olur.” önermesinin yanlış olduğunu bir karşıt örnekle gösteriniz.",
          bosluk: 50,
          cozum: [
            "a) İki sayının ortalaması, ikisinin arasındadır. Önce topla: $\\dfrac{1}{3} + \\dfrac{1}{2} = \\dfrac{2}{6} + \\dfrac{3}{6} = \\dfrac{5}{6}$.",
            "a) Toplamı $2$'ye böl: $\\dfrac{5}{6} \\cdot \\dfrac{1}{2} = \\dfrac{5}{12}$. Kontrol: $\\dfrac{1}{3} = \\dfrac{4}{12}$, $\\dfrac{1}{2} = \\dfrac{6}{12}$ ve $\\dfrac{4}{12} < \\dfrac{5}{12} < \\dfrac{6}{12}$.",
            "b) Negatif bir sayı dene: $a = -5$ ve $b = 2$ tam sayıdır ve $-5 < 2$'dir.",
            "b) Kareleri: $(-5)^2 = 25$ ve $2^2 = 4$. $25 < 4$ yanlıştır. Koşul sağlandı ama sonuç sağlanmadı; önerme yanlıştır.",
          ],
          cevap: "a) Örneğin $\\dfrac{5}{12}$ (aradaki başka bir rasyonel sayı da olur) · b) Örneğin $a = -5$, $b = 2$: $-5 < 2$ ama $25 > 4$ (koşulu sağlayan başka bir karşıt örnek de olur)",
          puanlama: "Aradaki sayı (5), karşıt örnek (5).",
        },
        {
          puan: 10,
          konu: "İşlem özelliklerini cebirsel ifade etme",
          cikti: "MAT.9.1.4",
          soru: "$x^2 - 7x = 0$ eşitliği veriliyor. a) Dağılma özelliğinden yararlanarak eşitliğin sol tarafını iki çarpanın çarpımı biçiminde yazınız. b) “$a \\cdot b = 0$ ise $a = 0$ veya $b = 0$” önermesinden yararlanarak eşitliği sağlayan bütün gerçek sayıları bulunuz.",
          bosluk: 50,
          cozum: [
            "a) $x^2 = x \\cdot x$ ve $7x = 7 \\cdot x$ olduğundan $x$ iki terimde de çarpandır.",
            "a) Dağılma özelliğini tersten kullan: $x^2 - 7x = x \\cdot (x - 7)$.",
            "b) $x \\cdot (x - 7) = 0$. Çarpım $0$ olduğundan çarpanlardan en az biri $0$'dır: $x = 0$ veya $x - 7 = 0$.",
            "b) Buradan $x = 0$ veya $x = 7$ çıkar. Kontrol: $0^2 - 7 \\cdot 0 = 0$ ve $7^2 - 7 \\cdot 7 = 49 - 49 = 0$.",
          ],
          cevap: "a) $x \\cdot (x - 7) = 0$ · b) $x = 0$ veya $x = 7$",
          puanlama: "Çarpım biçimi (4), çarpanları sıfıra eşitleme (2), iki çözüm (4).",
        },
        {
          puan: 15,
          konu: "Doğrusal fonksiyonlar",
          cikti: "MAT.9.2.1",
          soru: "Gerçek sayılarda tanımlı $f(x) = x$ ve $g(x) = 2 \\cdot f(x + 1) - 4$ fonksiyonları veriliyor. a) $g$ fonksiyonunun kuralını en sade biçimde yazınız. b) $g$'nin grafiğini, eksenleri kestiği noktaları belirterek aşağıdaki koordinat sisteminde çiziniz.",
          izgara: { x: [-5, 5], y: [-4, 4] },
          bosluk: 50,
          cozum: [
            "a) $f$ her sayıyı kendisiyle eşler: $f(x + 1) = x + 1$.",
            "a) Yerine koy ve parantezi aç: $g(x) = 2(x + 1) - 4 = 2x + 2 - 4 = 2x - 2$.",
            "b) $y$ eksenini kestiği nokta: $g(0) = -2$, yani $(0, -2)$.",
            "b) $x$ eksenini kestiği nokta: $2x - 2 = 0 \\Rightarrow x = 1$, yani $(1, 0)$. Bu iki noktadan geçen doğruyu çiz.",
            "b) Kontrol için bir nokta daha: $g(3) = 6 - 2 = 4$. Doğru $(3, 4)$ noktasından da geçer.",
          ],
          cozumSekli: {
            aciklama: "g(x) = 2x − 2 doğrusu: (0, −2) ve (1, 0) noktalarından geçen, soldan sağa yükselen doğru",
            boyut: [320, 270],
            eksen: { x: [-5.6, 5.6], y: [-4.6, 4.6] },
            noktalar: { A: [0, -2], B: [1, 0] },
            egriler: [{ f: (x) => 2 * x - 2, x: [-1, 3], vurgu: true, metin: "g", metinX: 2.5, metinYonu: 150 }],
            isaretli: ["A", "B"],
            etiketMetni: { A: "(0, −2)", B: "(1, 0)" },
            etiketYonu: { A: 340, B: 315 },
          },
          cevap: "a) $g(x) = 2x - 2$ · b) $(0, -2)$ ve $(1, 0)$ noktalarından geçen doğru",
          puanlama: "Kural (5), eksenleri kestiği noktalar (6), grafik (4).",
        },
        {
          puan: 15,
          konu: "Doğrusal fonksiyonlar",
          cikti: "MAT.9.2.1",
          soru: "Aşağıda, tanım kümesi $[-3, 2]$ olan doğrusal $f$ fonksiyonunun grafiği verilmiştir. a) $f$ fonksiyonunun görüntü kümesini yazınız. b) $f$ fonksiyonunun kuralını bulunuz.",
          sekil: {
            aciklama: "Koordinat düzleminde (−3, 4) noktasından (2, −6) noktasına inen doğru parçası; iki ucu da dolu nokta",
            boyut: [250, 300],
            eksen: { x: [-5, 4.2], y: [-7.6, 5.4] },
            noktalar: { A: [-3, 4], B: [2, -6] },
            dogrular: [{ p: ["A", "B"], vurgu: true }],
            isaretli: ["A", "B"],
            etiketMetni: { A: "(−3, 4)", B: "(2, −6)" },
            etiketYonu: { A: 135, B: 270 },
          },
          bosluk: 60,
          cozum: [
            "a) Görüntü kümesini $y$ ekseninden oku. Grafiğin en yüksek noktası $(-3, 4)$, en alçak noktası $(2, -6)$'dır ve ikisi de grafiğe aittir. Görüntü kümesi $[-6, 4]$.",
            "b) Eğimi iki uçtan bul: $\\dfrac{-6 - 4}{2 - (-3)} = \\dfrac{-10}{5} = -2$.",
            "b) $f(x) = -2x + b$ yaz ve $(2, -6)$ noktasını yerine koy: $-6 = -4 + b \\Rightarrow b = -2$. Kural: $f(x) = -2x - 2$.",
            "b) Kontrol: $f(-3) = 6 - 2 = 4$. Öteki uç da kuralı sağlar.",
          ],
          cevap: "a) $[-6, 4]$ · b) $f(x) = -2x - 2$",
          puanlama: "Görüntü kümesi (5), eğim (5), kural (5).",
        },
        {
          puan: 10,
          konu: "Doğrusal fonksiyonlar",
          cikti: "MAT.9.2.1",
          soru: "Gerçek sayılarda tanımlı $h(x) = -6x + 12$ fonksiyonu veriliyor. a) $h$ fonksiyonunun artan mı, azalan mı olduğunu nedeniyle yazınız. b) $h$ fonksiyonunun pozitif olduğu aralığı bulunuz.",
          bosluk: 50,
          cozum: [
            "a) $x$'in katsayısı $-6$'dır ve $-6 < 0$'dır. $x$ büyüdükçe $h(x)$ küçülür; $h$ azalandır.",
            "b) Pozitif olması için $h(x) > 0$ olmalı: $-6x + 12 > 0 \\Rightarrow -6x > -12$.",
            "b) İki tarafı $-6$'ya böl; negatif sayıya böldüğün için eşitsizlik yön değiştirir: $x < 2$. Aralık $(-\\infty, 2)$.",
            "b) Kontrol: $h(0) = 12 > 0$ ve $h(3) = -6 < 0$.",
          ],
          cevap: "a) Azalan; $x$'in katsayısı $-6$ negatiftir · b) $(-\\infty, 2)$",
          puanlama: "Azalan olduğu ve nedeni (4), eşitsizlik (2), aralık (4).",
        },
        {
          puan: 15,
          konu: "Mutlak değer fonksiyonu",
          cikti: "MAT.9.2.2",
          soru: "Gerçek sayılarda tanımlı $m(x) = -|x + 1| + 3$ fonksiyonu veriliyor. a) $m$'nin grafiğini, eksenleri kestiği noktaları belirterek aşağıdaki koordinat sisteminde çiziniz. b) $m$'nin maksimum noktasını ve görüntü kümesini yazınız.",
          izgara: { x: [-6, 4], y: [-3, 5] },
          bosluk: 60,
          cozum: [
            "a) Mutlak değerin içini sıfır yap: $x + 1 = 0 \\Rightarrow x = -1$. $m(-1) = -0 + 3 = 3$. Grafiğin kırıldığı nokta $(-1, 3)$.",
            "a) $x$ eksenini kestiği noktalar: $-|x + 1| + 3 = 0 \\Rightarrow |x + 1| = 3$. Buradan $x + 1 = 3$ veya $x + 1 = -3$, yani $x = 2$ veya $x = -4$. Noktalar $(2, 0)$ ve $(-4, 0)$.",
            "a) $y$ eksenini kestiği nokta: $m(0) = -|1| + 3 = 2$, yani $(0, 2)$.",
            "a) $(-1, 3)$'ten başlayıp bir yanda $(-4, 0)$'dan, öteki yanda $(0, 2)$ ve $(2, 0)$'dan geçen iki kolu çiz. Baştaki eksi yüzünden ters V çıkar.",
            "b) Grafiğin en yüksek noktası $(-1, 3)$'tür: maksimum noktası budur. Kollar aşağıya doğru sınırsız uzanır; görüntü kümesi $(-\\infty, 3]$.",
          ],
          cozumSekli: {
            aciklama: "m(x) = −|x + 1| + 3 grafiği: maksimum noktası (−1, 3); x eksenini (−4, 0) ve (2, 0), y eksenini (0, 2) noktasında kesen ters V",
            boyut: [320, 270],
            eksen: { x: [-6.6, 4.8], y: [-3.6, 5.6] },
            noktalar: { T: [-1, 3], P: [-4, 0], Q: [2, 0], R: [0, 2] },
            egriler: [{ f: (x) => -Math.abs(x + 1) + 3, x: [-6, 4], vurgu: true }],
            isaretli: ["T", "P", "Q", "R"],
            etiketMetni: { T: "(−1, 3)", P: "(−4, 0)", Q: "(2, 0)", R: "(0, 2)" },
            etiketYonu: { T: 135, P: 135, Q: 45, R: 30 },
          },
          cevap: "a) $(-4, 0)$, $(2, 0)$ ve $(0, 2)$ noktalarından geçen, kırılma noktası $(-1, 3)$ olan ters V · b) Maksimum noktası $(-1, 3)$; görüntü kümesi $(-\\infty, 3]$",
          puanlama: "Eksenleri kestiği noktalar (6), grafik (4), maksimum noktası (2), görüntü kümesi (3).",
        },
        {
          puan: 15,
          konu: "Denklem ve eşitsizlik problemleri",
          cikti: "MAT.9.2.3",
          soru: "Grafik, aynı anda izlenmeye başlanan A ve B sıcak hava balonlarının yerden yüksekliklerinin 12 dakika boyunca zamana göre doğrusal değişimini göstermektedir. $t$ dakika sonra A balonunun yüksekliği $f(t)$, B balonunun yüksekliği $g(t)$ metredir. a) $f$ ve $g$ fonksiyonlarının kurallarını yazınız. b) Balonların kaçıncı dakikada aynı yükseklikte olduğunu denklem kurarak bulunuz.",
          sekil: {
            aciklama: "Zaman (dakika) ile yükseklik (metre) grafiği. A balonu: düşey ekseni 840'ta, yatay ekseni 12'de kesen, alçalan doğru parçası. B balonu: orijinden başlayıp 12. dakikada 600 metreye yükselen doğru parçası",
            boyut: [320, 240],
            // Düşey eksende 1 birim 100 metredir; etiketler gerçek değerleri yazar.
            eksen: { x: [-0.8, 15.6], y: [-0.8, 10], adlar: ["t (dk)", "Yükseklik (m)"] },
            noktalar: { P: [0, 8.4], Q: [12, 0], R: [12, 6], S: [0, 6] },
            dogrular: [
              { p: ["S", "R"], kesik: true },
              { p: ["R", "Q"], kesik: true },
            ],
            egriler: [
              { f: (x) => 8.4 - 0.7 * x, x: [0, 12], vurgu: true, metin: "A", metinX: 1.6, metinYonu: 45, duz: true },
              { f: (x) => 0.5 * x, x: [0, 12], vurgu: true, metin: "B", metinX: 9.8, metinYonu: 300, duz: true },
            ],
            isaretli: ["P", "Q", "R"],
            gizli: ["R"],
            etiketMetni: { P: "840", Q: "12", S: "600" },
            etiketYonu: { P: 180, Q: 270, S: 180 },
          },
          bosluk: 65,
          cozum: [
            "a) A balonu $840$ m yükseklikten başlar ve 12. dakikada yere iner. Dakikadaki değişim: $\\dfrac{0 - 840}{12 - 0} = -70$. Kural: $f(t) = 840 - 70t$.",
            "a) B balonu yerden, yani $0$ m'den başlar ve 12. dakikada $600$ m'ye çıkar. Dakikadaki değişim: $\\dfrac{600 - 0}{12 - 0} = 50$. Kural: $g(t) = 50t$. İki fonksiyonun da tanım kümesi $[0, 12]$'dir.",
            "b) Yükseklikler eşit olsun: $840 - 70t = 50t \\Rightarrow 840 = 120t \\Rightarrow t = 7$.",
            "b) Kontrol: $f(7) = 840 - 490 = 350$ ve $g(7) = 50 \\cdot 7 = 350$. 7. dakikada ikisi de 350 metrededir.",
          ],
          cevap: "a) $f(t) = 840 - 70t$, $g(t) = 50t$ ($0 \\le t \\le 12$) · b) 7. dakikada",
          puanlama: "İki kural (8), denklem (4), süre (3).",
        },
        {
          puan: 10,
          konu: "Denklem ve eşitsizlik problemleri",
          cikti: "MAT.9.2.3",
          soru: "Bataryası tam dolu ($\\%100$) olan bir robot süpürge, temizlediği her oda için tam dolu bataryanın $\\%7$'sini harcıyor. Robot hiçbir odayı yarım bırakmıyor ve batarya doluluğu $\\%20$'nin altına düşmeden şarja dönüyor. Robotun şarja dönmeden en çok kaç oda temizleyebileceğini eşitsizlik kurarak bulunuz.",
          bosluk: 50,
          cozum: [
            "$n$ oda temizlenince batarya doluluğu yüzde $100 - 7n$ olur. Burada $n$ oda sayısıdır, yani doğal sayıdır.",
            "“$\\%20$'nin altına düşmesin” demek en az $20$ demektir: $100 - 7n \\ge 20 \\Rightarrow -7n \\ge -80$.",
            "İki tarafı $-7$'ye böl; negatif sayıya böldüğün için eşitsizlik yön değiştirir: $n \\le \\dfrac{80}{7}$.",
            "$11 < \\dfrac{80}{7} < 12$'dir ve oda sayısı tam sayıdır. Robot en çok 11 oda temizler.",
            "Kontrol: $100 - 7 \\cdot 11 = 23 \\ge 20$; $100 - 7 \\cdot 12 = 16 < 20$.",
          ],
          cevap: "En çok 11 oda",
          puanlama: "Eşitsizlik (4), çözüm (3), tam sayı yorumu (3).",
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
    {
      no: 3,
      etiket: "Veri, Sayılar ve Fonksiyon",
      not: "Özgün çalışmadır. Resmî MEB sınavı değildir.",
      sure: 40,
      sorular: [
        {
          puan: 15,
          konu: "Dik üçgende trigonometrik oranlar",
          cikti: "MAT.10.1.1",
          soru: "Şekildeki $ABC$ üçgeninde $[AH] \\perp [BC]$, $|AB| = 20$ cm, $\\cos B = \\dfrac{4}{5}$ ve $\\tan C = 2$ olarak veriliyor. a) $|BH|$ ve $|AH|$ uzunluklarını bulunuz. b) $|HC|$ uzunluğunu bulunuz. c) $ABC$ üçgeninin alanını bulunuz.",
          sekil: {
            aciklama: "ABC üçgeninde A köşesinden BC kenarına inen AH yüksekliği; AB = 20",
            noktalar: { A: [16, 12], B: [0, 0], C: [22, 0], H: [16, 0] },
            cokgenler: [["A", "B", "C"]],
            dogrular: [{ p: ["A", "H"] }],
            dikler: [["A", "H", "C"]],
            kenarlar: [{ p: ["A", "B"], metin: "20" }],
            etiketYonu: { H: 270 },
          },
          cozum: [
            "a) $ABH$ üçgeni $H$'de diktir ve hipotenüsü $[AB]$'dir. $B$ açısının komşu dik kenarı $[BH]$ olduğundan $\\cos B = \\dfrac{|BH|}{|AB|}$.",
            "a) $\\dfrac{|BH|}{20} = \\dfrac{4}{5} \\Rightarrow |BH| = 16$ cm.",
            "a) Pisagor teoremi: $|AH|^2 = 20^2 - 16^2 = 400 - 256 = 144 \\Rightarrow |AH| = 12$ cm.",
            "b) $AHC$ üçgeni de $H$'de diktir. $C$ açısının karşı dik kenarı $[AH]$, komşu dik kenarı $[HC]$'dir: $\\tan C = \\dfrac{|AH|}{|HC|}$.",
            "b) $\\dfrac{12}{|HC|} = 2 \\Rightarrow |HC| = 6$ cm.",
            "c) $|BC| = |BH| + |HC| = 16 + 6 = 22$ cm.",
            "c) Alan $= \\dfrac{|BC| \\cdot |AH|}{2} = \\dfrac{22 \\cdot 12}{2} = 132$ cm².",
          ],
          cevap: "a) $|BH| = 16$ cm, $|AH| = 12$ cm · b) $|HC| = 6$ cm · c) $132$ cm²",
          puanlama: "$|BH|$ (3), $|AH|$ (3), $|HC|$ (4), $|BC|$ (2), alan (3).",
        },
        {
          puan: 10,
          konu: "Üçgende açıortay ve alan",
          cikti: "MAT.10.1.2, MAT.10.1.3",
          soru: "Şekildeki $ABC$ üçgeninde $[AD]$, $A$ açısının açıortayıdır. $|AB| = 15$ cm, $|AC| = 20$ cm ve $ABD$ üçgeninin alanı $60$ cm²'dir. a) $\\dfrac{|BD|}{|DC|}$ oranını bulunuz. b) $ABC$ üçgeninin alanını bulunuz. Alanlar arasında kurduğunuz ilişkinin nedenini açıklayınız.",
          sekil: {
            aciklama: "ABC üçgeninde A açısını iki eş açıya bölen ve BC kenarını D noktasında kesen AD açıortayı; AB = 15, AC = 20",
            noktalar: { A: [5.796, 13.835], B: [0, 0], C: [20.238, 0], D: [8.673, 0] },
            cokgenler: [["A", "B", "C"]],
            dogrular: [{ p: ["A", "D"] }],
            acilar: [
              { p: ["B", "A", "D"], yaricap: 24 },
              { p: ["D", "A", "C"], yaricap: 24 },
            ],
            kenarlar: [
              { p: ["A", "B"], metin: "15" },
              { p: ["A", "C"], metin: "20" },
            ],
            etiketYonu: { D: 270 },
          },
          cozum: [
            "a) İç açıortay, karşı kenarı diğer iki kenarın oranında böler: $\\dfrac{|BD|}{|DC|} = \\dfrac{|AB|}{|AC|} = \\dfrac{15}{20} = \\dfrac{3}{4}$.",
            "b) $ABD$ ve $ADC$ üçgenlerinin $[BD]$ ve $[DC]$ tabanları aynı doğru üzerindedir, tepeleri de ortak $A$ noktasıdır. Bu tabanlara ait yükseklikleri eşittir.",
            "b) Yükseklikleri eşit üçgenlerin alanları oranı, tabanları oranına eşittir: $\\dfrac{A(ABD)}{A(ADC)} = \\dfrac{|BD|}{|DC|} = \\dfrac{3}{4}$.",
            "b) $\\dfrac{60}{A(ADC)} = \\dfrac{3}{4} \\Rightarrow A(ADC) = \\dfrac{60 \\cdot 4}{3} = 80$ cm².",
            "b) $A(ABC) = 60 + 80 = 140$ cm².",
          ],
          cevap: "a) $\\dfrac{3}{4}$ · b) $140$ cm²; $ABD$ ile $ADC$ üçgenlerinin yükseklikleri eşit olduğundan alanları oranı tabanları oranına eşittir",
          puanlama: "Açıortay oranı (4), alanların oranı ve nedeni (3), $ADC$ üçgeninin alanı (2), toplam alan (1).",
        },
        {
          puan: 15,
          konu: "İki kategorik değişkenli veriler",
          cikti: "MAT.10.2.1",
          soru: "Bir okul kütüphanesinden bir ayda ödünç alınan 200 kitabın türü ve iade durumu aşağıdaki iki yönlü tabloda gösterilecektir. Veriler bu soru için düzenlenmiştir. $$\\begin{array}{l|cc|c} & \\text{Zamanında} & \\text{Geç} & \\text{Toplam} \\\\ \\hline \\text{Roman} & 84 & \\ldots & 120 \\\\ \\text{Bilim} & \\ldots & 8 & \\ldots \\\\ \\hline \\text{Toplam} & \\ldots & \\ldots & 200 \\end{array}$$ a) Tabloda boş bırakılan yerleri doldurunuz. b) Zamanında iade edilen romanların göreli sıklığını bulunuz. Ardından her kitap türü için zamanında iade edilmenin koşullu göreli sıklığını yüzde olarak hesaplayınız. c) Kitap türü ile iade durumu arasında bir ilişki olduğu söylenebilir mi? Yüzdeleri kullanarak gerekçelendiriniz.",
          cozum: [
            "a) Roman satırı: geç iade edilen $120 - 84 = 36$. Bilim satırının toplamı: $200 - 120 = 80$; zamanında iade edilen $80 - 8 = 72$.",
            "a) Sütun toplamları: zamanında $84 + 72 = 156$, geç $36 + 8 = 44$. Kontrol: $156 + 44 = 200$. $$\\begin{array}{l|cc|c} & \\text{Zamanında} & \\text{Geç} & \\text{Toplam} \\\\ \\hline \\text{Roman} & 84 & 36 & 120 \\\\ \\text{Bilim} & 72 & 8 & 80 \\\\ \\hline \\text{Toplam} & 156 & 44 & 200 \\end{array}$$",
            "b) Göreli sıklıkta hücredeki sayı, tablodaki bütün kitapların sayısına bölünür: $\\dfrac{84}{200} = 0{,}42$, yani $\\%42$.",
            "b) Kitap türüne göre koşullu göreli sıklıkta her tür kendi toplamına bölünür. Romanlarda: $\\dfrac{84}{120} \\cdot 100 = 70$, yani $\\%70$.",
            "b) Bilim kitaplarında: $\\dfrac{72}{80} \\cdot 100 = 90$, yani $\\%90$.",
            "c) Zamanında iade edilme yüzdesi romanlarda $\\%70$, bilim kitaplarında $\\%90$'dır. Yüzdeler iki türde belirgin biçimde farklı olduğundan bu verilerde kitap türü ile iade durumu arasında bir ilişki olduğu söylenebilir.",
            "c) Not: Karşılaştırmayı $84$ ile $72$ sayılarıyla yapma; iki türün toplamları eşit değildir. Bulunan ilişki, kitap türünün geç iadeye neden olduğunu da göstermez.",
          ],
          cevap: "a) Roman: geç 36 · Bilim: zamanında 72, toplam 80 · Toplam: zamanında 156, geç 44 · b) Göreli sıklık $0{,}42$ ($\\%42$); koşullu göreli sıklık romanlarda $\\%70$, bilim kitaplarında $\\%90$ · c) Evet; $\\%70$ ile $\\%90$ belirgin biçimde farklıdır",
          puanlama: "Tablodaki beş değer (5), göreli sıklık (2), iki koşullu göreli sıklık (4), yüzdeleri karşılaştırarak varılan sonuç (4).",
        },
        {
          puan: 15,
          konu: "Başkalarının oluşturduğu verileri inceleme",
          cikti: "MAT.10.2.2",
          soru: "Bir spor salonu, ankete kendi isteğiyle katılan 100 üyesine antrenman saatini ve gün içinde kendini dinç hissedip hissetmediğini soruyor. Veriler bu soru için düzenlenmiştir. $$\\begin{array}{l|cc|c} & \\text{Dinç} & \\text{Dinç değil} & \\text{Toplam} \\\\ \\hline \\text{Sabah} & 32 & 8 & 40 \\\\ \\text{Akşam} & 30 & 30 & 60 \\\\ \\hline \\text{Toplam} & 62 & 38 & 100 \\end{array}$$ Salon şu duyuruyu yapıyor: “Sabah antrenmanı, şehrimizde yaşayan insanların gün boyu dinç olmasını sağlar.” a) Sabah ve akşam gruplarında kendini dinç hissedenlerin yüzdesini bulunuz. Duyurunun dayanağını açıklayınız. b) Duyurudaki çıkarımda iki farklı hata ya da yanlılık belirleyiniz ve her birini gerekçelendiriniz. c) Bu verilerin desteklediği doğru bir sonuç cümlesi yazınız.",
          cozum: [
            "a) Her grubu kendi toplamına böl. Sabah: $\\dfrac{32}{40} \\cdot 100 = 80$, yani $\\%80$. Akşam: $\\dfrac{30}{60} \\cdot 100 = 50$, yani $\\%50$.",
            "a) Duyurunun dayanağı bu farktır: ankete katılanlar içinde dinç hissedenlerin oranı sabah grubunda daha yüksektir.",
            "b) Birinci hata, ilişkiyi neden-sonuç saymaktır. “Sağlar” sözü, dinçliğin nedeninin sabah antrenmanı olduğunu söylüyor. Tablo yalnızca iki değişkenin ilişkili olduğunu gösterir; uyku süresi, yaş ya da çalışma saatleri gibi başka etkenler incelenmemiştir.",
            "b) İkinci hata, sonucu bütün şehre genellemektir (genelleme yanılgısı). Ankete yalnızca bu salonun üyeleri, üstelik kendi isteğiyle katılmıştır. Örneklem şehirde yaşayanlar arasından rastgele seçilmediği için onları temsil etmeyebilir (örneklem yanlılığı).",
            "b) Başka doğru gerekçeler de kabul edilir. Örneğin dinçlik ölçülmemiş, kişilerin kendi beyanıyla belirlenmiştir; sabah grubundaki 40 kişiden 8'i kendini dinç hissetmediği hâlde duyuru kesin konuşmaktadır.",
            "c) Örnek cümle: “Ankete katılan üyelerde kendini dinç hissedenlerin oranı, sabah antrenman yapanlarda ($\\%80$) akşam yapanlardan ($\\%50$) yüksektir; bu veriler farkın nedenini göstermez.”",
            "c) Cümlen iki koşulu sağlamalıdır: yalnızca ankete katılanlardan söz etmeli ve neden-sonuç bildirmemelidir.",
          ],
          cevap: "a) Sabah $\\%80$, akşam $\\%50$; duyuru, sabah grubundaki oranın daha yüksek olmasına dayanıyor · b) İlişki neden-sonuç gibi sunulmuştur; gönüllü üyelerden elde edilen sonuç bütün şehre genellenmiştir (gerekçesi doğru olan başka hatalar da kabul edilir) · c) Ankete katılan üyelerde dinç hissetme oranı sabah grubunda daha yüksektir; veriler bunun nedenini göstermez (aynı koşulları sağlayan başka cümleler de kabul edilir)",
          puanlama: "İki yüzde (3), duyurunun dayanağı (2), gerekçeli iki hata, her biri 3 puan (6), katılanlarla sınırlı ve neden-sonuç bildirmeyen cümle (4). Genelleme yanılgısı ile örneklem yanlılığı, ayrı ayrı gerekçelendirilirse iki hata sayılır. Anahtardakinden farklı, gerekçesi doğru cevaplara da tam puan verilir.",
        },
        {
          puan: 10,
          konu: "Asal çarpanlar ve bölenler",
          cikti: "MAT.10.3.1",
          soru: "Bir öğrenci, “İki doğal sayıdan büyük olanın pozitif bölenlerinin sayısı da daha fazladır.” diyor. a) $156$ ve $245$ sayılarını asal çarpanlarına ayırınız. b) İki sayının pozitif bölen sayılarını bularak öğrencinin iddiasını değerlendiriniz. c) $156$ sayısının pozitif ve negatif olmak üzere kaç tane tam sayı böleni vardır?",
          cozum: [
            "a) $156 = 2 \\cdot 78 = 2 \\cdot 2 \\cdot 39 = 2^2 \\cdot 3 \\cdot 13$.",
            "a) $245 = 5 \\cdot 49 = 5 \\cdot 7^2$.",
            "b) Pozitif bölen sayısı, asal çarpanların üslerinin birer fazlasının çarpımıdır. $156$ için: $(2 + 1)(1 + 1)(1 + 1) = 12$.",
            "b) $245$ için: $(1 + 1)(2 + 1) = 6$.",
            "b) $245 > 156$ olduğu hâlde $245$'in pozitif bölen sayısı daha azdır: $6 < 12$. Bu karşıt örnek iddiayı çürütür; iddia yanlıştır.",
            "c) Her pozitif bölenin ters işaretlisi de bölendir; negatif bölen sayısı pozitif bölen sayısına eşittir: $2 \\cdot 12 = 24$.",
          ],
          cevap: "a) $156 = 2^2 \\cdot 3 \\cdot 13$, $245 = 5 \\cdot 7^2$ · b) $156$'nın 12, $245$'in 6 pozitif böleni vardır; iddia yanlıştır · c) 24",
          puanlama: "Asal çarpanlara ayırma (3), bölen sayıları (3), iddianın değerlendirilmesi (2), tam sayı bölenleri (2).",
        },
        {
          puan: 10,
          konu: "EBOB ve EKOK arasındaki ilişki",
          cikti: "MAT.10.3.2",
          soru: "a) $A$ ve $B$ pozitif tam sayıları için $\\text{EBOB}(A, B) = 14$, $\\text{EKOK}(A, B) = 420$ ve $A = 84$'tür. $B$ sayısını bulunuz. b) EBOB'u $14$, EKOK'u $100$ olan iki pozitif tam sayı bulunamaz. Bunun nedenini açıklayınız.",
          cozum: [
            "a) İki pozitif tam sayının çarpımı, EBOB'u ile EKOK'unun çarpımına eşittir: $84 \\cdot B = 14 \\cdot 420$.",
            "a) $B = \\dfrac{14 \\cdot 420}{84} = \\dfrac{420}{6} = 70$.",
            "a) Not (istenmiyor): $84 = 2^2 \\cdot 3 \\cdot 7$ ve $70 = 2 \\cdot 5 \\cdot 7$ olduğundan $\\text{EBOB} = 2 \\cdot 7 = 14$ ve $\\text{EKOK} = 2^2 \\cdot 3 \\cdot 5 \\cdot 7 = 420$ çıkar; sonuç doğrudur.",
            "b) EBOB sayıların ikisini de böler, yani sayıların ikisi de $14$'ün katıdır. EKOK da bu sayıların katıdır. O hâlde EKOK, $14$'ün katı olmalıdır.",
            "b) $100 = 14 \\cdot 7 + 2$ olduğundan $100$, $14$'ün katı değildir. Böyle iki sayı bulunamaz.",
          ],
          cevap: "a) $B = 70$ · b) EKOK, EBOB'un katı olmak zorundadır; $100$ ise $14$'ün katı değildir",
          puanlama: "Çarpım bağıntısı (3), $B$ sayısı (3), EKOK'un EBOB'un katı olduğunu açıklama (3), sonuç (1).",
        },
        {
          puan: 10,
          konu: "Bölünebilme ve kalan",
          cikti: "MAT.10.3.3",
          soru: "Bir matbaada basılan broşürlerin sayısı, dört basamaklı $27a6$ doğal sayısıdır. Broşürler 9'arlı destelere ayrıldığında 5 broşür artıyor. a) $a$ rakamını bulunuz. b) Aynı sayıda broşür 5'erli ve 8'erli destelere ayrılsaydı kaçar broşür artardı? Bölünebilme kurallarından yararlanınız. c) Broşürler 3'erli destelere ayrılsaydı kaç broşür artardı? Cevabınızı, 9 ile bölümünden kalanı kullanarak açıklayınız.",
          cozum: [
            "a) Bir sayının 9 ile bölümünden kalan, rakamları toplamının 9 ile bölümünden kalana eşittir. Rakamlar toplamı: $2 + 7 + a + 6 = 15 + a$.",
            "a) $a$ bir rakam olduğundan $15 + a$ en az $15$, en çok $24$'tür. Bu aralıkta 9 ile bölümünden kalanı $5$ olan tek sayı $23$'tür: $15 + a = 23 \\Rightarrow a = 8$. Sayı $2786$'dır.",
            "b) 5 ile bölümünden kalan için birler basamağına bak: $6 = 5 \\cdot 1 + 1$. 1 broşür artardı.",
            "b) 8 ile bölümünden kalan için son üç basamağa bak: $786 = 8 \\cdot 98 + 2$. 2 broşür artardı.",
            "c) Sayının 9 ile bölümünden kalan $5$ olduğundan sayı $9k + 5$ biçimindedir ($k$ bir doğal sayı).",
            "c) $9k + 5 = 3 \\cdot (3k + 1) + 2$. Kalan $2$'dir; 2 broşür artardı.",
          ],
          cevap: "a) $a = 8$ · b) 5'erli destelerde 1, 8'erli destelerde 2 broşür · c) 2 broşür; $9k + 5 = 3(3k + 1) + 2$",
          puanlama: "Rakamlar toplamı ve $a$ (4), 5 ile kalan (1), 8 ile kalan (2), 3 ile kalan ve açıklaması (3).",
        },
        {
          puan: 15,
          konu: "Fonksiyon olma şartları",
          cikti: "MAT.10.4.1",
          soru: "Aşağıda, tanım kümesi $[-4, 5]$ ve değer kümesi $\\mathbb{R}$ olarak verilen $f$ ilişkisinin grafiği iki doğru parçasından oluşmaktadır. Dolu noktalar grafiğe aittir, içi boş noktalar ait değildir. a) $f$ ilişkisi bu tanım kümesiyle bir fonksiyon mudur? Gerekçesiyle açıklayınız. b) Tanım kümesinden tek bir sayı çıkarılarak $f$'nin fonksiyon olması sağlanıyor. Bu sayıyı ve fonksiyonun görüntü kümesini bulunuz. c) Tanım kümesi b şıkkındaki gibiyken değer kümesi $\\mathbb{R}$ yerine $[-1, 3]$ alınsaydı $f$ yine fonksiyon olur muydu? Gerekçesiyle açıklayınız.",
          sekil: {
            aciklama: "Koordinat düzleminde iki doğru parçası: biri (−4, −1) dolu noktasından (2, 2) içi boş noktasına yükseliyor, öteki (2, 4) içi boş noktasından (5, 1) dolu noktasına iniyor",
            boyut: [310, 230],
            eksen: { x: [-5.6, 7.2], y: [-2.6, 5.6] },
            noktalar: { A: [-4, -1], B: [2, 2], C: [2, 4], D: [5, 1] },
            dogrular: [
              { p: ["A", "B"], vurgu: true },
              { p: ["C", "D"], vurgu: true },
            ],
            isaretli: ["A", "D"],
            bosNoktalar: ["B", "C"],
            etiketMetni: { A: "(−4, −1)", B: "(2, 2)", C: "(2, 4)", D: "(5, 1)" },
            etiketYonu: { A: 270, B: 315, C: 45, D: 45 },
          },
          cozum: [
            "Önce şartı yaz: tanım kümesindeki her elemanın değer kümesinde bir ve yalnız bir karşılığı olmalıdır.",
            "a) $x = 2$'ye bak: $(2, 2)$ ve $(2, 4)$ noktalarının ikisi de içi boştur, grafikte apsisi $2$ olan nokta yoktur. $2 \\in [-4, 5]$ olduğu hâlde karşılığı yoktur; $f$ fonksiyon değildir.",
            "b) Karşılığı olmayan tek sayı $2$'dir. $2$ çıkarılınca tanım kümesi $[-4, 2) \\cup (2, 5]$ olur. Bu kümedeki her $x$ yalnızca bir parçanın üzerindedir ve tek bir karşılığı vardır; $f$ fonksiyon olur.",
            "b) Birinci parçada $y$ değerleri $-1$'den (dâhil) $2$'ye (hariç) kadardır: $[-1, 2)$. İkinci parçada $1$'den (dâhil) $4$'e (hariç) kadardır: $[1, 4)$.",
            "b) Görüntü kümesi bu ikisinin birleşimidir: $[-1, 2) \\cup [1, 4) = [-1, 4)$.",
            "c) Görüntü kümesindeki her sayı değer kümesinde bulunmalıdır. İkinci parça $3$'ten büyük değerler de alır; örneğin $3{,}5 \\in [-1, 4)$, ama $3{,}5 \\notin [-1, 3]$.",
            "c) Görüntüsü $3{,}5$ olan $x$ değerinin yeni değer kümesinde karşılığı kalmaz. $f$ bu değer kümesiyle fonksiyon olmaz.",
          ],
          cevap: "a) Fonksiyon değildir; $x = 2$'nin karşılığı yoktur · b) $2$ çıkarılır; görüntü kümesi $[-1, 4)$ · c) Olmaz; ikinci parçanın $3$'ten büyük değerleri $[-1, 3]$ kümesinde değildir",
          puanlama: "Gerekçeli karar (5), çıkarılan sayı (2), görüntü kümesi (4), değer kümesine göre gerekçeli karar (4).",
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

/** The deneme to send a student to first: the one that follows the official table, else the first. */
export function onerilenDeneme(slug: string): Deneme | undefined {
  const denemeler = getDenemeler(slug);
  return denemeler.find((d) => d.resmiTabloNotu) ?? denemeler[0];
}

/** Public path of the generated PDF. */
export function denemePdfPath(slug: string, no: number): string {
  return `/yazili/${slug}-deneme-${no}.pdf`;
}

/** The same paper without the answer key, with a QR code to the solutions page. */
export function denemeOgrenciPdfPath(slug: string, no: number): string {
  return `/yazili/${slug}-deneme-${no}-ogrenci.pdf`;
}
