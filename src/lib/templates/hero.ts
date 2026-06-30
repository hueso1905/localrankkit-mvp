import type { UserInput } from "../types";
import { getToneStyle } from "./tone";

export function generateH1(input: UserInput): string {
  const primary = input.services[0];
  const style = getToneStyle(input.tone);

  const patterns: Record<UserInput["tone"], string> = {
    professional: `${primary} in ${input.city} – ${style.qualityWord} für ${input.targetAudience}`,
    friendly: `${primary} in ${input.city}? Genau richtig für ${input.targetAudience}`,
    premium: `${primary} in ${input.city} – ${style.qualityWord} für anspruchsvolle ${input.targetAudience}`,
    direct: `${primary} in ${input.city} für ${input.targetAudience}`,
  };

  return patterns[input.tone];
}

export function generateHeroText(input: UserInput): string {
  const style = getToneStyle(input.tone);
  const [s1, s2, s3] = input.services;

  const sentences: Record<UserInput["tone"], string[]> = {
    professional: [
      `${input.businessName} ist ${style.your} Partner für ${input.industry.toLowerCase()} in ${input.city}.`,
      `${style.benefitIntro} ${s1}, ${s2} und ${s3} – abgestimmt auf ${input.targetAudience}.`,
      `${style.trustLine}. ${style.cta}.`,
    ],
    friendly: [
      `Suchst du ${input.industry.toLowerCase()} in ${input.city}? Dann bist du bei ${input.businessName} richtig.`,
      `${style.benefitIntro} ${s1}, ${s2} und ${s3} – perfekt für ${input.targetAudience}.`,
      `${style.trustLine}. ${style.cta}!`,
    ],
    premium: [
      `${input.businessName} steht für ${style.qualityWord}e ${input.industry.toLowerCase()} in ${input.city}.`,
      `${style.benefitIntro} ${s1}, ${s2} und ${s3} – maßgeschneidert für ${input.targetAudience}.`,
      `${style.trustLine}. ${style.cta}.`,
    ],
    direct: [
      `${input.businessName}: ${input.industry} in ${input.city}.`,
      `${s1}, ${s2}, ${s3} – für ${input.targetAudience}.`,
      `${style.trustLine}. ${style.cta}.`,
    ],
  };

  return sentences[input.tone].join(" ");
}
