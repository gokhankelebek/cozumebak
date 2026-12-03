import type { TopicSoruTipleri } from "./types";

// ÜÇGENDE AÇILAR (9. sınıf · Geometrik Şekiller). İç açılar toplamı, dış açı
// bağıntısı, dış açılar toplamı, ikizkenar üçgen ve iç açıortayların
// oluşturduğu açı. Sayfada şekil yok; her örnek üçgeni sözle tam tarif eder.
// Arketipler MEB programındaki öğrenme çıktılarından ve okul sınavlarının
// alışılmış soru kalıplarından çıkarıldı (ÖSYM kataloğundan değil). Ordered
// easy→hard. Every örnek is hand-verified.
const kb: TopicSoruTipleri = {
  slug: "ucgende-acilar",
  durum: "taslak",
  tipler: [
    {
      id: "aci9-01-ic-acilar-toplami",
      ad: "İki açısı verilen üçgende üçüncü açı",
      aciklama:
        "Üçgenin iki iç açısı verilir, üçüncüsü istenir. İç açıların toplamı $180^\\circ$'dir; verilenlerin toplamı $180^\\circ$'den çıkarılır.",
      yontem: [
        "Verilen iki açıyı topla.",
        "Toplamı $180^\\circ$'den çıkar.",
        "Üç açının toplamının $180^\\circ$ ettiğini kontrol et.",
      ],
      celdiriciler: [
        { hata: "İç açılar toplamını $360^\\circ$ almak", uretir: "$235^\\circ$" },
        { hata: "İki açının toplamını cevap diye yazmak", uretir: "$125^\\circ$" },
        { hata: "Verilen açılardan birini $180^\\circ$'den çıkarmak ($180^\\circ - 77^\\circ$)", uretir: "$103^\\circ$" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "Bir üçgenin iki iç açısının ölçüleri $48^\\circ$ ve $77^\\circ$'dir. Üçüncü iç açının ölçüsü kaç derecedir?",
        cevap: "$180^\\circ - (48^\\circ + 77^\\circ) = 180^\\circ - 125^\\circ = 55^\\circ$",
      },
    },
    {
      id: "aci9-02-x-li-acilar",
      ad: "Açıları $x$ cinsinden verilen üçgen",
      aciklama:
        "Üç iç açı $x$'e bağlı ifadelerle ya da bir oranla verilir; $x$ ya da açılardan biri istenir. Üç ifadenin toplamı $180^\\circ$'ye eşitlenir.",
      yontem: [
        "Üç ifadeyi topla ve $180^\\circ$'ye eşitle.",
        "$x$'i bul.",
        "Sorulan açı için $x$'i ilgili ifadede yerine yaz.",
        "$x$'i sormuyorsa $x$'i cevap diye bırakma.",
      ],
      celdiriciler: [
        { hata: "$x$'i bulup açıyı hesaplamadan bırakmak", uretir: "$30^\\circ$" },
        { hata: "Toplamı $360^\\circ$'ye eşitlemek ($x = 60^\\circ$)", uretir: "$170^\\circ$" },
        { hata: "En büyük açı için sabiti katmadan $3x$ almak", uretir: "$90^\\circ$" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "Bir üçgenin iç açılarının ölçüleri $x + 10^\\circ$, $2x$ ve $3x - 10^\\circ$'dir. En büyük iç açı kaç derecedir?",
        cevap: "$6x = 180^\\circ \\Rightarrow x = 30^\\circ$. Açılar $40^\\circ$, $60^\\circ$ ve $80^\\circ \\Rightarrow$ en büyük açı $80^\\circ$",
      },
    },
    {
      id: "aci9-03-dis-aci",
      ad: "Dış açı bağıntısı",
      aciklama:
        "İki iç açı verilir ve üçüncü köşedeki dış açı sorulur (ya da dış açı verilip bir iç açı istenir). Bir köşedeki dış açı, kendisine komşu olmayan iki iç açının toplamına eşittir; komşu iç açıyla toplamı $180^\\circ$'dir.",
      yontem: [
        "Dış açının hangi köşede olduğunu belirle.",
        "O köşeye komşu olmayan iki iç açıyı topla.",
        "İstersen komşu iç açıyı bulup $180^\\circ$'den çıkararak doğrula.",
      ],
      celdiriciler: [
        { hata: "Dış açı yerine o köşedeki iç açıyı yazmak", uretir: "$60^\\circ$" },
        { hata: "Verilen açılardan birinin bütünleyenini almak ($180^\\circ - 52^\\circ$)", uretir: "$128^\\circ$" },
        { hata: "Dış açıyı $360^\\circ$'den çıkararak bulmak ($360^\\circ - 120^\\circ$)", uretir: "$240^\\circ$" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "$ABC$ üçgeninde $A$ açısı $52^\\circ$, $B$ açısı $68^\\circ$'dir. $C$ köşesindeki dış açının ölçüsü kaç derecedir?",
        cevap: "$C$'deki dış açı, komşu olmayan iki iç açının toplamıdır: $52^\\circ + 68^\\circ = 120^\\circ$",
      },
    },
    {
      id: "aci9-04-ikizkenar",
      ad: "İkizkenar üçgende açılar",
      aciklama:
        "İkizkenar üçgenin tepe açısı ile taban açıları arasında bir bağ verilir ve açılar sorulur. Eşit kenarların karşısındaki iki taban açısı eşittir; tepe açısı eşit kenarların arasındaki açıdır.",
      yontem: [
        "Taban açılarının her birine $x$ de.",
        "Tepe açısını verilen bağa göre $x$ cinsinden yaz.",
        "Üç açıyı toplayıp $180^\\circ$'ye eşitle.",
        "Hangi açının tepe, hangilerinin taban açısı olduğunu karıştırma.",
      ],
      celdiriciler: [
        { hata: "Bağı ters kurmak: taban açısını tepe açısının 2 katı almak", uretir: "$36^\\circ, 72^\\circ, 72^\\circ$" },
        { hata: "Üçgeni eşkenar saymak", uretir: "$60^\\circ, 60^\\circ, 60^\\circ$" },
        { hata: "Yalnız bir taban açısı sayıp $x + 2x = 180^\\circ$ yazmak", uretir: "$60^\\circ$ ve $120^\\circ$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "Bir ikizkenar üçgende tepe açısının ölçüsü, bir taban açısının ölçüsünün 2 katıdır. Bu üçgenin açılarını bulunuz.",
        cevap: "Taban açıları $x$, tepe açısı $2x$: $x + x + 2x = 180^\\circ \\Rightarrow x = 45^\\circ \\Rightarrow$ açılar $45^\\circ$, $45^\\circ$ ve $90^\\circ$",
      },
    },
    {
      id: "aci9-05-dis-acilar-toplami",
      ad: "Dış açılar toplamı",
      aciklama:
        "Üç dış açı bir oranla ya da ikisi sayı olarak verilir. Her köşeden bir dış açı alındığında toplam $360^\\circ$'dir. İç açı istenirse dış açı $180^\\circ$'den çıkarılır.",
      yontem: [
        "Dış açıları oran sabitiyle yaz: $3k, 4k, 5k$.",
        "Toplamı $360^\\circ$'ye eşitle ve $k$'yi bul.",
        "Dış açıları hesapla.",
        "İç açı için her dış açıyı $180^\\circ$'den çıkar; büyük dış açının komşusu küçük iç açıdır.",
      ],
      celdiriciler: [
        { hata: "Dış açılar toplamını $180^\\circ$ almak ($k = 15^\\circ$)", uretir: "$105^\\circ$" },
        { hata: "En küçük dış açının komşusunu en küçük iç açı sanmak", uretir: "$90^\\circ$" },
        { hata: "$3k, 4k, 5k$'yi iç açı sayıp toplamı $180^\\circ$ almak", uretir: "$45^\\circ$" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "Bir üçgenin dış açılarının ölçüleri 3, 4 ve 5 ile orantılıdır. Bu üçgenin en küçük iç açısı kaç derecedir?",
        cevap: "$12k = 360^\\circ \\Rightarrow k = 30^\\circ$. Dış açılar $90^\\circ$, $120^\\circ$, $150^\\circ$; iç açılar $90^\\circ$, $60^\\circ$, $30^\\circ \\Rightarrow$ en küçük iç açı $30^\\circ$",
      },
    },
    {
      id: "aci9-06-aciortaylar",
      ad: "İki iç açıortayın oluşturduğu açı",
      aciklama:
        "$ABC$ üçgeninde $B$ ve $C$ açılarının açıortayları bir $I$ noktasında kesişir; $A$ açısı verilir ve $BIC$ açısı sorulur. $B$ ile $C$'nin yarılarının toplamı $\\frac{180^\\circ - A}{2}$ olduğundan $BIC$ açısı $90^\\circ + \\frac{A}{2}$ çıkar.",
      yontem: [
        "$B + C$ toplamını bul: $180^\\circ - A$.",
        "Açıortaylar bu açıları yarıya böler: yarıların toplamı $\\frac{180^\\circ - A}{2}$.",
        "$BIC$ üçgeninde kalan açı: $180^\\circ - (\\text{yarıların toplamı})$.",
        "Kısa yol: $BIC = 90^\\circ + \\frac{A}{2}$.",
      ],
      celdiriciler: [
        { hata: "Yarıya bölmeyi unutup $180^\\circ - A$ yazmak", uretir: "$110^\\circ$" },
        { hata: "Yalnız yarıların toplamını yazmak", uretir: "$55^\\circ$" },
        { hata: "$A$'yı yarıya bölmeden $90^\\circ + A$ hesaplamak", uretir: "$160^\\circ$" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "$ABC$ üçgeninde $A$ açısı $70^\\circ$'dir. $B$ ve $C$ açılarının açıortayları $I$ noktasında kesiştiğine göre $BIC$ açısı kaç derecedir?",
        cevap: "$B + C = 110^\\circ$, yarılarının toplamı $55^\\circ \\Rightarrow BIC = 180^\\circ - 55^\\circ = 125^\\circ$ ($90^\\circ + \\frac{70^\\circ}{2}$)",
      },
    },
    {
      id: "aci9-07-ikizkenar-iki-durum",
      ad: "Bir açısı verilen ikizkenar üçgende iki durum",
      aciklama:
        "İkizkenar üçgenin yalnız bir açısı verilir ve bu açının tepe açısı mı taban açısı mı olduğu söylenmez. İki durum ayrı ayrı incelenir; verilen açı $90^\\circ$'den küçükse iki farklı üçgen çıkar.",
      yontem: [
        "Birinci durum: verilen açı tepe açısıdır; taban açıları $\\frac{180^\\circ - \\text{açı}}{2}$ olur.",
        "İkinci durum: verilen açı taban açısıdır; diğer taban açısı ona eşit, tepe açısı $180^\\circ - 2 \\cdot \\text{açı}$ olur.",
        "İki durumda da açıların pozitif olduğunu kontrol et.",
        "Geçerli bütün durumları yaz.",
      ],
      celdiriciler: [
        { hata: "Verilen açıyı yalnız tepe açısı saymak", uretir: "Yalnız $70^\\circ$ ve $70^\\circ$" },
        { hata: "Verilen açıyı yalnız taban açısı saymak", uretir: "Yalnız $40^\\circ$ ve $100^\\circ$" },
        { hata: "Tepe açısı durumunda 2'ye bölmeyi unutmak", uretir: "$140^\\circ$ ve $140^\\circ$" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      ornek: {
        soru: "Bir ikizkenar üçgenin iç açılarından biri $40^\\circ$'dir. Diğer iki açı kaçar derece olabilir?",
        cevap: "$40^\\circ$ tepe açısıysa diğerleri $70^\\circ$ ve $70^\\circ$; $40^\\circ$ taban açısıysa diğerleri $40^\\circ$ ve $100^\\circ$ olur",
      },
    },
  ],
};

export default kb;
