import { useEffect, useState } from "react";
import { Check } from "lucide-react";

import { questionOrder } from "@/lib/quiz";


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
    <main className="min-h-screen bg-background px-5 pt-6 pb-10">
      <div className="mx-auto w-full max-w-xl text-center">
        <div aria-hidden="true" className="mx-auto h-2 w-full rounded-full bg-primary/10">
          <div className="h-full w-[90%] rounded-full bg-primary" />
        </div>
        <h1 className="mt-12 font-heading text-3xl leading-tight text-foreground sm:text-4xl">
          Você está a poucos passos de iniciar uma{" "}
          <span className="text-primary-light">GRANDE <span className="inline-block rounded-lg bg-primary px-2 text-primary-foreground">mudança</span></span>!
        </h1>
        <div className="mx-auto mt-10 w-full max-w-md">
          <div className="mb-2 flex items-center justify-between gap-2 text-sm font-semibold text-foreground sm:text-base">
            <span>Preparando seu treinamento</span>
            <span className="tabular-nums" aria-hidden="true">{progress}%</span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-primary/10"
            role="progressbar" aria-label="Analisando suas respostas"
            aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress}>
            <div className="h-full rounded-full bg-primary transition-[width] duration-75 ease-linear motion-reduce:transition-none"
              style={{ width: `${progress}%` }} />
          </div>
          <p className="mt-4 text-sm text-muted-foreground sm:text-base">Carregando um treinamento exclusivo pra você</p>
          <span className="sr-only" aria-live="polite">{messages[messageIndex]}</span>
        </div>
        <p className="sr-only"><Check aria-hidden="true" />Suas {questionOrder.length} respostas foram registradas</p>
      </div>
    </main>
  );
}
