#!/usr/bin/env node
/**
 * Prints every yazılı deneme page to public/yazili/<slug>-deneme-<no>.pdf.
 *
 *   node scripts/make-exam-pdfs.mjs [baseUrl]     default http://localhost:3000
 *
 * Needs a running site (npm run dev, or npm run build && npm start) and Google
 * Chrome. The PDF is the deneme page through the print stylesheet, so run this
 * again whenever lib/yazili-denemeler.ts or the print CSS changes, and commit
 * the PDFs.
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const BASE = process.argv[2] ?? "http://localhost:3000";
const CHROME =
  process.env.CHROME_PATH ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
if (!existsSync(CHROME)) {
  console.error(`Chrome not found at ${CHROME}. Set CHROME_PATH.`);
  process.exit(1);
}

// Slugs and exam numbers straight from the data file, without a TS loader.
const src = readFileSync("lib/yazili-denemeler.ts", "utf8");
const jobs = [];
let slug = null;
for (const line of src.split("\n")) {
  const s = /^  "([a-z0-9-]+)": \[$/.exec(line);
  if (s) slug = s[1];
  const n = /^      no: (\d+),$/.exec(line);
  if (n && slug) jobs.push({ slug, no: Number(n[1]) });
}
if (jobs.length === 0) {
  console.error("No exams found in lib/yazili-denemeler.ts");
  process.exit(1);
}

const outDir = join("public", "yazili");
mkdirSync(outDir, { recursive: true });
for (const { slug, no } of jobs) {
  const out = join(outDir, `${slug}-deneme-${no}.pdf`);
  execFileSync(
    CHROME,
    [
      "--headless=new",
      "--disable-gpu",
      "--no-pdf-header-footer",
      "--virtual-time-budget=15000",
      `--print-to-pdf=${out}`,
      `${BASE}/yazili-sinavlar/${slug}/deneme-${no}`,
    ],
    { stdio: "ignore" },
  );
  console.log(`${out}  ${(statSync(out).size / 1024).toFixed(0)} KB`);
}
