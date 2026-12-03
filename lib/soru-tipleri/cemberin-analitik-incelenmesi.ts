import type { TopicSoruTipleri } from "./types";

// ÇEMBERİN ANALİTİK İNCELENMESİ (11. sınıf · Analitik Geometri). Standart
// denklem, merkez ve yarıçap okuma, merkez–nokta ve çap uçlarından denklem,
// eksene teğet çember, genel denklem ve kareye tamamlama, noktanın konumu.
// Arketipler MEB programındaki öğrenme çıktılarından ve okul sınavlarının
// alışılmış soru kalıplarından çıkarıldı (ÖSYM kataloğundan değil).
// Ordered easy→hard. Every örnek is hand-verified.
const kb: TopicSoruTipleri = {
  slug: "cemberin-analitik-incelenmesi",
  durum: "taslak",
  tipler: [
    {
      id: "cember11-01-denklem-yazma",
      ad: "Merkezi ve yarıçapı verilen çemberin denklemi",
      aciklama:
        "Merkez $M(a, b)$ ve yarıçap $r$ verilir; denklem istenir. $(x - a)^2 + (y - b)^2 = r^2$ biçiminde yazılır: parantezlerde merkezin işareti ters döner, sağ tarafa yarıçapın karesi yazılır.",
      yontem: [
        "$(x - a)^2 + (y - b)^2 = r^2$ kalıbını yaz.",
        "$a$ ve $b$'yi yerine koy; negatif koordinat parantezde artıya döner.",
        "Sağ tarafa $r$'yi değil $r^2$'yi yaz.",
      ],
      celdiriciler: [
        { hata: "Merkezin işaretlerini parantezde ters çevirmemek", uretir: "$(x + 2)^2 + (y - 3)^2 = 16$" },
        { hata: "Sağ tarafa yarıçapın kendisini yazmak", uretir: "$(x - 2)^2 + (y + 3)^2 = 4$" },
        { hata: "Sağ tarafa çapı ($2r$) yazmak", uretir: "$(x - 2)^2 + (y + 3)^2 = 8$" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "Merkezi $M(2, -3)$ ve yarıçapı 4 birim olan çemberin denklemini yazınız.",
        cevap: "$(x - 2)^2 + (y - (-3))^2 = 4^2 \\Rightarrow (x - 2)^2 + (y + 3)^2 = 16$",
      },
    },
    {
      id: "cember11-02-merkez-yaricap",
      ad: "Denklemden merkez ve yarıçapı okuma",
      aciklama:
        "Standart biçimde bir çember denklemi verilir; merkez ve yarıçap sorulur. Parantez içindeki sayıların işareti ters çevrilir, sağ taraftaki sayının karekökü alınır.",
      yontem: [
        "$(x + 4)$'ü $(x - (-4))$ olarak düşün: merkezin apsisi $-4$'tür.",
        "Aynı şekilde merkezin ordinatını oku.",
        "Sağ taraf $r^2$'dir; karekökünü al ve sadeleştir.",
      ],
      celdiriciler: [
        { hata: "Merkezi parantezdeki işaretlerle okumak", uretir: "$M(4, -1)$" },
        { hata: "Sağ taraftaki sayıyı yarıçap sanmak", uretir: "$r = 20$" },
        { hata: "Karekök almak yerine 2'ye bölmek", uretir: "$r = 10$" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "$(x + 4)^2 + (y - 1)^2 = 20$ çemberinin merkezini ve yarıçapını bulunuz.",
        cevap: "Merkez $M(-4, 1)$; $r^2 = 20 \\Rightarrow r = \\sqrt{20} = 2\\sqrt{5}$ birim",
      },
    },
    {
      id: "cember11-03-merkez-nokta",
      ad: "Merkezi ve üzerindeki bir noktası verilen çember",
      aciklama:
        "Merkez ile çemberin geçtiği bir nokta verilir. Yarıçap bu iki nokta arasındaki uzaklıktır; denklemde $r^2$ gerektiği için karekök almaya bile gerek yoktur.",
      yontem: [
        "Merkez ile nokta arasındaki yatay ve dikey farkları bul.",
        "$r^2 = (\\Delta x)^2 + (\\Delta y)^2$ hesapla.",
        "Merkezi parantezlere, $r^2$'yi sağ tarafa yaz.",
      ],
      celdiriciler: [
        { hata: "Sağ tarafa $r$'yi yazmak", uretir: "$(x - 1)^2 + (y - 2)^2 = 5$" },
        { hata: "Parantezlere merkez yerine verilen noktayı yazmak", uretir: "$(x - 4)^2 + (y - 6)^2 = 25$" },
        { hata: "Farkların karesini almadan toplamak ($3 + 4$)", uretir: "$(x - 1)^2 + (y - 2)^2 = 7$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "Merkezi $M(1, 2)$ olan ve $A(4, 6)$ noktasından geçen çemberin denklemini yazınız.",
        cevap: "$r^2 = (4 - 1)^2 + (6 - 2)^2 = 9 + 16 = 25 \\Rightarrow (x - 1)^2 + (y - 2)^2 = 25$",
      },
    },
    {
      id: "cember11-04-eksene-teget",
      ad: "Eksene teğet çember",
      aciklama:
        "Merkezi verilen çemberin $x$ ya da $y$ eksenine teğet olduğu söylenir. Yarıçap, merkezin o eksene uzaklığıdır: $x$ eksenine teğetse $r = |b|$, $y$ eksenine teğetse $r = |a|$.",
      yontem: [
        "Çemberin hangi eksene teğet olduğunu belirle.",
        "$x$ eksenine uzaklık ordinatın, $y$ eksenine uzaklık apsisin mutlak değeridir.",
        "Bu uzaklığı yarıçap al ve denklemi yaz.",
      ],
      celdiriciler: [
        { hata: "Ekseni karıştırıp $r = |a|$ almak", uretir: "$(x - 3)^2 + (y + 5)^2 = 9$" },
        { hata: "Yarıçapın karesini almamak", uretir: "$(x - 3)^2 + (y + 5)^2 = 5$" },
        { hata: "Merkezi teğet noktasına, $(3, 0)$'a taşımak", uretir: "$(x - 3)^2 + y^2 = 25$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "Merkezi $M(3, -5)$ olan ve $x$ eksenine teğet olan çemberin denklemini yazınız.",
        cevap: "$x$ eksenine uzaklık $|-5| = 5 \\Rightarrow r = 5 \\Rightarrow (x - 3)^2 + (y + 5)^2 = 25$",
      },
    },
    {
      id: "cember11-05-cap-uclari",
      ad: "Çapının uçları verilen çember",
      aciklama:
        "Çapın iki ucu verilir. Merkez bu iki noktanın orta noktasıdır; yarıçap ise çap uzunluğunun yarısı ya da merkezin uçlardan birine uzaklığıdır.",
      yontem: [
        "Orta nokta formülüyle merkezi bul.",
        "Merkezden uçlardan birine olan uzaklığın karesini ($r^2$) hesapla.",
        "Denklemi yaz.",
      ],
      celdiriciler: [
        { hata: "Çap uzunluğunu yarıçap almak", uretir: "$(x - 2)^2 + (y - 6)^2 = 100$" },
        { hata: "Uç noktalardan birini merkez almak", uretir: "$(x + 1)^2 + (y - 2)^2 = 100$" },
        { hata: "Orta noktada toplamak yerine çıkarmak", uretir: "merkez $(3, 4)$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "Çapının uçları $A(-1, 2)$ ve $B(5, 10)$ olan çemberin denklemini yazınız.",
        cevap: "Merkez $M(2, 6)$. $r^2 = (5 - 2)^2 + (10 - 6)^2 = 9 + 16 = 25 \\Rightarrow (x - 2)^2 + (y - 6)^2 = 25$",
      },
    },
    {
      id: "cember11-06-kareye-tamamlama",
      ad: "Genel denklemden merkez ve yarıçap",
      aciklama:
        "$x^2 + y^2 + Dx + Ey + F = 0$ biçiminde açılmış bir denklem verilir. $x$'li ve $y$'li terimler ayrı ayrı kareye tamamlanır; sola eklenen her sayı sağa da eklenir.",
      yontem: [
        "$x$'li terimleri ve $y$'li terimleri grupla, sabiti sağa at.",
        "$x$'in katsayısının yarısının karesini iki tarafa ekle.",
        "Aynısını $y$ için yap.",
        "Sol tarafı iki tam kare olarak yaz; merkezi ve yarıçapı oku.",
      ],
      celdiriciler: [
        { hata: "Eklenen sayıları sağ tarafa eklememek", uretir: "$r = \\sqrt{12} = 2\\sqrt{3}$" },
        { hata: "Merkezin işaretlerini ters okumak", uretir: "$M(-3, 2)$" },
        { hata: "Katsayıları yarıya bölmeden merkez almak", uretir: "$M(6, -4)$" },
      ],
      zorluk: "Zor",
      sikCikar: true,
      ornek: {
        soru: "$x^2 + y^2 - 6x + 4y - 12 = 0$ çemberinin merkezini ve yarıçapını bulunuz.",
        cevap: "$(x^2 - 6x + 9) + (y^2 + 4y + 4) = 12 + 9 + 4 \\Rightarrow (x - 3)^2 + (y + 2)^2 = 25 \\Rightarrow M(3, -2)$, $r = 5$",
      },
    },
    {
      id: "cember11-07-nokta-konumu",
      ad: "Noktanın çembere göre konumu",
      aciklama:
        "Bir nokta ile bir çember verilir; noktanın çemberin içinde mi, üzerinde mi, dışında mı olduğu sorulur. Nokta denklemin sol tarafında yerine konur ve sonuç $r^2$ ile karşılaştırılır.",
      yontem: [
        "Noktanın koordinatlarını denklemin sol tarafında yerine koy.",
        "Sonuç $r^2$'den küçükse nokta içeride, eşitse çember üzerinde, büyükse dışarıdadır.",
        "Karşılaştırmayı $r$ ile değil $r^2$ ile yap (ya da iki tarafın da karekökünü al).",
      ],
      celdiriciler: [
        { hata: "Uzaklığı ($\\sqrt{34} \\approx 5{,}8$) $r^2 = 25$ ile karşılaştırmak", uretir: "içinde" },
        { hata: "$(3 + 2)$'yi $(3 - 2)$ hesaplamak: $9 + 1 = 10$", uretir: "içinde" },
        { hata: "Büyük–küçük yorumunu ters yapmak", uretir: "içinde" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "$P(4, 3)$ noktası $(x - 1)^2 + (y + 2)^2 = 25$ çemberine göre nerededir?",
        cevap: "$(4 - 1)^2 + (3 + 2)^2 = 9 + 25 = 34$. $34 > 25$ olduğundan $P$ noktası çemberin dışındadır.",
      },
    },
  ],
};

export default kb;
