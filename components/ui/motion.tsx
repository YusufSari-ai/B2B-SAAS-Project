"use client";

/**
 * Shared Framer Motion animation primitives.
 * All components here are Client Components — import freely from Server Components
 * by passing server-rendered content as children.
 */

import * as React from "react";
import { motion, useInView, type Variants, type HTMLMotionProps } from "framer-motion";

// ─── Shared variants ───────────────────────────────────────────────────────────

export const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

export const fadeInVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.4, ease: "easeOut" },
  },
};

export const scaleInVariants: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

export const staggerContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

export const staggerItemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

// ─── FadeIn ───────────────────────────────────────────────────────────────────
/**
 * Fades-in and slides-up an element when it enters the viewport.
 * Works as a simple wrapper around any content.
 */
interface FadeInProps extends Omit<HTMLMotionProps<"div">, "variants" | "initial" | "animate"> {
  /** Pixels before entering viewport to trigger animation */
  threshold?: number;
  /** Delay before animation starts (seconds) */
  delay?: number;
  /** Animation variant style */
  variant?: "fadeUp" | "fadeIn" | "scaleIn";
  /** Only animate once (default: true) */
  once?: boolean;
  children: React.ReactNode;
}

export function FadeIn({
  children,
  threshold = 80,
  delay = 0,
  variant = "fadeUp",
  once = true,
  className,
  ...props
}: FadeInProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once, margin: `-${threshold}px 0px` as `${number}px` });

  const variants =
    variant === "fadeIn"
      ? fadeInVariants
      : variant === "scaleIn"
        ? scaleInVariants
        : fadeUpVariants;

  return (
    <motion.div
      ref={ref}
      variants={variants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      className={className}
      style={{ willChange: "transform, opacity" }}
      transition={delay > 0 ? { delay } : undefined}
      {...props}
    >
      {children}
    </motion.div>
  );
}

// ─── StaggerGroup ─────────────────────────────────────────────────────────────
/**
 * Container that staggers its direct children into view.
 * Wrap stagger items with <StaggerItem>.
 */
interface StaggerGroupProps {
  children: React.ReactNode;
  className?: string;
  /** Extra delay before first child animates (seconds) */
  delay?: number;
  /** Gap between each child animation (seconds) */
  stagger?: number;
  /** Viewport offset before triggering (px) */
  threshold?: number;
  once?: boolean;
  as?: keyof React.JSX.IntrinsicElements;
}

export function StaggerGroup({
  children,
  className,
  delay = 0.05,
  stagger = 0.08,
  threshold = 60,
  once = true,
}: StaggerGroupProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once, margin: `-${threshold}px 0px` as `${number}px` });

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: stagger,
        delayChildren: delay,
      },
    },
  };

  return (
    <motion.div
      ref={ref}
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ─── StaggerItem ──────────────────────────────────────────────────────────────
/**
 * An individual item inside a <StaggerGroup>.
 */
interface StaggerItemProps extends Omit<HTMLMotionProps<"div">, "variants"> {
  children: React.ReactNode;
  className?: string;
}

export function StaggerItem({ children, className, ...props }: StaggerItemProps) {
  return (
    <motion.div variants={staggerItemVariants} className={className} {...props}>
      {children}
    </motion.div>
  );
}

// ─── HoverCard ────────────────────────────────────────────────────────────────
/**
 * Wraps a card element with a subtle lift-on-hover animation.
 */
interface HoverCardProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  className?: string;
}

export function HoverCard({ children, className, ...props }: HoverCardProps) {
  return (
    <motion.div
      className={className}
      whileHover={{ y: -4, transition: { duration: 0.2, ease: "easeOut" } }}
      whileTap={{ scale: 0.98 }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
