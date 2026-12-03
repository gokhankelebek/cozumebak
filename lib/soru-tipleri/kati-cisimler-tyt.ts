import type { TopicSoruTipleri } from "./types";

// Katı Cisimler (TYT · Analitik Geometri ve Katı Cisimler). Bu katalog,
// 2018-2025 AYT kâğıtlarındaki gerçek katı cisim sorularından ÇIKARILDI —
// ders kitabı kalıplarından değil. Ölçülen tablo şu: ÖSYM bu konuda "koninin
// hacmini bulunuz" diye sormuyor. Cismi bir dönüşümün içine sokuyor (sarma,
// katlama, kesip birleştirme, batırma, yontma) ve dönüşüm boyunca hangi
// niceliğin korunduğunu, hangisinin korunmadığını sorguluyor. Formül, sorunun
// son satırı; iş, ayrıtları/yarıçapı belirlemekte.
//
// Ölçülen iki genel kural:
//  • Hacim korunur, yüzey alanı korunmaz. Sarma ve katlama uzunlukları korur,
//    alanları korumaz. Soruların çoğu tam bu ayrımın üzerine kurulu.
//  • Yarıçap çoğu zaman verilmez ÇÜNKÜ sadeleşir. Yarıçapı aramak tuzaktır.
//
// Her örnek elle doğrulandı ve şekilsiz çözülebilecek biçimde yazıldı.
const kb: TopicSoruTipleri = {
  slug: "kati-cisimler-tyt",
  durum: "verified",
  tipler: [
    {
      id: "kati-cisimler-tyt-01-acinim-sarma",
      ad: "Açınımdan cisme: daire diliminden koni, katlanan karton",
      aciklama:
        "Düz bir kâğıt/karton sarılarak ya da katlanarak cisim elde edilir. Daire diliminden koni klasiğidir: dilimin YAY UZUNLUĞU koninin taban çemberi, dairenin YARIÇAPI ise koninin ANA DOĞRUSU olur. Sarma ve katlama uzunlukları korur, alanları korumaz — sorunun tamamı bu cümlede.",
      yontem: [
        "Kâğıdın yarıçapını ana doğru (yan yükseklik) olarak işaretle — yükseklik ya da taban yarıçapı DEĞİLDİR.",
        "Kalan dilimin merkez açısını bul: $360^\\circ$ eksi çıkarılan dilimin açısı. Çıkarılan dilimle işlem yapma.",
        "Yay uzunluğunu yaz: $\\frac{\\text{kalan açı}}{360} \\cdot 2\\pi R$. Bunu taban çemberine eşitle: $2\\pi r \\Rightarrow$ taban yarıçapı $r$.",
        "Ana doğru, taban yarıçapı ve yükseklik bir dik üçgen kurar: $h = \\sqrt{R^2 - r^2}$.",
        "Katlanan karton sorularında da aynı mantık: katlamadan önceki kenar uzunlukları aynen korunur; eğik yüzü Pisagor'la bağla.",
      ],
      celdiriciler: [
        { hata: "Kâğıdın yarıçapını koninin yüksekliği (ya da taban yarıçapı) sanmak", uretir: "8 yerine doğrudan 10 — ana doğruyu cevap vermek" },
        { hata: "Çıkarılan dilimin yayını kullanmak, kalan dilimin yerine", uretir: "$r=4 \\Rightarrow h=2\\sqrt{21}$ gibi şıklara uymayan köklü değer" },
        { hata: "Yayı tam çember alıp dilimi hiç düşmemek", uretir: "$r=10 \\Rightarrow h=0$ — anlamsız sonuç" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      kombinasyon: ["dik-ucgen-pisagor", "cember-daire-tyt"],
      ornek: {
        soru: "Yarıçapı 10 cm olan daire şeklindeki bir kâğıttan, merkez açısı $144^\\circ$ olan bir dilim çıkarılıyor. Kalan parça, kesik kenarları tam çakışacak biçimde sarılarak bir dik dairesel koni elde ediliyor. Bu koninin yüksekliği kaç cm'dir?",
        cevap: "Kalan açı $360-144=216^\\circ$; yay = $\\frac{216}{360} \\cdot 2\\pi \\cdot 10 = 12\\pi$. Taban çemberi $2\\pi r = 12\\pi \\Rightarrow r = 6$. Ana doğru = kâğıdın yarıçapı = 10 $\\Rightarrow h = \\sqrt{10^2-6^2} = 8$ cm",
      },
    },
    {
      id: "kati-cisimler-tyt-02-izdusum-3b-pisagor",
      ad: "Düzleme dik izdüşüm ve uzayda Pisagor (eğik ↔ izdüşüm)",
      aciklama:
        "Düzlem dışındaki bir noktadan düzlem üzerindeki noktalara eğikler çizilir. Her eğik; yükseklik ile o eğiğin izdüşümünün kurduğu dik üçgenin hipotenüsüdür. ÖSYM eğiği doğrudan vermez, İZDÜŞÜMÜNÜ verir (çoğu kez izdüşümlerin kurduğu bir üçgen üzerinden) ve eğiği geri kurdurur.",
      yontem: [
        "Noktanın düzleme dik izdüşümünü (ayağını) belirle; noktanın düzleme uzaklığı bu ayağa olan dik uzaklıktır.",
        "Her eğik için ayrı dik üçgen kur: dik kenarlar = yükseklik ve izdüşüm uzunluğu; hipotenüs = eğiğin kendisi.",
        "Eğik = $\\sqrt{\\text{yükseklik}^2 + \\text{izdüşüm}^2}$. Yükseklik hipotenüs değildir — çıkarma yapma.",
        "İzdüşümler bir eşkenar/ikizkenar üçgen kuruyorsa, kenar eşitliğinden izdüşüm uzunluklarını çek; sonra her eğiği tek tek yaz.",
        "İstenen şey eğiklerin toplamı/çarpımı olabilir; izdüşümleri cevap verme.",
      ],
      celdiriciler: [
        { hata: "İzdüşüm uzunluğunu eğik uzunluğu sanıp doğrudan cevaplamak", uretir: "27 yerine $6+15 = 21$" },
        { hata: "Yüksekliği hipotenüs sanıp kareleri çıkarmak", uretir: "10 yerine $\\sqrt{8^2-6^2} = \\sqrt{28}$" },
        { hata: "Yüksekliği tabana dik olmayan bir kenara oturtmak", uretir: "dik üçgen kurulmaz; köklü, şıklara uymayan değer" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      kombinasyon: ["dik-ucgen-pisagor", "analitik-geometri-tyt"],
      ornek: {
        soru: "Bir düzlem üzerinde alınan $K$ noktasından bu düzleme dik olarak çıkılan doğru üzerinde, düzleme uzaklığı 8 birim olan $T$ noktası işaretleniyor. Düzlem üzerinde, $K$ noktasına uzaklıkları sırasıyla 6 birim ve 15 birim olan $A$ ve $B$ noktaları için $|TA| + |TB|$ toplamı kaç birimdir?",
        cevap: "$T$'nin izdüşümü $K$; her eğik yükseklik ile izdüşümün kurduğu dik üçgenin hipotenüsü. $|TA|=\\sqrt{8^2+6^2}=10$ (6-8-10), $|TB|=\\sqrt{8^2+15^2}=\\sqrt{289}=17$ (8-15-17) $\\Rightarrow$ toplam 27 birim",
      },
    },
    {
      id: "kati-cisimler-tyt-08-es-prizmalari-birlestirme",
      ad: "Eş prizmaları birleştirince yüzey alanı oranı",
      aciklama:
        "Eş dikdörtgenler prizmaları yüz yüze birleştirilerek daha büyük bir prizma ya da küp elde edilir; büyük cismin yüzey alanının tek prizmanınkine oranı sorulur. Hacim adet kadar katlanır, yüzey alanı katlanmaz: birbirine yapışan yüzler kaybolur. Büyük cismin ayrıtları, küçük prizmaların nasıl dizildiğinden bulunur.",
      yontem: [
        "Küçük prizmanın yüzey alanını hesapla: $2(ab + bc + ca)$.",
        "Büyük cismin ayrıtlarını bul: toplam hacim = adet × küçük hacim ve dizilişle tutarlı olmalı.",
        "Büyük cismin yüzey alanını hesapla.",
        "Oranı al; adet sayısına eşit çıkmadığını kontrol et.",
      ],
      celdiriciler: [
        { hata: "Yüzey alanının da adet kadar katlandığını sanmak", uretir: "6" },
        { hata: "Hacim oranının küp kökünü almak (benzer cisim gibi düşünmek)", uretir: "Tam sayı çıkmayan bir oran" },
        { hata: "Küçük prizmada yalnızca üç yüzü toplamak (36)", uretir: "6" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "Ayrıt uzunlukları 2, 3 ve 6 birim olan eş dikdörtgenler prizmalarından 6 tanesi yüz yüze birleştirilerek bir küp elde ediliyor. Buna göre küpün yüzey alanının, prizmalardan birinin yüzey alanına oranı kaçtır? A) 2  B) 3  C) 4  D) 5  E) 6",
        cevap: "Toplam hacim $6 \\cdot 36 = 216 \\Rightarrow$ küpün ayrıtı 6. Küpün yüzey alanı $6 \\cdot 36 = 216$; prizmanın yüzey alanı $2(6 + 12 + 18) = 72$. Oran $\\frac{216}{72} = 3 \\Rightarrow$ cevap B",
      },
    },
    {
      id: "kati-cisimler-tyt-09-yuzey-hacim-yuz-alani",
      ad: "Yüzey alanı, hacim ve bir yüzün alanından ayrıtlara ulaşma",
      aciklama:
        "Dikdörtgenler prizmasının yüzey alanı, hacmi ve bir yüzünün alanı verilir; o yüzün çevresi istenir. Ayrıtları tek tek bulmak gerekmez: hacim yüz alanına bölününce üçüncü ayrıt çıkar, yüzey alanı formülü de diğer iki ayrıtın toplamını verir.",
      yontem: [
        "Yüzün ayrıtlarına $a$ ve $b$, üçüncü ayrıta $c$ de: $c = \\frac{\\text{hacim}}{a \\cdot b}$.",
        "Yüzey alanını yarıya indir: $ab + c(a + b) = \\frac{\\text{yüzey alanı}}{2}$.",
        "Buradan $a + b$'yi çöz.",
        "Yüzün çevresi $2(a + b)$'dir.",
      ],
      celdiriciler: [
        { hata: "Yüzey alanını yarıya indirmeden kullanmak ($20 + 10(a + b) = 220$)", uretir: "40" },
        { hata: "$a + b$'yi bulup çevre için 2 ile çarpmamak", uretir: "9" },
        { hata: "Üçüncü ayrıtı (10) çevreye katmak", uretir: "38" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "Yüzey alanı 220 birimkare, hacmi 200 birimküp olan bir dikdörtgenler prizmasının yüzlerinden birinin alanı 20 birimkaredir. Buna göre bu yüzün çevre uzunluğu kaç birimdir? A) 9  B) 18  C) 24  D) 38  E) 40",
        cevap: "$ab = 20 \\Rightarrow c = \\frac{200}{20} = 10$. $ab + c(a + b) = 110 \\Rightarrow 20 + 10(a + b) = 110 \\Rightarrow a + b = 9$. Çevre $2 \\cdot 9 = 18 \\Rightarrow$ cevap B (ayrıtlar 4, 5 ve 10)",
      },
    },
    {
      id: "kati-cisimler-tyt-03-hacim-esitliginden-oran",
      ad: "Hacim eşitliğinden oran çekme (taşan su, eşit hacimli cisimler)",
      aciklama:
        "Ölçülen en sık kalıp. İki hacim birbirine eşitlenir (batırılan cismin hacmi = taşan su; ya da doğrudan 'hacimleri eşit iki cisim') ve bir ORAN istenir. Eşitlik yazılınca yarıçap/yükseklik birbirine bağlanır, istenen oran sayıya iner. Ağzına kadar dolu kaba tamamen batırılan cisim, HACMİ KADAR su taşırır.",
      yontem: [
        "Batırma sorusunda önce yaz: taşan su hacmi = batan cismin hacmi (kap ağzına kadar doluysa).",
        "Verilen kesri KABIN hacmine oranla — kapta kalan suya değil.",
        "İki hacmi formülleriyle yaz ve eşitle; $\\pi$ ve ortak yükseklik çarpanları sadeleşir.",
        "Elde kalan yarıçap KARELERİNİN oranıdır: karekök almayı unutma. Oran hacimde kareye/küpe çıkar, uzunlukta çıkmaz.",
        "'Hacimleri eşit' kalıbında yarıçapların eşit OLMADIĞINA dikkat: eşitlik $r^2h$ çarpımlarını eşitler, $r$'leri değil.",
      ],
      celdiriciler: [
        { hata: "Taşan kesri kabın hacmi yerine kapta kalan suya oranlamak", uretir: "2 yerine $\\frac{3\\sqrt{2}}{2}$ gibi köklü değer" },
        { hata: "Hacim oranını doğrudan yarıçap oranı sanıp karekök almamak", uretir: "2 yerine 4" },
        { hata: "'Hacimleri eşit' ifadesinden yarıçapları da eşit saymak", uretir: "oranı 1 vermek; ya da benzerlik oranını hacme uygulayıp küple çalışmak" },
      ],
      zorluk: "Zor",
      sikCikar: true,
      kombinasyon: ["oran-oranti-tyt", "ucgende-benzerlik-alan"],
      ornek: {
        soru: "Silindir biçimindeki bir kap ağzına kadar su doludur. Yüksekliği kabın yüksekliğinin yarısı olan silindir biçimindeki bir blok, bu kaba tamamen batırılıyor ve kaptaki suyun $\\frac{1}{8}$'i taşıyor. Kabın taban yarıçapının bloğun taban yarıçapına oranı kaçtır?",
        cevap: "Kap $(R, H)$, blok $\\left(r, \\frac{H}{2}\\right)$. Taşan su = blok hacmi $\\Rightarrow \\pi r^2 \\cdot \\frac{H}{2} = \\frac{1}{8}\\pi R^2 H \\Rightarrow \\frac{r^2}{2} = \\frac{R^2}{8} \\Rightarrow r^2 = \\frac{R^2}{4} \\Rightarrow \\frac{R}{r} = 2$",
      },
    },
    {
      id: "kati-cisimler-tyt-04-kosullu-yuzey-sayimi",
      ad: "Koşullu yüzey sayımı (\"zemin hariç\", bant sarma, kesişimler)",
      aciklama:
        "Yüzey alanı istenir ama formül doğrudan işlemez: sorudaki kayıt hangi yüzlerin sayılacağını değiştirir. \"Zemin hariç\", \"alt yüz hariç\", \"tamamen kapalı\" gibi ifadeler süs değildir — her biri bir yüzü listeye sokar ya da listeden çıkarır. Bant/şerit sarma sorularında bantlar ÜST ÜSTE BİNER; kesişen bölge iki kez sayılmamalıdır.",
      yontem: [
        "Önce yüz listesini çıkar: hangi yüzler sayılacak, hangileri kayıt gereği dışarıda? Kaydı cisimlerin HEPSİNE tutarlı uygula.",
        "\"Tamamen kapalı\" denmişse uç kapaklar sayılır (yarım silindirin iki yarım daire kapağı birlikte tam bir daire eder).",
        "Bant sarmada: her bandın geçtiği yüz sayısını belirle, bant alanı = genişlik × o yüzdeki uzunluk.",
        "Kaplanan alan = bantların ayrı ayrı alanları toplamı − kesişim alanları. Kesişimleri SAY: iki dik bant hem üstte hem altta kesişir.",
        "Alan ve hacim birlikte isteniyorsa iki denklemli sistem kur; $a$ veya $h$'yi bulunca durma, istenen niceliği yaz.",
      ],
      celdiriciler: [
        { hata: "Bantların alanlarını doğrudan toplamak (kesişimleri çift saymak)", uretir: "152 yerine 160" },
        { hata: "Kesişimi yalnız üst yüzde sayıp alt yüzdekini atlamak", uretir: "152 yerine 156" },
        { hata: "\"Hariç\" kaydını cisimlerden yalnız birine uygulamak (ya da uç kapakları hiç saymamak)", uretir: "oranı yanlış tabanla kurmak — $\\frac{7}{6}$ yerine 1'e yakın değerler" },
      ],
      zorluk: "Zor",
      sikCikar: true,
      kombinasyon: ["dortgenler-tyt"],
      ornek: {
        soru: "Bir ayrıtı 10 cm olan küp biçimindeki bir kutuya, genişlikleri 2 cm olan iki bant sarılıyor. Bantlar ayrıtlara paralel, birbirine dik doğrultuda olup her biri kutuyu tam bir tur dolanmakta ve her biri dört yüzden geçmektedir. İki bandın kutu üzerinde kapladığı toplam alan kaç cm²'dir?",
        cevap: "Her bant 4 yüzden geçer: $4 \\cdot (10 \\cdot 2) = 80$ cm². İki bant dik olduğundan üst yüzde ve alt yüzde birer $2 \\cdot 2 = 4$ cm²'lik kare bölgede kesişir. Kaplanan alan = $80+80-4-4 = 152$ cm²",
      },
    },
    {
      id: "kati-cisimler-tyt-05-kesip-yeniden-birlestirme",
      ad: "Kesip yeniden birleştirme (hacim korunur, yüzey alanı korunmaz)",
      aciklama:
        "Bir prizma özdeş parçalara ayrılır, parçalar boşluk kalmadan FARKLI biçimde birleştirilir; son cismin yüzey alanı istenir. Ayırt edici nokta: hacim değişmez ama yüzey alanı DEĞİŞİR. İşin tamamı yeni prizmanın üç ayrıtını belirlemek; ayrıtlar çıkınca formül rutindir.",
      yontem: [
        "Kesme düzlemini oku ve tek bir parçanın üç ayrıtını yaz (özdeş parçalar $\\Rightarrow$ kesilen ayrıt ikiye bölünür).",
        "Yeni birleşmede parçaların HANGİ yüzlerinin çakıştığını belirle; çakışan yüz doğrultusunda ayrıt iki katına çıkar.",
        "Yeni üç ayrıtı yazıp yüzey alanını hesapla: $2(ab+bc+ac)$.",
        "Sağlama: hacim ilk cisminkiyle aynı mı? Aynı değilse ayrıtları yanlış okudun.",
        "Çakışan yüzler cismin İÇİNDE kalır; yüzey alanına eklenmez.",
      ],
      celdiriciler: [
        { hata: "Yüzey alanının da hacim gibi korunduğunu sanmak", uretir: "128 yerine ilk prizmanın alanı 136" },
        { hata: "Kesim yüzeylerini yeni cismin yüzeyine de eklemek (içeride kaldığını görmemek)", uretir: "$128 + 2 \\cdot 12 = 152$" },
        { hata: "Parçaları eski haliyle birleştirip aynı prizmayı kurmak", uretir: "$3 \\cdot 4 \\cdot 8$ prizmasının alanı 136 — 'değişmedi' sonucu" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      kombinasyon: ["dortgenler-tyt"],
      ornek: {
        soru: "Ayrıt uzunlukları 3 cm, 4 cm ve 8 cm olan bir dikdörtgenler prizması, 8 cm'lik ayrıtlara dik bir düzlemle iki özdeş parçaya ayrılıyor. Bu iki parça, 4 cm × 4 cm boyutundaki yüzleri tam çakışacak biçimde birleştirilerek yeni bir dikdörtgenler prizması elde ediliyor. Yeni prizmanın yüzey alanı kaç cm²'dir?",
        cevap: "Kesim 8'i ikiye böler $\\Rightarrow$ her parça $3 \\times 4 \\times 4$. Parçalar 4×4 yüzlerinden birleşince 3'lük ayrıt iki katına çıkar: yeni prizma $6 \\times 4 \\times 4$. Yüzey alanı = $2(6 \\cdot 4+6 \\cdot 4+4 \\cdot 4) = 2 \\cdot 64 = 128$ cm². (Hacim 96 cm³ ile korunuyor; ilk prizmanın alanı 136 idi.)",
      },
    },
    {
      id: "kati-cisimler-tyt-06-donusumde-hacim-izleme",
      ad: "Dönüşüm boyunca hacmi izleme (yontma; yarıçap sadeleşir)",
      aciklama:
        "Silindirin bir ucu yontularak koniye çevrilir (kalem klasiği) ya da benzer bir dönüşüm yapılır; hacimdeki YÜZDE değişim üzerinden bir uzunluk istenir. Kilit oran şu: aynı taban ve aynı yükseklikte koninin hacmi silindirin $\\frac{1}{3}$'üdür $\\Rightarrow$ bir parça silindir koniye dönüşürse o parçanın hacminin tam $\\frac{2}{3}$'ü yok olur. Yarıçap her terimde geçtiği için sadeleşir; verilmemesi eksiklik değil, tasarımdır.",
      yontem: [
        "Yarıçapa $r$ de ve peşine düşme — sadeleşecek.",
        "İlk hacmi yaz: $\\pi r^2 \\cdot$ (toplam boy).",
        "Son hacmi parça parça yaz: kalan silindir + koni = $\\pi r^2 \\cdot h_1 + \\frac{1}{3}\\pi r^2 \\cdot h_2$.",
        "Kısayol: yontulan $h_2$ boyundaki parçanın hacminin $\\frac{2}{3}$'ü gider $\\Rightarrow$ kayıp = $\\frac{\\frac{2}{3} \\cdot h_2}{\\text{toplam boy}}$.",
        "Toplam boyun değişmediğini kontrol et: yontma boyu kısaltmıyorsa ilk hacmin tabanı aynı kalır.",
      ],
      celdiriciler: [
        { hata: "Yontulan parçanın tamamının yok olduğunu sanmak (koninin hacmini sıfır almak)", uretir: "%20 yerine %30" },
        { hata: "Koni hacminde $\\frac{1}{3}$ çarpanını unutup silindir gibi almak", uretir: "%0 — 'hacim değişmedi' sonucu" },
        { hata: "Yarıçapı bulmaya çalışmak; veri olmadığı için soruyu eksik sanmak", uretir: "çözümsüz bırakma — oysa $r$ sadeleşiyor" },
      ],
      zorluk: "Zor",
      sikCikar: true,
      kombinasyon: ["yuzde-kar-zarar"],
      ornek: {
        soru: "Silindir biçimindeki 20 cm yüksekliğinde bir mumun bir ucu, toplam yüksekliği değişmeyecek biçimde, tepesi uçta olan bir koni oluşturacak şekilde yontuluyor. Yontularak koni haline getirilen kısmın yüksekliği 6 cm olduğuna göre, mumun hacmi yüzde kaç azalmıştır?",
        cevap: "İlk hacim $\\pi r^2 \\cdot 20$. Son hacim = $\\pi r^2 \\cdot 14 + \\frac{1}{3}\\pi r^2 \\cdot 6 = \\pi r^2 \\cdot 16$. Azalma = $\\frac{4\\pi r^2}{20\\pi r^2} = \\frac{1}{5} \\Rightarrow$ %20. ($r$ sadeleşti; kısayol: $\\frac{2}{3} \\cdot 6 = 4$ birim boy kadar hacim gider, $\\frac{4}{20}$ = %20.)",
      },
    },
    {
      id: "kati-cisimler-tyt-07-birim-kup-elemeli",
      ad: "Birim küplerden cisim + \"hangisi olamaz\" (elemeli kalıp)",
      aciklama:
        "Birkaç birim küp, yüzleri tam çakışacak biçimde yapıştırılır; oluşabilecek cisimlerde iki köşe arasındaki uzaklığın hangi değeri ALAMAYACAĞI sorulur. Kalıp olumsuz: bir tek şık elenene kadar iş bitmez. Üç küp için yalnız İKİ dizilim vardır: doğrusal ve L biçimi. İkisini birden taramayan öğrenci mutlaka yanılır.",
      yontem: [
        "Bütün dizilimleri listele — üç küp için doğrusal ($1 \\times 1 \\times 3$) ve L biçimi; biri atlanırsa soru çöker.",
        "Köşelere koordinat ver (birim küpler $\\Rightarrow$ tam sayı koordinatlar).",
        "Her dizilim için köşeler arası uzaklıkları uzayda Pisagor'la üret: $\\sqrt{\\Delta x^2+\\Delta y^2+\\Delta z^2}$.",
        "İki dizilimin ürettiği uzaklıkları BİRLEŞTİR; şıklarda bu birleşik listede olmayanı işaretle.",
        "Ölçülen ayrıntı: doğrusal dizilim $\\sqrt{10}$ ve $\\sqrt{11}$'i üretir, L biçimi üretmez; buna karşılık $2\\sqrt{2}$ SADECE L biçiminde çıkar. Elemenin döndüğü yer tam burasıdır.",
      ],
      celdiriciler: [
        { hata: "Yalnız doğrusal dizilimi düşünüp L biçimini atlamak", uretir: "$2\\sqrt{2}$'yi 'olamaz' sanmak — oysa L biçiminde çıkıyor" },
        { hata: "Cisim köşegenini $\\sqrt{1+9}=\\sqrt{10}$ alıp en büyük sanmak ($1 \\times 1 \\times 3$'te doğrusu $\\sqrt{11}$)", uretir: "$\\sqrt{11}$ yerine $\\sqrt{10}$" },
        { hata: "\"Olamaz\" kalıbında ilk uyan şıkkı işaretleyip taramayı bırakmak", uretir: "3 ya da $\\sqrt{6}$ gibi gerçekte oluşabilen bir uzaklığı cevap vermek" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      kombinasyon: ["dik-ucgen-pisagor", "analitik-geometri-tyt", "olasilik-tyt"],
      ornek: {
        soru: "Üç birim küp, her biri diğerine bir yüzü tam çakışacak biçimde yapıştırılarak bir cisim oluşturuluyor. Oluşabilecek cisimlerin köşeleri arasındaki en büyük uzaklık kaç birimdir?",
        cevap: "İki dizilim var. Doğrusal dizilim $1 \\times 1 \\times 3$ prizmadır; cisim köşegeni $\\sqrt{1^2+1^2+3^2} = \\sqrt{11} \\approx 3{,}32$. L biçiminde en büyük uzaklık ise $\\sqrt{2^2+2^2+1^2} = 3$'tür. $\\sqrt{11} > 3$ olduğundan en büyük uzaklık $\\sqrt{11}$ birimdir.",
      },
    },
    {
      id: "kati-cisimler-tyt-10-esit-hacimli-silindirler",
      ad: "Hacimleri eşit iki silindir (yarıçap–yükseklik değiş tokuşu)",
      aciklama:
        "Biri geniş ve sığ, diğeri dar ve yüksek iki dik dairesel silindirin hacimleri eşittir; üç ölçü verilir, dördüncüsü istenir. Hacimde $\\pi$ sadeleşir ve $r^2 \\cdot h$ çarpımları eşitlenir. Yarıçap karesiyle girdiği için yükseklik $k$ katına çıkınca yarıçap $\\sqrt{k}$'ya bölünür.",
      yontem: [
        "İki hacmi yaz: $\\pi \\cdot r_1^2 \\cdot h_1 = \\pi \\cdot r_2^2 \\cdot h_2$.",
        "$\\pi$'yi sadeleştir.",
        "Bilinmeyen yarıçapın karesini çöz.",
        "Karekök al.",
      ],
      celdiriciler: [
        { hata: "Karekök almayı unutmak", uretir: "9" },
        { hata: "Yarıçapı kare almadan orantı kurmak ($\\frac{12 \\cdot 1{,}5}{24}$)", uretir: "0,75" },
        { hata: "Yükseklik oranının karekökünü ters almak", uretir: "48" },
      ],
      zorluk: "Kolay",
      sikCikar: false,
      ornek: {
        soru: "Yarıçapı 12 cm, yüksekliği 1,5 cm olan dik dairesel silindir biçimindeki sığ bir kap ile yüksekliği 24 cm olan dik dairesel silindir biçimindeki dar bir kabın hacimleri eşittir. Buna göre dar kabın yarıçapı kaç cm'dir? A) 0,75  B) 2  C) 3  D) 6  E) 9",
        cevap: "$144 \\cdot 1{,}5 = r^2 \\cdot 24 \\Rightarrow r^2 = 9 \\Rightarrow r = 3 \\Rightarrow$ cevap C",
      },
    },
  ],
};

export default kb;
