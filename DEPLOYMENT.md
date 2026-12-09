# Publish AI Paste Cleaner

The cleaner is a static website. Text is processed in the visitor's browser. You do not need an API key, database, or paid plan for the tool to work.

The live origin is `https://aipastecleaner.com`. It is set in:

- `src/lib/site-config.ts` (`canonicalOrigin`, and `contactEmail` if you want one)
- `public/robots.txt`
- `public/sitemap.xml`

## 1. Preview

Open the live preview for this project. The home page should show the headline and the cleaner without signing in.

## 2. Test the cleaner

1. Choose **Sample text**, then **Clean My Text**.
2. Confirm Markdown marks are gone, list items stay separate, and the result can be copied.
3. Try **Email Ready**, **Social Media Caption**, and **Document Ready**. The wording of lists and spacing should change.
4. Open **Customize Cleanup** and turn a setting off, then clean again.
5. Use **Download as .txt** and **Clear**.

Nothing you paste is uploaded by the cleaner.

## 3. Publish

Use this project's publish action when the preview looks right. It deploys the free site to a hosted address. You do not need a credit card for the cleaner itself.

If you prefer to host the exported project yourself:

- **Vercel Hobby:** import the project, leave the framework preset as detected, and deploy. The free Hobby plan is enough. Usage limits are set by Vercel.
- **Netlify:** import the project, build command `npm run build`, and publish the build output their preset detects. Netlify's free offering is enough to start. Their current limits apply.

Do not add a paid database or API integration. The app does not need one.

## 4. GitHub

If the host asks for a repository:

1. Create an empty GitHub repository.
2. Push this project to it, or connect the repository from the host's import screen.
3. Each push to the main branch can redeploy the site, depending on the host's setting.

## 5. Update content

- Wording, contact email, canonical domain, and affiliate links: `src/lib/site-config.ts`
- FAQ answers: `src/lib/faq.ts`
- Privacy, affiliate, and contact pages: `src/routes/privacy.tsx`, `src/routes/affiliate-disclosure.tsx`, `src/routes/contact.tsx`
- Sample text: `src/lib/sample-text.ts`

Publish again after saving so the live site updates.

## 6. Custom domain

Stay on the free host subdomain as long as you want. Later, in Vercel or Netlify, open the project domain settings, add the domain you already own, and follow their DNS instructions at your registrar. Buying a domain is optional and is the only step that usually costs money.

After a domain change, update `canonicalOrigin`, `public/sitemap.xml`, and `public/robots.txt`, then publish again.

## 7. Affiliate links

The cleaner must stay free. Recommendations are optional.

1. Get your approved affiliate URL from Grammarly, ProWritingAid, or another program you actually join.
2. Open `src/lib/site-config.ts`.
3. Replace each `href` under `affiliates`. Do not invent a tracking link.
4. Keep the disclosure text on the home page and the affiliate disclosure page accurate.
5. Publish again.

Google AdSense is already included from the page head for publisher `ca-pub-2824072063531929`. `public/ads.txt` lists that publisher. Do not add a second copy of the AdSense loader. A display unit still needs an ad slot from the AdSense account before an ad can render in the reserved box. Keep the privacy policy accurate if that changes.
