import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/page-shell";
import { canonicalUrl, shareMeta, siteConfig } from "@/lib/site-config";
import { breadcrumbJsonLd } from "@/lib/structured-data";

export const Route = createFileRoute("/contact")({
  head: () => {
    const title = "Contact – AI Paste Cleaner";
    const description =
      "Contact the owner of AI Paste Cleaner. No account is required to use the free text cleaner.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        ...shareMeta("/contact", title, description),
      ],
      links: [{ rel: "canonical", href: canonicalUrl("/contact") }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Contact", path: "/contact" },
            ]),
          ),
        },
      ],
    };
  },
  component: ContactPage,
});

function ContactPage() {
  return (
    <PageShell>
      <article className="mx-auto w-full max-w-3xl px-4 py-12">
        <h1 className="text-3xl font-semibold tracking-tight text-balance">Contact</h1>
        <div className="mt-8 space-y-4 text-base leading-relaxed text-pretty text-muted">
          {siteConfig.contactEmail ? (
            <p>
              Email{" "}
              <a className="text-cyan" href={`mailto:${siteConfig.contactEmail}`}>
                {siteConfig.contactEmail}
              </a>{" "}
              about the site, partnerships, or privacy questions.
            </p>
          ) : (
            <p>A public email address has not been published yet. This page does not show a placeholder address.</p>
          )}
          <p>The cleaner does not send your pasted text anywhere, and this page does not include a message form.</p>
        </div>
      </article>
    </PageShell>
  );
}
