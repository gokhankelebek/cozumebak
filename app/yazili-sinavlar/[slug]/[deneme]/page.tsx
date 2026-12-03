import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getYazili, SINAVLAR, SEASON } from "@/lib/yazili";
import { DENEMELER, getDeneme } from "@/lib/yazili-denemeler";
import YaziliDeneme from "@/components/YaziliDeneme";

export const dynamicParams = false;

type Params = { slug: string; deneme: string };

/** "deneme-2" → 2; anything else → null. */
function denemeNo(segment: string): number | null {
  const m = /^deneme-(\d+)$/.exec(segment);
  return m ? Number(m[1]) : null;
}

export function generateStaticParams(): Params[] {
  return Object.entries(DENEMELER).flatMap(([slug, list]) =>
    list.map((d) => ({ slug, deneme: `deneme-${d.no}` })),
  );
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug, deneme } = await params;
  const y = getYazili(slug);
  const no = denemeNo(deneme);
  const d = no ? getDeneme(slug, no) : undefined;
  if (!y || !d) return { title: "Deneme Sınavı", robots: { index: false, follow: true } };
  const term = SINAVLAR[y.sinav ?? 1].term;
  const title = `${y.gradeLabel} Matematik ${term} Deneme Sınavı ${d.no}`;
  const description = `${y.gradeLabel} matematik ${term.toLocaleLowerCase("tr")} için yazdırılabilir deneme sınavı: ${d.sorular.length} açık uçlu soru, çözümlü cevap anahtarı ve ücretsiz PDF. ${SEASON.year}.`;
  const url = `/yazili-sinavlar/${slug}/deneme-${d.no}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "article", title, description, url, locale: "tr_TR" },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function YaziliDenemePage({ params }: { params: Promise<Params> }) {
  const { slug, deneme } = await params;
  const no = denemeNo(deneme);
  if (!no || !getYazili(slug) || !getDeneme(slug, no)) notFound();
  return <YaziliDeneme slug={slug} no={no} />;
}
