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
    <div className="mx-auto grid w-full max-w-6xl flex-1 gap-6 px-4 py-8 sm:px-6 lg:grid-cols-2 lg:gap-8">
      <GeneratorForm onGenerate={handleGenerate} />
      <ResultPanel result={result} />
    </div>
  );
}
