#!/usr/bin/env node
/**
 * Prints every yazılı deneme page to two PDFs in public/yazili:
 *   <slug>-deneme-<no>.pdf          paper and answer key
 *   <slug>-deneme-<no>-ogrenci.pdf  paper only, with a QR code to the solutions
 *
 *   node scripts/make-exam-pdfs.mjs --qr                draw the QR codes (before the build)
 *   node scripts/make-exam-pdfs.mjs [baseUrl] [filter]  print; default http://localhost:3000,
 *                                                       filter e.g. 10-sinif or deneme-3
 *
 * After adding an exam: --qr, npm run build, npm start, then print. Needs Google
 * Chrome, and macOS for --qr. The PDFs are the deneme page through the print
 * stylesheet (the student copy is the same page at #ogrenci), so print again
 * whenever lib/yazili-denemeler.ts or the print CSS changes, and commit them.
 */
import { execFile, execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { promisify } from "node:util";

// Slugs and exam numbers straight from the data file, without a TS loader.
const src = readFileSync("lib/yazili-denemeler.ts", "utf8");
const exams = [];
let slug = null;
for (const line of src.split("\n")) {
  const s = /^  "([a-z0-9-]+)": \[$/.exec(line);
  if (s) slug = s[1];
  const n = /^      no: (\d+),$/.exec(line);
  if (n && slug) exams.push({ slug, no: Number(n[1]), ad: `${slug}-deneme-${n[1]}` });
}
if (exams.length === 0) {
  console.error("No exams found in lib/yazili-denemeler.ts");
  process.exit(1);
}

const outDir = join("public", "yazili");

if (process.argv[2] === "--qr") {
  mkdirSync(join(outDir, "qr"), { recursive: true });
  const input = exams
    .map(({ slug, no, ad }) =>
      `https://cozumebak.com/yazili-sinavlar/${slug}/deneme-${no}?utm_source=ogrenci-pdf&utm_medium=qr#cozumler\t${join(outDir, "qr", `${ad}.svg`)}`)
    .join("\n");
  execFileSync("swift", ["scripts/make-exam-qr.swift"], { input: `${input}\n`, stdio: ["pipe", "inherit", "inherit"] });
  console.log(`${exams.length} QR codes in ${join(outDir, "qr")}`);
  process.exit(0);
}

const BASE = process.argv[2] ?? "http://localhost:3000";
const FILTER = process.argv[3] ?? "";
const CHROME =
  process.env.CHROME_PATH ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
if (!existsSync(CHROME)) {
  console.error(`Chrome not found at ${CHROME}. Set CHROME_PATH.`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
const run = promisify(execFile);
const jobs = exams
  .filter((e) => e.ad.includes(FILTER))
  .flatMap(({ slug, no, ad }) => {
    const url = `${BASE}/yazili-sinavlar/${slug}/deneme-${no}`;
    return [
      { url, out: join(outDir, `${ad}.pdf`) },
      { url: `${url}#ogrenci`, out: join(outDir, `${ad}-ogrenci.pdf`) },
    ];
  });

// Four Chromes at a time, each with its own throwaway profile.
async function worker() {
  for (let job = jobs.shift(); job; job = jobs.shift()) {
    const profile = mkdtempSync(join(tmpdir(), "deneme-pdf-"));
    try {
      await run(CHROME, [
        "--headless=new",
        "--disable-gpu",
        "--no-first-run",
        "--no-pdf-header-footer",
        "--virtual-time-budget=15000",
        `--user-data-dir=${profile}`,
        `--print-to-pdf=${job.out}`,
        job.url,
      ], { timeout: 60_000 });
      console.log(`${job.out}  ${(statSync(job.out).size / 1024).toFixed(0)} KB`);
    } finally {
      rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
    }
  }
}
await Promise.all([worker(), worker(), worker(), worker()]);
