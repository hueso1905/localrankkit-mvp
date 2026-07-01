import type { ServiceSection, UserInput } from "../types";
import { getToneStyle } from "./tone";

function clean(value: string): string {
  return value.replace(/\s+/g, " ").trim().replace(/[\s,.!?;:]+$/g, "");
}

function describeService(
  input: UserInput,
  service: string,
  index: number,
): string {
  const style = getToneStyle(input.tone);
  const city = clean(input.city);
  const audience = clean(input.targetAudience);
  const business = clean(input.businessName);
  const serviceName = clean(service);

  const intros = [
    `${serviceName} in ${city} - ${style.audienceLead} ${audience}.`,
    `${serviceName} bei ${business}: ${style.qualitySignal} und ${style.processSignal}.`,
    `${serviceName} in ${city}: persönlich abgestimmt auf ${audience}.`,
  ];

  return intros[index % intros.length];
}

export function generateServiceSections(input: UserInput): ServiceSection[] {
  return input.services.map((title, index) => ({
    title,
    description: describeService(input, title, index),
  }));
}
