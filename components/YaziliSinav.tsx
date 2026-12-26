import Link from "next/link";
import { getYazili, digerYazili, yaziliBaslik, SEASON, SINAVLAR } from "@/lib/yazili";
import { getOrnekSorular } from "@/lib/yazili-ornek";
import { getDenemeler, denemePdfPath, denemeOgrenciPdfPath } from "@/lib/yazili-denemeler";
import { getSenaryolar, senaryoToplamlari } from "@/lib/yazili-senaryo";
import { getTopic } from "@/lib/curriculum";
import { getSoruTipleri } from "@/lib/soru-tipleri";
import JsonLd from "@/components/JsonLd";
import MathText from "@/components/quiz/MathText";
import SoruMetni from "@/components/SoruMetni";
import { yaziliBreadcrumbLd, yaziliLd, yaziliFaqLd } from "@/lib/jsonLd";

// Manifest-driven first-term exam-prep page for one grade. All content comes
// from lib/yazili.ts; the page links its konu kapsamı to live lesson pages
// (and to /soru-tipleri where a KB exists) so every grade page feeds the rest
// of the site. JSON-LD: BreadcrumbList + LearningResource + FAQPage (the SSS
// block below is the FAQ's visible twin, as the guidelines require).
export default function YaziliSinav({ slug }: { slug: string }) {
  const y = getYazili(slug);
  if (!y) return null;
  const sinav = SINAVLAR[y.sinav ?? 1];
  const diger = digerYazili(y);
  const yeniVar = y.kapsam.some((k) => k.yeni);
  const ornekler = getOrnekSorular(slug);
  const denemeler = getDenemeler(slug);
  const senaryo = getSenaryolar(slug);
  const toplamlar = senaryo ? senaryoToplamlari(senaryo) : [];
  // Ülke geneli sınavda senaryo yoktur: tablo tek dağılımdır.
  const tekDagilim = toplamlar.length === 1;

  return (
    <main className="konu container yazili">
      <JsonLd data={yaziliBreadcrumbLd(slug)} />
      <JsonLd data={yaziliLd(slug)} />
      <JsonLd data={yaziliFaqLd(slug)} />

      <nav className="crumb">
        <Link href="/">Anasayfa</Link>
        {" › "}
        <Link href="/yazili-sinavlar">Yazılı Sınavlar</Link>
        {" › "}
        <strong>{y.gradeLabel} {sinav.kisa}</strong>
      </nav>

      <header className="konu-head">
        <p className="eyebrow">{SEASON.year} · {y.tema}</p>
        <h1>{yaziliBaslik(y)}</h1>
        <div className="chips">
          <span>{sinav.term}</span>
          <span>{y.windowLabel ?? sinav.windowLabel}</span>
          <Link href={`/${y.track}-sinif`}>{y.gradeLabel} tüm konular →</Link>
        </div>
      </header>

      <p className="lead">{y.lead}</p>

      {denemeler.length > 0 && (
        <section aria-label="Denemelere hızlı erişim" className="yazili-hizli">
          <p className="yh-title">
            {denemeler.length} ücretsiz deneme · her biri {denemeler[0].sorular.length} açık uçlu soru, {denemeler[0].sure} dakika
          </p>
          <ul className="yazili-deneme-list">
            {denemeler.map((d) => (
              <li key={d.no}>
                <span className="yd-ad">
                  Deneme {d.no}
                  {d.etiket && <span className="yd-meta">{d.etiket}</span>}
                  {d.resmiTabloNotu && <span className="yk-soon-badge yd-rozet">Resmî soru dağılımına göre</span>}
                </span>
                <span className="yd-links">
                  <Link className="btn btn-primary" href={`/yazili-sinavlar/${slug}/deneme-${d.no}`}>
                    Sayfada aç
                  </Link>
                  <a className="btn btn-ghost" href={denemePdfPath(slug, d.no)} download>
                    PDF indir
                  </a>
                </span>
              </li>
            ))}
          </ul>
          {y.denemeNotu && <p className="yh-note">{y.denemeNotu}</p>}
          <p className="yh-note">
            Öğretmenler için <a href="#deneme-sinavlari">cevap anahtarsız öğrenci PDF&apos;leri</a> aşağıda.{" "}
            Çözümebak&apos;ın hazırladığı özgün çalışma sorularıdır; resmî MEB soruları değildir.
          </p>
        </section>
      )}

      <section aria-label="Sınav takvimi" className="yazili-takvim">
        <h2>Sınav ne zaman?</h2>
        <p>{y.takvimNotu}</p>
        <p className="yazili-mazeret">{y.mazeret ?? sinav.mazeret}</p>
      </section>

      <section aria-label="Konu kapsamı">
        <h2>{sinav.kisa} konu kapsamı</h2>
        <p className="yazili-kapsam-note">
          {y.kapsamNotu ??
            "Aşağıdaki başlıklar bu yazılının çekirdeğini oluşturur. Kesin kapsam okulunuzun yıllık planına göre biraz değişebilir."}
          {yeniVar && !y.kapsamNotu &&
            " Kapsam birikimlidir: “Yeni” etiketli başlıklar bu sınavla geliyor, diğerleri 1. yazılıda da sorulmuştu."}
        </p>
        <ul className="yazili-kapsam">
          {y.kapsam.map((k, i) => {
            const topic = k.topic ? getTopic(k.topic) : undefined;
            return (
              <li key={i}>
                {topic ? (
                  <span className="yk-title">
                    <Link href={`/konular/${k.topic}`}>{topic.title}</Link>
                    {k.yeni && <span className="yk-soon-badge yk-yeni-badge">Yeni</span>}
                  </span>
                ) : (
                  <span className="yk-title yk-soon">
                    {k.label}
                    <span className="yk-soon-badge">Yakında</span>
                  </span>
                )}
                <span className="yk-not"><MathText text={k.not} /></span>
              </li>
            );
          })}
        </ul>
      </section>

      {senaryo && (
        <section
          aria-label={tekDagilim ? "Soru dağılımı tablosu" : "Senaryo tablosu"}
          className="yazili-senaryo"
          id={tekDagilim ? "soru-dagilimi" : "senaryolar"}
        >
          <h2>{tekDagilim ? "Hangi konudan kaç soru var?" : "Senaryolara göre soru dağılımı"}</h2>
          {tekDagilim ? (
            <p className="yazili-kapsam-note">
              Bu sınavda senaryo seçimi yok. MEB tek bir konu–soru dağılım tablosu yayımladı;
              sınavın {toplamlar[0]} sorusu bu tabloya göre hazırlanıyor.
            </p>
          ) : (
            <p className="yazili-kapsam-note">
              MEB bu sınav için {toplamlar.length} senaryo yayımladı; okulunun matematik zümresi
              birini seçer. Öğretmeninden senaryo numarasını öğren, o sütuna bak: hangi konudan
              kaç soru geleceğini gösterir. Boş hücre, o senaryoda o konudan soru olmadığı
              anlamına gelir.
            </p>
          )}
          <div className={tekDagilim ? "ys-wrap ys-tek" : "ys-wrap"}>
            <table className="ys-table">
              <thead>
                <tr>
                  <th scope="col">Konu</th>
                  {toplamlar.map((_, i) => (
                    <th key={i} scope="col">
                      {tekDagilim ? "Soru sayısı" : <abbr title={`Senaryo ${i + 1}`}>S{i + 1}</abbr>}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {senaryo.satirlar.map((r, i) => (
                  <tr key={i}>
                    <th scope="row">
                      {r.topic && getTopic(r.topic) ? <Link href={`/konular/${r.topic}`}>{r.konu}</Link> : r.konu}
                    </th>
                    {r.sayilar.map((n, j) => (
                      <td key={j} className={n === 0 ? "ys-bos" : undefined}>
                        {n === 0 ? "" : n}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <th scope="row">Toplam soru</th>
                  {toplamlar.map((n, i) => (
                    <td key={i}>{n}</td>
                  ))}
                </tr>
              </tfoot>
            </table>
          </div>
          <p className="yazili-plan-note">
            Kaynak:{" "}
            <a href={senaryo.kaynakUrl} rel="noopener noreferrer" target="_blank">
              {senaryo.kaynakAd}
            </a>
            . Sayılar tablodan birebir alınmıştır.
          </p>
        </section>
      )}

      {y.ekAnlatim && y.ekAnlatim.length > 0 && (
        <section aria-label="Yeni konular — kısa anlatım" className="yazili-ekanlatim">
          <h2>Yeni konular — kısa anlatım</h2>
          <p className="yazili-kapsam-note">
            Bu başlıklar Maarif Modeli&apos;yle yeni geldi ve ayrıntılı konu
            anlatımları hazırlanıyor. Yazılıya kadar işini görecek kısa anlatımı
            aşağıda bulabilirsin.
          </p>
          {y.ekAnlatim.map((e, i) => (
            <div key={i} className="yazili-ekanlatim-item">
              <h3>{e.baslik}</h3>
              <p><MathText text={e.icerik} /></p>
            </div>
          ))}
        </section>
      )}

      <section aria-label="Nasıl sorulur">
        <h2>Sınavda nasıl sorulur?</h2>
        <ul className="yazili-list">
          {y.nasilSorulur.map((n, i) => (
            <li key={i}><MathText text={n} /></li>
          ))}
        </ul>
      </section>

      {ornekler.length > 0 && (
        <section aria-label="Örnek sorular" className="yazili-ornek" id="ornek-sorular">
          <h2>{sinav.kisa} örnek soruları ve çözümleri</h2>
          <p className="yazili-kapsam-note">
            Aşağıdaki {ornekler.length} soru yazılıdaki gibi açık uçludur. Önce kendin
            çöz ve adımlarını yaz, sonra çözümü açıp karşılaştır: yazılıda yalnızca
            sonuca değil, doğru adımlara da puan verilebilir.
            {y.ornekNotu && ` ${y.ornekNotu}`}
          </p>
          <ol className="yazili-ornek-list">
            {ornekler.map((o, i) => (
              <li key={i}>
                <h3>
                  Soru {i + 1} <span className="yo-konu">{o.konu}</span>
                </h3>
                <div className="yo-soru"><SoruMetni text={o.soru} /></div>
                <details>
                  <summary>Çözümü göster</summary>
                  <ol className="yo-cozum">
                    {o.cozum.map((c, j) => (
                      <li key={j}><MathText text={c} /></li>
                    ))}
                  </ol>
                  <p className="yo-cevap">
                    <strong>Cevap:</strong> <MathText text={o.cevap} />
                  </p>
                </details>
              </li>
            ))}
          </ol>
        </section>
      )}

      {denemeler.length > 0 && (
        <section aria-label="Deneme sınavları" className="yazili-deneme" id="deneme-sinavlari">
          <h2>Yazdırılabilir deneme sınavları (PDF)</h2>
          <p className="yazili-kapsam-note">
            Gerçek yazılı kâğıdı düzeninde, {denemeler[0].sorular.length} açık uçlu soruluk denemeler.
            Çözümlü PDF&apos;in sonunda adım adım cevap anahtarı var. Öğrenci PDF&apos;inde anahtar
            yok; son sayfadaki QR kod çözümlere götürür. Ücretsizdir; öğretmenler sınıfta
            çoğaltıp kullanabilir.
          </p>
          <ul className="yazili-deneme-list">
            {denemeler.map((d) => (
              <li key={d.no}>
                <span className="yd-ad">
                  Deneme {d.no}
                  <span className="yd-meta">
                    {d.etiket ? `${d.etiket} · ` : ""}{d.sorular.length} soru · 100 puan · {d.sure} dk
                  </span>
                  {d.resmiTabloNotu && <span className="yk-soon-badge yd-rozet">Resmî soru dağılımına göre</span>}
                </span>
                <span className="yd-links">
                  <a className="btn btn-primary" href={denemePdfPath(slug, d.no)} download>
                    Çözümlü PDF
                  </a>
                  <a className="btn btn-ghost" href={denemeOgrenciPdfPath(slug, d.no)} download>
                    Öğrenci PDF
                  </a>
                  <Link className="btn btn-ghost" href={`/yazili-sinavlar/${slug}/deneme-${d.no}`}>
                    Sayfada aç
                  </Link>
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section aria-label="Sık yapılan hatalar" className="yazili-tuzaklar">
        <h2>Sık yapılan hatalar ve tuzaklar</h2>
        <ul>
          {y.tuzaklar.map((t, i) => (
            <li key={i}>
              <strong>{t.baslik}.</strong> <MathText text={t.aciklama} />
            </li>
          ))}
        </ul>
      </section>

      <section aria-label="Çalışma planı">
        <h2>{y.planBaslik ?? sinav.planBaslik}</h2>
        <ol className="yazili-plan">
          {y.plan.map((p, i) => (
            <li key={i}>
              <span className="yp-aralik">{p.aralik}</span>
              <span className="yp-is">{p.is}</span>
            </li>
          ))}
        </ol>
        <p className="yazili-plan-note">
          Pratik için {ornekler.length > 0 ? "yukarıdaki örnek sorulardan sonra " : ""}her konunun kendi
          sayfasındaki çözümlü soru bankasını kullan; kapsam başlıklarına tıklayarak ulaşabilirsin.
        </p>
      </section>

      {y.soruTipleri && y.soruTipleri.some((s) => getSoruTipleri(s)) && (
        <section aria-label="Soru tipleri" className="konu-related">
          <h2>Bu konuların soru tipleri</h2>
          <ul>
            {y.soruTipleri
              .filter((s) => getSoruTipleri(s))
              .map((s) => {
                const t = getTopic(s);
                return (
                  <li key={s}>
                    <Link href={`/soru-tipleri/${s}`}>
                      {t ? t.title : s} — soru tipleri ve tuzakları
                    </Link>
                  </li>
                );
              })}
          </ul>
        </section>
      )}

      {diger && (
        <section aria-label="Diğer yazılı" className="yazili-blogcta">
          <p>
            {(y.sinav ?? 1) === 1 ? "Sırada ikinci yazılı mı var? " : "Birinci yazılının konularına dönmek için: "}
            <Link href={`/yazili-sinavlar/${diger.slug}`}>
              {diger.gradeLabel} matematik {SINAVLAR[diger.sinav ?? 1].kisa.toLocaleLowerCase("tr")} konuları →
            </Link>
          </p>
        </section>
      )}

      <section aria-label="Sıkça sorulan sorular" className="yazili-sss">
        <h2>Sıkça sorulan sorular</h2>
        {y.sss.map((s, i) => (
          <div key={i} className="yazili-sss-item">
            <h3>{s.soru}</h3>
            <p>{s.cevap}</p>
          </div>
        ))}
      </section>
    </main>
  );
}
