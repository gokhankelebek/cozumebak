"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { track } from "@/lib/track";

// ─────────────────────────────────────────────────────────────────────────────
// Site-wide GA4 events for the exam material, recorded from one delegated
// listener so server components (the callout, the yazılı pages, the lessons)
// need no client code of their own:
//   exam_cta_click  a link inside the dated exam callout (.sinav-duyuru)
//   pdf_click       any link to a practice-exam PDF (/yazili/*.pdf)
//   solution_open   the first solution or hint opened on a page view
//   exam_open       a practice-exam page (/yazili-sinavlar/<slug>/deneme-<n>)
// Params are paths and slugs only, nothing personal. A click is not a finished
// exam and a PDF click is not a print; read the numbers that way.
// ─────────────────────────────────────────────────────────────────────────────

const DENEME = /^\/yazili-sinavlar\/([^/]+)\/deneme-(\d+)\/?$/;
const PDF = /^\/yazili\/([^/]+)\.pdf$/;

function ctaTarget(path: string): string {
  if (PDF.test(path)) return "pdf";
  if (DENEME.test(path)) return "deneme";
  return "rehber";
}

export default function TrackClicks() {
  const pathname = usePathname();

  useEffect(() => {
    const m = DENEME.exec(pathname);
    if (m) track("exam_open", { exam: m[1], deneme: Number(m[2]) });

    let solutionSeen = false;
    function onClick(e: MouseEvent) {
      const el = e.target instanceof Element ? e.target : null;
      if (!el) return;

      const link = el.closest("a[href]");
      if (link) {
        let path: string;
        try {
          const url = new URL(link.getAttribute("href") ?? "", window.location.href);
          if (url.origin !== window.location.origin) return;
          path = url.pathname;
        } catch {
          return;
        }
        const inCta = !!link.closest(".sinav-duyuru");
        if (inCta) track("exam_cta_click", { target: ctaTarget(path), from: pathname });
        const pdf = PDF.exec(path);
        if (pdf) track("pdf_click", { file: pdf[1], from: pathname, place: inCta ? "cta" : "page" });
        return;
      }

      if (!solutionSeen && el.closest(".reveal-btn")) {
        solutionSeen = true;
        track("solution_open", { page: pathname });
      }
    }

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [pathname]);

  return null;
}
