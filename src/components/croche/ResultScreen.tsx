import {
  ArrowRight,
  BadgeCheck,
  Check,
  CheckCircle2,
  Clock3,
  HeartHandshake,
  Ruler,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
} from "lucide-react";

import type { QuizAnswers } from "@/lib/quiz";
import { getResultProfile } from "@/lib/quiz";
import { Brand } from "./Brand";

const basicFeatures = [
  "Aulas essenciais em vídeo, passo a passo",
  "3 modelos de bolsas para iniciantes",
  "Guia básico de fios e materiais",
];

const completeFeatures = [
  "Formação completa do zero à bolsa pronta",
  "Modelos para dia a dia, festa e estilo tote",
  "Estruturação e acabamento profissional",
  "Lista de fornecedores, fios e materiais",
  "Guia de vendas e precificação",
  "4 bônus exclusivos para acelerar seus resultados",
];

interface ResultScreenProps {
  answers: QuizAnswers;
}

export function ResultScreen({ answers }: ResultScreenProps) {
  const profile = getResultProfile(answers);
  const summary = [
    { label: "Seu nível atual", value: profile.level, icon: Ruler },
    { label: "Ritmo ideal", value: profile.rhythm, icon: Clock3 },
    { label: "Estilo recomendado", value: profile.style, icon: ShoppingBag },
  ];

  return (
    <main className="min-h-screen bg-background">
      <section className="relative overflow-hidden bg-secondary/60 px-5 pb-14 pt-6 sm:px-8 lg:px-12">
        <div
          className="pointer-events-none absolute -left-32 top-20 size-80 rounded-full bg-background/75 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-5xl">
          <div className="flex justify-center">
            <Brand />
          </div>

          <div className="mx-auto mt-10 max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full bg-cta px-4 py-2 text-xs font-extrabold text-cta-foreground shadow-xs sm:text-sm">
              <BadgeCheck className="size-4" aria-hidden="true" />
              Seu Plano Personalizado Está Pronto!
            </div>
            <h1 className="mt-6 font-serif text-[2.55rem] leading-[1.06] tracking-[-0.03em] text-primary sm:text-5xl lg:text-[3.5rem]">
              Seu plano com foco em{" "}
              <span className="italic text-primary-light">{profile.focus}</span>
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
              {profile.intro}
            </p>
          </div>

          <div className="mt-9 grid gap-3.5 md:grid-cols-3">
            {summary.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.label}
                  className="flex items-center gap-4 rounded-2xl border border-primary/10 bg-card p-4 text-left shadow-soft md:block md:p-5 md:text-center"
                >
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary md:mx-auto">
                    <Icon className="size-5" strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.13em] text-muted-foreground md:mt-3">
                      {item.label}
                    </p>
                    <p className="mt-1 text-sm font-extrabold leading-5 text-primary md:text-base">
                      {item.value}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-6 rounded-2xl border border-primary/10 bg-card p-5 shadow-soft sm:p-7">
            <div className="grid gap-4 sm:grid-cols-[auto_minmax(0,1fr)] sm:items-start">
              <span className="flex size-12 items-center justify-center rounded-full bg-secondary text-primary">
                <HeartHandshake className="size-6" aria-hidden="true" />
              </span>
              <div>
                <h2 className="font-serif text-2xl leading-tight text-primary">
                  Seu maior receio não precisa segurar você
                </h2>
                <p className="mt-2 text-sm leading-6 text-muted-foreground sm:text-base sm:leading-7">
                  {profile.fearMessage}
                </p>
                <p className="mt-3 border-l-2 border-cta pl-3 text-sm font-semibold leading-6 text-primary">
                  {profile.startMessage}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="bg-primary px-5 py-14 sm:px-8 lg:px-12 lg:py-20"
        aria-labelledby="plans-title"
      >
        <div className="mx-auto max-w-5xl">
          <div className="text-center text-primary-foreground">
            <p className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.16em] text-gold">
              <Sparkles className="size-4" aria-hidden="true" />
              Escolha como quer começar
            </p>
            <h2 id="plans-title" className="mt-4 font-serif text-4xl tracking-tight sm:text-5xl">
              Sua próxima bolsa começa aqui
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-primary-foreground/70 sm:text-base">
              Acesso imediato, aulas no seu ritmo e tudo o que você precisa para sair do primeiro
              ponto à peça finalizada.
            </p>
          </div>

          <div className="mt-12 grid items-stretch gap-8 lg:grid-cols-2 lg:gap-6">
            <article className="flex flex-col rounded-[1.75rem] border border-primary-foreground/15 bg-card p-6 text-card-foreground shadow-soft sm:p-8">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-muted-foreground">
                  Plano Básico
                </p>
                <h3 className="mt-2 font-serif text-3xl text-primary">Acesso Essencial</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  Para dar os primeiros passos com segurança e economia.
                </p>
              </div>
              <div className="mt-6 flex items-end gap-2">
                <span className="mb-1.5 text-lg font-bold text-primary">R$</span>
                <span className="font-serif text-5xl leading-none text-primary">19,90</span>
              </div>
              <p className="mt-2 text-xs font-medium text-muted-foreground">Pagamento único</p>
              <ul className="mt-7 space-y-4">
                {basicFeatures.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 text-sm leading-6 text-muted-foreground"
                  >
                    <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-cta" aria-hidden="true" />
                    {feature}
                  </li>
                ))}
              </ul>
              <a
                href="#checkout-basico"
                className="mt-8 inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-2xl bg-cta px-5 py-3.5 text-center text-sm font-extrabold text-cta-foreground shadow-cta transition-all duration-300 hover:-translate-y-0.5 hover:bg-cta-hover focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-cta/35 sm:text-base"
              >
                Quero começar pelo básico
                <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
              </a>
            </article>

            <article className="relative flex flex-col rounded-[1.75rem] border-2 border-gold bg-card p-6 pt-8 text-card-foreground shadow-gold sm:p-8 sm:pt-9">
              <div className="absolute -top-4 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-gold px-4 py-2 text-[0.68rem] font-extrabold uppercase tracking-wider text-gold-foreground shadow-xs sm:text-xs">
                <Star className="size-3.5 fill-current" aria-hidden="true" />
                Mais Vendido • Recomendado
              </div>
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-cta">
                  Plano Completo
                </p>
                <h3 className="mt-2 font-serif text-3xl leading-tight text-primary">
                  Formação Completa <span className="italic">+ 4 Bônus Exclusivos</span>
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  O caminho completo para criar com acabamento profissional e vender com confiança.
                </p>
              </div>
              <div className="mt-6 flex items-end gap-2">
                <span className="mb-1.5 text-lg font-bold text-primary">R$</span>
                <span className="font-serif text-5xl leading-none text-primary">47,00</span>
              </div>
              <p className="mt-2 text-xs font-medium text-muted-foreground">
                Pagamento único • acesso imediato
              </p>
              <ul className="mt-7 space-y-3.5">
                {completeFeatures.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 text-sm font-medium leading-6 text-foreground"
                  >
                    <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-cta/10">
                      <Check className="size-3.5 text-cta" aria-hidden="true" />
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
              <a
                href="#checkout-completo"
                className="mt-8 inline-flex min-h-16 w-full animate-cta-pulse items-center justify-center gap-2 rounded-2xl bg-cta px-5 py-4 text-center text-base font-extrabold text-cta-foreground shadow-cta transition-all duration-300 hover:-translate-y-0.5 hover:bg-cta-hover focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-cta/35 sm:text-lg"
              >
                Quero meu plano completo agora
                <ArrowRight className="size-5 shrink-0" aria-hidden="true" />
              </a>
              <p className="mt-3 text-center text-xs font-medium text-muted-foreground">
                Menos de R$ 1,60 por dia no primeiro mês.
              </p>
            </article>
          </div>

          <div className="mx-auto mt-10 max-w-3xl rounded-2xl border border-gold/40 bg-primary-foreground/5 p-5 text-primary-foreground sm:p-6">
            <div className="grid gap-4 text-center sm:grid-cols-[auto_minmax(0,1fr)] sm:text-left">
              <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-gold text-gold-foreground">
                <ShieldCheck className="size-7" aria-hidden="true" />
              </span>
              <div>
                <h2 className="font-serif text-2xl text-gold">Garantia incondicional de 7 dias</h2>
                <p className="mt-1.5 text-sm leading-6 text-primary-foreground/75">
                  Acesse com calma. Se não fizer sentido para você, basta solicitar o reembolso
                  dentro de 7 dias após a compra.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-background px-5 py-8 text-center">
        <div className="flex justify-center opacity-80">
          <Brand />
        </div>
        <p className="mx-auto mt-5 max-w-xl text-xs leading-5 text-muted-foreground">
          Os resultados podem variar de acordo com a dedicação e aplicação individual.
        </p>
        <p className="mt-3 text-xs text-muted-foreground">
          © 2026 Fio & Forma. Todos os direitos reservados.
        </p>
      </footer>
    </main>
  );
}
