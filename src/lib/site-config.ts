/**
 * Owner settings. Change these values when you publish the site.
 * Affiliate hrefs are placeholders until you add approved affiliate links.
 */
export const siteConfig = {
  name: "AI Paste Cleaner",
  tagline: "Paste messy AI text. Get clean text.",
  title: "AI Paste Cleaner – Remove ChatGPT Formatting Free Online",
  description:
    "Clean messy ChatGPT, Claude, and Gemini text instantly. Remove Markdown, unwanted formatting, extra spaces, and AI-style dashes with our free online text cleaner.",
  /** Replace with your live origin. No trailing slash. */
  canonicalOrigin: "https://your-domain.example",
  /** Optional. Leave empty until you have a public contact address. */
  contactEmail: "",
  affiliates: [
    {
      id: "grammarly",
      name: "Grammarly",
      description: "Polish your writing, improve clarity, and catch grammar mistakes.",
      button: "Explore Grammarly",
      href: "https://example.com/affiliate/grammarly",
    },
    {
      id: "prowritingaid",
      name: "ProWritingAid",
      description: "Improve your writing style, readability, and overall content quality.",
      button: "Explore ProWritingAid",
      href: "https://example.com/affiliate/prowritingaid",
    },
  ],
} as const;

export function canonicalUrl(path: string): string {
  if (path === "/") return `${siteConfig.canonicalOrigin}/`;
  return `${siteConfig.canonicalOrigin}${path}`;
}
