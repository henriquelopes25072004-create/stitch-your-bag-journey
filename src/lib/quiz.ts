export const questionOrder = [
  "level",
  "motivation",
  "style",
  "time",
  "fear",
  "investment",
] as const;

export type QuestionId = (typeof questionOrder)[number];
export type OptionId = "a" | "b" | "c" | "d";
export type QuizAnswers = Partial<Record<QuestionId, OptionId>>;

export type QuizIcon =
  | "sprout"
  | "stitches"
  | "medal"
  | "heart"
  | "income"
  | "relax"
  | "gift"
  | "orders"
  | "daily"
  | "elegant"
  | "tote"
  | "variety"
  | "minutes"
  | "hourglass"
  | "weekend"
  | "flexible"
  | "help"
  | "finish"
  | "materials"
  | "sales"
  | "economy"
  | "complete";

export interface QuizOption {
  id: OptionId;
  label: string;
  icon: QuizIcon;
}

export interface QuizQuestion {
  id: QuestionId;
  eyebrow: string;
  title: string;
  options: QuizOption[];
}

export const quizQuestions: QuizQuestion[] = [
  {
    id: "level",
    eyebrow: "Seu ponto de partida",
    title: "Qual é o seu nível hoje com crochê ou artesanato?",
    options: [
      {
        id: "a",
        label: "Nunca fiz nada parecido, quero começar do zero absoluto",
        icon: "sprout",
      },
      {
        id: "b",
        label: "Já fiz alguns pontos básicos, mas nunca finalizei uma bolsa",
        icon: "stitches",
      },
      {
        id: "c",
        label: "Já faço crochê, mas quero melhorar o acabamento e vender mais",
        icon: "medal",
      },
      {
        id: "d",
        label: "Só amo bolsas artesanais e quero aprender a fazer as minhas",
        icon: "heart",
      },
    ],
  },
  {
    id: "motivation",
    eyebrow: "Seu maior desejo",
    title: "O que mais te motiva a aprender a fazer bolsas de crochê agora?",
    options: [
      {
        id: "a",
        label: "Ter uma renda extra trabalhando de casa no meu ritmo",
        icon: "income",
      },
      {
        id: "b",
        label: "Relaxar a mente e ter um hobby gostoso no tempo livre",
        icon: "relax",
      },
      {
        id: "c",
        label: "Fazer bolsas exclusivas para mim e presentear quem eu amo",
        icon: "gift",
      },
      {
        id: "d",
        label: "Juntar relaxamento + venda por encomenda",
        icon: "orders",
      },
    ],
  },
  {
    id: "style",
    eyebrow: "Seu estilo",
    title: "Qual estilo de bolsa você mais gostaria de dominar primeiro?",
    options: [
      {
        id: "a",
        label: "Bolsas práticas do dia a dia (tiracolo / transversal)",
        icon: "daily",
      },
      {
        id: "b",
        label: "Bolsas estruturadas e elegantes para passeios ou festas",
        icon: "elegant",
      },
      {
        id: "c",
        label: "Bolsas amplas e versáteis (estilo tote / praia / rotina)",
        icon: "tote",
      },
      {
        id: "d",
        label: "Quero variedade para testar o que vende mais rápido",
        icon: "variety",
      },
    ],
  },
  {
    id: "time",
    eyebrow: "Sua rotina",
    title: "Quanto tempo livre por dia você consegue dedicar às suas peças?",
    options: [
      {
        id: "a",
        label: "De 20 a 30 minutinhos por dia (enquanto descanso ou vejo TV)",
        icon: "minutes",
      },
      {
        id: "b",
        label: "Cerca de 1 hora por dia em dias alternados",
        icon: "hourglass",
      },
      {
        id: "c",
        label: "Tenho mais tempo aos finais de semana",
        icon: "weekend",
      },
      {
        id: "d",
        label: "Meu tempo varia, preciso de um passo a passo fácil de retomar",
        icon: "flexible",
      },
    ],
  },
  {
    id: "fear",
    eyebrow: "Sua maior dúvida",
    title: "Qual é o seu maior receio na hora de fazer uma bolsa de crochê?",
    options: [
      {
        id: "a",
        label: "Achar os pontos difíceis ou me embolar no começo",
        icon: "help",
      },
      {
        id: "b",
        label: "A bolsa ficar torta, mole ou sem acabamento bonito",
        icon: "finish",
      },
      {
        id: "c",
        label: "Não saber quais fios e materiais escolher",
        icon: "materials",
      },
      {
        id: "d",
        label: "Não conseguir vender depois que estiver pronta",
        icon: "sales",
      },
    ],
  },
  {
    id: "investment",
    eyebrow: "Seu começo ideal",
    title: "Como você prefere começar sua jornada nas bolsas de crochê?",
    options: [
      {
        id: "a",
        label: "Começando simples e econômico, sem gastar muito de cara",
        icon: "economy",
      },
      {
        id: "b",
        label: "Querendo o passo a passo completo com bônus para já lucrar mais rápido",
        icon: "complete",
      },
    ],
  },
];

const focusByOption: Record<OptionId, string> = {
  a: "Renda Extra",
  b: "Hobby e Terapia",
  c: "Bolsas Exclusivas",
  d: "Relaxamento e Vendas",
};

const introByOption: Record<OptionId, string> = {
  a: "Um caminho enxuto para criar peças bonitas, ganhar confiança e transformar seu crochê em uma fonte de renda no seu ritmo.",
  b: "Um momento só seu para desacelerar, criar com as mãos e terminar cada peça com orgulho.",
  c: "Um passo a passo para transformar fios em bolsas exclusivas, cheias de significado e com o seu estilo.",
  d: "O equilíbrio entre um hobby gostoso e a possibilidade de vender por encomenda, sem pressão.",
};

const levelByOption: Record<OptionId, string> = {
  a: "Começando do zero",
  b: "Pontos básicos",
  c: "Nível intermediário",
  d: "Entusiasta de bolsas",
};

const rhythmByOption: Record<OptionId, string> = {
  a: "20–30 min por dia",
  b: "1h em dias alternados",
  c: "Aos finais de semana",
  d: "No seu ritmo, sem pressão",
};

const styleByOption: Record<OptionId, string> = {
  a: "Tiracolo para o dia a dia",
  b: "Bolsas estruturadas",
  c: "Tote ampla e versátil",
  d: "Modelos variados",
};

const fearByOption: Record<OptionId, string> = {
  a: "Você vai dominar os pontos no seu tempo, com demonstrações curtas e um passo a passo que não deixa você se perder no começo.",
  b: "Você vai aprender técnicas de estruturação, tensão dos pontos e acabamento para criar bolsas firmes, alinhadas e com acabamento profissional.",
  c: "Você vai saber exatamente quais fios, agulhas e acessórios escolher para cada modelo, sem desperdiçar dinheiro em material errado.",
  d: "Você vai aprender a apresentar, precificar e divulgar suas peças para transformar as bolsas prontas em encomendas.",
};

const startByOption: Record<"a" | "b", string> = {
  a: "Como você prefere começar sem gastar muito, seu plano prioriza materiais acessíveis e uma lista enxuta para praticar sem pesar no bolso.",
  b: "Como você quer acelerar, seu plano já reúne o caminho completo e os bônus para adiantar a produção e as primeiras vendas.",
};

export function getResultProfile(answers: QuizAnswers) {
  const motivation = answers.motivation ?? "a";
  const investment = answers.investment === "b" ? "b" : "a";

  return {
    focus: focusByOption[motivation],
    intro: introByOption[motivation],
    level: levelByOption[answers.level ?? "a"],
    rhythm: rhythmByOption[answers.time ?? "a"],
    style: styleByOption[answers.style ?? "a"],
    fearMessage: fearByOption[answers.fear ?? "a"],
    startMessage: startByOption[investment],
  };
}
