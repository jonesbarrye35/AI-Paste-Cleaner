import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/page-shell";
import { canonicalUrl, siteConfig } from "@/lib/site-config";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact – AI Paste Cleaner" },
      {
        name: "description",
        content: "Contact the owner of AI Paste Cleaner. No account is required to use the free text cleaner.",
      },
    ],
    links: [{ rel: "canonical", href: canonicalUrl("/contact") }],
  }),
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
            <p>
              Contact details have not been added yet. The site owner can set a public email address in the site
              configuration. Until then, this page stays empty on purpose rather than showing a fake address.
            </p>
          )}
          <p>The cleaner does not send your pasted text anywhere, and this page does not include a message form.</p>
        </div>
      </article>
    </PageShell>
  );
}
