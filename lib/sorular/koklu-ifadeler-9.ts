import type { TopicQuiz } from "./types";

// koklu-ifadeler-9 — generated ÖSYM-style questions, each independently
// re-solved and checked (single correct option) before shipping.
const quiz: TopicQuiz = {
  slug: "koklu-ifadeler-9",
  questions: [
    {
      id: "koklu-ifadeler-9-01",
      difficulty: "Kolay",
      prompt: "$\\sqrt{6}\\cdot\\sqrt{24}$ işleminin sonucu kaçtır?",
      options: ["$12$", "$18$", "$30$", "$6\\sqrt{6}$", "$12\\sqrt{2}$"],
      correct: 0,
      solution: ["Aynı dereceden kökler tek kök altında çarpılır: $\\sqrt{6}\\cdot\\sqrt{24}=\\sqrt{6\\cdot 24}=\\sqrt{144}$.", "$\\sqrt{144}=12$ çünkü $12^2=144$.", "Doğru cevap A."],
      answer: "$\\sqrt{6}\\cdot\\sqrt{24}=\\sqrt{144}=12$.",
    },
    {
      id: "koklu-ifadeler-9-02",
      difficulty: "Kolay",
      prompt: "$\\sqrt{(-6)^2}+\\sqrt[3]{-27}$ işleminin sonucu kaçtır?",
      options: ["$9$", "$-9$", "$3$", "$-3$", "$0$"],
      correct: 2,
      solution: ["$\\sqrt{(-6)^2}=\\sqrt{36}=|-6|=6$ (karekök negatif olamaz).", "$\\sqrt[3]{-27}=-3$ çünkü $(-3)^3=-27$.", "Topla: $6+(-3)=3$.", "Doğru cevap C."],
      answer: "$\\sqrt{(-6)^2}=6$ ve $\\sqrt[3]{-27}=-3$ olduğundan sonuç $6-3=3$.",
    },
    {
      id: "koklu-ifadeler-9-03",
      difficulty: "Orta",
      prompt: "$\\sqrt{275}+\\sqrt{99}-\\sqrt{176}$ işleminin sonucu aşağıdakilerden hangisidir?",
      options: ["$4\\sqrt{11}$", "$\\sqrt{198}$", "$12\\sqrt{11}$", "$6\\sqrt{11}$", "$8\\sqrt{11}$"],
      correct: 0,
      solution: ["Her köklüyü sadeleştir: $\\sqrt{275}=\\sqrt{25\\cdot 11}=5\\sqrt{11}$.", "$\\sqrt{99}=\\sqrt{9\\cdot 11}=3\\sqrt{11}$ ve $\\sqrt{176}=\\sqrt{16\\cdot 11}=4\\sqrt{11}$.", "Benzer köklüleri işle: $(5+3-4)\\sqrt{11}=4\\sqrt{11}$.", "Doğru cevap A."],
      answer: "$5\\sqrt{11}+3\\sqrt{11}-4\\sqrt{11}=4\\sqrt{11}$.",
    },
    {
      id: "koklu-ifadeler-9-04",
      difficulty: "Orta",
      prompt: "$\\dfrac{4}{\\sqrt{7}-\\sqrt{3}}$ ifadesinin paydası rasyonel yapıldığında elde edilen sonuç aşağıdakilerden hangisidir?",
      options: ["$\\sqrt{7}-\\sqrt{3}$", "$\\sqrt{7}+\\sqrt{3}$", "$\\dfrac{\\sqrt{7}+\\sqrt{3}}{2}$", "$4\\sqrt{7}+4\\sqrt{3}$", "$2(\\sqrt{7}-\\sqrt{3})$"],
      correct: 1,
      solution: ["Paydanın eşleniği $\\sqrt{7}+\\sqrt{3}$'tür. Pay ve paydayı bununla çarp: $\\dfrac{4}{\\sqrt{7}-\\sqrt{3}}\\cdot\\dfrac{\\sqrt{7}+\\sqrt{3}}{\\sqrt{7}+\\sqrt{3}}=\\dfrac{4(\\sqrt{7}+\\sqrt{3})}{(\\sqrt{7})^2-(\\sqrt{3})^2}$.", "Paydayı hesapla: $7-3=4$.", "Sadeleştir: $\\dfrac{4(\\sqrt{7}+\\sqrt{3})}{4}=\\sqrt{7}+\\sqrt{3}$.", "Doğru cevap B."],
      answer: "Eşlenikle çarpılınca payda $4$ olur ve sonuç $\\sqrt{7}+\\sqrt{3}$'tür.",
    },
    {
      id: "koklu-ifadeler-9-06",
      difficulty: "Zor",
      prompt: "$\\sqrt{3}\\approx 1{,}7$ alındığına göre, $\\sqrt{12}+\\sqrt{75}$ ifadesinin yaklaşık değeri kaçtır?",
      options: ["$11{,}9$", "$8{,}5$", "$14{,}79$", "$5{,}1$", "$17{,}0$"],
      correct: 0,
      solution: ["Köklüleri sadeleştir: $\\sqrt{12}=\\sqrt{4\\cdot 3}=2\\sqrt{3}$ ve $\\sqrt{75}=\\sqrt{25\\cdot 3}=5\\sqrt{3}$.", "Benzer köklüleri topla: $2\\sqrt{3}+5\\sqrt{3}=7\\sqrt{3}$.", "$\\sqrt{3}\\approx 1{,}7$ yaz: $7\\cdot 1{,}7=11{,}9$.", "Doğru cevap A."],
      answer: "$\\sqrt{12}+\\sqrt{75}=7\\sqrt{3}\\approx 7\\cdot 1{,}7=11{,}9$.",
    },
    {
      id: "koklu-ifadeler-9-07",
      difficulty: "Orta",
      prompt: "$125^{\\frac{2}{3}}-16^{\\frac{3}{4}}$ işleminin sonucu kaçtır?",
      options: ["$3$", "$4$", "$17$", "$19$", "$33$"],
      correct: 2,
      solution: ["Tabanları kuvvet olarak yaz: $125=5^3$ ve $16=2^4$.", "$125^{\\frac{2}{3}}=\\left(5^3\\right)^{\\frac{2}{3}}=5^2=25$.", "$16^{\\frac{3}{4}}=\\left(2^4\\right)^{\\frac{3}{4}}=2^3=8$.", "Çıkar: $25-8=17$.", "Doğru cevap C."],
      answer: "$125^{\\frac{2}{3}}-16^{\\frac{3}{4}}=25-8=17$.",
    },
    {
      id: "koklu-ifadeler-9-08",
      difficulty: "Zor",
      prompt: "$\\sqrt[4]{8}\\cdot\\sqrt[12]{8}$ işleminin sonucu aşağıdakilerden hangisidir?",
      options: ["$\\sqrt[16]{64}$", "$\\sqrt[12]{64}$", "$2$", "$2\\sqrt{2}$", "$8$"],
      correct: 2,
      solution: ["Dereceler farklı; $\\text{EKOK}(4,12)=12$'de eşitle: $\\sqrt[4]{8}=\\sqrt[12]{8^3}$.", "Tek kök altında çarp: $\\sqrt[12]{8^3}\\cdot\\sqrt[12]{8}=\\sqrt[12]{8^4}$.", "Dereceyi sadeleştir: $\\sqrt[12]{8^4}=\\sqrt[3]{8}=2$.", "Doğru cevap C."],
      answer: "$\\sqrt[4]{8}\\cdot\\sqrt[12]{8}=\\sqrt[12]{8^4}=\\sqrt[3]{8}=2$.",
    },
    {
      id: "koklu-ifadeler-9-09",
      difficulty: "Zor",
      prompt: "$a=\\sqrt[4]{6}$, $b=\\sqrt[3]{4}$ ve $c=\\sqrt{2}$ olduğuna göre aşağıdaki sıralamalardan hangisi doğrudur?",
      options: ["$a<b<c$", "$a<c<b$", "$b<a<c$", "$c<a<b$", "$c<b<a$"],
      correct: 3,
      solution: ["$\\text{EKOK}(4,3,2)=12$. Üç kökü de $12.$ dereceden yaz.", "$a=\\sqrt[12]{6^3}=\\sqrt[12]{216}$, $b=\\sqrt[12]{4^4}=\\sqrt[12]{256}$, $c=\\sqrt[12]{2^6}=\\sqrt[12]{64}$.", "Kök içlerini karşılaştır: $64<216<256$, yani $c<a<b$.", "Doğru cevap D."],
      answer: "$64<216<256$ olduğundan $c<a<b$.",
    },
  ],
};

export default quiz;
