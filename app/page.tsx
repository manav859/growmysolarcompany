import { HomeHero } from "@/components/HomeHero";
import { TrustMarquee } from "@/components/TrustMarquee";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "@/components/ServiceCard";
import { FeatureCard } from "@/components/ui/FeatureCard";
import { BlogCard } from "@/components/BlogCard";
import { CTABand } from "@/components/CTABand";
import { FAQAccordion } from "@/components/FAQAccordion";
import { Button } from "@/components/ui/Button";
import { SectionDivider } from "@/components/ui/SectionDivider";
import { AnimatedReveal, Stagger, StaggerItem } from "@/components/ui/AnimatedReveal";
import { getHomeContent } from "@/lib/data";

export const revalidate = 60;

export default async function HomePage() {
  const {
    hero,
    trustBar,
    homeServices,
    whyChooseUs,
    results,
    blogPreview,
    finalCta,
    homeFaqSection,
    services,
    faqs,
    featuredPosts,
  } = await getHomeContent();

  return (
    <>
      <HomeHero {...hero} highlights={trustBar.slice(0, 2)} />

      <div className="border-y border-border-subtle bg-white">
        <div className="container-site">
          <TrustMarquee items={trustBar} />
        </div>
      </div>

      {/* Services */}
      <Section bg="light" watermark="rays" glow>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow={homeServices.eyebrow}
            title={homeServices.title}
            intro={homeServices.intro}
            className="lg:max-w-2xl"
          />
          <div className="hidden lg:block">
            <Button href={homeServices.cta.href} variant="secondary" icon="arrow-right">
              {homeServices.cta.label}
            </Button>
          </div>
        </div>
        <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, i) => (
            <StaggerItem key={service.slug} className="h-full">
              <ServiceCard service={service} accent={i % 2 === 0 ? "amber" : "green"} />
            </StaggerItem>
          ))}
        </Stagger>
        <div className="mt-10 lg:hidden">
          <Button href={homeServices.cta.href} variant="secondary" icon="arrow-right" className="w-full">
            {homeServices.cta.label}
          </Button>
        </div>
      </Section>

      {/* Why Choose Us — dark navy band to break the white */}
      <SectionDivider from="light" to="navy" variant="diagonal" />
      <Section bg="navy" glow watermark="panels">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <AnimatedReveal>
            <SectionHeading
              eyebrow={whyChooseUs.eyebrow}
              title={whyChooseUs.title}
              intro={whyChooseUs.intro}
              onDark
              className="lg:max-w-2xl"
            />
          </AnimatedReveal>
          <AnimatedReveal className="lg:flex-none">
            <Button href={whyChooseUs.cta.href} variant="primary" icon="arrow-right">
              {whyChooseUs.cta.label}
            </Button>
          </AnimatedReveal>
        </div>
        <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {whyChooseUs.blocks.map((block, i) => (
            <StaggerItem key={block.title} className="h-full">
              <FeatureCard feature={block} accent={i % 2 === 0 ? "amber" : "green"} />
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      {/* Results */}
      <SectionDivider from="navy" to="muted" variant="curve" />
      <Section bg="muted">
        <SectionHeading eyebrow={results.eyebrow} title={results.title} intro={results.intro} />
        <Stagger className="mt-12 grid gap-6 lg:grid-cols-3">
          {results.audiences.map((audience, i) => (
            <StaggerItem key={audience.title} className="h-full">
              <article className="flex h-full flex-col gap-4 rounded-card bg-white p-8 shadow-card">
                <span className="font-display text-h2 font-extrabold leading-none text-solar-amber">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="text-xl font-bold text-ink">{audience.title}</h3>
                <p className="text-body leading-relaxed text-ink-muted">{audience.body}</p>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
        <AnimatedReveal className="mt-10">
          <Button href={results.cta.href} variant="secondary" icon="arrow-right">
            {results.cta.label}
          </Button>
        </AnimatedReveal>
      </Section>

      {/* Blog preview */}
      <Section bg="white" watermark="rays" glow>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading eyebrow={blogPreview.eyebrow} title={blogPreview.title} intro={blogPreview.intro} className="lg:max-w-2xl" />
          <div className="hidden lg:block">
            <Button href={blogPreview.cta.href} variant="secondary" icon="arrow-right">
              {blogPreview.cta.label}
            </Button>
          </div>
        </div>
        <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredPosts.map((post) => (
            <StaggerItem key={post.slug} className="h-full">
              <BlogCard post={post} />
            </StaggerItem>
          ))}
        </Stagger>
        <div className="mt-10 lg:hidden">
          <Button href={blogPreview.cta.href} variant="secondary" icon="arrow-right" className="w-full">
            {blogPreview.cta.label}
          </Button>
        </div>
      </Section>

      {/* Final CTA */}
      <CTABand title={finalCta.title} body={finalCta.body} cta={finalCta.cta} magnetic />

      {/* FAQ */}
      <Section bg="light" glow>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <AnimatedReveal>
            <SectionHeading eyebrow={homeFaqSection.eyebrow} title={homeFaqSection.title} intro={homeFaqSection.intro} />
            <div className="mt-8">
              <Button href={homeFaqSection.cta.href} variant="secondary" icon="arrow-right">
                {homeFaqSection.cta.label}
              </Button>
            </div>
          </AnimatedReveal>
          <AnimatedReveal>
            <FAQAccordion items={faqs} />
          </AnimatedReveal>
        </div>
      </Section>
    </>
  );
}
