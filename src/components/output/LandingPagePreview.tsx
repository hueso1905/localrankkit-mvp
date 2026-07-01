import type { LandingPageResult } from "@/lib/types";

type LandingPagePreviewProps = {
  result: LandingPageResult;
};

const FAQ_PREVIEW_COUNT = 3;

export default function LandingPagePreview({ result }: LandingPagePreviewProps) {
  const faqPreview = result.faq.slice(0, FAQ_PREVIEW_COUNT);

  return (
    <div className="rounded-lg border border-border bg-background p-4">
      <p className="mb-3 text-xs font-medium uppercase tracking-wide text-muted">
        Landingpage-Vorschau
      </p>

      <div className="overflow-hidden rounded-lg border border-border bg-white shadow-sm">
        <div className="border-b border-border bg-slate-50 px-4 py-2">
          <p className="truncate text-xs text-muted">{result.previewUrl}</p>
        </div>

        <div className="space-y-8 px-4 py-6 sm:px-6">
          <section className="space-y-4 text-center">
            <h1 className="text-2xl font-bold leading-tight text-slate-900 sm:text-3xl">
              {result.h1}
            </h1>
            <p className="mx-auto max-w-2xl text-sm leading-relaxed text-slate-600">
              {result.heroText}
            </p>
            <div>
              <span className="inline-block rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-white">
                Jetzt anfragen
              </span>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-lg font-semibold text-slate-900">Unsere Leistungen</h2>
            <div className="grid gap-4 sm:grid-cols-3">
              {result.services.map((service) => (
                <article
                  key={service.title}
                  className="rounded-lg border border-border bg-slate-50 p-4"
                >
                  <h3 className="font-medium text-slate-900">{service.title}</h3>
                  <p className="mt-2 line-clamp-4 text-sm leading-relaxed text-slate-600">
                    {service.description}
                  </p>
                </article>
              ))}
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-slate-900">Häufige Fragen</h2>
            <div className="space-y-3">
              {faqPreview.map((item) => (
                <details
                  key={item.question}
                  className="rounded-lg border border-border bg-slate-50 p-3"
                  open
                >
                  <summary className="cursor-default text-sm font-medium text-slate-900">
                    {item.question}
                  </summary>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.answer}
                  </p>
                </details>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
