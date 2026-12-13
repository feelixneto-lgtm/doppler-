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
  format: "Online, presencial e prática em pacientes reais",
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
    description: "Todo o conteúdo teórico para estudar no seu ritmo.",
    price: "R$ 1.000",
    installments: "",
    features: [
      "Todas as aulas online",
      "Material didático",
    ],
    popular: false,
  },
  {
    id: "presencial",
    name: "Teórico + Presencial",
    description: "Um dia inteiro de aula presencial com o professor, aprendendo a usar o aparelho.",
    price: "R$ 1.500",
    installments: "",
    features: [
      "Tudo do plano Online",
      "1 dia inteiro de aula presencial com o professor",
      "Como ajustar e usar o aparelho na prática",
      "Data do encontro a confirmar",
    ],
    popular: false,
  },
  {
    id: "pratico",
    name: "Teórico + Presencial + Prático",
    description: "Faça exames em pacientes reais com o professor ao seu lado.",
    price: "R$ 3.000",
    installments: "",
    features: [
      "Tudo do plano Teórico + Presencial",
      "10 exames por aluno em pacientes reais",
      "Doppler transcraniano, carótidas e vertebrais",
      "Professor ao seu lado em cada exame",
    ],
    popular: true,
  },
];
