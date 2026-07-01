import type { LandingPageResult } from "@/lib/types";
import CopyButton from "./CopyButton";
import GoogleSnippetPreview from "./GoogleSnippetPreview";
import LandingPagePreview from "./LandingPagePreview";
import OutputBlock from "./OutputBlock";

type ResultPanelProps = {
  result: LandingPageResult | null;
};

function formatFaqItem(question: string, answer: string): string {
  return `F: ${question}\nA: ${answer}`;
}

function formatAllFaq(result: LandingPageResult): string {
  return result.faq
    .map((item) => formatFaqItem(item.question, item.answer))
    .join("\n\n");
}

function formatFullBrief(result: LandingPageResult): string {
  const services = result.services
    .map(
      (service, index) =>
        `### Leistung ${index + 1}: ${service.title}\n${service.description}`,
    )
    .join("\n\n");

  const faq = result.faq
    .map(
      (item, index) =>
        `### FAQ ${index + 1}\n**Frage:** ${item.question}\n\n**Antwort:** ${item.answer}`,
    )
    .join("\n\n");

  return [
    "# LocalRankKit Landingpage-Brief",
    "",
    "## SEO Title",
    result.seoTitle,
    "",
    "## Meta Description",
    result.metaDescription,
    "",
    "## H1",
    result.h1,
    "",
    "## Hero-Text",
    result.heroText,
    "",
    "## Leistungen",
    services,
    "",
    "## FAQ",
    faq,
  ].join("\n");
}

function SearchIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      className="h-6 w-6"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M21 21l-4.35-4.35M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z"
      />
    </svg>
  );
}

function EmptyState() {
  return (
    <section className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-card px-6 py-16 text-center shadow-sm">
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-soft text-primary">
        <SearchIcon />
      </span>
      <h2 className="mt-4 text-lg font-semibold text-foreground">
        Noch keine Vorschau
      </h2>
      <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">
        Fülle das Formular aus und klicke auf „Landingpage generieren“. Hier
        erscheinen Snippet-Vorschau, SEO-Texte, Leistungen, FAQ und eine
        Mini-Landingpage.
      </p>
    </section>
  );
}

export default function ResultPanel({ result }: ResultPanelProps) {
  if (!result) {
    return <EmptyState />;
  }

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-7">
        <h2 className="text-lg font-semibold text-foreground">Google-Snippet</h2>
        <p className="mt-1 text-sm text-muted">
          So könnte deine Seite in den Suchergebnissen erscheinen.
        </p>
        <div className="mt-4">
          <GoogleSnippetPreview
            previewUrl={result.previewUrl}
            seoTitle={result.seoTitle}
            metaDescription={result.metaDescription}
          />
        </div>
      </section>

      <section className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-7">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-muted">
            SEO-Texte
          </h3>
          <CopyButton
            text={formatFullBrief(result)}
            label="Kompletten Brief kopieren"
          />
        </div>
        <div className="mt-4 space-y-3">
          <OutputBlock label="SEO Title" text={result.seoTitle} />
          <OutputBlock label="Meta Description" text={result.metaDescription} />
          <OutputBlock label="H1" text={result.h1} />
          <OutputBlock label="Hero-Text" text={result.heroText} />
        </div>
      </section>

      <section className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-7">
        <h3 className="text-sm font-semibold uppercase tracking-wide text-muted">
          Leistungen
        </h3>
        <div className="mt-4 space-y-3">
          {result.services.map((service) => (
            <OutputBlock
              key={service.title}
              label={service.title}
              text={service.description}
              copyText={`${service.title}\n\n${service.description}`}
              copyLabel="Leistung kopieren"
            />
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-7">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-muted">
            FAQ
          </h3>
          <CopyButton text={formatAllFaq(result)} label="Alle FAQ kopieren" />
        </div>
        <div className="mt-4 space-y-3">
          {result.faq.map((item) => (
            <OutputBlock
              key={item.question}
              label={item.question}
              text={item.answer}
              copyText={formatFaqItem(item.question, item.answer)}
              copyLabel="FAQ kopieren"
            />
          ))}
        </div>
      </section>

      <LandingPagePreview result={result} />
    </div>
  );
}
