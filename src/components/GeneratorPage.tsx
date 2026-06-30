"use client";

function PlaceholderCard({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <section className="rounded-xl border border-border bg-card p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-foreground">{title}</h2>
      <p className="mt-3 text-sm leading-relaxed text-muted">{description}</p>
    </section>
  );
}

export default function GeneratorPage() {
  return (
    <div className="mx-auto grid w-full max-w-6xl flex-1 gap-6 px-4 py-8 sm:px-6 lg:grid-cols-2 lg:gap-8">
      <PlaceholderCard
        title="Business-Daten eingeben"
        description="Hier erscheint später das Formular für Business-Name, Branche, Stadt, Zielgruppe, Leistungen und Tonalität."
      />
      <PlaceholderCard
        title="SEO-Vorschau erscheint hier"
        description="Nach der Generierung siehst du hier SEO Title, Meta Description, Snippet-Vorschau und Landingpage-Preview."
      />
    </div>
  );
}
