import type { TopicSoruTipleri } from "./types";

// VERİ TOPLAMA, YORUMLAMA VE DEĞERLENDİRME (10. sınıf · İstatistiksel
// Araştırma Süreci). Araştırma adımları, evren ve örneklem, nicel–kategorik
// değişken, yanlı örneklem, yönlendirici soru ve genelleme. Arketipler MEB
// programındaki öğrenme çıktılarından ve okul sınavlarının alışılmış soru
// kalıplarından çıkarıldı (ÖSYM kataloğundan değil). Ordered easy→hard.
const kb: TopicSoruTipleri = {
  slug: "veri-surec-10",
  durum: "taslak",
  tipler: [
    {
      id: "surec10-01-adimlar",
      ad: "Araştırma sürecinin adımlarını sıralama",
      aciklama:
        "Bir araştırmada yapılan işler karışık verilir ve doğru sıraya konması istenir. Süreç dört adımdır: soruyu belirleme, veri toplama, bulgulara ulaşma (özetleme) ve değerlendirme.",
      yontem: [
        "Her işin hangi adıma ait olduğunu belirle.",
        "Soru her zaman en başta, yorum ve sınırlılıklar en sonda yer alır.",
        "Anket ve ölçüm veri toplamadır; tablo, grafik ve ortalama bulgulara ulaşmadır.",
        "İşleri bu sıraya göre diz.",
      ],
      celdiriciler: [
        { hata: "Soru belirlemeden veri toplamayla başlamak", uretir: "II, I, IV, III" },
        { hata: "Grafik çizmeyi veri toplamadan önce yazmak", uretir: "I, IV, II, III" },
        { hata: "Yorumu grafikten önce yapmak", uretir: "I, II, III, IV" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "Bir araştırmada şu işler yapılmıştır: I. \"Okulumuzdaki öğrenciler günde kaç saat uyuyor?\" sorusu belirlendi. II. 120 öğrenciye anket uygulandı. III. Sonuçlar yorumlanıp sınırlılıkları yazıldı. IV. Uyku sürelerinin ortalaması hesaplanıp grafiği çizildi. Bu işleri araştırma sürecine göre sıralayınız.",
        cevap: "I (soru) → II (veri toplama) → IV (bulgulara ulaşma) → III (değerlendirme)",
      },
    },
    {
      id: "surec10-02-evren-orneklem",
      ad: "Evren ve örneklemi belirleme",
      aciklama:
        "Bir araştırma anlatılır; evrenin ve örneklemin ne olduğu sorulur. Evren, hakkında sonuç çıkarılmak istenen grubun tamamıdır; örneklem, bu grubun içinden veri toplanan kısımdır.",
      yontem: [
        "Araştırma sorusunun kimler hakkında olduğunu bul: bu evrendir.",
        "Kimlerden gerçekten veri toplandığını bul: bu örneklemdir.",
        "Örneklemin evrenin içinden seçildiğini kontrol et.",
      ],
      celdiriciler: [
        { hata: "Evren ile örneklemi yer değiştirmek", uretir: "Evren 400 öğrenci, örneklem 12 000 öğrenci" },
        { hata: "Evreni gereğinden geniş almak", uretir: "Evren: ülkedeki bütün lise öğrencileri" },
        { hata: "Ölçülen özelliği evren sanmak", uretir: "Evren: uyku süreleri" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "Bir ilçedeki 12 000 lise öğrencisinin günlük uyku süresini araştırmak için rastgele seçilen 400 öğrenciye anket uygulanmıştır. Bu araştırmanın evrenini ve örneklemini yazınız.",
        cevap: "Evren: ilçedeki 12 000 lise öğrencisi. Örneklem: anket uygulanan 400 öğrenci",
      },
    },
    {
      id: "surec10-03-nicel-kategorik",
      ad: "Nicel mi, kategorik mi?",
      aciklama:
        "Verilen değişkenlerin nicel (sayısal) mi yoksa kategorik (nitel) mi olduğu sorulur. Ölçülen ya da sayılan ve üzerinde işlem yapmanın anlamlı olduğu değişkenler niceldir; grup ya da etiket bildirenler kategoriktir. Rakamla yazılan her şey nicel değildir.",
      yontem: [
        "Değişkenin değerlerini düşün: sayı mı, grup adı mı?",
        "Sayıysa \"bu sayıların ortalamasını almak anlamlı mı?\" diye sor.",
        "Anlamlıysa nicel; değilse (forma numarası, posta kodu) kategorik.",
      ],
      celdiriciler: [
        { hata: "Rakamla yazıldığı için forma numarasını nicel saymak", uretir: "Nicel: kardeş sayısı, boy, forma numarası" },
        { hata: "Tam sayı olduğu için kardeş sayısını kategorik saymak", uretir: "Nicel: yalnız boy" },
        { hata: "İki türü yer değiştirmek", uretir: "Nicel: kan grubu, forma numarası" },
      ],
      zorluk: "Kolay",
      sikCikar: true,
      ornek: {
        soru: "Bir sporcu anketinde şu değişkenler yer alıyor: kardeş sayısı, kan grubu, boy uzunluğu, forma numarası. Bunları nicel ve kategorik olarak sınıflandırınız.",
        cevap: "Nicel: kardeş sayısı, boy uzunluğu. Kategorik: kan grubu, forma numarası (numara yalnız bir etikettir)",
      },
    },
    {
      id: "surec10-04-yanli-orneklem",
      ad: "Yanlı örneklemi fark etme",
      aciklama:
        "Bir veri toplama biçimi anlatılır ve uygun olup olmadığı sorulur. Örneklem evreni temsil etmiyorsa, yani bazı kesimler fazla ya da eksik yer alıyorsa yanlıdır; sonuç gerçeği olduğundan yüksek ya da düşük gösterir.",
      yontem: [
        "Evreni belirle.",
        "Verinin nerede, ne zaman ve kimlerden toplandığına bak.",
        "Bu grubun evrenin tamamına benzeyip benzemediğini sorgula.",
        "Benzemiyorsa hangi kesimin fazla temsil edildiğini ve sonucun hangi yöne kaydığını yaz.",
      ],
      celdiriciler: [
        { hata: "Kişi sayısı yeterli diye örneklemi uygun bulmak", uretir: "Uygundur; 100 kişi yeterlidir" },
        { hata: "Yanlılığın yönünü ters söylemek", uretir: "Sonuç olduğundan düşük çıkar" },
        { hata: "Sorunu yalnız örneklem büyüklüğünde aramak", uretir: "200 kişiye sorulsa uygun olurdu" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "Bir okuldaki öğrencilerin ayda kaç kitap okuduğunu öğrenmek isteyen bir araştırmacı, anketi öğle arasında kütüphanede bulunan 100 öğrenciye uygulamıştır. Bu örneklem uygun mudur?",
        cevap: "Uygun değildir. Kütüphanedeki öğrenciler kitap okumaya daha yatkındır; örneklem yanlıdır ve sonuç olduğundan yüksek çıkar",
      },
    },
    {
      id: "surec10-05-yonlendirici-soru",
      ad: "Yönlendirici anket sorusu",
      aciklama:
        "Bir anket sorusu verilir; sorunlu olup olmadığı ve nasıl düzeltileceği sorulur. İçinde yargı, övgü ya da beklenen cevabı sezdiren ifade bulunan soru yönlendiricidir ve yanlı veri üretir.",
      yontem: [
        "Soruda sıfat, yargı ya da \"değil mi?\" gibi onay bekleyen ifade ara.",
        "Bu ifadenin cevabı hangi yöne çektiğini söyle.",
        "Soruyu yargısız, yalın biçimde yeniden yaz.",
      ],
      celdiriciler: [
        { hata: "Soruyu açık ve anlaşılır bulup sorun görmemek", uretir: "Soru uygundur" },
        { hata: "Sorunu sorunun uzunluğunda aramak", uretir: "Soru kısaltılmalıdır" },
        { hata: "Düzeltirken yargıyı ters yöne çevirmek", uretir: "\"Yorucu ödevler azaltılmalı mı?\"" },
      ],
      zorluk: "Orta",
      sikCikar: false,
      ornek: {
        soru: "\"Öğrencilerin başarısını artıran ödevlerin sayısı artırılmalı mıdır?\" anket sorusu neden sorunludur? Soruyu düzeltiniz.",
        cevap: "\"Başarıyı artıran\" ifadesi cevabı \"evet\"e yönlendirir. Düzeltilmiş hâli: \"Ödev sayısı hakkında ne düşünüyorsunuz: artırılmalı, aynı kalmalı, azaltılmalı?\"",
      },
    },
    {
      id: "surec10-06-genelleme",
      ad: "Sonuç hangi gruba genellenebilir?",
      aciklama:
        "Küçük ya da tek bir yerden alınmış örneklemle varılan sonucun çok daha geniş bir gruba yayılması verilir; değerlendirmenin doğru olup olmadığı sorulur. Sonuç ancak örneklemin temsil ettiği gruba genellenebilir.",
      yontem: [
        "Örneklemin kimlerden oluştuğunu yaz.",
        "Sonucun hangi grup için söylendiğine bak.",
        "Örneklem o grubu temsil ediyor mu diye sor.",
        "Etmiyorsa sonucun yalnız hangi grup için geçerli olduğunu belirt.",
      ],
      celdiriciler: [
        { hata: "Yüzde yüksek diye genellemeyi doğru bulmak", uretir: "Doğrudur; %70 büyük bir çoğunluktur" },
        { hata: "Sonucu hiçbir grup için geçerli saymamak", uretir: "Bu veriden hiçbir sonuç çıkmaz" },
        { hata: "Tek sınıftan bütün okula genellemek", uretir: "Okulun %70'i kahvaltı yapıyor" },
      ],
      zorluk: "Orta",
      sikCikar: true,
      ornek: {
        soru: "Bir okulun 10-A sınıfındaki 30 öğrenciye yapılan ankette öğrencilerin %70'inin her sabah kahvaltı yaptığı bulunmuştur. \"Şehirdeki lise öğrencilerinin %70'i her sabah kahvaltı yapıyor.\" sonucu doğru bir değerlendirme midir?",
        cevap: "Hayır. Tek bir sınıf şehirdeki lise öğrencilerini temsil etmez; sonuç yalnız 10-A sınıfı için geçerlidir",
      },
    },
    {
      id: "surec10-07-buyukluk-yetmez",
      ad: "Büyük ama gönüllü örneklem ile küçük ama rastgele örneklem",
      aciklama:
        "İki araştırma karşılaştırılır: birinde çok sayıda kişi kendi isteğiyle katılmıştır, diğerinde daha az kişi rastgele seçilmiştir. Güvenilirliği sayı tek başına belirlemez; gönüllü katılım belirli görüşteki kişileri öne çıkarır.",
      yontem: [
        "Her araştırmada katılımcıların nasıl seçildiğine bak.",
        "\"İsteyen katılsın\" yönteminde kimlerin katılmaya daha istekli olacağını düşün.",
        "Rastgele seçimin her kesime eşit şans verdiğini hatırla.",
        "Rastgele ve temsil edici olanı, daha küçük olsa da daha güvenilir say.",
      ],
      celdiriciler: [
        { hata: "Kişi sayısı çok olanı daha güvenilir saymak", uretir: "İnternet anketi; 50 000 kişi katılmış" },
        { hata: "İki araştırmayı eşit güvenilir bulmak", uretir: "İkisi de aynı ölçüde güvenilirdir" },
        { hata: "Rastgele seçimi \"gelişigüzel, özensiz\" diye yorumlamak", uretir: "Rastgele seçim güvenilir değildir" },
      ],
      zorluk: "Zor",
      sikCikar: false,
      ornek: {
        soru: "Bir şehirde yeni otopark düzenlemesi hakkında iki araştırma yapılmıştır. Birincisinde bir haber sitesindeki ankete 50 000 kişi kendi isteğiyle katılmış, ikincisinde şehir nüfusundan rastgele seçilen 1 000 kişiyle görüşülmüştür. Hangisinin sonucu şehir halkının görüşünü daha iyi yansıtır?",
        cevap: "İkincisi. Rastgele seçilen 1 000 kişi şehri temsil eder; gönüllü ankete konuyla ilgili güçlü görüşü olanlar daha çok katılır (öz-seçim yanlılığı)",
      },
    },
  ],
};

export default kb;
