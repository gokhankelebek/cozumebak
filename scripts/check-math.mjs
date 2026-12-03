#!/usr/bin/env node
/**
 * LaTeX check for the whole site.
 *
 *   npm run check:math                    every page of the last build
 *   npm run check:math -- <file> ...      source files (.mdx, .ts), no build needed
 *
 * The site renders math with `throwOnError: false`, so a broken formula never
 * fails the build: it ships as red source text, or worse, as Turkish prose
 * typeset in math italics. This script is the gate that the build is not.
 *
 * Built mode reads the prerendered HTML in .next/server/app, so it sees what a
 * student sees, whichever renderer produced it (MDX, <MathText>, <Math>).
 * Run `npm run build` first. Source mode parses the files directly and is the
 * quick check for one page while writing.
 *
 * What is reported as an ERROR (exit code 1):
 *   - KaTeX cannot parse the formula.
 *   - A character KaTeX has no glyph for, or Turkish letters in math mode.
 *   - Prose inside a formula: Turkish words outside \text{...}. This is what an
 *     unpaired "$" produces.
 *   - A "$" or a raw LaTeX command left in the visible text of a page.
 *   - An empty formula.
 * WARNINGs do not fail the run: other KaTeX strict-mode notices.
 */
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join, relative, extname } from "node:path";
import katex from "katex";

const ROOT = process.cwd();
const BUILD_DIR = join(ROOT, ".next", "server", "app");

// Same pattern as components/quiz/MathText.tsx. Keep the two in step.
const MATH_SEGMENT = /(\$\$[^$]+\$\$|\$[^$]+\$)/g;

// Pages that show LaTeX source or "$" on purpose. Path prefixes under the site root.
const ALLOW_RAW_TEXT = ["/dev/"];

const TURKISH = /[çğıöşüÇĞİÖŞÜ]/;
// Strict-mode codes that mean the student sees something wrong.
const STRICT_ERRORS = new Set(["unknownSymbol", "unicodeTextInMathMode"]);

/** @returns {{level: "error"|"warning", msg: string}[]} */
function checkFormula(tex, display, fromCode = false) {
  const out = [];
  if (!tex.trim()) return [{ level: "error", msg: "empty formula" }];

  // "\textit" written with one backslash in a normal JS string becomes a TAB
  // followed by "extit". Same for \b, \f, \v, \r. KaTeX then typesets the
  // leftover letters, so the formula parses and still shows garbage.
  if (/[\x08\x0b\x0c\r]/.test(tex) || (fromCode && tex.includes("\t"))) {
    out.push({
      level: "error",
      msg: "control character in formula: a LaTeX command written with a single backslash in a string (use \\\\ or String.raw)",
    });
  }

  try {
    katex.renderToString(tex, {
      displayMode: display,
      throwOnError: true,
      output: "html",
      strict: (code, msg) => {
        // One notice per kind per formula; KaTeX reports every character.
        if (!out.some((p) => p.code === code)) {
          out.push({
            code,
            level: STRICT_ERRORS.has(code) ? "error" : "warning",
            msg: `KaTeX ${code}: ${msg}`,
          });
        }
        return "ignore";
      },
    });
  } catch (e) {
    out.push({ level: "error", msg: `KaTeX cannot parse: ${e.message.replace(/\s+/g, " ")}` });
  }

  // Prose check: drop everything that is allowed to hold words, then look for
  // words in what is left.
  let bare = tex;
  for (let i = 0; i < 4; i++) {
    bare = bare.replace(
      /\\(?:text|textbf|textit|textrm|textsf|texttt|mathrm|mathbf|mathit|mathsf|operatorname\*?|mbox|hbox|tag)\s*\{[^{}]*\}/g,
      " ",
    );
  }
  bare = bare.replace(/\\[a-zA-Z]+\*?/g, " ");
  if (TURKISH.test(bare)) {
    out.push({ level: "error", msg: "Turkish letters in math mode (text outside \\text{...}, or an unpaired $)" });
  } else if (/[a-z]{4,}[\s,.;:]+[a-z]{4,}/.test(bare)) {
    // Lower case only: "ABCD \leftrightarrow ADCB" is point labels, not prose.
    out.push({ level: "error", msg: "words in math mode (text outside \\text{...}, or an unpaired $)" });
  }

  // De-duplicate identical notices from one formula.
  const seen = new Set();
  return out.filter((p) => !seen.has(p.level + p.msg) && seen.add(p.level + p.msg));
}

const clip = (s, n = 110) => {
  const t = s.replace(/\s+/g, " ").trim();
  return t.length > n ? t.slice(0, n) + "…" : t;
};

function decodeEntities(s) {
  return s
    .replace(/&#x([0-9a-fA-F]+);/g, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&");
}

// ---------------------------------------------------------------- built mode

function* htmlFiles(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* htmlFiles(p);
    else if (e.name.endsWith(".html")) yield p;
  }
}

function checkBuiltPage(file) {
  const html = readFileSync(file, "utf8");
  const route = "/" + relative(BUILD_DIR, file).replace(/\.html$/, "").replace(/(^|\/)index$/, "");
  const problems = [];
  let formulas = 0;

  const errSpans = html.match(/class="[^"]*katex-error[^"]*"[^>]*>[^<]*/g) ?? [];
  for (const s of errSpans) {
    problems.push({ level: "error", msg: "KaTeX error rendered on the page", where: clip(decodeEntities(s.replace(/^[^>]*>/, ""))) });
  }

  // Every rendered formula carries its LaTeX source in aria-label.
  const tagRe = /<(span|div)\b([^>]*\brole="img"[^>]*)>(<span class="katex)?/g;
  for (const m of html.matchAll(tagRe)) {
    const attrs = m[2];
    if (!/katex/.test(attrs) && !m[3]) continue; // some other role="img" (a figure)
    const label = attrs.match(/aria-label="([^"]*)"/);
    if (!label) continue;
    formulas++;
    const tex = decodeEntities(label[1]);
    const display = m[1] === "div" || /katex-display/.test(attrs);
    for (const p of checkFormula(tex, display)) problems.push({ ...p, where: clip(tex) });
  }

  if (!ALLOW_RAW_TEXT.some((p) => route.startsWith(p))) {
    const text = decodeEntities(
      html
        .replace(/<(script|style|annotation|template)\b[\s\S]*?<\/\1>/g, " ")
        .replace(/<[^>]+>/g, ""),
    );
    for (const m of text.matchAll(/\$|\\(?:[a-zA-Z]{2,}|[()[\]])/g)) {
      const at = m.index;
      problems.push({
        level: "error",
        msg: m[0] === "$" ? 'stray "$" in the visible text' : `raw LaTeX "${m[0]}" in the visible text`,
        where: clip(text.slice(Math.max(0, at - 50), at + 60)),
      });
    }
  }
  return { name: route || "/", formulas, problems };
}

// --------------------------------------------------------------- source mode

async function checkMdx(file) {
  const [{ unified }, { default: remarkParse }, { default: remarkMdx }, { default: remarkMath }, { visit }] =
    await Promise.all([
      import("unified"),
      import("remark-parse"),
      import("remark-mdx"),
      import("remark-math"),
      import("unist-util-visit"),
    ]);
  const src = readFileSync(file, "utf8");
  const problems = [];
  let formulas = 0;
  let tree;
  try {
    tree = unified().use(remarkParse).use(remarkMdx).use(remarkMath).parse(src);
  } catch (e) {
    return { name: file, formulas, problems: [{ level: "error", msg: `MDX cannot be parsed: ${e.message}`, where: "" }] };
  }
  visit(tree, (node) => {
    const line = node.position?.start.line;
    if (node.type === "inlineMath" || node.type === "math") {
      formulas++;
      for (const p of checkFormula(node.value, node.type === "math")) {
        problems.push({ ...p, where: `line ${line}: ${clip(node.value)}` });
      }
    } else if (node.type === "text" && node.value.includes("$")) {
      problems.push({ level: "error", msg: 'stray "$" in text (unpaired delimiter)', where: `line ${line}: ${clip(node.value)}` });
    }
  });
  return { name: file, formulas, problems };
}

async function checkTs(file) {
  const ts = (await import("typescript")).default;
  const src = readFileSync(file, "utf8");
  const sf = ts.createSourceFile(file, src, ts.ScriptTarget.Latest, true);
  const problems = [];
  let formulas = 0;
  const walk = (node) => {
    if ((ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) && node.text.includes("$")) {
      const line = sf.getLineAndCharacterOfPosition(node.getStart()).line + 1;
      // String.raw`...` keeps its backslashes; every other literal is cooked.
      const isRaw =
        ts.isNoSubstitutionTemplateLiteral(node) &&
        ts.isTaggedTemplateExpression(node.parent) &&
        node.parent.tag.getText() === "String.raw";
      const value = isRaw ? node.rawText : node.text;
      for (const part of value.split(MATH_SEGMENT)) {
        const display = part.length > 4 && part.startsWith("$$") && part.endsWith("$$");
        const inline = !display && part.length > 2 && part.startsWith("$") && part.endsWith("$");
        if (display || inline) {
          formulas++;
          const tex = display ? part.slice(2, -2) : part.slice(1, -1);
          for (const p of checkFormula(tex, display, true)) problems.push({ ...p, where: `line ${line}: ${clip(tex)}` });
        } else if (part.includes("$")) {
          problems.push({ level: "error", msg: 'stray "$" in text (unpaired delimiter)', where: `line ${line}: ${clip(part)}` });
        }
      }
    }
    ts.forEachChild(node, walk);
  };
  walk(sf);
  return { name: file, formulas, problems };
}

// ---------------------------------------------------------------------- main

const args = process.argv.slice(2);
const results = [];

if (args.length) {
  for (const f of args) {
    if (!existsSync(f)) {
      results.push({ name: f, formulas: 0, problems: [{ level: "error", msg: "file not found", where: "" }] });
    } else if ([".mdx", ".md"].includes(extname(f))) {
      results.push(await checkMdx(f));
    } else if ([".ts", ".tsx", ".mjs", ".js"].includes(extname(f))) {
      results.push(await checkTs(f));
    } else {
      results.push({ name: f, formulas: 0, problems: [{ level: "error", msg: "unsupported file type", where: "" }] });
    }
  }
} else {
  if (!existsSync(BUILD_DIR)) {
    console.error("check-math: no build found at .next/server/app. Run `npm run build` first.");
    process.exit(2);
  }
  for (const f of htmlFiles(BUILD_DIR)) results.push(checkBuiltPage(f));
}

let errors = 0;
let warnings = 0;
let formulas = 0;
const showWarnings = process.env.CHECK_MATH_WARNINGS === "1";
for (const r of results.sort((a, b) => a.name.localeCompare(b.name))) {
  formulas += r.formulas;
  const errs = r.problems.filter((p) => p.level === "error");
  const warns = r.problems.filter((p) => p.level === "warning");
  errors += errs.length;
  warnings += warns.length;
  const shown = showWarnings ? r.problems : errs;
  if (!shown.length) continue;
  console.log(`\n${r.name}`);
  for (const p of shown) console.log(`  ${p.level === "error" ? "ERROR" : "warn "}  ${p.msg}${p.where ? `\n         ${p.where}` : ""}`);
}

const scope = args.length ? `${results.length} file(s)` : `${results.length} built pages`;
console.log(
  `\ncheck-math: ${scope}, ${formulas} formulas, ${errors} error(s), ${warnings} warning(s)` +
    (warnings && !showWarnings ? " (CHECK_MATH_WARNINGS=1 to list warnings)" : ""),
);
process.exit(errors ? 1 : 0);
