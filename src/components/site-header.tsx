import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

const links = [
  { label: "Home", to: "/", hash: undefined },
  { label: "How It Works", to: "/", hash: "how-it-works" },
  { label: "Features", to: "/", hash: "features" },
  { label: "FAQ", to: "/", hash: "faq" },
  { label: "Privacy", to: "/privacy", hash: undefined },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-bg">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-4">
        <Link to="/" className="flex min-h-11 items-center gap-2" onClick={() => setOpen(false)}>
          <img src="/favicon.svg" alt="" width={32} height={32} className="size-8" />
          <span className="text-sm font-semibold tracking-wide">{siteConfig.name}</span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-5 md:flex">
          {links.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              hash={link.hash}
              className="text-sm text-muted hover:text-fg"
            >
              {link.label}
            </Link>
          ))}
          <Link to="/" hash="cleaner" className={buttonVariants({ size: "md" })}>
            Clean Text
          </Link>
        </nav>

        <button
          type="button"
          className="press inline-flex size-11 items-center justify-center rounded-full border border-border text-fg md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        </button>
      </div>

      {open ? (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-border bg-bg-elev px-4 py-3 md:hidden">
          <ul className="flex flex-col">
            {links.map((link) => (
              <li key={link.label}>
                <Link
                  to={link.to}
                  hash={link.hash}
                  className="flex min-h-11 items-center text-sm text-fg"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            to="/"
            hash="cleaner"
            className={cn(buttonVariants({ size: "lg" }), "mt-2 w-full")}
            onClick={() => setOpen(false)}
          >
            Clean Text
          </Link>
        </nav>
      ) : null}
    </header>
  );
}
