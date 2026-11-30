import type { TopicSoruTipleri } from "./types";

// KOŞULLU OLASILIK (10. sınıf · Veriden Olasılığa). Örnek uzayı daraltma,
// P(A | B) formülü, tablodan koşullu olasılık, geri koymadan çekiliş ve
// koşulun yönü. Arketipler MEB programındaki öğrenme çıktılarından ve okul
// sınavlarının alışılmış soru kalıplarından çıkarıldı (ÖSYM kataloğundan
// değil). Ordered easy→hard. Every örnek is hand-verified.
const kb: TopicSoruTipleri = {
  slug: "kosullu-olasilik",
  durum: "taslak",
  tipler: [
    {
      id: "kosullu10-01-uzayi-daraltma",
      ad: "Örnek uzayı daraltarak koşullu olasılık",
      aciklama:
        "Bir zar ya da benzeri bir deneyde \"… olduğu bilindiğine göre\" diye bir bilgi verilir. Bu bilgi örnek uzayı küçültür; olasılık artık yalnız koşulu sağlayan durumlar içinde hesaplanır.",
      yontem: [
        "Koşulu sağlayan durumları listele; yeni örnek uzay budur.",
        "Bu listede istenen olayı sağlayanları say.",
        "İstenen sayıyı yeni örnek uzayın eleman sayısına böl.",
      ],
      celdiriciler: [
        { hata: "Koşulu yok sayıp bütün zar üzerinden hesaplamak (3 ⁄ 6)", uretir: "1 ⁄ 2" },
        { hata: "İstenen durumları 6'ya bölmek (2 ⁄ 6)", uretir: "1 ⁄ 3" },
        { hata: "1'i asal sayıp uzayı {1, 2, 3, 5} almak", uretir: "3 ⁄ 4" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "Bir zar atılıyor ve üst yüze gelen sayının asal olduğu biliniyor. Bu sayının tek olma olasılığı kaçtır?",
        cevap: "Asal gelenler {2, 3, 5}; bunlardan tek olanlar 3 ve 5 ⇒ olasılık 2 ⁄ 3",
      },
    },
    {
      id: "kosullu10-02-formul",
      ad: "Formülle P(A | B)",
      aciklama:
        "P(A ∩ B) ve P(B) sayı olarak verilir, P(A | B) istenir. Kesişimin olasılığı, koşul olan olayın olasılığına bölünür: P(A | B) = P(A ∩ B) ⁄ P(B).",
      yontem: [
        "Çizginin sağındaki olayı bul; payda onun olasılığıdır.",
        "Paya kesişimin olasılığını yaz.",
        "Bölmeyi yap ve sonucun 0 ile 1 arasında olduğunu kontrol et.",
      ],
      celdiriciler: [
        { hata: "Bölmek yerine çarpmak", uretir: "0,09" },
        { hata: "Bölmeyi ters yapmak (0,6 ⁄ 0,15)", uretir: "4" },
        { hata: "P(B)'den kesişimi çıkarmak", uretir: "0,45" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "P(A ∩ B) = 0,15 ve P(B) = 0,6 olduğuna göre P(A | B) kaçtır?",
        cevap: "P(A | B) = 0,15 ⁄ 0,6 = 0,25",
      },
    },
    {
      id: "kosullu10-03-geri-koymadan",
      ad: "Geri koymadan art arda çekiliş",
      aciklama:
        "Bir torbadan geri koymadan iki top çekilir ve ikisinin de belirli bir renkte olma olasılığı sorulur. İkinci çekilişte hem toplam top sayısı hem o renkteki top sayısı bir azalır: P(A ∩ B) = P(A)⋅P(B | A).",
      yontem: [
        "İlk çekilişin olasılığını yaz.",
        "İlk top çıktıktan sonra torbada kalanları güncelle.",
        "İkinci çekilişin olasılığını bu yeni duruma göre yaz.",
        "İki olasılığı çarp ve sadeleştir.",
      ],
      celdiriciler: [
        { hata: "İkinci çekilişte sayıları azaltmamak (geri koymuş gibi)", uretir: "16 ⁄ 81" },
        { hata: "Yalnız toplamı azaltıp mavi sayısını azaltmamak (4 ⁄ 9⋅4 ⁄ 8)", uretir: "2 ⁄ 9" },
        { hata: "İki olasılığı çarpmak yerine toplamak", uretir: "59 ⁄ 72" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      kombinasyon: ["bagimli-bagimsiz-olaylar-10"],
      ornek: {
        soru: "Bir torbada 5 kırmızı ve 4 mavi top vardır. Torbadan geri koymadan art arda iki top çekiliyor. İkisinin de mavi olma olasılığı kaçtır?",
        cevap: "(4 ⁄ 9)⋅(3 ⁄ 8) = 12 ⁄ 72 = 1 ⁄ 6",
      },
    },
    {
      id: "kosullu10-04-tablodan",
      ad: "Tablodan koşullu olasılık",
      aciklama:
        "İki özelliğe göre sayılar (bir tablo ya da sözel bilgi) verilir ve \"seçilen kişinin … olduğu bilindiğine göre\" diye sorulur. Koşulu sağlayanlar yeni bütündür; bunların içinde istenen özelliği taşıyanların oranı alınır.",
      yontem: [
        "Koşulu sağlayan kişilerin toplam sayısını bul; payda budur.",
        "Bunların içinde istenen özelliği taşıyanları bul; pay budur.",
        "Oranı yaz ve sadeleştir.",
        "Genel toplama bölmediğini kontrol et.",
      ],
      celdiriciler: [
        { hata: "Koşulu ters çevirmek: kızların gözlüklü olma oranını almak (28 ⁄ 70)", uretir: "2 ⁄ 5" },
        { hata: "Genel toplama bölmek (28 ⁄ 120)", uretir: "7 ⁄ 30" },
        { hata: "Koşula bakmadan kız olma olasılığını yazmak (70 ⁄ 120)", uretir: "7 ⁄ 12" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      kombinasyon: ["iki-kategorik-degisken-10"],
      ornek: {
        soru: "120 öğrencinin 70'i kız, 50'si erkektir. Kızların 28'i, erkeklerin 32'si gözlüklüdür. Rastgele seçilen bir öğrencinin gözlüklü olduğu bilindiğine göre kız olma olasılığı kaçtır?",
        cevap: "Gözlüklü öğrenci sayısı 28 + 32 = 60, bunların 28'i kız ⇒ 28 ⁄ 60 = 7 ⁄ 15",
      },
    },
    {
      id: "kosullu10-05-kosulun-yonu",
      ad: "P(A | B) ile P(B | A) farkı",
      aciklama:
        "Aynı iki olay için hem P(A | B) hem P(B | A) sorulur. Pay ikisinde de kesişimdir; payda ise koşul olan olayın olasılığıdır, bu yüzden iki sonuç genelde farklıdır.",
      yontem: [
        "Her ifadede çizginin sağındaki olayı belirle.",
        "P(A | B) için kesişimi P(B)'ye böl.",
        "P(B | A) için aynı kesişimi P(A)'ya böl.",
      ],
      celdiriciler: [
        { hata: "İki sonucu eşit saymak", uretir: "0,75 ve 0,75" },
        { hata: "Paydaları yer değiştirmek", uretir: "0,5 ve 0,75" },
        { hata: "Kesişim yerine P(A)⋅P(B) kullanmak", uretir: "0,6 ve 0,4" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "P(A) = 0,6, P(B) = 0,4 ve P(A ∩ B) = 0,3 olduğuna göre P(A | B) ve P(B | A) değerlerini bulunuz.",
        cevap: "P(A | B) = 0,3 ⁄ 0,4 = 0,75 ve P(B | A) = 0,3 ⁄ 0,6 = 0,5",
      },
    },
    {
      id: "kosullu10-06-farkli-renk",
      ad: "Geri koymadan çekilişte farklı sonuçlar",
      aciklama:
        "Geri koymadan çekilen iki topun farklı renkte olma olasılığı sorulur. İstenen sonuca iki yoldan ulaşılır (önce kırmızı sonra mavi ya da tersi); her yolun olasılığı çarpılarak bulunur ve yollar toplanır.",
      yontem: [
        "İstenen sonucu veren sıralamaları yaz: KM ve MK.",
        "Her sıralamanın olasılığını, ikinci çekilişi güncelleyerek hesapla.",
        "İki yolun olasılığını topla.",
        "Sadeleştir.",
      ],
      celdiriciler: [
        { hata: "Yalnız bir sıralamayı hesaplamak", uretir: "15 ⁄ 56" },
        { hata: "Geri koymuş gibi hesaplamak (2⋅(3 ⁄ 8)⋅(5 ⁄ 8))", uretir: "15 ⁄ 32" },
        { hata: "\"Aynı renk\" olasılığını yazmak", uretir: "13 ⁄ 28" },
      ],
      zorluk: "Zor",
      sikCikar: true,
      ornek: {
        soru: "Bir torbada 3 kırmızı ve 5 mavi top vardır. Torbadan geri koymadan art arda iki top çekiliyor. Topların farklı renkte olma olasılığı kaçtır?",
        cevap: "(3 ⁄ 8)⋅(5 ⁄ 7) + (5 ⁄ 8)⋅(3 ⁄ 7) = 15 ⁄ 56 + 15 ⁄ 56 = 15 ⁄ 28",
      },
    },
    {
      id: "kosullu10-07-iki-zar",
      ad: "İki zarda koşullu olasılık",
      aciklama:
        "İki zar atılır ve toplam ya da çarpımla ilgili bir bilgi verilir. Koşulu sağlayan sıralı ikililer tek tek yazılır; istenen olay bu kısa listede aranır.",
      yontem: [
        "Koşulu sağlayan bütün sıralı ikilileri yaz; (3, 5) ile (5, 3) ayrı durumlardır.",
        "Listedeki ikili sayısı paydadır.",
        "İstenen olayı sağlayan ikilileri say; bu paydır.",
      ],
      celdiriciler: [
        { hata: "Koşulu yok sayıp iki zarın aynı gelme olasılığını yazmak", uretir: "1 ⁄ 6" },
        { hata: "Paydayı 36 almak", uretir: "1 ⁄ 36" },
        { hata: "Sıralı ikilileri ayırmayıp uzayı {2-6, 3-5, 4-4} almak", uretir: "1 ⁄ 3" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      ornek: {
        soru: "İki zar birlikte atılıyor. Üst yüze gelen sayıların toplamının 8 olduğu bilindiğine göre iki zarın aynı gelme olasılığı kaçtır?",
        cevap: "Toplamı 8 olanlar: (2, 6), (3, 5), (4, 4), (5, 3), (6, 2) — 5 durum; aynı gelen yalnız (4, 4) ⇒ 1 ⁄ 5",
      },
    },
  ],
};

export default kb;
