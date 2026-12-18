export const questionOrder = [
  "level",
  "motivation",
  "style",
  "attempt",
  "fear",
  "time",
  "supplies",
  "purpose",
  "achievement",
  "investment"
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
    "id": "level",
    "eyebrow": "Seu ponto de partida",
    "title": "Qual é sua experiência com crochê?",
    "options": [
      {
        "id": "a",
        "label": "Nunca fiz crochê",
        "icon": "sprout"
      },
      {
        "id": "b",
        "label": "Conheço alguns pontos básicos",
        "icon": "stitches"
      },
      {
        "id": "c",
        "label": "Já faço peças e quero evoluir",
        "icon": "medal"
      },
      {
        "id": "d",
        "label": "Faço outros artesanatos, mas não crochê",
        "icon": "heart"
      }
    ]
  },
  {
    "id": "motivation",
    "eyebrow": "Seu maior desejo",
    "title": "O que você mais deseja conquistar com o crochê?",
    "options": [
      {
        "id": "a",
        "label": "Uma renda extra trabalhando de casa",
        "icon": "income"
      },
      {
        "id": "b",
        "label": "Um hobby para relaxar",
        "icon": "relax"
      },
      {
        "id": "c",
        "label": "Bolsas exclusivas para mim e para presentear",
        "icon": "gift"
      },
      {
        "id": "d",
        "label": "Um hobby que também possa gerar renda",
        "icon": "orders"
      }
    ]
  },
  {
    "id": "style",
    "eyebrow": "Seu estilo",
    "title": "Qual tipo de bolsa você gostaria de aprender a fazer?",
    "options": [
      {
        "id": "a",
        "label": "Bolsas práticas para o dia a dia",
        "icon": "daily"
      },
      {
        "id": "b",
        "label": "Bolsas elegantes e estruturadas",
        "icon": "elegant"
      },
      {
        "id": "c",
        "label": "Bolsas grandes, estilo tote ou praia",
        "icon": "tote"
      },
      {
        "id": "d",
        "label": "Vários modelos diferentes",
        "icon": "variety"
      }
    ]
  },
  {
    "id": "attempt",
    "eyebrow": "Sua experiência",
    "title": "Você já tentou aprender crochê antes?",
    "options": [
      {
        "id": "a",
        "label": "Ainda não, seria minha primeira vez",
        "icon": "sprout"
      },
      {
        "id": "b",
        "label": "Tentei com vídeos gratuitos",
        "icon": "help"
      },
      {
        "id": "c",
        "label": "Já fiz aulas ou cursos",
        "icon": "medal"
      },
      {
        "id": "d",
        "label": "Aprendi por conta própria",
        "icon": "stitches"
      }
    ]
  },
  {
    "id": "fear",
    "eyebrow": "Seu maior desafio",
    "title": "O que mais dificulta seu aprendizado hoje?",
    "options": [
      {
        "id": "a",
        "label": "Entender os pontos e acompanhar as aulas",
        "icon": "help"
      },
      {
        "id": "b",
        "label": "Conseguir um acabamento bonito",
        "icon": "finish"
      },
      {
        "id": "c",
        "label": "Escolher os materiais certos",
        "icon": "materials"
      },
      {
        "id": "d",
        "label": "Saber como vender minhas peças",
        "icon": "sales"
      }
    ]
  },
  {
    "id": "time",
    "eyebrow": "Sua rotina",
    "title": "Quanto tempo você consegue dedicar ao crochê?",
    "options": [
      {
        "id": "a",
        "label": "20 a 30 minutos por dia",
        "icon": "minutes"
      },
      {
        "id": "b",
        "label": "Uma hora em dias alternados",
        "icon": "hourglass"
      },
      {
        "id": "c",
        "label": "Aos finais de semana",
        "icon": "weekend"
      },
      {
        "id": "d",
        "label": "Meu tempo varia bastante",
        "icon": "flexible"
      }
    ]
  },
  {
    "id": "supplies",
    "eyebrow": "Seus materiais",
    "title": "Qual é sua situação atual com os materiais?",
    "options": [
      {
        "id": "a",
        "label": "Ainda não tenho materiais",
        "icon": "sprout"
      },
      {
        "id": "b",
        "label": "Tenho fios ou agulhas, mas faltam itens",
        "icon": "materials"
      },
      {
        "id": "c",
        "label": "Já tenho o básico para começar",
        "icon": "stitches"
      },
      {
        "id": "d",
        "label": "Tenho materiais e quero escolher melhor",
        "icon": "finish"
      }
    ]
  },
  {
    "id": "purpose",
    "eyebrow": "Seus planos",
    "title": "O que você gostaria de fazer com suas bolsas prontas?",
    "options": [
      {
        "id": "a",
        "label": "Usar minhas próprias bolsas",
        "icon": "daily"
      },
      {
        "id": "b",
        "label": "Presentear pessoas especiais",
        "icon": "gift"
      },
      {
        "id": "c",
        "label": "Vender por encomenda",
        "icon": "sales"
      },
      {
        "id": "d",
        "label": "Experimentar um pouco de tudo",
        "icon": "variety"
      }
    ]
  },
  {
    "id": "achievement",
    "eyebrow": "Sua conquista",
    "title": "Qual conquista deixaria você mais realizada?",
    "options": [
      {
        "id": "a",
        "label": "Finalizar minha primeira bolsa",
        "icon": "sprout"
      },
      {
        "id": "b",
        "label": "Criar peças com acabamento profissional",
        "icon": "medal"
      },
      {
        "id": "c",
        "label": "Ter um momento criativo só meu",
        "icon": "relax"
      },
      {
        "id": "d",
        "label": "Conseguir minhas primeiras vendas",
        "icon": "income"
      }
    ]
  },
  {
    "id": "investment",
    "eyebrow": "Seu começo ideal",
    "title": "Como você prefere começar seu aprendizado?",
    "options": [
      {
        "id": "a",
        "label": "Com o essencial e um investimento menor",
        "icon": "economy"
      },
      {
        "id": "b",
        "label": "Com a formação completa e os bônus",
        "icon": "complete"
      }
    ]
  }
];

const focusByOption: Record<OptionId, string> = {
  a: "Renda Extra",
  b: "Hobby e Bem-estar",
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
  d: "Iniciante no crochê",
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
  b: "Como você prefere a formação completa, vale conhecer os conteúdos e bônus antes de escolher.",
};

export function getResultProfile(answers: QuizAnswers) {
  const motivation = answers.motivation ?? "a";
  const investment = answers.investment === "b" ? "b" : "a";

  const pick = (id: QuestionId) => quizQuestions.find(q => q.id === id)?.options.find(o => o.id === answers[id])?.label;
  return {
    experience: pick("attempt"),
    supplies: pick("supplies"),
    purpose: pick("purpose"),
    achievement: pick("achievement"),
    focus: focusByOption[motivation],
    intro: introByOption[motivation],
    level: levelByOption[answers.level ?? "a"],
    rhythm: rhythmByOption[answers.time ?? "a"],
    style: styleByOption[answers.style ?? "a"],
    fearMessage: fearByOption[answers.fear ?? "a"],
    startMessage: startByOption[investment],
  };
}
