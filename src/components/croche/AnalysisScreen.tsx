import { useEffect, useState } from "react";
import { Check, Sparkles } from "lucide-react";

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

  useEffect(() => {
    const secondMessage = window.setTimeout(() => setMessageIndex(1), 1000);
    const thirdMessage = window.setTimeout(() => setMessageIndex(2), 2000);
    const completion = window.setTimeout(onComplete, 3000);

    return () => {
      window.clearTimeout(secondMessage);
      window.clearTimeout(thirdMessage);
      window.clearTimeout(completion);
    };
  }, [onComplete]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-secondary/60 px-5 py-10">
      <div className="w-full max-w-lg text-center">
        <div className="flex justify-center">
          <Brand />
        </div>

        <div className="mx-auto mt-12 w-full rounded-[2rem] border border-primary/10 bg-card px-6 py-10 shadow-hero sm:px-10 sm:py-12">
          <div
            className="relative mx-auto size-40"
            role="progressbar"
            aria-label="Analisando suas respostas"
          >
            <svg className="size-full -rotate-90" viewBox="0 0 120 120" aria-hidden="true">
              <circle
                cx="60"
                cy="60"
                r="52"
                fill="none"
                stroke="var(--color-secondary)"
                strokeWidth="8"
              />
              <circle
                className="analysis-ring"
                cx="60"
                cy="60"
                r="52"
                fill="none"
                stroke="var(--color-cta)"
                strokeLinecap="round"
                strokeWidth="8"
                pathLength="100"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="flex size-20 animate-analysis-pulse items-center justify-center rounded-full bg-secondary text-primary">
                <Sparkles className="size-9" strokeWidth={1.6} aria-hidden="true" />
              </span>
            </div>
          </div>

          <p className="mt-8 text-xs font-extrabold uppercase tracking-[0.16em] text-primary-light">
            Preparando tudo para você
          </p>
          <h1
            key={messageIndex}
            aria-live="polite"
            className="mx-auto mt-3 min-h-16 max-w-sm animate-screen-enter  text-2xl leading-snug text-primary sm:text-3xl font-heading font-bold uppercase"
          >
            {messages[messageIndex]}
          </h1>

          <div className="mx-auto mt-7 flex max-w-xs items-center justify-center gap-2">
            {messages.map((message, index) => (
              <span
                key={message}
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  index <= messageIndex ? "w-10 bg-cta" : "w-5 bg-primary/15"
                }`}
                aria-hidden="true"
              />
            ))}
          </div>
        </div>

        <p className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground">
          <Check className="size-4 text-cta" aria-hidden="true" />
          Suas 6 respostas foram registradas
        </p>
      </div>
    </main>
  );
}
