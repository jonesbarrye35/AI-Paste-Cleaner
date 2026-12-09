const before = `### Launch notes

**Shipping** is live — really.

- Same-day cutoff
- Free returns`;

const after = `Launch notes

Shipping is live, really.

• Same-day cutoff

• Free returns`;

export function BeforeAfter() {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-16" aria-labelledby="example-heading">
      <h2 id="example-heading" className="text-3xl font-semibold tracking-tight text-balance">
        A real before and after
      </h2>
      <p className="mt-3 max-w-2xl text-pretty text-muted">
        This is the actual Plain Text result. The heading mark, the bold marks, and the long dash are gone. The
        sentences are not.
      </p>
      <div className="mt-8 grid gap-4 lg:grid-cols-2">
        <figure className="rounded-card border border-border bg-card p-4">
          <figcaption className="text-sm font-semibold">Before</figcaption>
          <pre className="mt-3 overflow-x-auto font-sans text-sm leading-relaxed whitespace-pre-wrap text-muted">
            {before}
          </pre>
        </figure>
        <figure className="rounded-card border border-border bg-card p-4">
          <figcaption className="text-sm font-semibold">After, Plain Text</figcaption>
          <pre className="mt-3 overflow-x-auto font-sans text-sm leading-relaxed whitespace-pre-wrap text-fg">
            {after}
          </pre>
        </figure>
      </div>
    </section>
  );
}
