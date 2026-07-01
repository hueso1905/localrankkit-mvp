import type { UserInput } from "../types";
import { getToneStyle } from "./tone";

const H1_MAX = 72;

function clean(value: string): string {
  return value.replace(/\s+/g, " ").trim().replace(/[\s,.!?;:]+$/g, "");
}

function serviceList(input: UserInput): string {
  const [s1, s2, s3] = input.services.map((service) => clean(service));
  return `${s1}, ${s2} und ${s3}`;
}

function truncateAtWord(text: string, max: number): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(" ");
  const base = lastSpace > max * 0.6 ? cut.slice(0, lastSpace) : cut;
  return `${base.trim()}…`;
}

export function generateH1(input: UserInput): string {
  const primary = clean(input.services[0]);
  const city = clean(input.city);
  const audience = clean(input.targetAudience);

  const patterns: Record<UserInput["tone"], string> = {
    professional: `${primary} in ${city} für ${audience}`,
    friendly: `${primary} in ${city} für ${audience}`,
    premium: `${primary} in ${city} - hochwertige Betreuung für ${audience}`,
    direct: `${primary} in ${city} - klar und unkompliziert`,
  };

  return truncateAtWord(patterns[input.tone], H1_MAX);
}

export function generateHeroText(input: UserInput): string {
  const style = getToneStyle(input.tone);
  const business = clean(input.businessName);
  const industry = clean(input.industry);
  const city = clean(input.city);
  const audience = clean(input.targetAudience);
  const services = serviceList(input);

  const sentences: Record<UserInput["tone"], string[]> = {
    professional: [
      `${business} begleitet ${audience} als ${industry} in ${city}.`,
      `${style.serviceLead} ${services}.`,
      `Unsere Arbeit ist ${style.qualitySignal} und erfolgt ${style.processSignal}. ${style.cta}.`,
    ],
    friendly: [
      `${business} ist dein Ansprechpartner für ${industry} in ${city}.`,
      `${style.serviceLead} ${services} - ${style.audienceLead} ${audience}.`,
      `Wir arbeiten ${style.qualitySignal} und beraten ${style.processSignal}. ${style.cta}.`,
    ],
    premium: [
      `${business} steht in ${city} für ${industry} ${style.qualitySignal}.`,
      `${style.serviceLead} ${services} - ${style.audienceLead} ${audience}.`,
      `Wir arbeiten ${style.processSignal}. ${style.cta}.`,
    ],
    direct: [
      `${business} bietet ${industry} in ${city}.`,
      `${style.serviceLead} ${services} - ${style.audienceLead} ${audience}.`,
      `${style.qualitySignal}. ${style.cta}.`,
    ],
  };

  return sentences[input.tone].join(" ");
}
