import { Hash, Mail, Minus, RemoveFormatting, ShieldCheck, Space } from "lucide-react";

const features = [
  {
    title: "Markdown",
    body: "Asterisks, heading marks, and code fences come off. Links and sentences stay.",
    icon: RemoveFormatting,
  },
  {
    title: "Long dashes",
    body: "Turn an AI-style dash into a comma, a period, a hyphen, or a space. Word hyphens can stay.",
    icon: Minus,
  },
  {
    title: "Spacing",
    body: "Extra spaces and stacks of blank lines come back to normal paragraphs.",
    icon: Space,
  },
  {
    title: "Email",
    body: "Shorter paragraphs and simple lists, ready to paste into a message.",
    icon: Mail,
  },
  {
    title: "Captions",
    body: "Line breaks, emojis, and real hashtags stay. Heading marks do not.",
    icon: Hash,
  },
  {
    title: "On your device",
    body: "Cleaning runs in this browser. Closing the page clears the draft.",
    icon: ShieldCheck,
  },
];

export function Features() {
  return (
    <section id="features" className="bg-bg-elev">
      <div className="mx-auto w-full max-w-6xl px-4 py-16">
        <h2 className="text-3xl font-semibold tracking-tight text-balance">What gets cleaned</h2>
        <p className="mt-3 max-w-2xl text-pretty text-muted">
          The message stays. These are the leftovers the cleaner is built to handle.
        </p>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <li key={feature.title} className="rounded-card border border-border bg-card p-4">
              <feature.icon className="size-5 text-cyan" aria-hidden="true" />
              <h3 className="mt-4 text-lg font-semibold">{feature.title}</h3>
              <p className="mt-2 text-sm text-pretty leading-relaxed text-muted">{feature.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
