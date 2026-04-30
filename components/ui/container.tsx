import * as React from "react";
import { cn } from "@/lib/utils";

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: "sm" | "md" | "lg" | "xl" | "full";
  as?: React.ElementType;
}

const sizeClasses = {
  sm: "max-w-3xl",
  md: "max-w-5xl",
  lg: "max-w-6xl",
  xl: "max-w-7xl",
  full: "max-w-full",
} as const;

export function Container({
  className,
  size = "xl",
  as: Comp = "div",
  ...props
}: ContainerProps) {
  return (
    <Comp
      className={cn("mx-auto w-full px-4 sm:px-6 lg:px-8", sizeClasses[size], className)}
      {...props}
    />
  );
}

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  as?: React.ElementType;
  spacing?: "sm" | "md" | "lg";
}

const spacingClasses = {
  sm: "py-16 md:py-20",
  md: "py-20 md:py-24",
  lg: "py-24 md:py-32",
} as const;

export function Section({
  className,
  spacing = "lg",
  as: Comp = "section",
  ...props
}: SectionProps) {
  return (
    <Comp
      className={cn(spacingClasses[spacing], className)}
      {...props}
    />
  );
}
