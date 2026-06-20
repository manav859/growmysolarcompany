"use client";

import Link from "next/link";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { buttonClasses, type ButtonVariant, type ButtonSize } from "./Button";
import { Icon, type IconKey } from "./Icon";

const MotionLink = motion.create(Link);

/**
 * Primary CTA with a subtle magnetic pull toward the cursor.
 * Falls back to a static button when the user prefers reduced motion.
 */
export interface MagneticButtonProps {
  children: React.ReactNode;
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  onDark?: boolean;
  icon?: IconKey;
  className?: string;
  strength?: number;
}

export function MagneticButton({
  children,
  href,
  variant = "primary",
  size = "lg",
  onDark = false,
  icon,
  className,
  strength = 0.35,
}: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 250, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 250, damping: 18, mass: 0.4 });

  function handleMove(e: React.MouseEvent) {
    if (reduce || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const mx = e.clientX - (rect.left + rect.width / 2);
    const my = e.clientY - (rect.top + rect.height / 2);
    x.set(mx * strength);
    y.set(my * strength);
  }

  function reset() {
    x.set(0);
    y.set(0);
  }

  return (
    <MotionLink
      ref={ref}
      href={href}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={reduce ? undefined : { x: sx, y: sy }}
      whileTap={{ scale: 0.97 }}
      className={buttonClasses({ variant, size, onDark, className })}
    >
      <span>{children}</span>
      {icon && <Icon name={icon} size={20} />}
    </MotionLink>
  );
}
