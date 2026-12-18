// Template content for a fictional yoga studio.
// Every client-specific fact lives here: swap this file per client and the
// page, metadata, footer and splash follow.

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com";

export const STUDIO = {
  name: "Estúdio Mareia",
  tagline: "Yoga | Pilates | Bem-estar",
  teacher: "Inês",
  maxClassSize: 10,
  // PLACEHOLDER: address, postal code, WhatsApp and Instagram are template
  // values. Replace with the client's real details before going live.
  address: "Rua Exemplo, 100",
  locality: "Porto",
  postalCode: "4000-000",
  whatsappDisplay: "+351 912 345 678",
  whatsappUrl: "https://wa.me/351912345678",
  instagramHandle: "@estudiomareia",
  instagramUrl: "https://www.instagram.com/estudiomareia/",
  mapsQuery: "Porto, Portugal",
} as const;

export const NAV_LINKS = [
  { label: "Aulas", href: "#aulas" },
  { label: "O Estúdio", href: "#our-story" },
  { label: "Horários", href: "#schedule" },
  { label: "Preços", href: "#precos" },
  { label: "Contacto", href: "#contact" },
];

export type Program = {
  id: string;
  title: string;
  whatIs: string;
  forWho: string;
  schedule: string;
};

export const PROGRAMS: Program[] = [
  {
    id: "hatha",
    title: "Hatha Yoga",
    whatIs:
      "A base tradicional do yoga: posturas mantidas com calma, respiração consciente e atenção ao momento presente.",
    forWho:
      "Para quem quer ganhar flexibilidade, foco e tranquilidade. Não precisas de experiência nem de seres flexível.",
    schedule: "Segunda e Quarta, às 9h30 e 19h00.",
  },
  {
    id: "pilates",
    title: "Pilates",
    whatIs: "Movimentos controlados e precisos que fortalecem o centro do corpo e melhoram o alinhamento.",
    forWho: "Para quem quer mais força, melhor postura e menos tensão nas costas, com pouco impacto nas articulações.",
    schedule: "Terça e Quinta, às 9h30 e 18h30.",
  },
  {
    id: "kids",
    title: "Yoga Kids",
    whatIs: "Yoga adaptado às crianças, com histórias, jogos e respiração, sempre de forma lúdica.",
    forWho: "Para crianças dos 5 aos 10 anos descobrirem o corpo, a concentração e a calma.",
    schedule: "Quarta, às 17h30.",
  },
  {
    id: "relax",
    title: "Relaxamento",
    whatIs: "Uma aula guiada de relaxamento profundo e meditação, deitado no tapete, sem esforço físico.",
    forWho: "Para quem precisa de abrandar, dormir melhor ou simplesmente fechar o dia com calma.",
    schedule: "Terça e Quinta, às 20h00.",
  },
];

export type ScheduleRow = { time: string; course: string };

export const WEEK: { day: string; classes: ScheduleRow[] }[] = [
  {
    day: "Segunda",
    classes: [
      { time: "9h30", course: "Hatha Yoga" },
      { time: "19h00", course: "Hatha Yoga" },
    ],
  },
  {
    day: "Terça",
    classes: [
      { time: "9h30", course: "Pilates" },
      { time: "18h30", course: "Pilates" },
      { time: "20h00", course: "Relaxamento" },
    ],
  },
  {
    day: "Quarta",
    classes: [
      { time: "9h30", course: "Hatha Yoga" },
      { time: "17h30", course: "Yoga Kids" },
      { time: "19h00", course: "Hatha Yoga" },
    ],
  },
  {
    day: "Quinta",
    classes: [
      { time: "9h30", course: "Pilates" },
      { time: "18h30", course: "Pilates" },
      { time: "20h00", course: "Relaxamento" },
    ],
  },
];

export const SCHEDULE_NOTE = "Sexta e sábado: workshops e aulas especiais, anunciados no Instagram.";

export type Principle = { title: string; description: string };

export const PRINCIPLES: Principle[] = [
  {
    title: "Sem pressa",
    description: "Cada aula tem o seu tempo. Praticamos com atenção, sem competição nem comparação.",
  },
  {
    title: "Respiração primeiro",
    description: "A respiração guia o movimento. É por aí que o corpo abranda e a mente acalma.",
  },
  {
    title: "Turmas pequenas",
    description: `No máximo ${STUDIO.maxClassSize} alunos por aula, para que cada pessoa tenha acompanhamento próximo.`,
  },
  {
    title: "Para todas as idades",
    description: "Do Yoga Kids às turmas de adultos, há uma prática à medida de cada fase da vida.",
  },
  {
    title: "Descansar também conta",
    description: "Relaxamento e meditação fazem parte da prática. Sair mais leve é tão importante como sair mais forte.",
  },
];

export type FAQ = { question: string; answer: string };

export const FAQS: FAQ[] = [
  {
    question: "Nunca pratiquei. Posso começar?",
    answer:
      "Claro. Todas as turmas são abertas a todos os níveis e as posturas têm sempre alternativas. Vais ao teu ritmo, em turmas pequenas.",
  },
  {
    question: "Preciso de trazer tapete?",
    answer: "Não. O estúdio tem tapetes e acessórios para todos. Se preferires o teu, és bem-vindo/a a trazê-lo.",
  },
  {
    question: "Que roupa devo usar?",
    answer: "Roupa confortável que te deixe mexer à vontade. Pratica-se descalço, por isso não precisas de calçado.",
  },
  {
    question: "Sou pouco flexível. Isso impede-me de praticar?",
    answer: "Não. A flexibilidade vem com a prática, não é o bilhete de entrada.",
  },
  {
    question: "A partir de que idade há aulas para crianças?",
    answer: "O Yoga Kids é para crianças dos 5 aos 10 anos. A partir daí podem juntar-se às turmas de adultos.",
  },
  {
    question: "Onde fica o estúdio?",
    answer: `${STUDIO.address}, ${STUDIO.postalCode} ${STUDIO.locality}.`,
  },
  {
    question: "Como marco a minha aula?",
    answer: `Fala connosco por WhatsApp (${STUDIO.whatsappDisplay}) ou por mensagem no Instagram ${STUDIO.instagramHandle}. Ajudamos-te a escolher a turma certa.`,
  },
];

export type Testimonial = { quote: string; name: string; role: string };

// Generic template entries. Replace with the client's real reviews (with
// permission) before going live.
export const TESTIMONIALS: Testimonial[] = [
  {
    quote: "Comecei sem qualquer experiência e senti-me à vontade desde a primeira aula. As turmas pequenas fazem toda a diferença.",
    name: "Marta",
    role: "Hatha Yoga",
  },
  {
    quote: "O Pilates ajudou-me imenso com as dores de costas. Saio sempre com o corpo mais leve.",
    name: "João",
    role: "Pilates",
  },
  {
    quote: "A aula de relaxamento à noite tornou-se o meu momento da semana. Durmo muito melhor desde que comecei.",
    name: "Ana",
    role: "Relaxamento",
  },
];

export type Plan = {
  id: string;
  title: string;
  price: string;
  period: string;
  description: string;
};

// PLACEHOLDER: template prices. Replace with the client's real plans before
// going live.
export const PLANS: Plan[] = [
  {
    id: "uma",
    title: "Uma aula por semana",
    price: "45 €",
    period: "por mês",
    description: "Uma aula fixa à escolha, na modalidade e no horário que te derem jeito.",
  },
  {
    id: "duas",
    title: "Duas aulas por semana",
    price: "65 €",
    period: "por mês",
    description: "Duas aulas fixas por semana, com liberdade para alternar entre Yoga e Pilates.",
  },
  {
    id: "livre",
    title: "Aulas sem limite",
    price: "85 €",
    period: "por mês",
    description: "Todas as aulas do horário, mais as sessões de relaxamento ao fim do dia.",
  },
];

export const PLANS_NOTE =
  "Aula avulso 12 €. Yoga Kids 35 € por mês. A primeira aula experimental é gratuita e não há fidelização.";
