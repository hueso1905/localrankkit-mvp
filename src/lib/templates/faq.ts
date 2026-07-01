import type { FaqItem, UserInput } from "../types";
import { getToneStyle } from "./tone";

function clean(value: string): string {
  return value.replace(/\s+/g, " ").trim().replace(/[\s,.!?;:]+$/g, "");
}

export function generateFaq(input: UserInput): FaqItem[] {
  const style = getToneStyle(input.tone);
  const business = clean(input.businessName);
  const industry = clean(input.industry);
  const city = clean(input.city);
  const audience = clean(input.targetAudience);
  const [s1, s2, s3] = input.services.map((service) => clean(service));
  const serviceList = `${s1}, ${s2} und ${s3}`;
  const isDuTone = input.tone === "friendly";
  const requestLine = isDuTone
    ? "Du schreibst uns kurz dein Anliegen und wir melden uns mit einem passenden Vorschlag."
    : "Sie senden uns kurz Ihr Anliegen und wir melden uns mit einem passenden Vorschlag.";
  const offerLine = isDuTone
    ? "Du bekommst vorab eine transparente Einschätzung zum Aufwand."
    : "Sie erhalten vorab eine transparente Einschätzung zum Aufwand.";

  return [
    {
      question: `Welche Leistungen bietet ${business} in ${city} an?`,
      answer: `${business} bietet ${serviceList} an. Die Leistungen sind auf ${audience} in ${city} ausgerichtet.`,
    },
    {
      question: `Für wen sind die Leistungen besonders geeignet?`,
      answer: `${s1}, ${s2} und ${s3} sind ${style.audienceLead} ${audience}, die bei ${industry} Wert auf ${style.qualitySignal} legen.`,
    },
    {
      question: `Wie läuft eine Anfrage bei ${business} ab?`,
      answer: `${requestLine} Danach planen wir die nächsten Schritte ${style.processSignal}.`,
    },
    {
      question: `Was kostet ${s2} in der Regel?`,
      answer: `${style.priceLine} ${offerLine}`,
    },
    {
      question: `Bietet ihr Termine vor Ort in ${city} an?`,
      answer: `${style.localLine} ${style.cta}.`,
    },
    {
      question: `Wie kurzfristig sind Termine möglich?`,
      answer: `${style.timelineLine} Gemeinsam finden wir einen Termin, der für ${audience} passt.`,
    },
  ];
}
