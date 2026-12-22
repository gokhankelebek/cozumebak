import type { ComponentPropsWithoutRef, CSSProperties } from "react";
import type { MDXComponents } from "mdx/types";
import { Ipucu, Cozum } from "@/components/Reveal";
import { Ornek, Soru, Cevap, Figur, Altyazi } from "@/components/icerik";
import KonuBaslik from "@/components/KonuBaslik";
import Konu from "@/components/Konu";
import KonuNav from "@/components/KonuNav";
import BlogPost from "@/components/BlogPost";
import BlogPostFooter from "@/components/BlogPostFooter";
import Math from "@/components/Math";
import DogrusalIsaretTablosu from "@/components/DogrusalIsaretTablosu";
import Sorular from "@/components/quiz/Sorular";

// A numbered list that resumes after a table or figure arrives as <ol start="N">.
// The solution panel draws its own step badges with a CSS counter, which ignores
// `start`, so pass the offset on as a custom property (see .solve-panel in globals.css).
function Ol({ start, style, ...rest }: ComponentPropsWithoutRef<"ol">) {
  const first = Number(start); // MDX hands `start` over as a string
  const offset =
    Number.isInteger(first) && first > 1
      ? ({ "--step0": first - 1 } as CSSProperties)
      : undefined;
  return <ol start={start} style={{ ...offset, ...style }} {...rest} />;
}

// Anything returned here is usable in ANY .mdx file with zero imports.
// This is the magic that makes authoring konu #1.201 feel effortless:
// the author writes <Cozum>, <Ornek>, <KonuBaslik> as if they were HTML.
export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    KonuBaslik,
    Konu,
    KonuNav,
    BlogPost,
    BlogPostFooter,
    Ornek,
    Soru,
    Ipucu,
    Cozum,
    Cevap,
    Figur,
    Altyazi,
    Math,
    DogrusalIsaretTablosu,
    Sorular,
    ol: Ol,
    ...components,
  };
}
