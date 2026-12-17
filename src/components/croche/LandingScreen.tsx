import { ArrowRight, Check, Clock3, Heart, ShieldCheck, Sparkles, Star } from "lucide-react";

import { Brand } from "./Brand";

const heroImage =
  "/__l5e/assets-v1/87c13cd4-14cd-4a7b-a3af-ee9b497388de/bolsa-croche-artesanal.webp";

const testimonials = [
  {
    initials: "ML",
    name: "Mariana Lopes",
    handle: "@maricria_",
    quote:
      "Eu não sabia nem segurar o fio direito. Segui as aulas no meu tempo e consegui finalizar minha primeira bolsa sem travar nos pontos.",
  },
  {
    initials: "CS",
    name: "Cléia Santos",
    handle: "@cleiafazcroche",
    quote:
      "Virou o meu momento de paz depois do trabalho. Meia horinha por dia e eu esqueço do mundo enquanto vejo a bolsa ganhando forma.",
  },
  {
    initials: "RA",
    name: "Renata Alves",
    handle: "@renataentrelinhas",
    quote:
      "Postei minha primeira peça para as amigas e logo apareceram encomendas. O guia de vendas me ajudou a ter segurança para cobrar.",
  },
];

interface LandingScreenProps {
  onStart: () => void;
}

export function LandingScreen({ onStart }: LandingScreenProps) {
  return (
    <main className="min-h-screen overflow-hidden bg-background">
      <section className="relative bg-secondary/70 px-5 pb-14 pt-6 sm:px-8 lg:px-12 lg:pb-20">
        <div
          className="pointer-events-none absolute -right-28 -top-28 size-80 rounded-full bg-background/70 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-6xl">
          <div className="flex justify-center lg:justify-start">
            <Brand />
          </div>

          <div className="mt-9 grid items-center gap-10 lg:mt-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/10 bg-background px-3.5 py-2 text-[0.65rem] font-extrabold tracking-[0.12em] text-primary shadow-xs sm:text-xs">
                <Sparkles className="size-3.5 shrink-0" aria-hidden="true" />
                <span>PEÇAS FEITAS À MÃO QUE VIRARAM RENDA EXTRA EM 2026</span>
              </div>

              <h1 className="mt-6 font-serif text-[2.55rem] leading-[1.03] tracking-[-0.035em] text-primary sm:text-5xl lg:text-[3.65rem]">
                Descubra um jeito simples, relaxante e lucrativo de criar{" "}
                <span className="italic text-primary-light">Bolsas de Crochê</span> com acabamento
                profissional de casa
              </h1>
              <p className="mt-5 text-base font-medium leading-relaxed text-primary sm:text-lg">
                — mesmo que nunca tenha feito uma peça antes.
              </p>
              <p className="mx-auto mt-4 max-w-xl text-[0.95rem] leading-7 text-muted-foreground sm:text-base lg:mx-0">
                Responda a 6 perguntas rápidas e vou montar um plano passo a passo de acordo com o
                seu tempo e objetivo, sem precisar investir muito no começo.
              </p>

              <button
                type="button"
                onClick={onStart}
                className="group mt-7 hidden min-h-16 w-full animate-cta-pulse items-center justify-center gap-3 rounded-2xl bg-cta px-6 py-4 text-center text-base font-extrabold text-cta-foreground shadow-cta transition-all duration-300 hover:-translate-y-0.5 hover:bg-cta-hover focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-cta/35 sm:text-lg lg:inline-flex lg:max-w-xl"
              >
                Quero montar meu plano personalizado
                <ArrowRight
                  className="size-5 shrink-0 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
              <div className="mt-4 hidden flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-semibold text-muted-foreground lg:flex lg:justify-start">
                <span className="inline-flex items-center gap-1.5">
                  <Clock3 className="size-4 text-primary" aria-hidden="true" />
                  Menos de 2 minutos
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="size-4 text-primary" aria-hidden="true" />
                  Sem compromisso
                </span>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[29rem] lg:mx-0 lg:max-w-none">
              <div
                className="absolute -inset-3 rotate-2 rounded-[2.2rem] border border-primary/10 bg-background/45"
                aria-hidden="true"
              />
              <div className="relative overflow-hidden rounded-[2rem] bg-background shadow-hero">
                <img
                  src={heroImage}
                  alt="Bolsa de crochê artesanal vinho com alças estruturadas sobre uma mesa clara"
                  width={1024}
                  height={1536}
                  fetchPriority="high"
                  className="aspect-[4/4.6] w-full object-cover object-[50%_57%] sm:aspect-[4/4.35] lg:aspect-[4/4.7]"
                />
                <div className="absolute inset-x-4 bottom-4 flex items-center gap-3 rounded-2xl border border-background/70 bg-background/90 p-3.5 text-left shadow-soft backdrop-blur-md sm:inset-x-5 sm:bottom-5">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
                    <Heart className="size-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-extrabold text-primary">
                      Do primeiro ponto à sua bolsa
                    </p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      Um passo de cada vez, no seu ritmo.
                    </p>
                  </div>
                </div>
              </div>
              <div className="absolute -right-2 -top-4 flex size-20 rotate-6 flex-col items-center justify-center rounded-full border-4 border-secondary bg-primary text-center text-[0.62rem] font-bold uppercase tracking-wider text-primary-foreground shadow-soft sm:-right-4 sm:size-24 sm:text-xs">
                <span>100%</span>
                <span>online</span>
              </div>
            </div>

            <div className="text-center lg:hidden">
              <button
                type="button"
                onClick={onStart}
                className="group inline-flex min-h-16 w-full animate-cta-pulse items-center justify-center gap-3 rounded-2xl bg-cta px-6 py-4 text-center text-base font-extrabold text-cta-foreground shadow-cta transition-all duration-300 hover:-translate-y-0.5 hover:bg-cta-hover focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-cta/35 sm:text-lg"
              >
                Quero montar meu plano personalizado
                <ArrowRight
                  className="size-5 shrink-0 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
              <div className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-semibold text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <Clock3 className="size-4 text-primary" aria-hidden="true" />
                  Menos de 2 minutos
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="size-4 text-primary" aria-hidden="true" />
                  Sem compromisso
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-14 sm:px-8 lg:px-12 lg:py-20" aria-labelledby="social-title">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <div className="flex justify-center gap-1 text-gold" aria-label="Cinco estrelas">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star key={index} className="size-4 fill-current" aria-hidden="true" />
              ))}
            </div>
            <h2
              id="social-title"
              className="mt-3 font-serif text-3xl tracking-tight text-primary sm:text-4xl"
            >
              Quem já começou está amando
            </h2>
            <p className="mt-3 text-sm leading-6 text-muted-foreground sm:text-base">
              Histórias de quem transformou fio e tempo livre em algo especial.
            </p>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3 lg:mt-10 lg:gap-6">
            {testimonials.map((testimonial) => (
              <article
                key={testimonial.handle}
                className="rounded-2xl border border-primary/10 bg-card p-5 shadow-soft transition-transform duration-300 hover:-translate-y-1 sm:p-6"
              >
                <div className="flex items-center gap-3">
                  <div
                    className="flex size-12 shrink-0 items-center justify-center rounded-full border-2 border-background bg-secondary font-serif text-lg text-primary shadow-xs"
                    aria-hidden="true"
                  >
                    {testimonial.initials}
                  </div>
                  <div className="min-w-0">
                    <h3 className="truncate text-sm font-extrabold text-primary">
                      {testimonial.name}
                    </h3>
                    <p className="truncate text-xs text-muted-foreground">{testimonial.handle}</p>
                  </div>
                  <div className="ml-auto flex gap-0.5 text-gold" aria-hidden="true">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <Star key={index} className="size-3 fill-current" />
                    ))}
                  </div>
                </div>
                <p className="mt-4 text-sm leading-6 text-muted-foreground">
                  “{testimonial.quote}”
                </p>
              </article>
            ))}
          </div>

          <div className="mx-auto mt-10 max-w-xl text-center">
            <button
              type="button"
              onClick={onStart}
              className="group inline-flex min-h-16 w-full items-center justify-center gap-3 rounded-2xl bg-cta px-6 py-4 text-base font-extrabold text-cta-foreground shadow-cta transition-all duration-300 hover:-translate-y-0.5 hover:bg-cta-hover focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-cta/35 sm:text-lg"
            >
              Quero receber meu plano personalizado
              <ArrowRight
                className="size-5 shrink-0 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
            <p className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
              <Check className="size-4 text-cta" aria-hidden="true" />
              Seu resultado aparece na hora, sem cadastro.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
