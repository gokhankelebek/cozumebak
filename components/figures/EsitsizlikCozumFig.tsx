import SoruSekli from "@/components/quiz/SoruSekli";
import { DERS_SEKILLERI } from "@/lib/dersSekilleri";

// Eşitsizliğin çözüm kümesi ve iki doğrusal fonksiyonun kesim noktası.
// The figures are specs in lib/dersSekilleri.ts, drawn by the quiz figure
// engine so lessons and questions share one style.

export function EsitsizlikCozum() {
  return <SoruSekli sekil={DERS_SEKILLERI.EsitsizlikCozum} />;
}

export function IkiDogruKesim() {
  return <SoruSekli sekil={DERS_SEKILLERI.IkiDogruKesim} />;
}
