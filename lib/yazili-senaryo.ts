// ─────────────────────────────────────────────────────────────────────────────
// çözümebak — YAZILI SINAVLAR: MEB senaryo tabloları (konu–soru dağılımı)
//
// Kaynak: MEB ÖDSGM, "1. Dönem Konu Soru Dağılım Tabloları (2026-2027)",
// Matematik (ortaöğretim) tablosu, "1. Dönem 2. Ortak Yazılı Sınav" sütunları.
// https://odsgm.meb.gov.tr/www/1donem-konu-soru-dagilim-tablolari-2026-2027/icerik/1724
// Sayılar tablodan birebir alınmıştır (okuma tarihi 6 Aralık 2026); boş hücre 0'dır.
//
// 9. sınıfın 2. yazılısı ülke geneli: senaryo yok, tek dağılım var. Kaynak: MEB,
// "2026-2027 Eğitim Öğretim Yılı Ülke Geneli 1. Dönem 2. Ortak Yazılı Sınavlar
// Kılavuzu", Ek-2 (s. 12-13; okuma tarihi 25 Aralık 2026). Tabloda 9.1.1 (üslü ve
// köklü gösterimler) ile 9.1.2 (aralıklar) yoktur.
// ─────────────────────────────────────────────────────────────────────────────

export interface SenaryoSatiri {
  /** Öğrenme çıktısının kısa adı. */
  konu: string;
  /** Varsa ilgili konu anlatımı (→ /konular/<topic>). */
  topic?: string;
  /** Senaryo 1, 2, … için soru sayıları. */
  sayilar: number[];
}

/** Tek sütunlu tablo = senaryosuz tek dağılım (ülke geneli sınav). */
export interface SenaryoTablosu {
  kaynakUrl: string;
  kaynakAd: string;
  satirlar: SenaryoSatiri[];
}

const KAYNAK =
  "https://odsgm.meb.gov.tr/www/1donem-konu-soru-dagilim-tablolari-2026-2027/icerik/1724";
const KAYNAK_AD = "MEB ÖDSGM, 1. Dönem Konu Soru Dağılım Tabloları (2026-2027)";

const KILAVUZ_9 =
  "https://www.meb.gov.tr/meb_iys_dosyalar/2026_12/6b2e60c1f2d45933139839_2026-2027_Egitim_Ogretim_Y%C4%B1l%C4%B1_Ulke_Geneli_1_Donem_2_Ortak_Yaz%C4%B1l%C4%B1_S%C4%B1navlar_K%C4%B1lavuzu.pdf";

export const SENARYOLAR: Record<string, SenaryoTablosu> = {
  "9-sinif-matematik-2-yazili": {
    kaynakUrl: KILAVUZ_9,
    kaynakAd: "MEB, Ülke Geneli 1. Dönem 2. Ortak Yazılı Sınavlar Kılavuzu (2026-2027), Ek-2",
    satirlar: [
      { konu: "Sayı kümelerinin özellikleri", topic: "gercek-sayilar", sayilar: [1] },
      { konu: "Gerçek sayıların işlem özelliklerini cebirsel ifade etme", topic: "gercek-sayilar", sayilar: [1] },
      { konu: "Doğrusal fonksiyonlar ve nitel özellikleri", topic: "dogrusal-fonksiyonlar-9", sayilar: [3] },
      { konu: "Mutlak değer fonksiyonu ve nitel özellikleri", topic: "mutlak-deger-fonksiyonlari-9", sayilar: [1] },
      { konu: "Doğrusal fonksiyonlarla ifade edilen denklem ve eşitsizlik problemleri", topic: "birinci-derece-problemler-9", sayilar: [2] },
    ],
  },
  "10-sinif-matematik-2-yazili": {
    kaynakUrl: KAYNAK,
    kaynakAd: KAYNAK_AD,
    satirlar: [
      { konu: "Dik üçgende trigonometrik oranlar", topic: "dik-ucgen-trigonometri-10", sayilar: [0, 1, 1, 0, 1] },
      { konu: "Üçgende yardımcı elemanlar", topic: "ucgende-yardimci-elemanlar-10", sayilar: [1, 0, 1, 1, 0] },
      { konu: "Üçgenin alanı", topic: "ucgende-alan-10", sayilar: [0, 1, 0, 1, 0] },
      { konu: "Sinüs ve kosinüs teoremleri", topic: "sinus-kosinus-teoremi-10", sayilar: [1, 0, 0, 0, 1] },
      { konu: "İki kategorik değişkenli veriler", topic: "iki-kategorik-degisken-10", sayilar: [1, 1, 1, 0, 0] },
      { konu: "Başkalarının oluşturduğu verileri inceleme", topic: "veri-surec-10", sayilar: [1, 1, 0, 0, 0] },
      { konu: "Asal çarpanlar ve bölenler", topic: "asal-carpanlar-bolenler-10", sayilar: [1, 1, 1, 2, 1] },
      { konu: "EBOB ve EKOK", topic: "ebob-ekok-10", sayilar: [2, 2, 3, 1, 1] },
      { konu: "Bölünebilme", topic: "bolunebilme-kurallari-10", sayilar: [2, 2, 1, 1, 1] },
      { konu: "Fonksiyon olma şartları", topic: "fonksiyon-kavrami-tyt", sayilar: [0, 1, 1, 2, 1] },
      { konu: "Karesel fonksiyon", topic: "karesel-fonksiyonlar-10", sayilar: [0, 1, 0, 0, 1] },
    ],
  },
  "11-sinif-matematik-2-yazili": {
    kaynakUrl: KAYNAK,
    kaynakAd: KAYNAK_AD,
    satirlar: [
      { konu: "İki nicel değişkenli veriler", sayilar: [1, 0, 2, 0, 1, 1, 1] },
      { konu: "Başkalarının oluşturduğu verileri inceleme", sayilar: [0, 0, 0, 1, 0, 0, 0] },
      { konu: "Dörtgenlerin özellikleri", topic: "dortgenler-tyt", sayilar: [1, 2, 1, 1, 0, 1, 1] },
      { konu: "Özel dörtgenler arasındaki ilişkiler", topic: "dortgenler-tyt", sayilar: [1, 1, 1, 1, 1, 0, 1] },
      { konu: "Çokgenlerin sınıflandırılması", topic: "cokgenler-11", sayilar: [1, 0, 1, 0, 1, 0, 0] },
      { konu: "Dışbükey çokgenlerin özellikleri", topic: "cokgenler-11", sayilar: [2, 3, 3, 1, 2, 1, 1] },
      { konu: "Çokgenlerle ilgili problemler", topic: "cokgenler-11", sayilar: [1, 2, 2, 3, 2, 3, 1] },
      { konu: "Trigonometrik fonksiyonlar", topic: "trigonometrik-fonksiyonlar", sayilar: [2, 1, 0, 0, 0, 1, 1] },
    ],
  },
  "12-sinif-matematik-2-yazili": {
    kaynakUrl: KAYNAK,
    kaynakAd: KAYNAK_AD,
    satirlar: [
      { konu: "Logaritma ile üstel fonksiyonu ilişkilendirme", topic: "logaritma-fonksiyonu", sayilar: [0, 0, 0, 0, 0, 1, 0] },
      { konu: "10 ve e tabanında logaritma", topic: "logaritma-fonksiyonu", sayilar: [0, 0, 0, 1, 0, 0, 1] },
      { konu: "Logaritma özellikleriyle işlemler", topic: "logaritma-fonksiyonu", sayilar: [1, 0, 1, 0, 0, 0, 0] },
      { konu: "Üstel ve logaritmik denklem, eşitsizlik", topic: "logaritmali-denklemler", sayilar: [1, 0, 0, 0, 1, 0, 0] },
      { konu: "Üstel ve logaritmik modelleme", sayilar: [0, 1, 0, 0, 1, 0, 0] },
      { konu: "Dizinin terimlerini bulma", sayilar: [0, 0, 0, 0, 0, 1, 0] },
      { konu: "Aritmetik ve geometrik diziler", topic: "aritmetik-dizi", sayilar: [1, 2, 0, 1, 0, 0, 1] },
      { konu: "Dizilerle gerçek hayat problemleri", sayilar: [0, 0, 1, 0, 1, 1, 0] },
      { konu: "Toplam ve fark formülleri", topic: "toplam-fark-formulleri", sayilar: [1, 2, 1, 1, 1, 0, 0] },
      { konu: "İki kat açı formülleri", topic: "toplam-fark-formulleri", sayilar: [1, 2, 0, 1, 0, 1, 1] },
      { konu: "Trigonometrik denklemler", topic: "trigonometrik-denklemler", sayilar: [1, 2, 1, 2, 1, 3, 2] },
      { konu: "Dönüşümler (öteleme, dönme, simetri)", topic: "geometrik-donusumler-9", sayilar: [0, 0, 1, 1, 0, 0, 0] },
    ],
  },
};

export function getSenaryolar(slug: string): SenaryoTablosu | undefined {
  return SENARYOLAR[slug];
}

/** Total questions per scenario. */
export function senaryoToplamlari(t: SenaryoTablosu): number[] {
  return t.satirlar[0].sayilar.map((_, i) => t.satirlar.reduce((s, r) => s + r.sayilar[i], 0));
}
