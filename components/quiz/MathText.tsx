import { Fragment, type ReactNode } from "react";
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

function renderPart(part: string, key: number): ReactNode {
  return part.length > 4 && part.startsWith("$$") && part.endsWith("$$") ? (
    <Math key={key} tex={part.slice(2, -2)} display />
  ) : part.length > 2 && part.startsWith("$") && part.endsWith("$") ? (
    <Math key={key} tex={part.slice(1, -1)} />
  ) : (
    <Fragment key={key}>{part}</Fragment>
  );
}

// **...** is bold and may wrap formulas ("**toplamının $5$**"). Maths is split
// out first, so asterisks inside a formula are never read as bold markers.
// A marker without a partner stays in the text as written.
export default function MathText({ text }: { text: string }) {
  const runs: string[][] = [[]]; // odd runs are the bold ones
  text.split(MATH_SEGMENT).forEach((part, i) => {
    if (i % 2 === 1) {
      runs[runs.length - 1].push(part);
      return;
    }
    part.split("**").forEach((piece, j) => {
      if (j > 0) runs.push([]);
      if (piece) runs[runs.length - 1].push(piece);
    });
  });
  if (runs.length % 2 === 0) {
    const tail = runs.pop()!;
    runs[runs.length - 1].push("**", ...tail);
  }

  return (
    <>
      {runs.map((run, i) =>
        i % 2 === 1 ? <strong key={i}>{run.map(renderPart)}</strong> : <Fragment key={i}>{run.map(renderPart)}</Fragment>,
      )}
    </>
  );
}
