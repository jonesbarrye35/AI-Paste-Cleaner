import { createFileRoute } from "@tanstack/react-router";
import { AdPlaceholder } from "@/components/ad-placeholder";
import { AffiliateSection } from "@/components/affiliate-section";
import { FaqSection } from "@/components/faq-section";
import { Features } from "@/components/features";
import { Hero } from "@/components/hero";
import { HowItWorks } from "@/components/how-it-works";
import { PageShell } from "@/components/page-shell";
import { TextCleaner } from "@/components/text-cleaner";
import { faqJsonLd, webApplicationJsonLd } from "@/lib/structured-data";
import { canonicalUrl, siteConfig } from "@/lib/site-config";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: siteConfig.title },
      { name: "description", content: siteConfig.description },
    ],
    links: [{ rel: "canonical", href: canonicalUrl("/") }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(webApplicationJsonLd()) },
      { type: "application/ld+json", children: JSON.stringify(faqJsonLd()) },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <PageShell>
      <Hero />
      <TextCleaner />
      <HowItWorks />
      <Features />
      <AffiliateSection />
      <AdPlaceholder />
      <FaqSection />
    </PageShell>
  );
}
