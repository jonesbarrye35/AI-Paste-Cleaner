export type OutputMode = "plain" | "email" | "social" | "document";

export type DashReplacement = "comma" | "period" | "hyphen" | "space";

export type CleanSettings = {
  removeMarkdown: boolean;
  cleanDashes: boolean;
  dashReplacement: DashReplacement;
  preserveLegitimateHyphens: boolean;
  fixSpaces: boolean;
  fixBlankLines: boolean;
  cleanBullets: boolean;
  standardizeQuotes: boolean;
  removeInvisible: boolean;
};

export const defaultSettings: CleanSettings = {
  removeMarkdown: true,
  cleanDashes: true,
  dashReplacement: "comma",
  preserveLegitimateHyphens: true,
  fixSpaces: true,
  fixBlankLines: true,
  cleanBullets: true,
  standardizeQuotes: false,
  removeInvisible: true,
};

const HEADING = "\u0001";
const MARK = "\u0002";

export function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

export function countChars(text: string): number {
  return Array.from(text).length;
}

export function isAlreadyClean(input: string, output: string): boolean {
  return normalizeNewlines(input).trim() === output.trim();
}

export function cleanText(input: string, settings: CleanSettings, mode: OutputMode): string {
  if (!input) return "";
  if (!anyEnabled(settings)) return input;

  const code: string[] = [];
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

function anyEnabled(settings: CleanSettings): boolean {
  return (
    settings.removeMarkdown ||
    settings.cleanDashes ||
    settings.fixSpaces ||
    settings.fixBlankLines ||
    settings.cleanBullets ||
    settings.standardizeQuotes ||
    settings.removeInvisible
  );
}

function normalizeNewlines(text: string): string {
  return text.replace(/\r\n?/g, "\n");
}

function stripInvisible(text: string): string {
  return text
    .replace(/[\u200B\u200C\u200E\u200F\u2060\u2066-\u2069\uFEFF\u00AD]/g, "")
    .replace(/\u00A0/g, " ")
    .replace(/[\u2028\u2029]/g, "\n");
}

function extractFences(text: string, code: string[]): string {
  const lines = text.split("\n");
  const out: string[] = [];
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
    const body: string[] = [];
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

function extractInlineCode(text: string, code: string[]): string {
  return text.replace(/`([^`\n]+)`/g, (_match, inner: string) => stash(code, inner));
}

function stash(code: string[], value: string): string {
  const token = `\u0000C${code.length}\u0000`;
  code.push(value);
  return token;
}

function restoreCode(text: string, code: string[]): string {
  return text.replace(/\u0000C(\d+)\u0000/g, (_match, index: string) => code[Number(index)] ?? "");
}

function entityPattern(name: string): RegExp {
  return new RegExp("&" + name + ";", "gi");
}

function stripLightHtml(text: string): string {
  return text
    .replace(entityPattern("amp"), "&")
    .replace(entityPattern("nbsp"), " ")
    .replace(entityPattern("lt"), "<")
    .replace(entityPattern("gt"), ">")
    .replace(entityPattern("quot"), '"')
    .replace(/&#0*39;/gi, "'")
    .replace(entityPattern("apos"), "'")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/?(?:b|strong|em|i|u|p|div|span|ul|ol|li|h[1-6])\b[^>]*>/gi, "");
}

function stripMarkdownLines(text: string): string {
  return text
    .split("\n")
    .map((line) => {
      if (isThematicBreak(line) || isTableSeparator(line)) return "";
      let next = line.replace(/^(?:\s{0,3}>\s?)+/, "");
      if (/^\s{0,3}#{1,6}\s+/.test(next)) {
        const content = next.replace(/^\s{0,3}#{1,6}\s+/, "").replace(/\s+#+\s*$/, "");
        next = `${HEADING}${content}`;
      }
      const table = readableTableRow(next);
      if (table !== null) next = table;
      next = replaceImagesAndLinks(next);
      next = stripInlineEmphasis(next);
      return next;
    })
    .join("\n");
}

function isThematicBreak(line: string): boolean {
  return /^\s{0,3}(?:([-])\s*){3,}$/.test(line) || /^\s{0,3}(?:([*_])\s*){3,}$/.test(line);
}

function isTableSeparator(line: string): boolean {
  return /^\s*\|?\s*:?-{3,}:?\s*(?:\|\s*:?-{3,}:?\s*)+\|?\s*$/.test(line);
}

function readableTableRow(line: string): string | null {
  if (!/^\s*\|.+\|\s*$/.test(line)) return null;
  const cells = line
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((cell) => cell.trim())
    .filter(Boolean);
  return cells.join(" · ");
}

function replaceImagesAndLinks(line: string): string {
  let next = line.replace(
    /!\[([^\]]*)\]\(([^)\s]+(?:\([^)\s]*\)[^)\s]*)?)(?:\s+"[^"]*")?\)/g,
    (_match, alt: string, url: string) => joinLabelAndUrl(alt.trim(), url.trim()),
  );
  next = next.replace(
    /\[([^\]]+)\]\(([^)\s]+(?:\([^)\s]*\)[^)\s]*)?)(?:\s+"[^"]*")?\)/g,
    (_match, label: string, url: string) => joinLabelAndUrl(label.trim(), url.trim()),
  );
  next = next.replace(/<(https?:\/\/[^>\s]+)>/gi, "$1");
  next = next.replace(/<([A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,})>/gi, "$1");
  return next;
}

function joinLabelAndUrl(label: string, url: string): string {
  if (!label || label === url) return url;
  if (label.includes(url)) return label;
  return `${label} (${url})`;
}

function stripInlineEmphasis(line: string): string {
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

function normalizeBullets(text: string, mode: OutputMode): string {
  return text
    .split("\n")
    .map((line) => {
      if (line.startsWith(HEADING) || line.includes("\u0000C")) return line;
      const task = line.match(/^(\s*)(?:[-*+]|[•●◦▪‣⁃]|–)\s+\[([ xX])\]\s+(.*)$/);
      if (task) {
        const done = task[2].toLowerCase() === "x" ? " (done)" : "";
        return formatBullet(`${task[3]}${done}`, mode);
      }
      const ordered = line.match(/^\s*\d+[.)]\s+(.*)$/);
      if (ordered) return line.replace(/^\s*(\d+)[.)]\s+/, "$1. ");
      const bullet = line.match(/^(?:\s*)(?:[-*+]|[•●◦▪‣⁃]|–)\s+(.*)$/);
      if (bullet) return formatBullet(bullet[1], mode);
      return line;
    })
    .join("\n");
}

function formatBullet(body: string, mode: OutputMode): string {
  if (mode === "email") return `- ${body}`;
  if (mode === "social") return body;
  return `• ${body}`;
}

function cleanDashes(text: string, settings: CleanSettings): string {
  return text
    .split("\n")
    .map((line) => cleanDashLine(line, settings))
    .join("\n");
}

function cleanDashLine(line: string, settings: CleanSettings): string {
  if (line.startsWith(HEADING)) {
    return `${HEADING}${cleanDashLine(line.slice(1), settings)}`;
  }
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

  if (!settings.preserveLegitimateHyphens) {
    rebuilt = rebuilt.replace(/(\d)\s*-\s*(\d)/g, `$1${MARK}$2`);
  }

  if (!rebuilt.includes(MARK)) return next === line ? line : next.replace(/[ \t]+$/g, "");
  return tidyMarkedDash(rebuilt, settings.dashReplacement);
}

function neighbor(value: string, index: number, direction: -1 | 1): string {
  let cursor = index + direction;
  while (cursor >= 0 && cursor < value.length && value[cursor] === " ") {
    cursor += direction;
  }
  return cursor >= 0 && cursor < value.length ? value[cursor] : "";
}

function tidyMarkedDash(line: string, replacement: DashReplacement): string {
  const squeezed = line.replace(/[ \t]*\u0002[ \t]*/g, MARK);
  const token =
    replacement === "comma"
      ? ", "
      : replacement === "period"
        ? ". "
        : replacement === "hyphen"
          ? " - "
          : " ";
  const replaced = squeezed.replaceAll(MARK, token);
  const collapsed = replacement === "space" ? replaced.replace(/ {2,}/g, " ") : replaced;
  return collapsed.replace(/[ \t]+$/g, "");
}

function straightenQuotes(text: string): string {
  return text
    .replace(/[\u2018\u2019\u201A\u201B\u2032]/g, "'")
    .replace(/[\u201C\u201D\u201E\u201F\u2033]/g, '"');
}

function fixSpaces(text: string): string {
  return text
    .split("\n")
    .map((line) => {
      if (line.startsWith(HEADING)) {
        return `${HEADING}${fixSpaces(line.slice(1))}`;
      }
      return line.replace(/\t/g, " ").replace(/[ ]{2,}/g, " ").replace(/^[ ]+/, "").replace(/[ ]+$/, "");
    })
    .join("\n");
}

function collapseBlankLines(text: string, mode: OutputMode): string {
  const limit = mode === "social" ? 3 : 2;
  const pattern = limit === 3 ? /\n{4,}/g : /\n{3,}/g;
  return text.replace(/[ \t]+\n/g, "\n").replace(pattern, "\n".repeat(limit));
}

function applyMode(text: string, mode: OutputMode): string {
  const lines = text.split("\n");
  const out: string[] = [];
  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index];
    if (!line.startsWith(HEADING)) {
      out.push(line);
      continue;
    }
    const heading = line.slice(HEADING.length);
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

function trimEdges(text: string): string {
  return text.replace(/^\n+/, "").replace(/\n+$/, "").replace(/[ \t]+$/g, "");
}

function separatePlainBullets(text: string): string {
  const lines = text.split("\n");
  const out: string[] = [];
  for (let index = 0; index < lines.length; index += 1) {
    out.push(lines[index]);
    const next = lines[index + 1];
    if (lines[index].startsWith("• ") && next?.startsWith("• ")) out.push("");
  }
  return out.join("\n");
}

function tightenListGaps(text: string, mode: OutputMode): string {
  const isItem = (line: string) =>
    mode === "email" ? /^- \S/.test(line) || /^\d+\. \S/.test(line) : /^• \S/.test(line) || /^\d+\. \S/.test(line);
  const lines = text.split("\n");
  const out: string[] = [];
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
