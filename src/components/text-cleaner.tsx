import { ChevronDown, Copy, Download, Sparkles, Trash2 } from "lucide-react";
import { useState, type KeyboardEvent } from "react";
import { Button } from "@/components/ui/button";
import { copyToClipboard, downloadTextFile } from "@/lib/clipboard";
import {
  cleanText,
  countChars,
  countWords,
  defaultSettings,
  isAlreadyClean,
  type CleanSettings,
  type DashReplacement,
  type OutputMode,
} from "@/lib/clean/clean-text";
import { sampleText } from "@/lib/sample-text";

const modes: { id: OutputMode; label: string; description: string }[] = [
  {
    id: "plain",
    label: "Plain Text",
    description: "Remove Markdown and styling while keeping readable paragraphs and lists.",
  },
  {
    id: "email",
    label: "Email Ready",
    description: "Use clean paragraph spacing, readable headings, and simple email lists.",
  },
  {
    id: "social",
    label: "Social Media Caption",
    description: "Keep emojis, hashtags, and intentional line breaks for a caption.",
  },
  {
    id: "document",
    label: "Document Ready",
    description: "Keep headings, paragraphs, and lists without raw Markdown syntax.",
  },
];

const dashOptions: { id: DashReplacement; label: string }[] = [
  { id: "comma", label: "Comma" },
  { id: "period", label: "Period" },
  { id: "hyphen", label: "Regular hyphen" },
  { id: "space", label: "Space" },
];

type BooleanSetting = {
  [K in keyof CleanSettings]: CleanSettings[K] extends boolean ? K : never;
}[keyof CleanSettings];

const toggles: { key: BooleanSetting; label: string }[] = [
  { key: "removeMarkdown", label: "Remove Markdown formatting" },
  { key: "cleanDashes", label: "Clean AI-style dashes" },
  { key: "fixSpaces", label: "Fix extra spaces" },
  { key: "fixBlankLines", label: "Fix excessive blank lines" },
  { key: "cleanBullets", label: "Clean bullet formatting" },
  { key: "standardizeQuotes", label: "Standardize quotation marks" },
  { key: "removeInvisible", label: "Remove invisible characters" },
];

type Notice = { tone: "success" | "info"; text: string } | null;

export function TextCleaner() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [mode, setMode] = useState<OutputMode>("plain");
  const [settings, setSettings] = useState<CleanSettings>(defaultSettings);
  const [notice, setNotice] = useState<Notice>(null);
  const [copied, setCopied] = useState(false);

  const modeDescription = modes.find((item) => item.id === mode)?.description ?? "";
  const hasOutput = output.length > 0;

  function onCleanShortcut(event: KeyboardEvent<HTMLElement>) {
    if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) {
      event.preventDefault();
      runClean();
    }
  }

  function updateSetting<K extends keyof CleanSettings>(key: K, value: CleanSettings[K]) {
    setSettings((current) => ({ ...current, [key]: value }));
  }

  function runClean() {
    if (!input.trim()) {
      setOutput("");
      setNotice({ tone: "info", text: "Paste some text first and we'll clean it up for you." });
      return;
    }
    const result = cleanText(input, settings, mode);
    setOutput(result);
    setCopied(false);
    if (isAlreadyClean(input, result)) {
      setNotice({ tone: "success", text: "Your text is already looking clean!" });
      return;
    }
    setNotice({ tone: "success", text: "Done. Your text is ready to copy." });
  }

  async function copyOutput() {
    if (!hasOutput) return;
    const ok = await copyToClipboard(output);
    if (!ok) {
      setNotice({
        tone: "info",
        text: "Couldn't copy automatically. Select the cleaned text and copy it manually.",
      });
      return;
    }
    setCopied(true);
    setNotice({ tone: "success", text: "Copied to your clipboard." });
    window.setTimeout(() => setCopied(false), 2000);
  }

  function downloadOutput() {
    if (!hasOutput) return;
    downloadTextFile(output, "ai-paste-cleaner.txt");
    setNotice({ tone: "success", text: "Download started." });
  }

  return (
    <section id="cleaner" className="mx-auto w-full max-w-6xl px-4 pb-16" onKeyDown={onCleanShortcut}>
      <div className="panel-shadow rounded-card border border-border bg-card p-4">
        <div className="flex flex-col gap-4">
          <div>
            <p id="mode-label" className="text-sm font-medium">
              How do you want to use your text?
            </p>
            <div role="radiogroup" aria-labelledby="mode-label" className="mt-3 grid grid-cols-2 gap-2 lg:grid-cols-4">
              {modes.map((item) => {
                const selected = mode === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => setMode(item.id)}
                    className={
                      selected
                        ? "press min-h-11 rounded-full border border-cyan bg-bg-elev px-3 py-2 text-center text-sm leading-tight font-medium text-fg"
                        : "press min-h-11 rounded-full border border-border bg-bg px-3 py-2 text-center text-sm leading-tight text-muted hover:text-fg"
                    }
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
            <p className="mt-3 text-sm text-pretty text-muted">{modeDescription}</p>
          </div>

          <details className="rounded-control border border-border bg-bg-elev">
            <summary className="flex min-h-11 cursor-pointer items-center justify-between gap-3 px-4 text-sm font-medium">
              Customize Cleanup
              <ChevronDown className="chevron size-4 text-muted" aria-hidden="true" />
            </summary>
            <div className="grid gap-1 border-t border-border px-4 py-3 sm:grid-cols-2">
              {toggles.map((toggle) => (
                <label key={toggle.key} className="flex min-h-11 items-center gap-3 text-sm">
                  <input
                    type="checkbox"
                    className="size-4 accent-primary"
                    checked={Boolean(settings[toggle.key])}
                    onChange={(event) => updateSetting(toggle.key, event.target.checked)}
                  />
                  {toggle.label}
                </label>
              ))}
              <fieldset disabled={!settings.cleanDashes} className="mt-2 grid gap-3 sm:col-span-2 disabled:opacity-50">
                <legend className="text-sm font-medium">Replace AI-style dashes with</legend>
                <div className="flex flex-wrap gap-2">
                  {dashOptions.map((option) => (
                    <label
                      key={option.id}
                      className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border px-3 text-sm"
                    >
                      <input
                        type="radio"
                        name="dash-replacement"
                        className="accent-primary"
                        checked={settings.dashReplacement === option.id}
                        onChange={() => updateSetting("dashReplacement", option.id)}
                      />
                      {option.label}
                    </label>
                  ))}
                </div>
                <label className="flex min-h-11 items-center gap-3 text-sm">
                  <input
                    type="checkbox"
                    className="size-4 accent-primary"
                    checked={settings.preserveLegitimateHyphens}
                    onChange={(event) => updateSetting("preserveLegitimateHyphens", event.target.checked)}
                  />
                  Leave hyphens and number ranges unchanged
                </label>
              </fieldset>
            </div>
          </details>

          <div className="grid min-w-0 gap-4 lg:grid-cols-2">
            <div className="flex min-w-0 flex-col gap-3">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
                <h2 className="text-lg font-semibold">Paste Your Messy Text</h2>
                <CountLine text={input} />
              </div>
              <label htmlFor="messy-text" className="sr-only">
                Paste your messy text
              </label>
              <textarea
                id="messy-text"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Paste your ChatGPT, Claude, Gemini, or other AI-generated text here..."
                className="min-h-64 w-full resize-y rounded-control border border-border bg-bg px-4 py-3 text-base leading-relaxed text-fg placeholder:text-muted"
                spellCheck
              />
              <div className="flex flex-wrap gap-2">
                <Button variant="secondary" onClick={() => { setInput(sampleText); setNotice(null); }}>
                  Sample text
                </Button>
                <Button
                  variant="ghost"
                  onClick={() => {
                    setInput("");
                    setNotice(null);
                  }}
                >
                  <Trash2 className="size-4" aria-hidden="true" />
                  Clear
                </Button>
              </div>
              <Button size="lg" className="w-full" onClick={runClean}>
                <Sparkles className="size-4" aria-hidden="true" />
                Clean My Text
              </Button>
              <p className="text-xs text-muted">Shortcut: Ctrl or Command + Enter</p>
            </div>

            <div className="flex min-w-0 flex-col gap-3">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
                <h2 className="text-lg font-semibold">Your Clean Text</h2>
                <CountLine text={output} />
              </div>
              <label htmlFor="clean-text" className="sr-only">
                Your clean text
              </label>
              <textarea
                id="clean-text"
                readOnly
                value={output}
                placeholder="Your cleaned text will appear here..."
                className="min-h-64 w-full resize-y rounded-control border border-border bg-bg px-4 py-3 text-base leading-relaxed text-fg placeholder:text-muted"
              />
              <div className="flex flex-wrap gap-2">
                <Button variant="secondary" onClick={copyOutput} disabled={!hasOutput}>
                  <Copy className="size-4" aria-hidden="true" />
                  {copied ? "Copied" : "Copy Clean Text"}
                </Button>
                <Button variant="secondary" onClick={downloadOutput} disabled={!hasOutput}>
                  <Download className="size-4" aria-hidden="true" />
                  Download as .txt
                </Button>
                <Button
                  variant="ghost"
                  onClick={() => {
                    setOutput("");
                    setCopied(false);
                  }}
                  disabled={!hasOutput}
                >
                  <Trash2 className="size-4" aria-hidden="true" />
                  Clear Output
                </Button>
              </div>
            </div>
          </div>

          <p role="status" aria-live="polite" className={notice?.tone === "success" ? "min-h-6 text-sm text-success" : "min-h-6 text-sm text-muted"}>
            {notice?.text ?? ""}
          </p>
        </div>
      </div>
    </section>
  );
}

function CountLine({ text }: { text: string }) {
  return (
    <p className="text-xs text-muted tabular-nums">
      {countChars(text)} characters
      <span aria-hidden="true"> · </span>
      {countWords(text)} words
    </p>
  );
}
