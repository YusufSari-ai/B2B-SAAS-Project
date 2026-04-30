"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Loader2, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "@/lib/use-toast";
import { BUSINESS_TYPES } from "@/lib/constants";

// ─── Client-side validation schema ────────────────────────────────────────────
const demoFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  company: z.string().min(1, "Business name is required"),
  phone: z.string().optional(),
  businessType: z.enum(["salon", "spa", "clinic", "freelancer", "other"], {
    error: "Please select your business type",
  }),
  message: z.string().max(500).optional(),
  // Honeypot — must remain empty
  website: z.string().max(0).optional(),
});

type DemoFormValues = z.infer<typeof demoFormSchema>;

type FormState = "idle" | "submitting" | "success" | "error";

export function DemoForm() {
  const [formState, setFormState] = React.useState<FormState>("idle");
  const [businessType, setBusinessType] = React.useState<string>("");

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
    reset,
  } = useForm<DemoFormValues>({
    resolver: zodResolver(demoFormSchema),
  });

  // Keep react-hook-form in sync with Radix Select
  const handleBusinessTypeChange = (value: string) => {
    setBusinessType(value);
    setValue("businessType", value as DemoFormValues["businessType"], {
      shouldValidate: true,
    });
  };

  const onSubmit = async (data: DemoFormValues) => {
    setFormState("submitting");
    try {
      const res = await fetch("/api/demo", {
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
          title: "Submission failed",
          description: body?.error?.message ?? "Something went wrong. Please try again.",
        });
        setFormState("error");
        return;
      }

      toast({
        variant: "success",
        title: "Demo request received!",
        description: "We'll reach out within 1 business hour to confirm your time.",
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
      <div className="flex flex-col items-center justify-center gap-5 rounded-2xl border border-[var(--color-border)] bg-white p-10 shadow-[var(--shadow-md)] text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100">
          <CheckCircle2 className="h-8 w-8 text-emerald-600" aria-hidden="true" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-[var(--color-fg)]">Demo request received!</h2>
          <p className="mt-2 text-sm text-[var(--color-fg-muted)] max-w-xs mx-auto">
            We&apos;ll reach out within 1 business hour to confirm your demo time. Check your inbox.
          </p>
        </div>
        <Button
          variant="outline"
          size="md"
          onClick={() => {
            reset();
            setBusinessType("");
            setFormState("idle");
          }}
        >
          Submit another request
        </Button>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-[var(--color-border)] bg-white shadow-[var(--shadow-md)]">
      {/* Form header */}
      <div className="border-b border-[var(--color-border)] px-6 py-5">
        <h2 className="text-lg font-bold text-[var(--color-fg)]">Book your free demo</h2>
        <p className="mt-1 text-sm text-[var(--color-fg-muted)]">
          We respond within 1 business hour.
        </p>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="flex flex-col gap-5 p-6"
        aria-label="Demo request form"
      >
        {/* Honeypot (hidden from users, visible to bots) */}
        <div className="sr-only" aria-hidden="true">
          <label htmlFor="website">Website (leave blank)</label>
          <input
            id="website"
            tabIndex={-1}
            autoComplete="off"
            {...register("website")}
          />
        </div>

        {/* Name + Email */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="name" required>Full name</Label>
            <Input
              id="name"
              placeholder="Sarah Mitchell"
              autoComplete="name"
              error={!!errors.name}
              {...register("name")}
            />
            {errors.name && (
              <p className="text-xs text-[var(--color-error)]" role="alert">{errors.name.message}</p>
            )}
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="email" required>Work email</Label>
            <Input
              id="email"
              type="email"
              placeholder="sarah@bloombautystudio.com"
              autoComplete="email"
              error={!!errors.email}
              {...register("email")}
            />
            {errors.email && (
              <p className="text-xs text-[var(--color-error)]" role="alert">{errors.email.message}</p>
            )}
          </div>
        </div>

        {/* Company + Phone */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="company" required>Business name</Label>
            <Input
              id="company"
              placeholder="Bloom Beauty Studio"
              autoComplete="organization"
              error={!!errors.company}
              {...register("company")}
            />
            {errors.company && (
              <p className="text-xs text-[var(--color-error)]" role="alert">{errors.company.message}</p>
            )}
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="phone">Phone (optional)</Label>
            <Input
              id="phone"
              type="tel"
              placeholder="+90 555 000 0000"
              autoComplete="tel"
              {...register("phone")}
            />
          </div>
        </div>

        {/* Business type */}
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="businessType" required>Business type</Label>
          <Select onValueChange={handleBusinessTypeChange} value={businessType}>
            <SelectTrigger id="businessType" error={!!errors.businessType} aria-label="Select business type">
              <SelectValue placeholder="Select your business type" />
            </SelectTrigger>
            <SelectContent>
              {BUSINESS_TYPES.map(({ value, label }) => (
                <SelectItem key={value} value={value}>{label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          {/* Hidden input for react-hook-form registration */}
          <input type="hidden" {...register("businessType")} />
          {errors.businessType && (
            <p className="text-xs text-[var(--color-error)]" role="alert">{errors.businessType.message}</p>
          )}
        </div>

        {/* Message */}
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="message">Anything specific you&apos;d like us to cover? (optional)</Label>
          <Textarea
            id="message"
            placeholder="e.g. I have 5 staff and want to understand the multi-calendar view…"
            rows={3}
            {...register("message")}
          />
          {errors.message && (
            <p className="text-xs text-[var(--color-error)]" role="alert">{errors.message.message}</p>
          )}
        </div>

        {/* Submit */}
        <Button
          type="submit"
          variant="primary"
          size="lg"
          className="w-full"
          disabled={formState === "submitting"}
        >
          {formState === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Submitting…
            </>
          ) : (
            "Book my free demo"
          )}
        </Button>

        <p className="text-center text-xs text-[var(--color-fg-subtle)]">
          By submitting, you agree to our{" "}
          <a href="/demo" className="underline hover:text-[var(--color-fg-muted)]">
            Privacy Policy
          </a>
          . We never share your data.
        </p>

        {formState === "error" && (
          <p className="text-center text-sm text-[var(--color-error)]" role="alert">
            Something went wrong. Please try again or email us directly.
          </p>
        )}
      </form>
    </div>
  );
}
