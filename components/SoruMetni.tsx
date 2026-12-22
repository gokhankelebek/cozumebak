import MathText from "@/components/quiz/MathText";

// Splits a question into its stem and its parts ("a) …", "b) …") so each part
// starts on its own line. The data keeps the parts inline; a split is only
// made in front of "a) ", "b) " … in order, and never inside $…$.
function parcalar(soru: string): string[] {
  const out: string[] = [];
  let rest = soru;
  for (const harf of "abcde") {
    const i = rest.search(new RegExp(`(^|\\s)${harf}\\) `));
    if (i < 0) break;
    const head = rest.slice(0, i);
    if ((head.match(/\$/g)?.length ?? 0) % 2 === 1) return [soru]; // marker inside maths: leave as is
    out.push(head);
    rest = rest.slice(i).trimStart();
  }
  if (out.length < 2) return [soru]; // no parts, or a lone "a)"
  out.push(rest);
  return out.filter((t, j) => j > 0 || t.trim().length > 0);
}

/** An open-ended question's text (exam papers and sample questions), parts on their own lines. */
export default function SoruMetni({ text }: { text: string }) {
  return (
    <>
      {parcalar(text).map((t, j) =>
        j === 0 ? (
          <MathText key={j} text={t} />
        ) : (
          <span key={j} className="dk-parca">
            <MathText text={t} />
          </span>
        ),
      )}
    </>
  );
}
