import Link from "next/link";
import { getSoruTipleri } from "@/lib/soru-tipleri";
import { isGradeTopic } from "@/lib/curriculum";
import MathText from "@/components/quiz/MathText";
import { lowerOutsideMath } from "@/lib/mathText";

// "Sınavda Tuzaklar" — surfaces the soru-tipleri knowledge base on lesson
// pages. Each line pairs an ÖSYM archetype with the classic student mistake
// (celdirici) it's designed to punish, so the student reads the traps BEFORE
// attempting the quiz below. Renders nothing for topics without a KB file;
// as the KB grows, lessons pick this up automatically — no MDX edits.
export default function Tuzaklar({ slug }: { slug: string }) {
  const kb = getSoruTipleri(slug);
  if (!kb || kb.tipler.length === 0) return null;

  // High-frequency archetypes first (stable within each group), one trap per
  // archetype, capped so the block warns rather than lectures. The full
  // catalogue (every archetype + every trap + method) lives on /soru-tipleri.
  const withTraps = [...kb.tipler]
    .sort((a, b) => Number(b.sikCikar) - Number(a.sikCikar))
    .filter((t) => t.celdiriciler.length > 0);
  const rows = withTraps
    .slice(0, 6)
    .map((t) => ({ id: t.id, ad: t.ad, c: t.celdiriciler[0] }));

  if (rows.length === 0) return null;

  return (
    <aside className="tuzaklar" aria-label="Sınavda tuzaklar">
      <p className="tuzaklar-eyebrow">Sınavda Tuzaklar</p>
      <p className="tuzaklar-sub">
        {isGradeTopic(slug)
          ? "Yazılıda puan en çok şu hatalarla gider; sorulara başlamadan bir kez oku:"
          : "ÖSYM bu konuda çeldiricileri tam şu hatalar üzerine kurar — sorulara başlamadan bir kez oku:"}
      </p>
      <ul>
        {rows.map((r) => (
          <li key={r.id}>
            <strong><MathText text={r.ad} />:</strong> <MathText text={r.c.hata} /> <span aria-hidden="true">→</span>{" "}
            <em><MathText text={lowerOutsideMath(r.c.uretir)} /></em>
          </li>
        ))}
      </ul>
      <p className="tuzaklar-more">
        <Link href={`/soru-tipleri/${slug}`}>
          Bu konunun {kb.tipler.length} soru tipinin tamamı — yöntem ve tüm
          tuzaklar →
        </Link>
      </p>
    </aside>
  );
}
