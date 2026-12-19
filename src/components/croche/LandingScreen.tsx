import { ArrowRight } from "lucide-react";
import heroImage from "@/assets/criadora-bolsas-croche.png.asset.json";

interface LandingScreenProps {
  onStart: () => void;
}

export function LandingScreen({ onStart }: LandingScreenProps) {
  return (
    <main className="min-h-screen overflow-hidden bg-background">
      <section className="quiz-editorial relative bg-background px-5 pb-14 pt-6 sm:px-8 lg:px-12 lg:pb-20">
        <div
          className="pointer-events-none absolute -right-28 -top-28 size-80 rounded-full bg-background/70 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-md">
          

          <div className="grid items-center gap-10 lg:gap-8">
            <div className="text-center ">
              

              <h1 className="text-[2rem] leading-[1.03] tracking-[-0.035em] text-primary sm:text-4xl font-heading font-normal">
                Transforme um hobby relaxante em{" "}
                <span className="italic text-primary-light">Bolsas de Crochê</span> lucrativas no
                seu tempo livre.
              </h1>
              <p className="mx-auto mt-4 max-w-xl text-[0.95rem] leading-7 text-muted-foreground sm:text-base lg:mx-0">
                Responda 10 perguntas rápidas e descubra seu plano para aprender crochê, mesmo começando do zero.
              </p>

              
              
            </div>

            <div className="mx-auto w-full max-w-[29rem] lg:mx-0 lg:max-w-none">
              <div className="relative overflow-hidden rounded-2xl bg-background shadow-hero">
                <img
                  src={heroImage.url}
                  alt="Mulher sorrindo com uma bolsa de crochê lilás e outras bolsas artesanais sobre a mesa"
                  width={1122}
                  height={1402}
                  fetchPriority="high"
                  className="block h-auto w-full"
                />
              </div>
            </div>

            <div className="text-center">
              <button
                type="button"
                onClick={onStart}
                className="group inline-flex min-h-16 w-full animate-cta-pulse items-center justify-center gap-3 rounded-full bg-cta px-6 py-4 text-center text-base font-extrabold text-cta-foreground shadow-cta transition-all duration-300 hover:-translate-y-0.5 hover:opacity-90 focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-cta/35 sm:text-lg"
              >
                Quero montar meu plano personalizado
                <ArrowRight
                  className="size-5 shrink-0 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
              
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}
