import { useState } from "react";
import {
  ArrowRight,
  BadgeCheck,
  BookOpen,
  Calculator,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  Gift,
  Layers3,
  LockKeyhole,
  Megaphone,
  ShieldCheck,
  Sparkles,
  Star,
  type LucideIcon,
} from "lucide-react";

import image1 from "@/assets/bolsa-modelo-01.png.asset.json";
import image2 from "@/assets/bolsa-modelo-02.png.asset.json";
import image3 from "@/assets/bolsa-modelo-03.png.asset.json";
import image4 from "@/assets/bolsa-modelo-04.png.asset.json";
import image5 from "@/assets/bolsa-modelo-05.png.asset.json";
import image6 from "@/assets/bolsa-modelo-06.png.asset.json";
import image7 from "@/assets/bolsa-modelo-07.png.asset.json";
import image8 from "@/assets/bolsa-modelo-08.png.asset.json";
import image9 from "@/assets/bolsa-modelo-09.png.asset.json";
import image10 from "@/assets/bolsa-modelo-10.png.asset.json";
import type { QuizAnswers } from "@/lib/quiz";
import { getResultProfile } from "@/lib/quiz";

const bagImages = [image1, image2, image3, image4, image5, image6, image7, image8, image9, image10];

const trainingContents = [
  {
    title: "Primeiros passos sem complicação",
    description: "Aprenda a segurar o fio e a agulha, mesmo começando do zero absoluto.",
  },
  {
    title: "Pontos e técnicas essenciais",
    description: "Aulas curtas e demonstrações próximas para você acompanhar no seu ritmo.",
  },
  {
    title: "Montagem e estruturação",
    description: "Veja como dar forma e firmeza para a sua bolsa não ficar mole ou deformada.",
  },
  {
    title: "Acabamento profissional",
    description: "Finalizações, alças e detalhes que deixam cada peça mais bonita e valorizada.",
  },
  {
    title: "Modelos para diferentes ocasiões",
    description: "Crie bolsas para o dia a dia, passeios e encomendas com estilos variados.",
  },
];

const bonuses: Array<{
  icon: LucideIcon;
  title: string;
  description: string;
}> = [
  {
    icon: BookOpen,
    title: "Catálogo com 30 Modelos de Bolsas",
    description: "Inspirações e modelos variados para você criar peças para todos os gostos.",
  },
  {
    icon: Layers3,
    title: "Guia de Materiais para Iniciantes",
    description:
      "Escolha fios, agulhas e acessórios com mais segurança e sem compras desnecessárias.",
  },
  {
    icon: Calculator,
    title: "Calculadora de Precificação",
    description: "Considere materiais, tempo de trabalho e margem na hora de definir seus preços.",
  },
  {
    icon: Megaphone,
    title: "Guia para Divulgar suas Criações",
    description: "Ideias simples para apresentar suas bolsas e começar a atrair encomendas.",
  },
];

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

const faqs = [
  {
    question: "Preciso ter experiência com crochê?",
    answer:
      "Não. O conteúdo começa pelos fundamentos e apresenta cada etapa de forma visual, para você acompanhar mesmo sem experiência.",
  },
  {
    question: "Consigo aprender pelo celular?",
    answer:
      "Sim. Você pode acompanhar as aulas pelo celular, pausar quando precisar e rever os pontos quantas vezes quiser.",
  },
  {
    question: "Preciso dedicar muitas horas por dia?",
    answer:
      "Não. Você pode avançar no seu ritmo e organizar a prática em pequenos momentos do dia ou nos fins de semana.",
  },
  {
    question: "Os bônus estão incluídos nesta oferta?",
    answer:
      "Sim. A Formação Completa desta página inclui os quatro bônus apresentados, sem custo adicional.",
  },
  {
    question: "Como funciona a garantia de 7 dias?",
    answer:
      "Você pode acessar o treinamento e avaliar com calma. Se não fizer sentido para você, solicite o reembolso em até 7 dias após a compra.",
  },
];

interface ResultScreenProps {
  answers: QuizAnswers;
}

export function ResultScreen({ answers }: ResultScreenProps) {
  const profile = getResultProfile(answers);
  const [current, setCurrent] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);

  function move(direction: number) {
    setCurrent((previous) => (previous + direction + bagImages.length) % bagImages.length);
  }

  return (
    <main className="min-h-screen overflow-hidden bg-background">
      <section className="relative bg-secondary/65 px-5 py-12 sm:px-8 sm:py-16 lg:px-12">
        <div
          className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-background/70 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-3xl">
          <article className="rounded-[2rem] border border-primary/10 bg-card px-6 py-9 text-center shadow-hero sm:px-10 sm:py-12">
            <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-cta/10 text-cta">
              <BadgeCheck className="size-9" strokeWidth={1.7} aria-hidden="true" />
            </span>
            <p className="mt-5 text-xs font-extrabold uppercase tracking-[0.18em] text-cta">
              Parabéns! Seu plano está pronto
            </p>
            <h1 className="mt-4 font-serif text-[2.45rem] leading-[1.07] tracking-[-0.03em] text-primary sm:text-5xl">
              Seu plano de <span className="italic">Bolsas de Crochê</span> está pronto!
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-muted-foreground sm:text-base">
              Preparamos um caminho com foco em{" "}
              <strong className="font-bold text-primary">{profile.focus}</strong> para você criar
              peças bonitas, aprender no seu ritmo e aproveitar cada etapa.
            </p>
          </article>
        </div>
      </section>

      <section className="px-5 py-14 sm:px-8 lg:px-12 lg:py-20" aria-labelledby="contents-title">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.17em] text-primary-light">
              <Sparkles className="size-4" aria-hidden="true" />
              Seu passo a passo
            </p>
            <h2
              id="contents-title"
              className="mt-3 font-serif text-3xl leading-tight tracking-tight text-primary sm:text-4xl"
            >
              Tudo o que você vai aprender no treinamento
            </h2>
          </div>
          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {trainingContents.map((item, index) => (
              <article
                key={item.title}
                data-testid="training-item"
                className={`rounded-2xl border border-primary/10 bg-card p-5 shadow-soft ${
                  index === trainingContents.length - 1 ? "sm:col-span-2 lg:col-span-1" : ""
                }`}
              >
                <span className="flex size-9 items-center justify-center rounded-full bg-cta text-cta-foreground">
                  <Check className="size-5" strokeWidth={2.5} aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-base font-extrabold leading-6 text-primary">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        className="bg-secondary/60 px-4 py-14 sm:px-8 lg:px-12 lg:py-20"
        aria-labelledby="models-title"
      >
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-xs font-extrabold uppercase tracking-[0.17em] text-primary-light">
            Da sua primeira peça ao seu próprio estilo
          </p>
          <h2
            id="models-title"
            className="mx-auto mt-3 max-w-2xl font-serif text-3xl leading-tight tracking-tight text-primary sm:text-4xl"
          >
            Veja algumas das bolsas de crochê que você irá começar a fazer:
          </h2>

          <div
            className="relative mx-auto mt-8 max-w-lg px-10 sm:mt-10 sm:px-14"
            role="region"
            aria-label="Modelos de bolsas de crochê"
            aria-roledescription="carrossel"
          >
            <div
              className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] border border-primary/10 bg-card shadow-hero"
              style={{ touchAction: "pan-y" }}
              onTouchStart={(event) => setTouchStart(event.touches[0]?.clientX ?? null)}
              onTouchEnd={(event) => {
                const end = event.changedTouches[0]?.clientX;
                if (touchStart !== null && end !== undefined && Math.abs(end - touchStart) > 40) {
                  move(end < touchStart ? 1 : -1);
                }
                setTouchStart(null);
              }}
            >
              {bagImages.map((image, index) => (
                <img
                  key={image.asset_id}
                  src={image.url}
                  alt={`Modelo de bolsa de crochê — foto ${index + 1} de 10`}
                  width={440}
                  height={584}
                  loading="lazy"
                  decoding="async"
                  aria-hidden={index !== current}
                  className={`absolute inset-0 size-full object-cover transition-opacity duration-300 motion-reduce:transition-none ${
                    index === current ? "opacity-100" : "pointer-events-none opacity-0"
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => move(-1)}
              aria-label="Modelo anterior"
              className="absolute left-0 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full border border-primary/10 bg-card text-primary shadow-soft transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-primary/30 sm:size-12"
            >
              <ChevronLeft className="size-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => move(1)}
              aria-label="Próximo modelo"
              className="absolute right-0 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full border border-primary/10 bg-card text-primary shadow-soft transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-primary/30 sm:size-12"
            >
              <ChevronRight className="size-5" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-4 flex justify-center" role="group" aria-label="Escolher modelo">
            {bagImages.map((image, index) => (
              <button
                key={image.asset_id}
                type="button"
                aria-label={`Ver modelo ${index + 1}`}
                aria-current={index === current ? "true" : undefined}
                onClick={() => setCurrent(index)}
                className="flex size-7 items-center justify-center rounded-full focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-primary/30 sm:size-8"
              >
                <span
                  className={`h-2 rounded-full transition-all ${
                    index === current ? "w-5 bg-primary" : "w-2 bg-primary/20"
                  }`}
                  aria-hidden="true"
                />
              </button>
            ))}
          </div>
          <p className="sr-only" aria-live="polite" aria-atomic="true">
            Modelo {current + 1} de 10
          </p>
        </div>
      </section>

      <section
        className="bg-primary px-5 py-14 sm:px-8 lg:px-12 lg:py-20"
        aria-labelledby="bonus-title"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-2xl text-center text-primary-foreground">
            <p className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.18em] text-gold">
              <Gift className="size-4" aria-hidden="true" />
              Presentes para acelerar seu começo
            </p>
            <h2 id="bonus-title" className="mt-4 font-serif text-4xl tracking-tight sm:text-5xl">
              Você ainda recebe 4 bônus exclusivos
            </h2>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {bonuses.map((bonus, index) => {
              const Icon = bonus.icon;
              return (
                <article
                  key={bonus.title}
                  className="rounded-2xl border border-primary-foreground/15 bg-primary-foreground/7 p-6 text-primary-foreground shadow-soft"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex size-11 items-center justify-center rounded-xl bg-gold text-gold-foreground">
                      <Icon className="size-5" strokeWidth={1.8} aria-hidden="true" />
                    </span>
                    <span className="text-[0.65rem] font-extrabold uppercase tracking-[0.16em] text-gold">
                      Bônus 0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-5 font-serif text-2xl leading-tight text-primary-foreground">
                    {bonus.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-primary-foreground/70">
                    {bonus.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section
        className="bg-secondary/60 px-5 py-14 sm:px-8 lg:px-12 lg:py-20"
        aria-labelledby="offer-title"
      >
        <div className="mx-auto max-w-2xl">
          <article className="relative rounded-[2rem] border-2 border-gold bg-card p-6 pt-10 text-center shadow-gold sm:p-10 sm:pt-12">
            <span className="absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-gold px-5 py-2 text-xs font-extrabold uppercase tracking-[0.13em] text-gold-foreground shadow-xs">
              Oferta completa
            </span>
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-cta">
              Treinamento + 4 bônus
            </p>
            <h2
              id="offer-title"
              className="mt-3 font-serif text-3xl leading-tight text-primary sm:text-4xl"
            >
              Formação Completa de Bolsas de Crochê
            </h2>
            <p className="mx-auto mt-4 max-w-md text-sm leading-6 text-muted-foreground">
              Todo o conteúdo apresentado nesta página para você começar hoje e evoluir no seu
              ritmo.
            </p>
            <div className="mt-7 flex items-end justify-center gap-2 text-primary">
              <span className="mb-2 text-xl font-bold">R$</span>
              <span className="font-serif text-7xl leading-none tracking-tight">47,00</span>
            </div>
            <p className="mt-3 text-sm font-semibold text-muted-foreground">
              Pagamento único • acesso imediato
            </p>
            <a
              href="#checkout"
              className="mt-8 inline-flex min-h-16 w-full animate-cta-pulse items-center justify-center gap-3 rounded-2xl bg-cta px-6 py-4 text-base font-extrabold text-cta-foreground shadow-cta transition-all duration-300 hover:-translate-y-0.5 hover:bg-cta-hover focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-cta/35 sm:text-lg"
            >
              Quero começar agora
              <ArrowRight className="size-5 shrink-0" aria-hidden="true" />
            </a>
            <p className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
              <LockKeyhole className="size-4 text-primary" aria-hidden="true" />
              Compra segura e garantia de 7 dias
            </p>
          </article>
        </div>
      </section>

      <section className="px-5 py-14 sm:px-8 lg:px-12 lg:py-16" aria-labelledby="guarantee-title">
        <div className="mx-auto max-w-4xl">
          <div className="grid items-center gap-7 rounded-[2rem] border border-primary/10 bg-secondary/55 p-7 text-center shadow-soft sm:grid-cols-[auto_minmax(0,1fr)] sm:p-9 sm:text-left">
            <div className="relative mx-auto flex size-36 items-center justify-center rounded-full border-4 border-gold bg-primary text-center text-primary-foreground shadow-gold">
              <ShieldCheck
                className="absolute size-28 opacity-15"
                strokeWidth={1.2}
                aria-hidden="true"
              />
              <div className="relative">
                <p className="font-serif text-5xl leading-none text-gold">7</p>
                <p className="mt-1 text-xs font-extrabold uppercase tracking-[0.2em]">dias</p>
                <p className="mt-1 text-[0.6rem] font-bold uppercase tracking-wider text-primary-foreground/75">
                  de garantia
                </p>
              </div>
            </div>
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-cta">
                Risco zero para você
              </p>
              <h2
                id="guarantee-title"
                className="mt-2 font-serif text-3xl leading-tight text-primary sm:text-4xl"
              >
                Garantia incondicional de 7 dias
              </h2>
              <p className="mt-3 text-sm leading-7 text-muted-foreground sm:text-base">
                Acesse o treinamento sem risco. Se não fizer sentido para você, basta solicitar o
                reembolso em até 7 dias após a compra.
              </p>
            </div>
          </div>

          <div
            className="mt-8 flex flex-col items-center justify-center gap-3 text-primary sm:flex-row sm:gap-8"
            aria-label="Informações de pagamento seguro"
          >
            <span className="inline-flex items-center gap-2 text-sm font-extrabold">
              <LockKeyhole className="size-5" aria-hidden="true" />
              Pagamento seguro
            </span>
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground">
              <CreditCard className="size-5 text-primary" aria-hidden="true" />
              Compra protegida
            </span>
          </div>
        </div>
      </section>

      <section
        className="bg-secondary/60 px-5 py-14 sm:px-8 lg:px-12 lg:py-20"
        aria-labelledby="testimonials-title"
      >
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <div className="flex justify-center gap-1 text-gold" aria-label="Cinco estrelas">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star key={index} className="size-4 fill-current" aria-hidden="true" />
              ))}
            </div>
            <h2
              id="testimonials-title"
              className="mt-3 font-serif text-3xl tracking-tight text-primary sm:text-4xl"
            >
              Quem já começou está amando
            </h2>
            <p className="mt-3 text-sm leading-6 text-muted-foreground sm:text-base">
              Histórias de quem transformou fio e tempo livre em algo especial.
            </p>
          </div>
          <div className="mt-9 grid gap-5 md:grid-cols-3">
            {testimonials.map((testimonial) => (
              <article
                key={testimonial.handle}
                className="rounded-2xl border border-primary/10 bg-card p-6 shadow-soft"
              >
                <div className="flex items-center gap-3">
                  <div
                    className="flex size-12 shrink-0 items-center justify-center rounded-full bg-secondary font-serif text-lg text-primary"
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
                </div>
                <div className="mt-4 flex gap-0.5 text-gold" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} className="size-3.5 fill-current" />
                  ))}
                </div>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  “{testimonial.quote}”
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-14 sm:px-8 lg:px-12 lg:py-20" aria-labelledby="faq-title">
        <div className="mx-auto max-w-3xl">
          <div className="text-center">
            <p className="text-xs font-extrabold uppercase tracking-[0.17em] text-primary-light">
              Ainda ficou alguma dúvida?
            </p>
            <h2
              id="faq-title"
              className="mt-3 font-serif text-3xl tracking-tight text-primary sm:text-4xl"
            >
              Perguntas frequentes
            </h2>
          </div>
          <div className="mt-8 space-y-3">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-2xl border border-primary/10 bg-card px-5 shadow-xs open:shadow-soft sm:px-6"
              >
                <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-4 text-left text-sm font-extrabold leading-6 text-primary focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-primary/25 sm:text-base">
                  {faq.question}
                  <ChevronDown
                    className="size-5 shrink-0 transition-transform duration-200 group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p className="border-t border-primary/10 pb-5 pt-4 text-sm leading-7 text-muted-foreground">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-primary px-5 py-14 text-center sm:px-8 lg:px-12 lg:py-20">
        <div className="mx-auto max-w-2xl">
          <h2 className="font-serif text-4xl leading-tight tracking-tight text-primary-foreground sm:text-5xl">
            Sua próxima bolsa pode começar <span className="italic text-gold">hoje.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-primary-foreground/70 sm:text-base">
            Dê o primeiro passo com o treinamento completo e todos os quatro bônus.
          </p>
          <a
            href="#checkout"
            className="mt-8 inline-flex min-h-16 w-full items-center justify-center gap-3 rounded-2xl bg-cta px-6 py-4 text-base font-extrabold text-cta-foreground shadow-cta transition-all duration-300 hover:-translate-y-0.5 hover:bg-cta-hover focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-cta/35 sm:text-lg"
          >
            Quero meu plano completo agora
            <ArrowRight className="size-5 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </section>

      <footer className="bg-background px-5 py-8 text-center">
        <p className="mx-auto max-w-xl text-xs leading-5 text-muted-foreground">
          Os resultados podem variar de acordo com a dedicação e aplicação individual.
        </p>
        <p className="mt-3 text-xs text-muted-foreground">© 2026 Todos os direitos reservados.</p>
      </footer>
    </main>
  );
}
