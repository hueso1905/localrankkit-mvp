import type { UserInput } from "../types";
import { getToneStyle } from "./tone";

const SEO_TITLE_MAX = 60;
const META_DESCRIPTION_MAX = 155;

function truncate(text: string, max: number): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(" ");
  const base = lastSpace > max * 0.6 ? cut.slice(0, lastSpace) : cut;
  return `${base.trim()}…`;
}

export function generateSeoTitle(input: UserInput): string {
  const primary = input.services[0];

  const patterns: Record<UserInput["tone"], string> = {
    professional: `${primary} in ${input.city} | ${input.businessName}`,
    friendly: `${input.businessName} – ${primary} in ${input.city}`,
    premium: `${input.businessName} | ${primary} in ${input.city}`,
    direct: `${primary} ${input.city} – ${input.businessName}`,
  };

  return truncate(patterns[input.tone], SEO_TITLE_MAX);
}

export function generateMetaDescription(input: UserInput): string {
  const style = getToneStyle(input.tone);
  const servicesList = input.services.slice(0, 2).join(", ");

  const text = `${input.businessName} in ${input.city}: ${style.weOffer} ${servicesList} für ${input.targetAudience}. ${style.trustLine}. ${style.cta}.`;

  return truncate(text, META_DESCRIPTION_MAX);
}
