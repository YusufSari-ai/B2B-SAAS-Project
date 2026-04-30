import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  [
    "inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium",
    "transition-all duration-200 ease-out",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary-500)] focus-visible:ring-offset-2",
    "disabled:pointer-events-none disabled:opacity-50",
    "cursor-pointer select-none",
  ].join(" "),
  {
    variants: {
      variant: {
        primary: [
          "bg-[var(--color-primary-600)] text-white",
          "hover:bg-[var(--color-primary-700)] active:bg-[var(--color-primary-800)]",
          "shadow-[var(--shadow-primary)] hover:shadow-[var(--shadow-primary-lg)]",
          "hover:-translate-y-0.5 active:translate-y-0",
        ].join(" "),
        secondary: [
          "bg-white text-[var(--color-primary-600)] border border-[var(--color-primary-200)]",
          "hover:bg-[var(--color-primary-50)] hover:border-[var(--color-primary-300)]",
          "shadow-[var(--shadow-sm)]",
        ].join(" "),
        outline: [
          "border border-[var(--color-border-strong)] bg-transparent text-[var(--color-fg)]",
          "hover:bg-[var(--color-surface-alt)] hover:border-[var(--color-fg-subtle)]",
        ].join(" "),
        ghost: [
          "bg-transparent text-[var(--color-fg-muted)]",
          "hover:bg-[var(--color-surface-alt)] hover:text-[var(--color-fg)]",
        ].join(" "),
        "ghost-inverse": [
          "bg-transparent text-white/80",
          "hover:bg-white/10 hover:text-white",
        ].join(" "),
        destructive: [
          "bg-[var(--color-error)] text-white",
          "hover:bg-red-600 active:bg-red-700",
        ].join(" "),
        link: [
          "bg-transparent text-[var(--color-primary-600)] underline-offset-4",
          "hover:underline p-0 h-auto",
        ].join(" "),
        "inverse-primary": [
          "bg-white text-[var(--color-primary-700)]",
          "hover:bg-[var(--color-primary-50)] active:bg-[var(--color-primary-100)]",
          "shadow-[var(--shadow-md)]",
          "hover:-translate-y-0.5 active:translate-y-0",
        ].join(" "),
      },
      size: {
        sm: "h-9 px-3.5 text-sm rounded-[var(--radius-md)]",
        md: "h-11 px-5 text-sm rounded-[var(--radius-lg)]",
        lg: "h-13 px-7 text-base rounded-[var(--radius-lg)]",
        xl: "h-14 px-8 text-base rounded-[var(--radius-xl)]",
        icon: "h-10 w-10 rounded-[var(--radius-lg)]",
        "icon-sm": "h-8 w-8 rounded-[var(--radius-md)]",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref}
        className={cn(buttonVariants({ variant, size }), className)}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
