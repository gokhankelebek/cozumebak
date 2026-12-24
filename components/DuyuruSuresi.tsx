"use client";

import { useLayoutEffect, useState, type ReactNode } from "react";

// Hides an exam callout whose end date has passed. The server already leaves it
// out (see YaziliDuyuru); this only covers the first visitor after the end
// date, who may still get the old copy of the page while it is regenerated.
// First render matches the server HTML, so there is no hydration mismatch.
export default function DuyuruSuresi({ biter, children }: { biter: string; children: ReactNode }) {
  const [gecti, setGecti] = useState(false);
  useLayoutEffect(() => {
    if (Date.now() >= new Date(biter).getTime()) setGecti(true);
  }, [biter]);
  return gecti ? null : children;
}
