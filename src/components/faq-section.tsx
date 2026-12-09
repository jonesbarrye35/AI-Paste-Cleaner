import { ChevronDown } from "lucide-react";
import { faqs } from "@/lib/faq";

export function FaqSection() {
  return (
    <section id="faq" className="mx-auto w-full max-w-3xl px-4 py-16">
      <h2 className="text-3xl font-semibold tracking-tight text-balance">Frequently asked questions</h2>
      <div className="mt-8 divide-y divide-border border-y border-border">
        {faqs.map((item) => (
          <details key={item.question} className="group">
            <summary className="flex min-h-11 cursor-pointer items-center justify-between gap-4 py-3 text-left text-base font-medium">
              {item.question}
              <ChevronDown className="chevron size-4 shrink-0 text-muted" aria-hidden="true" />
            </summary>
            <p className="pb-4 text-sm text-pretty leading-relaxed text-muted">{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}