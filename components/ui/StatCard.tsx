"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import type { Stat } from "@/content/types";
import { cn } from "@/lib/cn";

function formatNumber(n: number): string {
  return Math.round(n).toLocaleString("en-US");
}

/** Stat card with a count-up animation when scrolled into view. */
export function StatCard({ stat, onDark = false }: { stat: Stat; onDark?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(reduce ? stat.value : 0);

  useEffect(() => {
    if (!inView || reduce) {
      setDisplay(stat.value);
      return;
    }
    let raf = 0;
    const duration = 1200;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      // ease-out cubic
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(stat.value * eased);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduce, stat.value]);

  return (
    <div
      ref={ref}
      className={cn(
        "flex flex-col rounded-card p-6 sm:p-8",
        onDark ? "bg-white/5 ring-1 ring-white/10" : "bg-white shadow-card",
      )}
    >
      <div
        className={cn(
          "font-display text-h1 font-extrabold leading-none tracking-tight tabular-nums",
          onDark ? "text-white" : "text-primary-navy",
        )}
      >
        {stat.prefix}
        {formatNumber(display)}
        {stat.suffix}
      </div>
      <span className="mt-4 h-1 w-12 rounded-full bg-solar-amber" aria-hidden="true" />
      <p
        className={cn(
          "mt-4 text-small font-semibold uppercase tracking-[0.12em]",
          onDark ? "text-white/70" : "text-ink-muted",
        )}
      >
        {stat.label}
      </p>
    </div>
  );
}
