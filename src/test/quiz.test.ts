import { describe, expect, it } from "vitest";

import { getResultProfile, type OptionId, type QuizAnswers } from "@/lib/quiz";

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
    ["b", "Hobby e Terapia"],
    ["c", "Bolsas Exclusivas"],
    ["d", "Relaxamento e Vendas"],
  ] as const)("usa a motivação %s para definir o foco", (motivation, focus) => {
    const profile = getResultProfile({ ...baseAnswers, motivation });
    expect(profile.focus).toBe(focus);
  });

  it("resume o nível escolhido na primeira pergunta", () => {
    expect(getResultProfile({ ...baseAnswers, level: "c" }).level).toBe("Nível intermediário");
  });

  it("resume o ritmo escolhido na quarta pergunta", () => {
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
