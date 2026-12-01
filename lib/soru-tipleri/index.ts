// ─────────────────────────────────────────────────────────────────────────────
// Soru-tipleri registry. One knowledge file per topic slug; the content engine
// reads these to generate on-pattern quiz questions and to verify them. To add
// a topic's knowledge:
//   1. create lib/soru-tipleri/<slug>.ts exporting a TopicSoruTipleri,
//   2. register it in KB below.
// ─────────────────────────────────────────────────────────────────────────────

import type { TopicSoruTipleri } from "./types";
import limitKavrami from "./limit-kavrami";
import limitHesaplama from "./limit-hesaplama";
import sonsuzdaLimitAsimptot from "./sonsuzda-limit-asimptot";
import sureklilik from "./sureklilik";
import turevinTanimi from "./turevin-tanimi";
import turevAlmaKurallari from "./turev-alma-kurallari";
import ozelFonksiyonTurevleri from "./ozel-fonksiyon-turevleri";
import ardisikTurev from "./ardisik-turev";
import tegetNormal from "./teget-normal";
import artanAzalanEkstremum from "./artan-azalan-ekstremum";
import ikinciTurevKonkavlik from "./ikinci-turev-konkavlik";
import optimizasyon from "./optimizasyon";
import birimCemberAyt from "./birim-cember-ayt";
import trigonometrikFonksiyonlarAyt from "./trigonometrik-fonksiyonlar-ayt";
import trigonometrikOzdesliklerAyt from "./trigonometrik-ozdeslikler-ayt";
import trigonometrikDenklemlerAyt from "./trigonometrik-denklemler-ayt";
import ucgendeTrigonometriAyt from "./ucgende-trigonometri-ayt";
import dogruAnalitikAyt from "./dogru-analitik-ayt";
import cemberAnalitikAyt from "./cember-analitik-ayt";
import fonksiyonCesitleriAyt from "./fonksiyon-cesitleri-ayt";
import bileskeTersFonksiyonAyt from "./bileske-ters-fonksiyon-ayt";
import ozelFonksiyonlarAyt from "./ozel-fonksiyonlar-ayt";
import polinomKavramiAyt from "./polinom-kavrami-ayt";
import polinomlardaBolmeAyt from "./polinomlarda-bolme-ayt";
import ikinciDereceDenklemAyt from "./ikinci-derece-denklem-ayt";
import ikinciDereceEsitsizlikAyt from "./ikinci-derece-esitsizlik-ayt";
import parabolAyt from "./parabol-ayt";
import oranOrantiTyt from "./oran-oranti-tyt";
import sayiProblemleri from "./sayi-problemleri";
import yasIsciProblemleri from "./yas-isci-problemleri";
import yuzdeKarZarar from "./yuzde-kar-zarar";
import karisimProblemleri from "./karisim-problemleri";
import hareketProblemleri from "./hareket-problemleri";
import acilarDogrular from "./acilar-dogrular";
import ucgenlerTyt from "./ucgenler-tyt";
import dikUcgenPisagor from "./dik-ucgen-pisagor";
import ucgendeBenzerlikAlan from "./ucgende-benzerlik-alan";
import dortgenlerTyt from "./dortgenler-tyt";
import cemberDaireTyt from "./cember-daire-tyt";
import temelKavramlar from "./temel-kavramlar";
import tekCiftSayilar from "./tek-cift-sayilar";
import ardisikSayilar from "./ardisik-sayilar";
import sayiBasamaklari from "./sayi-basamaklari";
import bolmeBolunebilme from "./bolme-bolunebilme";
import asalCarpanlarBolenSayisi from "./asal-carpanlar-bolen-sayisi";
import ebobEkok from "./ebob-ekok";
import rasyonelSayilar from "./rasyonel-sayilar";
import usluIfadeler from "./uslu-ifadeler";
import usluDenklemler from "./uslu-denklemler";
import kokluIfadeler from "./koklu-ifadeler";
import paydayiRasyonelYapma from "./paydayi-rasyonel-yapma";
import carpanlaraAyirmaTyt from "./carpanlara-ayirma-tyt";
import birinciDereceDenklemTyt from "./birinci-derece-denklem-tyt";
import mutlakDegerTyt from "./mutlak-deger-tyt";
import diziKavramiAyt from "./dizi-kavrami-ayt";
import aritmetikDiziAyt from "./aritmetik-dizi-ayt";
import geometrikDiziAyt from "./geometrik-dizi-ayt";
import ustelFonksiyonAyt from "./ustel-fonksiyon-ayt";
import logaritmaKavramiAyt from "./logaritma-kavrami-ayt";
import logaritmikDenklemAyt from "./logaritmik-denklem-ayt";
import permutasyonKombinasyonTyt from "./permutasyon-kombinasyon-tyt";
import olasilikTyt from "./olasilik-tyt";
import kumelerTyt from "./kumeler-tyt";
import mantikTyt from "./mantik-tyt";
import fonksiyonGrafikTyt from "./fonksiyon-grafik-tyt";
import veriIstatistikTyt from "./veri-istatistik-tyt";
import katiCisimlerTyt from "./kati-cisimler-tyt";
import integralKavrami from "./integral-kavrami";
import integralDegiskenDegistirme from "./integral-degisken-degistirme";
import belirliIntegralTeoremi from "./belirli-integral-teoremi";
import integraldeAlan from "./integralde-alan";
import dogrusalFonksiyonlar9 from "./dogrusal-fonksiyonlar-9";
import mutlakDegerFonksiyonlari9 from "./mutlak-deger-fonksiyonlari-9";
import birinciDereceProblemler9 from "./birinci-derece-problemler-9";
import mantikOnermeler9 from "./mantik-onermeler-9";
import algoritmikDusunme9 from "./algoritmik-dusunme-9";
import tekDegiskenliVeri9 from "./tek-degiskenli-veri-9";
import veriYorumlama9 from "./veri-yorumlama-9";
import deneyeDayaliOlasilik9 from "./deneye-dayali-olasilik-9";
import olasilikAkilYurutme9 from "./olasilik-akil-yurutme-9";
import ucgendeAcilar from "./ucgende-acilar";
import ucgendeKenarAciBagintilari from "./ucgende-kenar-aci-bagintilari";
import geometrikDonusumler9 from "./geometrik-donusumler-9";
import ucgendeEslikBenzerlik9 from "./ucgende-eslik-benzerlik-9";
import talesOklidPisagor9 from "./tales-oklid-pisagor-9";
import gercekSayilar from "./gercek-sayilar";
import usluIfadeler9 from "./uslu-ifadeler-9";
import kokluIfadeler9 from "./koklu-ifadeler-9";
import kumelerdeTemelKavramlar from "./kumelerde-temel-kavramlar";
import dikUcgenTrigonometri10 from "./dik-ucgen-trigonometri-10";
import ucgendeYardimciElemanlar10 from "./ucgende-yardimci-elemanlar-10";
import ucgendeAlan10 from "./ucgende-alan-10";
import sinusKosinusTeoremi10 from "./sinus-kosinus-teoremi-10";
import asalCarpanlarBolenler10 from "./asal-carpanlar-bolenler-10";
import ebobEkok10 from "./ebob-ekok-10";
import bolunebilmeKurallari10 from "./bolunebilme-kurallari-10";
import kareselFonksiyonlar10 from "./karesel-fonksiyonlar-10";
import ikinciDereceDenklemEsitsizlik10 from "./ikinci-derece-denklem-esitsizlik-10";
import karekokRasyonelFonksiyon10 from "./karekok-rasyonel-fonksiyon-10";
import tersFonksiyon from "./ters-fonksiyon";
import saymaPermutasyon10 from "./sayma-permutasyon-10";
import kombinasyon10 from "./kombinasyon-10";
import islemlerinAlgoritmasi10 from "./islemlerin-algoritmasi-10";
import ikiNoktaUzaklik10 from "./iki-nokta-uzaklik-10";
import dogruyuOranlaBolme10 from "./dogruyu-oranla-bolme-10";
import koordinattaDogru10 from "./koordinatta-dogru-10";
import ikiKategorikDegisken10 from "./iki-kategorik-degisken-10";
import veriSurec10 from "./veri-surec-10";
import kosulluOlasilik from "./kosullu-olasilik";
import bagimliBagimsizOlaylar10 from "./bagimli-bagimsiz-olaylar-10";
import bayesTeoremi10 from "./bayes-teoremi-10";
import yonluAcilar from "./yonlu-acilar";
import trigonometrikFonksiyonlar from "./trigonometrik-fonksiyonlar";
import toplamFarkFormulleri from "./toplam-fark-formulleri";
import trigonometrikDenklemler from "./trigonometrik-denklemler";
import ikiNoktaArasiUzaklik from "./iki-nokta-arasi-uzaklik";
import cemberinAnalitikIncelenmesi from "./cemberin-analitik-incelenmesi";
import ikinciDereceFonksiyonlar from "./ikinci-derece-fonksiyonlar";
import fonksiyonlarinDonusumleri from "./fonksiyonlarin-donusumleri";
import ikinciDereceDenklemSistemleri11 from "./ikinci-derece-denklem-sistemleri-11";
import ikinciDereceEsitsizlikler11 from "./ikinci-derece-esitsizlikler-11";
import cemberdeAcilar from "./cemberde-acilar";
import dairedeAlanCevre from "./dairede-alan-cevre";
import prizmaPiramit11 from "./prizma-piramit-11";
import silindirKoniKure11 from "./silindir-koni-kure-11";

// Curriculum order (limit → türev), matching the AYT ünite flow.
const KB: Record<string, TopicSoruTipleri> = {
  [limitKavrami.slug]: limitKavrami,
  [limitHesaplama.slug]: limitHesaplama,
  [sonsuzdaLimitAsimptot.slug]: sonsuzdaLimitAsimptot,
  [sureklilik.slug]: sureklilik,
  [turevinTanimi.slug]: turevinTanimi,
  [turevAlmaKurallari.slug]: turevAlmaKurallari,
  [ozelFonksiyonTurevleri.slug]: ozelFonksiyonTurevleri,
  [ardisikTurev.slug]: ardisikTurev,
  [tegetNormal.slug]: tegetNormal,
  [artanAzalanEkstremum.slug]: artanAzalanEkstremum,
  [ikinciTurevKonkavlik.slug]: ikinciTurevKonkavlik,
  [optimizasyon.slug]: optimizasyon,
  [birimCemberAyt.slug]: birimCemberAyt,
  [trigonometrikFonksiyonlarAyt.slug]: trigonometrikFonksiyonlarAyt,
  [trigonometrikOzdesliklerAyt.slug]: trigonometrikOzdesliklerAyt,
  [trigonometrikDenklemlerAyt.slug]: trigonometrikDenklemlerAyt,
  [ucgendeTrigonometriAyt.slug]: ucgendeTrigonometriAyt,
  [dogruAnalitikAyt.slug]: dogruAnalitikAyt,
  [cemberAnalitikAyt.slug]: cemberAnalitikAyt,
  [fonksiyonCesitleriAyt.slug]: fonksiyonCesitleriAyt,
  [bileskeTersFonksiyonAyt.slug]: bileskeTersFonksiyonAyt,
  [ozelFonksiyonlarAyt.slug]: ozelFonksiyonlarAyt,
  [polinomKavramiAyt.slug]: polinomKavramiAyt,
  [polinomlardaBolmeAyt.slug]: polinomlardaBolmeAyt,
  [ikinciDereceDenklemAyt.slug]: ikinciDereceDenklemAyt,
  [ikinciDereceEsitsizlikAyt.slug]: ikinciDereceEsitsizlikAyt,
  [parabolAyt.slug]: parabolAyt,
  [oranOrantiTyt.slug]: oranOrantiTyt,
  [sayiProblemleri.slug]: sayiProblemleri,
  [yasIsciProblemleri.slug]: yasIsciProblemleri,
  [yuzdeKarZarar.slug]: yuzdeKarZarar,
  [karisimProblemleri.slug]: karisimProblemleri,
  [hareketProblemleri.slug]: hareketProblemleri,
  [acilarDogrular.slug]: acilarDogrular,
  [ucgenlerTyt.slug]: ucgenlerTyt,
  [dikUcgenPisagor.slug]: dikUcgenPisagor,
  [ucgendeBenzerlikAlan.slug]: ucgendeBenzerlikAlan,
  [dortgenlerTyt.slug]: dortgenlerTyt,
  [cemberDaireTyt.slug]: cemberDaireTyt,
  [temelKavramlar.slug]: temelKavramlar,
  [tekCiftSayilar.slug]: tekCiftSayilar,
  [ardisikSayilar.slug]: ardisikSayilar,
  [sayiBasamaklari.slug]: sayiBasamaklari,
  [bolmeBolunebilme.slug]: bolmeBolunebilme,
  [asalCarpanlarBolenSayisi.slug]: asalCarpanlarBolenSayisi,
  [ebobEkok.slug]: ebobEkok,
  [rasyonelSayilar.slug]: rasyonelSayilar,
  [usluIfadeler.slug]: usluIfadeler,
  [usluDenklemler.slug]: usluDenklemler,
  [kokluIfadeler.slug]: kokluIfadeler,
  [paydayiRasyonelYapma.slug]: paydayiRasyonelYapma,
  [carpanlaraAyirmaTyt.slug]: carpanlaraAyirmaTyt,
  [birinciDereceDenklemTyt.slug]: birinciDereceDenklemTyt,
  [mutlakDegerTyt.slug]: mutlakDegerTyt,
  [diziKavramiAyt.slug]: diziKavramiAyt,
  [aritmetikDiziAyt.slug]: aritmetikDiziAyt,
  [geometrikDiziAyt.slug]: geometrikDiziAyt,
  [ustelFonksiyonAyt.slug]: ustelFonksiyonAyt,
  [logaritmaKavramiAyt.slug]: logaritmaKavramiAyt,
  [logaritmikDenklemAyt.slug]: logaritmikDenklemAyt,
  [integralKavrami.slug]: integralKavrami,
  [integralDegiskenDegistirme.slug]: integralDegiskenDegistirme,
  [belirliIntegralTeoremi.slug]: belirliIntegralTeoremi,
  [integraldeAlan.slug]: integraldeAlan,
  // Sayma, olasılık, kümeler, mantık, katı cisimler — 2026-07-15. Bu beş konu
  // "tyt" etiketli ama gerçek AYT kâğıtlarında da ~5,9 soru/yıl çıkıyor (280
  // sorunun kataloğundan ölçüldü) ve KB'de hiç karşılığı yoktu. Arketipler
  // ders kitabından değil, 48 gerçek ÖSYM sorusundan çıkarıldı.
  [permutasyonKombinasyonTyt.slug]: permutasyonKombinasyonTyt,
  [olasilikTyt.slug]: olasilikTyt,
  [kumelerTyt.slug]: kumelerTyt,
  [mantikTyt.slug]: mantikTyt,
  [fonksiyonGrafikTyt.slug]: fonksiyonGrafikTyt,
  [veriIstatistikTyt.slug]: veriIstatistikTyt,
  [katiCisimlerTyt.slug]: katiCisimlerTyt,
  // 9. sınıf (Maarif) — 2026-11-27. Okul yazılıları ve ülke geneli ortak sınav
  // için; arketipler ÖSYM kataloğundan değil, programın öğrenme çıktılarından.
  [kumelerdeTemelKavramlar.slug]: kumelerdeTemelKavramlar,
  [gercekSayilar.slug]: gercekSayilar,
  [usluIfadeler9.slug]: usluIfadeler9,
  [kokluIfadeler9.slug]: kokluIfadeler9,
  [dogrusalFonksiyonlar9.slug]: dogrusalFonksiyonlar9,
  [mutlakDegerFonksiyonlari9.slug]: mutlakDegerFonksiyonlari9,
  [birinciDereceProblemler9.slug]: birinciDereceProblemler9,
  [mantikOnermeler9.slug]: mantikOnermeler9,
  [algoritmikDusunme9.slug]: algoritmikDusunme9,
  [tekDegiskenliVeri9.slug]: tekDegiskenliVeri9,
  [veriYorumlama9.slug]: veriYorumlama9,
  [deneyeDayaliOlasilik9.slug]: deneyeDayaliOlasilik9,
  [olasilikAkilYurutme9.slug]: olasilikAkilYurutme9,
  [ucgendeAcilar.slug]: ucgendeAcilar,
  [ucgendeKenarAciBagintilari.slug]: ucgendeKenarAciBagintilari,
  [geometrikDonusumler9.slug]: geometrikDonusumler9,
  [ucgendeEslikBenzerlik9.slug]: ucgendeEslikBenzerlik9,
  [talesOklidPisagor9.slug]: talesOklidPisagor9,
  // 10. sınıf (Maarif) — 2026-11-28. Aynı yaklaşım: programın öğrenme çıktıları.
  [dikUcgenTrigonometri10.slug]: dikUcgenTrigonometri10,
  [ucgendeYardimciElemanlar10.slug]: ucgendeYardimciElemanlar10,
  [ucgendeAlan10.slug]: ucgendeAlan10,
  [sinusKosinusTeoremi10.slug]: sinusKosinusTeoremi10,
  [asalCarpanlarBolenler10.slug]: asalCarpanlarBolenler10,
  [ebobEkok10.slug]: ebobEkok10,
  [bolunebilmeKurallari10.slug]: bolunebilmeKurallari10,
  [kareselFonksiyonlar10.slug]: kareselFonksiyonlar10,
  [ikinciDereceDenklemEsitsizlik10.slug]: ikinciDereceDenklemEsitsizlik10,
  [karekokRasyonelFonksiyon10.slug]: karekokRasyonelFonksiyon10,
  [tersFonksiyon.slug]: tersFonksiyon,
  [saymaPermutasyon10.slug]: saymaPermutasyon10,
  [kombinasyon10.slug]: kombinasyon10,
  [islemlerinAlgoritmasi10.slug]: islemlerinAlgoritmasi10,
  [ikiNoktaUzaklik10.slug]: ikiNoktaUzaklik10,
  [dogruyuOranlaBolme10.slug]: dogruyuOranlaBolme10,
  [koordinattaDogru10.slug]: koordinattaDogru10,
  [ikiKategorikDegisken10.slug]: ikiKategorikDegisken10,
  [veriSurec10.slug]: veriSurec10,
  [kosulluOlasilik.slug]: kosulluOlasilik,
  [bagimliBagimsizOlaylar10.slug]: bagimliBagimsizOlaylar10,
  [bayesTeoremi10.slug]: bayesTeoremi10,
  // 11. sınıf (Maarif) — 2026-11-28
  [yonluAcilar.slug]: yonluAcilar,
  [trigonometrikFonksiyonlar.slug]: trigonometrikFonksiyonlar,
  [toplamFarkFormulleri.slug]: toplamFarkFormulleri,
  [trigonometrikDenklemler.slug]: trigonometrikDenklemler,
  [ikiNoktaArasiUzaklik.slug]: ikiNoktaArasiUzaklik,
  [cemberinAnalitikIncelenmesi.slug]: cemberinAnalitikIncelenmesi,
  [ikinciDereceFonksiyonlar.slug]: ikinciDereceFonksiyonlar,
  [fonksiyonlarinDonusumleri.slug]: fonksiyonlarinDonusumleri,
  [ikinciDereceDenklemSistemleri11.slug]: ikinciDereceDenklemSistemleri11,
  [ikinciDereceEsitsizlikler11.slug]: ikinciDereceEsitsizlikler11,
  [cemberdeAcilar.slug]: cemberdeAcilar,
  [dairedeAlanCevre.slug]: dairedeAlanCevre,
  [prizmaPiramit11.slug]: prizmaPiramit11,
  [silindirKoniKure11.slug]: silindirKoniKure11,
};

export function getSoruTipleri(slug: string): TopicSoruTipleri | undefined {
  return KB[slug];
}

/**
 * Topics that combine with `slug` in real exam questions, read from the KB
 * `kombinasyon` graph in BOTH directions (topics this one names, and topics
 * that name this one). These are the strongest semantic links the curriculum
 * has — they cross unit boundaries (türev↔limit, integral↔türev), which the
 * same-unit lesson navigation never surfaces. Returns deduped slugs, self
 * excluded, outgoing links first then incoming, each in KB order.
 */
export function relatedBySoruTipi(slug: string): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  const add = (s: string) => {
    if (s && s !== slug && !seen.has(s)) {
      seen.add(s);
      out.push(s);
    }
  };

  // Outgoing: topics THIS topic's archetypes combine with.
  for (const t of KB[slug]?.tipler ?? []) {
    for (const k of t.kombinasyon ?? []) add(k);
  }
  // Incoming: topics whose archetypes name THIS topic.
  for (const [otherSlug, kb] of Object.entries(KB)) {
    if (otherSlug === slug) continue;
    if (kb.tipler.some((t) => (t.kombinasyon ?? []).includes(slug))) add(otherSlug);
  }
  return out;
}

/** Slugs that have a knowledge base yet (for coverage reporting). */
export function coveredTopics(): string[] {
  return Object.keys(KB);
}

export type { TopicSoruTipleri, SoruTipi, Celdirici } from "./types";
