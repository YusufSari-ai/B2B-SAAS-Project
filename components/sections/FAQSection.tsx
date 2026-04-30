import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container, Section } from "@/components/ui/container";
import { SectionLabel, Heading, Text } from "@/components/ui/typography";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { FAQ_ITEMS } from "@/lib/constants";

export function FAQSection() {
  // Split into two columns for large screens
  const mid = Math.ceil(FAQ_ITEMS.length / 2);
  const leftColumn = FAQ_ITEMS.slice(0, mid);
  const rightColumn = FAQ_ITEMS.slice(mid);

  return (
    <Section aria-labelledby="faq-heading">
      <Container size="lg">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <SectionLabel className="mb-3">FAQ</SectionLabel>
          <Heading as="h2" id="faq-heading" size="2xl" serif>
            Questions we hear every day
          </Heading>
          <Text muted className="mt-4">
            Can&apos;t find your answer here? Our support team responds within 2 business hours.
          </Text>
        </div>

        <div className="grid grid-cols-1 gap-0 md:grid-cols-2 md:gap-x-10 lg:gap-x-16">
          {/* Left column */}
          <Accordion type="multiple" className="w-full">
            {leftColumn.map((item, index) => (
              <AccordionItem key={index} value={`left-${index}`}>
                <AccordionTrigger>{item.question}</AccordionTrigger>
                <AccordionContent>{item.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          {/* Right column */}
          <Accordion type="multiple" className="w-full">
            {rightColumn.map((item, index) => (
              <AccordionItem key={index} value={`right-${index}`}>
                <AccordionTrigger>{item.question}</AccordionTrigger>
                <AccordionContent>{item.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {/* CTA below */}
        <div className="mt-12 flex flex-col items-center gap-4 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-alt)] px-6 py-8 text-center">
          <p className="text-base font-semibold text-[var(--color-fg)]">
            Still have questions?
          </p>
          <p className="max-w-md text-sm text-[var(--color-fg-muted)]">
            Talk to our team. We&apos;ll walk you through the platform and answer
            every question — no pressure, no sales pitch.
          </p>
          <Button variant="primary" size="md" asChild>
            <Link href="/demo">
              Talk to us
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </Container>
    </Section>
  );
}
