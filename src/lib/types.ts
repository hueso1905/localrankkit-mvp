export type Tone = "professional" | "friendly" | "premium" | "direct";

export type UserInput = {
  businessName: string;
  industry: string;
  city: string;
  targetAudience: string;
  services: [string, string, string];
  tone: Tone;
};

export type ServiceSection = {
  title: string;
  description: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type LandingPageResult = {
  seoTitle: string;
  metaDescription: string;
  h1: string;
  heroText: string;
  services: ServiceSection[];
  faq: FaqItem[];
  previewUrl: string;
};

export type ValidationError = {
  field: keyof UserInput | "services.0" | "services.1" | "services.2";
  message: string;
};

export type ValidationResult =
  | { success: true; data: UserInput }
  | { success: false; errors: ValidationError[] };
