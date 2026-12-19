import { act, cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { AnalysisScreen } from "@/components/croche/AnalysisScreen";
import { questionOrder } from "@/lib/quiz";

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe("Carregamento do plano", () => {
  it("avança de 0 a 100% antes de concluir a análise", () => {
    vi.useFakeTimers();
    const onComplete = vi.fn();
    render(<AnalysisScreen onComplete={onComplete} />);
    const bar = screen.getByRole("progressbar", { name: "Analisando suas respostas" });
    expect(bar).toHaveAttribute("aria-valuenow", "0");
    expect(screen.getByText(`Suas ${questionOrder.length} respostas foram registradas`)).toBeInTheDocument();

    act(() => { vi.advanceTimersByTime(1000); });
    expect(bar).toHaveAttribute("aria-valuenow", "36");
    expect(screen.getByText("Selecionando os modelos de bolsa ideais para o seu perfil...")).toBeInTheDocument();

    act(() => { vi.advanceTimersByTime(1800); });
    expect(bar).toHaveAttribute("aria-valuenow", "100");
    expect(screen.getByText("100%")).toBeInTheDocument();
    expect(onComplete).not.toHaveBeenCalled();

    act(() => { vi.advanceTimersByTime(200); });
    expect(onComplete).toHaveBeenCalledTimes(1);
  });

  it("cancela os temporizadores ao sair da etapa", () => {
    vi.useFakeTimers();
    const onComplete = vi.fn();
    const { unmount } = render(<AnalysisScreen onComplete={onComplete} />);
    unmount();
    act(() => { vi.advanceTimersByTime(3000); });
    expect(onComplete).not.toHaveBeenCalled();
  });
});
