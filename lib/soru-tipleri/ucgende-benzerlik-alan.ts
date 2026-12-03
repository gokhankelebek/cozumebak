import type { TopicSoruTipleri } from "./types";

// Üçgende Benzerlik ve Alan (TYT · Temel Geometri). Teacher's catalogue of how
// ÖSYM asks this topic. Ordered easy→hard. Every örnek is hand-verified and the
// configurations are geometrically realizable; celdiriciler map each classic
// wrong answer to the exact mistake that produces it. Konunun bir numaralı
// tuzağı: çevre k ile, alan k² ile orantılıdır.
const kb: TopicSoruTipleri = {
  slug: "ucgende-benzerlik-alan",
  durum: "verified", // → "verified" after teacher sign-off
  tipler: [
    {
      id: "ucgende-benzerlik-01-tales-paralel",
      ad: "Paralel kesenle Tales (parça oranından uzunluk)",
      aciklama:
        "$\\triangle ABC$'de $[DE] \\parallel [BC]$ olacak biçimde $D \\in [AB]$, $E \\in [AC]$. Paralellik kenarları AYNI oranda böler: $\\frac{AD}{DB} = \\frac{AE}{EC}$. Konunun açılış sorusu.",
      yontem: [
        "Paralel doğruyu gör: $[DE] \\parallel [BC] \\Rightarrow$ kenarlar orantılı bölünür.",
        "Oranı parça-parça kur: $\\frac{AD}{DB} = \\frac{AE}{EC}$ (üst parçalar bir tarafta, alt parçalar diğer tarafta).",
        "İçler-dışlar çarpımı ile bilinmeyeni çek.",
        "Dikkat: parça/parça oranı ile parça/bütün ($\\frac{AD}{AB}$) oranını karıştırma.",
      ],
      celdiriciler: [
        { hata: "Oranı parça/bütün kurmak: $\\frac{AD}{AB} = \\frac{AE}{EC}$ yazmak", uretir: "$EC = 12$ (doğrusu 4)" },
        { hata: "Oranı ters çevirmek: $\\frac{DB}{AD} = \\frac{AE}{EC}$", uretir: "$EC = 16$" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "$\\triangle ABC$'de $D \\in [AB]$, $E \\in [AC]$ ve $[DE] \\parallel [BC]$. $AD=6$, $DB=3$, $AE=8$ birim ise $EC$ kaç birimdir?",
        cevap: "$\\frac{AD}{DB} = \\frac{AE}{EC} \\Rightarrow \\frac{6}{3} = \\frac{8}{EC} \\Rightarrow EC = 4$",
      },
    },
    {
      id: "ucgende-benzerlik-02-aa-kenar",
      ad: "AA benzerliği ile kenar bulma (DE'den BC'ye geçiş)",
      aciklama:
        "$[DE] \\parallel [BC]$ iken $\\triangle ADE \\sim \\triangle ABC$ olur (AA). Paralel kenarın kendisi sorulunca oran parça/parça DEĞİL, parça/bütün alınır: $\\frac{DE}{BC} = \\frac{AD}{AB}$. Tales sorusunun bir kademe üstü.",
      yontem: [
        "Paralellikten iki eş açı bul: $\\triangle ADE \\sim \\triangle ABC$ (AA benzerliği).",
        "Benzer üçgenlerde oran BÜTÜN kenarlar arasındadır: $\\frac{DE}{BC} = \\frac{AD}{AB} = \\frac{AE}{AC}$.",
        "$AB = AD + DB$ toplamını yazmayı unutma.",
        "Oranı kur, istenen kenarı çek.",
      ],
      celdiriciler: [
        { hata: "$\\frac{DE}{BC}$ oranını $\\frac{AD}{DB}$ (parça/parça) ile kurmak", uretir: "$DE = 18$ (doğrusu 6)" },
        { hata: "$AB$ yerine $DB$ kullanmak: $\\frac{DE}{BC} = \\frac{AD}{DB}$ karıştırması ile aynı kapıya çıkan eşleme hatası", uretir: "Şıklarda duran 18 veya $4{,}5$ gibi kaymış değerler" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "$\\triangle ABC$'de $D \\in [AB]$, $E \\in [AC]$ ve $[DE] \\parallel [BC]$. $AD=4$, $DB=2$, $BC=9$ birim ise $DE$ kaç birimdir?",
        cevap: "$\\triangle ADE \\sim \\triangle ABC \\Rightarrow \\frac{DE}{BC} = \\frac{AD}{AB} = \\frac{4}{6} \\Rightarrow DE = 9 \\cdot \\frac{2}{3} = 6$",
      },
    },
    {
      id: "ucgende-benzerlik-03-alan-orani-k2",
      ad: "Benzerlik oranı → alan oranı $k^2$ (çevre $k$, alan $k^2$ tuzağı)",
      aciklama:
        "Benzerlik oranı $k$ ise uzunluklar (kenar, çevre, yükseklik) $k$ ile, ALAN $k^2$ ile orantılıdır. Alanı $k$ ile çarpmak konunun bir numaralı hatasıdır; ÖSYM bu yanlışın ürettiği değeri hep şıklara koyar.",
      yontem: [
        "Benzerlik oranını yönüyle yaz: $k = \\frac{\\text{küçük}}{\\text{büyük}}$ (hangi üçgenden hangisine gittiğine dikkat).",
        "Uzunluk isteniyorsa $k$ ile, alan isteniyorsa $k^2$ ile çarp.",
        "Alan oranı: $\\frac{A_1}{A_2} = k^2$.",
        "Sağlama: büyük üçgenin alanı küçüğünkinden büyük çıkmalı.",
      ],
      celdiriciler: [
        { hata: "Alan oranını $k$ sanmak (kareyi almamak)", uretir: "45 yerine 30" },
        { hata: "Oranı ters yönde uygulamak (büyükten küçüğe $k^2$ ile bölmek yerine çarpmak)", uretir: "$20 \\cdot \\frac{4}{9} \\approx 8{,}9$ gibi küçülmüş değer" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "Benzer iki üçgenin benzerlik oranı (küçükten büyüğe) $\\frac{2}{3}$'tür. Küçük üçgenin alanı 20 birim kare ise büyük üçgenin alanı kaç birim karedir?",
        cevap: "Alan oranı $k^2 = \\frac{4}{9} \\Rightarrow A_{\\text{büyük}} = 20 \\cdot \\frac{9}{4} = 45$",
      },
    },
    {
      id: "ucgende-benzerlik-04-paralel-alan-bolme",
      ad: "Tabana paralel doğru ile alan bölme (üçgen + yamuk)",
      aciklama:
        "$[DE] \\parallel [BC]$ üçgeni tepede küçük bir üçgen ile altta bir yamuğa ayırır. Küçük üçgenin alanı $k^2$ ile bulunur; yamuk alanı FARKTAN gelir. İki tuzak üst üste: $k^2$ unutulur ya da yamuk yerine üçgen verilir.",
      yontem: [
        "$\\triangle ADE \\sim \\triangle ABC$ benzerliğini kur; $k = \\frac{AD}{AB}$.",
        "Küçük üçgenin alanı: $A(ADE) = k^2 \\cdot A(ABC)$.",
        "Yamuğun alanı fark ile: $A(DECB) = A(ABC) - A(ADE)$.",
        "Soruda üçgen mi yamuk mu istendiğini bir kez daha oku.",
      ],
      celdiriciler: [
        { hata: "Küçük üçgen alanını $k$ ile hesaplamak: $36 \\cdot \\frac{1}{2}$", uretir: "Yamuk 18 (doğrusu 27)" },
        { hata: "Yamuk yerine küçük üçgenin alanını işaretlemek", uretir: "9" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "$\\triangle ABC$'de $D \\in [AB]$, $E \\in [AC]$ ve $[DE] \\parallel [BC]$; $\\frac{AD}{AB} = \\frac{1}{2}$ ve $A(ABC) = 36$ birim karedir. $DECB$ yamuğunun alanı kaç birim karedir?",
        cevap: "$A(ADE) = \\left(\\frac{1}{2}\\right)^2 \\cdot 36 = 9 \\Rightarrow A(DECB) = 36-9 = 27$",
      },
    },
    {
      id: "ucgende-benzerlik-05-kenarortay-alan",
      ad: "Kenarortay ile alan bölme (altı eş parça)",
      aciklama:
        "Bir kenarortay üçgeni iki EŞİT alana böler; üç kenarortay ağırlık merkezinde kesişir ve üçgeni altı EŞ alana ayırır. $G$ merkezli parça-alan soruları bu iki cümleyle çözülür.",
      yontem: [
        "Tek kenarortay: iki eş alan (tabanlar eşit, yükseklik ortak).",
        "Üç kenarortay: altı eş parça; her biri $\\frac{A(ABC)}{6}$.",
        "İstenen bölgenin kaç parçadan oluştuğunu say (ör. $\\triangle AGB$ iki parçadır).",
        "Parça sayısı $\\times \\frac{A(ABC)}{6}$.",
      ],
      celdiriciler: [
        { hata: "$\\triangle AGB$'yi tek parça sanıp $\\frac{A}{6}$ vermek", uretir: "9 (doğrusu 18)" },
        { hata: "Kenarortayın alanı yalnız ikiye böldüğünü düşünüp $\\frac{A}{2}$ vermek", uretir: "27" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "$\\triangle ABC$'nin kenarortayları $G$ noktasında kesişiyor ve $A(ABC) = 54$ birim karedir. $A(AGB)$ kaç birim karedir?",
        cevap: "Kenarortaylar üçgeni 6 eş parçaya böler; $\\triangle AGB$ bunların ikisidir $\\Rightarrow 2 \\cdot \\frac{54}{6} = 18$",
      },
    },
    {
      id: "ucgende-benzerlik-06-ayni-yukseklik",
      ad: "Aynı yükseklikli üçgenlerde taban oranı = alan oranı",
      aciklama:
        "Tepe noktası ortak, tabanları aynı doğru üzerinde olan üçgenlerde yükseklik ortaktır; alanlar TABANLARLA orantılıdır (kare alınmaz — benzerlik yok, yükseklik ortaklığı var). ÖSYM'nin alan bölme sorularının motoru.",
      yontem: [
        "Tabanların aynı doğru üzerinde, tepenin ortak olduğunu doğrula $\\Rightarrow$ yükseklik ortak.",
        "Alan oranı $=$ taban oranı: $\\frac{A(ABD)}{A(ADC)} = \\frac{BD}{DC}$.",
        "Bütünle çalışırken payda taban TOPLAMI olur: $\\frac{A(ABD)}{A(ABC)} = \\frac{BD}{BC}$.",
        "Bu kural benzerlik değildir; $k^2$ almaya kalkma.",
      ],
      celdiriciler: [
        { hata: "$\\frac{BD}{DC} = \\frac{2}{4}$ oranını $\\frac{BD}{BC}$ sanmak", uretir: "12 (doğrusu 8)" },
        { hata: "Benzerlik var sanıp taban oranının karesini almak: $\\left(\\frac{1}{3}\\right)^2$", uretir: "$\\frac{24}{9} = \\frac{8}{3}$ gibi kesirli saçma değer" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      kombinasyon: ["dik-ucgen-pisagor"],
      ornek: {
        soru: "$\\triangle ABC$'de $D \\in [BC]$, $BD=2$, $DC=4$ birim ve $A(ABC)=24$ birim karedir. $A(ABD)$ kaç birim karedir?",
        cevap: "Yükseklik ortak $\\Rightarrow \\frac{A(ABD)}{A(ABC)} = \\frac{BD}{BC} = \\frac{2}{6} \\Rightarrow A(ABD) = 24 \\cdot \\frac{1}{3} = 8$",
      },
    },
    {
      id: "ucgende-benzerlik-08-katlama-benzerlik",
      ad: "Dik üçgeni kenara paralel katlama (benzerlikle uzunluk ve alan)",
      aciklama:
        "Dik üçgen biçimindeki kâğıt, dik kenarlardan birine paralel bir doğru parçası boyunca katlanır. Katlama çizgisi küçük bir benzer üçgen ayırır; katlanan köşe, katlama çizgisine uzaklığının iki katı kadar yer değiştirir. İki ayrı katlama bilgisinden üçgenin kenarları bulunur.",
      yontem: [
        "Köşe karşı köşenin üstüne geliyorsa katlama çizgisi o kenarın orta dikmesidir: çizginin uzunluğu paralel olduğu kenarın yarısıdır.",
        "İkinci katlamada çizginin uzunluğunu benzerlik oranına çevir ($\\frac{6}{8} = \\frac{3}{4}$): çizgi köşeden kenarın $\\frac{3}{4}$'ü kadar uzaktadır.",
        "Katlanan köşe çizginin öbür yanında aynı uzaklığa gider; kâğıdın dışına taşan parçayı bul.",
        "Taşan parça da benzer bir üçgendir: alanını yazıp bilinmeyen kenarı çöz.",
      ],
      celdiriciler: [
        { hata: "İlk katlamada çizgiyi kenarın yarısı değil kendisi saymak ($AB = 4$)", uretir: "Benzerlik oranı 1'den büyük, çözümsüz" },
        { hata: "Taşan üçgenin yüksekliğini katlama çizgisinin uzunluğu (6) almak", uretir: "32" },
        { hata: "Katlanan köşenin yer değiştirmesini iki kat almamak", uretir: "Taşan parça yok sanmak" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      ornek: {
        soru: "$B$ köşesi dik olan $ABC$ dik üçgeni biçimindeki bir kâğıt, $AB$ kenarına paralel 4 birim uzunluğundaki doğru parçası boyunca katlandığında $C$ köşesi $B$ köşesinin üstüne geliyor. Kâğıt açılıp $AB$ kenarına paralel 6 birim uzunluğundaki doğru parçası boyunca katlandığında, kâğıdın $AB$ doğrusunun öbür yanına taşan üçgensel bölgesinin alanı 12 birimkare oluyor. Buna göre $ABC$ üçgeninin alanı kaç birimkaredir?",
        cevap: "İlk katlama $BC$'nin orta dikmesidir $\\Rightarrow AB = 2 \\cdot 4 = 8$. İkinci çizgi $C$'den $\\frac{6}{8} = \\frac{3}{4} \\cdot |BC|$ uzaktadır; $C$, $B$'yi $\\frac{|BC|}{2}$ kadar geçer. Taşan üçgen katlanan üçgene benzer: oran $\\frac{\\frac{1}{2}}{\\frac{3}{4}} = \\frac{2}{3} \\Rightarrow$ yüksekliği 4. Alan: $\\frac{1}{2} \\cdot \\frac{|BC|}{2} \\cdot 4 = |BC| = 12$. $ABC$'nin alanı $\\frac{1}{2} \\cdot 8 \\cdot 12 = 48$",
      },
    },
    {
      id: "ucgende-benzerlik-07-alandan-cevreye",
      ad: "Alan oranından çevre/kenar bulma (karekök yönü)",
      aciklama:
        "Alanlar verilir, çevre ya da kenar istenir — $k^2$ tuzağının TERS yönü. Alan oranının KAREKÖKÜ alınmadan çevreye geçilemez.",
      yontem: [
        "Alan oranını yaz ve sadeleştir: $\\frac{A_1}{A_2} = \\frac{27}{48} = \\frac{9}{16}$.",
        "Benzerlik oranı karekökle gelir: $k = \\sqrt{\\frac{9}{16}} = \\frac{3}{4}$.",
        "Çevre (ve her uzunluk) $k$ ile orantılıdır: $\\text{Ç}_{\\text{büyük}} = \\text{Ç}_{\\text{küçük}} \\cdot (1/k \\text{ yönünde}) = 18 \\cdot \\frac{4}{3}$.",
        "Sağlama: büyük üçgenin çevresi büyük çıkmalı.",
      ],
      celdiriciler: [
        { hata: "Çevreyi alan oranıyla çarpmak (karekök almamak)", uretir: "$18 \\cdot \\frac{16}{9} = 32$ (doğrusu 24)" },
        { hata: "$k = \\frac{3}{4}$'ü ters yönde uygulamak: $18 \\cdot \\frac{3}{4}$", uretir: "$13{,}5$ — küçülmüş çevre" },
      ],
      zorluk: "Zor",
      sikCikar: true,
      ornek: {
        soru: "Benzer iki üçgenin alanları sırasıyla 27 ve 48 birim karedir. Küçük üçgenin çevresi 18 birim ise büyük üçgenin çevresi kaç birimdir?",
        cevap: "$A$ oranı $\\frac{27}{48} = \\frac{9}{16} \\Rightarrow k = \\frac{3}{4} \\Rightarrow \\text{Ç}_{\\text{büyük}} = 18 \\cdot \\frac{4}{3} = 24$",
      },
    },
  ],
};

export default kb;
