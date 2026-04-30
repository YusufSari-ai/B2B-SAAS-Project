export const APP_NAME = "RandevuOnline";
export const APP_DESCRIPTION =
  "The all-in-one appointment scheduling platform for salons, spas, clinics, and service businesses. Save time, reduce no-shows, grow revenue.";
export const APP_URL = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

export const NAV_LINKS = [
  { label: "Features", href: "/#features" },
  { label: "Pricing", href: "/pricing" },
  { label: "Customers", href: "/customers" },
  { label: "Blog", href: "/blog" },
] as const;

export const BUSINESS_TYPES = [
  { value: "salon", label: "Hair & Beauty Salon" },
  { value: "spa", label: "Spa & Wellness" },
  { value: "clinic", label: "Medical / Dental Clinic" },
  { value: "freelancer", label: "Freelancer / Consultant" },
  { value: "other", label: "Other" },
] as const;

export const PRICING_PLANS = [
  {
    name: "Starter",
    price: 29,
    period: "month",
    description: "Perfect for solo practitioners and small businesses.",
    features: [
      "Up to 100 appointments/month",
      "1 staff member",
      "Online booking page",
      "Email reminders",
      "Basic analytics",
    ],
    cta: "Start Free Trial",
    highlighted: false,
  },
  {
    name: "Growth",
    price: 79,
    period: "month",
    description: "For growing businesses that need more power.",
    features: [
      "Unlimited appointments",
      "Up to 5 staff members",
      "Custom booking page",
      "SMS + Email reminders",
      "Advanced analytics",
      "Payment processing",
      "Priority support",
    ],
    cta: "Start Free Trial",
    highlighted: true,
  },
  {
    name: "Scale",
    price: 149,
    period: "month",
    description: "For established businesses with complex needs.",
    features: [
      "Unlimited appointments",
      "Unlimited staff members",
      "Multi-location support",
      "Custom integrations",
      "White-label option",
      "Dedicated account manager",
      "SLA guarantee",
    ],
    cta: "Contact Sales",
    highlighted: false,
  },
] as const;

export const FEATURES = [
  {
    icon: "Calendar",
    title: "Smart Scheduling",
    description:
      "AI-powered scheduling that optimizes your calendar, reduces gaps, and maximizes revenue per hour.",
  },
  {
    icon: "Bell",
    title: "Automated Reminders",
    description:
      "Cut no-shows by 60% with personalized SMS and email reminders sent at the perfect time.",
  },
  {
    icon: "CreditCard",
    title: "Seamless Payments",
    description:
      "Accept deposits, charge cancellation fees, and process payments all within one platform.",
  },
  {
    icon: "Users",
    title: "Staff Management",
    description:
      "Manage schedules, track performance, and set individual availability for every team member.",
  },
  {
    icon: "BarChart3",
    title: "Revenue Analytics",
    description:
      "Understand what's driving your business with detailed reports on bookings, revenue, and retention.",
  },
  {
    icon: "Globe",
    title: "Online Booking",
    description:
      "Let clients book 24/7 from your website, Google, or social media with a beautiful booking page.",
  },
] as const;

export const FAQ_ITEMS = [
  {
    question: "How long does it take to set up?",
    answer:
      "Most businesses are up and running in under 30 minutes. Our onboarding wizard walks you through everything step by step.",
  },
  {
    question: "Do I need technical knowledge?",
    answer:
      "Not at all. RandevuOnline is designed to be used by anyone. If you can use a smartphone, you can use our platform.",
  },
  {
    question: "Can I import my existing appointments?",
    answer:
      "Yes! We support importing from Google Calendar, iCal, and most major salon software via CSV export.",
  },
  {
    question: "What payment methods do you support?",
    answer:
      "We support all major credit/debit cards, Apple Pay, Google Pay, and bank transfers through our Stripe integration.",
  },
  {
    question: "Is there a free trial?",
    answer:
      "Yes, every plan comes with a 14-day free trial, no credit card required. Cancel anytime.",
  },
  {
    question: "What happens if I exceed my appointment limit?",
    answer:
      "We'll notify you before you hit your limit and make it easy to upgrade. We never suddenly cut off your service.",
  },
  {
    question: "Is my data secure?",
    answer:
      "Absolutely. We use bank-level encryption, are GDPR compliant, and never sell your data or your clients' data to third parties.",
  },
  {
    question: "Do you offer customer support?",
    answer:
      "Yes. All plans include email support. Growth and Scale plans include priority support with faster response times.",
  },
] as const;
