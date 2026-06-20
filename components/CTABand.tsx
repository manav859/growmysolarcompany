import { Button } from "./ui/Button";
import { MagneticButton } from "./ui/MagneticButton";
import { AnimatedReveal } from "./ui/AnimatedReveal";
import type { CTA } from "@/content/types";

/** Full-bleed navy CTA band with the amber sun-glow corner motif. */
export function CTABand({
  title,
  body,
  cta,
  supporting,
  magnetic = false,
}: {
  title: string;
  body?: string | string[];
  cta: CTA;
  supporting?: string;
  magnetic?: boolean;
}) {
  const paragraphs = Array.isArray(body) ? body : body ? [body] : [];
  return (
    <section className="relative overflow-hidden bg-navy-deep">
      {/* amber sun-glow corner */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-24 h-[480px] w-[480px] rounded-full"
        style={{
          background:
            "radial-gradient(closest-side, rgba(245,166,35,0.40), rgba(245,166,35,0.12) 55%, rgba(245,166,35,0) 75%)",
        }}
      />
      <div className="bg-grain absolute inset-0 opacity-[0.08]" aria-hidden="true" />
      <div className="container-site relative py-16 sm:py-20 lg:py-24">
        <AnimatedReveal className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <span className="accent-line mb-5" aria-hidden="true" />
          <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-h2">
            {title}
          </h2>
          {paragraphs.length > 0 && (
            <div className="mt-5 space-y-2 text-body leading-relaxed text-white/80">
              {paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          )}
          <div className="mt-8">
            {magnetic ? (
              <MagneticButton href={cta.href} icon="arrow-right">
                {cta.label}
              </MagneticButton>
            ) : (
              <Button href={cta.href} size="lg" icon="arrow-right">
                {cta.label}
              </Button>
            )}
          </div>
          {supporting && <p className="mt-5 text-small text-white/60">{supporting}</p>}
        </AnimatedReveal>
      </div>
    </section>
  );
}
