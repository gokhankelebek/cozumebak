import type { CSSProperties } from "react";
import Link from "next/link";
import { getYazili, SEASON, SINAVLAR } from "@/lib/yazili";
import { getDeneme, getDenemeler, denemePdfPath, denemeOgrenciPdfPath } from "@/lib/yazili-denemeler";
import MathText from "@/components/quiz/MathText";
import SoruMetni from "@/components/SoruMetni";
import SoruSekli from "@/components/quiz/SoruSekli";
import DenemeIzgara from "@/components/DenemeIzgara";

// One printable practice exam: a real exam-paper layout (name line, points per
// question, space to write) followed by the worked answer key. The same markup
// is the web page and, through the print stylesheet, the downloadable PDF
// (scripts/make-exam-pdfs.mjs prints this route with headless Chrome).
export default function YaziliDeneme({ slug, no }: { slug: string; no: number }) {
  const y = getYazili(slug);
  const d = getDeneme(slug, no);
  if (!y || !d) return null;
  const sinav = SINAVLAR[y.sinav ?? 1];
  const toplam = d.sorular.reduce((s, q) => s + q.puan, 0);
  const digerleri = getDenemeler(slug).filter((o) => o.no !== no);
  const dagilimNotu = d.resmiTabloNotu ?? y.denemeNotu;
  const baslik = `${y.gradeLabel} Matematik ${sinav.term} · Deneme ${no}${d.etiket ? ` · ${d.etiket}` : ""}`;

  return (
    // #ogrenci: printed without the answer key (the student PDF). #cozumler: opens
    // the answer key (the QR code on that PDF). Both are CSS :target rules.
    <main className="konu container yazili deneme" id="ogrenci">
      <nav className="crumb no-print">
        <Link href="/">Anasayfa</Link>
        {" › "}
        <Link href="/yazili-sinavlar">Yazılı Sınavlar</Link>
        {" › "}
        <Link href={`/yazili-sinavlar/${slug}`}>{y.gradeLabel} {sinav.kisa}</Link>
        {" › "}
        <strong>Deneme {no}</strong>
      </nav>

      <header className="konu-head no-print">
        <p className="eyebrow">{SEASON.year} · Yazdırılabilir deneme</p>
        <h1>{y.gradeLabel} Matematik {sinav.term} Deneme Sınavı {no}</h1>
        {d.etiket && <p className="deneme-etiket">{d.etiket}</p>}
        <p className="lead">
          {d.sorular.length} açık uçlu soru, {toplam} puan, önerilen süre {d.sure} dakika. Kâğıdı
          yazdırıp gerçek sınav gibi çöz. Çözümlü PDF&apos;in son sayfalarında adım adım cevap
          anahtarı var; öğrenci PDF&apos;inde anahtar yok, çözümlere giden bir QR kod var.
          Öğretmenler sınıfta serbestçe çoğaltıp kullanabilir.
        </p>
        {dagilimNotu && <p className="yazili-kapsam-note">{dagilimNotu}</p>}
        <div className="deneme-actions">
          <a className="btn btn-primary" href={denemePdfPath(slug, no)} download>
            Çözümlü PDF
          </a>
          <a className="btn btn-ghost" href={denemeOgrenciPdfPath(slug, no)} download>
            Öğrenci PDF (anahtarsız)
          </a>
          <Link className="btn btn-ghost" href={`/yazili-sinavlar/${slug}`}>
            Konular ve örnek sorular
          </Link>
          {digerleri.map((o) => (
            <Link key={o.no} className="btn btn-ghost" href={`/yazili-sinavlar/${slug}/deneme-${o.no}`}>
              Deneme {o.no}{o.etiket ? ` · ${o.etiket}` : ""}
            </Link>
          ))}
        </div>
      </header>

      <article className="dk" aria-label="Sınav kâğıdı">
        <div className="dk-head">
          <p className="dk-brand">cozumebak.com</p>
          <p className="dk-title">{baslik}</p>
          <p className="dk-meta">
            {SEASON.year} · {d.sorular.length} soru · {toplam} puan · Süre: {d.sure} dakika
          </p>
          <div className="dk-fields">
            <span>Adı Soyadı:</span>
            <span>Sınıfı / No:</span>
            <span>Tarih:</span>
            <span>Puan:</span>
          </div>
          <p className="dk-not">
            Sorular açık uçludur. Çözüm adımlarını yazınız; yalnızca sonucu yazılan sorulara tam
            puan verilmez.
          </p>
          {d.not && <p className="dk-not">{d.not}</p>}
        </div>

        <ol className="dk-sorular">
          {d.sorular.map((q, i) => (
            <li key={i}>
              <div className="dk-soru">
                <span className="dk-no">{i + 1}.</span>
                <span className="dk-metin">
                  <SoruMetni text={q.soru} />
                </span>
                <span className="dk-puan">({q.puan} puan)</span>
              </div>
              {q.sekil && (
                <figure className="dk-sekil">
                  <SoruSekli sekil={q.sekil} />
                </figure>
              )}
              {q.izgara && (
                <figure className="dk-sekil">
                  <DenemeIzgara x={q.izgara.x} y={q.izgara.y} adlar={q.izgara.adlar} />
                </figure>
              )}
              <div
                className="dk-bosluk"
                aria-hidden="true"
                style={q.bosluk ? ({ "--bosluk": `${q.bosluk}mm` } as CSSProperties) : undefined}
              />
            </li>
          ))}
        </ol>
        <div className="dk-qr">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/yazili/qr/${slug}-deneme-${no}.svg`} alt="Çözümler için QR kod" width={96} height={96} />
          <p>
            <strong>Adım adım çözümler</strong>
            <br />
            Sınavı bitirince kodu telefonunla okut ya da şu adresi aç:
            <br />
            cozumebak.com/yazili-sinavlar/{slug}/deneme-{no}
          </p>
        </div>
      </article>

      <span id="cozumler" />
      <input type="checkbox" id="dk-key-toggle" className="dk-toggle no-print" />
      <label htmlFor="dk-key-toggle" className="btn btn-ghost dk-toggle-label no-print">
        Cevap anahtarını göster / gizle
      </label>

      <article className="dk dk-key" aria-label="Cevap anahtarı">
        <div className="dk-head">
          <p className="dk-brand">cozumebak.com</p>
          <p className="dk-title">{baslik} · Cevap Anahtarı ve Çözümler</p>
        </div>
        <ol className="dk-cozumler">
          {d.sorular.map((q, i) => (
            <li key={i}>
              <p className="dk-coz-head">
                <span className="dk-no">{i + 1}.</span> {q.konu}
                {q.cikti && <span className="dk-cikti"> · {q.cikti}</span>} <span className="dk-puan">({q.puan} puan)</span>
              </p>
              <ol>
                {q.cozum.map((c, j) => (
                  <li key={j}>
                    <MathText text={c} />
                  </li>
                ))}
              </ol>
              {q.cozumSekli && (
                <figure className="dk-sekil">
                  <SoruSekli sekil={q.cozumSekli} />
                </figure>
              )}
              <p className="dk-cevap">
                <strong>Cevap:</strong> <MathText text={q.cevap} />
              </p>
              {q.puanlama && (
                <p className="dk-puanlama">
                  <strong>Puanlama:</strong> <MathText text={q.puanlama} />
                </p>
              )}
            </li>
          ))}
        </ol>
        <p className="dk-not">
          Puanlama önerisi: doğru yöntem ve adımlar puanın büyük kısmını alır; işlem hatasında
          kısmi puan verilir. Daha fazla soru: cozumebak.com/yazili-sinavlar
        </p>
      </article>
    </main>
  );
}
