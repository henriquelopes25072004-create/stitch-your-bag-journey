import { statSync } from "node:fs";
import { join } from "node:path";
import { cleanup, fireEvent, render } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";

import { LandingScreen } from "@/components/croche/LandingScreen";
import { SocialProofScreen } from "@/components/croche/SocialProofScreen";
import { TrainingPreviewScreen } from "@/components/croche/TrainingPreviewScreen";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

it("inclui as 26 imagens do quiz no projeto, sem depender da hospedagem do Lovable", () => {
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
  const { container, getAllByRole } = render(
    <>
      <LandingScreen onStart={vi.fn()} />
      <SocialProofScreen onContinue={vi.fn()} />
      <TrainingPreviewScreen answers={{}} />
    </>,
  );

  const sources = new Set<string>();
  for (const button of getAllByRole("button", { name: /^Ver (foto|modelo) \d+$/ })) {
    fireEvent.click(button);
    container.querySelectorAll("img").forEach((image) => sources.add(image.getAttribute("src") ?? ""));
  }

  expect(sources.size).toBe(26);
  for (const src of sources) {
    // O Vite resolve imports em /src e serve os arquivos de public na raiz.
    expect(src).toMatch(/^\/(?!\/)/);
    const file = join(src.startsWith("/src/") ? "." : "public", src);
    expect(statSync(file).size, file).toBeGreaterThan(0);
  }
});
