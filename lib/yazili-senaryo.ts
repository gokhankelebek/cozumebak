// ─────────────────────────────────────────────────────────────────────────────
// çözümebak — YAZILI SINAVLAR: MEB senaryo tabloları (konu–soru dağılımı)
//
// Kaynak: MEB ÖDSGM, "1. Dönem Konu Soru Dağılım Tabloları (2026-2027)",
// Matematik (ortaöğretim) tablosu, "1. Dönem 2. Ortak Yazılı Sınav" sütunları.
// https://odsgm.meb.gov.tr/www/1donem-konu-soru-dagilim-tablolari-2026-2027/icerik/1724
// Sayılar tablodan birebir alınmıştır (okuma tarihi 6 Aralık 2026); boş hücre 0'dır.
// 9. sınıfın 2. yazılısı ülke geneli olduğu için tablosu kılavuzla yayımlanır;
// yayımlanınca buraya eklenir.
// ─────────────────────────────────────────────────────────────────────────────

export interface SenaryoSatiri {
  /** Öğrenme çıktısının kısa adı. */
  konu: string;
  /** Varsa ilgili konu anlatımı (→ /konular/<topic>). */
  topic?: string;
  /** Senaryo 1, 2, … için soru sayıları. */
  sayilar: number[];
}

export interface SenaryoTablosu {
  kaynakUrl: string;
  satirlar: SenaryoSatiri[];
}

const KAYNAK =
  "https://odsgm.meb.gov.tr/www/1donem-konu-soru-dagilim-tablolari-2026-2027/icerik/1724";

export const SENARYOLAR: Record<string, SenaryoTablosu> = {
  "10-sinif-matematik-2-yazili": {
    kaynakUrl: KAYNAK,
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
