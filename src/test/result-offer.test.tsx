import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ResultScreen } from "@/components/croche/ResultScreen";

function renderResult() {
  render(<ResultScreen answers={{}} />);
}

describe("Tela final de resultado e oferta", () => {
  it("exibe exatamente cinco conteúdos do treinamento e quatro bônus", () => {
    renderResult();

    expect(screen.getAllByTestId("training-item")).toHaveLength(5);
    expect(screen.getAllByText(/^Bônus 0[1-4]$/)).toHaveLength(4);
  });

  it("faz o carrossel de dez modelos girar em loop nos dois sentidos", () => {
    renderResult();
    const images = screen.getAllByAltText(/Modelo de bolsa de crochê/);

    expect(images).toHaveLength(10);
    expect(images[0]).toHaveAttribute("aria-hidden", "false");

    fireEvent.click(screen.getByRole("button", { name: "Modelo anterior" }));
    expect(images[9]).toHaveAttribute("aria-hidden", "false");

    fireEvent.click(screen.getByRole("button", { name: "Próximo modelo" }));
    expect(images[0]).toHaveAttribute("aria-hidden", "false");

    fireEvent.click(screen.getByRole("button", { name: "Ver modelo 6" }));
    expect(images[5]).toHaveAttribute("aria-hidden", "false");
  });

  it("usa o mesmo destino de checkout nos dois botões de compra", () => {
    renderResult();
    const checkoutLinks = screen.getAllByRole("link", { name: /Quero/ });

    expect(checkoutLinks).toHaveLength(2);
    checkoutLinks.forEach((link) => expect(link).toHaveAttribute("href", "#checkout"));
  });

  it("abre as respostas do FAQ em acordeão", () => {
    renderResult();
    const question = screen.getByText("Preciso ter experiência com crochê?");

    fireEvent.click(question);

    expect(question.closest("details")).toHaveAttribute("open");
  });
});
