import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { x as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Space, c as Minus, d as Hash, f as Download, h as ChevronDown, i as Sparkles, m as ClipboardPaste, o as ShieldCheck, p as Copy, r as Trash2, s as RemoveFormatting, u as Mail } from "../_libs/lucide-react.mjs";
import { n as faqs, r as siteConfig } from "./router-C8abloX-.mjs";
import { i as cn, n as PageShell, r as buttonVariants, t as Button } from "./page-shell-DxHIgV4M.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-CRODoPw5.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function AdPlaceholder() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
		"aria-label": "Advertisement placeholder",
		className: "mx-auto w-full max-w-6xl px-4 pb-16",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "rounded-card border border-dashed border-border bg-bg-elev px-4 py-8 text-center",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs font-medium tracking-wide text-muted uppercase",
				children: "Advertisement"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mx-auto mt-2 max-w-lg text-sm text-pretty text-muted",
				children: "Reserved for a future ad placement. No advertising network is connected, and nothing here interrupts the cleaner."
			})]
		})
	});
}
function AffiliateSection() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "writing-tools",
		className: "mx-auto w-full max-w-6xl px-4 py-16",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-3xl font-semibold tracking-tight text-balance",
				children: "Tools That Help You Write Better"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 max-w-2xl text-sm text-pretty leading-relaxed text-muted",
				children: "Affiliate disclosure: we may earn a commission if you choose one of these optional tools. They are not required to use the free cleaner. The links below are placeholders until approved affiliate URLs are added."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-8 grid gap-4 md:grid-cols-2",
				children: siteConfig.affiliates.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "rounded-card flex flex-col border border-border bg-card p-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-lg font-semibold",
							children: item.name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 flex-1 text-sm text-pretty leading-relaxed text-muted",
							children: item.description
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: item.href,
							className: cn(buttonVariants({
								variant: "secondary",
								size: "md"
							}), "mt-4"),
							rel: "sponsored noopener noreferrer",
							target: "_blank",
							children: item.button
						})
					]
				}, item.id))
			})
		]
	});
}
function FaqSection() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "faq",
		className: "mx-auto w-full max-w-3xl px-4 py-16",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "text-3xl font-semibold tracking-tight text-balance",
			children: "Questions"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-8 divide-y divide-border border-y border-border",
			children: faqs.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
				className: "group",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("summary", {
					className: "flex min-h-11 cursor-pointer items-center justify-between gap-4 py-3 text-left text-base font-medium",
					children: [item.question, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
						className: "chevron size-4 shrink-0 text-muted",
						"aria-hidden": "true"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "pb-4 text-sm text-pretty leading-relaxed text-muted",
					children: item.answer
				})]
			}, item.question))
		})]
	});
}
var features = [
	{
		title: "Markdown Removal",
		body: "Remove unwanted asterisks, heading markers, and formatting symbols.",
		icon: RemoveFormatting
	},
	{
		title: "Smart Dash Cleanup",
		body: "Replace unnecessary long dashes without damaging legitimate punctuation.",
		icon: Minus
	},
	{
		title: "Spacing Correction",
		body: "Fix excessive spaces, blank lines, and strange formatting.",
		icon: Space
	},
	{
		title: "Email-Ready Text",
		body: "Prepare clean content for professional communication.",
		icon: Mail
	},
	{
		title: "Social Media Ready",
		body: "Make captions easier to read and publish.",
		icon: Hash
	},
	{
		title: "Privacy First",
		body: "Process text directly in your browser without uploading content.",
		icon: ShieldCheck
	}
];
function Features() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "features",
		className: "bg-bg-elev",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto w-full max-w-6xl px-4 py-16",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-3xl font-semibold tracking-tight text-balance",
					children: "Cleanup that stays out of the way"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 max-w-2xl text-pretty text-muted",
					children: "Remove Markdown from text, tidy AI-style dashes, and fix spacing. Nothing here rewrites your message."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
					children: features.map((feature) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "rounded-card border border-border bg-card p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(feature.icon, {
								className: "size-5 text-cyan",
								"aria-hidden": "true"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mt-4 text-lg font-semibold",
								children: feature.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm text-pretty leading-relaxed text-muted",
								children: feature.body
							})
						]
					}, feature.title))
				})
			]
		})
	});
}
function Hero() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "hero-wash",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto w-full max-w-6xl px-4 pt-6 pb-4 md:pt-8 md:pb-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "max-w-3xl text-4xl font-semibold tracking-tight text-balance",
					children: "Stop Cleaning Up After AI."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 max-w-2xl text-base text-pretty text-muted md:text-lg",
					children: "ChatGPT, Claude, and Gemini can write your content. We make it ready to use. Remove Markdown, unwanted symbols, and messy spacing in seconds."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-5 flex flex-col items-start gap-3 sm:flex-row sm:items-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						hash: "cleaner",
						className: buttonVariants({ size: "lg" }),
						children: "Clean My Text"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: "100% Free • No Sign-Up • No Downloads"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 max-w-2xl text-sm text-muted",
					children: "Your text stays in your browser. We don't upload or store your content."
				})
			]
		})
	});
}
var steps = [
	{
		title: "Paste Your Text",
		body: "Copy content from ChatGPT, Claude, Gemini, or wherever you write.",
		icon: ClipboardPaste
	},
	{
		title: "Clean Your Text",
		body: "Choose your preferred format and let AI Paste Cleaner remove unwanted formatting.",
		icon: Sparkles
	},
	{
		title: "Copy and Use",
		body: "Copy your clean text and paste it into your email, social media post, document, or anywhere else.",
		icon: Copy
	}
];
function HowItWorks() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "how-it-works",
		className: "mx-auto w-full max-w-6xl px-4 py-16",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "max-w-2xl text-3xl font-semibold tracking-tight text-balance",
			children: "Three Steps. No More Formatting Headaches."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
			className: "mt-8 grid gap-4 md:grid-cols-3",
			children: steps.map((step, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "rounded-card border border-border bg-card p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex size-11 items-center justify-center rounded-control bg-bg-elev text-cyan",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(step.icon, {
							className: "size-5",
							"aria-hidden": "true"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
						className: "mt-4 text-lg font-semibold",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-muted tabular-nums",
							children: [index + 1, ". "]
						}), step.title]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-pretty leading-relaxed text-muted",
						children: step.body
					})
				]
			}, step.title))
		})]
	});
}
async function copyToClipboard(text) {
	try {
		if (navigator.clipboard?.writeText) {
			await navigator.clipboard.writeText(text);
			return true;
		}
	} catch {}
	try {
		const area = document.createElement("textarea");
		area.value = text;
		area.setAttribute("readonly", "");
		area.style.position = "fixed";
		area.style.top = "0";
		area.style.left = "0";
		area.style.opacity = "0";
		document.body.appendChild(area);
		area.focus();
		area.select();
		const copied = document.execCommand("copy");
		area.remove();
		return copied;
	} catch {
		return false;
	}
}
function downloadTextFile(text, filename) {
	const contents = text.endsWith("\n") ? text : `${text}\n`;
	const blob = new Blob([contents], { type: "text/plain;charset=utf-8" });
	const url = URL.createObjectURL(blob);
	const link = document.createElement("a");
	link.href = url;
	link.download = filename;
	document.body.appendChild(link);
	link.click();
	link.remove();
	URL.revokeObjectURL(url);
}
var defaultSettings = {
	removeMarkdown: true,
	cleanDashes: true,
	dashReplacement: "comma",
	preserveLegitimateHyphens: true,
	fixSpaces: true,
	fixBlankLines: true,
	cleanBullets: true,
	standardizeQuotes: false,
	removeInvisible: true
};
var HEADING = "";
var MARK = "";
function countWords(text) {
	const trimmed = text.trim();
	if (!trimmed) return 0;
	return trimmed.split(/\s+/).length;
}
function countChars(text) {
	return Array.from(text).length;
}
function isAlreadyClean(input, output) {
	return normalizeNewlines(input).trim() === output.trim();
}
function cleanText(input, settings, mode) {
	if (!input) return "";
	if (!anyEnabled(settings)) return input;
	const code = [];
	let text = normalizeNewlines(input);
	text = text.replace(/[\u0000-\u0002]/g, "");
	if (settings.removeInvisible) text = stripInvisible(text);
	if (settings.removeMarkdown) {
		text = extractFences(text, code);
		text = extractInlineCode(text, code);
		text = stripLightHtml(text);
		text = stripMarkdownLines(text);
	}
	if (settings.cleanBullets) text = normalizeBullets(text, mode);
	if (settings.cleanDashes) text = cleanDashes(text, settings);
	if (settings.standardizeQuotes) text = straightenQuotes(text);
	if (settings.fixSpaces) text = fixSpaces(text);
	if (settings.fixBlankLines) text = collapseBlankLines(text, mode);
	text = applyMode(text, mode);
	text = restoreCode(text, code);
	return trimEdges(text);
}
function anyEnabled(settings) {
	return settings.removeMarkdown || settings.cleanDashes || settings.fixSpaces || settings.fixBlankLines || settings.cleanBullets || settings.standardizeQuotes || settings.removeInvisible;
}
function normalizeNewlines(text) {
	return text.replace(/\r\n?/g, "\n");
}
function stripInvisible(text) {
	return text.replace(/[\u200B\u200C\u200E\u200F\u2060\u2066-\u2069\uFEFF\u00AD]/g, "").replace(/\u00A0/g, " ").replace(/[\u2028\u2029]/g, "\n");
}
function extractFences(text, code) {
	const lines = text.split("\n");
	const out = [];
	let i = 0;
	while (i < lines.length) {
		const open = lines[i].match(/^[ \t]{0,3}(```+|~~~+)/);
		if (!open) {
			out.push(lines[i]);
			i += 1;
			continue;
		}
		const fenceChar = open[1][0];
		const fenceLen = open[1].length;
		const body = [];
		let j = i + 1;
		let closedAt = -1;
		while (j < lines.length) {
			const close = lines[j].match(/^[ \t]{0,3}(```+|~~~+)\s*$/);
			if (close && close[1][0] === fenceChar && close[1].length >= fenceLen) {
				closedAt = j;
				break;
			}
			body.push(lines[j]);
			j += 1;
		}
		if (closedAt === -1) {
			out.push(lines[i].replace(/^[ \t]{0,3}(?:```+|~~~+)\s*/, ""));
			i += 1;
			continue;
		}
		out.push(stash(code, body.join("\n")));
		i = closedAt + 1;
	}
	return out.join("\n");
}
function extractInlineCode(text, code) {
	return text.replace(/`([^`\n]+)`/g, (_match, inner) => stash(code, inner));
}
function stash(code, value) {
	const token = `\u0000C${code.length}\u0000`;
	code.push(value);
	return token;
}
function restoreCode(text, code) {
	return text.replace(/\u0000C(\d+)\u0000/g, (_match, index) => code[Number(index)] ?? "");
}
function entityPattern(name) {
	return new RegExp("&" + name + ";", "gi");
}
function stripLightHtml(text) {
	return text.replace(entityPattern("amp"), "&").replace(entityPattern("nbsp"), " ").replace(entityPattern("lt"), "<").replace(entityPattern("gt"), ">").replace(entityPattern("quot"), "\"").replace(/&#0*39;/gi, "'").replace(entityPattern("apos"), "'").replace(/<br\s*\/?>/gi, "\n").replace(/<\/?(?:b|strong|em|i|u|p|div|span|ul|ol|li|h[1-6])\b[^>]*>/gi, "");
}
function stripMarkdownLines(text) {
	return text.split("\n").map((line) => {
		if (isThematicBreak(line) || isTableSeparator(line)) return "";
		let next = line.replace(/^(?:\s{0,3}>\s?)+/, "");
		if (/^\s{0,3}#{1,6}\s+/.test(next)) next = `${HEADING}${next.replace(/^\s{0,3}#{1,6}\s+/, "").replace(/\s+#+\s*$/, "")}`;
		const table = readableTableRow(next);
		if (table !== null) next = table;
		next = replaceImagesAndLinks(next);
		next = stripInlineEmphasis(next);
		return next;
	}).join("\n");
}
function isThematicBreak(line) {
	return /^\s{0,3}(?:([-])\s*){3,}$/.test(line) || /^\s{0,3}(?:([*_])\s*){3,}$/.test(line);
}
function isTableSeparator(line) {
	return /^\s*\|?\s*:?-{3,}:?\s*(?:\|\s*:?-{3,}:?\s*)+\|?\s*$/.test(line);
}
function readableTableRow(line) {
	if (!/^\s*\|.+\|\s*$/.test(line)) return null;
	return line.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((cell) => cell.trim()).filter(Boolean).join(" · ");
}
function replaceImagesAndLinks(line) {
	let next = line.replace(/!\[([^\]]*)\]\(([^)\s]+(?:\([^)\s]*\)[^)\s]*)?)(?:\s+"[^"]*")?\)/g, (_match, alt, url) => joinLabelAndUrl(alt.trim(), url.trim()));
	next = next.replace(/\[([^\]]+)\]\(([^)\s]+(?:\([^)\s]*\)[^)\s]*)?)(?:\s+"[^"]*")?\)/g, (_match, label, url) => joinLabelAndUrl(label.trim(), url.trim()));
	next = next.replace(/<(https?:\/\/[^>\s]+)>/gi, "$1");
	next = next.replace(/<([A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,})>/gi, "$1");
	return next;
}
function joinLabelAndUrl(label, url) {
	if (!label || label === url) return url;
	if (label.includes(url)) return label;
	return `${label} (${url})`;
}
function stripInlineEmphasis(line) {
	let current = line;
	for (let pass = 0; pass < 6; pass += 1) {
		const previous = current;
		current = current.replace(/\*\*(\S(?:[^*\n]*?\S)?)\*\*/g, "$1");
		current = current.replace(/__(\S(?:[^_\n]*?\S)?)__/g, "$1");
		current = current.replace(/~~(\S(?:[^~\n]*?\S)?)~~/g, "$1");
		current = current.replace(/(?<!\*)\*(\S(?:[^*\n]*?\S)?)\*(?!\*)/g, "$1");
		current = current.replace(/(?<![A-Za-z0-9])_(\S(?:[^_\n]*?\S)?)_(?![A-Za-z0-9])/g, "$1");
		if (current === previous) break;
	}
	return current;
}
function normalizeBullets(text, mode) {
	return text.split("\n").map((line) => {
		if (line.startsWith(HEADING) || line.includes("\0C")) return line;
		const task = line.match(/^(\s*)(?:[-*+]|[•●◦▪‣⁃]|–)\s+\[([ xX])\]\s+(.*)$/);
		if (task) {
			const done = task[2].toLowerCase() === "x" ? " (done)" : "";
			return formatBullet(`${task[3]}${done}`, mode);
		}
		if (line.match(/^\s*\d+[.)]\s+(.*)$/)) return line.replace(/^\s*(\d+)[.)]\s+/, "$1. ");
		const bullet = line.match(/^(?:\s*)(?:[-*+]|[•●◦▪‣⁃]|–)\s+(.*)$/);
		if (bullet) return formatBullet(bullet[1], mode);
		return line;
	}).join("\n");
}
function formatBullet(body, mode) {
	if (mode === "email") return `- ${body}`;
	if (mode === "social") return body;
	return `• ${body}`;
}
function cleanDashes(text, settings) {
	return text.split("\n").map((line) => cleanDashLine(line, settings)).join("\n");
}
function cleanDashLine(line, settings) {
	if (line.startsWith(HEADING)) return `${HEADING}${cleanDashLine(line.slice(1), settings)}`;
	if (/^\s*(?:[-–—―])\s*(?:[-–—―]\s*){2,}$/.test(line)) return "";
	let next = line.replace(/[–—―]{2,}/g, "—");
	next = next.replace(/(^|\s)-{2,}(?=\s|$)/g, "$1—");
	next = next.replace(/^\s*[—―]+\s*/, "");
	let rebuilt = "";
	for (let index = 0; index < next.length; index += 1) {
		const char = next[index];
		if (char !== "—" && char !== "–" && char !== "―") {
			rebuilt += char;
			continue;
		}
		const prev = neighbor(next, index, -1);
		const nextChar = neighbor(next, index, 1);
		if (settings.preserveLegitimateHyphens && /\d/.test(prev) && /\d/.test(nextChar)) {
			rebuilt += char;
			continue;
		}
		if (rebuilt.trim() === "" || nextChar === "") continue;
		rebuilt += MARK;
	}
	if (!settings.preserveLegitimateHyphens) rebuilt = rebuilt.replace(/(\d)\s*-\s*(\d)/g, `$1${MARK}$2`);
	if (!rebuilt.includes(MARK)) return next === line ? line : next.replace(/[ \t]+$/g, "");
	return tidyMarkedDash(rebuilt, settings.dashReplacement);
}
function neighbor(value, index, direction) {
	let cursor = index + direction;
	while (cursor >= 0 && cursor < value.length && value[cursor] === " ") cursor += direction;
	return cursor >= 0 && cursor < value.length ? value[cursor] : "";
}
function tidyMarkedDash(line, replacement) {
	const squeezed = line.replace(/[ \t]*\u0002[ \t]*/g, MARK);
	const token = replacement === "comma" ? ", " : replacement === "period" ? ". " : replacement === "hyphen" ? " - " : " ";
	const replaced = squeezed.replaceAll(MARK, token);
	return (replacement === "space" ? replaced.replace(/ {2,}/g, " ") : replaced).replace(/[ \t]+$/g, "");
}
function straightenQuotes(text) {
	return text.replace(/[\u2018\u2019\u201A\u201B\u2032]/g, "'").replace(/[\u201C\u201D\u201E\u201F\u2033]/g, "\"");
}
function fixSpaces(text) {
	return text.split("\n").map((line) => {
		if (line.startsWith(HEADING)) return `${HEADING}${fixSpaces(line.slice(1))}`;
		return line.replace(/\t/g, " ").replace(/[ ]{2,}/g, " ").replace(/^[ ]+/, "").replace(/[ ]+$/, "");
	}).join("\n");
}
function collapseBlankLines(text, mode) {
	const limit = mode === "social" ? 3 : 2;
	const pattern = limit === 3 ? /\n{4,}/g : /\n{3,}/g;
	return text.replace(/[ \t]+\n/g, "\n").replace(pattern, "\n".repeat(limit));
}
function applyMode(text, mode) {
	const lines = text.split("\n");
	const out = [];
	for (let index = 0; index < lines.length; index += 1) {
		const line = lines[index];
		if (!line.startsWith(HEADING)) {
			out.push(line);
			continue;
		}
		const heading = line.slice(1);
		const needsGap = mode === "document" || mode === "email";
		if (needsGap && out.length > 0 && out[out.length - 1] !== "") out.push("");
		out.push(heading);
		const next = lines[index + 1];
		if (needsGap && next !== "") out.push("");
	}
	let result = out.join("\n");
	if (mode === "plain") result = separatePlainBullets(result);
	if (mode === "email" || mode === "document") result = tightenListGaps(result, mode);
	return result;
}
function trimEdges(text) {
	return text.replace(/^\n+/, "").replace(/\n+$/, "").replace(/[ \t]+$/g, "");
}
function separatePlainBullets(text) {
	const lines = text.split("\n");
	const out = [];
	for (let index = 0; index < lines.length; index += 1) {
		out.push(lines[index]);
		const next = lines[index + 1];
		if (lines[index].startsWith("• ") && next?.startsWith("• ")) out.push("");
	}
	return out.join("\n");
}
function tightenListGaps(text, mode) {
	const isItem = (line) => mode === "email" ? /^- \S/.test(line) || /^\d+\. \S/.test(line) : /^• \S/.test(line) || /^\d+\. \S/.test(line);
	const lines = text.split("\n");
	const out = [];
	for (let index = 0; index < lines.length; index += 1) {
		if (lines[index] !== "") {
			out.push(lines[index]);
			continue;
		}
		const previous = out.length > 0 ? out[out.length - 1] : "";
		let look = index + 1;
		while (look < lines.length && lines[look] === "") look += 1;
		const next = lines[look] ?? "";
		if (isItem(previous) && isItem(next)) continue;
		out.push(lines[index]);
	}
	return out.join("\n");
}
var sampleText = `### Welcome to Our Business!

We're excited to share our latest update.

**Here's what you need to know:**

- Premium quality products
- Fast shipping
- Excellent customer service

— We're here to help!`;
var modes = [
	{
		id: "plain",
		label: "Plain Text",
		description: "Remove Markdown and styling while keeping readable paragraphs and lists."
	},
	{
		id: "email",
		label: "Email Ready",
		description: "Use clean paragraph spacing, readable headings, and simple email lists."
	},
	{
		id: "social",
		label: "Social Media Caption",
		description: "Keep emojis, hashtags, and intentional line breaks for a caption."
	},
	{
		id: "document",
		label: "Document Ready",
		description: "Keep headings, paragraphs, and lists without raw Markdown syntax."
	}
];
var dashOptions = [
	{
		id: "comma",
		label: "Comma"
	},
	{
		id: "period",
		label: "Period"
	},
	{
		id: "hyphen",
		label: "Regular hyphen"
	},
	{
		id: "space",
		label: "Space"
	}
];
var toggles = [
	{
		key: "removeMarkdown",
		label: "Remove Markdown formatting"
	},
	{
		key: "cleanDashes",
		label: "Clean AI-style dashes"
	},
	{
		key: "fixSpaces",
		label: "Fix extra spaces"
	},
	{
		key: "fixBlankLines",
		label: "Fix excessive blank lines"
	},
	{
		key: "cleanBullets",
		label: "Clean bullet formatting"
	},
	{
		key: "standardizeQuotes",
		label: "Standardize quotation marks"
	},
	{
		key: "removeInvisible",
		label: "Remove invisible characters"
	}
];
function TextCleaner() {
	const [input, setInput] = (0, import_react.useState)("");
	const [output, setOutput] = (0, import_react.useState)("");
	const [mode, setMode] = (0, import_react.useState)("plain");
	const [settings, setSettings] = (0, import_react.useState)(defaultSettings);
	const [notice, setNotice] = (0, import_react.useState)(null);
	const [copied, setCopied] = (0, import_react.useState)(false);
	const modeDescription = modes.find((item) => item.id === mode)?.description ?? "";
	const hasOutput = output.length > 0;
	function onCleanShortcut(event) {
		if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) {
			event.preventDefault();
			runClean();
		}
	}
	function updateSetting(key, value) {
		setSettings((current) => ({
			...current,
			[key]: value
		}));
	}
	function runClean() {
		if (!input.trim()) {
			setOutput("");
			setNotice({
				tone: "info",
				text: "Paste some text first and we'll clean it up for you."
			});
			return;
		}
		const result = cleanText(input, settings, mode);
		setOutput(result);
		setCopied(false);
		if (isAlreadyClean(input, result)) {
			setNotice({
				tone: "success",
				text: "Your text is already looking clean!"
			});
			return;
		}
		setNotice({
			tone: "success",
			text: "Done. Your text is ready to copy."
		});
	}
	async function copyOutput() {
		if (!hasOutput) return;
		if (!await copyToClipboard(output)) {
			setNotice({
				tone: "info",
				text: "Couldn't copy automatically. Select the cleaned text and copy it manually."
			});
			return;
		}
		setCopied(true);
		setNotice({
			tone: "success",
			text: "Copied to your clipboard."
		});
		window.setTimeout(() => setCopied(false), 2e3);
	}
	function downloadOutput() {
		if (!hasOutput) return;
		downloadTextFile(output, "ai-paste-cleaner.txt");
		setNotice({
			tone: "success",
			text: "Download started."
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "cleaner",
		className: "mx-auto w-full max-w-6xl px-4 pb-16",
		onKeyDown: onCleanShortcut,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "panel-shadow rounded-card border border-border bg-card p-4",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							id: "mode-label",
							className: "text-sm font-medium",
							children: "How do you want to use your text?"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							role: "radiogroup",
							"aria-labelledby": "mode-label",
							className: "mt-3 grid grid-cols-2 gap-2 lg:grid-cols-4",
							children: modes.map((item) => {
								const selected = mode === item.id;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									role: "radio",
									"aria-checked": selected,
									onClick: () => setMode(item.id),
									className: selected ? "press min-h-11 rounded-full border border-cyan bg-bg-elev px-3 py-2 text-center text-sm leading-tight font-medium text-fg" : "press min-h-11 rounded-full border border-border bg-bg px-3 py-2 text-center text-sm leading-tight text-muted hover:text-fg",
									children: item.label
								}, item.id);
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm text-pretty text-muted",
							children: modeDescription
						})
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
						className: "rounded-control border border-border bg-bg-elev",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("summary", {
							className: "flex min-h-11 cursor-pointer items-center justify-between gap-3 px-4 text-sm font-medium",
							children: ["Customize Cleanup", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
								className: "chevron size-4 text-muted",
								"aria-hidden": "true"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-1 border-t border-border px-4 py-3 sm:grid-cols-2",
							children: [toggles.map((toggle) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "flex min-h-11 items-center gap-3 text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "checkbox",
									className: "size-4 accent-primary",
									checked: Boolean(settings[toggle.key]),
									onChange: (event) => updateSetting(toggle.key, event.target.checked)
								}), toggle.label]
							}, toggle.key)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
								disabled: !settings.cleanDashes,
								className: "mt-2 grid gap-3 sm:col-span-2 disabled:opacity-50",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
										className: "text-sm font-medium",
										children: "Replace AI-style dashes with"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex flex-wrap gap-2",
										children: dashOptions.map((option) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "inline-flex min-h-11 items-center gap-2 rounded-full border border-border px-3 text-sm",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "radio",
												name: "dash-replacement",
												className: "accent-primary",
												checked: settings.dashReplacement === option.id,
												onChange: () => updateSetting("dashReplacement", option.id)
											}), option.label]
										}, option.id))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "flex min-h-11 items-center gap-3 text-sm",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "checkbox",
											className: "size-4 accent-primary",
											checked: settings.preserveLegitimateHyphens,
											onChange: (event) => updateSetting("preserveLegitimateHyphens", event.target.checked)
										}), "Leave hyphens and number ranges unchanged"]
									})
								]
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid min-w-0 gap-4 lg:grid-cols-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex min-w-0 flex-col gap-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "text-lg font-semibold",
										children: "Paste Your Messy Text"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CountLine, { text: input })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "messy-text",
									className: "sr-only",
									children: "Paste your messy text"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
									id: "messy-text",
									value: input,
									onChange: (event) => setInput(event.target.value),
									placeholder: "Paste your ChatGPT, Claude, Gemini, or other AI-generated text here...",
									className: "min-h-64 w-full resize-y rounded-control border border-border bg-bg px-4 py-3 text-base leading-relaxed text-fg placeholder:text-muted",
									spellCheck: true
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										variant: "secondary",
										onClick: () => {
											setInput(sampleText);
											setNotice(null);
										},
										children: "Sample text"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										variant: "ghost",
										onClick: () => {
											setInput("");
											setNotice(null);
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, {
											className: "size-4",
											"aria-hidden": "true"
										}), "Clear"]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									size: "lg",
									className: "w-full",
									onClick: runClean,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {
										className: "size-4",
										"aria-hidden": "true"
									}), "Clean My Text"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted",
									children: "Shortcut: Ctrl or Command + Enter"
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex min-w-0 flex-col gap-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "text-lg font-semibold",
										children: "Your Clean Text"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CountLine, { text: output })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "clean-text",
									className: "sr-only",
									children: "Your clean text"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
									id: "clean-text",
									readOnly: true,
									value: output,
									placeholder: "Your cleaned text will appear here...",
									className: "min-h-64 w-full resize-y rounded-control border border-border bg-bg px-4 py-3 text-base leading-relaxed text-fg placeholder:text-muted"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											variant: "secondary",
											onClick: copyOutput,
											disabled: !hasOutput,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, {
												className: "size-4",
												"aria-hidden": "true"
											}), copied ? "Copied" : "Copy Clean Text"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											variant: "secondary",
											onClick: downloadOutput,
											disabled: !hasOutput,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {
												className: "size-4",
												"aria-hidden": "true"
											}), "Download as .txt"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											variant: "ghost",
											onClick: () => {
												setOutput("");
												setCopied(false);
											},
											disabled: !hasOutput,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, {
												className: "size-4",
												"aria-hidden": "true"
											}), "Clear Output"]
										})
									]
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						role: "status",
						"aria-live": "polite",
						className: notice?.tone === "success" ? "min-h-6 text-sm text-success" : "min-h-6 text-sm text-muted",
						children: notice?.text ?? ""
					})
				]
			})
		})
	});
}
function CountLine({ text }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
		className: "text-xs text-muted tabular-nums",
		children: [
			countChars(text),
			" characters",
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				"aria-hidden": "true",
				children: " · "
			}),
			countWords(text),
			" words"
		]
	});
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PageShell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hero, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextCleaner, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HowItWorks, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Features, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AffiliateSection, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdPlaceholder, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FaqSection, {})
	] });
}
//#endregion
export { Home as component };
