import { Link } from "@tanstack/react-router";
import { siteConfig } from "@/lib/site-config";

const links = [
  { label: "Home", to: "/", hash: undefined },
  { label: "How It Works", to: "/", hash: "how-it-works" },
  { label: "Privacy Policy", to: "/privacy", hash: undefined },
  { label: "Affiliate Disclosure", to: "/affiliate-disclosure", hash: undefined },
  { label: "Contact", to: "/contact", hash: undefined },
] as const;

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-bg-elev">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-10">
        <div>
          <p className="text-sm font-semibold">{siteConfig.name}</p>
          <p className="mt-2 max-w-md text-sm text-pretty text-muted">
            A free browser tool for text copied out of AI chats. Operated by Cajunsity Graphics.
          </p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-col gap-1 sm:flex-row sm:flex-wrap sm:gap-x-5 sm:gap-y-2">
            {links.map((link) => (
              <li key={link.label}>
                <Link to={link.to} hash={link.hash} className="inline-flex min-h-11 items-center text-sm text-muted hover:text-fg sm:min-h-0">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <p className="text-xs text-muted">© 2026 AI Paste Cleaner. All rights reserved.</p>
      </div>
    </footer>
  );
}
