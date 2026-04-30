import * as React from "react";
import { cn } from "@/lib/utils";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "bordered" | "elevated" | "glass" | "dark";
  hover?: boolean;
}

export function Card({
  variant = "default",
  hover = false,
  className,
  ...props
}: CardProps) {
  const variants = {
    default: "bg-[var(--color-surface)] border border-[var(--color-border)] shadow-[var(--shadow-sm)]",
    bordered: "bg-[var(--color-surface)] border-2 border-[var(--color-border)]",
    elevated: "bg-[var(--color-surface)] shadow-[var(--shadow-lg)]",
    glass: "bg-white/60 backdrop-blur-sm border border-white/80 shadow-[var(--shadow-md)]",
    dark: "bg-[var(--color-surface-dark-alt)] border border-white/10 shadow-[var(--shadow-lg)]",
  };

  return (
    <div
      className={cn(
        "rounded-[var(--radius-xl)] p-6",
        variants[variant],
        hover && "transition-all duration-200 hover:shadow-[var(--shadow-xl)] hover:-translate-y-0.5 cursor-pointer",
        className
      )}
      {...props}
    />
  );
}

export function CardHeader({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("mb-4", className)} {...props} />;
}

export function CardTitle({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={cn("text-lg font-semibold tracking-tight text-[var(--color-fg)]", className)}
      {...props}
    />
  );
}

export function CardDescription({ className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={cn("text-sm text-[var(--color-fg-muted)] leading-relaxed", className)}
      {...props}
    />
  );
}

export function CardContent({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("", className)} {...props} />;
}

export function CardFooter({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("mt-4 flex items-center", className)} {...props} />;
}
