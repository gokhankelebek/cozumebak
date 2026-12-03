import type { TopicSoruTipleri } from "./types";

// DENEYE DAYALI OLASILIK (9. sınıf · Veriden Olasılığa). Örnek uzay, teorik
// olasılık, tümleyen, deneysel olasılık ve beklenen sayı. Arketipler MEB
// programındaki öğrenme çıktılarından ve okul sınavlarının alışılmış soru
// kalıplarından çıkarıldı (ÖSYM kataloğundan değil). Ordered easy→hard. Every
// örnek is hand-verified.
const kb: TopicSoruTipleri = {
  slug: "deneye-dayali-olasilik-9",
  durum: "taslak",
  tipler: [
    {
      id: "olasilik9-01-ornek-uzay",
      ad: "Örnek uzayı yazma ve eleman sayısı",
      aciklama:
        "Bir deneyin bütün olası sonuçlarının yazılması ya da sayılması istenir. Birden çok atışta sıra önemlidir: YT ile TY farklı sonuçlardır. Her atışın sonuç sayıları çarpılır.",
      yontem: [
        "Tek bir atışın kaç sonucu olduğunu yaz.",
        "Atış sayısı kadar bu sayıyı çarp: $2 \\cdot 2 \\cdot 2$.",
        "Gerekirse sonuçları düzenli biçimde listele.",
        "Sırası farklı sonuçları ayrı saydığını kontrol et.",
      ],
      celdiriciler: [
        { hata: "Sonuç sayısını atış sayısıyla çarpmak ($2 \\cdot 3$)", uretir: "$6$" },
        { hata: "Sırayı önemsemeyip yalnız tura sayısına göre saymak", uretir: "$4$" },
        { hata: "Atış sayısını örnek uzayın eleman sayısı sanmak", uretir: "$3$" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "Bir madenî para art arda 3 kez atılıyor. Örnek uzayın eleman sayısı kaçtır?",
        cevap: "Her atışta 2 sonuç var $\\Rightarrow 2 \\cdot 2 \\cdot 2 = 8$ (YYY, YYT, YTY, TYY, YTT, TYT, TTY, TTT)",
      },
    },
    {
      id: "olasilik9-02-teorik",
      ad: "Teorik olasılık",
      aciklama:
        "Eş olasılıklı sonuçları olan bir deneyde (kart, zar) bir olayın olasılığı sorulur. İstenen sonuçlar listelenir ve sayısı bütün sonuçların sayısına bölünür.",
      yontem: [
        "Bütün sonuçların sayısını yaz.",
        "İstenen olayı sağlayan sonuçları tek tek listele.",
        "İstenen sayıyı toplam sayıya böl.",
        "Kesri sadeleştir.",
      ],
      celdiriciler: [
        { hata: "$12$'yi $3$'ün katı saymamak", uretir: "$\\frac{1}{4}$" },
        { hata: "Olasılık yerine istenen sonuçların sayısını yazmak", uretir: "$4$" },
        { hata: "\"$3$'ün katı\"nı \"$3$'e eşit\" diye okumak", uretir: "$\\frac{1}{12}$" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "$1$'den $12$'ye kadar numaralanmış 12 karttan rastgele biri çekiliyor. Çekilen sayının $3$'ün katı olma olasılığı kaçtır?",
        cevap: "$3$'ün katları $3, 6, 9, 12$ — 4 sonuç $\\Rightarrow \\frac{4}{12} = \\frac{1}{3}$",
      },
    },
    {
      id: "olasilik9-03-imkansiz-kesin",
      ad: "İmkânsız olay, kesin olay ve olasılığın sınırları",
      aciklama:
        "Bir olayın imkânsız mı kesin mi olduğu ya da verilen bir sayının olasılık olup olamayacağı sorulur. Her olasılık $0$ ile $1$ arasındadır; imkânsız olayın olasılığı $0$, kesin olayın olasılığı $1$'dir.",
      yontem: [
        "Olayı sağlayan sonuçları listele.",
        "Hiç sonuç yoksa olay imkânsızdır: olasılık $0$.",
        "Bütün sonuçlar olayı sağlıyorsa olay kesindir: olasılık $1$.",
        "$0$'dan küçük ya da $1$'den büyük bir sayının olasılık olamayacağını belirt.",
      ],
      celdiriciler: [
        { hata: "\"$7$'den küçük\" olayında 6 sonucu sayıp olasılığı $6$ yazmak", uretir: "$6$" },
        { hata: "İmkânsız olayın olasılığını $\\frac{1}{6}$ saymak", uretir: "$\\frac{1}{6}$" },
        { hata: "İki olasılığı yer değiştirmek", uretir: "$1$ ve $0$" },
      ],
      zorluk: "Kolay",
      sikCikar: false,
      ornek: {
        soru: "Bir zar atılıyor. Üst yüze $7$ gelme olasılığı ile $7$'den küçük bir sayı gelme olasılığını bulunuz.",
        cevap: "$7$ gelmesi imkânsızdır: olasılık $0$. $7$'den küçük gelmesi kesindir: olasılık $\\frac{6}{6} = 1$",
      },
    },
    {
      id: "olasilik9-04-torba-olmama",
      ad: "Torbada bir rengin gelmeme olasılığı",
      aciklama:
        "Farklı renklerde toplar bulunan bir torbadan bir top çekilir ve belirli bir rengin gelmeme olasılığı sorulur. Ya o renkten olmayan toplar sayılır ya da $1$'den o rengin olasılığı çıkarılır.",
      yontem: [
        "Toplam top sayısını bul.",
        "İstenmeyen renkteki topları toplamdan çıkar.",
        "Kalan sayıyı toplama böl.",
        "Kontrol: bu sonuç ile o rengin gelme olasılığının toplamı $1$ olmalı.",
      ],
      celdiriciler: [
        { hata: "Mavinin gelme olasılığını yazmak", uretir: "$\\frac{2}{5}$" },
        { hata: "Mavi olmayanları mavi top sayısına bölmek", uretir: "$\\frac{3}{2}$" },
        { hata: "Yalnız kırmızı topları saymak", uretir: "$\\frac{4}{15}$" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "Bir torbada 4 kırmızı, 6 mavi ve 5 sarı top vardır. Rastgele çekilen bir topun mavi olmama olasılığı kaçtır?",
        cevap: "Toplam 15 top, mavi olmayan 9 top $\\Rightarrow \\frac{9}{15} = \\frac{3}{5}$",
      },
    },
    {
      id: "olasilik9-05-deneysel",
      ad: "Deneysel olasılık",
      aciklama:
        "Bir deney çok kez tekrarlanır ve bir olayın kaç kez gözlendiği verilir. Deneysel olasılık, gözlenme sayısının toplam deneme sayısına oranıdır; teorik olasılıkla aynı olmak zorunda değildir.",
      yontem: [
        "Olayın gözlenme sayısını ve toplam deneme sayısını belirle.",
        "Gözlenme ⁄ deneme oranını yaz.",
        "Sadeleştir ya da ondalık sayıya çevir.",
      ],
      celdiriciler: [
        { hata: "Oranı ters kurmak ($\\frac{250}{90}$)", uretir: "Yaklaşık $2{,}8$" },
        { hata: "Gözlemi bırakıp teorik değeri yazmak", uretir: "$0{,}5$" },
        { hata: "Gözlenme sayısını gözlenmeyenlere bölmek ($\\frac{90}{160}$)", uretir: "Yaklaşık $0{,}56$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "Bir şişe kapağı 250 kez atılıyor ve 90 kez açık tarafı yukarı gelecek biçimde düşüyor. Kapağın açık tarafı yukarı düşmesinin deneysel olasılığı kaçtır?",
        cevap: "$\\frac{90}{250} = 0{,}36$",
      },
    },
    {
      id: "olasilik9-06-beklenen-sayi",
      ad: "Olasılıktan beklenen sayı",
      aciklama:
        "Bir olayın olasılığı ve deneme sayısı verilir; olayın yaklaşık kaç kez gerçekleşmesinin beklendiği sorulur. Olasılık deneme sayısıyla çarpılır; sonuç bir oran değil, yaklaşık bir sayıdır.",
      yontem: [
        "Olasılığı kesir ya da ondalık sayı olarak yaz.",
        "Deneme sayısıyla çarp.",
        "Sonucu \"yaklaşık\" sözüyle ver; kesin bir sonuç değildir.",
      ],
      celdiriciler: [
        { hata: "Deneme sayısını olasılığa bölmek ($\\frac{120 \\cdot 8}{3}$)", uretir: "$320$" },
        { hata: "Yalnız paya bölmek ($\\frac{120}{3}$)", uretir: "$40$" },
        { hata: "Sayı yerine olasılığı yazmak", uretir: "$\\frac{3}{8}$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "Bir çarkın kırmızı bölmede durma olasılığı $\\frac{3}{8}$'dir. Çark 120 kez çevrilirse yaklaşık kaç kez kırmızıda durması beklenir?",
        cevap: "$\\left(\\frac{3}{8}\\right) \\cdot 120 = 45 \\Rightarrow$ yaklaşık 45 kez",
      },
    },
    {
      id: "olasilik9-07-iki-zar",
      ad: "İki zarda toplam",
      aciklama:
        "İki zar atılır ve üst yüze gelen sayıların toplamıyla ilgili bir olasılık sorulur. Örnek uzay 36 sıralı ikiliden oluşur; toplamlar eş olasılıklı değildir, bu yüzden istenen ikililer tek tek yazılır.",
      yontem: [
        "Örnek uzayın $6 \\cdot 6 = 36$ sıralı ikiliden oluştuğunu yaz.",
        "İstenen toplamı veren ikilileri listele; $(3, 6)$ ile $(6, 3)$ ayrıdır.",
        "İkili sayısını 36'ya böl.",
        "Sadeleştir.",
      ],
      celdiriciler: [
        { hata: "Sırası farklı ikilileri tek saymak ($\\frac{2}{36}$)", uretir: "$\\frac{1}{18}$" },
        { hata: "$2$'den $12$'ye 11 toplamı eş olasılıklı saymak", uretir: "$\\frac{1}{11}$" },
        { hata: "Örnek uzayı $6 + 6 = 12$ almak", uretir: "$\\frac{1}{3}$" },
      ],
      zorluk: "Zor",
      sikCikar: true,
      ornek: {
        soru: "İki zar birlikte atılıyor. Üst yüze gelen sayıların toplamının $9$ olma olasılığı kaçtır?",
        cevap: "$(3, 6)$, $(4, 5)$, $(5, 4)$, $(6, 3)$ — 4 ikili $\\Rightarrow \\frac{4}{36} = \\frac{1}{9}$",
      },
    },
  ],
};

export default kb;
