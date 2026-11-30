import type { TopicSoruTipleri } from "./types";

// ÜÇGENLERDE EŞLİK VE BENZERLİK (9. sınıf · Eşlik ve Benzerlik). Eşlik
// kuralları, eş üçgenlerde karşılıklı elemanlar, A.A benzerliği, benzerlik
// oranı, gölge problemleri ve çevre–alan oranı. Sayfada şekil yok; her örnek
// üçgenleri sözle tam tarif eder. Arketipler MEB programındaki öğrenme
// çıktılarından ve okul sınavlarının alışılmış soru kalıplarından çıkarıldı
// (ÖSYM kataloğundan değil). Ordered easy→hard. Every örnek is hand-verified.
const kb: TopicSoruTipleri = {
  slug: "ucgende-eslik-benzerlik-9",
  durum: "taslak",
  tipler: [
    {
      id: "benzerlik9-01-eslik-kurali",
      ad: "Hangi eşlik kuralı?",
      aciklama:
        "İki üçgenin eşit olan üç elemanı verilir ve üçgenlerin hangi kurala göre eş olduğu sorulur. Üç kenar eşitse K.K.K; iki kenar ve aralarındaki açı eşitse K.A.K; iki açı ve aralarındaki kenar eşitse A.K.A kuralıdır.",
      yontem: [
        "Eşit verilen elemanları say: kaç kenar, kaç açı?",
        "Açının iki kenarın arasında (ya da kenarın iki açının arasında) olup olmadığına bak.",
        "Uyan kuralın adını yaz.",
      ],
      celdiriciler: [
        { hata: "Bir kenar iki açı gördüğü hâlde K.A.K demek", uretir: "K.A.K" },
        { hata: "İki açı eşit diye yalnız benzer olduklarını söylemek", uretir: "Benzerdir ama eş değildir" },
        { hata: "Üç eleman verildi diye K.K.K demek", uretir: "K.K.K" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "ABC ve DEF üçgenlerinde A açısı D açısına, B açısı E açısına eşittir ve |AB| = |DE|'dir. Bu üçgenler eş midir? Hangi kurala göre?",
        cevap: "İki açı ve aralarındaki kenar karşılıklı eşittir ⇒ A.K.A kuralına göre eştir",
      },
    },
    {
      id: "benzerlik9-02-es-ucgen-eleman",
      ad: "Eş üçgenlerde karşılıklı elemanlar",
      aciklama:
        "ABC ≅ DEF yazılır ve bazı kenar ve açılar verilir; diğerleri istenir. Yazılış sırası eşleşmeyi verir: A ↔ D, B ↔ E, C ↔ F. Karşılıklı kenarlar ve açılar eşittir.",
      yontem: [
        "Köşe eşleşmesini yazılış sırasından çıkar.",
        "Kenarları eşle: [AB] ↔ [DE], [BC] ↔ [EF], [AC] ↔ [DF].",
        "Verilenleri karşılıklarına aktar.",
        "Eksik açı için iç açılar toplamını kullan.",
      ],
      celdiriciler: [
        { hata: "C açısını E açısına eşit almak", uretir: "C = 60°" },
        { hata: "[BC]'yi [DE] ile eşleyip |BC| = |AB| saymak", uretir: "|BC| = 7" },
        { hata: "C açısını A açısına eşit almak", uretir: "C = 50°" },
      ],
      zorluk: "Kolay",
      sikCikar: false,
      ornek: {
        soru: "ABC ≅ DEF olmak üzere |AB| = 7, |EF| = 9 birim, A açısı 50° ve E açısı 60°'dir. |BC| uzunluğunu ve C açısının ölçüsünü bulunuz.",
        cevap: "[BC] ↔ [EF] ⇒ |BC| = 9. B = E = 60° ⇒ C = 180° − (50° + 60°) = 70°",
      },
    },
    {
      id: "benzerlik9-03-aa",
      ad: "A.A ile benzerlik kontrolü",
      aciklama:
        "İki üçgenin ikişer açısı verilir ve benzer olup olmadıkları sorulur. Verilen açılar ilk bakışta eşleşmeyebilir; her üçgenin üçüncü açısı bulunduktan sonra karşılaştırılır. İki açısı karşılıklı eşit olan üçgenler benzerdir.",
      yontem: [
        "Her üçgenin üçüncü açısını 180°'den çıkararak bul.",
        "İki üçgenin açılarını yan yana yaz.",
        "Açılar aynıysa üçgenler A.A'ya göre benzerdir.",
      ],
      celdiriciler: [
        { hata: "Üçüncü açıları bulmadan yalnız bir açı ortak diye \"benzer değil\" demek", uretir: "Benzer değildir" },
        { hata: "Açıları eşit olan üçgenleri eş saymak", uretir: "Eştir" },
        { hata: "Benzerlik için kenar uzunluklarının da gerektiğini düşünmek", uretir: "Karar verilemez" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "Bir üçgenin iki açısı 40° ve 65°, başka bir üçgenin iki açısı 65° ve 75°'dir. Bu üçgenler benzer midir?",
        cevap: "Birincinin üçüncü açısı 75°, ikincinin üçüncü açısı 40°. İkisinin de açıları 40°, 65°, 75° ⇒ A.A'ya göre benzerdir",
      },
    },
    {
      id: "benzerlik9-04-kak-tuzagi",
      ad: "Açı iki kenarın arasında değilse",
      aciklama:
        "İki kenar ve bir açı eşit verilir, ama açı bu iki kenarın arasındaki açı değildir. K.A.K kuralı açının iki kenarın arasında olmasını şart koşar; aksi hâlde eşlik kesin değildir.",
      yontem: [
        "Eşit verilen iki kenarın ortak köşesini bul: [AB] ile [AC] için A.",
        "Verilen açının bu köşede olup olmadığına bak.",
        "Açı ortak köşedeyse K.A.K uygulanır; değilse eşlik garanti edilemez.",
      ],
      celdiriciler: [
        { hata: "İki kenar ve bir açı görünce doğrudan K.A.K demek", uretir: "Evet, K.A.K'ya göre eştir" },
        { hata: "Kuralı A.K.A sanmak", uretir: "Evet, A.K.A'ya göre eştir" },
        { hata: "Üçgenlerin kesinlikle eş olmadığını söylemek", uretir: "Kesinlikle eş değildir" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "ABC ve DEF üçgenlerinde |AB| = |DE|, |AC| = |DF| ve B açısı E açısına eşittir. Bu bilgilerle üçgenlerin eş olduğu kesin olarak söylenebilir mi?",
        cevap: "Hayır. [AB] ile [AC]'nin arasındaki açı A'dır; verilen açı B'dir. K.A.K koşulu sağlanmadığı için eşlik kesin değildir",
      },
    },
    {
      id: "benzerlik9-05-oranla-kenar",
      ad: "Benzerlik oranıyla kenar bulma",
      aciklama:
        "ABC ∼ DEF yazılır; bir üçgenin bütün kenarları ve diğerinin bir kenarı verilir. Yazılış sırasına göre karşılıklı kenarlar eşlenir, bilinen çiftten benzerlik oranı bulunur ve diğer kenarlar bu oranla hesaplanır.",
      yontem: [
        "Kenarları eşle: [AB] ↔ [DE], [BC] ↔ [EF], [AC] ↔ [DF].",
        "Bilinen çiftten oranı bul.",
        "Diğer kenarları aynı oranla böl ya da çarp.",
        "Büyük üçgenin kenarlarının büyük çıktığını kontrol et.",
      ],
      celdiriciler: [
        { hata: "Oranı ters uygulamak (3 ⁄ 2 ile çarpmak)", uretir: "13,5 ve 18" },
        { hata: "Oran yerine fark kullanmak (her kenardan 2 çıkarmak)", uretir: "7 ve 10" },
        { hata: "Kenarları yanlış eşlemek: [EF] ↔ [AC]", uretir: "8 ve 6" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "ABC ∼ DEF olmak üzere |AB| = 6, |BC| = 9, |AC| = 12 ve |DE| = 4 birimdir. |EF| ve |DF| uzunluklarını bulunuz.",
        cevap: "|AB| ⁄ |DE| = 6 ⁄ 4 = 3 ⁄ 2 ⇒ |EF| = 9 ⁄ (3 ⁄ 2) = 6 ve |DF| = 12 ⁄ (3 ⁄ 2) = 8",
      },
    },
    {
      id: "benzerlik9-06-golge",
      ad: "Gölge problemi",
      aciklama:
        "Aynı anda, aynı yerde bir kişinin ve yüksek bir cismin gölge boyları verilir; cismin yüksekliği sorulur. Güneş ışınları aynı açıyla geldiğinden boy–gölge üçgenleri benzerdir: boy ⁄ gölge oranı ikisinde de aynıdır.",
      yontem: [
        "Bütün uzunlukları aynı birime çevir.",
        "Orantıyı kur: boy₁ ⁄ gölge₁ = boy₂ ⁄ gölge₂.",
        "İçler dışlar çarpımıyla bilinmeyeni bul.",
        "Gölgesi uzun olanın boyunun da uzun çıktığını kontrol et.",
      ],
      celdiriciler: [
        { hata: "Orantıyı ters kurmak (gölge ⁄ boy = boy ⁄ gölge)", uretir: "Yaklaşık 9,3 m" },
        { hata: "Oran yerine fark kullanmak (boy gölgeden 0,6 m fazla)", uretir: "14,6 m" },
        { hata: "Boyu binanın gölgesiyle çarpıp kişinin gölgesine bölmemek", uretir: "25,2 m" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "Boyu 1,8 m olan bir kişinin gölgesi 1,2 m iken aynı anda bir binanın gölgesi 14 m'dir. Binanın yüksekliği kaç metredir?",
        cevap: "1,8 ⁄ 1,2 = h ⁄ 14 ⇒ h = 1,5⋅14 = 21 m",
      },
    },
    {
      id: "benzerlik9-07-cevre-alan",
      ad: "Benzer üçgenlerde çevre ve alan oranı",
      aciklama:
        "Benzerlik oranı ile küçük üçgenin çevresi ve alanı verilir; büyük üçgeninkiler sorulur. Çevreler oranı benzerlik oranına (k), alanlar oranı benzerlik oranının karesine (k²) eşittir.",
      yontem: [
        "Benzerlik oranını küçük ⁄ büyük biçiminde yaz.",
        "Çevre için aynı oranı kullan.",
        "Alan için oranın karesini al.",
        "Orantıları çözerek büyük üçgenin çevresini ve alanını bul.",
      ],
      celdiriciler: [
        { hata: "Alanı da k ile oranlamak", uretir: "Alan 30" },
        { hata: "Çevreyi k² ile oranlamak", uretir: "Çevre 112,5" },
        { hata: "Oranı ters çevirip büyük üçgeni küçük bulmak", uretir: "Çevre 7,2 ve alan 1,92" },
      ],
      zorluk: "Zor",
      sikCikar: true,
      ornek: {
        soru: "Benzer iki üçgenin benzerlik oranı 2 ⁄ 5'tir. Küçük üçgenin çevresi 18 birim, alanı 12 birimkare olduğuna göre büyük üçgenin çevresini ve alanını bulunuz.",
        cevap: "Çevre: 18 ⁄ Ç = 2 ⁄ 5 ⇒ Ç = 45. Alan: 12 ⁄ A = 4 ⁄ 25 ⇒ A = 75",
      },
    },
  ],
};

export default kb;
