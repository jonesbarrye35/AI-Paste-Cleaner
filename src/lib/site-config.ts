/**
 * Owner settings. Change these values when you publish the site.
 * Affiliate hrefs are placeholders until you add approved affiliate links.
 */
export const siteConfig = {
  name: "AI Paste Cleaner",
  tagline: "Paste messy AI text. Get clean text.",
  title: "AI Paste Cleaner – Remove ChatGPT Formatting Free Online",
  description:
    "Paste ChatGPT, Claude, or Gemini text and copy it back clean. Removes Markdown, extra spaces, and long dashes in your browser.",
  /** Live site origin. No trailing slash. */
  canonicalOrigin: "https://aipastecleaner.com",
  /** Public contact address. */
  contactEmail: "barry.jones@cajunsitygraphics.com",
  /** AdSense publisher and the one manual unit under the cleaner. */
  adClient: "ca-pub-2824072063531929",
  /** Display unit under the cleaner. */
  adSlot: "5952292410",
  affiliates: [
    {
      id: "grammarly",
      name: "Grammarly",
      description: "Polish your writing, improve clarity, and catch grammar mistakes.",
      button: "Explore Grammarly",
      href: "",
    },
    {
      id: "prowritingaid",
      name: "ProWritingAid",
      description: "Improve your writing style, readability, and overall content quality.",
      button: "Explore ProWritingAid",
      href: "",
    },
  ],
} as const;

export function canonicalUrl(path: string): string {
  if (path === "/") return `${siteConfig.canonicalOrigin}/`;
  return `${siteConfig.canonicalOrigin}${path}`;
}

export function shareMeta(path: string, title: string, description: string) {
  const image = `${siteConfig.canonicalOrigin}/og.jpg`;
  return [
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { property: "og:url", content: canonicalUrl(path) },
    { property: "og:site_name", content: siteConfig.name },
    { property: "og:image", content: image },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: image },
  ] as const;
}
