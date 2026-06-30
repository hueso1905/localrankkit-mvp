"use client";

import { useState } from "react";
import type { Tone, UserInput, ValidationError } from "@/lib/types";
import { validateUserInput } from "@/lib/validation";
import FormField from "./FormField";
import ServiceFields from "./ServiceFields";

type GeneratorFormProps = {
  onGenerate: (data: UserInput) => void;
};

type FieldErrors = Partial<Record<ValidationError["field"], string>>;

const TONE_OPTIONS: { value: Tone; label: string }[] = [
  { value: "professional", label: "Professionell" },
  { value: "friendly", label: "Freundlich" },
  { value: "premium", label: "Premium" },
  { value: "direct", label: "Direkt" },
];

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
      className="space-y-5 rounded-xl border border-border bg-card p-6 shadow-sm"
      noValidate
    >
      <div>
        <h2 className="text-lg font-semibold text-foreground">Business-Daten</h2>
        <p className="mt-1 text-sm text-muted">
          Fülle die Felder aus und generiere deine SEO-Landingpage-Struktur.
        </p>
      </div>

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
        error={errors.industry}
        onChange={setIndustry}
      />

      <FormField
        id="city"
        label="Stadt"
        value={city}
        placeholder="z. B. München"
        error={errors.city}
        onChange={setCity}
      />

      <FormField
        id="target-audience"
        label="Zielgruppe"
        value={targetAudience}
        placeholder="z. B. Hausbesitzer und Vermieter"
        error={errors.targetAudience}
        onChange={setTargetAudience}
      />

      <ServiceFields
        values={services}
        errors={{
          "services.0": errors["services.0"],
          "services.1": errors["services.1"],
          "services.2": errors["services.2"],
        }}
        onChange={handleServiceChange}
      />

      <div>
        <label htmlFor="tone" className="block text-sm font-medium text-foreground">
          Tonalität
        </label>
        <select
          id="tone"
          name="tone"
          value={tone}
          onChange={(event) => setTone(event.target.value as Tone | "")}
          aria-invalid={errors.tone ? true : undefined}
          aria-describedby={errors.tone ? "tone-error" : undefined}
          className={`mt-1.5 w-full rounded-lg border bg-card px-3 py-2 text-sm text-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20 ${
            errors.tone ? "border-red-500" : "border-border"
          }`}
        >
          <option value="">Bitte wählen …</option>
          {TONE_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        {errors.tone ? (
          <p id="tone-error" className="mt-1.5 text-sm text-red-600" role="alert">
            {errors.tone}
          </p>
        ) : null}
      </div>

      <button
        type="submit"
        className="w-full rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-primary-hover"
      >
        Landingpage generieren
      </button>
    </form>
  );
}
