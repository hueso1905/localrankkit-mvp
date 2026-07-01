"use client";

import { useState } from "react";
import type { Tone, UserInput, ValidationError } from "@/lib/types";
import { validateUserInput } from "@/lib/validation";
import FormField from "./FormField";
import ServiceFields from "./ServiceFields";
import ToneSelect from "./ToneSelect";

type GeneratorFormProps = {
  onGenerate: (data: UserInput) => void;
};

type FieldErrors = Partial<Record<ValidationError["field"], string>>;

const emptyServices: [string, string, string] = ["", "", ""];

function mapErrors(errors: ValidationError[]): FieldErrors {
  return Object.fromEntries(errors.map((error) => [error.field, error.message]));
}

export default function GeneratorForm({ onGenerate }: GeneratorFormProps) {
  const [businessName, setBusinessName] = useState("");
  const [industry, setIndustry] = useState("");
  const [city, setCity] = useState("");
  const [targetAudience, setTargetAudience] = useState("");
  const [services, setServices] = useState<[string, string, string]>(emptyServices);
  const [tone, setTone] = useState<Tone | "">("");
  const [errors, setErrors] = useState<FieldErrors>({});

  function handleServiceChange(index: 0 | 1 | 2, value: string) {
    setServices((current) => {
      const next: [string, string, string] = [...current];
      next[index] = value;
      return next;
    });
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const result = validateUserInput({
      businessName,
      industry,
      city,
      targetAudience,
      services,
      tone,
    });

    if (!result.success) {
      setErrors(mapErrors(result.errors));
      return;
    }

    setErrors({});
    onGenerate(result.data);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-7"
      noValidate
    >
      <div className="space-y-1.5">
        <span className="inline-flex items-center rounded-full bg-primary-soft px-2.5 py-1 text-xs font-medium text-primary">
          Business-Daten
        </span>
        <h2 className="text-lg font-semibold text-foreground">
          Erzähl uns von deinem Business
        </h2>
        <p className="text-sm text-muted">
          Die Generierung läuft komplett lokal – ohne Speicherung, ohne Login.
        </p>
      </div>

      <div className="space-y-4">
        <FormField
          id="business-name"
          label="Business-Name"
          value={businessName}
          placeholder="z. B. Müller Sanitär"
          error={errors.businessName}
          onChange={setBusinessName}
        />

        <FormField
          id="industry"
          label="Branche"
          value={industry}
          placeholder="z. B. Sanitärbetrieb"
          hint="Bestimmt Wortwahl und Kontext der Texte."
          error={errors.industry}
          onChange={setIndustry}
        />

        <FormField
          id="city"
          label="Stadt"
          value={city}
          placeholder="z. B. München"
          hint="Wichtig für lokale SEO-Signale."
          error={errors.city}
          onChange={setCity}
        />

        <FormField
          id="target-audience"
          label="Zielgruppe"
          value={targetAudience}
          placeholder="z. B. Hausbesitzer und Vermieter"
          hint="Für wen ist das Angebot gedacht?"
          error={errors.targetAudience}
          onChange={setTargetAudience}
        />
      </div>

      <div className="h-px bg-border" />

      <ServiceFields
        values={services}
        errors={{
          "services.0": errors["services.0"],
          "services.1": errors["services.1"],
          "services.2": errors["services.2"],
        }}
        onChange={handleServiceChange}
      />

      <div className="h-px bg-border" />

      <ToneSelect value={tone} onChange={setTone} error={errors.tone} />

      <button
        type="submit"
        className="group flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-primary to-accent px-4 py-3 text-sm font-semibold text-white shadow-[0_8px_20px_-4px_rgba(37,99,235,0.45)] transition-all hover:shadow-[0_10px_25px_-3px_rgba(37,99,235,0.55)] active:scale-[0.99]"
      >
        Landingpage generieren
        <span
          aria-hidden="true"
          className="transition-transform group-hover:translate-x-0.5"
        >
          →
        </span>
      </button>
    </form>
  );
}
