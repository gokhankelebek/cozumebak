import type { TopicSoruTipleri } from "./types";

// BÖLÜNEBİLME KURALLARI (10. sınıf · Sayılar). 2, 3, 4, 5, 8, 9, 10 ve 11 ile
// bölünebilme, bileşik bölenler (6, 12, 15, 45) ve kalan bulma. Arketipler MEB
// programındaki öğrenme çıktılarından ve okul sınavlarının alışılmış soru
// kalıplarından çıkarıldı (ÖSYM kataloğundan değil). Ordered easy→hard. Every
// örnek is hand-verified.
const kb: TopicSoruTipleri = {
  slug: "bolunebilme-kurallari-10",
  durum: "taslak",
  tipler: [
    {
      id: "bolunebilme10-01-kural-uygulama",
      ad: "Bir sayının hangi sayılara bölündüğünü belirleme",
      aciklama:
        "Bir sayı verilir ve bir listedeki sayılardan hangilerine tam bölündüğü sorulur. Her bölen için kendi kuralı uygulanır: 2, 5 ve 10 için birler basamağı; 4 için son iki, 8 için son üç basamak; 3 ve 9 için rakamlar toplamı.",
      yontem: [
        "Birler basamağına bak: 2, 5 ve 10'u kontrol et.",
        "Son iki basamağı 4'e, son üç basamağı 8'e böl.",
        "Rakamları topla: 3 ve 9'u kontrol et.",
        "Tam bölünenleri say.",
      ],
      celdiriciler: [
        { hata: "8 için son iki basamağa bakmak (40 bölünür)", uretir: "6" },
        { hata: "4 için rakamlar toplamına bakmak", uretir: "4" },
        { hata: "Rakamlar toplamını yalnız 3 için kullanıp 9'u saymamak", uretir: "4" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "2340 sayısı 2, 3, 4, 5, 8 ve 9 sayılarından kaç tanesine tam bölünür?",
        cevap: "Birler 0 $\\Rightarrow$ 2 ve 5 ✓. Son iki basamak 40 $\\Rightarrow$ 4 ✓. Son üç basamak 340, 8'e bölünmez $\\Rightarrow$ 8 ✗. Rakamlar toplamı 9 $\\Rightarrow$ 3 ve 9 ✓. Toplam 5 tanesine bölünür",
      },
    },
    {
      id: "bolunebilme10-02-rakam-toplami",
      ad: "3 ve 9 ile bölünebilmede bilinmeyen rakam",
      aciklama:
        "Bir basamağı harfle verilmiş sayı 3 ya da 9 ile tam bölünmektedir; harfin alabileceği değerler sorulur. Rakamlar toplamı bilinmeyenle yazılır ve 3'ün ya da 9'un katı olacak biçimde tamamlanır.",
      yontem: [
        "Bilinen rakamları topla.",
        "$\\text{Toplam} + a$ ifadesini yaz.",
        "$a$ bir rakam olduğundan 0 ile 9 arasındaki uygun değerleri bul.",
        "3 için genellikle üç ya da dört, 9 için bir ya da iki değer çıkar.",
      ],
      celdiriciler: [
        { hata: "Toplamı 9'a değil 10'a tamamlamak", uretir: "$a = 9$ gibi bölünmeyen bir sayı" },
        { hata: "$11 + a = 9$ yazıp negatif değer bulmak", uretir: "Çözüm yok sonucu" },
        { hata: "9 sorulurken 3'ün katlarını da almak", uretir: "$a = 1, 4, 7$" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "Üç basamaklı $4a7$ sayısı 9 ile tam bölündüğüne göre $a$ kaçtır?",
        cevap: "$4 + a + 7 = 11 + a$, 9'un katı olmalı $\\Rightarrow 11 + a = 18 \\Rightarrow a = 7$",
      },
    },
    {
      id: "bolunebilme10-03-son-basamaklar",
      ad: "4 ve 8 ile bölünebilmede bilinmeyen rakam",
      aciklama:
        "Bilinmeyen rakam son iki (ya da üç) basamağın içindedir. 4 için yalnız son iki basamağın oluşturduğu sayıya bakılır; bilinmeyen için 0'dan 9'a kadar değerler denenir.",
      yontem: [
        "Son iki basamağı yaz (8 için son üç).",
        "Bilinmeyene 0'dan 9'a kadar değer ver.",
        "4'e (ya da 8'e) bölünenleri işaretle.",
        "İstenen sayıyı, toplamı ya da en büyük değeri yaz.",
      ],
      celdiriciler: [
        { hata: "Rakamlar toplamına bakmak", uretir: "$16 + a$ üzerinden bulunan yanlış değerler" },
        { hata: "Yalnız çift rakamları denemek", uretir: "0" },
        { hata: "$a6$ yerine yalnız 6'ya bakıp 'bölünmez' demek", uretir: "0" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "Dört basamaklı $73a6$ sayısı 4 ile tam bölündüğüne göre $a$ kaç farklı değer alabilir?",
        cevap: "Son iki basamak $a6$: 16, 36, 56, 76, 96 sayıları 4'e bölünür $\\Rightarrow a \\in \\{1, 3, 5, 7, 9\\} \\Rightarrow$ 5 değer",
      },
    },
    {
      id: "bolunebilme10-04-on-bir",
      ad: "11 ile bölünebilme",
      aciklama:
        "Rakamlar birler basamağından başlanarak sırayla $+, -, +, -$ işaretleriyle toplanır. Sonuç 0 ya da 11'in katıysa sayı 11'e bölünür. Soru çoğu zaman bilinmeyen bir rakamı ister.",
      yontem: [
        "Birler basamağından başla ve işaretleri $+, -, +, -$ diye yaz.",
        "İşaretli toplamı bilinmeyenle ifade et.",
        "Toplamı 0'a (gerekirse $\\pm 11$'e) eşitle.",
        "Rakam olma koşulunu (0–9) kontrol et.",
      ],
      celdiriciler: [
        { hata: "Rakamları işaretsiz toplamak", uretir: "$10 + a = 11 \\Rightarrow a = 1$" },
        { hata: "Bir işareti yanlış almak", uretir: "$a = 4$ gibi bölünmeyen bir sayı" },
        { hata: "Toplamı yalnız 11'e eşitleyip 0'ı unutmak", uretir: "$a = 17 \\Rightarrow$ çözüm yok sonucu" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "Dört basamaklı $3a52$ sayısı 11 ile tam bölündüğüne göre $a$ kaçtır?",
        cevap: "Birlerden başlayarak: $2 - 5 + a - 3 = a - 6 = 0 \\Rightarrow a = 6$ ($3652 = 11 \\cdot 332$)",
      },
    },
    {
      id: "bolunebilme10-05-bilesik-bolen",
      ad: "Bileşik bölenler (6, 12, 15, 45)",
      aciklama:
        "Bölen asal değilse aralarında asal iki çarpana ayrılır ve iki kural birlikte uygulanır: $6 = 2 \\cdot 3$, $12 = 3 \\cdot 4$, $15 = 3 \\cdot 5$, $45 = 5 \\cdot 9$. Önce birler basamağını belirleyen kural, sonra rakamlar toplamı kuralı kullanılır.",
      yontem: [
        "Böleni aralarında asal iki çarpana ayır.",
        "Birler basamağını belirleyen kuralı uygula ve durumları ayır.",
        "Her durumda rakamlar toplamı kuralını uygula.",
        "Bütün uygun değerleri topla.",
      ],
      celdiriciler: [
        { hata: "Yalnız bir kuralı uygulamak (yalnız 9)", uretir: "Birler basamağı serbest kalan çok sayıda değer" },
        { hata: "$b = 5$ durumunu unutmak", uretir: "2" },
        { hata: "$45 = 3 \\cdot 15$ diye ayırmak (aralarında asal değil)", uretir: "9'a bölünmeyen değerleri de sayan büyük toplam" },
      ],
      zorluk: "Zor",
      sikCikar: true,
      ornek: {
        soru: "Dört basamaklı $4a3b$ sayısı 45 ile tam bölündüğüne göre $a$'nın alabileceği değerlerin toplamı kaçtır?",
        cevap: "5 için $b = 0$ ya da $b = 5$. $b = 0$: $7 + a = 9 \\Rightarrow a = 2$. $b = 5$: $12 + a = 18 \\Rightarrow a = 6$. Toplam $2 + 6 = 8$",
      },
    },
    {
      id: "bolunebilme10-06-kalan",
      ad: "Bölme yapmadan kalan bulma",
      aciklama:
        "Büyük bir sayının 3, 4, 5, 9 ya da 10 ile bölümünden kalan sorulur. 3 ve 9 için rakamlar toplamının, 4 için son iki basamağın, 5 ve 10 için birler basamağının kalanına bakılır.",
      yontem: [
        "Bölene göre hangi bilginin yeterli olduğunu belirle.",
        "9 ve 3 için rakamları topla.",
        "Toplam bölenden büyükse onu da bölüp kalanını al.",
        "4 için son iki basamağı, 5 için birler basamağını böl.",
      ],
      celdiriciler: [
        { hata: "Rakamlar toplamını kalan diye yazmak", uretir: "25" },
        { hata: "25'in 9'a bölümünü (2) kalan diye yazmak", uretir: "2" },
        { hata: "9'a göre kalan yerine 3'e göre kalanı bulmak", uretir: "1" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "52 738 sayısının 9 ile bölümünden kalan kaçtır?",
        cevap: "Rakamlar toplamı: $5 + 2 + 7 + 3 + 8 = 25 \\Rightarrow 25 = 9 \\cdot 2 + 7 \\Rightarrow$ kalan 7",
      },
    },
  ],
};

export default kb;
