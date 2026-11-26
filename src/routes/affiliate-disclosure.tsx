import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/page-shell";
import { canonicalUrl, siteConfig } from "@/lib/site-config";

export const Route = createFileRoute("/affiliate-disclosure")({
  head: () => ({
    meta: [
      { title: "Affiliate Disclosure – AI Paste Cleaner" },
      {
        name: "description",
        content:
          "AI Paste Cleaner may use affiliate links. The text cleaner stays free and does not require any recommended product.",
      },
    ],
    links: [{ rel: "canonical", href: canonicalUrl("/affiliate-disclosure") }],
  }),
  component: AffiliateDisclosurePage,
});

function AffiliateDisclosurePage() {
  return (
    <PageShell>
      <article className="mx-auto w-full max-w-3xl px-4 py-12">
        <h1 className="text-3xl font-semibold tracking-tight text-balance">Affiliate Disclosure</h1>
        <div className="mt-8 space-y-4 text-base leading-relaxed text-pretty text-muted">
          <p>
            AI Paste Cleaner is free to use. You do not need Grammarly, ProWritingAid, or any other product to clean
            text.
          </p>
          <p>
            The site may link to writing tools as affiliate recommendations. If you click a link and later make a
            qualifying purchase, the site owner may earn a commission. That does not change the price you pay at the
            merchant, and it does not change how the cleaner works.
          </p>
          <p>
            The current recommendation links are placeholders, not live affiliate offers. Replace them in{" "}
            <span className="text-fg">src/lib/site-config.ts</span> when you have approved affiliate URLs. Until then,
            they point at example.com and should not be treated as partner destinations.
          </p>
          <h2 className="pt-4 text-xl font-semibold text-fg">Current placeholders</h2>
          <ul className="list-disc space-y-2 pl-5">
            {siteConfig.affiliates.map((item) => (
              <li key={item.id} className="break-all">
                {item.name}: {item.href}
              </li>
            ))}
          </ul>
          <p>
            Recommendations sit below the tool. They are not inside the editor, and they are not required to copy or
            download cleaned text.
          </p>
          <p>
            For how pasted text is handled, read the{" "}
            <Link to="/privacy" className="text-cyan">
              privacy policy
            </Link>
            .
          </p>
        </div>
      </article>
    </PageShell>
  );
}
