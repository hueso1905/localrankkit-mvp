import type { Tone } from "../types";

export type ToneStyle = {
  you: "Sie" | "du";
  your: "Ihre" | "deine";
  yourAcc: "Ihnen" | "dir";
  weOffer: string;
  trustLine: string;
  qualityWord: string;
  cta: string;
  benefitIntro: string;
};

const styles: Record<Tone, ToneStyle> = {
  professional: {
    you: "Sie",
    your: "Ihre",
    yourAcc: "Ihnen",
    weOffer: "Wir bieten",
    trustLine: "Verlässliche Qualität und persönliche Beratung",
    qualityWord: "professionell",
    cta: "Jetzt Termin vereinbaren",
    benefitIntro: "Profitieren Sie von",
  },
  friendly: {
    you: "du",
    your: "deine",
    yourAcc: "dir",
    weOffer: "Bei uns bekommst du",
    trustLine: "Persönlich, nahbar und ohne Umwege",
    qualityWord: "herzlich",
    cta: "Schreib uns – wir melden uns schnell",
    benefitIntro: "Du bekommst",
  },
  premium: {
    you: "Sie",
    your: "Ihre",
    yourAcc: "Ihnen",
    weOffer: "Wir verbinden für Sie",
    trustLine: "Exzellenz, Diskretion und höchste Standards",
    qualityWord: "exklusiv",
    cta: "Exklusive Beratung anfragen",
    benefitIntro: "Erleben Sie",
  },
  direct: {
    you: "Sie",
    your: "Ihre",
    yourAcc: "Ihnen",
    weOffer: "Wir liefern",
    trustLine: "Klare Leistungen, faire Preise, schnelle Termine",
    qualityWord: "effizient",
    cta: "Termin buchen",
    benefitIntro: "Sie erhalten",
  },
};

export function getToneStyle(tone: Tone): ToneStyle {
  return styles[tone];
}
