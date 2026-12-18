import { describe, expect, it } from "vitest";

import { getResultProfile, questionOrder, quizQuestions, type OptionId, type QuizAnswers } from "@/lib/quiz";

const baseAnswers: QuizAnswers = {
  level: "a",
  motivation: "a",
  style: "a",
  time: "a",
  fear: "a",
  investment: "a",
};

describe("Personalização do plano", () => {
  it.each([
    ["a", "Renda Extra"],
    ["b", "Hobby e Bem-estar"],
    ["c", "Bolsas Exclusivas"],
    ["d", "Relaxamento e Vendas"],
  ] as const)("usa a motivação %s para definir o foco", (motivation, focus) => {
    const profile = getResultProfile({ ...baseAnswers, motivation });
    expect(profile.focus).toBe(focus);
  });

  it("resume o nível escolhido na primeira pergunta", () => {
    expect(getResultProfile({ ...baseAnswers, level: "c" }).level).toBe("Nível intermediário");
  });

  it("resume o ritmo escolhido na sexta pergunta", () => {
    expect(getResultProfile({ ...baseAnswers, time: "c" }).rhythm).toBe("Aos finais de semana");
  });

  it("resume o estilo escolhido na terceira pergunta", () => {
    expect(getResultProfile({ ...baseAnswers, style: "b" }).style).toBe("Bolsas estruturadas");
  });

  it.each(["a", "b", "c", "d"] as OptionId[])(
    "responde ao receio %s com uma orientação específica",
    (fear) => {
      const profile = getResultProfile({ ...baseAnswers, fear });
      expect(profile.fearMessage).toBeTruthy();
      expect(profile.fearMessage).not.toBe(
        getResultProfile({ ...baseAnswers, fear: fear === "a" ? "b" : "a" }).fearMessage,
      );
    },
  );

  it("adapta a orientação inicial ao investimento escolhido", () => {
    const economical = getResultProfile({ ...baseAnswers, investment: "a" });
    const complete = getResultProfile({ ...baseAnswers, investment: "b" });
    expect(economical.startMessage).toContain("materiais acessíveis");
    expect(complete.startMessage).toContain("bônus");
  });
});

it("mantém dez perguntas em ordem e personaliza as quatro novas respostas", () => {
 expect(questionOrder).toHaveLength(10);
 expect(quizQuestions.map(q => q.id)).toEqual([...questionOrder]);
 const p = getResultProfile({attempt:"b", supplies:"a", purpose:"c", achievement:"d"});
 expect(p.experience).toBe("Tentei com vídeos gratuitos");
 expect(p.supplies).toBe("Ainda não tenho materiais");
 expect(p.purpose).toBe("Vender por encomenda");
 expect(p.achievement).toBe("Conseguir minhas primeiras vendas");
});
