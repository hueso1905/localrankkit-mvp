export default function Header() {
  return (
    <header className="border-b border-border bg-card/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-5 sm:px-6">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent text-sm font-bold text-white">
            LR
          </span>
          <div>
            <span className="block text-lg font-semibold tracking-tight text-foreground">
              LocalRankKit
            </span>
            <p className="text-sm text-muted">
              Kostenloses Demo-Tool für SEO &amp; Webdesign
            </p>
          </div>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary-soft px-3 py-1 text-xs font-medium text-primary">
          <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
          MVP Demo · SEO Generator
        </span>
      </div>
    </header>
  );
}
