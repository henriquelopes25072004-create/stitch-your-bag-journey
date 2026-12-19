import { useEffect, useState } from "react";
import { Check, Sparkles } from "lucide-react";

import { questionOrder } from "@/lib/quiz";

import { Brand } from "./Brand";

const messages = [
  "Analisando seu nível e tempo disponível...",
  "Selecionando os modelos de bolsa ideais para o seu perfil...",
  "Finalizando seu plano personalizado!",
];

interface AnalysisScreenProps {
  onComplete: () => void;
}

export function AnalysisScreen({ onComplete }: AnalysisScreenProps) {
  const [messageIndex, setMessageIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const startedAt = Date.now();
    const progressTimer = window.setInterval(() => {
      const next = Math.min(100, Math.round(((Date.now() - startedAt) / 2800) * 100));
      setProgress(next);
      if (next === 100) window.clearInterval(progressTimer);
    }, 50);
    const secondMessage = window.setTimeout(() => setMessageIndex(1), 1000);
    const thirdMessage = window.setTimeout(() => setMessageIndex(2), 2000);
    const completion = window.setTimeout(onComplete, 3000);

    return () => {
      window.clearInterval(progressTimer);
      window.clearTimeout(secondMessage);
      window.clearTimeout(thirdMessage);
      window.clearTimeout(completion);
    };
  }, [onComplete]);

  return (
    <main className="flex min-h-screen items-center justify-center quiz-editorial bg-background px-5 py-10">
      <div className="w-full max-w-lg text-center">
        <div className="flex justify-center">
          <Brand />
        </div>

        <div className="mx-auto mt-12 w-full rounded-[2rem] border border-primary/10 bg-card px-6 py-10 shadow-hero sm:px-10 sm:py-12">
          <span className="mx-auto flex size-20 animate-analysis-pulse items-center justify-center rounded-full bg-secondary text-primary">
            <Sparkles className="size-9" strokeWidth={1.6} aria-hidden="true" />
          </span>

          <p className="mt-8 text-xs font-extrabold uppercase tracking-[0.16em] text-primary-light">
            Preparando tudo para você
          </p>
          <h1
            key={messageIndex}
            aria-live="polite"
            className="mx-auto mt-3 min-h-16 max-w-sm animate-screen-enter  text-2xl leading-snug text-primary sm:text-3xl font-heading font-normal"
          >
            {messages[messageIndex]}
          </h1>

          <div className="mx-auto mt-7 w-full max-w-sm">
            <div className="mb-2 flex items-center justify-between text-sm font-bold text-primary">
              <span>Carregando seu plano...</span>
              <span className="tabular-nums" aria-hidden="true">{progress}%</span>
            </div>
            <div
              className="h-3 w-full overflow-hidden rounded-full bg-primary/10"
              role="progressbar"
              aria-label="Analisando suas respostas"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={progress}
            >
              <div
                className="h-full rounded-full bg-cta transition-[width] duration-75 ease-linear motion-reduce:transition-none"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>

        <p className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground">
          <Check className="size-4 text-cta" aria-hidden="true" />
          Suas {questionOrder.length} respostas foram registradas
        </p>
      </div>
    </main>
  );
}
