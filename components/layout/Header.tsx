"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";
import { Button } from "../ui/Button";
import { Icon } from "../ui/Icon";
import type { GlobalOptions } from "@/lib/data";

export function Header({ options }: { options: GlobalOptions }) {
  const { primaryNav, headerCta, logos, brandName } = options;
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // close mobile menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-50">
      <div className="h-[3px] w-full bg-solar-amber" aria-hidden="true" />
      <div
        className={cn(
          "bg-white transition-shadow duration-200",
          scrolled ? "shadow-header" : "shadow-none",
        )}
      >
        <div className="container-site flex h-[72px] items-center justify-between gap-4">
          <Link href="/" className="flex items-center outline-none" aria-label={`${brandName} — home`}>
            <Image
              src={logos.light.src}
              alt={logos.light.alt}
              width={180}
              height={60}
              priority
              className="h-12 w-auto"
            />
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
            {primaryNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={cn(
                  "font-display text-[15px] font-semibold outline-none transition-colors",
                  isActive(item.href) ? "text-primary-navy" : "text-ink-muted hover:text-primary-navy",
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:block">
            <Button href={headerCta.href} variant="primary" size="sm">
              {headerCta.label}
            </Button>
          </div>

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-card text-primary-navy lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <Icon name={menuOpen ? "x" : "menu"} size={26} />
          </button>
        </div>

        {/* Mobile menu */}
        <div id="mobile-menu" hidden={!menuOpen} className="border-t border-border-subtle lg:hidden">
          <nav aria-label="Mobile" className="container-site flex flex-col gap-1 py-4">
            {primaryNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={cn(
                  "rounded-card px-3 py-3 font-display text-base font-semibold outline-none",
                  isActive(item.href) ? "bg-primary-navy/5 text-primary-navy" : "text-ink hover:bg-bg-light",
                )}
              >
                {item.label}
              </Link>
            ))}
            <div className="px-1 pt-3">
              <Button href={headerCta.href} variant="primary" size="md" className="w-full">
                {headerCta.label}
              </Button>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
