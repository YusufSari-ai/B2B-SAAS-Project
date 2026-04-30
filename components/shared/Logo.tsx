import Link from "next/link";
import { cn } from "@/lib/utils";
import { APP_NAME } from "@/lib/constants";

interface LogoProps {
  className?: string;
  variant?: "default" | "inverse";
  size?: "sm" | "md" | "lg";
  href?: string;
}

const sizes = {
  sm: { icon: 28, text: "text-lg" },
  md: { icon: 32, text: "text-xl" },
  lg: { icon: 40, text: "text-2xl" },
} as const;

export function Logo({
  className,
  variant = "default",
  size = "md",
  href = "/",
}: LogoProps) {
  const s = sizes[size];
  const isInverse = variant === "inverse";

  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary-500)] rounded-lg",
        className
      )}
      aria-label={APP_NAME}
    >
      {/* Icon mark */}
      <span
        className="relative flex shrink-0 items-center justify-center rounded-[10px] bg-[var(--color-primary-600)]"
        style={{ width: s.icon, height: s.icon }}
        aria-hidden="true"
      >
        {/* Calendar icon abstracted as SVG */}
        <svg
          width={s.icon * 0.55}
          height={s.icon * 0.55}
          viewBox="0 0 20 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect x="2" y="4" width="16" height="14" rx="2" stroke="white" strokeWidth="1.5" />
          <path d="M2 8h16" stroke="white" strokeWidth="1.5" />
          <path d="M6 2v4M14 2v4" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="7" cy="12" r="1" fill="white" />
          <circle cx="10" cy="12" r="1" fill="white" />
          <circle cx="13" cy="12" r="1" fill="white" />
        </svg>
        {/* Gradient overlay */}
        <span
          className="absolute inset-0 rounded-[10px]"
          style={{
            background:
              "linear-gradient(135deg, rgba(255,255,255,0.15) 0%, transparent 60%)",
          }}
        />
      </span>

      {/* Wordmark */}
      <span
        className={cn(
          s.text,
          "font-bold tracking-tight leading-none",
          isInverse ? "text-white" : "text-[var(--color-fg)]"
        )}
      >
        Randevu
        <span
          className={cn(
            isInverse ? "text-[var(--color-primary-300)]" : "text-[var(--color-primary-600)]"
          )}
        >
          Online
        </span>
      </span>
    </Link>
  );
}
