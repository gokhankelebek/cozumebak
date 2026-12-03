import type { TopicSoruTipleri } from "./types";

// Yüzde, Kâr-Zarar ve Faiz Problemleri (TYT · Oran-Orantı ve Problemler).
// Teacher's catalogue of how ÖSYM asks this topic. Ordered easy→hard. Every
// örnek is hand-verified; celdiriciler map each classic wrong answer to the
// exact mistake that produces it. Konunun tek anahtarı: her yüzde değişimini
// ÇARPAN olarak yürütmek (%k artış → 1+k/100, %k azalış → 1−k/100).
const kb: TopicSoruTipleri = {
  slug: "yuzde-kar-zarar",
  durum: "verified", // → "verified" after teacher sign-off
  tipler: [
    {
      id: "yuzde-01-yuzde-carpan",
      ad: "Yüzde hesabı ve artış/azalış çarpanı",
      aciklama:
        "Bir sayının %$a$'sı ya da %$a$ zam/indirim sonrası yeni değer. Konunun ısınma sorusu; çarpan alışkanlığını kurar.",
      yontem: [
        "$x$'in %$a$'sı $= \\frac{a}{100} \\cdot x$; hızlı kesirleri ezber et (%20 $= \\frac{1}{5}$, %25 $= \\frac{1}{4}$).",
        "%$a$ artış: yeni değer $= x \\cdot \\left(1 + \\frac{a}{100}\\right)$; %$a$ azalış: $x \\cdot \\left(1 - \\frac{a}{100}\\right)$.",
        "Soru artış MİKTARINI mı, yeni DEĞERİ mi istiyor — son satırı dikkatli oku.",
      ],
      celdiriciler: [
        { hata: "Yeni fiyat istenirken yalnızca artış miktarını vermek", uretir: "$455$ yerine $105$" },
        { hata: "%30'u 30 TL sanıp doğrudan eklemek", uretir: "$350 + 30 = 380$" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "Fiyatı 350 TL olan bir ürüne %30 zam yapılırsa yeni fiyatı kaç TL olur?",
        cevap: "$350 \\cdot 1{,}30 = 455$ TL (artış: $350 \\cdot 0{,}30 = 105$)",
      },
    },
    {
      id: "yuzde-02-kar-zarar-maliyet",
      ad: "Kâr-zarar: yüzde daima maliyet üzerinden",
      aciklama:
        "Alış (maliyet) ve kâr/zarar yüzdesi verilir, satış istenir — ya da tersi. Aksi söylenmedikçe yüzde MALİYET üzerinden işler: satış $= \\text{maliyet} \\cdot \\left(1 \\pm \\frac{k}{100}\\right)$.",
      yontem: [
        "Referansı sabitle: kâr da zarar da maliyete oranlanır.",
        "%$k$ kârla satış $= \\text{maliyet} \\cdot \\left(1 + \\frac{k}{100}\\right)$; %$k$ zararla satış $= \\text{maliyet} \\cdot \\left(1 - \\frac{k}{100}\\right)$.",
        "Maliyet isteniyorsa satışı çarpana BÖL; asla yüzdeyi satıştan çıkarma.",
      ],
      celdiriciler: [
        { hata: "Yüzdeyi TL sanıp maliyete doğrudan eklemek", uretir: "$160 + 35 = 195$" },
        { hata: "Çarpanı $1{,}35$ yerine $0{,}35$ almak (kârı satışın kendisi sanmak)", uretir: "$160 \\cdot 0{,}35 = 56$" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "160 TL'ye alınan bir ürün %35 kârla satılırsa satış fiyatı kaç TL olur?",
        cevap: "$160 \\cdot 1{,}35 = 216$ TL (kâr: $216 - 160 = 56 =$ 160'ın %35'i)",
      },
    },
    {
      id: "yuzde-03-ardisik-degisim",
      ad: "Ardışık yüzde değişimi (zincirleme çarpan)",
      aciklama:
        "Üst üste zam/indirim. Yüzdeler TOPLANMAZ; çarpanlar çarpılır. %20 zam + %20 indirim = %4 kayıp, ÖSYM'nin en sevdiği tuzak.",
      yontem: [
        "Her değişimi çarpana çevir: %25 zam → $1{,}25$; %20 indirim → $0{,}80$.",
        "Çarpanları sırayla çarp; sıra sonucu değiştirmez.",
        "Sonucu yüzdeye çevir: toplam çarpan $0{,}96$ ise net %4 azalış demektir.",
      ],
      celdiriciler: [
        { hata: "Yüzdeleri toplayıp çıkarmak (%25 zam − %20 indirim)", uretir: "%5 artış — doğrusu $1{,}25 \\cdot 0{,}8 = 1$, fiyat değişmez" },
        { hata: "İkinci değişimi zamlı fiyat yerine ilk fiyat üzerinden uygulamak", uretir: "$1{,}25x - 0{,}20x = 1{,}05x$, yine sahte %5 artış" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "Bir ürünün fiyatına önce %25 zam, sonra yeni fiyat üzerinden %20 indirim yapılıyor. Son fiyat ilk fiyata göre nasıl değişir?",
        cevap: "$1{,}25 \\cdot 0{,}80 = 1{,}00 \\Rightarrow$ fiyat değişmez (100 TL → 125 TL → 100 TL)",
      },
    },
    {
      id: "yuzde-04-butunu-bulma",
      ad: "Yüzdesi verilen değerden bütünü (orijinali) bulmak",
      aciklama:
        "İndirimli/zamlı fiyat ya da bir yüzdenin karşılığı verilir; asıl (ilk) değer istenir. Geriye dönüşte çarpana BÖLÜNÜR, yüzde eklenip çıkarılmaz.",
      yontem: [
        "Bilinmeyen bütüne $x$ de; verilen değeri çarpanla bağla: $x \\cdot \\text{çarpan} = \\text{verilen}$.",
        "$x$'i çek: $x = \\text{verilen} \\div \\text{çarpan}$ (indirimde $1 - \\frac{k}{100}$'e, zamda $1 + \\frac{k}{100}$'e böl).",
        "Sağlama: bulduğun $x$'e aynı yüzdeyi uygula, verilen değere dönmelisin.",
      ],
      celdiriciler: [
        { hata: "İndirimli fiyata aynı yüzdeyi geri eklemek", uretir: "$340 \\cdot 1{,}15 = 391$ — doğrusu $400$" },
        { hata: "Bölmek yerine bir kez daha çarpmak", uretir: "$340 \\cdot 0{,}85 = 289$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "Bir ürünün %15 indirimli fiyatı 340 TL'dir. İndirimden önceki fiyatı kaç TL'dir?",
        cevap: "$0{,}85x = 340 \\Rightarrow x = 340 \\div 0{,}85 = 400$ TL (sağlama: $400 \\cdot 0{,}85 = 340$)",
      },
    },
    {
      id: "yuzde-05-basit-faiz",
      ad: "Basit faiz (yıllık oran, gerekirse ay→yıl çevrimi)",
      aciklama:
        "Faiz $= \\frac{\\text{anapara} \\cdot \\text{oran} \\cdot \\text{zaman}}{100}$; faiz her dönem yalnızca ANAPARA üzerinden işler. Süre ay verilirse yıla çevrilir. TYT'de az ama düzenli görülen tip.",
      yontem: [
        "Formülü yaz: Faiz $= \\frac{\\text{Anapara} \\cdot \\text{oran} \\cdot \\text{zaman}}{100}$, zaman YIL cinsinden.",
        "Ay verildiyse çevir: $n$ ay $= \\frac{n}{12}$ yıl.",
        "Soru faizi mi, vade sonu toplamı mı (anapara + faiz) istiyor — ayır.",
      ],
      celdiriciler: [
        { hata: "Ayı yıla çevirmeden zamanı $18$ almak", uretir: "$900$ yerine $10800$" },
        { hata: "Faiz istenirken vade sonu toplamı vermek (ya da tersi)", uretir: "$900$ ile $3900$ karışır" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "3000 TL, yıllık %20 basit faizle 18 ay yatırılıyor. Kaç TL faiz getirir?",
        cevap: "18 ay $= 1{,}5$ yıl; Faiz $= \\frac{3000 \\cdot 20 \\cdot 1{,}5}{100} = 900$ TL (vade sonu: 3900 TL)",
      },
    },
    {
      id: "yuzde-06-etiket-indirim-kar",
      ad: "Etiket-indirim-kâr zinciri (esnaf sorusu)",
      aciklama:
        "Maliyet üzerine %a eklenerek etiket yazılır, etiket üzerinden %b indirim yapılır; maliyete göre net kâr/zarar istenir. İki farklı referans (etiket ve maliyet) aynı soruda.",
      yontem: [
        "Maliyete $M$ de; etiket $= M \\cdot \\left(1 + \\frac{a}{100}\\right)$.",
        "İndirim ETİKET üzerinden: satış $=$ etiket$\\cdot \\left(1 - \\frac{b}{100}\\right) = M \\cdot \\left(1 + \\frac{a}{100}\\right)\\left(1 - \\frac{b}{100}\\right)$.",
        "Net çarpanı maliyetle karşılaştır: çarpan $1{,}2$ ise maliyete göre %20 kâr.",
      ],
      celdiriciler: [
        { hata: "Yüzdeleri toplayıp çıkarmak (%60 − %25)", uretir: "%35 kâr — doğrusu $1{,}6 \\cdot 0{,}75 = 1{,}2 \\Rightarrow$ %20" },
        { hata: "Kâr yüzdesini maliyet yerine satış üzerinden hesaplamak", uretir: "$\\frac{0{,}2}{1{,}2} \\approx \\%16{,}7$" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      kombinasyon: ["oran-oranti-tyt"],
      ornek: {
        soru: "Bir esnaf, maliyetinin %60 fazlasını etiket fiyatı olarak yazdığı ürünü etiket üzerinden %25 indirimle satıyor. Bu satıştaki kârı maliyetinin yüzde kaçıdır?",
        cevap: "Satış $= M \\cdot 1{,}6 \\cdot 0{,}75 = 1{,}2M \\Rightarrow$ kâr $0{,}2M$, yani maliyetin %20'si",
      },
    },
    {
      id: "yuzde-08-ozdes-kaplarda-esitlenme",
      ad: "Özdeş kaplarda farklı yüzdeler (kullanım sonrası eşitlenme)",
      aciklama:
        "Özdeş iki kabın doluluk oranları farklıdır; her birinden içindekinin belirli bir yüzdesi kullanılınca kalan miktarlar eşitlenir. Yüzdeler kabın değil, kabın içindeki miktarın yüzdesidir. Kapasiteyi 100 birim almak hesabı sayıya çevirir.",
      yontem: [
        "Kabın kapasitesini 100 birim al.",
        "Birinci kapta kalanı bul: $\\text{içindeki miktar} \\times (1 - \\text{kullanılan yüzde})$.",
        "İkinci kapta başlangıç miktarına $x$ de: $x \\times (1 - \\text{kullanılan yüzde}) =$ birinci kapta kalan.",
        "$x$'i çöz; kapasite 100 olduğu için $x$ doğrudan yüzdedir.",
      ],
      celdiriciler: [
        { hata: "Yüzdeleri toplayıp çıkarmak ($60 - 25 + 10$)", uretir: "$45$" },
        { hata: "Birinci kapta kalanı ($45$) cevap diye vermek", uretir: "$45$" },
        { hata: "Kalanı $0{,}9$'a bölmek yerine $1{,}1$ ile çarpmak", uretir: "$49{,}5$" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "Özdeş iki bidondan birinde su, diğerinde ayran vardır. Başlangıçta %60'ı dolu olan su bidonundaki suyun %25'i, bir kısmı dolu olan ayran bidonundaki ayranın %10'u kullanıldığında bidonlarda kalan su ve ayran miktarları eşitleniyor. Buna göre başlangıçta ayran bidonunun yüzde kaçı doludur? A) $40$  B) $45$  C) $50$  D) $55$  E) $65$",
        cevap: "Kapasite 100 birim olsun. Kalan su: $60 \\cdot 0{,}75 = 45$. Ayran $x$ birim: $0{,}9x = 45 \\Rightarrow x = 50 \\Rightarrow$ %50 $\\Rightarrow$ cevap C",
      },
    },
    {
      id: "yuzde-07-iki-mal-net",
      ad: "Biri kârla biri zararla satılan iki mal (net sonuç)",
      aciklama:
        "İki ürün AYNI fiyata satılır; birinden %$k$ kâr, diğerinden %$k$ zarar edilir. Simetri yanıltıcıdır: maliyetler farklı olduğundan net sonuç başa baş DEĞİLDİR.",
      yontem: [
        "Her ürünün maliyetini satıştan geriye bul: kârlıda satış $\\div \\left(1 + \\frac{k}{100}\\right)$, zararlıda satış $\\div \\left(1 - \\frac{k}{100}\\right)$.",
        "Toplam maliyet ile toplam satışı karşılaştır.",
        "Aynı satış fiyatı ve eşit yüzdelerde sonuç DAİMA zarardır (zararlı malın maliyeti daha büyük).",
      ],
      celdiriciler: [
        { hata: "%20 kâr ile %20 zararın birbirini götürdüğünü sanmak", uretir: "'Ne kâr ne zarar' — doğrusu 20 TL zarar" },
        { hata: "Maliyeti çarpana bölmek yerine satıştan yüzde ekleyip çıkarmak ($240 \\cdot 0{,}8$ ve $240 \\cdot 1{,}2$)", uretir: "Toplam maliyet $480$ çıkar, yine sahte 'başa baş'" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      kombinasyon: ["sayi-problemleri"],
      ornek: {
        soru: "Bir satıcı iki ürünün her birini 240 TL'ye satıyor; birinden %20 kâr, diğerinden %20 zarar ediyor. Satıcının bu iki satıştaki net durumu nedir?",
        cevap: "Maliyetler: $240 \\div 1{,}2 = 200$ ve $240 \\div 0{,}8 = 300$; toplam maliyet $500$, toplam satış $480 \\Rightarrow$ 20 TL zarar",
      },
    },
  ],
};

export default kb;
