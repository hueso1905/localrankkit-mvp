"use client";

import { useState } from "react";
import GeneratorForm from "@/components/form/GeneratorForm";
import ResultPanel from "@/components/output/ResultPanel";
import { generateLandingPage } from "@/lib/generateLandingPage";
import type { LandingPageResult, UserInput } from "@/lib/types";

export default function GeneratorPage() {
  const [result, setResult] = useState<LandingPageResult | null>(null);

  function handleGenerate(data: UserInput) {
    setResult(generateLandingPage(data));
  }

  return (
    <div className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6">
      <div className="mb-8 max-w-2xl">
        <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          Generiere deine SEO-Landingpage in Sekunden
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
          Trage die Eckdaten deines Business ein – LocalRankKit erstellt daraus
          SEO Title, Meta Description, Texte und eine Vorschau. Alles läuft
          lokal, ohne Speicherung.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,420px)_1fr] lg:gap-8">
        <div className="lg:sticky lg:top-6 lg:self-start">
          <GeneratorForm onGenerate={handleGenerate} />
        </div>
        <ResultPanel result={result} />
      </div>
    </div>
  );
}
