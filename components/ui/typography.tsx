import * as React from "react";
import { cn } from "@/lib/utils";

// ─── Heading ─────────────────────────────────────────────────────────────

interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
  size?: "xs" | "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "display";
  serif?: boolean;
  gradient?: boolean;
}

const headingSizes = {
  xs: "text-lg font-semibold tracking-tight",
  sm: "text-xl font-semibold tracking-tight",
  md: "text-2xl font-bold tracking-tight",
  lg: "text-3xl font-bold tracking-tight",
  xl: "text-4xl font-bold tracking-tight",
  "2xl": "text-4xl md:text-5xl font-bold tracking-tight",
  "3xl": "text-5xl md:text-6xl font-bold tracking-tight",
  display: "text-5xl md:text-6xl lg:text-7xl font-black tracking-tighter",
} as const;

export function Heading({
  as: Comp = "h2",
  size = "xl",
  serif = false,
  gradient = false,
  className,
  children,
  ...props
}: HeadingProps) {
  return (
    <Comp
      className={cn(
        headingSizes[size],
        serif && "font-serif",
        gradient && "gradient-text",
        "text-balance",
        className
      )}
      {...props}
    >
      {children}
    </Comp>
  );
}

// ─── Text ─────────────────────────────────────────────────────────────────

interface TextProps extends React.HTMLAttributes<HTMLElement> {
  as?: "p" | "span" | "div";
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  muted?: boolean;
  subtle?: boolean;
}

const textSizes = {
  xs: "text-xs",
  sm: "text-sm",
  md: "text-base",
  lg: "text-lg",
  xl: "text-xl",
} as const;

export function Text({
  as: Comp = "p",
  size = "md",
  muted = false,
  subtle = false,
  className,
  ...props
}: TextProps) {
  return (
    <Comp
      className={cn(
        textSizes[size],
        muted && "text-[var(--color-fg-muted)]",
        subtle && "text-[var(--color-fg-subtle)]",
        "text-pretty leading-relaxed",
        className
      )}
      {...props}
    />
  );
}

// ─── Badge ────────────────────────────────────────────────────────────────

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "primary" | "subtle" | "outline" | "dark";
}

export function Badge({ variant = "primary", className, ...props }: BadgeProps) {
  const variants = {
    primary: "bg-[var(--color-primary-100)] text-[var(--color-primary-700)] border-[var(--color-primary-200)]",
    subtle: "bg-[var(--color-surface-alt)] text-[var(--color-fg-muted)] border-[var(--color-border)]",
    outline: "bg-transparent text-[var(--color-fg)] border-[var(--color-border-strong)]",
    dark: "bg-white/10 text-white border-white/20",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium",
        variants[variant],
        className
      )}
      {...props}
    />
  );
}

// ─── SectionLabel ─────────────────────────────────────────────────────────

interface SectionLabelProps extends React.HTMLAttributes<HTMLParagraphElement> {
  dark?: boolean;
}

export function SectionLabel({ dark = false, className, ...props }: SectionLabelProps) {
  return (
    <p
      className={cn(
        "text-sm font-semibold uppercase tracking-widest",
        dark ? "text-[var(--color-primary-300)]" : "text-[var(--color-primary-600)]",
        className
      )}
      {...props}
    />
  );
}
