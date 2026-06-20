import type { Service } from "@/content/types";
import { cn } from "@/lib/cn";
import { Icon } from "./ui/Icon";
import { Button } from "./ui/Button";
import { Eyebrow } from "./ui/Eyebrow";
import { AnimatedReveal } from "./ui/AnimatedReveal";
import { SectionWatermark } from "./ui/SectionWatermark";

/** Full alternating service section for the /services page. */
export function ServiceSection({
  service,
  index,
  reverse = false,
}: {
  service: Service;
  index: number;
  reverse?: boolean;
}) {
  const num = String(index + 1).padStart(2, "0");
  return (
    <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
      {/* Content */}
      <AnimatedReveal className={cn(reverse && "lg:order-2")}>
        <Eyebrow>{`Service ${num} — ${service.name}`}</Eyebrow>
        <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-h2">
          {service.title}
        </h2>
        <div className="mt-5 space-y-4 text-body leading-relaxed text-ink-muted">
          {service.body.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        <p className="mt-8 text-small font-semibold uppercase tracking-[0.12em] text-ink">
          What’s included
        </p>
        <ul className="mt-4 grid gap-x-6 gap-y-3 sm:grid-cols-2">
          {service.included.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-[15px] text-ink">
              <span className="mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-growth-green/15 text-growth-green">
                <Icon name="check" size={14} />
              </span>
              {item}
            </li>
          ))}
        </ul>

        <div className="mt-8">
          <Button href={service.cta.href} variant="primary" icon="arrow-right">
            {service.cta.label}
          </Button>
        </div>
      </AnimatedReveal>

      {/* Visual */}
      <AnimatedReveal className={cn(reverse && "lg:order-1")}>
        <div className="relative overflow-hidden rounded-card bg-dawn-hero p-8 shadow-card sm:p-10">
          <SectionWatermark variant="panels" className="opacity-60" />
          <div className="bg-grain absolute inset-0 opacity-[0.12]" aria-hidden="true" />
          <div className="relative flex flex-col gap-8">
            <span className="flex h-20 w-20 items-center justify-center rounded-full bg-white/10 text-solar-amber ring-1 ring-white/15 backdrop-blur">
              <Icon name={service.icon} size={40} />
            </span>
            <div className="rounded-card bg-white/10 p-5 ring-1 ring-white/15 backdrop-blur">
              <p className="text-small font-semibold uppercase tracking-[0.12em] text-solar-amber">
                Best for
              </p>
              <p className="mt-2 text-[15px] leading-relaxed text-white/90">{service.bestFor}</p>
            </div>
          </div>
        </div>
      </AnimatedReveal>
    </div>
  );
}
