import Link from "next/link";
import { duyuruAktif, type SinavDuyurusu } from "@/lib/yazili";
import { getDenemeler, denemePdfPath } from "@/lib/yazili-denemeler";

// Dated callout for a grade's upcoming yazılı: points a reader of a lesson, a
// soru tipleri page or the homepage at the practice exams, which otherwise sit
// far down the page. Counts come from the deneme data, so the text cannot
// drift from it. Renders nothing once the callout's end date has passed (see
// SINAV_DUYURULARI in lib/yazili).
export default function YaziliDuyuru({ duyuru }: { duyuru: SinavDuyurusu }) {
  if (!duyuruAktif(duyuru)) return null;
  const { slug, baslik } = duyuru;
  const denemeler = getDenemeler(slug);
  if (denemeler.length === 0) return null;
  const ilk = denemeler[0];

  return (
    <aside className="sinav-duyuru" aria-label="Yazılı denemeleri">
      <div className="sd-text">
        <p className="sd-title">{baslik}</p>
        <p className="sd-sub">
          {denemeler.length} ücretsiz deneme · her biri {ilk.sorular.length} açık uçlu soru · adım adım çözümlü
        </p>
      </div>
      <div className="sd-links">
        <Link className="btn btn-primary" href={`/yazili-sinavlar/${slug}/deneme-${ilk.no}`}>
          Denemeyi çöz
        </Link>
        <a className="btn btn-ghost" href={denemePdfPath(slug, ilk.no)} download>
          PDF indir
        </a>
        <Link className="sd-more" href={`/yazili-sinavlar/${slug}`}>
          Sınav rehberi →
        </Link>
      </div>
    </aside>
  );
}
