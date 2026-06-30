"use client";

import { useState } from "react";
import GeneratorForm from "@/components/form/GeneratorForm";
import { generateLandingPage } from "@/lib/generateLandingPage";
import type { LandingPageResult, UserInput } from "@/lib/types";

function ResultItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <h3 className="text-sm font-medium text-foreground">{label}</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-muted">{value}</p>
    </div>
  );
}

function ResultPanel({ result }: { result: LandingPageResult }) {
  return (
    <section className="space-y-5 rounded-xl border border-border bg-card p-6 shadow-sm">
      <div>
        <h2 className="text-lg font-semibold text-foreground">Ergebnis</h2>
        <p className="mt-1 text-sm text-muted">
          Generierte SEO-Texte auf Basis deiner Eingaben.
        </p>
      </div>

      <ResultItem label="SEO Title" value={result.seoTitle} />
      <ResultItem label="Meta Description" value={result.metaDescription} />
      <ResultItem label="H1" value={result.h1} />
    </section>
  );
}

function EmptyResult() {
  return (
    <section className="rounded-xl border border-dashed border-border bg-card p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-foreground">SEO-Vorschau</h2>
      <p className="mt-3 text-sm leading-relaxed text-muted">
        Fülle das Formular aus und klicke auf „Landingpage generieren“. Hier
        erscheinen dann SEO Title, Meta Description und H1.
      </p>
    </section>
  );
}

export default function GeneratorPage() {
  const [result, setResult] = useState<LandingPageResult | null>(null);

  function handleGenerate(data: UserInput) {
    setResult(generateLandingPage(data));
  }

  return (
    <div className="mx-auto grid w-full max-w-6xl flex-1 gap-6 px-4 py-8 sm:px-6 lg:grid-cols-2 lg:gap-8">
      <GeneratorForm onGenerate={handleGenerate} />
      {result ? <ResultPanel result={result} /> : <EmptyResult />}
    </div>
  );
}
