import { siteConfig } from "@/lib/site-config";

export function AffiliateSection() {
  const offer = siteConfig.affiliates.find(
    (item) => item.href.startsWith("https://") && !item.href.includes("example.com"),
  );
  if (!offer) return null;

  return (
    <section id="affiliate-offer" className="mx-auto w-full max-w-6xl px-4 py-10">
      <a href={offer.href} rel="sponsored noopener noreferrer" target="_blank" className="inline-block">
        <img
          src="/brandify.png"
          alt="Brandify"
          width={364}
          height={61}
          className="h-20 w-auto"
        />
      </a>
      <p className="mt-2 text-xs text-muted">Affiliate link. Not required to use the cleaner.</p>
    </section>
  );
}
