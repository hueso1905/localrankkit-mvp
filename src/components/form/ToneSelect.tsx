import type { Tone } from "@/lib/types";

type ToneOption = {
  value: Tone;
  label: string;
  description: string;
};

const TONE_OPTIONS: ToneOption[] = [
  { value: "professional", label: "Professionell", description: "Seriös & vertrauensvoll" },
  { value: "friendly", label: "Freundlich", description: "Nahbar & persönlich" },
  { value: "premium", label: "Premium", description: "Exklusiv & hochwertig" },
  { value: "direct", label: "Direkt", description: "Klar & auf den Punkt" },
];

type ToneSelectProps = {
  value: Tone | "";
  onChange: (value: Tone) => void;
  error?: string;
};

export default function ToneSelect({ value, onChange, error }: ToneSelectProps) {
  return (
    <div>
      <span className="block text-sm font-medium text-foreground">Tonalität</span>
      <p className="mt-0.5 text-xs text-muted">Bestimmt Wortwahl und Ansprache der Texte.</p>

      <div
        role="radiogroup"
        aria-label="Tonalität"
        aria-describedby={error ? "tone-error" : undefined}
        className="mt-2 grid grid-cols-2 gap-2"
      >
        {TONE_OPTIONS.map((option) => {
          const selected = value === option.value;
          return (
            <button
              key={option.value}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => onChange(option.value)}
              className={`rounded-lg border px-3 py-2.5 text-left transition-colors ${
                selected
                  ? "border-primary bg-primary-soft"
                  : "border-border bg-background hover:border-primary/40 hover:bg-primary-soft/40"
              }`}
            >
              <span
                className={`block text-sm font-medium ${
                  selected ? "text-primary" : "text-foreground"
                }`}
              >
                {option.label}
              </span>
              <span className="mt-0.5 block text-xs text-muted">
                {option.description}
              </span>
            </button>
          );
        })}
      </div>

      {error ? (
        <p id="tone-error" className="mt-1.5 text-sm text-red-600" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
