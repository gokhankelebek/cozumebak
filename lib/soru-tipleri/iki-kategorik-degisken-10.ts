import type { TopicSoruTipleri } from "./types";

// İKİ KATEGORİK DEĞİŞKEN ARASINDA İLİŞKİ (10. sınıf · İstatistiksel Araştırma
// Süreci). İki yönlü tabloyu tamamlama, satır, sütun ve genel yüzde, koşulun
// yönü ve ilişki yorumu. Arketipler MEB programındaki öğrenme çıktılarından
// ve okul sınavlarının alışılmış soru kalıplarından çıkarıldı (ÖSYM
// kataloğundan değil). Ordered easy→hard. Every örnek is hand-verified.
const kb: TopicSoruTipleri = {
  slug: "iki-kategorik-degisken-10",
  durum: "taslak",
  tipler: [
    {
      id: "kategorik10-01-tablo-tamamlama",
      ad: "İki yönlü tabloyu tamamlama",
      aciklama:
        "Sözle ya da eksik bir tabloyla verilen bilgilerden iki yönlü tablonun boş hücreleri ve kenar toplamları bulunur. Her satırın ve sütunun hücreleri kendi toplamını vermelidir.",
      yontem: [
        "Satırlara bir değişkeni, sütunlara diğerini yazarak tabloyu çiz.",
        "Verilen sayıları yerlerine yaz.",
        "Boş hücreleri, satır ya da sütun toplamından çıkararak bul.",
        "Kenar toplamlarının genel toplamı verdiğini kontrol et.",
      ],
      celdiriciler: [
        { hata: "Servis kullananları sormuş gibi toplamak", uretir: "63" },
        { hata: "Yalnız kızlardaki kullanmayanları yazmak", uretir: "45" },
        { hata: "Genel toplamı yazmak", uretir: "150" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "Bir sınıf düzeyindeki 80 kız öğrencinin 35'i, 70 erkek öğrencinin 28'i okula servisle gelmektedir. Servisle gelmeyen kaç öğrenci vardır?",
        cevap: "Kızlarda $80 - 35 = 45$, erkeklerde $70 - 28 = 42 \\Rightarrow$ toplam $45 + 42 = 87$ öğrenci",
      },
    },
    {
      id: "kategorik10-02-genel-yuzde",
      ad: "Genel yüzde",
      aciklama:
        "\"Tüm öğrencilerin yüzde kaçı …\" diye sorulur. Bütün, genel toplamdır; ilgili hücre genel toplama bölünür.",
      yontem: [
        "Sorudaki iki özelliği birlikte taşıyan hücreyi bul.",
        "Genel toplamı belirle.",
        "$\\frac{\\text{Hücre}}{\\text{genel toplam}}$ oranını yüzdeye çevir.",
      ],
      celdiriciler: [
        { hata: "Hücreyi satır toplamına bölmek ($\\frac{80}{100}$)", uretir: "%80" },
        { hata: "Hücreyi sütun toplamına bölmek ($\\frac{80}{120}$)", uretir: "Yaklaşık %67" },
        { hata: "Sütun toplamını genel toplama bölmek ($\\frac{120}{200}$)", uretir: "%60" },
      ],
      zorluk: "Kolay",
      sikCikar: false,
      ornek: {
        soru: "Bir okulda 9. sınıftaki 100 öğrencinin 20'si spor, 80'i müzik kulübüne; 10. sınıftaki 100 öğrencinin 60'ı spor, 40'ı müzik kulübüne üyedir. Tüm öğrencilerin yüzde kaçı müzik kulübüne üye 9. sınıf öğrencisidir?",
        cevap: "Hücre 80, genel toplam 200 $\\Rightarrow \\frac{80}{200} =$ %40",
      },
    },
    {
      id: "kategorik10-03-satir-yuzdesi",
      ad: "Satır yüzdesi (bir grubun içindeki dağılım)",
      aciklama:
        "\"9. sınıfların yüzde kaçı …\" gibi, bütünü bir satır olan yüzde sorulur. Hücre, o satırın toplamına bölünür; genel toplam kullanılmaz.",
      yontem: [
        "Cümlede \"-ların yüzde kaçı\" denilen grubu bul; bütün odur.",
        "O grubun satır toplamını al.",
        "İstenen hücreyi satır toplamına böl ve yüzdeye çevir.",
      ],
      celdiriciler: [
        { hata: "Hücreyi genel toplama bölmek ($\\frac{20}{200}$)", uretir: "%10" },
        { hata: "Hücreyi sütun toplamına bölmek ($\\frac{20}{80}$)", uretir: "%25" },
        { hata: "Spor kulübünün genel yüzdesini yazmak ($\\frac{80}{200}$)", uretir: "%40" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "Bir okulda 9. sınıftaki 100 öğrencinin 20'si spor, 80'i müzik kulübüne; 10. sınıftaki 100 öğrencinin 60'ı spor, 40'ı müzik kulübüne üyedir. 9. sınıf öğrencilerinin yüzde kaçı spor kulübüne üyedir?",
        cevap: "Bütün 9. sınıf satırıdır: $\\frac{20}{100} =$ %20",
      },
    },
    {
      id: "kategorik10-04-sutun-yuzdesi",
      ad: "Sütun yüzdesi",
      aciklama:
        "\"Spor kulübüne üye olanların yüzde kaçı 10. sınıftır?\" gibi, bütünü bir sütun olan yüzde sorulur. Hücre, o sütunun toplamına bölünür.",
      yontem: [
        "Bütünü belirle: \"spor kulübüne üye olanlar\" bir sütundur.",
        "Sütun toplamını hesapla.",
        "İstenen hücreyi sütun toplamına böl ve yüzdeye çevir.",
      ],
      celdiriciler: [
        { hata: "Hücreyi satır toplamına bölmek ($\\frac{60}{100}$)", uretir: "%60" },
        { hata: "Hücreyi genel toplama bölmek ($\\frac{60}{200}$)", uretir: "%30" },
        { hata: "9. sınıfların payını yazmak ($\\frac{20}{80}$)", uretir: "%25" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "Bir okulda 9. sınıftaki 100 öğrencinin 20'si spor, 80'i müzik kulübüne; 10. sınıftaki 100 öğrencinin 60'ı spor, 40'ı müzik kulübüne üyedir. Spor kulübüne üye olanların yüzde kaçı 10. sınıf öğrencisidir?",
        cevap: "Spor kulübü sütunu $20 + 60 = 80$ kişi $\\Rightarrow \\frac{60}{80} =$ %75",
      },
    },
    {
      id: "kategorik10-05-yuzdelerden-sayi",
      ad: "Grup yüzdelerinden kişi sayısı bulma",
      aciklama:
        "Grupların büyüklükleri ve her grubun içindeki yüzdeler verilir; bir özelliği taşıyan toplam kişi sayısı sorulur. Her yüzde kendi grubuna uygulanır, sonra sonuçlar toplanır.",
      yontem: [
        "Her grubun kişi sayısını bul.",
        "Her yüzdeyi yalnız kendi grubuna uygula.",
        "Bulunan kişi sayılarını topla.",
        "Gerekirse toplamı genel toplama bölerek genel yüzdeyi bul.",
      ],
      celdiriciler: [
        { hata: "İki yüzdeyi toplayıp tüm gruba uygulamak ($\\%65 \\cdot 150$)", uretir: "$97{,}5$" },
        { hata: "Yüzdelerin ortalamasını tüm gruba uygulamak ($\\%32{,}5 \\cdot 150$)", uretir: "$48{,}75$" },
        { hata: "İki yüzdeyi de kadın sayısına uygulamak ($15 + 24$)", uretir: "39" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "150 kişilik bir grubun 60'ı kadın, diğerleri erkektir. Kadınların %25'i, erkeklerin %40'ı araba kullanmaktadır. Grupta araba kullanan kaç kişi vardır?",
        cevap: "Kadın: $60 \\cdot 0{,}25 = 15$. Erkek: $90 \\cdot 0{,}40 = 36 \\Rightarrow$ toplam 51 kişi",
      },
    },
    {
      id: "kategorik10-06-iliski",
      ad: "İki değişken arasında ilişki var mı?",
      aciklama:
        "Tabloya göre iki kategorik değişkenin ilişkili olup olmadığı sorulur. Ham sayılar değil, grupların kendi içindeki yüzdeleri karşılaştırılır: yüzdeler belirgin farklıysa ilişki vardır, yakınsa yoktur.",
      yontem: [
        "Her grubun toplamını belirle.",
        "İlgilenilen özelliğin her gruptaki yüzdesini hesapla.",
        "Yüzdeleri karşılaştır.",
        "Belirgin fark varsa \"ilişki var\", yüzdeler eşit ya da çok yakınsa \"ilişki yok\" de.",
      ],
      celdiriciler: [
        { hata: "Ham sayıları karşılaştırmak ($90 > 30$)", uretir: "İlişki var; kadınlar daha çok tercih ediyor" },
        { hata: "Yüzdeler eşit çıkınca bunu ilişki saymak", uretir: "İlişki var; ikisi de %30" },
        { hata: "Hücreleri genel toplama bölmek (%22,5 ve %7,5)", uretir: "İlişki var" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "Bir ankete katılan 300 kadından 90'ı, 100 erkekten 30'u A ürününü tercih etmiştir. Cinsiyet ile A ürününü tercih etme arasında ilişki var mıdır?",
        cevap: "Kadınlarda $\\frac{90}{300} =$ %30, erkeklerde $\\frac{30}{100} =$ %30. Oranlar eşit $\\Rightarrow$ ilişki yoktur",
      },
    },
    {
      id: "kategorik10-07-kosulun-yonu",
      ad: "Koşulun yönünü ayırt etme",
      aciklama:
        "Aynı hücreyle ilgili iki soru birlikte sorulur: \"9. sınıfların yüzde kaçı spor kulübünde?\" ve \"spor kulübündekilerin yüzde kaçı 9. sınıf?\". Hücre aynıdır ama bütün değişir; biri satır, diğeri sütun yüzdesidir ve genelde eşit değildir.",
      yontem: [
        "Her cümlede bütünü belirle: \"-ların yüzde kaçı\" denilen grup.",
        "İlk soruda hücreyi satır toplamına böl.",
        "İkinci soruda aynı hücreyi sütun toplamına böl.",
        "İki sonucu karıştırmadan ayrı ayrı yaz.",
      ],
      celdiriciler: [
        { hata: "İki soruya da satır yüzdesini yazmak", uretir: "%20 ve %20" },
        { hata: "İki yüzdeyi yer değiştirmek", uretir: "%25 ve %20" },
        { hata: "İkisinde de genel toplama bölmek", uretir: "%10 ve %10" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      kombinasyon: ["kosullu-olasilik"],
      ornek: {
        soru: "Bir okulda 9. sınıftaki 100 öğrencinin 20'si spor, 80'i müzik kulübüne; 10. sınıftaki 100 öğrencinin 60'ı spor, 40'ı müzik kulübüne üyedir. 9. sınıfların yüzde kaçı spor kulübündedir? Spor kulübündekilerin yüzde kaçı 9. sınıftır?",
        cevap: "9. sınıfların sporcu oranı: $\\frac{20}{100} =$ %20. Sporcuların 9. sınıf oranı: $\\frac{20}{80} =$ %25",
      },
    },
  ],
};

export default kb;
