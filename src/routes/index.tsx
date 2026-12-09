import { createFileRoute } from "@tanstack/react-router";
import { ManualAd } from "@/components/ad-placeholder";
import { AffiliateSection } from "@/components/affiliate-section";
import { BeforeAfter } from "@/components/before-after";
import { FaqSection } from "@/components/faq-section";
import { Features } from "@/components/features";
import { Hero } from "@/components/hero";
import { HowItWorks } from "@/components/how-it-works";
import { PageShell } from "@/components/page-shell";
import { TextCleaner } from "@/components/text-cleaner";
import { faqJsonLd, webApplicationJsonLd, websiteJsonLd } from "@/lib/structured-data";
import { canonicalUrl, shareMeta, siteConfig } from "@/lib/site-config";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: siteConfig.title },
      { name: "description", content: siteConfig.description },
      ...shareMeta("/", siteConfig.title, siteConfig.description),
    ],
    links: [{ rel: "canonical", href: canonicalUrl("/") }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(websiteJsonLd()) },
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
      <ManualAd />
      <HowItWorks />
      <Features />
      <BeforeAfter />
      <AffiliateSection />
      <FaqSection />
    </PageShell>
  );
}
