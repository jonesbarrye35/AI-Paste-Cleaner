import { x as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { r as siteConfig } from "./router-C8abloX-.mjs";
import { n as PageShell } from "./page-shell-DxHIgV4M.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/contact-DhDNzvrr.js
var import_jsx_runtime = require_jsx_runtime();
function ContactPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "mx-auto w-full max-w-3xl px-4 py-12",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "text-3xl font-semibold tracking-tight text-balance",
			children: "Contact"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-8 space-y-4 text-base leading-relaxed text-pretty text-muted",
			children: [siteConfig.contactEmail ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
				"Email",
				" ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					className: "text-cyan",
					href: `mailto:${siteConfig.contactEmail}`,
					children: siteConfig.contactEmail
				}),
				" ",
				"about the site, partnerships, or privacy questions."
			] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Contact details have not been added yet. The site owner can set a public email address in the site configuration. Until then, this page stays empty on purpose rather than showing a fake address." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "The cleaner does not send your pasted text anywhere, and this page does not include a message form." })]
		})]
	}) });
}
//#endregion
export { ContactPage as component };
