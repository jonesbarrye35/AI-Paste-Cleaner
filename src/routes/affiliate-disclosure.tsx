import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/page-shell";
import { canonicalUrl, shareMeta } from "@/lib/site-config";
import { breadcrumbJsonLd } from "@/lib/structured-data";

export const Route = createFileRoute("/affiliate-disclosure")({
  head: () => {
    const title = "Affiliate Disclosure – AI Paste Cleaner";
    const description =
      "AI Paste Cleaner may use affiliate links. The text cleaner stays free and does not require any recommended product.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        ...shareMeta("/affiliate-disclosure", title, description),
      ],
      links: [{ rel: "canonical", href: canonicalUrl("/affiliate-disclosure") }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Affiliate Disclosure", path: "/affiliate-disclosure" },
            ]),
          ),
        },
      ],
    };
  },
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
            Approved affiliate URLs have not been added yet, so the homepage does not link to Grammarly,
            ProWritingAid, or any other merchant. When a real affiliate link is added, it will be labeled as such.
          </p>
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
