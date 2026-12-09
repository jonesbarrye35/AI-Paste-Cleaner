import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/page-shell";
import { canonicalUrl, shareMeta, siteConfig } from "@/lib/site-config";
import { breadcrumbJsonLd } from "@/lib/structured-data";

export const Route = createFileRoute("/privacy")({
  head: () => {
    const title = "Privacy Policy – AI Paste Cleaner";
    const description =
      "AI Paste Cleaner processes text in your browser. Read how the free cleaner handles content, affiliates, and Google AdSense.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        ...shareMeta("/privacy", title, description),
      ],
      links: [{ rel: "canonical", href: canonicalUrl("/privacy") }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Privacy Policy", path: "/privacy" },
            ]),
          ),
        },
      ],
    };
  },
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <PageShell>
      <article className="mx-auto w-full max-w-3xl px-4 py-12">
        <h1 className="text-3xl font-semibold tracking-tight text-balance">Privacy Policy</h1>
        <p className="mt-4 text-sm text-muted">Last updated December 9, 2026.</p>
        <div className="mt-8 space-y-4 text-base leading-relaxed text-pretty text-muted">
          <p>
            AI Paste Cleaner is a free browser tool. This page explains what the cleaner itself does with text you
            paste, and what this policy does not try to hide about hosting or future third-party services.
          </p>
          <h2 className="pt-4 text-xl font-semibold text-fg">Text you paste</h2>
          <p>
            The text-cleaning operation takes place in your browser. When you click Clean My Text, the page reads the
            text already on your device and updates the result on the page. User-submitted text is not sent to a
            processing server by this application.
          </p>
          <p>
            Text is not intentionally stored by the application. The cleaner does not write your content to local
            storage, session storage, cookies, or a database. Clearing the input or output removes it from the page.
            Closing or refreshing the page also discards it.
          </p>
          <h2 className="pt-4 text-xl font-semibold text-fg">Accounts</h2>
          <p>No account is required. There is no sign-up, login, or profile.</p>
          <h2 className="pt-4 text-xl font-semibold text-fg">Affiliate links</h2>
          <p>
            Some pages may include affiliate links. If you follow one and later buy something, the site owner may earn
            a commission. Those links are optional and are not required to clean text. See the{" "}
            <Link to="/affiliate-disclosure" className="text-cyan">
              affiliate disclosure
            </Link>{" "}
            for details. Affiliate and merchant sites have their own privacy practices.
          </p>
          <h2 className="pt-4 text-xl font-semibold text-fg">Hosting, analytics, and advertising</h2>
          <p>
            This policy does not claim that the entire website collects absolutely no information. The site is hosted
            by a third party. Hosting providers commonly process technical information such as IP address, browser
            type, and request logs in order to deliver the site. Google AdSense is loaded for advertising, and Google's
            certified consent message is loaded for visitors in regions where consent is required. Google may set
            cookies and collect technical or usage information under its own policy at{" "}
            <a className="text-cyan" href="https://policies.google.com/privacy">
              policies.google.com/privacy
            </a>
            . The cleaner still does not upload pasted text to this site's server.
          </p>
          <h2 className="pt-4 text-xl font-semibold text-fg">Contact</h2>
          <p>
            {siteConfig.contactEmail ? (
              <>
                Questions about this policy can be sent to{" "}
                <a className="text-cyan" href={`mailto:${siteConfig.contactEmail}`}>
                  {siteConfig.contactEmail}
                </a>
                .
              </>
            ) : (
              <>
                A public contact address has not been added yet. The site owner can add one on the{" "}
                <Link to="/contact" className="text-cyan">
                  contact page
                </Link>
                .
              </>
            )}
          </p>
        </div>
      </article>
    </PageShell>
  );
}
