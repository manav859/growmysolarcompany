import Image from "next/image";
import Link from "next/link";
import { Icon, type IconKey } from "../ui/Icon";
import { present, type GlobalOptions } from "@/lib/data";

export function Footer({ options }: { options: GlobalOptions }) {
  const { logos, brandName, tagline, regions, footerColumns, social, contactInfo, copyright, legal } = options;

  // Only render what has a real value ("", null, and "#" all count as absent).
  const contactItems = (
    [
      { icon: "mail", value: contactInfo.email },
      { icon: "phone", value: contactInfo.phone },
      { icon: "map-pin", value: contactInfo.location },
    ] as { icon: IconKey; value: string }[]
  ).filter((i) => present(i.value));
  const socials = social.filter((s) => present(s.href));
  const legalLinks = legal.filter((l) => present(l.href));

  return (
    <footer className="relative overflow-hidden bg-navy-deep text-white">
      <div className="h-[3px] w-full bg-solar-amber" aria-hidden="true" />
      <div className="container-site py-16">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr_1fr]">
          {/* Brand */}
          <div className="max-w-sm">
            <Image src={logos.dark.src} alt={logos.dark.alt} width={180} height={60} className="h-11 w-auto" />
            {present(tagline) && <p className="mt-5 text-body leading-relaxed text-white/80">{tagline}</p>}
            {present(regions) && (
              <p className="mt-4 text-small font-semibold tracking-[0.04em] text-solar-amber">{regions}</p>
            )}
            {socials.length > 0 && (
              <ul className="mt-6 flex items-center gap-3">
                {socials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      aria-label={s.label}
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white outline-none transition-colors hover:bg-white/20"
                    >
                      <Icon name={s.icon} size={18} />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Link columns */}
          {footerColumns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h2 className="text-small font-semibold uppercase tracking-[0.12em] text-white">{col.title}</h2>
              <ul className="mt-5 space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-[15px] text-white/75 outline-none transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* Contact strip — only renders if at least one detail is present */}
        {contactItems.length > 0 && (
          <div className="mt-12 flex flex-wrap gap-x-8 gap-y-2 border-t border-white/10 pt-8 text-[15px] text-white/75">
            {contactItems.map((item) => (
              <span key={item.icon} className="inline-flex items-center gap-2">
                <Icon name={item.icon} size={16} className="text-solar-amber" /> {item.value}
              </span>
            ))}
          </div>
        )}

        {/* Bottom bar */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
          {present(copyright) && <p className="text-[13px] text-white/60">{copyright}</p>}
          {legalLinks.length > 0 && (
            <ul className="flex items-center gap-6">
              {legalLinks.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-[13px] text-white/60 outline-none hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </footer>
  );
}
