// ─────────────────────────────────────────────────────────────
// EDITE AQUI: todos os dados do seu curso ficam neste arquivo.
// Preços, datas, instrutor e links abaixo são EXEMPLOS.
// ─────────────────────────────────────────────────────────────

export const course = {
  brand: "Doppler Neurovascular",
  turma: "Turma 2027",
  // Link do checkout (Hotmart, Eduzz, Kiwify, Stripe…). Enquanto ficar
  // "#investimento", os botões dos planos abrem o WhatsApp.
  checkoutUrl: "#investimento",
  // WhatsApp com DDI+DDD, só números. Ex.: "5511999999999"
  whatsapp: "5541991162112",
  installments: "ou em até 6x no cartão",
  // Link de convite do grupo de interessados (WhatsApp, Telegram…).
  // Enquanto vazio, o botão abre o WhatsApp do professor com mensagem pronta.
  groupUrl: "https://chat.whatsapp.com/EbEOhRHZDFHCdHkZXsuGTa",
  format: "Online, presencial e prática em pacientes reais",
  startDate: "Início em março de 2027",
  workload: "40h",
  modulesCount: "7",
};

export const venue = {
  name: "Hospital São Lucas",
  street: "Rua Generoso Marquês, 2022 – Centro",
  city: "Campo Largo – PR, 83601-050",
  photo: "hospital.jpg",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Hospital São Lucas, Rua Generoso Marquês, 2022, Campo Largo, PR"),
};

export const instructor = {
  name: "Dr. Diego de Borba Damasio",
  title: "Médico ultrassonografista",
  photo: "instrutor.jpg",
  registrations: [
    ["CRM-PR", "23.330"],
    ["RQE", "22.702"],
    ["RQE", "37.728"],
  ],
  credentials: [
    "Formado em Medicina pela Universidade Federal de Pelotas (UFPel), em 2006",
    "Título de Especialista em Ultrassonografia Geral, AMB/CBR (RQE 37.728)",
    "Título de Especialista em Ginecologia e Obstetrícia, AMB/FEBRASGO (RQE 22.702)",
  ],
  bio: "Médico há 20 anos e ultrassonografista desde a formatura, em 2006. Com dois títulos de especialista, reuniu neste curso o que a prática diária ensina sobre fazer um Doppler confiável: método, ajuste fino do aparelho e interpretação segura.",
};

export const plans = [
  {
    id: "online",
    name: "Online",
    description: "Todo o conteúdo teórico para estudar no seu ritmo.",
    price: "R$ 1.000",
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
        features: [
      "Tudo do plano Online",
      "1 dia inteiro de aula presencial com o professor",
      "No Hospital São Lucas, em Campo Largo (PR)",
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
        features: [
      "Tudo do plano Teórico + Presencial",
      "10 exames por aluno em pacientes reais, no Hospital São Lucas",
      "Doppler transcraniano, carótidas e vertebrais",
      "Professor ao seu lado em cada exame",
    ],
    popular: true,
  },
];

// Link do botão de cada plano: checkout, se houver; senão, WhatsApp com mensagem pronta.
export function planUrl(planName: string) {
  if (!course.checkoutUrl.startsWith("#")) return course.checkoutUrl
  const msg = `Olá! Tenho interesse no curso de Doppler, plano ${planName}.`
  return `https://wa.me/${course.whatsapp}?text=${encodeURIComponent(msg)}`
}

export function groupLink() {
  if (course.groupUrl) return course.groupUrl
  const msg = "Olá! Quero entrar no grupo gratuito de interessados no curso de Doppler."
  return `https://wa.me/${course.whatsapp}?text=${encodeURIComponent(msg)}`
}
