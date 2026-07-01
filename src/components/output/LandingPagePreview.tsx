import type { LandingPageResult } from "@/lib/types";

type LandingPagePreviewProps = {
  result: LandingPageResult;
};

const FAQ_PREVIEW_COUNT = 3;

export default function LandingPagePreview({ result }: LandingPagePreviewProps) {
  const faqPreview = result.faq.slice(0, FAQ_PREVIEW_COUNT);

  return (
    <section className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-7">
      <h3 className="text-sm font-semibold uppercase tracking-wide text-muted">
        Landingpage-Vorschau
      </h3>

      <div className="mt-4 overflow-hidden rounded-xl border border-border shadow-sm">
        <div className="flex items-center gap-2 border-b border-border bg-slate-100 px-4 py-2.5">
          <span className="flex gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-red-300" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-300" />
          </span>
          <span className="ml-2 truncate rounded-md bg-white px-2.5 py-1 text-xs text-muted">
            {result.previewUrl}
          </span>
        </div>

        <div className="space-y-10 bg-white px-5 py-8 sm:px-8">
          <section className="space-y-4 rounded-xl bg-gradient-to-br from-primary-soft via-white to-accent-soft p-6 text-center sm:p-8">
            <h1 className="break-words text-2xl font-bold leading-tight text-slate-900 sm:text-3xl">
              {result.h1}
            </h1>
            <p className="mx-auto max-w-2xl break-words text-sm leading-relaxed text-slate-600">
              {result.heroText}
            </p>
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_20px_-6px_rgba(37,99,235,0.5)]">
                Jetzt anfragen
              </span>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-lg font-semibold text-slate-900">Unsere Leistungen</h2>
            <div className="grid gap-4 sm:grid-cols-3">
              {result.services.map((service, index) => (
                <article
                  key={service.title}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-4"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-soft text-sm font-semibold text-primary">
                    {index + 1}
                  </span>
                  <h3 className="mt-3 break-words font-medium text-slate-900">
                    {service.title}
                  </h3>
                  <p className="mt-1.5 break-words text-sm leading-relaxed text-slate-600">
                    {service.description}
                  </p>
                </article>
              ))}
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-slate-900">Häufige Fragen</h2>
            <div className="divide-y divide-slate-200 rounded-xl border border-slate-200">
              {faqPreview.map((item) => (
                <details key={item.question} className="p-4" open>
                  <summary className="cursor-default text-sm font-medium text-slate-900">
                    {item.question}
                  </summary>
                  <p className="mt-2 break-words text-sm leading-relaxed text-slate-600">
                    {item.answer}
                  </p>
                </details>
              ))}
            </div>
          </section>
        </div>
      </div>
    </section>
  );
}
