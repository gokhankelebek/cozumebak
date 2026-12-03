import { Fragment } from "react";
import Math from "@/components/Math";

// Renders a quiz string that mixes Turkish text with math segments:
// $...$ is inline math and $$...$$ is display math (its own centred line).
// Math is rendered server-side by the existing <Math> (KaTeX renderToString),
// so quiz content ships as static, crawlable HTML like the rest of the site.
//
// $$...$$ must be matched before $...$. Matching only single dollars leaves
// the outer pair of a $$...$$ behind, and the stray "$" then pairs with the
// next one and typesets the Turkish text between them as a formula.
// scripts/check-math.mjs uses the same pattern; keep the two in step.
export const MATH_SEGMENT = /(\$\$[^$]+\$\$|\$[^$]+\$)/g;

export default function MathText({ text }: { text: string }) {
  const parts = text.split(MATH_SEGMENT);
  return (
    <>
      {parts.map((part, i) =>
        part.length > 4 && part.startsWith("$$") && part.endsWith("$$") ? (
          <Math key={i} tex={part.slice(2, -2)} display />
        ) : part.length > 2 && part.startsWith("$") && part.endsWith("$") ? (
          <Math key={i} tex={part.slice(1, -1)} />
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}
