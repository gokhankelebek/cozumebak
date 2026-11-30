import type { TopicSoruTipleri } from "./types";

// MANTIK VE ÖNERMELER (9. sınıf). Önerme kavramı, değil, ve–veya, ise–ancak
// ve ancak, De Morgan ve niceleyiciler. Arketipler MEB programındaki öğrenme
// çıktılarından ve okul sınavlarının alışılmış soru kalıplarından çıkarıldı
// (ÖSYM kataloğundan değil). Ordered easy→hard. Every örnek is hand-verified.
const kb: TopicSoruTipleri = {
  slug: "mantik-onermeler-9",
  durum: "taslak",
  tipler: [
    {
      id: "mantik9-01-onerme-mi",
      ad: "Hangisi önermedir?",
      aciklama:
        "Birkaç cümle verilir ve hangilerinin önerme olduğu sorulur. Önerme, doğru ya da yanlış olduğu kesin olarak söylenebilen yargıdır. Yanlış bir yargı da önermedir; soru, emir ve kişisel görüş bildiren cümleler önerme değildir.",
      yontem: [
        "Her cümle için \"buna doğru ya da yanlış denebilir mi?\" diye sor.",
        "Soru, emir, ünlem ve dilek cümlelerini ele.",
        "Kişiden kişiye değişen yargıları (güzel, zor, lezzetli) ele.",
        "Yanlış olan yargıları eleme; onlar da önermedir.",
      ],
      celdiriciler: [
        { hata: "Yanlış olduğu için \"3 + 4 = 9\" cümlesini önerme saymamak", uretir: "Yalnız I" },
        { hata: "Kişisel görüşü önerme saymak", uretir: "I, III ve IV" },
        { hata: "Bütün cümleleri önerme saymak", uretir: "I, II, III ve IV" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "I. 12 çift sayıdır. II. Kapıyı kapat. III. 3 + 4 = 9. IV. Matematik en güzel derstir. Bu cümlelerden hangileri önermedir?",
        cevap: "I doğru, III yanlış bir yargıdır; ikisi de önermedir. II emir, IV kişisel görüştür ⇒ I ve III",
      },
    },
    {
      id: "mantik9-02-degil",
      ad: "Bir önermenin değili",
      aciklama:
        "Bir önermenin değilinin yazılması ve doğruluk değerinin bulunması istenir. Değil, doğruluk değerini tersine çevirir. Eşitsizliklerde değil alınırken eşitlik durumu da karşıya geçer: \"<\" işaretinin değili \"≥\"dir.",
      yontem: [
        "Önermenin doğruluk değerini bul.",
        "Yargıyı olumsuz yap; eşitsizlikte işaretin tümleyenini yaz (<  ↔  ≥, >  ↔  ≤).",
        "Değilin doğruluk değerini, ilk değerin tersi olarak yaz.",
      ],
      celdiriciler: [
        { hata: "\"<\" işaretinin değilini \">\" almak (eşitliği unutmak)", uretir: "p': 7 > 5" },
        { hata: "Değilin doğruluk değerini p ile aynı yazmak", uretir: "p' ≡ 0" },
        { hata: "Sayıların yerini değiştirmeyi değil almak sanmak", uretir: "p': 5 < 7" },
      ],
      zorluk: "Kolay",
      sikCikar: false,
      ornek: {
        soru: "p: \"7 < 5\" önermesinin değilini yazınız ve doğruluk değerini bulunuz.",
        cevap: "p yanlıştır (0). Değili p': \"7 ≥ 5\" olur ve doğrudur (1)",
      },
    },
    {
      id: "mantik9-03-ve-veya",
      ad: "Ve – veya ile bileşik önermenin değeri",
      aciklama:
        "p, q, r'nin doğruluk değerleri verilir ve ∧, ∨ içeren bir bileşik önermenin değeri sorulur. \"Ve\" yalnız ikisi de doğruyken doğru, \"veya\" yalnız ikisi de yanlışken yanlıştır.",
      yontem: [
        "Önce değilleri hesapla.",
        "Parantez içlerini ayrı ayrı bul.",
        "Parantezleri dıştaki bağlaçla birleştir.",
      ],
      celdiriciler: [
        { hata: "Dıştaki \"ve\"yi \"veya\" gibi değerlendirmek", uretir: "1" },
        { hata: "r' değerini 1 almak (değili unutmak)", uretir: "1" },
        { hata: "q ∨ r' için 0 ∨ 0 = 1 demek", uretir: "1" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "p ≡ 1, q ≡ 0 ve r ≡ 1 olduğuna göre (p ∨ q) ∧ (q ∨ r') önermesinin doğruluk değeri nedir?",
        cevap: "p ∨ q ≡ 1; r' ≡ 0 olduğundan q ∨ r' ≡ 0 ∨ 0 ≡ 0 ⇒ 1 ∧ 0 ≡ 0",
      },
    },
    {
      id: "mantik9-04-ise-ancak",
      ad: "İse ve ancak ve ancak ile bileşik önermenin değeri",
      aciklama:
        "⇒ ve ⇔ içeren bir bileşik önermenin değeri sorulur. p ⇒ q yalnız p doğru, q yanlışken yanlıştır; öncül yanlışsa önerme doğrudur. p ⇔ q, iki tarafın değeri aynıysa doğrudur.",
      yontem: [
        "Her koşullu önermede öncülü ve sonucu belirle.",
        "Yalnız \"1 ⇒ 0\" durumunun yanlış olduğunu hatırla.",
        "Parantezlerin değerlerini bul.",
        "⇔ için iki tarafı karşılaştır: aynıysa 1, farklıysa 0.",
      ],
      celdiriciler: [
        { hata: "Öncül yanlışken p ⇒ q'yu yanlış saymak (0 ⇔ 0)", uretir: "1" },
        { hata: "q ⇒ p'de öncül ile sonucu ters okumak (1 ⇔ 1)", uretir: "1" },
        { hata: "⇔ bağlacını \"veya\" gibi değerlendirmek", uretir: "1" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "p ≡ 0 ve q ≡ 1 olduğuna göre (p ⇒ q) ⇔ (q ⇒ p) önermesinin doğruluk değeri nedir?",
        cevap: "p ⇒ q: 0 ⇒ 1 ≡ 1. q ⇒ p: 1 ⇒ 0 ≡ 0. 1 ⇔ 0 ≡ 0",
      },
    },
    {
      id: "mantik9-05-niceleyici",
      ad: "Niceleyicili önermenin değeri ve değili",
      aciklama:
        "\"Her\" ya da \"bazı\" ile başlayan bir önermenin doğruluk değeri ve değili sorulur. \"Her\" önermesini çürütmek için tek bir karşıt örnek, \"bazı\" önermesini doğrulamak için tek bir örnek yeter. Değil alınırken niceleyici de yargı da değişir.",
      yontem: [
        "\"Her\" için karşıt örnek ara; varsa önerme yanlıştır.",
        "\"Bazı\" için tek bir örnek ara; varsa önerme doğrudur.",
        "Değil alırken \"her\"i \"bazı\"ya (ya da tersine) çevir.",
        "Yargıyı da olumsuz yap.",
      ],
      celdiriciler: [
        { hata: "Değil alırken niceleyiciyi değiştirmemek", uretir: "Her asal sayı tek değildir" },
        { hata: "Değili \"hiçbir\" ile kurmak", uretir: "Hiçbir asal sayı tek değildir" },
        { hata: "Karşıt örneği (2) gözden kaçırıp önermeyi doğru saymak", uretir: "Önerme doğru (1)" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "\"Her asal sayı tektir.\" önermesinin doğruluk değerini bulunuz ve değilini yazınız.",
        cevap: "2 asaldır ama tek değildir; önerme yanlıştır (0). Değili: \"Bazı asal sayılar tek değildir.\" (doğru)",
      },
    },
    {
      id: "mantik9-06-de-morgan",
      ad: "Bileşik önermenin değili (De Morgan)",
      aciklama:
        "Parantezli bir bileşik önermenin değilinin denk olduğu önerme sorulur. Değil paranteze dağıtılırken her önermenin değili alınır ve bağlaç değişir: (p ∧ q)' ≡ p' ∨ q' ve (p ∨ q)' ≡ p' ∧ q'.",
      yontem: [
        "Parantez içindeki her önermenin değilini al.",
        "∧ bağlacını ∨ ile, ∨ bağlacını ∧ ile değiştir.",
        "Çift değilleri sadeleştir: (q')' ≡ q.",
      ],
      celdiriciler: [
        { hata: "Değilleri alıp bağlacı değiştirmemek", uretir: "p' ∧ q" },
        { hata: "(q')' ≡ q sadeleştirmesini yapmamak, q' bırakmak", uretir: "p' ∨ q'" },
        { hata: "Bağlacı değiştirip değilleri almamak", uretir: "p ∨ q'" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "(p ∧ q')' önermesine denk olan önermeyi bulunuz.",
        cevap: "(p ∧ q')' ≡ p' ∨ (q')' ≡ p' ∨ q",
      },
    },
    {
      id: "mantik9-07-yanlis-kosullu",
      ad: "Yanlış olduğu bilinen koşullu önermeden değer bulma",
      aciklama:
        "Bir koşullu önermenin yanlış olduğu söylenir ve içindeki önermelerin doğruluk değerleri istenir. p ⇒ q'nun yanlış olduğu tek durum vardır: öncül doğru, sonuç yanlış. Bu bilgi bütün değerleri sabitler.",
      yontem: [
        "Koşullu önerme yanlışsa öncül 1, sonuç 0'dır.",
        "Sonuç bir \"veya\" ise ve 0'sa iki bileşeni de 0'dır.",
        "Sonuç bir \"ve\" ise ve 0'sa tek başına karar verilemez; diğer bilgileri kullan.",
        "Bulduğun değerleri önermede yerine koyup kontrol et.",
      ],
      celdiriciler: [
        { hata: "Koşulluyu öncül yanlışken yanlış saymak", uretir: "p ≡ 0" },
        { hata: "q ∨ r ≡ 0 için bileşenlerden birinin 0 olmasını yeterli görmek", uretir: "p ≡ 1, q ≡ 0, r ≡ 1" },
        { hata: "Öncül ile sonucu ters eşlemek", uretir: "p ≡ 0, q ≡ 1, r ≡ 1" },
      ],
      zorluk: "Zor",
      sikCikar: true,
      ornek: {
        soru: "p ⇒ (q ∨ r) önermesi yanlış olduğuna göre p, q ve r önermelerinin doğruluk değerlerini bulunuz.",
        cevap: "Öncül doğru, sonuç yanlış olmalı: p ≡ 1 ve q ∨ r ≡ 0 ⇒ q ≡ 0, r ≡ 0",
      },
    },
  ],
};

export default kb;
