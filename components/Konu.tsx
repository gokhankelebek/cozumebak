import Link from "next/link";
import { getTopic, getUnit, trackMeta, breadcrumb } from "@/lib/curriculum";
import { getQuizCount } from "@/lib/sorular";
import { weightChip, isMaarifLeaving, MAARIF_NOTE } from "@/lib/examInsights";
import JsonLd from "@/components/JsonLd";
import YaziliDuyuru from "@/components/YaziliDuyuru";
import { sinavDuyurusu } from "@/lib/yazili";
import { breadcrumbLd, learningResourceLd } from "@/lib/jsonLd";

// Manifest-driven lesson header. The author writes only <Konu slug="..."/> at
// the top of the MDX; breadcrumb, eyebrow, title and chips all come from
// lib/curriculum.ts. Reuses the existing .crumb / .konu-head / .chips CSS.
export default function Konu({ slug }: { slug: string }) {
  const topic = getTopic(slug);
  if (!topic) return null;

  const tm = trackMeta(topic.track);
  const unit = getUnit(topic.unit);
  const crumbs = breadcrumb(slug);
  const eyebrow = unit ? `${tm.label} · ${unit.title}` : tm.label;

  // The manifest count covers worked examples + the quiz (audited against the
  // live pages 2026-11-01); the bank alone (~6) undercounts the page.
  const questionCount = topic.questionCount ?? getQuizCount(slug);

  const examChip = weightChip(topic.unit);
  const maarifLeaving = isMaarifLeaving(slug, topic.unit);
  const duyuru = sinavDuyurusu(slug, topic.track);

  const chips = [
    topic.minutes ? `~${topic.minutes} dk okuma` : null,
    topic.difficulty ? `Zorluk: ${topic.difficulty}` : null,
    questionCount ? `${questionCount} çözümlü soru` : null,
    examChip,
  ].filter(Boolean) as string[];

  return (
    <>
      <JsonLd data={breadcrumbLd(slug)} />
      <JsonLd data={learningResourceLd(slug)} />
      <nav className="crumb">
        {crumbs.map((c, i) => {
          const last = i === crumbs.length - 1;
          return (
            <span key={i}>
              {i > 0 && " › "}
              {c.href && !last ? (
                <Link href={c.href}>{c.label}</Link>
              ) : last ? (
                <strong>{c.label}</strong>
              ) : (
                c.label
              )}
            </span>
          );
        })}
      </nav>
      <header className="konu-head">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{topic.title}</h1>
        {chips.length > 0 && (
          <div className="chips">
            {chips.map((e, i) => (
              <span key={i}>{e}</span>
            ))}
          </div>
        )}
        {maarifLeaving && <p className="maarif-note">{MAARIF_NOTE}</p>}
      </header>
      {duyuru && <YaziliDuyuru duyuru={duyuru} />}
    </>
  );
}
