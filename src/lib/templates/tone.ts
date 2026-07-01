import type { Tone } from "../types";

export type ToneStyle = {
  greeting: string;
  qualitySignal: string;
  processSignal: string;
  serviceLead: string;
  audienceLead: string;
  priceLine: string;
  localLine: string;
  timelineLine: string;
  cta: string;
};

const styles: Record<Tone, ToneStyle> = {
  professional: {
    greeting: "Sie",
    qualitySignal: "fachlich fundiert und verlässlich",
    processSignal: "mit klaren Abläufen und persönlicher Betreuung",
    serviceLead: "Unsere Leistungen umfassen",
    audienceLead: "ideal für",
    priceLine: "Die Kosten richten sich nach Umfang und Anforderungen.",
    localLine: "Termine vor Ort in der Region sind möglich.",
    timelineLine: "Kurzfristige Termine sind je nach Auslastung verfügbar.",
    cta: "Jetzt Termin vereinbaren",
  },
  friendly: {
    greeting: "du",
    qualitySignal: "nahbar, verständlich und zuverlässig",
    processSignal: "mit direkter Kommunikation und kurzen Wegen",
    serviceLead: "Bei uns bekommst du",
    audienceLead: "passt besonders gut zu",
    priceLine: "Die Kosten hängen vom Aufwand und deinen Wünschen ab.",
    localLine: "Wir sind auch direkt in der Region für dich da.",
    timelineLine: "Freie Termine gibt es oft auch kurzfristig.",
    cta: "Schreib uns – wir melden uns schnell",
  },
  premium: {
    greeting: "Sie",
    qualitySignal: "mit hohem Qualitätsanspruch und Liebe zum Detail",
    processSignal: "mit persönlicher Begleitung und diskreter Umsetzung",
    serviceLead: "Wir verbinden",
    audienceLead: "konzipiert für",
    priceLine: "Die Investition richtet sich nach Anspruch und Leistungsumfang.",
    localLine: "Vor-Ort-Termine in der Region bieten wir nach Absprache an.",
    timelineLine: "Terminfenster werden individuell und planbar abgestimmt.",
    cta: "Exklusive Beratung anfragen",
  },
  direct: {
    greeting: "Sie",
    qualitySignal: "klar, effizient und lösungsorientiert",
    processSignal: "ohne Umwege und mit transparenten Schritten",
    serviceLead: "Wir liefern",
    audienceLead: "geeignet für",
    priceLine: "Der Preis richtet sich nach Aufgabe und Aufwand.",
    localLine: "Einsätze in der Region sind fest eingeplant.",
    timelineLine: "Schnelle Terminvergabe nach Verfügbarkeit.",
    cta: "Termin buchen",
  },
};

export function getToneStyle(tone: Tone): ToneStyle {
  return styles[tone];
}
