import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/ui/Section";
import { ContactForm } from "@/components/ContactForm";
import { Button } from "@/components/ui/Button";
import { Icon, type IconKey } from "@/components/ui/Icon";
import { AnimatedReveal } from "@/components/ui/AnimatedReveal";
import { getGlobalOptions, present } from "@/lib/data";
import { contactMeta, contactHero, contactForm, directContact, bookCall } from "@/content/contact";

export const revalidate = 60;

export const metadata: Metadata = {
  title: contactMeta.title,
  description: contactMeta.description,
};

export default async function ContactPage() {
  const options = await getGlobalOptions();
  const details = (
    [
      { label: "Email", value: options.contactInfo.email, icon: "mail" },
      { label: "Phone / WhatsApp", value: options.contactInfo.phone, icon: "phone" },
      { label: "Location", value: options.contactInfo.location, icon: "map-pin" },
      { label: "Hours", value: options.contactInfo.hours, icon: "clock" },
    ] as { label: string; value: string; icon: IconKey }[]
  ).filter((d) => present(d.value));
  return (
    <>
      <PageHero eyebrow={contactHero.eyebrow} title={contactHero.title} body={contactHero.body} />

      <Section bg="light" watermark="rays" glow>
        <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr] lg:gap-12">
          {/* Form */}
          <AnimatedReveal>
            <div className="mb-6">
              <h2 className="text-3xl font-extrabold tracking-tight text-ink">{contactForm.heading}</h2>
              <p className="mt-2 text-body text-ink-muted">{contactForm.subheading}</p>
            </div>
            <ContactForm />
          </AnimatedReveal>

          {/* Sidebar */}
          <AnimatedReveal className="flex flex-col gap-6">
            <div className="relative overflow-hidden rounded-card bg-navy-deep p-8 text-white">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-12 h-56 w-56 rounded-full"
                style={{
                  background:
                    "radial-gradient(closest-side, rgba(245,166,35,0.35), rgba(245,166,35,0) 70%)",
                }}
              />
              <h2 className="relative text-xl font-bold">{directContact.title}</h2>
              {details.length > 0 && (
                <ul className="relative mt-6 space-y-4">
                  {details.map((d) => (
                    <li key={d.label} className="flex items-start gap-3">
                      <span className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-white/10 text-solar-amber">
                        <Icon name={d.icon} size={18} />
                      </span>
                      <span>
                        <span className="block text-small uppercase tracking-[0.12em] text-white/55">{d.label}</span>
                        <span className="text-[15px] text-white/90">{d.value}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              )}
              {present(options.regions) && (
                <p className="relative mt-6 border-t border-white/10 pt-5 text-[15px] font-medium text-solar-amber">
                  {options.regions}
                </p>
              )}
            </div>

            <div className="rounded-card bg-white p-8 shadow-card">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-growth-green/15 text-growth-green">
                <Icon name="calendar" size={24} />
              </span>
              <p className="mt-5 text-small font-semibold uppercase tracking-[0.12em] text-ink-muted">
                {bookCall.title}
              </p>
              <h3 className="mt-1 text-xl font-bold text-ink">{bookCall.heading}</h3>
              <p className="mt-3 text-body leading-relaxed text-ink-muted">{bookCall.body}</p>
              <div className="mt-6">
                <Button href={bookCall.cta.href} variant="green" icon="arrow-right">
                  {bookCall.cta.label}
                </Button>
              </div>
            </div>
          </AnimatedReveal>
        </div>
      </Section>
    </>
  );
}
