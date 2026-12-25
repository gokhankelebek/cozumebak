import type { TopicQuiz } from "./types";

// cokgenler-11 — original questions written for the 11. sınıf Çokgenler lesson.
const quiz: TopicQuiz = {
  slug: "cokgenler-11",
  questions: [
    {
      id: "cokgenler-11-01",
      difficulty: "Kolay",
      prompt: "Çokgenlerle ilgili üç ifade veriliyor. **I.** Bir iç açısı $180°$'den büyük olan çokgen içbükeydir. **II.** Dışbükey bir çokgenin bütün iç açıları geniş açıdır. **III.** Dışbükey bir çokgenin bütün köşegenleri iç bölgesindedir. Bu ifadelerden hangileri doğrudur?",
      options: ["Yalnız I", "Yalnız III", "I ve II", "I ve III", "I, II ve III"],
      correct: 3,
      solution: [
        "I doğrudur: içbükey demek için $180°$'den büyük **bir** iç açı yeter.",
        "II yanlıştır. Karşıt örnek karedir: dışbükeydir, ama iç açıları $90°$'dir. Dışbükey çokgende iç açıların $180°$'den küçük olması yeter.",
        "III doğrudur: bütün köşegenlerin iç bölgede kalması, dışbükey çokgenin ölçütlerinden biridir.",
      ],
      answer: "I ve III",
    },
    {
      id: "cokgenler-11-02",
      difficulty: "Orta",
      prompt: "Dışbükey bir çokgenin bir köşesinden çizilen köşegen sayısı, toplam köşegen sayısının $\\dfrac{1}{11}$'idir. Bu çokgenin kenar sayısı kaçtır?",
      options: ["$11$", "$19$", "$22$", "$25$", "$44$"],
      correct: 2,
      solution: [
        "Kenar sayısı $n$ olsun. Bir köşeden $n-3$, toplam $\\dfrac{n(n-3)}{2}$ köşegen çizilir.",
        "Verilen bilgiyi yaz: $n-3=\\dfrac{1}{11}\\cdot\\dfrac{n(n-3)}{2}=\\dfrac{n(n-3)}{22}$.",
        "Köşegen olduğundan $n-3\\neq 0$'dır. İki tarafı $n-3$'e böl: $1=\\dfrac{n}{22}\\Rightarrow n=22$.",
      ],
      answer: "$22$",
    },
    {
      id: "cokgenler-11-03",
      difficulty: "Orta",
      prompt: "Düzgün bir çokgenin bir iç açısı, bir dış açısından $108°$ büyüktür. Bu çokgenin kenar sayısı kaçtır?",
      options: ["$5$", "$10$", "$12$", "$18$", "$20$"],
      correct: 1,
      solution: [
        "Bir dış açı $x$ olsun. Bir iç açı $x+108°$ olur.",
        "Aynı köşedeki iç ve dış açının toplamı $180°$'dir: $x+x+108°=180°\\Rightarrow 2x=72°\\Rightarrow x=36°$.",
        "Dış açılar toplamı $360°$'dir ve düzgün çokgende dış açılar eşittir: $n=\\dfrac{360°}{36°}=10$.",
      ],
      answer: "$10$",
    },
    {
      id: "cokgenler-11-04",
      difficulty: "Orta",
      prompt: "Kenar sayısı çift olan düzgün bir çokgende, simetri eksenlerinden tam $12$ tanesi iki köşeden geçiyor. Bu çokgenin toplam köşegen sayısı kaçtır?",
      options: ["$54$", "$126$", "$252$", "$276$", "$504$"],
      correct: 2,
      solution: [
        "Kenar sayısı $n$ çift ise karşılıklı iki köşeden geçen $\\dfrac{n}{2}$ simetri ekseni vardır.",
        "$\\dfrac{n}{2}=12\\Rightarrow n=24$.",
        "Toplam köşegen sayısı: $\\dfrac{24\\cdot 21}{2}=\\dfrac{504}{2}=252$.",
      ],
      answer: "$252$",
    },
    {
      id: "cokgenler-11-05",
      difficulty: "Orta",
      prompt: "Uzun köşegeni $28\\,\\text{cm}$ olan düzgün altıgenin alanı kaç $\\text{cm}^2$'dir?",
      options: ["$49\\sqrt{3}$", "$147\\sqrt{3}$", "$196\\sqrt{3}$", "$294\\sqrt{3}$", "$1176\\sqrt{3}$"],
      correct: 3,
      solution: [
        "Düzgün altıgende uzun köşegen, kenarın iki katıdır: $2a=28\\Rightarrow a=14$.",
        "Altıgen, kenarı $14\\,\\text{cm}$ olan $6$ eşkenar üçgenden oluşur. Bir üçgenin alanı: $\\dfrac{14^2\\sqrt{3}}{4}=\\dfrac{196\\sqrt{3}}{4}=49\\sqrt{3}$.",
        "Altıgenin alanı: $6\\cdot 49\\sqrt{3}=294\\sqrt{3}\\ \\text{cm}^2$.",
      ],
      answer: "$294\\sqrt{3}$",
    },
    {
      id: "cokgenler-11-06",
      difficulty: "Zor",
      prompt: "$13$ istasyon, dışbükey bir çokgenin köşelerindedir. Komşu olmayan her iki istasyon arasına düz bir kablo çekilmiştir. Eski istasyonların yeri değişmeden iki istasyon daha ekleniyor ve köşeleri $15$ istasyon olan dışbükey bir çokgen oluşuyor. Aynı kural uygulandığında kablo sayısı kaç artar?",
      options: ["$24$", "$25$", "$26$", "$27$", "$50$"],
      correct: 1,
      solution: [
        "Komşu olmayan iki köşeyi birleştiren her kablo bir köşegendir. Kablo sayısı, toplam köşegen sayısıdır.",
        "İlk durumda: $\\dfrac{13\\cdot 10}{2}=65$ kablo.",
        "Son durumda: $\\dfrac{15\\cdot 12}{2}=90$ kablo.",
        "Artış: $90-65=25$.",
      ],
      answer: "$25$",
    },
  ],
};

export default quiz;
