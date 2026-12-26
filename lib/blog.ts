// ─────────────────────────────────────────────────────────────────────────────
// çözümebak — BLOG MANIFEST (single source of truth)
//
// Index, tag pages, breadcrumbs, prev/next, sitemap, RSS, cross-links and meta
// all derive from this ONE file. To add a post:
//   1. add a BlogPost entry below (status: "published"),
//   2. drop app/blog/<slug>/page.mdx with <BlogPost slug="<slug>"/> at the top
//      and <BlogPostFooter slug="<slug>"/> at the bottom.
// Everything else (card, breadcrumb, prev/next, tags, sitemap, RSS) is automatic.
// ─────────────────────────────────────────────────────────────────────────────

export type PostStatus = "published" | "draft";

export interface Tag {
  slug: string; // unique → /blog/etiket/<slug>
  label: string;
}

export interface BlogPost {
  slug: string; // unique → /blog/<slug>
  title: string;
  description: string; // meta description + card + RSS summary (1–2 sentences)
  seoTitle?: string; // <title> override; the page H1 and cards keep `title`
  seoDescription?: string; // meta description override; cards and RSS keep `description`
  date: string; // ISO published date (YYYY-MM-DD)
  updated?: string; // ISO last-updated date
  tags: string[]; // references Tag.slug
  readingMinutes?: number;
  relatedTopics?: string[]; // curriculum topic slugs → konu↔blog cross-linking
  status: PostStatus;
}

// ── Tags ─────────────────────────────────────────────────────────────────────

export const TAGS: Tag[] = [
  { slug: "maarif-modeli", label: "Maarif Modeli" },
  { slug: "mufredat", label: "Müfredat" },
  { slug: "meb", label: "MEB" },
  { slug: "egitim", label: "Eğitim" },
  { slug: "yks", label: "YKS" },
  { slug: "calisma-teknikleri", label: "Çalışma Teknikleri" },
];

// ── Posts (newest first by convention; helpers also sort defensively) ──────────

export const POSTS: BlogPost[] = [
  {
    slug: "tyt-isci-havuz-problemleri-soru-tipleri",
    title: "TYT İşçi ve Havuz Problemleri: 4 Soru Tipi ve Tek Refleks",
    description:
      "İşçi ve havuz problemlerinin hepsi tek fikre dayanır: süreyi hıza çevirmek. Birlikte çalışma, sonradan katılma, dolduran-boşaltan musluk ve verim değişimi tiplerini ilk cümlesinden tanımayı, elle çözülmüş özgün örneklerle anlatıyoruz.",
    date: "2026-12-01",
    tags: ["yks", "calisma-teknikleri", "egitim"],
    readingMinutes: 7,
    relatedTopics: [
      "yas-isci-problemleri",
      "oran-oranti-tyt",
      "sayi-problemleri",
      "hareket-problemleri",
    ],
    status: "published",
  },
  {
    slug: "2026-ayt-matematik-analizi",
    title: "2026 AYT Matematik Analizi: 40 Sorunun Konu Dağılımı ve Zorluğu",
    description:
      "2026 AYT Matematik testindeki 40 sorunun tamamını çözdük: trigonometri ve analitik geometriden beşer, limit-türev-integralden sekiz soru; ilk on sorunun dokuzu TYT konularından. En zor sorular hesap değil kavram sorusuydu. Hangi soru neyi ölçtü ve 2027'ye hazırlananlar bundan ne çıkarmalı? Her soru için aynı kalıpta, çözümlü bir benzer soruyla birlikte.",
    seoTitle: "2026 AYT Matematik Analizi: Konu Dağılımı ve Zorluk",
    date: "2026-12-01",
    tags: ["yks", "calisma-teknikleri", "egitim"],
    readingMinutes: 10,
    relatedTopics: [
      "sureklilik",
      "artan-azalan-ekstremum",
      "belirli-integral-teoremi",
      "trigonometrik-ozdeslikler-ayt",
      "dogru-analitik-ayt",
      "limit-hesaplama",
    ],
    status: "published",
  },
  {
    slug: "2026-tyt-matematik-analizi",
    title: "2026 TYT Matematik Analizi: 40 Sorunun Konu Dağılımı ve Zorluğu",
    description:
      "2026 TYT Temel Matematik testindeki 40 sorunun tamamını çözdük: 10 sayı, 10 problem, 10 geometri sorusu; kalan 10 soru cebir, kümeler, mantık, veri, sayma ve olasılıktan. Hangi soru neyi ölçtü, en zor bölüm neresiydi ve 2027'ye hazırlananlar bundan ne çıkarmalı? Her soru için aynı kalıpta, çözümlü bir benzer soruyla birlikte.",
    seoTitle: "2026 TYT Matematik Analizi: Konu Dağılımı ve Zorluk",
    date: "2026-11-30",
    tags: ["yks", "calisma-teknikleri", "egitim"],
    readingMinutes: 9,
    relatedTopics: [
      "rasyonel-sayilar",
      "sayi-problemleri",
      "hareket-problemleri",
      "dortgenler-tyt",
      "dik-ucgen-pisagor",
      "veri-istatistik-tyt",
    ],
    status: "published",
  },
  {
    slug: "ikinci-yazililar-matematik",
    title: "İkinci Yazılılar: Sınıf Sınıf Matematik 2. Yazılı Rehberi (2026-2027)",
    description:
      "1. dönem 2. yazılıda 10, 11 ve 12. sınıfın kapsamı birikimli: 1. yazılının konuları da soruluyor. 9. sınıfta sınav ülke geneli: 8 açık uçlu soru, 6 Ocak 2027'de; 10 ve 11. sınıfta 12 Ocak 2027'de. 10'da üçgenlerin üstüne EBOB-EKOK ve karesel fonksiyon, 11'de çokgenler ve trigonometriye giriş, 12'de trigonometrik denklemler geliyor. Sınıf sınıf konu listesi, senaryo mantığı ve üç haftalık plan.",
    date: "2026-11-23",
    updated: "2026-12-25",
    tags: ["egitim", "calisma-teknikleri", "maarif-modeli", "meb"],
    readingMinutes: 8,
    relatedTopics: [
      "dogrusal-fonksiyonlar-9",
      "mutlak-deger-fonksiyonlari-9",
      "ebob-ekok-10",
      "karesel-fonksiyonlar-10",
      "dortgenler-tyt",
      "trigonometrik-fonksiyonlar",
      "trigonometrik-denklemler",
      "toplam-fark-formulleri",
    ],
    status: "published",
  },
  {
    slug: "ogretmenler-gunu-ucgen-demeyi-kimden-ogrendik",
    title: "Üçgen Demeyi Kimden Öğrendik? Bir Öğretmenler Günü Yazısı",
    description:
      "\"Müselles\" nasıl \"üçgen\" oldu? Atatürk'ün 1937'de yazdığı 44 sayfalık Geometri kitabının hikâyesi, 24 Kasım'ın neden Öğretmenler Günü olduğu ve iyi bir öğretmenin aslında ne yaptığı: bilgiyi söylenebilir kılmak. Öğretmenine çiçekten daha iyi ne verebileceğin de yazının sonunda.",
    date: "2026-11-24",
    tags: ["egitim"],
    readingMinutes: 6,
    relatedTopics: ["ucgenler-tyt", "ucgende-alan-10", "acilar-dogrular", "cember-daire-tyt", "dogrusal-fonksiyonlar-9"],
    status: "published",
  },
  {
    slug: "maarif-turev-integral-logaritma-var-mi",
    title: "Maarif Modelinde Türev, İntegral ve Logaritma Var mı? (YKS 2027 ve 2028)",
    description:
      "Kısa cevap: Türev var ve genişledi, integral Maarif programından çıkarıldı, logaritma 12'den 11. sınıfa indi. Ama 2027'de sınava giriyorsan hiçbir şey değişmedi; integral hâlâ AYT'de. Hangi kuşağın hangi programdan sorumlu olduğu ve kalkan-yer değiştiren tüm konular tek tabloda.",
    date: "2026-11-16",
    tags: ["maarif-modeli", "mufredat", "yks"],
    readingMinutes: 5,
    relatedTopics: [
      "turevin-tanimi",
      "integral-kavrami",
      "belirsiz-integral",
      "logaritma-fonksiyonu",
      "limit-kavrami",
      "polinom-kavrami-ayt",
      "polinomlarda-bolme-ayt",
    ],
    status: "published",
  },
  {
    slug: "ara-tatil-matematik-deneme-analizi",
    title: "Kasım Ara Tatili: 9 Günde Matematikte Teşhis ve Onarım Planı",
    description:
      "Ara tatil 14-22 Kasım, dönemin tam ortası. İki deneme, dört etiketli çözümleme ve üç onarım günüyle gün gün plan; yeni konu çalışmadan sadece işlem ve okuma hatalarını düzeltmenin kaç net ettiğini gösteren hesap. 9-11. sınıflar ve veliler için de ayrı not.",
    date: "2026-11-01",
    tags: ["yks", "calisma-teknikleri", "egitim"],
    readingMinutes: 7,
    relatedTopics: [
      "temel-kavramlar",
      "sayi-problemleri",
      "oran-oranti-tyt",
      "birinci-derece-denklem-tyt",
      "fonksiyon-kavrami-tyt",
    ],
    status: "published",
  },
  {
    slug: "birinci-yazililar-matematik",
    title: "Birinci Yazılılar: Sınıf Sınıf Matematik 1. Yazılı Rehberi (2026-2027)",
    description:
      "Kasımda ilk yazılılar kapıda ve her sınıf farklı bir konudan sorumlu — Maarif Modeli'yle kapsam da değişti. 9'da kümeler ve üslü–köklü, 10'da üçgen geometrisi, 11'de (sürpriz) istatistik ve dörtgenler, 12'de üstel–logaritma. Okul yazılısı ile ülke geneli ortak sınavın farkı, sınıf sınıf konu listesi, tuzaklar ve son iki hafta planı.",
    date: "2026-10-23",
    tags: ["egitim", "calisma-teknikleri", "maarif-modeli", "meb"],
    readingMinutes: 9,
    relatedTopics: [
      "kumelerde-temel-kavramlar",
      "gercek-sayilar",
      "uslu-ifadeler-9",
      "koklu-ifadeler-9",
      "dik-ucgen-trigonometri-10",
      "sinus-kosinus-teoremi-10",
      "dortgenler-tyt",
      "ustel-fonksiyon",
      "logaritma-fonksiyonu",
      "logaritmali-denklemler",
    ],
    status: "published",
  },
  {
    slug: "ayt-trigonometri-soru-tipleri",
    title: "AYT'de Trigonometri Soruları: 4 Soru Tipi ve Her Birinin Tuzağı",
    description:
      "Trigonometri AYT'ye yılda ~4 soru getiriyor ve limit, türev, geometri sorularının içinde de karşına çıkıyor; 12. sınıflar ise konuyu bir yıl önce görüp bıraktı. Bölgeyle işaret seçme, esas ölçü ve indirgeme, toplam-fark ve kare alma, aralıkta kök toplamı — elle çözülmüş örnekler ve 3 haftalık tekrar planıyla.",
    date: "2026-10-05",
    tags: ["yks", "calisma-teknikleri", "egitim"],
    readingMinutes: 8,
    relatedTopics: [
      "birim-cember-ayt",
      "trigonometrik-fonksiyonlar-ayt",
      "trigonometrik-ozdeslikler-ayt",
      "trigonometrik-denklemler-ayt",
      "ucgende-trigonometri-ayt",
      "ozel-fonksiyon-turevleri",
    ],
    status: "published",
  },
  {
    slug: "ayt-integral-soru-tipleri",
    title: "AYT'de İntegral Soruları: 4 Soru Tipi ve Her Birinin Tuzağı",
    description:
      "İntegral, AYT'ye yılda ~4 soru getiren en istikrarlı bloklardan biri ve YKS 2027'de hâlâ sınavda; okulda ise 12. sınıfın son ünitesi. +C'yi koşuldan bulma, değişken değiştirmede sınır tuzağı, fonksiyon verilmeden belirli integral ve iki eğri arası alan — elle çözülmüş örnekler ve 4 haftalık çalışma sırasıyla.",
    date: "2026-09-24",
    tags: ["yks", "calisma-teknikleri", "egitim"],
    readingMinutes: 8,
    relatedTopics: [
      "integral-kavrami",
      "integral-degisken-degistirme",
      "belirli-integral-teoremi",
      "integralde-alan",
      "belirsiz-integral",
      "turev-alma-kurallari",
    ],
    status: "published",
  },
  {
    slug: "okul-doneminde-yks-matematik-calisma-plani",
    title: "Okul Açıldı: Hafta İçi 2 Saatle YKS Matematik Planı",
    description:
      "Sınava yaklaşık 39 hafta var ve bunun 35'i okul haftası. Günde 4 saatlik hayalî plan üçüncü haftada çökerken, korunabilen 2 saat 350 saat eder. Bloğun dakika dakika bölünüşü, MEB'in resmî 2026-2027 takvimine oturtulmuş dört evrelik yıl haritası, deneme ritmi ve üç satırlık yanlış defteri.",
    date: "2026-09-19",
    tags: ["yks", "calisma-teknikleri", "egitim"],
    readingMinutes: 8,
    relatedTopics: [
      "temel-kavramlar",
      "sayi-problemleri",
      "fonksiyon-kavrami-tyt",
      "limit-kavrami",
      "turevin-tanimi",
      "integral-kavrami",
    ],
    status: "published",
  },
  {
    slug: "11-sinif-matematik-maarif-modeli",
    title: "11. Sınıfa Maarif Modeli ile Başlıyorsun: Matematikte Ne Değişti?",
    description:
      "2026-2027'de Maarif Modeli 11. sınıfa geldi: MEB'in resmî programına göre 11. sınıf matematiği artık 5 tema ve 206 ders saati — üstel-logaritma 12'den indi, çember ve katı cisimler 12'ye taşındı. Ders saatlerinin gösterdiği takvim, ne geldi-ne gitti tablosu, elle çözülmüş iki örnek ve YKS 2028'e girecek ilk kuşak için somut bir 11. sınıf planı.",
    seoTitle: "11. Sınıf Matematik Maarif Modeli: Konular ve Değişenler",
    seoDescription:
      "Maarif Modeli'nde 11. sınıf matematik konuları: 5 tema, 206 ders saati. Logaritma 12'den indi, çember ve katı cisimler 12'ye gitti. Tablo, örnekler ve plan.",
    date: "2026-08-31",
    tags: ["maarif-modeli", "mufredat", "meb", "yks"],
    readingMinutes: 8,
    relatedTopics: [
      "trigonometrik-fonksiyonlar",
      "yonlu-acilar",
      "trigonometrik-denklemler",
      "ustel-fonksiyon",
      "logaritma-fonksiyonu",
      "logaritmali-denklemler",
    ],
    status: "published",
  },
  {
    slug: "yks-2027-matematik-hangi-konudan-baslamali",
    title: "YKS 2027 Matematik: Yıla Hangi Konudan Başlamalı?",
    description:
      "Ağustos bitiyor, okul açılıyor ve YKS 2027'ye yaklaşık 10 ayın var. Yılın en önemli kararı 'günde kaç saat' değil, 'hangi sırayla' — çünkü sınav her konuyu eşit ağırlıkta sormuyor. 2018–2025 gerçek sınavlarından çıkardığımız AYT ve TYT konu ağırlıklarıyla yılı doğru sıraya koyuyoruz; bir de Maarif paniğine dair net cevap: 2027'de integral hâlâ sınavda.",
    seoTitle: "YKS 2027 Matematik Konuları: Hangi Konudan Başlamalı?",
    seoDescription:
      "YKS 2027 matematikte hangi konu ne kadar soruluyor? 2018–2025 sınavlarından TYT ve AYT konu ağırlıkları, çalışma sırası ve net cevap: integral hâlâ sınavda.",
    date: "2026-08-13",
    tags: ["yks", "calisma-teknikleri", "maarif-modeli"],
    readingMinutes: 8,
    relatedTopics: [
      "dogru-analitik-ayt",
      "turevin-tanimi",
      "belirsiz-integral",
      "trigonometrik-fonksiyonlar",
      "yuzde-kar-zarar",
    ],
    status: "published",
  },
  {
    slug: "osym-nasil-soru-kurar",
    title: "ÖSYM Soruyu Nasıl Kurar? 280 Gerçek AYT Sorusunu Tek Tek İnceledik",
    description:
      "Herkes hangi konudan kaç soru çıktığını konuşuyor; kimse ÖSYM'nin soruyu nasıl kurduğunu konuşmuyor. 2018–2025 arasındaki yedi YKS'nin AYT matematik testini — 280 sorunun tamamını — tek tek inceleyip sınavın kendi tasarım mantığını çıkardık: aradığını doğrudan değil izini vermek, kavramları kaynaştırmak, zorluğu işlemde değil saklamada aramak, çözdüğünü sormamak ve kısıt cümlesi.",
    date: "2026-07-15",
    tags: ["yks", "calisma-teknikleri", "egitim"],
    readingMinutes: 9,
    relatedTopics: [
      "turevin-tanimi",
      "limit-kavrami",
      "sureklilik",
      "polinomlarda-bolme-ayt",
      "trigonometrik-ozdeslikler-ayt",
      "artan-azalan-ekstremum",
    ],
    status: "published",
  },
  {
    slug: "ayt-limit-soru-tipleri",
    title: "AYT'de Limit Soruları: 4 Soru Tipi ve Garanti Net Stratejisi",
    description:
      "Limit, AYT matematiğin en kural odaklı ve en cömert konularından biri; Maarif Modeli integrali çıkarıp merkeze türevi koyunca zemini olan limit iyice değerlendi. Yerine koyma, 0/0 belirsizliği, sonsuzda limit ve parçalı fonksiyon–süreklilik tiplerini elle çözülmüş örneklerle tek tek ele alıyoruz.",
    date: "2026-07-13",
    tags: ["yks", "calisma-teknikleri", "egitim"],
    readingMinutes: 8,
    relatedTopics: [
      "limit-kavrami",
      "limit-hesaplama",
      "sonsuzda-limit-asimptot",
      "sureklilik",
      "turevin-tanimi",
      "limit-ayt",
    ],
    status: "published",
  },
  {
    slug: "ayt-turev-soru-tipleri",
    title: "AYT'de Türev Nereden Çıkar? 4 Soru Tipi ve Çözüm Stratejisi",
    description:
      "Türev, AYT matematikte yılda ortalama ~4 soruyla yüksek ağırlıklı kümelerden biri ve Maarif Modeli integrali çıkarınca merkeze iyice oturuyor. Teğet, ekstremum, optimizasyon ve anlık değişim sorularını elle çözülmüş örneklerle tek tek ele alıyoruz.",
    date: "2026-07-11",
    tags: ["yks", "calisma-teknikleri", "egitim"],
    readingMinutes: 8,
    relatedTopics: [
      "turevin-tanimi",
      "turev-alma-kurallari",
      "teget-normal",
      "artan-azalan-ekstremum",
      "optimizasyon",
      "limit-kavrami",
    ],
    status: "published",
  },
  {
    slug: "tyt-matematik-problemleri-denklem-kurma",
    title: "TYT Problemlerinin Sırrı: Cümleyi Denkleme Çevirmek",
    description:
      "TYT'nin en büyük soru bloğu problemler ve öğrencilerin çoğu matematikte değil, okumada takılıyor. Cümleyi denkleme çeviren 4 adımlık yöntem, bir çeviri sözlüğü ve elle çözülmüş sayı, yaş ve hareket problemleriyle.",
    date: "2026-07-06",
    tags: ["calisma-teknikleri", "yks", "egitim"],
    readingMinutes: 7,
    relatedTopics: [
      "sayi-problemleri",
      "yas-isci-problemleri",
      "yuzde-kar-zarar",
      "hareket-problemleri",
      "oran-oranti-tyt",
      "temel-kavramlar",
    ],
    status: "published",
  },
  {
    slug: "yks-matematik-yaz-calisma-plani",
    title: "YKS 2027'ye Yazdan Başlayanlar Kazanır: 8 Haftalık Matematik Planı",
    description:
      "Temmuz-Ağustos'u boşa geçirme: TYT temellerinden AYT türevine, haftalık ritim, deneme takvimi ve en sık yapılan 5 hatayla, 12'ye geçenler için uygulanabilir bir yaz matematik planı.",
    date: "2026-07-05",
    tags: ["yks", "calisma-teknikleri", "egitim"],
    readingMinutes: 7,
    relatedTopics: [
      "temel-kavramlar",
      "sayi-problemleri",
      "fonksiyon-kavrami-tyt",
      "limit-kavrami",
      "turevin-tanimi",
      "turev-alma-kurallari",
    ],
    status: "published",
  },
  {
    slug: "maarif-modeli-matematik-mufredati",
    title: "Çıkararak Derinleşmek: Maarif Modeli Matematik Müfredatında Ne Değişti?",
    description:
      "Türkiye Yüzyılı Maarif Modeli ile matematik programı içerik temelli yapıdan beceri temelli yapıya geçti: beş alan becerisi, %35 sadeleştirme, integralin çıkarılması ve 'değişimin matematiği'.",
    seoTitle: "Maarif Modeli Matematik Müfredatı: Ne Değişti, Neler Kalktı?",
    seoDescription:
      "Maarif Modeli'nde matematikte ne değişti? Program yaklaşık %35 sadeleşti, integral çıkarıldı, limit ve türev genişledi. Beş alan becerisi ve değişen konular.",
    date: "2026-06-05",
    tags: ["maarif-modeli", "mufredat", "meb", "egitim"],
    readingMinutes: 8,
    relatedTopics: [
      "limit-kavrami",
      "turevin-tanimi",
      "belirsiz-integral",
      "integralde-alan",
      "polinom-kavrami-ayt",
      "trigonometrik-fonksiyonlar",
    ],
    status: "published",
  },
];

// ── Helpers ────────────────────────────────────────────────────────────────────

const byDateDesc = (a: BlogPost, b: BlogPost) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0);

export function getPost(slug: string): BlogPost | undefined {
  return POSTS.find((p) => p.slug === slug);
}

/** All published posts, newest first. */
export function publishedPosts(): BlogPost[] {
  return POSTS.filter((p) => p.status === "published").sort(byDateDesc);
}

export function getTag(slug: string): Tag | undefined {
  return TAGS.find((t) => t.slug === slug);
}

export function postsByTag(tagSlug: string): BlogPost[] {
  return publishedPosts().filter((p) => p.tags.includes(tagSlug));
}

/** Tags that have at least one published post, with their post counts. */
export function allTagsWithCounts(): { tag: Tag; count: number }[] {
  return TAGS.map((tag) => ({ tag, count: postsByTag(tag.slug).length })).filter(
    (t) => t.count > 0,
  );
}

/** Published posts that explicitly reference the given lesson slug. */
export function postsForTopic(topicSlug: string): BlogPost[] {
  return publishedPosts().filter((p) => p.relatedTopics?.includes(topicSlug));
}

/** Prev/next within the published timeline (newest first). */
export function siblingPosts(slug: string): { prev?: BlogPost; next?: BlogPost } {
  const list = publishedPosts();
  const i = list.findIndex((p) => p.slug === slug);
  if (i === -1) return {};
  // "prev" = older (further down the list), "next" = newer (further up).
  return { prev: list[i + 1], next: list[i - 1] };
}

/** Tag objects for a post (skips unknown slugs). */
export function tagsOf(post: BlogPost): Tag[] {
  return post.tags.map(getTag).filter(Boolean) as Tag[];
}
