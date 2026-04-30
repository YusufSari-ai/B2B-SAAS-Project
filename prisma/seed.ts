/**
 * Database seed — run with: npm run db:seed
 * Populates BlogPost and Testimonial tables with starter data.
 * Uses upsert so re-running is safe (idempotent).
 */

import { PrismaClient } from "@prisma/client";

// Prisma v7 reads DATABASE_URL from environment automatically
const prisma = new PrismaClient();

// ─── Blog posts ──────────────────────────────────────────────────────────────

const BLOG_POSTS = [
  {
    slug: "reduce-no-shows-appointment-business",
    title: "7 Proven Strategies to Reduce No-Shows in Your Appointment Business",
    excerpt:
      "No-shows cost service businesses thousands each year. Here are 7 data-backed strategies our top customers use to cut no-show rates by up to 70%.",
    coverColor: "linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)",
    author: "Emma Rodriguez",
    authorInitials: "ER",
    authorRole: "Head of Customer Success",
    tags: ["No-Shows", "Scheduling", "Tips"],
    published: true,
    publishedAt: new Date("2025-03-15"),
    readingTime: 7,
    content: `## The No-Show Problem

No-shows are the silent killer of service businesses. A missed appointment doesn't just lose you revenue — it costs you the slot entirely, with no chance to fill it at the last minute.

Industry research shows that the average service business loses **18–22% of appointments** to no-shows. For a salon doing 100 appointments a month at ₺500 average, that's ₺9,000–₺11,000 in lost revenue every single month.

Here are 7 strategies that work.

## 1. Send Automated Reminders at the Right Time

Timing is everything. A reminder sent 7 days out gets ignored. One sent 2 hours before gets results.

The optimal cadence:
- **72 hours before**: "Your appointment is coming up. Click to confirm or reschedule."
- **2 hours before**: "See you soon! Here's your appointment details."

SMS outperforms email by 3× for reminder open rates. Use both.

## 2. Require a Deposit

Even a small deposit (10–20% of service value) dramatically reduces no-show behavior. People honor commitments they've paid into.

Don't worry about deterring clients — studies show that clients who pay a deposit are actually more loyal long-term. They've made a micro-commitment.

## 3. Make Cancellation Easy

Counter-intuitively, making it easy to cancel reduces actual no-shows. Clients who feel trapped simply don't show up. Those who can cancel with one click often reschedule instead.

Add a one-click reschedule link to every reminder.

## 4. Build and Use a Waitlist

Fill cancellations instantly with a waitlist. When someone cancels, automatically notify the next person in line. Your schedule stays full even when clients cancel last-minute.

## 5. Personalize Your Reminders

"Hi Sarah, your blowout with Jessica is tomorrow at 2pm at Bloom Beauty Studio" performs **40% better** than generic reminders like "You have an appointment tomorrow."

Personalization signals that this is a real relationship, not an automated system.

## 6. Enforce a Cancellation Policy

Set a clear policy (e.g., 24-hour notice required) and apply it consistently. Charge a small cancellation fee for late cancellations after the first offense.

Most clients respect a clearly communicated policy. The stragglers learn quickly.

## 7. Follow Up After No-Shows

A friendly "we missed you today — would you like to reschedule?" message sent within 24 hours turns no-shows into rescheduled bookings **25% of the time**.

Don't shame — just make it easy to come back.

---

Businesses using RandevuOnline's automated reminder system report an average **60% reduction in no-shows** within the first 90 days.`,
  },
  {
    slug: "online-booking-increase-revenue",
    title: "How Online Booking Increased Revenue for 500+ Service Businesses",
    excerpt:
      "We analyzed booking data from over 500 businesses on our platform. The results were clear: online booking doesn't just save time — it directly grows revenue.",
    coverColor: "linear-gradient(135deg, #0891b2 0%, #0e7490 100%)",
    author: "David Park",
    authorInitials: "DP",
    authorRole: "Data & Analytics",
    tags: ["Revenue", "Online Booking", "Research"],
    published: true,
    publishedAt: new Date("2025-02-28"),
    readingTime: 5,
    content: `## The Data Behind Online Booking

We analyzed anonymized data from 500+ RandevuOnline customers over a 12-month period. The findings were compelling — and in some cases, surprising.

## Businesses With Online Booking Earn More

On average, businesses that enable online booking see:

- **22% more appointments per month** within the first 90 days
- **31% higher average transaction value**
- **18% more repeat bookings**

The transaction value increase is the most interesting finding. When clients book online, they spend more time browsing services and are more likely to add upgrades or longer treatments.

## The Psychology of 24/7 Availability

Most appointment decisions happen outside business hours. Analysis of our booking data shows that **43% of all appointments are booked between 6pm and midnight**.

When someone decides at 10pm on Sunday that they need a haircut, they'll book the first place that lets them. Is that you?

## Under-35 Clients Expect It

Among clients under 35, **78% say they prefer businesses with online booking**. Among clients under 25, that number rises to 91%.

This isn't a nice-to-have anymore. It's table stakes for reaching younger demographics.

## The Double-Booking Fear is a Myth

The most common reason business owners give for not offering online booking: "I'm afraid of double-bookings."

With smart scheduling software, double-bookings are automatically prevented. The system knows your real-time availability and only shows slots that are actually open.

## Social Proof Converts

Your booking page can display reviews, photos, and staff profiles. Clients who see social proof before booking show:

- **40% higher retention rates**
- **27% higher average spend**
- **55% lower cancellation rates**

A booking page isn't just a form. It's a conversion tool.

---

If you're still taking bookings by phone or text, you're leaving a significant portion of potential revenue on the table.`,
  },
  {
    slug: "salon-software-buying-guide-2025",
    title: "The Complete Salon & Spa Software Buying Guide for 2025",
    excerpt:
      "Choosing the wrong software can set your business back years. This guide covers everything you need to evaluate before signing up for any scheduling platform.",
    coverColor: "linear-gradient(135deg, #059669 0%, #047857 100%)",
    author: "Emma Rodriguez",
    authorInitials: "ER",
    authorRole: "Head of Customer Success",
    tags: ["Buying Guide", "Salon", "Software"],
    published: true,
    publishedAt: new Date("2025-01-20"),
    readingTime: 9,
    content: `## Why Software Choice Matters More Than You Think

The scheduling software you choose will touch every appointment, every client interaction, and every member of your staff — every single day. The wrong choice means months of frustration, migration headaches, and lost clients.

This guide will help you make the right decision the first time.

## Must-Have Features (Non-Negotiable)

Before evaluating any platform, create your non-negotiable list:

**Booking & Scheduling**
- Online booking your clients can use without calling
- Real-time availability across all staff
- Buffer time between appointments
- Recurring appointment support

**Communication**
- Automated SMS and email reminders
- Two-way messaging
- Confirmation and cancellation handling

**Staff Management**
- Individual staff calendars and availability
- Role-based access (owner vs. staff)
- Performance reporting per staff member

**Payments**
- Online deposit collection
- Cancellation fee processing
- Package and membership management

**Reporting**
- Revenue by service, staff, and time period
- Client retention metrics
- No-show and cancellation rates

## Red Flags to Watch For

**Per-appointment fees**: Some platforms charge per booking. Fine when you're small, painful when you scale.

**Locked-in contracts**: Avoid annual contracts until you've used the software for 3+ months.

**Hidden SMS costs**: Many platforms charge extra for text reminders. Factor this into your cost comparison.

**Poor mobile experience**: You'll manage your business from your phone. Test the mobile interface thoroughly.

## Questions to Ask Before Signing Up

1. What is your uptime SLA?
2. How does data migration work if I want to leave?
3. Is customer support included, or is it an add-on?
4. Can I customize my booking page branding?
5. How do you handle GDPR and data compliance?
6. What happens if I exceed my plan limits?

## Our Recommendation

Look for a platform that grows with you. Starting on the cheapest plan that works today is fine — but ensure upgrading is seamless when you need it.

The best indicator of a good vendor? How they treat you *before* you sign up.`,
  },
  {
    slug: "staff-management-tips-service-business",
    title: "Staff Scheduling Done Right: 6 Lessons From Top-Performing Salons",
    excerpt:
      "Managing staff availability, vacation time, and shift preferences is one of the hardest parts of running a service business. Here's how the best do it.",
    coverColor: "linear-gradient(135deg, #d97706 0%, #b45309 100%)",
    author: "Yasmin Kaya",
    authorInitials: "YK",
    authorRole: "Business Development",
    tags: ["Staff Management", "Operations", "Tips"],
    published: true,
    publishedAt: new Date("2025-01-05"),
    readingTime: 6,
    content: `## Why Staff Scheduling Is Harder Than It Looks

For a solo freelancer, scheduling is simple. For a team of 5 or more, it becomes a full-time job — unless you have the right systems in place.

Here are six lessons from the highest-performing salons and spas on our platform.

## 1. Publish Schedules Two Weeks in Advance

The #1 complaint from salon staff is last-minute schedule changes. Publishing two weeks in advance lets staff plan their lives, reduces turnover, and builds trust.

## 2. Let Staff Set Their Own Availability

Instead of top-down scheduling, let staff define their available hours. Then fill those slots with client bookings. This model reduces conflicts and call-outs, increases staff satisfaction, and scales naturally as you add team members.

## 3. Create Service-Specific Calendars

Not every staff member performs every service. Set up your scheduling software to route clients to the right person automatically based on the service they're booking.

## 4. Block Non-Client Time Intentionally

Encourage staff to block time for cleaning, setup, and recovery. A well-rested stylist who has 15 minutes between clients delivers better work than one who is running behind all day.

## 5. Track Performance Without Micromanaging

Good scheduling software shows you which staff members are fully booked, which have gaps, and which services drive the most revenue. Use this data to have productive conversations — not punitive ones.

## 6. Have a Coverage Protocol

What happens when someone calls in sick? Define a clear protocol in advance: who covers and how, how clients are notified, and how appointments are rescheduled.

The businesses that handle cancellations gracefully are the ones clients return to.`,
  },
  {
    slug: "payment-processing-service-businesses",
    title: "Why Collecting Payments at Booking Time Changes Everything",
    excerpt:
      "From deposits to full prepayments, collecting money upfront isn't just about reducing no-shows — it transforms how your entire business operates.",
    coverColor: "linear-gradient(135deg, #7c3aed 0%, #6d28d9 100%)",
    author: "David Park",
    authorInitials: "DP",
    authorRole: "Data & Analytics",
    tags: ["Payments", "Revenue", "Operations"],
    published: true,
    publishedAt: new Date("2024-12-18"),
    readingTime: 5,
    content: `## The Psychology of Prepayment

When a client pays upfront, something changes. The appointment moves from "intention" to "commitment." Cancellation feels like a loss, not just a change of plans.

## Deposits vs. Full Prepayment: Which Is Right for You?

**Deposits (10–30% of service value)** provide lower friction for new clients, still significantly reduce no-shows, and are easier to refund if you need to cancel.

**Full prepayment** provides maximum commitment from the client. Works well for high-value services (color, wedding packages, etc.) and is best for existing loyal clients.

Start with deposits if you're new to payment collection. Move toward full prepayment for your highest-value services.

## Setting a Clear Policy

Many business owners are nervous about refund requests when deposits are in place. The solution is a clear, consistently enforced policy:

- Full refund if cancelled 48+ hours in advance
- 50% refund if cancelled 24–48 hours in advance
- No refund if cancelled less than 24 hours in advance or no-show

Communicate this at booking. Display it on your confirmation. Enforce it fairly.

## The Revenue Smoothing Effect

Collecting deposits creates a predictable cash flow. Instead of revenue hitting when services are rendered, you start receiving income throughout the month as bookings come in.

For seasonal businesses — wedding season, holiday periods — this is transformative. You know months in advance what revenue looks like.

## Getting Clients to Accept It

The vast majority of clients accept deposit requirements when it's clearly communicated upfront, the cancellation policy is fair, and the refund process is easy.`,
  },
  {
    slug: "client-retention-strategies",
    title: "Client Retention: The Metric That Predicts Long-Term Business Success",
    excerpt:
      "Acquiring a new client costs 5× more than retaining an existing one. Yet most service businesses focus almost entirely on acquisition. Here's how to flip the equation.",
    coverColor: "linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)",
    author: "Yasmin Kaya",
    authorInitials: "YK",
    authorRole: "Business Development",
    tags: ["Retention", "Growth", "Strategy"],
    published: true,
    publishedAt: new Date("2024-11-30"),
    readingTime: 7,
    content: `## The Retention Equation

Acquiring a new client costs, on average, 5× more than retaining an existing one. Yet most service business marketing focuses almost entirely on acquisition.

The businesses that grow fastest aren't the ones with the most new clients — they're the ones that keep the clients they have.

## What "Good" Retention Looks Like

Industry benchmarks for service business client retention (percentage of clients who return within 90 days):

- **Below 30%**: Significant churn problem
- **30–50%**: Average
- **50–70%**: Good
- **70%+**: Excellent — focus on capacity, not acquisition

## The 5 Drivers of Client Retention

**1. Consistent quality**: Systems (checklists, SOPs, training) ensure consistent delivery regardless of which staff member serves the client.

**2. Personalization**: Clients who feel remembered return more often. Use your booking software to track service history, preferences, and notes.

**3. Proactive rebooking**: The best time to book the next appointment is immediately after the current one. "Shall we book you in for 6 weeks?" at checkout increases retention by 35%.

**4. Loyalty programs**: Simple point systems or "book 5 get 1 free" structures give clients a reason to choose you over a competitor.

**5. Post-visit follow-up**: A "Thank you for visiting — how did everything go?" message 24 hours after an appointment shows you care. Negative feedback becomes an opportunity, not a lost client.

## Tracking Retention in Your Business

You should know, at any point, what percentage of last month's clients have already rebooked. If you don't have this number, you're flying blind.

Modern scheduling software makes this trivial: filter for "clients who visited in [period] but have no future appointment." That list is your immediate outreach priority.`,
  },
] as const;

// ─── Testimonials ─────────────────────────────────────────────────────────────

const TESTIMONIALS = [
  {
    name: "Sarah Mitchell",
    role: "Owner",
    company: "Bloom Beauty Studio",
    initials: "SM",
    content:
      "RandevuOnline transformed how we run our salon. No-shows dropped by 65% in the first month. The automated reminders are worth every penny.",
    rating: 5,
    metric: "65% fewer no-shows",
    featured: true,
  },
  {
    name: "Dr. James Okafor",
    role: "Practice Director",
    company: "Okafor Dental Clinic",
    initials: "JO",
    content:
      "We switched from paper scheduling to RandevuOnline three years ago. Our front desk now handles 40% more patients with the same staff. Incredible ROI.",
    rating: 5,
    metric: "40% more patients",
    featured: true,
  },
  {
    name: "Priya Sharma",
    role: "Founder",
    company: "Serenity Spa & Wellness",
    initials: "PS",
    content:
      "The online booking page alone brought in 20 new clients in the first week. Our clients love how easy it is. Setup took less than an hour.",
    rating: 5,
    metric: "20 new clients week 1",
    featured: true,
  },
  {
    name: "Marcus Chen",
    role: "Head Stylist",
    company: "The Collective Hair Bar",
    initials: "MC",
    content:
      "Managing 8 stylists used to be chaos. Now I can see everyone's schedule at a glance, handle bookings, and send reminders from my phone.",
    rating: 5,
    metric: "8 stylists, 1 platform",
    featured: false,
  },
  {
    name: "Elena Vasquez",
    role: "Independent Aesthetician",
    company: "Elena V. Beauty",
    initials: "EV",
    content:
      "As a solo freelancer, I needed something affordable but professional. The Starter plan has everything I need and my clients say the booking experience is seamless.",
    rating: 5,
    metric: "Solo to professional",
    featured: false,
  },
  {
    name: "Tom Richards",
    role: "Operations Manager",
    company: "FitLife Physiotherapy",
    initials: "TR",
    content:
      "The analytics dashboard finally gave us visibility into which services drive the most revenue. We've optimized our offering and grown 30% year over year.",
    rating: 4,
    metric: "30% YoY growth",
    featured: false,
  },
] as const;

// ─── Main ─────────────────────────────────────────────────────────────────────

async function main() {
  console.log("🌱 Starting seed...\n");

  // ── Testimonials ──────────────────────────────────────────────────────────
  console.log("  Upserting testimonials...");
  let testimonialCount = 0;
  for (const t of TESTIMONIALS) {
    await prisma.testimonial.upsert({
      where: { id: `seed-t-${t.initials.toLowerCase()}` },
      create: { id: `seed-t-${t.initials.toLowerCase()}`, ...t },
      update: { ...t },
    });
    testimonialCount++;
  }
  console.log(`  ✓ ${testimonialCount} testimonials seeded`);

  // ── Blog posts ────────────────────────────────────────────────────────────
  console.log("  Upserting blog posts...");
  let postCount = 0;
  for (const p of BLOG_POSTS) {
    await prisma.blogPost.upsert({
      where: { slug: p.slug },
      create: { ...p, tags: [...p.tags] },
      update: { ...p, tags: [...p.tags] },
    });
    postCount++;
  }
  console.log(`  ✓ ${postCount} blog posts seeded`);

  console.log("\n✅ Seed complete.");
}

main()
  .catch((e) => {
    console.error("❌ Seed failed:", e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
