import { Flower2 } from "lucide-react";

interface BrandProps {
  inverted?: boolean;
}

export function Brand({ inverted = false }: BrandProps) {
  return (
    <div
      className={`inline-flex items-center gap-2.5 ${inverted ? "text-primary-foreground" : "text-primary"}`}
      aria-label="Fio e Forma"
    >
      <span
        className={`flex size-9 items-center justify-center rounded-full ${
          inverted ? "bg-primary-foreground/10" : "bg-secondary"
        }`}
        aria-hidden="true"
      >
        <Flower2 className="size-5" strokeWidth={1.8} />
      </span>
      <span className="font-serif text-[1.65rem] leading-none tracking-[-0.02em]">
        Fio <span className="italic">&</span> Forma
      </span>
    </div>
  );
}
