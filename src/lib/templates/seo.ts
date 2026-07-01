import type { UserInput } from "../types";
import { getToneStyle } from "./tone";

const SEO_TITLE_MAX = 60;
const META_DESCRIPTION_MAX = 155;

function clean(value: string): string {
  return value.replace(/\s+/g, " ").trim().replace(/[\s,.!?;:]+$/g, "");
}

function truncateAtWord(text: string, max: number): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(" ");
  const base = lastSpace > max * 0.6 ? cut.slice(0, lastSpace) : cut;
  return `${base.trim()}…`;
}

export function generateSeoTitle(input: UserInput): string {
  const primary = clean(input.services[0]);
  const city = clean(input.city);
  const business = clean(input.businessName);

  const patterns: Record<UserInput["tone"], string> = {
    professional: `${primary} in ${city} | ${business}`,
    friendly: `${primary} in ${city} - ${business}`,
    premium: `${primary} in ${city} | ${business}`,
    direct: `${primary} in ${city} - ${business}`,
  };

  return truncateAtWord(patterns[input.tone], SEO_TITLE_MAX);
}

export function generateMetaDescription(input: UserInput): string {
  const style = getToneStyle(input.tone);
  const business = clean(input.businessName);
  const city = clean(input.city);
  const audience = clean(input.targetAudience);
  const primary = clean(input.services[0]);
  const secondary = clean(input.services[1]);

  const descriptions: Record<UserInput["tone"], string> = {
    professional: `${business} in ${city}: ${primary} und ${secondary} für ${audience}. ${style.qualitySignal}. ${style.cta}.`,
    friendly: `${business} in ${city}: ${primary} und ${secondary} für ${audience}. ${style.processSignal}. ${style.cta}.`,
    premium: `${business} in ${city}: ${primary} und ${secondary} für ${audience}. ${style.qualitySignal}. ${style.cta}.`,
    direct: `${business} in ${city}: ${primary} und ${secondary} für ${audience}. ${style.processSignal}. ${style.cta}.`,
  };

  return truncateAtWord(descriptions[input.tone], META_DESCRIPTION_MAX);
}
