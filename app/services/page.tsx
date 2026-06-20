import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceSection } from "@/components/ServiceSection";
import { FeatureCard } from "@/components/ui/FeatureCard";
import { SectionDivider } from "@/components/ui/SectionDivider";
import { CTABand } from "@/components/CTABand";
import { AnimatedReveal, Stagger, StaggerItem } from "@/components/ui/AnimatedReveal";
import { getServicesContent } from "@/lib/data";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const { meta } = await getServicesContent();
  return { title: meta.title, description: meta.description };
}

export default async function ServicesPage() {
  const { hero, intro, services, ourProcess, whyServicesBetter, servicesFinalCta } = await getServicesContent();
  return (
    <>
      <PageHero
        eyebrow={hero.eyebrow}
        title={hero.title}
        body={hero.body}
        cta={hero.cta}
      />

      {/* Intro */}
      <Section bg="white" glow>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
          <AnimatedReveal>
            <SectionHeading eyebrow={intro.eyebrow} title={intro.title} />
          </AnimatedReveal>
          <AnimatedReveal className="space-y-5 text-lg leading-relaxed text-ink-muted">
            {intro.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </AnimatedReveal>
        </div>
      </Section>

      {/* 8 alternating service sections */}
      {services.map((service, i) => (
        <Section
          key={service.slug}
          id={service.slug}
          bg={i % 2 === 0 ? "light" : "white"}
          watermark={i % 2 === 0 ? "rays" : "panels"}
          glow={i % 2 === 0}
        >
          <ServiceSection service={service} index={i} reverse={i % 2 === 1} />
        </Section>
      ))}

      {/* Our Process — dark band */}
      <SectionDivider from="white" to="navy" variant="curve" />
      <Section bg="navy" glow watermark="panels">
        <SectionHeading eyebrow={ourProcess.eyebrow} title={ourProcess.title} onDark />
        <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {ourProcess.steps.map((step) => (
            <StaggerItem key={step.step} className="h-full">
              <article className="flex h-full flex-col gap-3 rounded-card bg-white/5 p-7 ring-1 ring-white/10">
                <span className="font-display text-h2 font-extrabold leading-none text-solar-amber">{step.step}</span>
                <h3 className="text-xl font-bold text-white">{step.title}</h3>
                <p className="text-[15px] leading-relaxed text-white/75">{step.body}</p>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      {/* Why Our Services Work Better */}
      <Section bg="muted" watermark="rays" glow>
        <SectionHeading eyebrow={whyServicesBetter.eyebrow} title={whyServicesBetter.title} />
        <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {whyServicesBetter.blocks.map((block, i) => (
            <StaggerItem key={block.title} className="h-full">
              <FeatureCard feature={block} accent={i % 2 === 0 ? "amber" : "green"} />
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      <CTABand
        title={servicesFinalCta.title}
        body={servicesFinalCta.body}
        cta={servicesFinalCta.cta}
        supporting={servicesFinalCta.supportingLine}
        magnetic
      />
    </>
  );
}
