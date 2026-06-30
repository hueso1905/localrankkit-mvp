import type { ServiceSection, UserInput } from "../types";
import { getToneStyle } from "./tone";

function describeService(
  input: UserInput,
  service: string,
  index: number,
): string {
  const style = getToneStyle(input.tone);

  const intros = [
    `${style.weOffer} ${service} in ${input.city} – speziell für ${input.targetAudience}.`,
    `Mit ${service} unterstützen wir ${input.targetAudience} in ${input.city} – ${style.qualityWord} und zuverlässig.`,
    `${service} bei ${input.businessName}: ${style.trustLine.toLowerCase()}.`,
  ];

  return intros[index % intros.length];
}

export function generateServiceSections(input: UserInput): ServiceSection[] {
  return input.services.map((title, index) => ({
    title,
    description: describeService(input, title, index),
  }));
}
