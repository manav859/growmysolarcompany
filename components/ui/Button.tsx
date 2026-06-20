"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Icon, type IconKey } from "./Icon";

export type ButtonVariant = "primary" | "secondary" | "green";
export type ButtonSize = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-card font-display font-extrabold leading-none transition-shadow duration-200 select-none";

const sizes: Record<ButtonSize, string> = {
  sm: "px-5 py-2.5 text-[13px]",
  md: "px-7 py-3.5 text-[15px]",
  lg: "px-8 py-4 text-base sm:px-9",
};

function variantClasses(variant: ButtonVariant, onDark: boolean): string {
  switch (variant) {
    case "primary":
      return "bg-solar-amber text-primary-navy shadow-btn hover:shadow-card-hover";
    case "green":
      return "bg-growth-green text-white shadow-btn-green hover:shadow-card-hover";
    case "secondary":
      return onDark
        ? "border-2 border-white/55 text-white hover:border-white"
        : "border-2 border-primary-navy text-primary-navy bg-white hover:shadow-card";
  }
}

export function buttonClasses(opts: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  onDark?: boolean;
  className?: string;
}): string {
  const { variant = "primary", size = "md", onDark = false, className } = opts;
  return cn(base, sizes[size], variantClasses(variant, onDark), className);
}

export interface ButtonProps {
  children: ReactNode;
  href?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  onDark?: boolean;
  icon?: IconKey;
  className?: string;
  type?: "button" | "submit";
  onClick?: () => void;
  disabled?: boolean;
  "aria-label"?: string;
}

const MotionLink = motion.create(Link);
const hover = { y: -3 };
const tap = { y: 0, scale: 0.98 };

export function Button({
  children,
  href,
  variant = "primary",
  size = "md",
  onDark = false,
  icon,
  className,
  type = "button",
  onClick,
  disabled,
  ...rest
}: ButtonProps) {
  const classes = buttonClasses({ variant, size, onDark, className });
  const content = (
    <>
      <span>{children}</span>
      {icon && <Icon name={icon} size={18} />}
    </>
  );

  if (href) {
    const isInternal = href.startsWith("/") || href.startsWith("#");
    if (isInternal) {
      return (
        <MotionLink href={href} className={classes} whileHover={hover} whileTap={tap} {...rest}>
          {content}
        </MotionLink>
      );
    }
    return (
      <motion.a href={href} className={classes} whileHover={hover} whileTap={tap} {...rest}>
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={cn(classes, disabled && "opacity-60 cursor-not-allowed")}
      whileHover={disabled ? undefined : hover}
      whileTap={disabled ? undefined : tap}
      {...rest}
    >
      {content}
    </motion.button>
  );
}
