import { Button } from "./ui/Button";
import { AnimatedReveal } from "./ui/AnimatedReveal";
import { SectionWatermark } from "./ui/SectionWatermark";
import type { CTA } from "@/content/types";

/** Compact dawn-gradient hero for interior pages. */
export function PageHero({
  eyebrow,
  title,
  body = [],
  cta,
}: {
  eyebrow: string;
  title: string;
  body?: string[];
  cta?: CTA;
}) {
  return (
    <section className="relative overflow-hidden bg-dawn-hero">
      <SectionWatermark variant="rays" />
      <div className="bg-grain absolute inset-0 opacity-[0.10]" aria-hidden="true" />
      <div className="container-site relative py-20 sm:py-24 lg:py-28">
        <AnimatedReveal className="max-w-3xl">
          <span className="accent-line mb-4" aria-hidden="true" />
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="mt-4 text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-h1">
            {title}
          </h1>
          {body.length > 0 && (
            <div className="mt-6 max-w-2xl space-y-4 text-lg leading-relaxed text-white/85">
              {body.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          )}
          {cta && (
            <div className="mt-8">
              <Button href={cta.href} size="lg" icon="arrow-right">
                {cta.label}
              </Button>
            </div>
          )}
        </AnimatedReveal>
      </div>
    </section>
  );
}
