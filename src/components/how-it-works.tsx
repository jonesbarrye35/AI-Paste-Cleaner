import { ClipboardPaste, Copy, Sparkles } from "lucide-react";

const steps = [
  {
    title: "Paste the draft",
    body: "From ChatGPT, Claude, Gemini, or any place the asterisks and heading marks came along.",
    icon: ClipboardPaste,
  },
  {
    title: "Choose a format",
    body: "Plain text, an email, a social caption, or a document. The words stay the same.",
    icon: Sparkles,
  },
  {
    title: "Copy or download",
    body: "Put the result in a message, a post, a doc, or a plain .txt file.",
    icon: Copy,
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="mx-auto w-full max-w-6xl px-4 py-16">
      <h2 className="max-w-2xl text-3xl font-semibold tracking-tight text-balance">Paste it. Clean it. Use it.</h2>
      <ol className="mt-8 grid gap-4 md:grid-cols-3">
        {steps.map((step, index) => (
          <li key={step.title} className="rounded-card border border-border bg-card p-4">
            <div className="flex size-11 items-center justify-center rounded-control bg-bg-elev text-cyan">
              <step.icon className="size-5" aria-hidden="true" />
            </div>
            <h3 className="mt-4 text-lg font-semibold">
              <span className="text-muted tabular-nums">{index + 1}. </span>
              {step.title}
            </h3>
            <p className="mt-2 text-sm text-pretty leading-relaxed text-muted">{step.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
