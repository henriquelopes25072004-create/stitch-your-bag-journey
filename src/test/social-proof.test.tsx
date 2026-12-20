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
      expect(screen.getByRole("img").getAttribute("src")).toContain(
        `croche-criadora-${index}.webp`,
      );
      expect(screen.getByRole("img")).toHaveAccessibleName(
        `Criadora com sua bolsa de crochê — foto ${index} de 8`,
      );
    }
  });

  it("mostra a prova social após a décima resposta e termina na oferta após a análise", () => {
    const Component = Route.options.component;
    if (!Component) throw new Error("Tela inicial ausente");
    render(<Component />);
    expect(screen.getByRole("img").getAttribute("src")).toContain("criadora-bolsas-croche.webp");
    expect(screen.queryByRole("heading", { name: "Quem já começou está amando" })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Quero receber meu plano personalizado" })).not.toBeInTheDocument();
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
    fireEvent.click(screen.getByRole("button", { name: "Concluir análise" }));
    expect(screen.getByRole("heading", { name: "Parabéns!" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "QUERO COMEÇAR AGORA" })).toHaveAttribute("href", "#oferta");
    const books = [
      ["Catálogo com 30 Modelos de Bolsas", "catalogo"],
      ["Guia de Materiais para Iniciantes", "materiais"],
      ["Calculadora de Precificação", "precificacao"],
      ["Guia para Divulgar suas Criações", "divulgacao"],
    ] as const;
    for (const [name, cover] of books) {
      const card = screen.getByRole("heading", { name }).closest("article");
      expect(card?.querySelector("img")).toHaveAttribute("src", `/bonus/${cover}.webp`);
    }
    const preview = screen.getByRole("img", { name: /Área de membros de Bolsas de Crochê/ });
    expect(preview.nextElementSibling).toBe(screen.getByText("Formação Completa + 4 Bônus"));
    expect(screen.getByRole("link", { name: "QUERO COMPRAR A FORMAÇÃO" })).toBeInTheDocument();
  });
});
