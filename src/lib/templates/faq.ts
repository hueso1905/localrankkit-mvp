import type { FaqItem, UserInput } from "../types";
import { getToneStyle } from "./tone";

export function generateFaq(input: UserInput): FaqItem[] {
  const style = getToneStyle(input.tone);
  const [s1, s2, s3] = input.services;

  return [
    {
      question: `Wo finde ich ${input.businessName} in ${input.city}?`,
      answer: `${input.businessName} ist in ${input.city} für ${input.targetAudience} erreichbar. ${style.cta} – wir helfen ${style.yourAcc} gerne weiter.`,
    },
    {
      question: `Welche Leistungen bietet ${input.businessName} an?`,
      answer: `Unser Angebot umfasst ${s1}, ${s2} und ${s3}. Alle Leistungen richten sich an ${input.targetAudience} in ${input.city}.`,
    },
    {
      question: `Für wen eignet sich ${s1}?`,
      answer: `${s1} ist ideal für ${input.targetAudience}, die ${style.qualityWord}e ${input.industry.toLowerCase()} in ${input.city} suchen.`,
    },
    {
      question: `Was kostet ${s2} bei ${input.businessName}?`,
      answer: `Die Kosten für ${s2} hängen von ${style.your.toLowerCase()} individuellen Anforderungen ab. Kontaktieren Sie uns für ein unverbindliches Angebot.`,
    },
    {
      question: `Wie schnell bekomme ich einen Termin in ${input.city}?`,
      answer: `Wir bemühen uns um kurze Wartezeiten. ${style.cta} – Termine vergeben wir so schnell wie möglich.`,
    },
    {
      question: `Warum ${input.businessName} für ${input.industry.toLowerCase()} wählen?`,
      answer: `${style.trustLine}. ${input.businessName} verbindet ${s1}, ${s2} und ${s3} mit persönlicher Betreuung für ${input.targetAudience}.`,
    },
  ];
}
