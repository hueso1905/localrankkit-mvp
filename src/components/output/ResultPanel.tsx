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

function EmptyState() {
  return (
    <section className="rounded-xl border border-dashed border-border bg-card p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-foreground">Ergebnis</h2>
      <p className="mt-3 text-sm leading-relaxed text-muted">
        Fülle das Formular aus und klicke auf „Landingpage generieren“. Hier
        erscheinen Snippet-Vorschau, SEO-Texte, Leistungen, FAQ und eine
        Landingpage-Preview.
      </p>
    </section>
  );
}

export default function ResultPanel({ result }: ResultPanelProps) {
  if (!result) {
    return <EmptyState />;
  }

  return (
    <section className="space-y-6 rounded-xl border border-border bg-card p-6 shadow-sm">
      <div>
        <h2 className="text-lg font-semibold text-foreground">Ergebnis</h2>
        <p className="mt-1 text-sm text-muted">
          Generierte SEO-Texte auf Basis deiner Eingaben.
        </p>
      </div>

      <GoogleSnippetPreview
        previewUrl={result.previewUrl}
        seoTitle={result.seoTitle}
        metaDescription={result.metaDescription}
      />

      <div className="space-y-4">
        <OutputBlock label="SEO Title" text={result.seoTitle} />
        <OutputBlock label="Meta Description" text={result.metaDescription} />
        <OutputBlock label="H1" text={result.h1} />
        <OutputBlock label="Hero-Text" text={result.heroText} />
      </div>

      <div className="space-y-4">
        <h3 className="text-sm font-semibold text-foreground">Leistungen</h3>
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

      <div className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-sm font-semibold text-foreground">FAQ</h3>
          <CopyButton text={formatAllFaq(result)} label="Alle FAQ kopieren" />
        </div>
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

      <LandingPagePreview result={result} />
    </section>
  );
}
