import type { Tone, UserInput, ValidationError, ValidationResult } from "./types";

const TONES: Tone[] = ["professional", "friendly", "premium", "direct"];

const LIMITS = {
  businessName: 80,
  industry: 60,
  city: 60,
  targetAudience: 100,
  service: 80,
} as const;

function isTone(value: unknown): value is Tone {
  return typeof value === "string" && TONES.includes(value as Tone);
}

function trim(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function pushIfEmpty(
  errors: ValidationError[],
  field: ValidationError["field"],
  value: string,
  label: string,
): void {
  if (!value) {
    errors.push({ field, message: `${label} ist erforderlich.` });
  }
}

function pushIfTooLong(
  errors: ValidationError[],
  field: ValidationError["field"],
  value: string,
  label: string,
  max: number,
): void {
  if (value.length > max) {
    errors.push({
      field,
      message: `${label} darf maximal ${max} Zeichen lang sein.`,
    });
  }
}

export function validateUserInput(raw: unknown): ValidationResult {
  const errors: ValidationError[] = [];
  const input = raw as Partial<UserInput>;

  const businessName = trim(input.businessName);
  const industry = trim(input.industry);
  const city = trim(input.city);
  const targetAudience = trim(input.targetAudience);
  const tone = input.tone;

  pushIfEmpty(errors, "businessName", businessName, "Business-Name");
  pushIfTooLong(errors, "businessName", businessName, "Business-Name", LIMITS.businessName);

  pushIfEmpty(errors, "industry", industry, "Branche");
  pushIfTooLong(errors, "industry", industry, "Branche", LIMITS.industry);

  pushIfEmpty(errors, "city", city, "Stadt");
  pushIfTooLong(errors, "city", city, "Stadt", LIMITS.city);

  pushIfEmpty(errors, "targetAudience", targetAudience, "Zielgruppe");
  pushIfTooLong(
    errors,
    "targetAudience",
    targetAudience,
    "Zielgruppe",
    LIMITS.targetAudience,
  );

  if (!isTone(tone)) {
    errors.push({ field: "tone", message: "Bitte wählen Sie eine Tonalität." });
  }

  const servicesRaw = input.services;
  const services: [string, string, string] = ["", "", ""];

  if (!Array.isArray(servicesRaw) || servicesRaw.length !== 3) {
    errors.push({
      field: "services.0",
      message: "Bitte geben Sie genau drei Leistungen an.",
    });
  } else {
    for (let i = 0; i < 3; i++) {
      const service = trim(servicesRaw[i]);
      const field = `services.${i}` as ValidationError["field"];
      const label = `Leistung ${i + 1}`;

      pushIfEmpty(errors, field, service, label);
      pushIfTooLong(errors, field, service, label, LIMITS.service);
      services[i] = service;
    }
  }

  if (errors.length > 0) {
    return { success: false, errors };
  }

  return {
    success: true,
    data: {
      businessName,
      industry,
      city,
      targetAudience,
      services,
      tone: tone as Tone,
    },
  };
}
