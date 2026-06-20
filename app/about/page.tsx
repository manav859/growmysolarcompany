import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatCard } from "@/components/ui/StatCard";
import { SectionDivider } from "@/components/ui/SectionDivider";
import { CTABand } from "@/components/CTABand";
import { Icon } from "@/components/ui/Icon";
import { AnimatedReveal, Stagger, StaggerItem } from "@/components/ui/AnimatedReveal";
import { getAboutContent } from "@/lib/data";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const { meta } = await getAboutContent();
  return { title: meta.title, description: meta.description };
}

export default async function AboutPage() {
  const { hero, ourStory, whatWeBelieve, whoWeWorkWith, ourApproach, aboutNumbers, aboutCta } =
    await getAboutContent();
  return (
    <>
      <PageHero eyebrow={hero.eyebrow} title={hero.title} body={hero.body} />

      {/* Our Story */}
      <Section bg="light" watermark="rays" glow>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
          <AnimatedReveal>
            <SectionHeading eyebrow={ourStory.eyebrow} title={ourStory.title} />
          </AnimatedReveal>
          <AnimatedReveal className="space-y-5 text-body leading-relaxed text-ink-muted">
            <p className="text-lg font-medium text-ink">{ourStory.lead}</p>
            <ul className="space-y-3">
              {ourStory.problems.map((p) => (
                <li key={p} className="flex items-start gap-3">
                  <span className="mt-1.5 h-2 w-2 flex-none rounded-full bg-solar-amber" aria-hidden="true" />
                  {p}
                </li>
              ))}
            </ul>
            {ourStory.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <ul className="space-y-3">
              {ourStory.principles.map((p) => (
                <li key={p} className="flex items-start gap-3 text-ink">
                  <span className="mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-growth-green/15 text-growth-green">
                    <Icon name="check" size={14} />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
            <p className="font-display text-lg font-bold text-primary-navy">{ourStory.closing}</p>
          </AnimatedReveal>
        </div>
      </Section>

      {/* What We Believe */}
      <Section bg="white" watermark="rays" glow>
        <SectionHeading eyebrow={whatWeBelieve.eyebrow} title={whatWeBelieve.title} />
        <Stagger className="mt-12 grid gap-6 lg:grid-cols-2">
          {whatWeBelieve.values.map((value, i) => (
            <StaggerItem key={value.title} className="h-full">
              <article className="flex h-full flex-col gap-4 rounded-card bg-white p-8 shadow-card">
                <span
                  className={`flex h-12 w-12 items-center justify-center rounded-full font-display text-lg font-extrabold ${
                    i % 2 === 0 ? "bg-solar-amber/15 text-solar-amber" : "bg-growth-green/15 text-growth-green"
                  }`}
                >
                  {i + 1}
                </span>
                <h3 className="text-xl font-bold text-ink">{value.title}</h3>
                <div className="space-y-3 text-body leading-relaxed text-ink-muted">
                  {value.body.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      {/* Who We Work With */}
      <Section bg="muted" watermark="panels">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
          <AnimatedReveal>
            <SectionHeading eyebrow={whoWeWorkWith.eyebrow} title={whoWeWorkWith.title} intro={whoWeWorkWith.intro} />
          </AnimatedReveal>
          <AnimatedReveal>
            <ul className="grid gap-4 sm:grid-cols-2">
              {whoWeWorkWith.items.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 rounded-card bg-white px-5 py-4 text-[15px] font-medium text-ink shadow-card"
                >
                  <span className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-primary-navy/10 text-primary-navy">
                    <Icon name="check" size={16} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-body font-medium text-primary-navy">{whoWeWorkWith.footnote}</p>
          </AnimatedReveal>
        </div>
      </Section>

      {/* Our Approach */}
      <Section bg="white" glow>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
          <AnimatedReveal>
            <SectionHeading eyebrow={ourApproach.eyebrow} title={ourApproach.title} />
          </AnimatedReveal>
          <Stagger className="space-y-5">
            {ourApproach.body.map((p) => (
              <StaggerItem key={p}>
                <p className="text-lg leading-relaxed text-ink-muted">{p}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </Section>

      {/* By the Numbers */}
      <SectionDivider from="white" to="gradient" variant="diagonal" />
      <Section bg="gradient" glow watermark="panels">
        <SectionHeading eyebrow={aboutNumbers.eyebrow} title={aboutNumbers.title} onDark />
        <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {aboutNumbers.stats.map((stat) => (
            <StaggerItem key={stat.label} className="h-full">
              <StatCard stat={stat} onDark />
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      <CTABand title={aboutCta.title} body={aboutCta.body} cta={aboutCta.cta} magnetic />
    </>
  );
}
