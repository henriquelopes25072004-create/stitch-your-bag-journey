import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { SocialProofScreen } from "@/components/croche/SocialProofScreen";
import { quizQuestions } from "@/lib/quiz";
import { Route } from "@/routes/index";

vi.mock("@/components/croche/QuizScreen", () => ({
  QuizScreen: ({
    question,
    onAnswer,
  }: {
    question: { id: string; title: string };
    onAnswer: (id: string, option: string) => void;
  }) => <button onClick={() => onAnswer(question.id, "a")}>{question.title}</button>,
}));

vi.mock("@/components/croche/AnalysisScreen", () => ({
  AnalysisScreen: ({ onComplete }: { onComplete: () => void }) => (
    <button onClick={onComplete}>Concluir análise</button>
  ),
}));

afterEach(cleanup);

describe("Etapa de prova social", () => {
  it("volta da primeira foto à oitava e avança da oitava à primeira", () => {
    render(<SocialProofScreen onContinue={vi.fn()} />);
    expect(screen.getByRole("img")).toHaveAccessibleName(
      "Criadora com sua bolsa de crochê — foto 1 de 8",
    );
    fireEvent.click(screen.getByRole("button", { name: "Foto anterior" }));
    expect(screen.getByRole("img")).toHaveAccessibleName(
      "Criadora com sua bolsa de crochê — foto 8 de 8",
    );
    fireEvent.click(screen.getByRole("button", { name: "Próxima foto" }));
    expect(screen.getByRole("img")).toHaveAccessibleName(
      "Criadora com sua bolsa de crochê — foto 1 de 8",
    );
  });

  it("permite escolher qualquer uma das oito fotos pelos indicadores", () => {
    render(<SocialProofScreen onContinue={vi.fn()} />);
    for (let index = 1; index <= 8; index++) {
      const indicator = screen.getByRole("button", { name: `Ver foto ${index}` });
      fireEvent.click(indicator);
      expect(indicator).toHaveAttribute("aria-current", "true");
      expect(screen.getByRole("img")).toHaveAccessibleName(
        `Criadora com sua bolsa de crochê — foto ${index} de 8`,
      );
    }
  });

  it("mostra a prova social após a décima resposta e só inicia a análise pelo botão", () => {
    const Component = Route.options.component;
    if (!Component) throw new Error("Tela inicial ausente");
    render(<Component />);
    fireEvent.click(
      screen.getAllByRole("button", {
        name: "Quero montar meu plano personalizado",
      })[0]!,
    );
    for (const question of quizQuestions) {
      fireEvent.click(screen.getByRole("button", { name: question.title }));
    }
    expect(
      screen.getByRole("heading", {
        name: "Elas Começaram do Zero e Hoje Criam Bolsas Incríveis!",
      }),
    ).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Concluir análise" })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Quero ver meu plano!" }));
    expect(screen.getByRole("heading", { name: "Parabéns!" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "VER MEU PLANO PERSONALIZADO" }));
    fireEvent.click(screen.getByRole("button", { name: "Concluir análise" }));
    expect(
      screen.getByRole("heading", { name: "Seu plano com foco em Renda Extra" }),
    ).toBeInTheDocument();
  });
});
