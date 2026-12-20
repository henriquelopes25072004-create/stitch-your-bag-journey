import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { TrainingPreviewScreen } from "@/components/croche/TrainingPreviewScreen";

beforeEach(() => {
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
});
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

function currentPhoto(number: number) {
  return screen.getByRole("img", { name: `Inspiração de bolsa ${number} de 10` });
}

describe("Carrossel de bolsas da etapa Parabéns", () => {
  it("navega pelas dez fotos na ordem enviada e faz loop pelas setas", () => {
    render(<TrainingPreviewScreen answers={{}} />);
    for (let number = 1; number <= 10; number++) {
      expect(currentPhoto(number).getAttribute("src")).toContain(
        `bolsa-resultado-${String(number).padStart(2, "0")}.webp`,
      );
      expect(screen.getByRole("button", { name: `Ver modelo ${number}` })).toHaveAttribute("aria-current", "true");
      fireEvent.click(screen.getByRole("button", { name: "Próximo modelo" }));
    }
    expect(currentPhoto(1)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Modelo anterior" }));
    expect(currentPhoto(10)).toBeInTheDocument();
  });

  it("permite selecionar cada foto pelos dez indicadores", () => {
    render(<TrainingPreviewScreen answers={{}} />);
    for (let number = 1; number <= 10; number++) {
      fireEvent.click(screen.getByRole("button", { name: `Ver modelo ${number}` }));
      expect(currentPhoto(number)).toBeInTheDocument();
    }
  });

  it("troca de foto com gestos horizontais e mantém a foto durante rolagem vertical", () => {
    render(<TrainingPreviewScreen answers={{}} />);
    const frame = currentPhoto(1).parentElement!;
    const swipe = (x: number, y: number) => {
      fireEvent.touchStart(frame, { touches: [{ clientX: 200, clientY: 200 }] });
      fireEvent.touchEnd(frame, { changedTouches: [{ clientX: x, clientY: y }] });
    };
    swipe(100, 210);
    expect(currentPhoto(2)).toBeInTheDocument();
    swipe(300, 210);
    expect(currentPhoto(1)).toBeInTheDocument();
    swipe(190, 300);
    expect(currentPhoto(1)).toBeInTheDocument();
    swipe(300, 210);
    expect(currentPhoto(10)).toBeInTheDocument();
  });
});