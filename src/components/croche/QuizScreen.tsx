import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BadgeDollarSign,
  CalendarDays,
  Check,
  CircleDashed,
  CircleHelp,
  Clock3,
  Coffee,
  Gem,
  Gift,
  HandCoins,
  Heart,
  Hourglass,
  LayoutGrid,
  Layers3,
  Medal,
  PiggyBank,
  RefreshCw,
  Rocket,
  Ruler,
  ShoppingBag,
  Sparkles,
  Sprout,
  Sun,
  WalletCards,
  type LucideIcon,
} from "lucide-react";

import type { OptionId, QuestionId, QuizIcon, QuizQuestion } from "@/lib/quiz";
import { Brand } from "./Brand";

const icons: Record<QuizIcon, LucideIcon> = {
  sprout: Sprout,
  stitches: CircleDashed,
  medal: Medal,
  heart: Heart,
  income: WalletCards,
  relax: Coffee,
  gift: Gift,
  orders: HandCoins,
  daily: ShoppingBag,
  elegant: Gem,
  tote: Sun,
  variety: LayoutGrid,
  minutes: Clock3,
  hourglass: Hourglass,
  weekend: CalendarDays,
  flexible: RefreshCw,
  help: CircleHelp,
  finish: Ruler,
  materials: Layers3,
  sales: BadgeDollarSign,
  economy: PiggyBank,
  complete: Rocket,
};

interface QuizScreenProps {
  question: QuizQuestion;
  questionIndex: number;
  totalQuestions: number;
  onAnswer: (questionId: QuestionId, optionId: OptionId) => void;
  onBack: () => void;
}

export function QuizScreen({
  question,
  questionIndex,
  totalQuestions,
  onAnswer,
  onBack,
}: QuizScreenProps) {
  const [selected, setSelected] = useState<OptionId | null>(null);
  const timerRef = useRef<number | null>(null);
  const progress = ((questionIndex + 1) / totalQuestions) * 100;

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  function handleBack() {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    onBack();
  }

  function handleSelect(optionId: OptionId) {
    if (selected !== null) return;
    setSelected(optionId);
    timerRef.current = window.setTimeout(() => onAnswer(question.id, optionId), 240);
  }

  return (
    <main className="quiz-editorial min-h-screen bg-background px-4 pb-10 pt-5 sm:px-6 sm:pt-7">
      <div
        className="fixed inset-x-0 top-0 z-20 h-1 bg-primary/10"
        role="progressbar"
        aria-label="Progresso do questionário"
        aria-valuemin={1}
        aria-valuemax={totalQuestions}
        aria-valuenow={questionIndex + 1}
      >
        <div
          className="h-full rounded-r-full bg-primary transition-[width] duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="mx-auto max-w-2xl">
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2">
          <button
            type="button"
            onClick={handleBack}
            className="inline-flex w-fit items-center gap-1.5 rounded-xl px-2 py-2 text-sm font-semibold text-muted-foreground transition-colors hover:bg-background hover:text-primary focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-primary/25"
            aria-label={
              questionIndex === 0 ? "Voltar para o início" : "Voltar para a pergunta anterior"
            }
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Voltar
          </button>
          <div className="hidden sm:block">
            <Brand />
          </div>
          <p className="col-start-3 justify-self-end rounded-full bg-background px-3 py-1.5 text-xs font-bold text-primary shadow-xs">
            Passo {questionIndex + 1} de {totalQuestions}
          </p>
        </div>

        <div key={question.id} className="animate-screen-enter pt-10 sm:pt-14">
          <div className="text-center">
            <p className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.16em] text-primary-light">
              <Sparkles className="size-4" aria-hidden="true" />
              {question.eyebrow}
            </p>
            <h1 className="mx-auto mt-4 max-w-xl  text-[2rem] leading-[1.12] tracking-[-0.025em] text-primary sm:text-[2.65rem] font-heading font-normal">
              {question.title}
            </h1>
            <p className="mt-3 text-sm text-muted-foreground">
              Escolha a opção que mais combina com você.
            </p>
          </div>

          <div className="mt-8 grid gap-3.5" role="group" aria-label="Opções de resposta">
            {question.options.map((option) => {
              const Icon = icons[option.icon];
              const isSelected = selected === option.id;

              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => handleSelect(option.id)}
                  disabled={selected !== null}
                  aria-pressed={isSelected}
                  className={`group grid min-h-[5.25rem] grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3.5 rounded-2xl border-2 bg-card p-4 text-left shadow-xs transition-all duration-200 focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-primary/25 sm:gap-4 sm:p-5 ${
                    isSelected
                      ? "border-primary bg-secondary shadow-soft"
                      : "border-primary/10 hover:-translate-y-0.5 hover:border-primary hover:bg-secondary/60 hover:shadow-soft disabled:hover:translate-y-0 disabled:hover:border-primary/10 disabled:hover:bg-card disabled:hover:shadow-xs"
                  }`}
                >
                  <span
                    className={`flex size-11 shrink-0 items-center justify-center rounded-xl transition-colors sm:size-12 ${
                      isSelected
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-primary"
                    }`}
                    aria-hidden="true"
                  >
                    <Icon className="size-5 sm:size-6" strokeWidth={1.8} />
                  </span>
                  <span className="min-w-0 text-sm font-semibold leading-5 text-foreground sm:text-[0.95rem] sm:leading-6">
                    {option.label}
                  </span>
                  <span
                    className={`flex size-6 shrink-0 items-center justify-center rounded-full transition-all ${
                      isSelected
                        ? "bg-cta text-cta-foreground"
                        : "bg-secondary text-primary group-hover:bg-primary group-hover:text-primary-foreground"
                    }`}
                    aria-hidden="true"
                  >
                    {isSelected ? (
                      <Check className="size-4" />
                    ) : (
                      <ArrowRight className="size-3.5" />
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          <p className="mt-6 text-center text-xs leading-5 text-muted-foreground">
            Suas respostas são usadas apenas para montar o seu resultado.
          </p>
        </div>
      </div>
    </main>
  );
}
