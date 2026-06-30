import type { LandingPageResult, UserInput } from "./types";
import {
  generateFaq,
  generateH1,
  generateHeroText,
  generateMetaDescription,
  generateSeoTitle,
  generateServiceSections,
} from "./templates";

function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40);
}

function buildPreviewUrl(input: UserInput): string {
  const domain = slugify(input.businessName) || "beispiel";
  const path = slugify(input.services[0]) || "leistungen";
  return `www.${domain}.de/${path}-${slugify(input.city)}`;
}

export function generateLandingPage(input: UserInput): LandingPageResult {
  return {
    seoTitle: generateSeoTitle(input),
    metaDescription: generateMetaDescription(input),
    h1: generateH1(input),
    heroText: generateHeroText(input),
    services: generateServiceSections(input),
    faq: generateFaq(input),
    previewUrl: buildPreviewUrl(input),
  };
}
