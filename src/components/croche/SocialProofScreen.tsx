import { useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

import image1 from "@/assets/croche-criadora-1.jpeg.asset.json";
import image2 from "@/assets/croche-criadora-2.jpeg.asset.json";
import image3 from "@/assets/croche-criadora-3.jpeg.asset.json";
import image4 from "@/assets/croche-criadora-4.jpeg.asset.json";
import image5 from "@/assets/croche-criadora-5.jpeg.asset.json";
import image6 from "@/assets/croche-criadora-6.jpeg.asset.json";
import image7 from "@/assets/croche-criadora-7.jpeg.asset.json";
import image8 from "@/assets/croche-criadora-8.jpeg.asset.json";

const images = [image1, image2, image3, image4, image5, image6, image7, image8];

interface SocialProofScreenProps {
  onContinue: () => void;
}

export function SocialProofScreen({ onContinue }: SocialProofScreenProps) {
  const [current, setCurrent] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);

  function move(direction: number) {
    setCurrent((previous) => (previous + direction + images.length) % images.length);
  }

  return (
    <main className="quiz-editorial min-h-screen bg-background px-4 py-6 sm:px-8 sm:py-8">
      <div className="mx-auto max-w-3xl text-center">
        <h1
          className="mx-auto mt-8 max-w-2xl  text-[2rem] leading-[1.12] tracking-tight text-primary sm:mt-10 sm:text-5xl font-heading font-normal"
        >
          Elas Começaram do Zero e Hoje{" "}<span className="box-decoration-clone rounded-sm px-1 text-white [background:linear-gradient(transparent_15%,var(--primary-light)_15%,var(--primary-light)_88%,transparent_88%)]">Criam Bolsas Incríveis!</span>
        </h1>

        <section
          className="relative mx-auto mt-7 max-w-lg px-9 sm:mt-9 sm:px-14"
          aria-label="Bolsas de crochê das criadoras"
          aria-roledescription="carrossel"
        >
          <div
            className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-primary/10 bg-card shadow-soft"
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
            {images.map((image, index) => (
              <img
                key={image.asset_id}
                src={image.url}
                alt={`Criadora com sua bolsa de crochê — foto ${index + 1} de 8`}
                width={864}
                height={1152}
                fetchPriority={index === 0 ? "high" : "low"}
                aria-hidden={index !== current}
                className={`absolute inset-0 size-full object-cover transition-opacity duration-300 motion-reduce:transition-none ${index === current ? "opacity-100" : "opacity-0"}`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => move(-1)}
            aria-label="Foto anterior"
            className="absolute left-0 top-1/2 flex size-9 -translate-y-1/2 items-center justify-center rounded-full border border-primary/10 bg-card text-primary shadow-soft transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-primary/30 sm:size-11"
          >
            <ChevronLeft className="size-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => move(1)}
            aria-label="Próxima foto"
            className="absolute right-0 top-1/2 flex size-9 -translate-y-1/2 items-center justify-center rounded-full border border-primary/10 bg-card text-primary shadow-soft transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-primary/30 sm:size-11"
          >
            <ChevronRight className="size-5" aria-hidden="true" />
          </button>
        </section>

        <div className="mt-4 flex justify-center" role="group" aria-label="Escolher foto">
          {images.map((image, index) => (
            <button
              key={image.asset_id}
              type="button"
              aria-label={`Ver foto ${index + 1}`}
              aria-current={index === current ? "true" : undefined}
              onClick={() => setCurrent(index)}
              className="flex size-8 items-center justify-center rounded-full focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-primary/30"
            >
              <span
                className={`h-2 rounded-full transition-all ${index === current ? "w-5 bg-primary" : "w-2 bg-primary/20"}`}
                aria-hidden="true"
              />
            </button>
          ))}
        </div>
        <p className="sr-only" aria-live="polite" aria-atomic="true">
          Foto {current + 1} de 8
        </p>
        <button
          type="button"
          onClick={onContinue}
          className="group mx-auto mt-5 inline-flex min-h-16 w-full max-w-lg items-center justify-center gap-3 rounded-full bg-primary px-6 py-4 text-lg font-extrabold text-primary-foreground shadow-soft transition-all hover:-translate-y-0.5 hover:bg-primary-light focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-primary/35"
        >
          Quero ver meu plano!
          <ArrowRight className="size-5 shrink-0" aria-hidden="true" />
        </button>
      </div>
    </main>
  );
}
