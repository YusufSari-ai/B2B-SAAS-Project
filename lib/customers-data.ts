export interface CaseStudy {
  slug: string;
  company: string;
  owner: string;
  ownerInitials: string;
  ownerRole: string;
  businessType: string;
  location: string;
  coverColor: string;
  challenge: string;
  solution: string;
  quote: string;
  metrics: { value: string; label: string }[];
  tags: string[];
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "bloom-beauty-studio",
    company: "Bloom Beauty Studio",
    owner: "Sarah Mitchell",
    ownerInitials: "SM",
    ownerRole: "Owner",
    businessType: "Hair Salon",
    location: "Istanbul, Turkey",
    coverColor: "linear-gradient(135deg, #7c3aed 0%, #4f46e5 100%)",
    challenge:
      "Sarah was losing ₺15,000/month to no-shows and spending 3 hours a day manually confirming appointments via WhatsApp.",
    solution:
      "Implemented automated reminders with one-click confirmation, deposit collection for first-time clients, and an online booking page linked from Instagram.",
    quote:
      "Within 30 days, no-shows dropped 65%. I also got my mornings back — I stopped being a receptionist and started being a business owner.",
    metrics: [
      { value: "65%", label: "Reduction in no-shows" },
      { value: "₺15K", label: "Monthly revenue recovered" },
      { value: "3h", label: "Daily time saved" },
      { value: "40", label: "New Instagram bookings/mo" },
    ],
    tags: ["Hair Salon", "No-shows", "Instagram Booking"],
  },
  {
    slug: "okafor-dental-clinic",
    company: "Okafor Dental Clinic",
    owner: "Dr. James Okafor",
    ownerInitials: "JO",
    ownerRole: "Practice Director",
    businessType: "Dental Clinic",
    location: "Ankara, Turkey",
    coverColor: "linear-gradient(135deg, #0891b2 0%, #0e7490 100%)",
    challenge:
      "A 4-dentist practice using paper appointment books and a single receptionist struggling to manage 120+ appointments per week.",
    solution:
      "Migrated to RandevuOnline with multi-staff calendars, automated patient reminders, and a patient-facing booking portal integrated into their website.",
    quote:
      "We now handle 40% more patients with the same front desk staff. The ROI was obvious within the first billing cycle.",
    metrics: [
      { value: "40%", label: "More patients, same staff" },
      { value: "4", label: "Dentist calendars unified" },
      { value: "Zero", label: "Double-bookings since launch" },
      { value: "8×", label: "First-month ROI" },
    ],
    tags: ["Dental", "Multi-staff", "Patient Portal"],
  },
  {
    slug: "serenity-spa-wellness",
    company: "Serenity Spa & Wellness",
    owner: "Priya Sharma",
    ownerInitials: "PS",
    ownerRole: "Founder",
    businessType: "Spa & Wellness",
    location: "Izmir, Turkey",
    coverColor: "linear-gradient(135deg, #059669 0%, #047857 100%)",
    challenge:
      "Priya opened her spa with no existing client base and needed a way to build bookings quickly without a large marketing budget.",
    solution:
      "Launched with a branded booking page, Google Business integration, and an Instagram booking link. Used the automated follow-up system to convert first-timers into regulars.",
    quote:
      "20 new clients in my first week. I was fully booked by week three. RandevuOnline was my entire marketing strategy.",
    metrics: [
      { value: "20", label: "New clients in week 1" },
      { value: "3 weeks", label: "To fully booked calendar" },
      { value: "78%", label: "First-visit return rate" },
      { value: "₺0", label: "Paid advertising spend" },
    ],
    tags: ["Spa", "New Business", "Google Booking"],
  },
  {
    slug: "collective-hair-bar",
    company: "The Collective Hair Bar",
    owner: "Marcus Chen",
    ownerInitials: "MC",
    ownerRole: "Head Stylist & Co-owner",
    businessType: "Boutique Salon",
    location: "Istanbul, Turkey",
    coverColor: "linear-gradient(135deg, #d97706 0%, #b45309 100%)",
    challenge:
      "An 8-stylist shared salon where every stylist independently managed their own bookings via phone, leading to scheduling conflicts and inconsistent client experience.",
    solution:
      "Centralized all 8 stylist calendars under one RandevuOnline account with individual logins, service menus, and availability. Clients now book any stylist through one shared booking page.",
    quote:
      "The chaos is gone. Every stylist has their own calendar, clients can pick who they want, and I have visibility across the whole floor.",
    metrics: [
      { value: "8", label: "Stylists on one platform" },
      { value: "0", label: "Scheduling conflicts" },
      { value: "22%", label: "Revenue increase (60 days)" },
      { value: "4.9★", label: "Google rating" },
    ],
    tags: ["Multi-stylist", "Boutique Salon", "Team Management"],
  },
  {
    slug: "fitlife-physiotherapy",
    company: "FitLife Physiotherapy",
    owner: "Tom Richards",
    ownerInitials: "TR",
    ownerRole: "Operations Manager",
    businessType: "Physiotherapy Clinic",
    location: "Bursa, Turkey",
    coverColor: "linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)",
    challenge:
      "A growing physiotherapy practice with no visibility into which services, therapists, or time slots were most profitable.",
    solution:
      "Implemented RandevuOnline's analytics dashboard to track revenue per service, per therapist, and per time slot. Used the data to optimize pricing and staffing.",
    quote:
      "The analytics dashboard gave us insights we didn't know we needed. We restructured our service menu and grew revenue 30% without adding a single new patient.",
    metrics: [
      { value: "30%", label: "Revenue growth (12 months)" },
      { value: "3", label: "Unprofitable services removed" },
      { value: "₺8K", label: "Monthly savings identified" },
      { value: "15%", label: "Pricing optimized upward" },
    ],
    tags: ["Physiotherapy", "Analytics", "Revenue Optimization"],
  },
  {
    slug: "elena-v-beauty",
    company: "Elena V. Beauty",
    owner: "Elena Vasquez",
    ownerInitials: "EV",
    ownerRole: "Independent Aesthetician",
    businessType: "Freelance / Solo",
    location: "Antalya, Turkey",
    coverColor: "linear-gradient(135deg, #be185d 0%, #9d174d 100%)",
    challenge:
      "Elena was a skilled aesthetician with a strong reputation but no system — taking bookings via DMs, missing messages, and losing clients to competitors with easier booking.",
    solution:
      "Set up in 25 minutes on the Starter plan. Added booking link to Instagram bio and set up automated confirmation and reminder messages.",
    quote:
      "I look like a professional business now, not just someone taking DMs. My clients comment on how smooth the experience is.",
    metrics: [
      { value: "25 min", label: "Setup time" },
      { value: "100%", label: "Bookings now online" },
      { value: "₺29/mo", label: "Total investment" },
      { value: "4.8★", label: "Client satisfaction" },
    ],
    tags: ["Freelancer", "Solo Business", "Instagram"],
  },
];

export const RESULTS_METRICS = [
  { value: "60%", label: "Average no-show reduction", description: "Across all active businesses on the platform" },
  { value: "22%", label: "Average revenue increase", description: "In the first 90 days after switching" },
  { value: "3h", label: "Daily time saved", description: "From automated scheduling and reminders" },
  { value: "8×", label: "Average first-month ROI", description: "Revenue gained vs. subscription cost" },
] as const;
