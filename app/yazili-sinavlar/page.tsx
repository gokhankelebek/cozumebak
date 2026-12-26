import type { Metadata } from "next";
import Link from "next/link";
import { YAZILILAR, SEASON } from "@/lib/yazili";
import { yaziliHubMetadata } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import { faqLd, type FaqItem } from "@/lib/jsonLd";

export const metadata: Metadata = yaziliHubMetadata();

// Hub-level SSS → also fed into FAQPage JSON-LD (visible twin below).
const HUB_FAQ: FaqItem[] = [
  {
    question: "1. dönem 2. yazılı sınavları ne zaman?",
    answer:
      "9. sınıfta matematik 2. yazılısı ülke geneli ortak sınavdır ve 6 Ocak 2027 Çarşamba günü yapılır: tam gün okullarda ve sabahçı gruplarda 10.30–11.10, öğlenci gruplarda 14.30–15.10. 10 ve 11. sınıflarda matematik 2. yazılısı 12 Ocak 2027 Salı günüdür; tarihi MEB belirledi, saatini okulundan öğren. 12. sınıfta tarihi okul belirler; genellikle aralık sonu ile ocak ayının ilk yarısındadır. Birinci dönem 22 Ocak 2027'de biter.",
  },
  {
    question: "2. yazılıda 1. yazılının konuları da çıkar mı?",
    answer:
      "Evet. MEB'in konu–soru dağılım tablolarında 10, 11 ve 12. sınıfın her senaryosunda 1. yazılının konularından da soru var; hangilerinden geldiği senaryoya göre değişir. 9. sınıfta senaryo yok: 8 sorunun 6'sı yeni temadan, 2'si Sayılar temasından. Bu 2 sorunun biri sayı kümelerinin özelliklerinden, biri gerçek sayıların işlem özelliklerinden; iki konu da 1. yazılının tablosunda vardı. Üslü ve köklü ifadeler ile aralıkların ise 2. yazılıda kendi sorusu yok.",
  },
  {
    question: "1. dönem 1. yazılı sınavları ne zaman?",
    answer:
      "Lise matematik 1. yazılıları kasım ayının ilk yarısında yapılır. Matematik sınavı okul düzeyinde ortak sınav olduğu için kesin tarihi her okul kendi belirler ve en az bir hafta önceden duyurur; e-Okul'dan ve okulunun duyurularından takip et.",
  },
  {
    question: "Yazılı sınav ile ülke geneli ortak sınav aynı şey mi?",
    answer:
      "Hayır. Okul düzeyinde ortak yazılılar her sınıfta ve her dönem yapılır. Ülke geneli ortak sınavlar ise MEB'in belirlediği az sayıda ders ve tarihle sınırlıdır; lise matematiğinde bu yıl yalnızca 9. sınıf (6 Ocak 2027) ve 10. sınıf (9 Haziran 2027) ülke geneli matematik sınavına girer. 10 ve 11. sınıfın 12 Ocak 2027'deki 2. yazılısı ülke geneli değildir: tarihi MEB'den gelir, ama her okul kendi kâğıdını oluşturur. Kasımdaki 1. yazılılar okul düzeyindedir.",
  },
  {
    question: "1. yazılıda hangi sınıf hangi konulardan sorumlu?",
    answer:
      "9. sınıf: kümeler, gerçek sayılar, üslü ve köklü ifadeler. 10. sınıf: Geometrik Şekiller (dik üçgende trigonometri, alan, sinüs–kosinüs teoremleri). 11. sınıf: İstatistiksel Araştırma Süreci ve Dörtgenler. 12. sınıf: üstel ve logaritmik fonksiyonlar.",
  },
  {
    question: "11. sınıfta neden trigonometri değil de istatistik çıkıyor?",
    answer:
      "Maarif Modeli'yle 11. sınıfın tema sırası değişti. Yıl artık İstatistiksel Araştırma Süreci ve Geometrik Şekiller (dörtgenler) ile başlıyor; trigonometri ve üstel–logaritma bu yılın sonraki temalarında, yani ilk yazılıdan sonra geliyor.",
  },
];

export default function YaziliHubPage() {
  return (
    <main className="konu container yazili-hub">
      <JsonLd data={faqLd(HUB_FAQ)} />

      <nav className="crumb">
        <Link href="/">Anasayfa</Link>
        {" › "}
        <strong>Yazılı Sınavlar</strong>
      </nav>

      <header className="konu-head">
        <p className="eyebrow">Sınava Hazırlık · {SEASON.year}</p>
        <h1>Yazılı Sınavlar: Sınıf Sınıf Matematik 1. ve 2. Yazılı Konuları</h1>
      </header>

      <p className="lead">
        Ara tatil bitti, sırada dönemin ikinci yazılıları var. 10, 11 ve 12. sınıfta
        kapsam birikimli: 1. yazılının konuları da soruluyor. 9. sınıfın sınavı
        ülke geneli ve 6 Ocak'ta; 10 ve 11. sınıfınki 12 Ocak'ta. Aşağıda her sınıf için iki yazılının da konu listesi, nasıl
        sorulduğu, sık yapılan hatalar ve çalışma planı var.
      </p>

      <section aria-label="Yazılı sistemi" className="yazili-takvim">
        <h2>Önce sistemi netleştirelim</h2>
        <p>
          Lise matematiğinde yazılıların çoğu <strong>okul düzeyinde ortak sınavdır</strong>:
          sınav kâğıdını her okul kendisi oluşturur. 1. yazılıların ve 12. sınıfın
          2. yazılısının tarihini okul belirler, en az bir hafta önceden duyurur.
          10 ve 11. sınıfın 1. dönem 2. yazılısında ise tarihi MEB belirledi: <strong>12 Ocak 2027 Salı</strong> (
          <a
            href="https://meb.gov.tr/2026-2027-egitim-ogretim-yili-1-donem-2-ortak-yazili-sinav-tarihleri-aciklandi/haber/42933/tr"
            rel="noopener noreferrer"
            target="_blank"
          >
            MEB duyurusu
          </a>
          ). MEB'in <strong>ülke geneli ortak sınavları</strong> ise az
          sayıda ders ve tarihle sınırlıdır. Lise matematiğinde bu yıl iki tane var:
          9. sınıfın 1. dönem 2. yazılısı (<strong>6 Ocak 2027</strong>) ve 10. sınıfın
          2. dönem 2. yazılısı (9 Haziran 2027). Diğer bütün matematik yazılıları
          okul düzeyindedir.
        </p>
      </section>

      {([2, 1] as const).map((no) => (
        <section key={no} aria-label={`${no}. yazılı`} className="yazili-grid">
          <h2>{no === 2 ? "2. yazılı: sınıfını seç" : "1. yazılı: sınıfını seç"}</h2>
          <div className="yazili-cards">
            {YAZILILAR.filter((y) => (y.sinav ?? 1) === no).map((y) => (
              <Link key={y.slug} href={`/yazili-sinavlar/${y.slug}`} className="yazili-card">
                <span className="yc-grade">{y.gradeLabel}</span>
                <span className="yc-tema">{y.tema}</span>
                <span className="yc-cta">{no}. yazılı konuları →</span>
              </Link>
            ))}
          </div>
        </section>
      ))}

      <section aria-label="Blog" className="yazili-blogcta">
        <p>
          Bütün sınıfları tek rehberde topladık:{" "}
          <Link href="/blog/ikinci-yazililar-matematik">
            İkinci Yazılılar: Sınıf Sınıf Matematik Rehberi →
          </Link>
          {" · "}
          <Link href="/blog/birinci-yazililar-matematik">
            Birinci Yazılılar Rehberi →
          </Link>
        </p>
      </section>

      <section aria-label="Sıkça sorulan sorular" className="yazili-sss">
        <h2>Sıkça sorulan sorular</h2>
        {HUB_FAQ.map((f, i) => (
          <div key={i} className="yazili-sss-item">
            <h3>{f.question}</h3>
            <p>{f.answer}</p>
          </div>
        ))}
      </section>
    </main>
  );
}
