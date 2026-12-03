import type { TopicSoruTipleri } from "./types";

// OLASILIKTA AKIL YÜRÜTME (9. sınıf · Veriden Olasılığa). Deneysel olasılığın
// teorik olasılığa yaklaşması, gözlemden tahmin ve çıkarımın sınırları.
// Arketipler MEB programındaki öğrenme çıktılarından ve okul sınavlarının
// alışılmış soru kalıplarından çıkarıldı (ÖSYM kataloğundan değil). Ordered
// easy→hard. Every örnek is hand-verified.
const kb: TopicSoruTipleri = {
  slug: "olasilik-akil-yurutme-9",
  durum: "taslak",
  tipler: [
    {
      id: "akil9-01-yaklasma",
      ad: "Hangi deneysel olasılık teorik değere daha yakın?",
      aciklama:
        "Aynı deneyin az ve çok tekrarlandığı iki sonuç verilir. Her biri için deneysel olasılık hesaplanır ve teorik değerle karşılaştırılır; deneme sayısı arttıkça deneysel olasılık teorik olasılığa yaklaşır.",
      yontem: [
        "Teorik olasılığı yaz.",
        "Her deney için gözlenme ⁄ deneme oranını hesapla.",
        "Her birinin teorik değere uzaklığını bul.",
        "Yakın olanı seç ve bunu deneme sayısıyla ilişkilendir.",
      ],
      celdiriciler: [
        { hata: "Tura sayısı daha az olduğu için 20 atışı daha yakın saymak", uretir: "20 atış (13 tura)" },
        { hata: "Oranları değil, tura sayısının yarıdan farkını karşılaştırmak (3 ve 12)", uretir: "20 atış" },
        { hata: "Çok denemede deneysel olasılığın tam $0{,}5$ olacağını söylemek", uretir: "2000 atışta tam 1000 tura gelir" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "Bir madenî para önce 20 kez atılıyor ve 13 tura geliyor; sonra 2000 kez atılıyor ve 1012 tura geliyor. Hangi deneyin deneysel olasılığı teorik değere daha yakındır?",
        cevap: "$\\frac{13}{20} = 0{,}65$ ve $\\frac{1012}{2000} = 0{,}506$. Teorik değer $0{,}5 \\Rightarrow$ 2000 atışlık deney daha yakındır",
      },
    },
    {
      id: "akil9-02-tahmin",
      ad: "Gözlenen orandan tahmin",
      aciklama:
        "Bir örnekte gözlenen sayılar verilir ve daha büyük bir grup için tahmin istenir. Gözlenen oran (deneysel olasılık) bulunur ve yeni sayıyla çarpılır; sonuç yaklaşık bir beklentidir.",
      yontem: [
        "Gözlenen oranı bul: gözlenen ⁄ incelenen.",
        "Oranı yeni grubun büyüklüğüyle çarp.",
        "Sonucu \"yaklaşık\" diye ver.",
      ],
      celdiriciler: [
        { hata: "Oranı $\\frac{12}{3000}$ alıp 400 ile çarpmak", uretir: "$1{,}6$" },
        { hata: "Yeni sayıyı gözlenen kusurlu sayısına bölmek ($\\frac{3000}{12}$)", uretir: "250" },
        { hata: "Oranı bulup yeni sayıyla çarpmamak", uretir: "$0{,}03$" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "Bir fabrikada incelenen 400 üründen 12'si kusurlu çıkmıştır. Aynı koşullarda üretilen 3000 üründen yaklaşık kaçının kusurlu olması beklenir?",
        cevap: "Kusur oranı $\\frac{12}{400} = 0{,}03 \\Rightarrow 0{,}03 \\cdot 3000 = 90 \\Rightarrow$ yaklaşık 90 ürün",
      },
    },
    {
      id: "akil9-03-torba-tahmini",
      ad: "Çekilişlerden torbanın içeriğini tahmin etme",
      aciklama:
        "İçeriği bilinmeyen bir torbadan geri koyarak çok sayıda çekiliş yapılır ve bir rengin kaç kez geldiği verilir. Deneysel olasılık, o rengin torbadaki oranına yakındır; toplam top sayısıyla çarpılarak tahmin yapılır.",
      yontem: [
        "Rengin deneysel olasılığını bul: gelme sayısı ⁄ çekiliş sayısı.",
        "Bu oranı torbadaki toplam top sayısıyla çarp.",
        "Sonucu \"yaklaşık\" diye ver; kesin sayı değildir.",
      ],
      celdiriciler: [
        { hata: "Gelme sayısını top sayısı sanmak", uretir: "70" },
        { hata: "Çekiliş sayısını top sayısına bölmek ($\\frac{200}{20}$)", uretir: "10" },
        { hata: "Kırmızı olmayanların oranını kullanmak ($0{,}65 \\cdot 20$)", uretir: "13" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "İçinde 20 top bulunan bir torbadan, çekilen top geri konularak 200 kez top çekiliyor ve 70 kez kırmızı geliyor. Torbada yaklaşık kaç kırmızı top olduğu tahmin edilir?",
        cevap: "Deneysel olasılık $\\frac{70}{200} = 0{,}35 \\Rightarrow 0{,}35 \\cdot 20 = 7 \\Rightarrow$ yaklaşık 7 kırmızı top",
      },
    },
    {
      id: "akil9-04-az-deneme",
      ad: "Az denemeyle varılan yargı",
      aciklama:
        "Birkaç denemelik bir gözlemden kesin bir sonuç çıkarılır ve bu çıkarımın güvenilir olup olmadığı sorulur. Az denemede deneysel olasılık şans eseri teorik değerden çok sapabilir; güvenilir yargı için çok deneme gerekir.",
      yontem: [
        "Deneme sayısına bak.",
        "Bu kadar az denemede aynı sonucun şans eseri çıkabileceğini düşün.",
        "Çıkarımın güvenilir olmadığını ve nedenini yaz.",
        "Ne yapılması gerektiğini belirt: deneme sayısını artırmak.",
      ],
      celdiriciler: [
        { hata: "Deneysel olasılığı kesin değer saymak", uretir: "Evet; tura olasılığı $\\frac{5}{6}$'dır" },
        { hata: "Sonuç teorik değerden farklı diye paranın hileli olduğuna karar vermek", uretir: "Evet; para hilelidir" },
        { hata: "Deneysel olasılığın hiçbir zaman işe yaramadığını söylemek", uretir: "Deneyle olasılık bulunamaz" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "Bir öğrenci bir parayı 6 kez atıyor, 5 kez tura geliyor ve \"Bu para hileli; tura gelme olasılığı $\\frac{5}{6}$'dır.\" diyor. Bu çıkarım güvenilir midir?",
        cevap: "Hayır. 6 deneme çok azdır; hilesiz bir parada da 6 atışta 5 tura gelebilir. Güvenilir bir yargı için çok daha fazla deneme gerekir",
      },
    },
    {
      id: "akil9-05-teorikle-karsilastirma",
      ad: "Çok denemede teorik değerden sapma",
      aciklama:
        "Çok sayıda denemeden elde edilen deneysel olasılık teorik değerle karşılaştırılır. Deneme sayısı büyükken fark hâlâ belirginse bu, sonuçların eş olasılıklı olmadığına (örneğin zarın hileli olabileceğine) işaret eder.",
      yontem: [
        "Deneysel olasılığı hesapla.",
        "Teorik olasılığı yaz.",
        "Deneme sayısının büyük olup olmadığına bak.",
        "Çok denemeye rağmen fark büyükse eş olasılık varsayımından şüphe et.",
      ],
      celdiriciler: [
        { hata: "Deneysel sonuç her zaman sapabilir deyip farkı önemsememek", uretir: "Zar hilesizdir; fark şans eseridir" },
        { hata: "600 atışta tam 100 kez 6 gelmediği için zarı kesin hileli saymak", uretir: "Tam 100 gelmeliydi" },
        { hata: "Deneysel olasılığı $\\frac{180}{100}$ diye hesaplamak", uretir: "$1{,}8$" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "Bir zar 600 kez atılıyor ve 180 kez 6 geliyor. Bu sonuç zarın hilesiz olduğu varsayımıyla uyumlu mudur?",
        cevap: "Deneysel olasılık $\\frac{180}{600} = 0{,}30$; teorik değer $\\frac{1}{6} \\approx 0{,}17$. Deneme sayısı çok olduğu hâlde fark büyüktür $\\Rightarrow$ zarın hileli olabileceğini düşündürür",
      },
    },
    {
      id: "akil9-06-onceki-sonuclar",
      ad: "Önceki sonuçlar sonraki atışı etkiler mi?",
      aciklama:
        "Bir para art arda birkaç kez aynı yüzü göstermiştir ve sıradaki atışın olasılığı sorulur. Her atış öncekilerden bağımsızdır; \"artık yazı gelme sırası\" diye bir şey yoktur. Deneysel olasılığın teorik değere yaklaşması, kısa vadede dengelenme anlamına gelmez.",
      yontem: [
        "Deneyin her tekrarının aynı koşullarda yapıldığını gör.",
        "Paranın önceki sonuçları \"hatırlamadığını\" düşün.",
        "Tek bir atışın teorik olasılığını yaz.",
      ],
      celdiriciler: [
        { hata: "Dengelenmesi gerektiğini düşünüp yazıyı daha olası saymak", uretir: "$\\frac{1}{2}$'den büyük" },
        { hata: "Seri sürer diye turayı daha olası saymak", uretir: "$\\frac{1}{2}$'den küçük" },
        { hata: "Altı atışın birlikte olasılığını yazmak", uretir: "$\\frac{1}{64}$" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "Hilesiz bir madenî para 5 kez atılıyor ve beşinde de tura geliyor. Altıncı atışta yazı gelme olasılığı kaçtır?",
        cevap: "Atışlar birbirini etkilemez $\\Rightarrow$ olasılık yine $\\frac{1}{2}$'dir",
      },
    },
    {
      id: "akil9-07-tahminin-sinirlari",
      ad: "Tahmin ne kadar güvenilir?",
      aciklama:
        "Gözlenen bir orandan tahmin yapılır ve tahminin neden kesin olmadığı sorulur. Tahminin güvenilirliği üç şeye bağlıdır: gözlem sayısı, örneğin bütünü temsil etmesi ve koşulların aynı kalması.",
      yontem: [
        "Gözlenen oranı bul ve tahmini hesapla.",
        "Gözlem sayısının ve yeni deneme sayısının büyüklüğüne bak.",
        "Koşulların gözlemdekiyle aynı olup olmadığını sorgula.",
        "Tahmini \"yaklaşık\" diye ver ve sınırını yaz.",
      ],
      celdiriciler: [
        { hata: "Tahmini kesin sonuç diye sunmak", uretir: "Tam 8 isabet olur" },
        { hata: "Koşul farkını görmeyip tahmini tümüyle güvenilir saymak", uretir: "8; antrenmandaki oran maçta da aynıdır" },
        { hata: "Oranı ters kurmak ($\\frac{200}{160}$)", uretir: "$12{,}5$" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      ornek: {
        soru: "Bir basketbolcu antrenmanlarda attığı 200 serbest atışın 160'ını isabet ettirmiştir. Bir maçta 10 serbest atış kullanırsa yaklaşık kaç isabet beklenir? Bu tahmin neden kesin değildir?",
        cevap: "Oran $\\frac{160}{200} = 0{,}8 \\Rightarrow$ yaklaşık 8 isabet. Kesin değildir: 10 atış azdır ve maç koşulları antrenmandan farklıdır",
      },
    },
  ],
};

export default kb;
