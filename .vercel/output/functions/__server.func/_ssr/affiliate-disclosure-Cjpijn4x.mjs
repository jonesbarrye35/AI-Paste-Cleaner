import { x as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { r as siteConfig } from "./router-C8abloX-.mjs";
import { n as PageShell } from "./page-shell-DxHIgV4M.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/affiliate-disclosure-Cjpijn4x.js
var import_jsx_runtime = require_jsx_runtime();
function AffiliateDisclosurePage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "mx-auto w-full max-w-3xl px-4 py-12",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "text-3xl font-semibold tracking-tight text-balance",
			children: "Affiliate Disclosure"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-8 space-y-4 text-base leading-relaxed text-pretty text-muted",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "AI Paste Cleaner is free to use. You do not need Grammarly, ProWritingAid, or any other product to clean text." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "The site may link to writing tools as affiliate recommendations. If you click a link and later make a qualifying purchase, the site owner may earn a commission. That does not change the price you pay at the merchant, and it does not change how the cleaner works." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
					"The current recommendation links are placeholders, not live affiliate offers. Replace them in",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-fg",
						children: "src/lib/site-config.ts"
					}),
					" when you have approved affiliate URLs. Until then, they point at example.com and should not be treated as partner destinations."
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "pt-4 text-xl font-semibold text-fg",
					children: "Current placeholders"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "list-disc space-y-2 pl-5",
					children: siteConfig.affiliates.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "break-all",
						children: [
							item.name,
							": ",
							item.href
						]
					}, item.id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Recommendations sit below the tool. They are not inside the editor, and they are not required to copy or download cleaned text." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
					"For how pasted text is handled, read the",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/privacy",
						className: "text-cyan",
						children: "privacy policy"
					}),
					"."
				] })
			]
		})]
	}) });
}
//#endregion
export { AffiliateDisclosurePage as component };
