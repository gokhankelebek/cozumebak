// ─────────────────────────────────────────────────────────────────────────────
// çözümebak — YAZILI SINAVLAR MANIFEST (1. dönem 1. yazılı / "Birinci Yazılılar")
//
// One entry per grade (9–12). The hub (/yazili-sinavlar) and each grade page
// (/yazili-sinavlar/<slug>) derive title, konu kapsamı, traps, plan, FAQ and
// JSON-LD from here. `kapsam` links to live lesson pages where they exist; items
// with `soon: true` are Maarif topics whose konu anlatımı is on the way, shown
// honestly rather than linked to a missing page.
//
// Factual framing is verified against MEB ÖDSGM's 2026-2027 "Ülke Geneli Ortak
// Yazılı Sınav Takvimi" and the Türkiye Yüzyılı Maarif Modeli matematik
// programı (tymm.meb.gov.tr). Key point: lise matematik 1. dönem 1. yazılı is a
// SCHOOL-level ortak sınav (okul düzeyinde), scheduled by each school within the
// November window and announced at least a week ahead — NOT a ülke geneli ortak
// sınav. The only ülke geneli matematik exams all year are 9. sınıf (6 Ocak
// 2027, 1. dönem 2. yazılı) and 10. sınıf (9 Haziran 2027, 2. dönem 2. yazılı).
//
// 1. dönem 2. yazılı, 10. and 11. sınıf: still okul geneli, but held through
// MEB's Ortak Yazılı Sınav Sistemi (OYSS) on a date MEB set, 12 Ocak 2027 Salı
// (announcement of 22 Aralık 2026, meb.gov.tr haber 42933). 12. sınıf is not in
// OYSS; its school still sets the date.
// ─────────────────────────────────────────────────────────────────────────────

import type { Track } from "@/lib/curriculum";
import { getOrnekSorular } from "@/lib/yazili-ornek";

/** Shared exam-season facts, true for every grade. */
export const SEASON = {
  year: "2026-2027",
  term: "1. Dönem 1. Yazılı",
  // Okul geneli 1. yazılı penceresi: kasımın ilk yarısı. Kesin tarih okul/zümre
  // tarafından belirlenir ve en az bir hafta önceden duyurulur.
  windowLabel: "Kasım ayının ilk yarısı",
  mazeretLabel: "23–27 Kasım 2026",
};

/** Per-exam facts: which written exam of the term this is. */
export const SINAVLAR = {
  1: {
    term: "1. Dönem 1. Yazılı",
    kisa: "1. Yazılı",
    windowLabel: "Kasım ayının ilk yarısı",
    mazeret:
      "Sınavı kaçırırsan mazeret sınavları genelde kasımın son haftasında yapılır; kesin tarihi yine okulun duyurur.",
    planBaslik: "İki haftalık çalışma planı",
    planSure: "2 haftalık",
  },
  2: {
    term: "1. Dönem 2. Yazılı",
    kisa: "2. Yazılı",
    // Tarihini okulun belirlediği 2. yazılı (12. sınıf): dönem bitmeden (22 Ocak
    // 2027) tamamlanır. 9, 10 ve 11. sınıfın tarihi MEB'den; kendi girdilerinde.
    windowLabel: "Aralık sonu – ocak ilk yarısı",
    mazeret:
      "Sınavı kaçırırsan mazeret sınavı dönem bitmeden (22 Ocak 2027) yapılır; tarihini okulun duyurur.",
    planBaslik: "Üç haftalık çalışma planı",
    planSure: "3 haftalık",
  },
} as const;

export interface KapsamItem {
  /** Curriculum topic slug → links to /konular/<topic>. */
  topic?: string;
  /** Display label when there is no live lesson yet (Maarif's new topics). */
  label?: string;
  /** true = konu anlatımı henüz yok; shown with a "yakında" note. */
  soon?: boolean;
  /** 2. yazılıda: true = bu sınavla yeni gelen konu (1. yazılıda yoktu). */
  yeni?: boolean;
  /** One line on what the exam asks from this topic. */
  not: string;
}

export interface Tuzak {
  baslik: string;
  aciklama: string;
}

export interface PlanAdimi {
  aralik: string; // "1. hafta", "Son 3 gün" …
  is: string;
}

export interface Sss {
  soru: string;
  cevap: string;
}

export interface EkAnlatim {
  baslik: string;
  icerik: string;
}

export interface YaziliGrade {
  slug: string; // → /yazili-sinavlar/<slug>
  /** Which written exam of the 1st term (default 1). */
  sinav?: 1 | 2;
  /** Overrides the exam window chip (e.g. a fixed nationwide date). */
  windowLabel?: string;
  /** Bu sınavın mazeret notu, SINAVLAR'daki genel nottan farklıysa. */
  mazeret?: string;
  /** Overrides the note under the scope heading. Also hides the "Kapsam birikimlidir" sentence. */
  kapsamNotu?: string;
  grade: "9" | "10" | "11" | "12";
  track: Track;
  gradeLabel: string; // "9. Sınıf"
  /** Maarif theme(s) this exam covers, for the eyebrow. */
  tema: string;
  lead: string;
  /** Grade-specific timing / ülke-geneli note. */
  takvimNotu: string;
  kapsam: KapsamItem[];
  /**
   * Short inline mini-lessons for brand-new Maarif topics that have no lesson
   * page yet (e.g. 11. sınıf serpme diyagramı & korelasyon). Without these, the
   * "Yakında" kapsam items would be a dead end — the student is told they're
   * tested on topics they can't study anywhere on the site.
   */
  ekAnlatim?: EkAnlatim[];
  nasilSorulur: string[];
  tuzaklar: Tuzak[];
  plan: PlanAdimi[];
  sss: Sss[];
  /** Related soru-tipleri slugs that have a KB, for extra internal links. */
  soruTipleri?: string[];
  /** Örnek soruların resmî dağılımdan farkı gibi, örnek bölümünün başında görünen not. */
  ornekNotu?: string;
  /** Aynı not, denemeler için (sınıf sayfası ve deneme sayfaları; PDF'e basılmaz). */
  denemeNotu?: string;
  /** Çalışma planı başlığı, SINAVLAR'daki genel başlıktan farklıysa. */
  planBaslik?: string;
}

export const YAZILILAR: YaziliGrade[] = [
  // ── 9. Sınıf ───────────────────────────────────────────────────────────────
  {
    slug: "9-sinif-matematik-1-yazili",
    grade: "9",
    track: "9",
    gradeLabel: "9. Sınıf",
    tema: "Sayılar",
    lead: "Lise matematiğinin ilk yazılısı, aslında bir konu sınavından çok bir alışma sınavıdır: ortaokuldan gelen işlem gücünün üstüne kümeler, gerçek sayılar ve üslü–köklü ifadelerin dilini kurar. Bu dört başlık sağlam oturursa yılın geri kalanı çok daha kolay akar.",
    takvimNotu:
      "9. sınıf matematik 1. yazılısı okul düzeyinde ortak sınavdır; tarihini okul kasım ayının ilk yarısında belirleyip en az bir hafta önceden duyurur. (Dikkat: 9. sınıfın ülke geneli ortak matematik sınavı 6 Ocak 2027'de, yani 1. dönemin ikinci yazılısında yapılır — bu ilk yazılı değildir.)",
    kapsam: [
      { topic: "kumelerde-temel-kavramlar", not: "Sayı kümeleri ($\\mathbb{N}$, $\\mathbb{Z}$, $\\mathbb{Q}$, $\\mathbb{R}$), küme işlemleri (birleşim, kesişim, fark, tümleyen) ve Venn şemasıyla eleman sayısı." },
      { topic: "gercek-sayilar", not: "Gerçek sayı kümeleri, sayı doğrusu, aralık gösterimi ve mutlak değerin temeli." },
      { topic: "uslu-ifadeler-9", not: "Üs kuralları, negatif ve sıfır üs, bilimsel gösterim ve üslü ifadelerde sadeleştirme." },
      { topic: "koklu-ifadeler-9", not: "Rasyonel üs, kök kuralları, dereceleri farklı köklerle işlem ve paydayı rasyonel yapma." },
    ],
    nasilSorulur: [
      "Küme sorularının çoğu, kelime problemine gömülü eleman sayısı sorusudur: iki–üç kümeli Venn şeması kurup $s(A \\cup B)$ formülünü uygulatır.",
      "Gerçek sayılarda sık çıkan tip, bir aralığı eşitsizlik ya da mutlak değerle verip sayı doğrusunda göstertmektir.",
      "Üslü ve köklü ifadeler neredeyse her zaman 'sadeleştir / eşit olanı bul' biçiminde, tek bir kural hatasını yakalamak için kurulur.",
    ],
    tuzaklar: [
      { baslik: "Fark ile tümleyeni karıştırmak", aciklama: "A\\B ile A' farklı kümelerdir; soruyu okurken hangisinin istendiğini işaretle." },
      { baslik: "Negatif tabanda parantez", aciklama: "$(-2)^4$ ile $-2^4$ aynı değildir: ikincisinde üs yalnızca 2'ye uygulanır, eksi en sonda gelir — yani $-2^4 = -(2^4) = -16$ iken $(-2)^4 = 16$." },
      { baslik: "Aralıkta açık/kapalı uç", aciklama: "$>$ ile $\\ge$ farkı, uç noktayı dahil edip etmemeyi değiştirir — çözümü tümden kaydırır." },
      { baslik: "Paydayı rasyonel yapmadan bırakmak", aciklama: "Köklü ifadelerde cevap genelde paydada kök kalmayacak biçimde beklenir; eşini bulamayınca buradan şaşılır." },
    ],
    plan: [
      { aralik: "1. hafta", is: "Kümeler ve gerçek sayıları bitir; her konunun çözümlü sorularından 15–20 soru çöz, yanlışları not et." },
      { aralik: "2. hafta", is: "Üslü ve köklü ifadelere geç; kural tablosunu tek sayfaya çıkar, her kural için 5 soru çöz." },
      { aralik: "Son 3 gün", is: "Dört konudan karışık 30 soruluk bir deneme çöz; sadece yanlış çıkan kuralları tekrar et." },
    ],
    sss: [
      { soru: "9. sınıf matematik 1. yazılı ne zaman?", cevap: "Okul düzeyinde ortak sınav olduğu için tarihini okul belirler; genelde kasım ayının ilk yarısında yapılır ve en az bir hafta önceden duyurulur. Kesin tarihi okulunun duyurularından ve e-Okul'dan takip et." },
      { soru: "Hangi konulardan sorumluyum?", cevap: "Sayılar temasının ilk başlıkları: kümeler, gerçek sayılar, üslü ifadeler ve köklü ifadeler. Kesin kapsam okulun yıllık planına göre biraz değişebilir." },
      { soru: "Sınav test mi, klasik mi olacak?", cevap: "Çoğu okul yazılısı açık uçlu (klasik) ve çözüm adımlarının puanlandığı sorulardan oluşur; bazı okullar karma yapar. Her adımı yazmayı alışkanlık hâline getir." },
    ],
    soruTipleri: ["kumelerde-temel-kavramlar", "gercek-sayilar", "uslu-ifadeler-9", "koklu-ifadeler-9"],
  },
  // ── 10. Sınıf ──────────────────────────────────────────────────────────────
  {
    slug: "10-sinif-matematik-1-yazili",
    grade: "10",
    track: "10",
    gradeLabel: "10. Sınıf",
    tema: "Geometrik Şekiller",
    lead: "Maarif Modeli'yle 10. sınıf matematiği, çoğu öğrencinin beklediği gibi sayılarla değil, geometriyle başlıyor. İlk yazılının kalbi üçgen: dik üçgende trigonometrik oranlar, yardımcı elemanlar, alan ve sinüs–kosinüs teoremleri. Bunu baştan bilmek, yanlış konuya çalışmanı önler.",
    takvimNotu:
      "10. sınıf matematik 1. yazılısı okul düzeyinde ortak sınavdır; tarihini okul kasım ayının ilk yarısında belirler ve önceden duyurur. (10. sınıfın ülke geneli ortak matematik sınavı çok daha sonra, 9 Haziran 2027'de yapılır — bu ilk yazılıyla karıştırma.)",
    kapsam: [
      { topic: "dik-ucgen-trigonometri-10", not: "Dik üçgende sin, cos, tan oranları; özel üçgenler (30-60-90, 45-45-90) ve temel özdeşlikler." },
      { topic: "ucgende-yardimci-elemanlar-10", not: "Kenarortay, açıortay, yükseklik ve kenar orta dikme; bunların uzunluk bağıntıları." },
      { topic: "ucgende-alan-10", not: "Alan formülleri (taban–yükseklik, iki kenar–sinüs) ve alan oranı problemleri." },
      { topic: "sinus-kosinus-teoremi-10", not: "Herhangi bir üçgende kenar–açı ilişkisi için sinüs ve kosinüs teoremlerinin uygulanması." },
    ],
    nasilSorulur: [
      "Dik üçgen soruları çoğu zaman özel açılarla (30-60-90, 45-45-90) kurulur; oranları ezbere değil, iki temel üçgenden türeterek bil.",
      "Alan soruları iki yüzlüdür: ya doğrudan alan ister ya da iki üçgenin alan oranından bir uzunluğu çözdürür.",
      "Sinüs–kosinüs teoremi soruları, dik olmayan üçgende 'eldeki üç bilgiden dördüncüyü bul' mantığıyla gelir; hangi teoremin hangi veriye uyduğunu seçmek işin yarısıdır.",
    ],
    tuzaklar: [
      { baslik: "Özel üçgen oranını yanlış yerleştirmek", aciklama: "30-60-90 üçgeninde karşı/komşu kenarları karıştırmak en sık net kaybı; üçgeni her seferinde çizip etiketle." },
      { baslik: "Kosinüs teoreminde işaret", aciklama: "$a^2 = b^2 + c^2 - 2bc \\cdot \\cos A$ formülünde eksi terimi atlamak klasik hatadır; geniş açıda cos negatiftir, bunu da gözden kaçırma." },
      { baslik: "Yardımcı elemanları karıştırmak", aciklama: "Kenarortay, açıortay ve yükseklik farklı noktalarda kesişir ve farklı bağıntılara uyar; hangisinin sorulduğunu önce netleştir." },
      { baslik: "Alan formülü seçimi", aciklama: "Verilenler iki kenar ve aralarındaki açıysa $\\frac{1}{2} \\cdot a \\cdot b \\cdot \\sin C$ formülü işini bitirir; taban–yükseklik aramaya kalkma." },
    ],
    plan: [
      { aralik: "1. hafta", is: "Dik üçgende trigonometri ve yardımcı elemanları bitir; iki temel özel üçgeni ezberden değil, çizerek kur." },
      { aralik: "2. hafta", is: "Üçgende alan ve sinüs–kosinüs teoremlerini çalış; her tipten 10'ar soru çöz." },
      { aralik: "Son 3 gün", is: "Karışık 25 soruluk üçgen denemesi çöz; hangi teoremi ne zaman seçtiğini kendi cümlenle yaz." },
    ],
    sss: [
      { soru: "10. sınıf matematik 1. yazılı hangi konulardan?", cevap: "Maarif Modeli'nde 10. sınıf yılı Geometrik Şekiller temasıyla başladığı için ilk yazılı üçgen ağırlıklıdır: dik üçgende trigonometri, yardımcı elemanlar, alan ve sinüs–kosinüs teoremleri. Kesin kapsam için okulun yıllık planına bak." },
      { soru: "Neden sayılarla değil geometriyle başlıyoruz?", cevap: "Yeni Maarif Modeli programında 10. sınıfın tema sırası değişti; yıl Geometrik Şekiller ve İstatistiksel Araştırma Süreci ile açılıyor, Sayılar teması daha sonra geliyor." },
      { soru: "1. yazılı ne zaman yapılacak?", cevap: "Okul düzeyinde ortak sınav olduğu için tarihini okul belirler; genelde kasımın ilk yarısında yapılır ve en az bir hafta önceden duyurulur." },
      { soru: "Sınav test mi, klasik mi olacak?", cevap: "Çoğu okul yazılısı açık uçlu (klasik) ve çözüm adımlarının puanlandığı sorulardan oluşur; bazı okullar karma yapar. Geometride her adımı ve çizimi göstermeyi alışkanlık hâline getir." },
    ],
    soruTipleri: ["dik-ucgen-trigonometri-10", "ucgende-yardimci-elemanlar-10", "ucgende-alan-10", "sinus-kosinus-teoremi-10"],
  },
  // ── 11. Sınıf ──────────────────────────────────────────────────────────────
  {
    slug: "11-sinif-matematik-1-yazili",
    grade: "11",
    track: "11",
    gradeLabel: "11. Sınıf",
    tema: "İstatistiksel Araştırma Süreci + Geometrik Şekiller",
    lead: "11. sınıfta en büyük sürpriz burada: Maarif Modeli'yle yıl trigonometriyle değil, İstatistiksel Araştırma Süreci ve Dörtgenler ile başlıyor. Trigonometri, üstel–logaritma ve fonksiyonlar bu yıl var ama daha sonraki temalarda — ilk yazılıya girmez. Yanlış konuya çalışmamak için bunu bilmek kritik.",
    takvimNotu:
      "11. sınıf matematik 1. yazılısı okul düzeyinde ortak sınavdır; tarihini okul kasımın ilk yarısında belirler ve önceden duyurur. 11. sınıfın bu yıl ülke geneli ortak matematik sınavı yoktur; tüm matematik yazılıları okul düzeyindedir.",
    kapsam: [
      { label: "İki nicel değişken ve serpme diyagramı", soon: true, not: "İki nicel değişken arasındaki ilişkiyi serpme diyagramıyla gösterme ve okuma — Maarif'in 11. sınıfa yeni getirdiği başlık." },
      { label: "Korelasyon katsayısı", soon: true, not: "İlişkinin yönü ve gücü; korelasyonun nedensellik anlamına gelmediğini ayırt etme." },
      { topic: "dortgenler-tyt", not: "Özel dörtgenler (paralelkenar, eşkenar dörtgen, yamuk, deltoid, kare, dikdörtgen), hiyerarşileri; kenar, açı, köşegen ve alan." },
      { topic: "veri-istatistik-tyt", not: "Veri okuma, merkezî eğilim ve yayılım ölçüleri — istatistik temasının zeminini tazelemek için." },
    ],
    ekAnlatim: [
      {
        baslik: "Serpme diyagramı nasıl okunur?",
        icerik:
          "Serpme diyagramı (saçılım grafiği), iki nicel değişkeni bir koordinat düzleminde nokta nokta gösterir: her veri çifti bir nokta olur. Grafiğe bakarken iki şeyi ayrı ayrı oku. Yön: noktalar soldan sağa yükseliyorsa ilişki pozitiftir (biri artarken diğeri de artar), alçalıyorsa negatiftir. Güç: noktalar hayalî bir doğruya ne kadar yakın toplanmışsa ilişki o kadar güçlü, ne kadar dağınıksa o kadar zayıftır; her yöne bir bulut gibi saçılmışsa ilişki yok demektir. Sınavdaki tipik soru sana bir serpme diyagramı verip 'bu ilişki pozitif mi negatif mi, güçlü mü zayıf mı' diye sorar — hesap değil, okuma ister.",
      },
      {
        baslik: "Korelasyon katsayısı (r) ne anlatır?",
        icerik:
          "Korelasyon katsayısı $r$, serpme diyagramındaki ilişkiyi tek bir sayıya indirir ve her zaman $-1$ ile $+1$ arasındadır. İşareti yönü verir: $r$ pozitifse ilişki artan, negatifse azalandır. Mutlak değeri gücü verir: $r$, $+1$ veya $-1$'e yaklaştıkça ilişki güçlenir; 0'a yaklaştıkça zayıflar, 0 ise doğrusal ilişki yok demektir. Örneğin $r = -0{,}9$ güçlü ve negatif, $r = 0{,}2$ ise zayıf ve pozitif bir ilişkidir. En kritik nokta: güçlü bir korelasyon bile nedensellik kanıtlamaz. Dondurma satışı ile boğulma vakaları birlikte artar; sebep biri değil, ikisini birden etkileyen sıcak havadır. Sınav tam da bu ayrımı ölçmeyi sever.",
      },
    ],
    nasilSorulur: [
      "İstatistik soruları hesap kadar yorum ister: bir serpme diyagramı verilir, ilişkinin yönünü (pozitif/negatif) ve gücünü (zayıf/güçlü) okuman beklenir.",
      "Korelasyonun en sevilen çeldiricisi mantık sorusudur: 'iki değişken birlikte artıyorsa biri diğerinin sebebidir' önermesinin neden yanlış olduğunu göstertir.",
      "Dörtgen soruları özel dörtgen hiyerarşisi üstüne kurulur: bir karenin aynı anda hangi dörtgenlerin özelliklerini taşıdığını bilmek doğru/yanlış tablosunu çözer.",
    ],
    tuzaklar: [
      { baslik: "Korelasyon = nedensellik sanmak", aciklama: "Güçlü bir ilişki bile bir değişkenin diğerine sebep olduğunu kanıtlamaz; sınavın tam da yakaladığı hata budur." },
      { baslik: "Dörtgen hiyerarşisini atlamak", aciklama: "Kare hem eşkenar dörtgen hem dikdörtgendir; 'her eşkenar dörtgen karedir' gibi tersine önermeler tuzaktır." },
      { baslik: "Serpme diyagramında gücü yönle karıştırmak", aciklama: "Yön (artan/azalan) ile güç (noktaların çizgiye yakınlığı) ayrı şeylerdir; ikisini birlikte ama ayrı ayrı oku." },
      { baslik: "Trigonometriye çalışıp ilk yazılıya girmemek", aciklama: "Eski programda 11. sınıf trigonometriyle başlardı; Maarif'te trigonometri 1. yazılı kapsamında değildir." },
    ],
    plan: [
      { aralik: "1. hafta", is: "İstatistiksel araştırma sürecini çalış: serpme diyagramı okuma, korelasyonun yön ve gücü, nedensellik ayrımı." },
      { aralik: "2. hafta", is: "Dörtgenlere geç; özel dörtgenlerin hiyerarşisini tek bir şemaya çıkar ve her dörtgenden soru çöz." },
      { aralik: "Son 3 gün", is: "Yorum ağırlıklı karışık sorular çöz; her istatistik sorusunda 'yön mü güç mü soruluyor' diye kendine sor." },
    ],
    sss: [
      { soru: "11. sınıf matematik 1. yazılı hangi konulardan?", cevap: "Maarif Modeli'nde 11. sınıf yılı İstatistiksel Araştırma Süreci ve Geometrik Şekiller (dörtgenler, çokgenler) ile başlar; ilk yazılı bu iki temadan sorumludur. Trigonometri ve üstel–logaritma bu yılın sonraki temalarıdır, ilk yazılıya girmez." },
      { soru: "Trigonometri 1. yazılıda çıkmıyor mu?", cevap: "Hayır. Eski programda 11. sınıf trigonometriyle başlardı, ama yeni Maarif Modeli'nde trigonometri daha sonraki 'Nicelikler ve Değişimler' temasındadır; ilk yazılı İstatistik ve Dörtgenler üzerinedir." },
      { soru: "Korelasyon konusunun anlatımı sitede var mı?", cevap: "Serpme diyagramı ve korelasyon, Maarif'in 11. sınıfa yeni getirdiği başlıklar. İkisinin de kısa anlatımını bu sayfadaki 'Yeni konular — kısa anlatım' bölümünde bulabilirsin; ayrıntılı konu anlatımları da hazırlanıyor." },
      { soru: "Sınav test mi, klasik mi olacak?", cevap: "Çoğu okul yazılısı açık uçlu (klasik) ve çözüm adımlarının puanlandığı sorulardan oluşur; bazı okullar karma yapar. Özellikle istatistik yorumunda ve dörtgen ispatlarında her adımı yazmayı alışkanlık hâline getir." },
    ],
    soruTipleri: ["dortgenler-tyt"],
  },
  // ── 12. Sınıf ──────────────────────────────────────────────────────────────
  {
    slug: "12-sinif-matematik-1-yazili",
    grade: "12",
    track: "12",
    gradeLabel: "12. Sınıf",
    tema: "Üstel ve Logaritmik Fonksiyonlar",
    lead: "12. sınıf, matematiğe en ağır başlayan sınıftır: yıl üstel ve logaritmik fonksiyonlarla açılır ve ilk yazılı doğrudan buradan gelir. İyi haber, bu blok aynı zamanda YKS'nin istikrarlı konularından biri — ilk yazılıya çalışırken sınava da çalışmış olursun.",
    takvimNotu:
      "12. sınıf matematik 1. yazılısı okul düzeyinde ortak sınavdır; tarihini okul kasımın ilk yarısında belirler ve önceden duyurur. 12. sınıf ülke geneli ortak sınavlara girmez; tüm yazılılar okul düzeyindedir.",
    kapsam: [
      { topic: "ustel-fonksiyon", not: "Üstel fonksiyonun tanımı, grafiği, artan/azalan durumu ve üstel denklemlerde taban eşitleme." },
      { topic: "logaritma-fonksiyonu", not: "Logaritmanın tanımı, logaritma kuralları, taban değiştirme ve tanım kümesi koşulları." },
      { topic: "logaritmali-denklemler", not: "Logaritmik denklem ve eşitsizlikler; çözümü tanım kümesine göre eleme." },
    ],
    nasilSorulur: [
      "Üstel denklemlerin büyük kısmı 'iki tarafı aynı tabana getir, üsleri eşitle' mantığıyla çözülür; tabanı eşitleyemediğin yerde logaritma devreye girer.",
      "Logaritma sorularının çoğu kural uygulaması ve taban değiştirmedir; bir özdeşliği görememek tüm soruyu kilitler.",
      "Logaritmik denklemlerde cevap bulunduktan sonra mutlaka tanım kümesi kontrolü ister — bu adım atlanınca yanlış şık hazır bekler.",
    ],
    tuzaklar: [
      { baslik: "Tanım kümesini unutmak", aciklama: "$\\log(f(x))$ için $f(x) > 0$ olmalı; denklemi çözüp kökü tanım kümesinde kontrol etmeyen öğrenci fazladan kök kabul eder." },
      { baslik: "Taban ve argüman koşulu", aciklama: "Logaritmanın tabanı pozitif ve 1'den farklı olmalı; bu koşulu göz ardı etmek sahte çözüm üretir." },
      { baslik: "Üslü–logaritma geçişinde hata", aciklama: "$a^x = b \\Leftrightarrow x = \\log_a b$ dönüşümünü ters çevirmek sık yapılan bir karıştırmadır." },
      { baslik: "log çarpımı toplama açarken", aciklama: "log(a+b) ile log a + log b aynı değildir; kural yalnızca çarpım/bölümde geçerlidir." },
    ],
    plan: [
      { aralik: "1. hafta", is: "Üstel fonksiyon ve denklemleri bitir; taban eşitleme ve üstel eşitsizliklerden bol soru çöz." },
      { aralik: "2. hafta", is: "Logaritma kuralları, taban değiştirme ve logaritmik denklemlere geç; her kuraldan 5 soru çöz." },
      { aralik: "Son 3 gün", is: "Üstel + logaritma karışık 30 soruluk deneme; her logaritmik denklemde tanım kümesi kontrolünü alışkanlık yap." },
    ],
    sss: [
      { soru: "12. sınıf matematik 1. yazılı hangi konulardan?", cevap: "Yıl üstel ve logaritmik fonksiyonlarla başladığı için ilk yazılı bu bloktandır: üstel fonksiyon ve denklemler, logaritma kavramı ve kuralları, logaritmik denklem ve eşitsizlikler. Kesin kapsam okulun yıllık planına göre değişebilir." },
      { soru: "12. sınıf Maarif Modeli'ne geçti mi?", cevap: "Hayır. Maarif Modeli 12. sınıfa 2027-2028'de gelecek; 2026-2027'de 12. sınıf hâlâ önceki programdadır. Bu yüzden türev ve integral de bu yıl sınavlarda ve YKS 2027'de geçerlidir." },
      { soru: "İlk yazılıya çalışmak YKS'ye de yarar mı?", cevap: "Evet. Üstel ve logaritma, AYT'nin istikrarlı bloklarından biri; ilk yazılı için kurduğun zemin doğrudan YKS netine döner." },
      { soru: "Sınav test mi, klasik mi olacak?", cevap: "Çoğu okul yazılısı açık uçlu (klasik) ve çözüm adımlarının puanlandığı sorulardan oluşur; bazı okullar karma yapar. Özellikle logaritmik denklemlerde tanım kümesi kontrolünü de yazıya dök." },
    ],
    soruTipleri: ["ustel-fonksiyon-ayt", "logaritma-kavrami-ayt", "logaritmik-denklem-ayt"],
  },
];

// ── 1. Dönem 2. Yazılı ───────────────────────────────────────────────────────
// Scope follows MEB's 2026-2027 konu–soru dağılım tabloları (2nd-exam columns):
// for 10-12 the exam is cumulative, so 1st-exam topics return next to the new ones
// (`yeni: true`). 9. sınıf is the nationwide exam of 6 Ocak 2027: one distribution,
// no senaryo. That entry follows MEB's kılavuz (Ek-2, s. 12-13; the link is
// KILAVUZ_9 in lib/yazili-senaryo.ts), and its kapsam is ordered by question count.
YAZILILAR.push(
  // ── 9. Sınıf ───────────────────────────────────────────────────────────────
  {
    slug: "9-sinif-matematik-2-yazili",
    sinav: 2,
    windowLabel: "6 Ocak 2027 Çarşamba · ülke geneli",
    mazeret:
      "Geçerli bir mazeretin olduğu için sınava giremezsen mazeret sınavına girersin. Mazeret sınavı 15 Ocak 2027 Cuma günü yapılır. Velin, sınava neden katılmadığını sınav tarihinden itibaren en geç 5 iş günü içinde okul müdürlüğüne yazılı olarak bildirmelidir.",
    kapsamNotu:
      "MEB'in kılavuzu yayımlandı; soru sayıları kılavuzdaki tablodan. “Yeni” etiketi ikinci temayı, Nicelikler ve Değişimler'i gösterir. Üslü ifadeler, köklü ifadeler, aralıklar ve küme işlemleri tabloda yok, yani bunların kendi sorusu yok. Yine de başka bir sorunun içinde araç olarak gerekebilirler: örneğin bir görüntü kümesini aralık gösterimiyle yazarken.",
    grade: "9",
    track: "9",
    gradeLabel: "9. Sınıf",
    tema: "Sayılar + Nicelikler ve Değişimler",
    lead: "9. sınıfın ikinci matematik yazılısı sıradan bir okul sınavı değil: soruları MEB'in hazırladığı ülke geneli ortak sınav. 8 açık uçlu sorunun 6'sı Nicelikler ve Değişimler temasından geliyor: doğrusal fonksiyonlar, mutlak değer fonksiyonları, denklem ve eşitsizlik problemleri. Kalan 2 soru Sayılar temasından: sayı kümelerinin özellikleri ve gerçek sayıların işlem özellikleri.",
    takvimNotu:
      "9. sınıf matematik 1. dönem 2. yazılısı ülke geneli ortak sınavdır ve 6 Ocak 2027 Çarşamba günü yapılır. Sınav 40 dakika sürer. Tam gün öğretim yapan okullarda ve ikili öğretimin sabahçı grubunda 10.30–11.10, öğlenci grubunda 14.30–15.10 arasındadır. Milletlerarası özel öğretim kurumları, MEB'in yurt dışındaki okulları, akşam liseleri, mesleki eğitim merkezleri ve matematiğin yabancı dille okutulduğu 9. sınıf şubeleri bu sınava girmez. Özel eğitim okulları (kaynaştırma yoluyla eğitim yapılanlar hariç) ve özel eğitim sınıfları da girmez.",
    kapsam: [
      { topic: "dogrusal-fonksiyonlar-9", yeni: true, not: "8 sorunun 3'ü. $f(x) = x$ referans fonksiyonu ve ondan türetilen $g(x) = a \\cdot f(x \\pm r) \\pm k$ fonksiyonları: tanım ve görüntü kümesi, işaret, sıfır, artan ya da azalan olma, maksimum ve minimum noktaları, bire birlik; grafikten kurala, kuraldan grafiğe geçiş. Bazı okullarda 1. yazılıda da sorulmuş olabilir." },
      { topic: "birinci-derece-problemler-9", yeni: true, not: "8 sorunun 2'si. Doğrusal fonksiyonlarla kurulan denklem ve eşitsizlik problemleri: $f(x) = g(x)$, $f(x) < g(x)$, $|f(x)| \\le k$ gibi. Çözümde cebir, grafik ve işaret tablosu kullanılır." },
      { topic: "mutlak-deger-fonksiyonlari-9", yeni: true, not: "8 sorunun 1'i. $m(x) = \\pm|ax \\pm b| \\pm c$ biçimindeki fonksiyonlar: grafik, nitel özellikler (görüntü kümesi, sıfır, en küçük ya da en büyük değer, artan ve azalan olduğu aralıklar) ve parçalı gösterim." },
      { topic: "gercek-sayilar", not: "Sayılar temasındaki 2 sorunun ikisi için de 1. bölümü çalış. 8 sorunun 1'i sayı kümelerinin özelliklerinden (kapalılık, karşıt örnek), 1'i işlem özelliklerini cebirsel ifade etmeden (değişme, birleşme, dağılma, birim ve ters eleman). Dersin aralıklarla ilgili bölümlerinin kendi sorusu yok." },
      { topic: "kumelerde-temel-kavramlar", not: "Kendi başına ayrı bir soru değil; 8 sorunun 1'i olan sayı kümelerinin özellikleri sorusuna hazırlık. Sayı kümeleri bölümünü çalış: $\\mathbb{N}$, $\\mathbb{Z}$, $\\mathbb{Q}$, $\\mathbb{R}$ ve irrasyonel sayılar." },
      { topic: "mantik-onermeler-9", not: "Kendi başına ayrı bir soru değil; 8 sorunun 1'i olan işlem özellikleri sorusunun dili. Önermeler, bağlaçlar (ve, veya, ise, ancak ve ancak) ve niceleyiciler (her, bazı) gerekiyor." },
      { topic: "carpanlara-ayirma-tyt", not: "Bu da aynı işlem özellikleri sorusu için; ayrı bir soru değil. TYT dersi olduğundan hepsi gerekmiyor: 1. bölümü (ortak çarpan) ve 3. bölümden yalnızca tam kare ile iki kare farkını çalış." },
      { topic: "uslu-ifadeler-9", not: "Tabloda yok, kendi sorusu yok. Başka bir sorunun içinde işlem yaparken gerekebilir." },
      { topic: "koklu-ifadeler-9", not: "Tabloda yok, kendi sorusu yok. Başka bir sorunun içinde işlem yaparken gerekebilir." },
    ],
    nasilSorulur: [
      "8 sorunun hepsi açık uçludur: 4 soru 10'ar, 4 soru 15'er puan, toplam 100. Her sorunun puanı sonunda yazar. Kılavuz, hangi konunun kaç puan olduğunu söylemiyor.",
      "Ayrı bir cevap kâğıdı yok. Cevabını soru kâğıdında, sorunun altındaki alana siyah kurşun kalemle yazarsın. İstediğin sorudan başlayabilirsin.",
      "Bundan sonrakiler resmî bir soru listesi değil, öğretim programına göre hazırlık önerimizdir.",
      "Doğrusal fonksiyonda grafikten kuralı yaz, kuraldan grafiği çiz. Sonra aynı fonksiyonun sıfırını, işaretini, artan mı azalan mı olduğunu ve görüntü kümesini bul.",
      "Problemlerde her nicelik için bir doğrusal fonksiyon kur. Eşit oldukları yeri denklemle, birinin ötekinden küçük olduğu aralığı eşitsizlikle bul; sonucu grafikten kontrol et.",
      "Mutlak değer fonksiyonunda grafiği çiz, görüntü kümesini yaz ve kuralı parçalı gösterimle ifade et.",
      "Sayı kümelerinde üç özelliğe bak: sıralı olma, arada olma ve kapalılık. Arada olma, kümedeki her farklı iki sayının arasında aynı kümeden başka bir sayı bulunmasıdır: $\\mathbb{Q}$ kümesinde sağlanır, $\\mathbb{Z}$ kümesinde sağlanmaz ($6$ ile $7$ arasında tam sayı yoktur). Doğru önermeyi ispatlamaya, yanlış önermeyi karşıt örnekle çürütmeye çalış.",
      "İşlem özelliklerini sembolle yaz ve sözle oku: “Her $a, b \\in \\mathbb{R}$ için $a + b = b + a$” gibi. Yutan elemanı ($a \\cdot 0 = 0$) ve şu çıkarımı da bil: $a \\cdot b = 0$ ise $a$ ve $b$ sayılarından en az biri $0$'dır.",
    ],
    tuzaklar: [
      { baslik: "Eşitsizlikte yönü çevirmemek", aciklama: "İki tarafı negatif bir sayıyla çarpar ya da bölersen eşitsizlik yön değiştirir: $-2x < 6$ ise $x > -3$." },
      { baslik: "Eğimi ters hesaplamak", aciklama: "Eğim dikey değişimin yatay değişime oranıdır: $\\dfrac{y_2 - y_1}{x_2 - x_1}$. Pay ile paydayı yer değiştirmek en sık hatadır." },
      { baslik: "Mutlak değerde tek durumu yazmak", aciklama: "$|x - 2| = 5$ denkleminin iki çözümü vardır: $x - 2 = 5$ ve $x - 2 = -5$. İkisini de çöz: $x = 7$ veya $x = -3$." },
      { baslik: "Yalnızca sonucu yazmak", aciklama: "Soruları MEB hazırlar, ama kâğıdını okulundaki öğretmenler değerlendirir. Adımlarını, okuyan herkesin izleyebileceği açıklıkta yaz. İşlem adımı yazılmamış doğru sonuç, tam puan getirmeyebilir." },
      { baslik: "Birkaç örneği ispat sanmak", aciklama: "“İki doğal sayının farkı doğal sayıdır.” önermesi $9 - 4 = 5$ için tutar, ama $4 - 11 = -7$ bir karşıt örnektir; önerme yanlıştır. Tek karşıt örnek, “her” diyen bir önermeyi çürütür. Birkaç uygun örnek ise bütün sayılar için ispat olmaz." },
      { baslik: "Kare açılımında orta terimi unutmak", aciklama: "$(a + b)^2$ ile $a^2 + b^2$ özdeş değildir; doğrusu $(a + b)^2 = a^2 + 2ab + b^2$. Örneğin $(x + 5)^2 = x^2 + 10x + 25$." },
    ],
    planBaslik: "10 günlük çalışma planı",
    plan: [
      { aralik: "İlk 4 gün", is: "Doğrusal fonksiyonlar (3 soru). Eğim, grafik çizme, grafikten kural yazma ve nitel özellikler. Her grafiği elle çiz." },
      { aralik: "Sonraki 3 gün", is: "Denklem ve eşitsizlik problemleri (2 soru) ile mutlak değer fonksiyonu (1 soru). Bir problemi hem cebirle hem grafikle çöz; mutlak değer fonksiyonunu parçalı gösterimle yaz." },
      { aralik: "Sonraki 2 gün", is: "Sayı kümelerinin özellikleri (1 soru) ve işlem özellikleri (1 soru). Kapalılık ve karşıt örnek, önermeler ve niceleyiciler, tam kare ve iki kare farkı." },
      { aralik: "Son gün", is: "Deneme 5'i çöz: 8 açık uçlu soru, 40 dakika. Konulara göre soru sayıları MEB'in tablosuna uyar. Adımlarını çözümle karşılaştır, yalnızca takıldığın yerleri tekrar et." },
    ],
    sss: [
      { soru: "9. sınıf matematik 2. yazılı ne zaman, saat kaçta?", cevap: "6 Ocak 2027 Çarşamba günü. Tam gün öğretim yapan okullarda ve ikili öğretimin sabahçı grubunda 10.30–11.10, öğlenci grubunda 14.30–15.10 arasında yapılır. Sınav 40 dakikadır. Doğal afet gibi zorunlu bir sebeple sınav o gün yapılamazsa yeni tarihi il millî eğitim müdürlüğü belirler." },
      { soru: "9. sınıf 2. yazılıda hangi konulardan kaç soru var?", cevap: "Toplam 8 soru var. Doğrusal fonksiyonlardan 3, doğrusal fonksiyonlarla ifade edilen denklem ve eşitsizlik problemlerinden 2, mutlak değer fonksiyonundan 1, sayı kümelerinin özelliklerinden 1 ve gerçek sayıların işlem özelliklerini cebirsel ifade etmeden 1 soru. Bu dağılım MEB'in kılavuzundaki tablodan." },
      { soru: "Üslü ve köklü sayılar çıkar mı?", cevap: "Tabloda üslü ve köklü ifadeler yok, yani bu konuların kendi sorusu yok. Aralıklar ve küme işlemleri için de durum aynı. Yine de başka bir sorunun içinde araç olarak gerekebilirler; örneğin görüntü kümesini aralık gösterimiyle yazman gerekebilir." },
      { soru: "Ülke geneli ortak sınav test mi?", cevap: "Hayır. 8 sorunun hepsi açık uçludur. Cevabını soru kâğıdında, sorunun altındaki alana siyah kurşun kalemle yazarsın; ayrı cevap kâğıdı yoktur. Yalnızca sonucu değil, işlem adımlarını da düzenli yaz." },
      { soru: "Sorular kaçar puan?", cevap: "4 soru 10'ar puan, 4 soru 15'er puan; toplam 100. Her sorunun puanı sonunda yazar. Kılavuz, hangi konudan gelen sorunun kaç puan olduğunu belirtmiyor." },
      { soru: "Herkes aynı soruları mı çözüyor, kimler bu sınava girmiyor?", cevap: "İkili öğretim yapan okullarda sabahçı ve öğlenci gruplara aynı tabloya göre hazırlanmış, eş değer ama farklı sorular sorulur. Milletlerarası özel öğretim kurumları, MEB'in yurt dışındaki okulları, akşam liseleri, mesleki eğitim merkezleri, özel eğitim sınıfları ve kaynaştırma yoluyla eğitim yapılanlar dışındaki özel eğitim okulları sınava girmez. Matematiğin yabancı dille okutulduğu 9. sınıf şubelerinde de bu sınav uygulanmaz. Bireyselleştirilmiş eğitim programı (BEP) olan öğrencilerin sorularını kendi öğretmenleri hazırlar." },
      { soru: "Sınava giremezsem ne olur?", cevap: "Geçerli bir mazeretin varsa 15 Ocak 2027 Cuma günü mazeret sınavına girersin. Velin, sınava katılmama gerekçeni sınav tarihinden itibaren en geç 5 iş günü içinde okul müdürlüğüne yazılı olarak bildirmelidir." },
      { soru: "Sınav sonucuna itiraz edebilir miyim?", cevap: "İtirazı velin, okul müdürlüğüne dilekçe vererek yapar. Sonuca itiraz süresi, sonuçların açıklandığı tarihten itibaren 3 iş günüdür. Sınavın uygulanmasına ya da soru ve cevaplara itiraz süresi ise sınav tarihinden itibaren 3 iş günüdür." },
      { soru: "Bu sınavın notu karneye girer mi?", cevap: "Evet. Bu sınav matematik dersinin 1. dönem 2. yazılısı sayılır ve dönem puanının hesabında kullanılır." },
    ],
    soruTipleri: ["dogrusal-fonksiyonlar-9", "birinci-derece-problemler-9", "mutlak-deger-fonksiyonlari-9", "gercek-sayilar", "kumelerde-temel-kavramlar", "mantik-onermeler-9", "carpanlara-ayirma-tyt", "uslu-ifadeler-9", "koklu-ifadeler-9"],
    ornekNotu:
      "Bu sorular MEB'in kılavuzundan önce hazırlandı ve dağılımı resmî tabloyla aynı değil: 4'ü üslü ifadeler, köklü ifadeler ve aralıklardan; sayı kümelerinin özelliklerinden ve işlem özelliklerinden ise soru yok.",
    denemeNotu:
      "Deneme 5'te her konudan gelen soru sayısı MEB'in kılavuzundaki tabloya uyar. Deneme 1, 2, 3 ve 4 kılavuzdan önce hazırlandı, dağılımları tablodan farklı: dördünde de tabloda yer almayan köklü ifade ve aralık soruları var, gerçek sayıların işlem özelliklerini cebirsel ifade etmeden ise soru yok. Sayı kümelerinin özelliklerinden bu dördünün yalnızca ikisinde, Deneme 3 ve Deneme 4'te birer soru var. Bu dördünü ek alıştırma olarak çöz; en çok doğrusal fonksiyon, mutlak değer ve problem soruları işine yarar.",
  },
  // ── 10. Sınıf ──────────────────────────────────────────────────────────────
  {
    slug: "10-sinif-matematik-2-yazili",
    sinav: 2,
    windowLabel: "12 Ocak 2027 Salı · okul geneli",
    mazeret:
      "Geçerli bir mazeretin olduğu için sınava giremezsen mazeret sınavına girersin. Mazeret sınavları 11–19 Ocak 2027 arasındadır; gününü okulun planlar.",
    grade: "10",
    track: "10",
    gradeLabel: "10. Sınıf",
    tema: "Üçgenler + İstatistik + Sayılar + Karesel Fonksiyon",
    lead: "10. sınıfın ikinci yazılısı dönemin en geniş kapsamlı sınavı. Birinci yazılının üçgen konuları yerinde duruyor; üstüne istatistiğin devamı, sayılar teması (asal çarpanlar, EBOB–EKOK, bölünebilme) ve fonksiyonların başı (karesel fonksiyon) geliyor.",
    takvimNotu:
      "10. sınıf matematik 1. dönem 2. yazılısı 12 Ocak 2027 Salı günü yapılır ve 40 dakika sürer. Okul geneli ortak sınavdır, ama tarihini MEB belirledi. O gün tek sınavın varsa 2. ders saatinde, iki sınavın varsa 2. ve 4. ders saatlerinde yapılır; okulun başka bir saat de seçebilir, bu yüzden saati okulundan öğren. Akşam liseleri, mesleki eğitim merkezleri ve bazı programlar bu takvimin dışındadır. MEB'in tablolarına göre bu sınavda 5 senaryo var ve soru sayısı senaryoya göre 7 ile 11 arasında değişiyor.",
    kapsam: [
      { topic: "dik-ucgen-trigonometri-10", not: "Dik üçgende trigonometrik oranlar ve özdeşlikler. 1. yazılıdan geliyor." },
      { topic: "ucgende-yardimci-elemanlar-10", not: "Kenarortay, açıortay ve yükseklik bağıntıları." },
      { topic: "ucgende-alan-10", not: "Taban–yükseklik ve iki kenar–sinüs alan formülleri." },
      { topic: "sinus-kosinus-teoremi-10", not: "Sinüs ve kosinüs teoremleriyle kenar ve açı bulma." },
      { topic: "iki-kategorik-degisken-10", not: "Çapraz tablo okuma ve iki kategorik değişken arasındaki ilişkiyi yorumlama." },
      { topic: "veri-surec-10", yeni: true, not: "Başkalarının topladığı verilerden çıkarılan sonuçları tartışma; hata ve yanlılıkları bulma." },
      { topic: "asal-carpanlar-bolenler-10", yeni: true, not: "Asal çarpanlara ayırma, bölen sayısı ve bölenlerle ilgili problemler." },
      { topic: "ebob-ekok-10", yeni: true, not: "EBOB ve EKOK hesabı ve bunlarla kurulan problemler." },
      { topic: "bolunebilme-kurallari-10", yeni: true, not: "2, 3, 4, 5, 8, 9 ve 10 ile bölünebilme kuralları ve kalan bulma." },
      { topic: "fonksiyon-kavrami-tyt", yeni: true, not: "Bir bağıntının fonksiyon olma şartları; tanım ve görüntü kümesi." },
      { topic: "karesel-fonksiyonlar-10", yeni: true, not: "$f(x) = x^2$ referans fonksiyonu, parabol, tepe noktası ve grafiğin yorumu." },
    ],
    nasilSorulur: [
      "Üçgen soruları 1. yazılıdakiyle aynı tiplerdedir; sinüs ve kosinüs teoremlerinden 1 ve 5. senaryolarda birer soru var.",
      "EBOB–EKOK neredeyse her zaman kelime problemiyle gelir: 'eşit parçalara ayırma' EBOB'u, 'birlikte tekrar etme' EKOK'u ister.",
      "Bölünebilmede tipik soru, içinde bilinmeyen rakam olan bir sayının belli bir sayıya bölünmesi için o rakamın alabileceği değerleri sordurur.",
      "Karesel fonksiyonda grafik çizdirme, tepe noktasını bulma ve grafikten en büyük ya da en küçük değeri okuma öne çıkar.",
    ],
    tuzaklar: [
      { baslik: "EBOB ile EKOK'u karıştırmak", aciklama: "Problemi çözmeden önce hangisinin istendiğini kâğıda yaz: parçalara bölüyorsan EBOB, ortak katı arıyorsan EKOK." },
      { baslik: "Bölen sayısında üsse 1 eklememek", aciklama: "$2^3 \\cdot 3^2$ sayısının pozitif bölen sayısı $(3+1)(2+1) = 12$'dir; üsleri doğrudan çarpmak yanlış sonuç verir." },
      { baslik: "Tepe noktasının işaretini şaşırmak", aciklama: "$f(x) = (x - 2)^2 + 1$ parabolünün tepe noktası $(2, 1)$'dir; parantez içindeki işaret ters okunur." },
      { baslik: "Yalnızca yeni konulara çalışmak", aciklama: "Üçgen konuları 2. yazılının tablosunda da yer alıyor. Kasımda çalışıp bıraktıysan bir tur tekrar şart." },
    ],
    plan: [
      { aralik: "1. hafta", is: "1. yazılı kâğıdındaki üçgen hatalarını kapat; sinüs–kosinüs teoremi ve alandan 20 soru çöz." },
      { aralik: "2. hafta", is: "Sayılar temasını bitir: asal çarpanlar, EBOB–EKOK problemleri ve bölünebilme kuralları. Kuralları tek sayfaya çıkar." },
      { aralik: "Son hafta (5–11 Ocak)", is: "Karesel fonksiyonu ve istatistiği çalış, ardından bütün temalardan karışık açık uçlu sorular çöz." },
    ],
    sss: [
      { soru: "10. sınıf matematik 2. yazılı ne zaman?", cevap: "12 Ocak 2027 Salı günü. Sınav 40 dakikadır; hangi ders saatinde olduğunu okulundan öğren. Akşam liselerinde, mesleki eğitim merkezlerinde ve bazı programlarda bu takvim uygulanmaz. Doğal afet gibi zorunlu bir sebeple sınav o gün yapılamazsa yeni tarihi il millî eğitim müdürlüğü belirler." },
      { soru: "10. sınıf matematik 2. yazılı hangi konulardan?", cevap: "Üçgenler (trigonometrik oranlar, yardımcı elemanlar, alan, sinüs–kosinüs teoremleri), istatistik, sayılar (asal çarpanlar, EBOB–EKOK, bölünebilme) ve fonksiyonların başı (fonksiyon olma şartları, karesel fonksiyon). Kesin kapsam okulun seçtiği senaryoya göre değişir." },
      { soru: "10. sınıf 2. yazılı ülke geneli mi?", cevap: "Hayır, okul geneli ortak sınavdır. Tarihi MEB belirlediği için sınav günü ortaktır (12 Ocak 2027), ama her okul kendi kâğıdını oluşturur: matematik zümresi senaryoyu seçer ve iki soruyu kendisi yazar, kalan sorular MEB'in soru havuzundan gelir. 10. sınıfın ülke geneli ortak matematik sınavı 9 Haziran 2027'de, ikinci dönemin ikinci yazılısında yapılır." },
      { soru: "Kaç soru sorulacak?", cevap: "MEB'in konu–soru dağılım tablolarına göre senaryoya bağlı olarak 7 ile 11 arasında açık uçlu soru. Hangi senaryonun kullanılacağını okulunun matematik zümresi belirler." },
      { soru: "Üçgen konuları yine çıkar mı?", cevap: "Evet. Beş senaryonun hepsinde üçgenlerden 2 soru var; senaryoya göre değişen, bu soruların hangi üçgen konusundan geldiği." },
    ],
    soruTipleri: ["dik-ucgen-trigonometri-10", "ucgende-yardimci-elemanlar-10", "ucgende-alan-10", "sinus-kosinus-teoremi-10", "iki-kategorik-degisken-10", "veri-surec-10", "asal-carpanlar-bolenler-10", "ebob-ekok-10", "bolunebilme-kurallari-10", "karesel-fonksiyonlar-10"],
  },
  // ── 11. Sınıf ──────────────────────────────────────────────────────────────
  {
    slug: "11-sinif-matematik-2-yazili",
    sinav: 2,
    windowLabel: "12 Ocak 2027 Salı · okul geneli",
    mazeret:
      "Geçerli bir mazeretin olduğu için sınava giremezsen mazeret sınavına girersin. Mazeret sınavları 11–19 Ocak 2027 arasındadır; gününü okulun planlar.",
    grade: "11",
    track: "11",
    gradeLabel: "11. Sınıf",
    tema: "İstatistik + Dörtgenler ve Çokgenler + Trigonometriye Giriş",
    lead: "11. sınıfın ikinci yazılısında geometri bloğu tamamlanıyor: dışbükey çokgenlerin özellikleri ve çokgen problemleri bütün senaryolarda, özel dörtgenler arasındaki ilişkiler ise 6. senaryo dışında hepsinde var. Birinci yazılının istatistik konuları da yedi senaryonun altısında yer alıyor. Bazı senaryolarda ise yılın üçüncü teması, trigonometrik fonksiyonlar, ilk kez sınava giriyor.",
    takvimNotu:
      "11. sınıf matematik 1. dönem 2. yazılısı 12 Ocak 2027 Salı günü yapılır ve 40 dakika sürer. Okul geneli ortak sınavdır, ama tarihini MEB belirledi. O gün tek sınavın varsa 2. ders saatinde, iki sınavın varsa 2. ve 4. ders saatlerinde yapılır; okulun başka bir saat de seçebilir, bu yüzden saati okulundan öğren. Akşam liseleri, mesleki eğitim merkezleri ve bazı programlar bu takvimin dışındadır. MEB'in tablolarına göre bu sınavda 7 senaryo var ve soru sayısı 6 ile 10 arasında değişiyor.",
    kapsam: [
      { label: "İki nicel değişken ve serpme diyagramı", soon: true, not: "Serpme diyagramını okuma, ilişkinin yönünü ve gücünü belirleme. 1. yazılıdan geliyor." },
      { label: "Korelasyon katsayısı", soon: true, not: "r'nin işareti ve büyüklüğü; korelasyonun nedensellik olmadığını ayırt etme." },
      { topic: "dortgenler-tyt", yeni: true, not: "Dörtgenlerin özellikleri (paralelkenar, eşkenar dörtgen, dikdörtgen, kare, yamuk ve deltoid dahil) 1. yazılıdan geliyor. Yeni gelen, özel dörtgenler arasındaki ilişkiler." },
      { topic: "cokgenler-11", yeni: true, not: "İç ve dış açılar, köşegen sayısı, çokgen problemleri. Dışbükey çokgenlerin özellikleri ve çokgen problemleri yedi senaryonun yedisinde de var; içbükey–dışbükey ayrımı 1, 3 ve 5. senaryolarda." },
      { topic: "yonlu-acilar", yeni: true, not: "Yönlü açılar, derece–radyan dönüşümü ve birim çember. Yedi senaryonun dördünde trigonometri yer alıyor." },
      { topic: "trigonometrik-fonksiyonlar", yeni: true, not: "Sinüs, kosinüs, tanjant ve kotanjant referans fonksiyonları ile bunlardan türetilen $g(x) = k \\cdot f(mx \\pm r) \\pm s$ fonksiyonları: grafik, tanım ve görüntü kümesi, işaret, periyot." },
    ],
    nasilSorulur: [
      "Çokgen soruları formül uygulamasıdır: kenar sayısı verilip iç açılar toplamı ya da köşegen sayısı istenir, ya da tersine açıdan kenar sayısı buldurulur.",
      "Özel dörtgenlerde köşegen özellikleri (birbirini ortalama, dik kesişme, eş uzunlukta olma) üzerinden uzunluk ve alan sorulur.",
      "İstatistik soruları yine yorum ister: serpme diyagramından yön ve güç okunur, korelasyon katsayısı yorumlanır.",
      "Trigonometri giren senaryolarda soru, trigonometrik fonksiyonların ve onlardan türetilen fonksiyonların özelliklerinden gelir: tanım ve görüntü kümesi, işaret, periyot, artan ve azalan olduğu aralıklar.",
    ],
    tuzaklar: [
      { baslik: "Çokgen formüllerini karıştırmak", aciklama: "$n$ kenarlı dışbükey çokgende iç açılar toplamı $(n - 2) \\cdot 180^\\circ$, dış açılar toplamı her zaman $360^\\circ$, köşegen sayısı $\\dfrac{n(n - 3)}{2}$'dir." },
      { baslik: "Düzgün olmayan çokgende bir açıyı bölerek bulmak", aciklama: "Bir iç açı = toplam ÷ $n$ yalnızca düzgün çokgende geçerlidir; soruda 'düzgün' yazmıyorsa kullanma." },
      { baslik: "Yamukta alan formülünü yanlış kurmak", aciklama: "Alan, paralel kenarların toplamının yarısı ile yüksekliğin çarpımıdır: $\\dfrac{(a + c) \\cdot h}{2}$. Yan kenar yükseklik değildir." },
      { baslik: "Derece ile radyanı karıştırmak", aciklama: "$\\pi$ radyan $180^\\circ$'dir. Hesap makinesi mantığıyla $\\pi$'yi 3,14 derece gibi düşünmek birim çember sorusunu baştan bozar." },
    ],
    plan: [
      { aralik: "1. hafta", is: "1. yazılı kâğıdına dön: serpme diyagramı ve korelasyon yorumlarını tekrar et, dörtgen özelliklerini tek şemada topla." },
      { aralik: "2. hafta", is: "Özel dörtgenlerde alan ve köşegen soruları, ardından çokgen formülleri. Her formülden 10 soru çöz." },
      { aralik: "Son hafta (5–11 Ocak)", is: "Öğretmenine senaryoyu sor. Trigonometri varsa birim çemberi, sinüs, kosinüs, tanjant ve kotanjantın grafiklerini ve özelliklerini çalış; yoksa bu haftayı karışık geometri sorularına ver." },
    ],
    sss: [
      { soru: "11. sınıf matematik 2. yazılı ne zaman?", cevap: "12 Ocak 2027 Salı günü. Sınav 40 dakikadır; hangi ders saatinde olduğunu okulundan öğren. Akşam liselerinde, mesleki eğitim merkezlerinde ve bazı programlarda bu takvim uygulanmaz. Doğal afet gibi zorunlu bir sebeple sınav o gün yapılamazsa yeni tarihi il millî eğitim müdürlüğü belirler." },
      { soru: "11. sınıf matematik 2. yazılı hangi konulardan?", cevap: "İstatistik (iki nicel değişken, serpme diyagramı, korelasyon), dörtgenler ve özel dörtgenler, çokgenler ve bazı senaryolarda trigonometrik referans fonksiyonlar. Kesin kapsam okulun seçtiği senaryoya göre değişir." },
      { soru: "Trigonometri 2. yazılıda çıkar mı?", cevap: "Okuluna bağlı. MEB'in yedi senaryosundan dördünde trigonometrik referans fonksiyonlardan soru var. Okulun sınava kadar trigonometriye geldiyse çıkabilir; öğretmenine sor." },
      { soru: "Kaç soru sorulacak?", cevap: "Senaryoya göre 6 ile 10 arasında açık uçlu soru. Dışbükey çokgenlerin özellikleri ve çokgen problemleri bütün senaryolarda yer alıyor." },
      { soru: "11. sınıfın ülke geneli ortak matematik sınavı var mı?", cevap: "Hayır. 2026-2027'de 11. sınıfın bütün matematik yazılıları okul geneli sınavdır. 2. yazılının tarihini MEB belirlediği için sınav günü ortaktır (12 Ocak 2027), ama her okul kendi kâğıdını oluşturur: matematik zümresi senaryoyu seçer ve iki soruyu kendisi yazar, kalan sorular MEB'in soru havuzundan gelir." },
    ],
    soruTipleri: ["dortgenler-tyt", "yonlu-acilar", "trigonometrik-fonksiyonlar"],
  },
  // ── 12. Sınıf ──────────────────────────────────────────────────────────────
  {
    slug: "12-sinif-matematik-2-yazili",
    sinav: 2,
    grade: "12",
    track: "12",
    gradeLabel: "12. Sınıf",
    tema: "Logaritma + Diziler + Trigonometri + Dönüşümler",
    lead: "12. sınıfın ikinci yazılısı iki dünyayı birleştiriyor: birinci yazılının logaritma ve dizileri ile yeni gelen trigonometri. Trigonometrik denklemler bütün senaryolarda var. İyi haber aynı: buradaki her başlık AYT'de de karşına çıkıyor.",
    takvimNotu:
      "12. sınıf matematik 1. dönem 2. yazılısı okul düzeyinde ortak sınavdır; tarihini okul belirler ve önceden duyurur. Genellikle aralık sonu ile ocak ayının ilk yarısındadır. MEB'in tablolarına göre bu sınavda 7 senaryo var ve soru sayısı 5 ile 9 arasında değişiyor.",
    kapsam: [
      { topic: "logaritma-fonksiyonu", not: "Logaritma kuralları, taban değiştirme ve tanım kümesi. 1. yazılıdan geliyor." },
      { topic: "logaritmali-denklemler", not: "Logaritmik denklem ve eşitsizlikler; kökleri tanım kümesine göre eleme." },
      { topic: "aritmetik-dizi", not: "Genel terim, ortak fark ve ilk n terim toplamı." },
      { topic: "geometrik-dizi", not: "Genel terim, ortak çarpan ve ilk n terim toplamı." },
      { topic: "toplam-fark-formulleri", yeni: true, not: "Toplam–fark ve iki kat açı formülleri; özel açılardan yeni değerler üretme." },
      { topic: "trigonometrik-denklemler", yeni: true, not: "$\\sin x = a$, $\\cos x = a$, $\\tan x = a$ tipinde denklemler ve çözüm kümeleri. Yedi senaryonun hepsinde var." },
      { topic: "geometrik-donusumler-9", yeni: true, not: "Analitik düzlemde öteleme, dönme ve simetri. 12. sınıfta koordinatlarla çalışılır; temel fikir için bu anlatım yeterli bir başlangıç." },
    ],
    nasilSorulur: [
      "Trigonometrik denklemde çözüm kümesi istenir: ya belli bir aralıktaki bütün çözümler ya da genel çözüm.",
      "Toplam–fark formülleri çoğunlukla $15^\\circ$, $75^\\circ$, $105^\\circ$ gibi bir açının değerini buldurarak ya da bir ifadeyi sadeleştirerek sorulur.",
      "Dizilerde tipik soru iki terimi verip genel terimi ya da ilk n terimin toplamını isteyen sorudur.",
      "Dönüşümlerde bir noktanın ya da şeklin öteleme, yansıma veya dönme altındaki görüntüsünün koordinatları sorulur.",
    ],
    tuzaklar: [
      { baslik: "Trigonometrik denklemde tek çözüm yazmak", aciklama: "$\\sin x = \\frac{1}{2}$ denkleminin $[0, 2\\pi)$ aralığında iki çözümü vardır: $\\frac{\\pi}{6}$ ve $\\frac{5\\pi}{6}$. Aralık verilmediyse $+\\,2k\\pi$ ile genel çözüm yazılır." },
      { baslik: "İki kat açıda işaret hatası", aciklama: "$\\cos 2x = \\cos^2 x - \\sin^2 x$'tir; artı ile yazmak sonucu her zaman 1 yapar. Formülü önce harflerle yaz." },
      { baslik: "Tanım kümesini kontrol etmemek", aciklama: "Logaritmik denklemde bulduğun kökü mutlaka log'un içine koy: içerisi pozitif değilse o kök çözüm değildir." },
      { baslik: "Aritmetik ile geometrik diziyi karıştırmak", aciklama: "Ardışık terimlerin farkı sabitse aritmetik, oranı sabitse geometriktir. Önce hangisi olduğunu belirle, sonra formülü seç." },
    ],
    plan: [
      { aralik: "1. hafta", is: "1. yazılı kâğıdındaki logaritma hatalarını kapat; aritmetik ve geometrik diziden 20 soru çöz." },
      { aralik: "2. hafta", is: "Toplam–fark ve iki kat açı formüllerini ezberlemeden, türeterek çalış; ardından trigonometrik denklemlere geç." },
      { aralik: "Son hafta", is: "Her gün 5 trigonometrik denklem çöz ve çözüm kümesini tam yaz. Dönüşümleri tekrar et, karışık bir deneme çöz." },
    ],
    sss: [
      { soru: "12. sınıf matematik 2. yazılı hangi konulardan?", cevap: "Logaritma, diziler, trigonometri (toplam–fark ve iki kat açı formülleri, trigonometrik denklemler) ve dönüşümler. Trigonometrik denklemler MEB'in yedi senaryosunun hepsinde yer alıyor. Kesin kapsam okulun seçtiği senaryoya göre değişir." },
      { soru: "Üstel fonksiyon yine çıkar mı?", cevap: "Bazı senaryolarda evet. Üstel fonksiyonun ilk kazanımından bu sınavın tablosunda soru yok; ama üstel ve logaritmik denklem–eşitsizlikler 1 ve 5. senaryolarda, üstel ve logaritmik modelleme 2 ve 5. senaryolarda var. Logaritma soruları da üstel bilgini kullanır." },
      { soru: "Kaç soru sorulacak?", cevap: "Senaryoya göre 5 ile 9 arasında açık uçlu soru. Hangi senaryonun kullanılacağını okulunun matematik zümresi belirler." },
      { soru: "Bu sınava çalışmak AYT'ye yarar mı?", cevap: "Evet. Logaritma, diziler ve trigonometri AYT'nin düzenli soru gelen konuları; yazılıya çalışırken sınava da çalışmış olursun." },
    ],
    soruTipleri: ["logaritma-kavrami-ayt", "logaritmik-denklem-ayt", "aritmetik-dizi-ayt", "geometrik-dizi-ayt", "toplam-fark-formulleri", "trigonometrik-denklemler", "geometrik-donusumler-9"],
  },
);

// 11. sınıfın yeni istatistik başlıklarının kısa anlatımı 2. yazılı sayfasında da görünür.
{
  const ilk = YAZILILAR.find((y) => y.slug === "11-sinif-matematik-1-yazili");
  const ikinci = YAZILILAR.find((y) => y.slug === "11-sinif-matematik-2-yazili");
  if (ilk && ikinci) ikinci.ekAnlatim = ilk.ekAnlatim;
}

/** The same grade's page for the other exam of the term (1 ↔ 2), if any. */
export function digerYazili(y: YaziliGrade): YaziliGrade | undefined {
  return YAZILILAR.find((o) => o.grade === y.grade && (o.sinav ?? 1) !== (y.sinav ?? 1));
}

export function getYazili(slug: string): YaziliGrade | undefined {
  return YAZILILAR.find((y) => y.slug === slug);
}

export function yaziliSlugs(): string[] {
  return YAZILILAR.map((y) => y.slug);
}

/**
 * Page heading / <title> base. Pages that carry çözümlü örnek sorular say so,
 * because that is what students search for in exam week ("… yazılı soruları").
 */
export function yaziliBaslik(y: YaziliGrade): string {
  const term = SINAVLAR[y.sinav ?? 1].term;
  return getOrnekSorular(y.slug).length > 0
    ? `${y.gradeLabel} Matematik ${term} Konuları ve Soruları`
    : `${y.gradeLabel} Matematik ${term} Konuları`;
}

// ── Yazılı duyuruları ────────────────────────────────────────────────────────
// Dated callouts (components/YaziliDuyuru.tsx) shown under the title of the
// lessons and soru tipleri pages in an exam's kapsam; the next exam day's are
// also on the homepage (anasayfaDuyurulari). Lesson pages are static, so there
// each hides itself on the first build after `biter`; the homepage does so within an hour. Delete
// the entry (and, when the list is empty, the call sites) then.
export interface SinavDuyurusu {
  /** The yazılı page the callout points at. */
  slug: string;
  baslik: string;
  /** First moment the callout is out of date (Türkiye time). */
  biter: string;
}

export const SINAV_DUYURULARI: SinavDuyurusu[] = [
  // Ülke geneli ortak sınav, 6 Ocak 2027.
  { slug: "9-sinif-matematik-2-yazili", baslik: "6 Ocak matematik ortak yazılısına hazır mısın?", biter: "2027-01-07T00:00:00+03:00" },
  // Okul geneli ortak sınavlar: tarihi MEB belirledi (Ortak Yazılı Sınav Sistemi, 22 Aralık 2026 duyurusu).
  { slug: "10-sinif-matematik-2-yazili", baslik: "10. sınıf 12 Ocak matematik yazılısına hazır mısın?", biter: "2027-01-13T00:00:00+03:00" },
  { slug: "11-sinif-matematik-2-yazili", baslik: "11. sınıf 12 Ocak matematik yazılısına hazır mısın?", biter: "2027-01-13T00:00:00+03:00" },
];

export function duyuruAktif(d: SinavDuyurusu, now: Date = new Date()): boolean {
  return now.getTime() < new Date(d.biter).getTime();
}

/**
 * The homepage's callouts: every exam on the next exam day (one before 7 Ocak,
 * then the two of 12 Ocak). Takes `now` at render time, so the homepage's
 * hourly revalidate switches it without a deploy.
 */
export function anasayfaDuyurulari(now: Date = new Date()): SinavDuyurusu[] {
  const aktif = SINAV_DUYURULARI.filter((d) => duyuruAktif(d, now));
  return aktif.filter((d) => d.biter === aktif[0].biter);
}

/**
 * The current callout for a lesson (or its soru tipleri page), if any: the
 * lesson must be in that exam's kapsam and belong to the exam's own grade, so
 * a TYT lesson listed as background in a grade's kapsam gets none.
 */
export function sinavDuyurusu(topicSlug: string, topicTrack: string): SinavDuyurusu | undefined {
  return SINAV_DUYURULARI.find((d) => {
    if (!duyuruAktif(d)) return false;
    const y = getYazili(d.slug);
    return !!y && y.track === topicTrack && y.kapsam.some((k) => k.topic === topicSlug);
  });
}
