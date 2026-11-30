import type { TopicSoruTipleri } from "./types";

// İKİNCİ DERECEDEN DENKLEM VE EŞİTSİZLİKLER (10. sınıf · Nicelikler ve
// Değişimler). Çarpanlara ayırma, kök formülü, diskriminantla kök sayısı,
// kök–katsayı ilişkileri ve işaret incelemesiyle eşitsizlik çözümü.
// Arketipler MEB programındaki öğrenme çıktılarından ve okul sınavlarının
// alışılmış soru kalıplarından çıkarıldı (ÖSYM kataloğundan değil). Ordered
// easy→hard. Every örnek is hand-verified.
const kb: TopicSoruTipleri = {
  slug: "ikinci-derece-denklem-esitsizlik-10",
  durum: "taslak",
  tipler: [
    {
      id: "denklem10-01-carpanlara-ayirma",
      ad: "Çarpanlara ayırarak denklem çözme",
      aciklama:
        "x² + bx + c = 0 biçiminde, katsayıları küçük tam sayılar olan bir denklem verilir ve çözüm kümesi istenir. Çarpımı c, toplamı b olan iki sayı bulunabiliyorsa en hızlı yol çarpanlara ayırmaktır.",
      yontem: [
        "Denklemin bir tarafını 0 yap.",
        "Çarpımı c, toplamı b olan iki sayıyı bul.",
        "Denklemi (x + m)(x + n) = 0 biçiminde yaz.",
        "Her çarpanı ayrı ayrı 0'a eşitle; köklerin işareti çarpandakinin tersidir.",
      ],
      celdiriciler: [
        { hata: "Çarpandaki sayıları işaret değiştirmeden kök diye yazmak", uretir: "{−5, 2}" },
        { hata: "Bir tarafı 0 yapmadan x(x − 3) = 10 üzerinden x = 10 veya x − 3 = 10 demek", uretir: "{10, 13}" },
        { hata: "Yalnız pozitif kökü yazmak", uretir: "{5}" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "x² − 3x − 10 = 0 denkleminin çözüm kümesini bulunuz.",
        cevap: "Çarpımı −10, toplamı −3 olan sayılar −5 ve 2 ⇒ (x − 5)(x + 2) = 0 ⇒ Ç = {−2, 5}",
      },
    },
    {
      id: "denklem10-02-kok-formulu",
      ad: "Kök formülüyle çözme",
      aciklama:
        "Denklem tam sayılarla çarpanlarına ayrılmaz; kökler köklü sayı çıkar. Δ = b² − 4ac hesaplanır ve x = (−b ± √Δ) ⁄ (2a) formülü kullanılır.",
      yontem: [
        "a, b ve c'yi işaretleriyle yaz.",
        "Δ = b² − 4ac değerini hesapla.",
        "x = (−b ± √Δ) ⁄ (2a) formülünde yerine yaz.",
        "√Δ'yı sadeleştir, sonra payın tamamını 2a'ya böl.",
      ],
      celdiriciler: [
        { hata: "Δ'da −4ac'nin işaretini ters almak (16 + 4 = 20)", uretir: "x = 2 ± √5" },
        { hata: "Formülde −b yerine b yazmak", uretir: "x = −2 ± √3" },
        { hata: "Payda yalnız köklü terimi 2a'ya bölmek", uretir: "x = 4 ± √3" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "x² − 4x + 1 = 0 denkleminin köklerini bulunuz.",
        cevap: "Δ = 16 − 4 = 12, x = (4 ± √12) ⁄ 2 = (4 ± 2√3) ⁄ 2 ⇒ x = 2 ± √3",
      },
    },
    {
      id: "denklem10-03-kok-sayisi-parametre",
      ad: "Diskriminantla kök sayısı (parametreli)",
      aciklama:
        "Katsayılarından biri m gibi bir parametre olan denklem verilir; iki farklı gerçek kökünün, çift kökünün ya da hiç gerçek kökünün olması için m'nin alacağı değerler sorulur. Karar Δ'nın işaretine göre verilir.",
      yontem: [
        "Δ = b² − 4ac ifadesini m cinsinden yaz.",
        "İstenene göre koşulu kur: iki farklı kök için Δ > 0, çift kök için Δ = 0, kök yok için Δ < 0.",
        "Oluşan denklemi ya da eşitsizliği m için çöz.",
        "Negatif sayıya bölüyorsan eşitsizliğin yönünü çevir.",
      ],
      celdiriciler: [
        { hata: "İki farklı kök için Δ ≥ 0 almak", uretir: "m ≤ 9" },
        { hata: "−4'e bölerken eşitsizliğin yönünü çevirmemek", uretir: "m > 9" },
        { hata: "Δ'yı b² − ac diye hesaplamak", uretir: "m < 36" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      kombinasyon: ["karesel-fonksiyonlar-10"],
      ornek: {
        soru: "x² − 6x + m = 0 denkleminin iki farklı gerçek kökü olduğuna göre m hangi değerleri alabilir?",
        cevap: "Δ = 36 − 4m > 0 ⇒ 4m < 36 ⇒ m < 9",
      },
    },
    {
      id: "denklem10-04-kok-katsayi",
      ad: "Kök–katsayı ilişkileriyle ifade hesaplama",
      aciklama:
        "Kökler bulunmadan x₁ + x₂, x₁⋅x₂, x₁² + x₂² ya da 1 ⁄ x₁ + 1 ⁄ x₂ gibi bir ifadenin değeri istenir. Toplam −b ⁄ a, çarpım c ⁄ a ile bulunur; diğer ifadeler bu ikisi cinsinden yazılır.",
      yontem: [
        "x₁ + x₂ = −b ⁄ a ve x₁⋅x₂ = c ⁄ a değerlerini yaz.",
        "İstenen ifadeyi toplam ve çarpım cinsinden yaz: x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂.",
        "1 ⁄ x₁ + 1 ⁄ x₂ için payda eşitle: (x₁ + x₂) ⁄ (x₁x₂).",
        "Değerleri yerine yazıp hesapla.",
      ],
      celdiriciler: [
        { hata: "x₁² + x₂² = (x₁ + x₂)² almak", uretir: "25" },
        { hata: "Çarpımın 2 katı yerine yalnız çarpımı çıkarmak", uretir: "22" },
        { hata: "2x₁x₂'yi çıkarmak yerine eklemek", uretir: "31" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "x² − 5x + 3 = 0 denkleminin kökleri x₁ ve x₂ olduğuna göre x₁² + x₂² kaçtır?",
        cevap: "x₁ + x₂ = 5, x₁⋅x₂ = 3 ⇒ x₁² + x₂² = 5² − 2⋅3 = 19",
      },
    },
    {
      id: "denklem10-05-bir-kok-verilen",
      ad: "Bir kökü verilen denklemde parametre ve diğer kök",
      aciklama:
        "Parametreli bir denklemin köklerinden biri verilir; parametre ve diğer kök istenir. Verilen kök denklemi sağlar; diğer kök, kökler toplamından ya da çarpımından bulunur.",
      yontem: [
        "Verilen kökü denklemde x yerine yaz ve parametreyi bul.",
        "Kökler çarpımını c ⁄ a ile hesapla (a'ya bölmeyi unutma).",
        "Çarpımı bilinen köke bölerek diğer kökü bul.",
        "Kökler toplamı −b ⁄ a ile sağlamasını yap.",
      ],
      celdiriciler: [
        { hata: "Kökler çarpımını c ⁄ a yerine c almak", uretir: "Diğer kök −2" },
        { hata: "Kökü yerine yazarken sabit terimin işaretini ters almak", uretir: "m = −8" },
        { hata: "Kökler toplamını −b ⁄ a yerine −b almak", uretir: "Diğer kök 1" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "2x² + mx − 6 = 0 denkleminin köklerinden biri 3 olduğuna göre m'yi ve diğer kökü bulunuz.",
        cevap: "18 + 3m − 6 = 0 ⇒ m = −4. Kökler çarpımı −6 ⁄ 2 = −3 ⇒ diğer kök −3 ⁄ 3 = −1",
      },
    },
    {
      id: "denklem10-06-esitsizlik",
      ad: "İkinci dereceden eşitsizliğin çözüm kümesi",
      aciklama:
        "ax² + bx + c ifadesinin 0'dan büyük ya da küçük olduğu x değerleri istenir. Kökler bulunur ve \"ortada ters, dışta aynı\" kuralı uygulanır: ifade kökler arasında a'nın tersi, köklerin dışında a ile aynı işaretlidir.",
      yontem: [
        "Eşitsizliğin bir tarafını 0 yap ve ifadenin köklerini bul.",
        "Kökleri sayı doğrusuna küçükten büyüğe yerleştir.",
        "a'nın işaretine göre bölgelerin işaretini yaz: dışta a ile aynı, ortada ters.",
        "İstenen işaretin olduğu bölgeyi seç; ≤ ve ≥ için kökleri dâhil et, < ve > için etme.",
      ],
      celdiriciler: [
        { hata: "Negatif istenirken köklerin dışını almak", uretir: "(−∞, −2] ∪ [4, ∞)" },
        { hata: "≤ olduğu hâlde uç noktaları dışlamak", uretir: "(−2, 4)" },
        { hata: "Kökleri ters işaretli bulmak", uretir: "[−4, 2]" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "x² − 2x − 8 ≤ 0 eşitsizliğinin çözüm kümesini bulunuz.",
        cevap: "(x − 4)(x + 2) = 0 ⇒ kökler −2 ve 4. a > 0 olduğundan ifade kökler arasında negatiftir ⇒ Ç = [−2, 4]",
      },
    },
    {
      id: "denklem10-07-kok-yok-esitsizlik",
      ad: "Kökü olmayan ifadede eşitsizlik",
      aciklama:
        "Eşitsizlikteki ikinci dereceden ifadenin diskriminantı negatiftir; işaret tablosuna yazacak kök yoktur. Bu durumda ifade her x için a ile aynı işaretlidir; çözüm kümesi ya bütün gerçek sayılar ya da boş kümedir.",
      yontem: [
        "Δ = b² − 4ac değerini hesapla.",
        "Δ < 0 ise ifadenin işaret değiştirmediğini, her x için a ile aynı işaretli olduğunu yaz.",
        "İstenen işaret a'nın işaretiyle aynıysa çözüm ℝ, tersiyse ∅ olur.",
        "Δ = 0 ise ifade yalnız çift kökte 0 olur; bu noktayı ayrıca değerlendir.",
      ],
      celdiriciler: [
        { hata: "\"Kök yok, öyleyse çözüm de yok\" demek", uretir: "∅" },
        { hata: "Δ'yı 16 + 20 = 36 diye hesaplayıp −1 ve 5 köklerini bulmak", uretir: "(−∞, −1) ∪ (5, ∞)" },
        { hata: "(x − 2)² > −1 yazıp iki tarafın kökünü alarak x > 2 demek", uretir: "(2, ∞)" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      ornek: {
        soru: "x² − 4x + 5 > 0 eşitsizliğinin çözüm kümesini bulunuz.",
        cevap: "Δ = 16 − 20 = −4 < 0 ve a = 1 > 0 ⇒ ifade her x için pozitiftir ⇒ Ç = ℝ",
      },
    },
  ],
};

export default kb;
