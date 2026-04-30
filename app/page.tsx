import type { Metadata } from "next";
import { PageWrapper } from "@/components/shared/PageWrapper";
import { HeroSection } from "@/components/sections/HeroSection";
import { TrustBar } from "@/components/sections/TrustBar";
import { SavingsCalculator } from "@/components/sections/SavingsCalculator";
import { FeatureGrid } from "@/components/sections/FeatureGrid";
import { ProductShowcase } from "@/components/sections/ProductShowcase";
import { Testimonials } from "@/components/sections/Testimonials";
import { PricingPreview } from "@/components/sections/PricingPreview";
import { FAQSection } from "@/components/sections/FAQSection";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { APP_DESCRIPTION, APP_NAME, APP_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: `${APP_NAME} — Appointment Scheduling for Service Businesses`,
  description: APP_DESCRIPTION,
  alternates: {
    canonical: APP_URL,
  },
  openGraph: {
    url: APP_URL,
  },
};

export default function Home() {
  return (
    <PageWrapper>
      <HeroSection />
      <TrustBar />
      <FeatureGrid />
      <SavingsCalculator />
      <ProductShowcase />
      <Testimonials />
      <PricingPreview />
      <FAQSection />
      <FinalCTA />
    </PageWrapper>
  );
}
