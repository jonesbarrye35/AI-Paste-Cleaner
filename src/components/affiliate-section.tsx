import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

export function AffiliateSection() {
  const offers = siteConfig.affiliates.filter(
    (item) => item.href.startsWith("https://") && !item.href.includes("example.com"),
  );
  if (offers.length === 0) return null;

  return (
    <section id="writing-tools" className="mx-auto w-full max-w-6xl px-4 py-16">
      <h2 className="text-3xl font-semibold tracking-tight text-balance">Tools That Help You Write Better</h2>
      <p className="mt-3 max-w-2xl text-sm text-pretty leading-relaxed text-muted">
        Affiliate disclosure: we may earn a commission if you choose one of these optional tools. They are not
        required to use the free cleaner.
      </p>
      <ul className="mt-8 grid gap-4 md:grid-cols-2">
        {offers.map((item) => (
          <li key={item.id} className="rounded-card flex flex-col border border-border bg-card p-4">
            <h3 className="text-lg font-semibold">{item.name}</h3>
            <p className="mt-2 flex-1 text-sm text-pretty leading-relaxed text-muted">{item.description}</p>
            <a
              href={item.href}
              className={cn(buttonVariants({ variant: "secondary", size: "md" }), "mt-4")}
              rel="sponsored noopener noreferrer"
              target="_blank"
            >
              {item.button}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
