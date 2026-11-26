export function AdPlaceholder() {
  return (
    <aside aria-label="Advertisement placeholder" className="mx-auto w-full max-w-6xl px-4 pb-16">
      <div className="rounded-card border border-dashed border-border bg-bg-elev px-4 py-8 text-center">
        <p className="text-xs font-medium tracking-wide text-muted uppercase">Advertisement</p>
        <p className="mx-auto mt-2 max-w-lg text-sm text-pretty text-muted">
          Reserved for a future ad placement. No advertising network is connected, and nothing here interrupts the
          cleaner.
        </p>
      </div>
    </aside>
  );
}
