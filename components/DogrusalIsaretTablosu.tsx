import MathText from "@/components/quiz/MathText";

/**
 * İşaret tablosu of a doğrusal fonksiyon (one zero), e.g.
 *   <DogrusalIsaretTablosu sifir="8" isaret="+-" />
 * sifir and ad are LaTeX without the dollar signs; isaret is the sign on the
 * left of the zero, then on its right. Built from spans, so it can also sit
 * inside a solution step.
 */
export default function DogrusalIsaretTablosu({
  sifir,
  isaret,
  ad = "f(x)",
}: {
  sifir: string;
  isaret: "+-" | "-+";
  ad?: string;
}) {
  const [sol, sag] = isaret;
  const soz = (s: string) => (s === "+" ? "pozitif" : "negatif");
  return (
    <span className="isaret-tablosu" role="group" aria-label={`İşaret tablosu: sıfırın solunda ${soz(sol)}, sağında ${soz(sag)}`}>
      <span className="it-ad"><MathText text="$x$" /></span>
      <span><MathText text="$-\infty$" /></span>
      <span />
      <span><MathText text={`$${sifir}$`} /></span>
      <span />
      <span><MathText text="$\infty$" /></span>
      <span className="it-ad it-alt"><MathText text={`$${ad}$`} /></span>
      <span className="it-alt it-isaret"><MathText text={`$${sol}$`} /></span>
      <span className="it-alt"><MathText text="$0$" /></span>
      <span className="it-alt it-isaret"><MathText text={`$${sag}$`} /></span>
    </span>
  );
}
