// Helpers for strings that mix Turkish prose with `$...$` LaTeX segments
// (soru-tipleri, yazılı örnek soruları). Rendering is <MathText>; these cover
// the two places a rendered formula cannot go.

const SEGMENT = /(\$[^$]+\$)/g;

/** Lower-cases the prose only. `\Delta` and `\delta` are different symbols. */
export function lowerOutsideMath(text: string): string {
  return text
    .split(SEGMENT)
    .map((p) => (p.startsWith("$") && p.endsWith("$") && p.length > 2 ? p : p.toLocaleLowerCase("tr")))
    .join("");
}

const SYMBOLS: Record<string, string> = {
  cdot: "·", times: "×", div: "÷", pm: "±", mp: "∓",
  le: "≤", leq: "≤", ge: "≥", geq: "≥", ne: "≠", neq: "≠", approx: "≈", equiv: "≡",
  Rightarrow: "⇒", Leftrightarrow: "⇔", rightarrow: "→", to: "→", leftrightarrow: "↔",
  infty: "∞", pi: "π", theta: "θ", alpha: "α", beta: "β", gamma: "γ", Delta: "Δ", delta: "δ",
  lambda: "λ", mu: "μ", sigma: "σ", varphi: "φ", phi: "φ", omega: "ω",
  in: "∈", notin: "∉", cup: "∪", cap: "∩", subset: "⊂", subseteq: "⊆", emptyset: "∅", setminus: "∖",
  land: "∧", lor: "∨", neg: "¬", parallel: "∥", perp: "⊥", triangle: "△", angle: "∠",
  cong: "≅", sim: "∼", circ: "∘", int: "∫", cdots: "⋯", ldots: "…", dots: "…",
  lfloor: "⌊", rfloor: "⌋", prime: "′", quad: " ", qquad: " ", "%": "%", "{": "{", "}": "}",
};

function texToPlain(tex: string): string {
  let s = tex;
  s = s.replace(/\^\\circ/g, "°").replace(/\{,\}/g, ",");
  s = s.replace(/\\(?:left|right|displaystyle|bigl|bigr|big|Big)\b/g, "");
  s = s.replace(/\\(?:text|mathrm|operatorname|mathbb|widehat|overline)\{([^{}]*)\}/g, "$1");
  // Innermost groups first, so nested fractions and roots unwind in order.
  for (let i = 0; i < 8; i++) {
    const before = s;
    s = s.replace(/\\[dt]?frac\{([^{}]*)\}\{([^{}]*)\}/g, (_, a: string, b: string) => {
      const wrap = (x: string) => (/^[\w.,°π]+$/.test(x.trim()) ? x.trim() : `(${x.trim()})`);
      return `${wrap(a)}/${wrap(b)}`;
    });
    s = s.replace(/\\sqrt\[([^\]]*)\]\{([^{}]*)\}/g, "$1√($2)");
    s = s.replace(/\\sqrt\{([^{}]*)\}/g, (_, a: string) => (/^[\w.,]+$/.test(a) ? `√${a}` : `√(${a})`));
    s = s.replace(/([\^_])\{([^{}]*)\}/g, (_, op: string, a: string) => (a.length === 1 ? `${op}${a}` : `${op}(${a})`));
    if (s === before) break;
  }
  s = s.replace(/\\([A-Za-z]+|[%{}])/g, (_, name: string) => SYMBOLS[name] ?? name);
  s = s.replace(/\\[,;:! ]/g, " ").replace(/[{}]/g, "");
  return s.replace(/\s+/g, " ").trim();
}

/** Plain-text reading of a mixed string, for JSON-LD and other non-HTML output. */
export function mathToPlain(text: string): string {
  return text
    .split(SEGMENT)
    .map((p) => (p.startsWith("$") && p.endsWith("$") && p.length > 2 ? texToPlain(p.slice(1, -1)) : p))
    .join("");
}
