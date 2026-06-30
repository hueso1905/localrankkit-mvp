export default function Header() {
  return (
    <header className="border-b border-border bg-card">
      <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-5 sm:px-6">
        <span className="text-xl font-semibold tracking-tight text-foreground">
          LocalRankKit
        </span>
        <p className="text-sm text-muted">
          Kostenloses Demo-Tool für SEO &amp; Webdesign
        </p>
      </div>
    </header>
  );
}
