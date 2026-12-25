import SoruSekli from "@/components/quiz/SoruSekli";
import { DERS_SEKILLERI } from "@/lib/dersSekilleri";

// Çokgenler: dışbükey ve içbükey beşgen, bir köşeden köşegenler, simetri eksenleri, merkez üçgeni.
// The figures are specs in lib/dersSekilleri.ts, drawn by the quiz figure
// engine so lessons and questions share one style.

export function CokgenTurleri() {
  return <SoruSekli sekil={DERS_SEKILLERI.CokgenTurleri} />;
}

export function CokgenKosegenUcgen() {
  return <SoruSekli sekil={DERS_SEKILLERI.CokgenKosegenUcgen} />;
}

export function CokgenSimetri() {
  return <SoruSekli sekil={DERS_SEKILLERI.CokgenSimetri} />;
}

export function CokgenMerkezUcgen() {
  return <SoruSekli sekil={DERS_SEKILLERI.CokgenMerkezUcgen} />;
}
