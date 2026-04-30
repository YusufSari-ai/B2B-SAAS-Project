"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Loader2, CheckCircle2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "@/lib/use-toast";

// ─── Validation schema ─────────────────────────────────────────────────────────
const schema = z.object({
  email: z.string().email("Please enter a valid email address"),
  // Honeypot — must stay empty
  website: z.string().max(0).optional(),
});

type FormValues = z.infer<typeof schema>;
type FormState = "idle" | "submitting" | "success" | "error" | "duplicate";

interface NewsletterFormProps {
  /** Input placeholder text */
  placeholder?: string;
  /** CTA button label */
  buttonLabel?: string;
  /** Compact single-row layout (default) vs stacked */
  layout?: "inline" | "stacked";
  className?: string;
}

export function NewsletterForm({
  placeholder = "Enter your email",
  buttonLabel = "Subscribe",
  layout = "inline",
  className,
}: NewsletterFormProps) {
  const [formState, setFormState] = React.useState<FormState>("idle");

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormValues) => {
    setFormState("submitting");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const body = await res.json().catch(() => ({}));

      if (res.status === 429) {
        toast({
          variant: "error",
          title: "Too many requests",
          description: "Please wait a few minutes before trying again.",
        });
        setFormState("idle");
        return;
      }

      if (!res.ok) {
        toast({
          variant: "error",
          title: "Subscription failed",
          description: "Something went wrong. Please try again.",
        });
        setFormState("error");
        return;
      }

      if (body?.data?.alreadyActive) {
        toast({
          variant: "default",
          title: "Already subscribed",
          description: "You're already on the list — thanks for your enthusiasm!",
        });
        setFormState("duplicate");
        return;
      }

      toast({
        variant: "success",
        title: "You're subscribed!",
        description: "Check your inbox for a welcome note.",
      });
      setFormState("success");
    } catch {
      toast({
        variant: "error",
        title: "Network error",
        description: "Check your connection and try again.",
      });
      setFormState("error");
    }
  };

  if (formState === "success") {
    return (
      <div
        className={`flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-5 py-4 ${className ?? ""}`}
        role="status"
      >
        <CheckCircle2
          className="h-5 w-5 shrink-0 text-emerald-600"
          aria-hidden="true"
        />
        <p className="text-sm font-medium text-emerald-800">
          You&apos;re subscribed! Check your inbox for a welcome note.
        </p>
      </div>
    );
  }

  if (formState === "duplicate") {
    return (
      <div
        className={`flex items-center gap-3 rounded-xl border border-[var(--color-primary-200)] bg-[var(--color-primary-50)] px-5 py-4 ${className ?? ""}`}
        role="status"
      >
        <CheckCircle2
          className="h-5 w-5 shrink-0 text-[var(--color-primary-600)]"
          aria-hidden="true"
        />
        <p className="text-sm font-medium text-[var(--color-primary-800)]">
          You&apos;re already subscribed — thanks for your enthusiasm!
        </p>
      </div>
    );
  }

  const isInline = layout === "inline";

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      aria-label="Newsletter signup"
      className={className}
    >
      {/* Honeypot */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="nl-website">Website (leave blank)</label>
        <input id="nl-website" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>

      <div className={isInline ? "flex gap-2" : "flex flex-col gap-3"}>
        <div className="flex-1">
          <Input
            id="nl-email"
            type="email"
            placeholder={placeholder}
            autoComplete="email"
            aria-label="Email address"
            aria-describedby={errors.email ? "nl-email-error" : undefined}
            error={!!errors.email}
            {...register("email")}
          />
          {errors.email && (
            <p id="nl-email-error" className="mt-1 text-xs text-[var(--color-error)]" role="alert">
              {errors.email.message}
            </p>
          )}
        </div>

        <Button
          type="submit"
          variant="primary"
          size="md"
          disabled={formState === "submitting"}
          className={isInline ? "shrink-0" : "w-full"}
          aria-label={formState === "submitting" ? "Subscribing…" : buttonLabel}
        >
          {formState === "submitting" ? (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          ) : (
            <>
              {buttonLabel}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </Button>
      </div>

      {formState === "error" && (
        <p
          className="mt-2 text-xs text-[var(--color-error)]"
          role="alert"
          aria-live="polite"
        >
          Something went wrong. Please try again.{" "}
          <button
            type="button"
            className="underline"
            onClick={() => { setFormState("idle"); reset(); }}
          >
            Reset
          </button>
        </p>
      )}
    </form>
  );
}
