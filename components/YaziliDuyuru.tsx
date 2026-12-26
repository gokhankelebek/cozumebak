import { unstable_cache } from "next/cache";
import Link from "next/link";
import DuyuruSuresi from "@/components/DuyuruSuresi";
import { anasayfaDuyurulari, duyuruAktif, getYazili, type SinavDuyurusu } from "@/lib/yazili";
import { getDenemeler, denemePdfPath, onerilenDeneme } from "@/lib/yazili-denemeler";

// Dated callout for a grade's upcoming yazılı: points a reader of a lesson, a
// soru tipleri page or the homepage at the practice exams, which otherwise sit
// far down the page. Counts come from the deneme data, so the text cannot
// drift from it. Renders nothing once the callout's end date has passed (see
// SINAV_DUYURULARI in lib/yazili); no deploy is needed for that.

// Makes the page being rendered regenerate once, when the callout ends. Pages
// are static; reading a cache entry that lives N seconds lowers that page's own
// revalidate time to N. So only pages showing a callout are regenerated, and
// the regenerated page has none and is fully static again. (An hourly
// `revalidate` would keep re-rendering every lesson all year.)
async function bitinceYenile(biter: string) {
  const saniye = Math.ceil((new Date(biter).getTime() - Date.now()) / 1000);
  await unstable_cache(async () => true, ["sinav-duyuru", biter], { revalidate: Math.max(saniye, 1) })();
}

export default async function YaziliDuyuru({ duyuru }: { duyuru: SinavDuyurusu }) {
  if (!duyuruAktif(duyuru)) return null;
  const { slug, baslik, biter } = duyuru;
  const denemeler = getDenemeler(slug);
  const onerilen = onerilenDeneme(slug);
  if (!onerilen) return null;
  await bitinceYenile(biter);

  return (
    <DuyuruSuresi biter={biter}>
      <aside className="sinav-duyuru" aria-label="Yazılı denemeleri">
        <div className="sd-text">
          <p className="sd-title">{baslik}</p>
          <p className="sd-sub">
            {denemeler.length} ücretsiz deneme · her biri {onerilen.sorular.length} açık uçlu soru · adım adım çözümlü
          </p>
        </div>
        <div className="sd-links">
          <Link className="btn btn-primary" href={`/yazili-sinavlar/${slug}/deneme-${onerilen.no}`}>
            Denemeyi çöz
          </Link>
          <a className="btn btn-ghost" href={denemePdfPath(slug, onerilen.no)} download>
            PDF indir
          </a>
          <Link className="sd-more" href={`/yazili-sinavlar/${slug}`}>
            Sınav rehberi →
          </Link>
        </div>
      </aside>
    </DuyuruSuresi>
  );
}

// Homepage version. One exam on the next exam day: the callout above. Several
// grades on the same day (12 Ocak: 10 and 11): one callout with a button each.
export async function AnasayfaDuyuru() {
  const duyurular = anasayfaDuyurulari();
  if (duyurular.length === 0) return null;
  if (duyurular.length === 1) return <YaziliDuyuru duyuru={duyurular[0]} />;

  const siniflar = duyurular.map((d) => ({
    slug: d.slug,
    sinif: getYazili(d.slug)!.gradeLabel,
    adet: getDenemeler(d.slug).length,
  }));
  // "12 Ocak 2027 Salı · okul geneli" → "12 Ocak"
  const gun = getYazili(duyurular[0].slug)!.windowLabel!.split(" ").slice(0, 2).join(" ");
  const { biter } = duyurular[0];
  await bitinceYenile(biter);

  return (
    <DuyuruSuresi biter={biter}>
      <aside className="sinav-duyuru" aria-label="Yazılı denemeleri">
        <div className="sd-text">
          <p className="sd-title">{gun} matematik yazılısına hazır mısın?</p>
          <p className="sd-sub">
            {siniflar.map((s) => `${s.sinif}: ${s.adet} ücretsiz deneme`).join(" · ")} · adım adım çözümlü
          </p>
        </div>
        <div className="sd-links">
          {siniflar.map((s) => (
            <Link key={s.slug} className="btn btn-primary" href={`/yazili-sinavlar/${s.slug}`}>
              {s.sinif}
            </Link>
          ))}
        </div>
      </aside>
    </DuyuruSuresi>
  );
}
