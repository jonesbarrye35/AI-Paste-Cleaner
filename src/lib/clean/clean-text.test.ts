import assert from "node:assert/strict";
import test from "node:test";
import {
  cleanText,
  countChars,
  countWords,
  defaultSettings,
  isAlreadyClean,
  type CleanSettings,
  type OutputMode,
} from "./clean-text.ts";

const sample = `### Welcome to Our Business!

We're excited to share our latest update.

**Here's what you need to know:**

- Premium quality products
- Fast shipping
- Excellent customer service

— We're here to help!`;

const samplePlain = `Welcome to Our Business!

We're excited to share our latest update.

Here's what you need to know:

• Premium quality products

• Fast shipping

• Excellent customer service

We're here to help!`;

function clean(input: string, patch: Partial<CleanSettings> = {}, mode: OutputMode = "plain") {
  return cleanText(input, { ...defaultSettings, ...patch }, mode);
}

test("sample plain text matches the expected cleanup", () => {
  assert.equal(clean(sample), samplePlain);
});

test("output modes format the same sample differently", () => {
  const email = clean(sample, {}, "email");
  const social = clean(sample, {}, "social");
  const document = clean(sample, {}, "document");
  const plain = clean(sample, {}, "plain");
  assert.notEqual(email, plain);
  assert.notEqual(social, plain);
  assert.notEqual(document, plain);
  assert.notEqual(email, social);
  assert.notEqual(email, document);
  assert.notEqual(social, document);
  assert.match(email, /^- Premium quality products\n- Fast shipping/m);
  assert.match(social, /^Premium quality products\nFast shipping/m);
  assert.match(document, /^• Premium quality products\n• Fast shipping/m);
  assert.doesNotMatch(email, /[#*]{2,}|—/);
  assert.equal(email.includes("We're here to help!"), true);
});

test("keeps hyphenated words, negatives, ranges, urls, emails, hashtags, emoji, and apostrophes", () => {
  const input = [
    "The well-known update is live at https://example.com/my-page.",
    "Email first-last@example.com about -5 degrees and the 10-20 range in 1990–2003.",
    "#LaunchDay 🚀 we’re ready — really.",
    "She said “hello” and it's fine.",
  ].join("\n\n");
  const output = clean(input);
  assert.match(output, /well-known/);
  assert.match(output, /https:\/\/example\.com\/my-page/);
  assert.match(output, /first-last@example\.com/);
  assert.match(output, /-5/);
  assert.match(output, /10-20/);
  assert.match(output, /1990–2003/);
  assert.match(output, /#LaunchDay/);
  assert.match(output, /🚀/);
  assert.match(output, /we’re/);
  assert.match(output, /“hello”/);
  assert.match(output, /really/);
  assert.doesNotMatch(output, /—/);
});

test("standardizes curly quotes only when enabled", () => {
  const input = "She said “hello” and we’re ready.";
  assert.match(clean(input, { standardizeQuotes: true }), /"hello"/);
  assert.match(clean(input, { standardizeQuotes: true }), /we're/);
  assert.match(clean(input), /“hello”/);
});

test("dash replacements and the range safeguard", () => {
  const input = "Quality — speed in 1990–2003 and a 4-5 split.";
  assert.equal(clean(input, { dashReplacement: "comma" }), "Quality, speed in 1990–2003 and a 4-5 split.");
  assert.equal(clean(input, { dashReplacement: "period" }), "Quality. speed in 1990–2003 and a 4-5 split.");
  assert.equal(clean(input, { dashReplacement: "hyphen" }), "Quality - speed in 1990–2003 and a 4-5 split.");
  assert.equal(clean(input, { dashReplacement: "space" }), "Quality speed in 1990–2003 and a 4-5 split.");
  assert.equal(
    clean(input, { dashReplacement: "comma", preserveLegitimateHyphens: false }),
    "Quality, speed in 1990, 2003 and a 4, 5 split.",
  );
});

test("preserves link text and urls, image alt text, and code contents", () => {
  const input = [
    "Read [the docs](https://example.com/docs) and ![diagram](https://example.com/diagram.png).",
    "```",
    "const value = 1;",
    "keep **this**",
    "```",
    "Use `keep_underscores` inline.",
  ].join("\n");
  const output = clean(input);
  assert.match(output, /the docs \(https:\/\/example\.com\/docs\)/);
  assert.match(output, /diagram \(https:\/\/example\.com\/diagram\.png\)/);
  assert.match(output, /const value = 1;/);
  assert.match(output, /keep \*\*this\*\*/);
  assert.match(output, /keep_underscores/);
  assert.doesNotMatch(output, /```/);
});

test("individual toggles leave that cleanup undone", () => {
  const input = "**Bold** idea — really.\n\n\n- One\n- Two";
  assert.match(clean(input, { removeMarkdown: false }), /\*\*Bold\*\*/);
  assert.match(clean(input, { cleanDashes: false }), /—/);
  assert.match(clean(input, { cleanBullets: false }), /^- One/m);
  assert.match(clean(input, { fixBlankLines: false }), /\n{3,}/);
  const spaced = clean("A    B\tC", { fixSpaces: false });
  assert.match(spaced, /A    B/);
  assert.equal(clean("Hello\u200B there", { removeInvisible: false }).includes("\u200B"), true);
});

test("empty, already clean, paragraphs, and long text", () => {
  assert.equal(clean("   \n"), "");
  assert.equal(clean("Hello world."), "Hello world.");
  assert.equal(isAlreadyClean("Hello world.\n", "Hello world."), true);
  assert.equal(isAlreadyClean(sample, samplePlain), false);
  const paragraphs = "First paragraph.\n\nSecond paragraph.";
  assert.equal(clean(paragraphs), paragraphs);
  const long = `${"# Title\n\n**Bold** line — done.\n\n- Item\n".repeat(400)}https://example.com/path`;
  const output = clean(long);
  assert.equal(output.includes("https://example.com/path"), true);
  assert.equal(output.includes("**"), false);
  assert.ok(countWords(output) > 1000);
  assert.ok(countChars(output) > countWords(output));
});

test("document mode keeps a heading break when the source had none", () => {
  const input = "### Overview\nDetails stay here.";
  assert.equal(clean(input, {}, "document"), "Overview\n\nDetails stay here.");
  assert.equal(clean(input, {}, "social"), "Overview\nDetails stay here.");
});

test("keeps product words, prices, and punctuation while removing formatting", () => {
  const amp = "&" + "amp;";
  const lt = "&" + "lt;";
  const gt = "&" + "gt;";
  const quot = "&" + "quot;";
  const apos = "&" + "apos;";
  const nbsp = "&" + "nbsp;";
  const input = [
    "### Aurora Bottle — 24 oz",
    "",
    "**Price:** $24.00 (was ~~$32.00~~)",
    "",
    "We're shipping the *well-known* bottle.",
    "",
    "- Matte navy finish",
    "- Leak-proof lid",
    "",
    "Email orders@example.com or visit https://example.com/products/aurora-bottle.",
    "SKU-2401 works from -5°C. Code SAVE50. 100% recycled.",
    `Tom ${amp} Jerry said it&#39;s ready.`,
    `Range check: 10 ${lt} 20 and 30 ${gt} 15.`,
    `She said ${quot}hello${quot} and it${apos}s fine.`,
    `Size:${nbsp}24 oz<br>Ships tomorrow.`,
    "<b>Included</b> lid and <strong>cap</strong>.",
    "a * b * c = result",
    "5 * 6 = 30",
  ].join("\n");
  const required = [
    "Aurora Bottle",
    "24 oz",
    "$24.00",
    "$32.00",
    "well-known",
    "Matte navy finish",
    "Leak-proof lid",
    "orders@example.com",
    "https://example.com/products/aurora-bottle",
    "SKU-2401",
    "-5°C",
    "SAVE50",
    "100%",
    "Tom & Jerry",
    "it's ready",
    "10 < 20",
    "30 > 15",
    '"hello"',
    "it's fine",
    "Size: 24 oz",
    "Ships tomorrow.",
    "Included lid and cap.",
    "a * b * c = result",
    "5 * 6 = 30",
  ];
  for (const mode of ["plain", "email", "social", "document"] as const) {
    const output = clean(input, {}, mode);
    for (const phrase of required) {
      assert.equal(output.includes(phrase), true, `${mode} dropped ${phrase}\n${output}`);
    }
    assert.equal(output.includes("###"), false, mode);
    assert.equal(output.includes("**"), false, mode);
    assert.equal(output.includes("~~"), false, mode);
    assert.equal(output.includes(amp), false, mode);
    assert.equal(output.includes(lt), false, mode);
    assert.equal(output.includes(gt), false, mode);
    assert.equal(output.includes(quot), false, mode);
    assert.equal(output.includes(apos), false, mode);
    assert.equal(output.includes(nbsp), false, mode);
    assert.equal(output.includes("&#39;"), false, mode);
    assert.equal(output.includes("<b>"), false, mode);
    assert.equal(output.includes("<br"), false, mode);
  }
});

test("each toggle and the full combination keep the sentence", () => {
  const input = "### Title\n\n**Bold** idea — really.\n\n\n- One\n- Two\n\n“Hi” we’re\u200B here.";
  const off = {
    removeMarkdown: false,
    cleanDashes: false,
    fixSpaces: false,
    fixBlankLines: false,
    cleanBullets: false,
    standardizeQuotes: false,
    removeInvisible: false,
  };
  assert.equal(clean(input, off), input);
  assert.match(clean(input, { ...off, removeMarkdown: true }), /^Title/);
  assert.match(clean(input, { ...off, cleanDashes: true }), /idea, really/);
  assert.match(clean(input, { ...off, fixBlankLines: true }), /really\.\n\n- One/);
  assert.match(clean(input, { ...off, cleanBullets: true }), /• One/);
  assert.match(clean(input, { ...off, standardizeQuotes: true }), /"Hi"/);
  assert.equal(clean(input, { ...off, removeInvisible: true }).includes("\u200B"), false);
  const all = clean(input, { ...defaultSettings, standardizeQuotes: true });
  assert.match(all, /Bold idea, really/);
  assert.match(all, /• One/);
  assert.match(all, /"Hi" we're here/);
  assert.equal(all.includes("Title"), true);
  assert.equal(all.includes("\u200B"), false);
});

test("counters count the text that is actually present", () => {
  assert.equal(countChars(""), 0);
  assert.equal(countWords(""), 0);
  assert.equal(countChars("Hello"), 5);
  assert.equal(countWords("Hello"), 1);
  assert.equal(countChars("Hello 🚀"), 7);
  assert.equal(countWords("  Hello   world \n next "), 3);
  assert.equal(countChars(sample), Array.from(sample).length);
  assert.equal(countWords(sample), sample.trim().split(/\s+/).length);
  assert.equal(countChars(samplePlain), Array.from(samplePlain).length);
  assert.equal(countWords(samplePlain), samplePlain.trim().split(/\s+/).length);
});

