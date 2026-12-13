// ─────────────────────────────────────────────────────────────
// EDITE AQUI: todos os dados do seu curso ficam neste arquivo.
// Preços, datas, instrutor e links abaixo são EXEMPLOS.
// ─────────────────────────────────────────────────────────────

export const course = {
  brand: "Doppler Neurovascular",
  turma: "Turma 2027",
  // Link do checkout (Hotmart, Eduzz, Kiwify, Stripe…)
  checkoutUrl: "#investimento",
  // WhatsApp com DDI+DDD, só números. Ex.: "5511999999999"
  whatsapp: "",
  format: "Aulas online + encontro prático presencial",
  startDate: "Início em março de 2027",
  workload: "40h",
  modulesCount: "7",
};

export const instructor = {
  name: "Nome do Instrutor",
  title: "Médico(a) · Neurossonologia",
  credentials: [
    "Formação e títulos do instrutor",
    "Atuação em neurossonologia e ultrassom vascular",
    "Experiência no ensino de Doppler",
  ],
  bio: "Escreva aqui um parágrafo curto sobre sua trajetória, onde você atua e por que criou este curso. Duas a quatro frases são suficientes.",
};

export const plans = [
  {
    id: "online",
    name: "Online",
    description: "Todo o conteúdo teórico e os casos clínicos, no seu ritmo.",
    price: "R$ 1.497",
    installments: "ou 12x de R$ 154,83",
    features: [
      "7 módulos em vídeo",
      "Biblioteca de casos com laudos comentados",
      "Material de apoio em PDF",
      "Acesso por 12 meses",
      "Certificado de conclusão",
    ],
    popular: false,
  },
  {
    id: "completo",
    name: "Online + Hands-on",
    description: "O curso completo com treino prático supervisionado no aparelho.",
    price: "R$ 2.997",
    installments: "ou 12x de R$ 309,96",
    features: [
      "Tudo do plano Online",
      "Encontro prático presencial em grupo pequeno",
      "Treino de janelas transcranianas e carótidas",
      "Discussão de casos ao vivo",
      "Certificado com carga prática",
    ],
    popular: true,
  },
];
