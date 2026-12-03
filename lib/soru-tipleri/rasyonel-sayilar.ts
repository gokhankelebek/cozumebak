import type { TopicSoruTipleri } from "./types";

// Rasyonel Sayılar (TYT · Sayılar). Kesir dört işlemi, basit kesir tanımı,
// devirli ondalıklar, sıralama ve merdiven kesir; TYT'nin işlem hızını ölçtüğü zemin konu.
// Ordered easy→hard. Every örnek is hand-verified; celdiriciler map each
// classic wrong answer to the exact mistake that produces it.
const kb: TopicSoruTipleri = {
  slug: "rasyonel-sayilar",
  durum: "verified", // → "verified" after teacher sign-off
  tipler: [
    {
      id: "rasyonel-01-dort-islem",
      ad: "Kesirlerde karışık dört işlem",
      aciklama:
        "Toplama–çıkarma–çarpma–bölme aynı ifadede. Kurallar basit ama tuzaklar nettir: toplamada ortak payda, bölmede ikinci kesri ters çevirme, işlem önceliği. Sonuç en sade biçimde istenir.",
      yontem: [
        "İşlem önceliği: önce parantez, sonra çarpma–bölme, en son toplama–çıkarma.",
        "Toplama/çıkarmada paydaları EKOK ile eşitle, payları işle.",
        "Bölmede ikinci kesri ters çevirip çarp; çarpmadan ÖNCE çapraz sadeleştir.",
        "Sonucu en sade kesir olarak yaz.",
      ],
      celdiriciler: [
        { hata: "Payları ve paydaları ayrı ayrı toplamak ($\\frac{2}{3} + \\frac{1}{6} = \\frac{3}{9}$ gibi)", uretir: "Ortak paydasız, gerçek değerden küçük kesir" },
        { hata: "Bölmede ters çevirmeden pay⁄pay, payda⁄payda bölmek", uretir: "Doğru cevabın tersi ya da ilgisiz kesir" },
        { hata: "İşlem önceliğini atlayıp soldan sağa gitmek", uretir: "Toplamayı bölmeden önce yapan yanlış değer" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "$\\left(\\frac{2}{3} + \\frac{1}{6}\\right) \\div \\frac{5}{4}$ işleminin sonucu kaçtır?",
        cevap: "$\\frac{2}{3} + \\frac{1}{6} = \\frac{4}{6} + \\frac{1}{6} = \\frac{5}{6}$; $\\frac{5}{6} \\div \\frac{5}{4} = \\frac{5}{6} \\cdot \\frac{4}{5} = \\frac{4}{6} = \\frac{2}{3}$",
      },
    },
    {
      id: "rasyonel-02-tanimsizlik",
      ad: "Payda sıfır olamaz (tanımsızlık koşulu)",
      aciklama:
        "$\\frac{a}{b}$ ifadesinde $b = 0$ tanımsızdır; $\\frac{0}{b} = 0$ ise geçerlidir. Kesrin tanımsız olduğu, sıfır olduğu ya da tanımlı olduğu $x$ değerleri sorulur. Kısa ama her düzeyde tuzağa açık soru.",
      yontem: [
        "Tanımsızlık için PAYDAYI sıfıra eşitle, $x$'i çöz.",
        "Kesrin sıfır olması için PAYI sıfıra eşitle; aynı $x$ paydayı da sıfırlıyorsa o değer geçersizdir.",
        "'Tanımlı olduğu değerler' istenirse paydayı sıfırlayan değerleri kümeden çıkar.",
      ],
      celdiriciler: [
        { hata: "Tanımsızlık için payı sıfırlamak (payda yerine)", uretir: "Kesri 0 yapan $x$'i tanımsızlık diye vermek" },
        { hata: "$\\frac{0}{b}$'yi de tanımsız sanmak", uretir: "Sıfır değerini eleyip eksik çözüm kümesi" },
        { hata: "Hem payı hem paydayı sıfırlayan $x$'i 'kesir sıfırdır' saymak", uretir: "$\\frac{0}{0}$ belirsizliğini gözden kaçıran fazladan değer" },
      ],
      zorluk: "Kolay",
      sikCikar: false,
      ornek: {
        soru: "$\\frac{x + 3}{2x - 8}$ kesri $x$'in hangi değeri için tanımsızdır?",
        cevap: "Payda 0 olamaz: $2x - 8 = 0 \\Rightarrow x = 4$",
      },
    },
    {
      id: "rasyonel-08-basit-kesir-karsilastirma",
      ad: "Verilen kesirden büyük basit kesir (iki koşullu seçim)",
      aciklama:
        "Şıklardan, verilen bir kesirden büyük (ya da küçük) olan basit kesir istenir. İki koşul birlikte aranır: basit kesirde pay paydadan küçüktür, yani değer 1'den küçüktür; karşılaştırma için de paydalar eşitlenir. İşlem yükü azdır, soru tanımı ve dikkatli okumayı ölçer.",
      yontem: [
        "Önce tanımla ele: payı paydasına eşit ya da paydasından büyük olan şıklar bileşik kesirdir, basit değildir.",
        "Verilen kesri ve kalan şıkları ortak paydaya getir.",
        "Payları karşılaştır; verilen kesirden büyük olanı seç.",
        "Kısa yol: aranan sayı verilen kesir ile 1 arasındadır.",
      ],
      celdiriciler: [
        { hata: "Yalnızca 'büyük' koşulunu okuyup bileşik kesri seçmek", uretir: "$\\frac{9}{8}$" },
        { hata: "Payı paydasına eşit kesri basit kesir saymak", uretir: "$\\frac{8}{8}$" },
        { hata: "Payda eşitlemeden, payı ve paydası büyük olanı büyük sanmak", uretir: "$\\frac{5}{8}$" },
        { hata: "Farklı paydalı kesirleri göz kararı karşılaştırmak", uretir: "$\\frac{2}{3}$" },
      ],
      zorluk: "Kolay",
      sikCikar: false,
      ornek: {
        soru: "Aşağıdakilerden hangisi $\\frac{3}{4}$ sayısından büyük, basit bir kesirdir? A) $\\frac{2}{3}$  B) $\\frac{5}{8}$  C) $\\frac{7}{8}$  D) $\\frac{8}{8}$  E) $\\frac{9}{8}$",
        cevap: "$\\frac{8}{8}$ ve $\\frac{9}{8}$ bileşik kesirdir, elenir. $\\frac{3}{4} = \\frac{6}{8}$; $\\frac{5}{8} < \\frac{6}{8}$ ve $\\frac{2}{3} < \\frac{3}{4}$ ($\\frac{8}{12} < \\frac{9}{12}$). $\\frac{6}{8} < \\frac{7}{8} < 1 \\Rightarrow$ cevap C) $\\frac{7}{8}$",
      },
    },
    {
      id: "rasyonel-09-ondalik-esitleme",
      ad: "Ondalık uzunlukları eşitleme (kesilen parçaların toplamı)",
      aciklama:
        "Ondalık gösterimle verilen birkaç uzunluk, en kısasına eşitlenecek biçimde kısaltılır ve kesilen parçaların toplamı istenir. İşlem ondalık çıkarma ve toplamadır; asıl karar hangi uzunluğa eşitleneceğidir: yalnızca kesme yapılabildiği için hedef en kısa olandır.",
      yontem: [
        "En kısa uzunluğu bul; ona dokunulmaz, diğerleri ona iner.",
        "Her uzunluktan en kısayı çıkar (virgülleri alt alta getir).",
        "Farkları topla.",
        "Kısa yol: tüm uzunlukların toplamından, en kısanın adet katını çıkar.",
      ],
      celdiriciler: [
        { hata: "En uzuna eşitlemek (kesmek yerine eklemek gibi düşünmek)", uretir: "$4{,}8$" },
        { hata: "Ondalık toplamada eldeyi fazladan eklemek", uretir: "$6{,}6$" },
        { hata: "Farklardan birini unutmak (iki parça toplamak)", uretir: "$3{,}7$" },
      ],
      zorluk: "Kolay",
      sikCikar: false,
      ornek: {
        soru: "Bir marangoz dört çıtanın boyunu 24,6 cm, 23,5 cm, 26,1 cm ve 25,4 cm olarak ölçüyor. Boyları eşitlemek için üç çıtadan birer parça kesip atıyor. Kesilen parçaların uzunlukları toplamı kaç cm'dir? A) $3{,}7$  B) $4{,}8$  C) $5{,}6$  D) $6{,}6$  E) $7{,}6$",
        cevap: "En kısa 23,5 cm. Farklar: $24{,}6 - 23{,}5 = 1{,}1$; $26{,}1 - 23{,}5 = 2{,}6$; $25{,}4 - 23{,}5 = 1{,}9$. Toplam $1{,}1 + 2{,}6 + 1{,}9 = 5{,}6 \\Rightarrow$ cevap C (kontrol: $99{,}6 - 4 \\cdot 23{,}5 = 5{,}6$)",
      },
    },
    {
      id: "rasyonel-03-devirli-ondalik",
      ad: "Ondalık ↔ kesir çevirme (devirli ondalık dahil)",
      aciklama:
        "$0{,}75$ gibi sonlu ondalıkların ve $0{,}2333\\ldots$ (3 devirli) gibi devirli ondalıkların en sade kesre çevrilmesi. Kural: pay = (tüm sayı) $-$ (devretmeyen kısım); payda = devreden basamak kadar 9, devretmeyen basamak kadar 0.",
      yontem: [
        "Sonlu ondalık: virgülden sonraki basamak sayısı kadar 10'un kuvvetine böl, sadeleştir ($0{,}75 = \\frac{75}{100} = \\frac{3}{4}$).",
        "Devirli: pay = tüm rakamlar $-$ devretmeyen kısım; payda = $9\\ldots 90\\ldots 0$ (9'lar devreden, 0'lar devretmeyen basamak sayısınca).",
        "Özel hâl: $0{,}aaa\\ldots = \\frac{a}{9}$; $0{,}ababab\\ldots$ (iki basamak devirli) $= \\frac{ab}{99}$.",
        "Sonucu mutlaka sadeleştir.",
      ],
      celdiriciler: [
        { hata: "Devretmeyen kısmı paydan çıkarmayı unutmak", uretir: "$0{,}2333\\ldots$ için $\\frac{23}{90}$ (doğrusu $\\frac{21}{90} = \\frac{7}{30}$)" },
        { hata: "9 ve 0 sayılarını ters yazmak (devreden kadar 0, devretmeyen kadar 9)", uretir: "Payda 90 yerine 09 mantığında bozuk kesir" },
        { hata: "Sadeleştirmeden bırakmak", uretir: "Şıklarda olmayan $\\frac{21}{90}$ gibi sadeleşmemiş değer" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "$0{,}2333\\ldots$ (3 rakamı devirli) sayısının en sade kesir biçimi nedir?",
        cevap: "Pay $= 23 - 2 = 21$, payda $= 90 \\Rightarrow \\frac{21}{90} = \\frac{7}{30}$",
      },
    },
    {
      id: "rasyonel-04-tam-sayili-bilesik",
      ad: "Tam sayılı kesir ↔ bileşik kesir (işlemli dönüşüm)",
      aciklama:
        "Tam sayılı kesirlerle toplama–çıkarma yapılır, sonuç yine tam sayılı istenir. Dönüşüm yönü iki taraflı: $a\\frac{b}{c} = \\frac{a \\cdot c + b}{c}$ ve bileşikten tam sayılıya bölme özdeşliğiyle dönülür.",
      yontem: [
        "Önce tüm tam sayılı kesirleri bileşiğe çevir: $a\\frac{b}{c} = \\frac{a \\cdot c + b}{c}$.",
        "İşlemi bileşik kesirlerle yap (ortak payda).",
        "Sonucu tam sayılıya döndür: payı paydaya böl, bölüm tam kısım, kalan yeni pay.",
        "Çıkarmada küçükten büyük çıkmıyorsa işaret takibini dikkatli yap.",
      ],
      celdiriciler: [
        { hata: "$a\\frac{b}{c}$'yi $a \\cdot \\frac{b}{c}$ diye çarpım sanmak", uretir: "$3\\frac{1}{4}$ için $\\frac{3}{4}$ — tam kısmı yutan değer" },
        { hata: "Dönüşümde $a \\cdot c + b$ yerine $a + b \\cdot c$ yazmak", uretir: "Pay yanlış kurulmuş bileşik kesir" },
        { hata: "Tam kısımları ve kesir kısımlarını ayrı çıkarırken borç almayı unutmak", uretir: "Kesir kısmı negatif kalan bozuk sonuç" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "$3\\frac{1}{4} - 1\\frac{5}{6}$ işleminin sonucu kaçtır?",
        cevap: "$\\frac{13}{4} - \\frac{11}{6} = \\frac{39}{12} - \\frac{22}{12} = \\frac{17}{12} = 1\\frac{5}{12}$",
      },
    },
    {
      id: "rasyonel-05-siralama",
      ad: "Kesir sıralama (payda eşitleme / 1'e yakınlık)",
      aciklama:
        "Üç kesrin küçükten büyüğe sıralanması. Yollar: ortak payda, çapraz çarpım, payları 1 eksik kesirlerde 1'e yakınlık (1'den uzaklığı küçük olan büyüktür). Negatif kesir girince sıra ters döner.",
      yontem: [
        "Paydalar küçükse EKOK ile ortak paydaya getir, payları karşılaştır.",
        "Pay ve payda farkı sabitse ($\\frac{7}{8}$, $\\frac{8}{9}$ gibi) 1'e yakınlığı kullan: $1 - \\text{kesir}$ küçük olan büyüktür.",
        "İkili karşılaştırmada çapraz çarpım en hızlısıdır: $a \\cdot d$ ile $b \\cdot c$'yi kıyasla.",
        "Negatif kesirlerde mutlak değerce büyük olan daha KÜÇÜKTÜR.",
      ],
      celdiriciler: [
        { hata: "Yalnız paylara ya da yalnız paydalara bakmak", uretir: "Paydalar farklıyken büyük paylıyı büyük sanan ters sıra" },
        { hata: "1'e yakınlıkta uzaklığı büyük olanı büyük sanmak", uretir: "Tam ters sıralama ($\\frac{5}{6} > \\frac{7}{8}$ demek)" },
        { hata: "Negatiflerde pozitif kuralını aynen uygulamak", uretir: "$-\\frac{2}{3} < -\\frac{3}{4}$ gibi işareti hesaba katmayan sıra" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "$a = \\frac{7}{8}$, $b = \\frac{8}{9}$, $c = \\frac{5}{6}$ sayılarını küçükten büyüğe sıralayınız.",
        cevap: "1'den uzaklıklar: $\\frac{1}{8}$, $\\frac{1}{9}$, $\\frac{1}{6}$; en uzak $\\frac{5}{6}$, en yakın $\\frac{8}{9} \\Rightarrow c < a < b$",
      },
    },
    {
      id: "rasyonel-06-arada-kesir",
      ad: "İki kesir arasında kesir bulma",
      aciklama:
        "İki kesir arasındaki belirli paydalı kesirler ($\\frac{a}{b} < \\frac{k}{n} < \\frac{c}{d}$) veya araya sıkışan tam sayı istenir; 'kaç tane $k$ vardır' biçiminde gelir. Sınırların dahil olup olmadığı tuzağın kendisidir.",
      yontem: [
        "Üç kesri de ortak paydaya getir (aranan kesrin paydası genellikle EKOK'tur).",
        "Eşitsizliği paylara indir: alt pay $< k <$ üst pay.",
        "Aralıktaki tam sayıları listele/say; sınırlar dahil DEĞİL (eşitsizlik keskinse).",
        "Aranan kesrin sadeleşip sınırlarla çakışmadığını kontrol et.",
      ],
      celdiriciler: [
        { hata: "Sınır değerleri de saymak (keskin eşitsizlikte)", uretir: "2 fazla değer" },
        { hata: "Yalnız aranan kesri genişletip sınırları paydasız bırakmak", uretir: "Paylar farklı ölçekte, yanlış aralık" },
        { hata: "İki kesrin 'tam ortası' istenince payların ortalamasını farklı paydalarla almak", uretir: "$\\frac{a+c}{b+d}$ türü, ortalama olmayan kesir" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      kombinasyon: ["sayi-problemleri"],
      ornek: {
        soru: "$\\frac{2}{5} < \\frac{k}{20} < \\frac{3}{4}$ eşitsizliğini sağlayan kaç $k$ tam sayısı vardır?",
        cevap: "$\\frac{8}{20} < \\frac{k}{20} < \\frac{15}{20} \\Rightarrow 8 < k < 15 \\Rightarrow k \\in \\{9, 10, 11, 12, 13, 14\\}$, 6 tane",
      },
    },
    {
      id: "rasyonel-07-merdiven-kesir",
      ad: "Merdiven (çok katlı) kesir",
      aciklama:
        "$1 + \\frac{1}{1 + \\frac{1}{2}}$ gibi iç içe kesirler. En içteki kattan dışa doğru çözülür; ÖSYM bu tipi işlem disiplini ölçmek için sever. Bazen sonuç $x$'li verilip içteki bilinmeyen istenir.",
      yontem: [
        "EN İÇTEKİ kesirden başla; her katı tek kesre indir.",
        "$\\frac{1}{\\text{kesir}}$ = kesrin tersi; katları çevirirken pay–payda takla atar.",
        "Dışa doğru kat kat ilerle, her adımda sadeleştir.",
        "Ters problem (sonuç verilip içteki sayı istenirse) aynı merdiveni dıştan içe çöz.",
      ],
      celdiriciler: [
        { hata: "Dıştan içe doğru işlem yapmak", uretir: "$1 + \\frac{1}{1} + \\frac{1}{2} = \\frac{5}{2}$ gibi katları düzleştiren değer" },
        { hata: "$\\frac{1}{\\text{kesir}}$ alırken ters çevirmeyi unutmak", uretir: "Ara katta kesrin kendisiyle devam eden yanlış zincir" },
        { hata: "Ara adımlarda sadeleştirmeyip payda hatası yapmak", uretir: "Büyük paydalı, şıklarla uyuşmayan kesir" },
      ],
      zorluk: "Zor",
      sikCikar: true,
      ornek: {
        soru: "$1 + \\frac{1}{1 + \\frac{1}{2}}$ işleminin sonucu kaçtır?",
        cevap: "İçten dışa: $1 + \\frac{1}{2} = \\frac{3}{2}$; $\\frac{1}{\\frac{3}{2}} = \\frac{2}{3}$; $1 + \\frac{2}{3} = \\frac{5}{3}$",
      },
    },
  ],
};

export default kb;
