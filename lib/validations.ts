import { z } from "zod";

export const demoRequestSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(100),
  email: z.string().email("Invalid email address"),
  company: z.string().min(1, "Company name is required").max(100),
  phone: z.string().optional(),
  businessType: z.enum(["salon", "spa", "clinic", "freelancer", "other"] as const),
  message: z.string().max(500).optional(),
  honeypot: z.string().max(0, "Bot detected").optional(),
});

export const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(100),
  email: z.string().email("Invalid email address"),
  subject: z.string().min(3, "Subject is required").max(200),
  message: z.string().min(10, "Message must be at least 10 characters").max(2000),
  honeypot: z.string().max(0, "Bot detected").optional(),
});

export const newsletterSchema = z.object({
  email: z.string().email("Invalid email address"),
  honeypot: z.string().max(0, "Bot detected").optional(),
});

export type DemoRequestInput = z.infer<typeof demoRequestSchema>;
export type ContactInput = z.infer<typeof contactSchema>;
export type NewsletterInput = z.infer<typeof newsletterSchema>;
