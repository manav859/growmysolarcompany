"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion, type Variants } from "framer-motion";
import { Button } from "./ui/Button";
import { MagneticButton } from "./ui/MagneticButton";
import { PanelGrid } from "./PanelGrid";
import { Icon } from "./ui/Icon";
import type { CTA } from "@/content/types";

interface HomeHeroProps {
  eyebrow: string;
  title: string;
  body: string[];
  primaryCta: CTA;
  secondaryCta: CTA;
  trustLine: string;
  /** Short trust points shown as floating chips over the artwork. */
  highlights?: string[];
}

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.08 } },
};
const item: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] } },
};

export function HomeHero({
  eyebrow,
  title,
  body,
  primaryCta,
  secondaryCta,
  trustLine,
  highlights = [],
}: HomeHeroProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const panelY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -60]);
  const glowY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 40]);

  const chip = (label: string, icon: "check" | "sun", className: string, accent: string, delay: number) => (
    <motion.div
      className={`absolute z-10 flex items-center gap-2 rounded-card bg-white/10 px-3.5 py-2.5 text-[13px] font-semibold text-white shadow-[0_12px_30px_-10px_rgba(0,0,0,0.5)] ring-1 ring-white/20 backdrop-blur-md ${className}`}
      initial={reduce ? false : { opacity: 0, y: 12, scale: 0.92 }}
      animate={reduce ? undefined : { opacity: 1, y: [0, -7, 0], scale: 1 }}
      transition={{
        opacity: { duration: 0.5, delay },
        scale: { duration: 0.5, delay },
        y: { duration: 6, ease: "easeInOut", repeat: Infinity, delay },
      }}
    >
      <span className={`flex h-6 w-6 items-center justify-center rounded-full ${accent}`}>
        <Icon name={icon} size={14} />
      </span>
      {label}
    </motion.div>
  );

  return (
    <section ref={ref} className="relative overflow-hidden bg-dawn-hero">
      {/* soft radial sun-glow behind headline (gentle pulse) */}
      <motion.div
        aria-hidden="true"
        style={{ y: glowY }}
        className="pointer-events-none absolute right-[6%] top-[-10%] h-[560px] w-[560px] rounded-full motion-safe:animate-sun-pulse"
      >
        <div
          className="h-full w-full rounded-full"
          style={{
            background:
              "radial-gradient(closest-side, rgba(255,210,122,0.55), rgba(245,166,35,0.22) 48%, rgba(245,166,35,0) 72%)",
          }}
        />
      </motion.div>

      {/* grain for depth */}
      <div className="bg-grain absolute inset-0 opacity-[0.10]" aria-hidden="true" />

      <div className="container-site relative">
        <div className="grid items-center gap-10 py-16 sm:py-20 lg:grid-cols-[1.05fr_1fr] lg:gap-12 lg:py-24">
          {/* Content — staggered on load, vertically centred against the artwork */}
          <motion.div
            className="max-w-xl"
            variants={reduce ? undefined : container}
            initial={reduce ? false : "hidden"}
            animate={reduce ? undefined : "show"}
          >
            <motion.div variants={reduce ? undefined : item}>
              <span className="accent-line mb-4" aria-hidden="true" />
              <p className="eyebrow">{eyebrow}</p>
            </motion.div>

            <motion.h1
              variants={reduce ? undefined : item}
              className="mt-4 font-display font-extrabold leading-[1.07] tracking-[-0.02em] text-white text-[clamp(30px,3.3vw,52px)]"
            >
              {title}
            </motion.h1>

            <motion.div
              variants={reduce ? undefined : item}
              className="mt-5 max-w-[500px] space-y-3 text-[17px] leading-relaxed text-white/85"
            >
              {body.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </motion.div>

            <motion.div
              variants={reduce ? undefined : item}
              className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center"
            >
              <MagneticButton href={primaryCta.href} icon="arrow-right">
                {primaryCta.label}
              </MagneticButton>
              <Button href={secondaryCta.href} variant="secondary" size="lg" onDark>
                {secondaryCta.label}
              </Button>
            </motion.div>

            <motion.p variants={reduce ? undefined : item} className="mt-7 text-small text-white/65">
              {trustLine}
            </motion.p>
          </motion.div>

          {/* Visual: tilted panel grid + growth arrow (parallax + float + floating chips) */}
          <motion.div
            style={{ y: panelY }}
            className="relative mx-auto hidden h-[480px] w-full max-w-[600px] lg:block"
          >
            {/* grounding reflection */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-6 bottom-2 h-24 rounded-[50%] bg-navy-deep/60 blur-2xl"
            />

            <motion.div
              className="absolute inset-0"
              animate={reduce ? undefined : { y: [0, -12, 0] }}
              transition={{ duration: 7, ease: "easeInOut", repeat: Infinity }}
              aria-hidden="true"
            >
              <PanelGrid className="absolute inset-0 h-full w-full drop-shadow-[0_30px_60px_rgba(10,25,45,0.45)]" />
              <svg viewBox="0 0 600 560" className="absolute inset-0 h-full w-full" fill="none">
                <defs>
                  <filter id="greenGlow" x="-30%" y="-30%" width="160%" height="160%">
                    <feDropShadow dx="0" dy="8" stdDeviation="10" floodColor="#5BB430" floodOpacity="0.5" />
                  </filter>
                </defs>
                <g filter="url(#greenGlow)">
                  <motion.path
                    d="M40 540 C 230 470, 300 320, 520 150"
                    stroke="#5BB430"
                    strokeWidth="18"
                    strokeLinecap="round"
                    initial={reduce ? false : { pathLength: 0 }}
                    animate={reduce ? undefined : { pathLength: 1 }}
                    transition={{ duration: 1, ease: "easeOut", delay: 0.5 }}
                  />
                  <motion.path
                    d="M556 96 L486 138 L548 178 Z"
                    fill="#5BB430"
                    initial={reduce ? false : { opacity: 0, scale: 0.6 }}
                    animate={reduce ? undefined : { opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: 1.4 }}
                    style={{ transformOrigin: "520px 137px" }}
                  />
                </g>
              </svg>
            </motion.div>

            {/* floating trust chips (real brand copy) */}
            {highlights[0] &&
              chip(highlights[0], "sun", "left-[-3%] top-[12%]", "bg-solar-amber/25 text-solar-amber", 0.9)}
            {highlights[1] &&
              chip(highlights[1], "check", "bottom-[12%] right-[-2%]", "bg-growth-green/25 text-growth-green", 1.15)}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
