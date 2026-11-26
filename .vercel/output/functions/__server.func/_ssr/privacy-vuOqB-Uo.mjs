import { x as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { r as siteConfig } from "./router-C8abloX-.mjs";
import { n as PageShell } from "./page-shell-DxHIgV4M.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/privacy-vuOqB-Uo.js
var import_jsx_runtime = require_jsx_runtime();
function PrivacyPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "mx-auto w-full max-w-3xl px-4 py-12",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-3xl font-semibold tracking-tight text-balance",
				children: "Privacy Policy"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-sm text-muted",
				children: "Last updated November 25, 2026."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 space-y-4 text-base leading-relaxed text-pretty text-muted",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "AI Paste Cleaner is a free browser tool. This page explains what the cleaner itself does with text you paste, and what this policy does not try to hide about hosting or future third-party services." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "pt-4 text-xl font-semibold text-fg",
						children: "Text you paste"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "The text-cleaning operation takes place in your browser. When you click Clean My Text, the page reads the text already on your device and updates the result on the page. User-submitted text is not sent to a processing server by this application." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Text is not intentionally stored by the application. The cleaner does not write your content to local storage, session storage, cookies, or a database. Clearing the input or output removes it from the page. Closing or refreshing the page also discards it." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "pt-4 text-xl font-semibold text-fg",
						children: "Accounts"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "No account is required. There is no sign-up, login, or profile." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "pt-4 text-xl font-semibold text-fg",
						children: "Affiliate links"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						"Some pages may include affiliate links. If you follow one and later buy something, the site owner may earn a commission. Those links are optional and are not required to clean text. See the",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/affiliate-disclosure",
							className: "text-cyan",
							children: "affiliate disclosure"
						}),
						" ",
						"for details. Affiliate and merchant sites have their own privacy practices."
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "pt-4 text-xl font-semibold text-fg",
						children: "Hosting, analytics, and advertising"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "This policy does not claim that the entire website collects absolutely no information. The site is hosted by a third party. Hosting providers commonly process technical information such as IP address, browser type, and request logs in order to deliver the site. If analytics or advertising are added later, those third-party services may have their own privacy policies and may collect technical information under their own terms. No advertising network is connected in the current cleaner." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "pt-4 text-xl font-semibold text-fg",
						children: "Contact"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: siteConfig.contactEmail ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						"Questions about this policy can be sent to",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							className: "text-cyan",
							href: `mailto:${siteConfig.contactEmail}`,
							children: siteConfig.contactEmail
						}),
						"."
					] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						"A public contact address has not been added yet. The site owner can add one on the",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/contact",
							className: "text-cyan",
							children: "contact page"
						}),
						"."
					] }) })
				]
			})
		]
	}) });
}
//#endregion
export { PrivacyPage as component };
