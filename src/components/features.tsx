import { Hash, Mail, Minus, RemoveFormatting, ShieldCheck, Space } from "lucide-react";

const features = [
  {
    title: "Markdown Removal",
    body: "Remove unwanted asterisks, heading markers, and formatting symbols.",
    icon: RemoveFormatting,
  },
  {
    title: "Smart Dash Cleanup",
    body: "Replace unnecessary long dashes without damaging legitimate punctuation.",
    icon: Minus,
  },
  {
    title: "Spacing Correction",
    body: "Fix excessive spaces, blank lines, and strange formatting.",
    icon: Space,
  },
  {
    title: "Email-Ready Text",
    body: "Prepare clean content for professional communication.",
    icon: Mail,
  },
  {
    title: "Social Media Ready",
    body: "Make captions easier to read and publish.",
    icon: Hash,
  },
  {
    title: "Privacy First",
    body: "Process text directly in your browser without uploading content.",
    icon: ShieldCheck,
  },
];

export function Features() {
  return (
    <section id="features" className="bg-bg-elev">
      <div className="mx-auto w-full max-w-6xl px-4 py-16">
        <h2 className="text-3xl font-semibold tracking-tight text-balance">Cleanup that stays out of the way</h2>
        <p className="mt-3 max-w-2xl text-pretty text-muted">
          Remove Markdown from text, tidy AI-style dashes, and fix spacing. Nothing here rewrites your message.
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
