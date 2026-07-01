type GoogleSnippetPreviewProps = {
  previewUrl: string;
  seoTitle: string;
  metaDescription: string;
};

export default function GoogleSnippetPreview({
  previewUrl,
  seoTitle,
  metaDescription,
}: GoogleSnippetPreviewProps) {
  return (
    <div className="rounded-lg border border-border bg-background p-4">
      <p className="mb-3 text-xs font-medium uppercase tracking-wide text-muted">
        Google-Snippet-Vorschau
      </p>

      <div className="rounded-lg border border-border bg-white p-4">
        <p
          className="truncate text-sm text-[#202124]"
          title={previewUrl}
        >
          {previewUrl}
        </p>
        <p
          className="mt-1 line-clamp-1 text-xl leading-snug text-[#1a0dab]"
          title={seoTitle}
        >
          {seoTitle}
        </p>
        <p
          className="mt-1 line-clamp-2 text-sm leading-relaxed text-[#4d5156]"
          title={metaDescription}
        >
          {metaDescription}
        </p>
      </div>
    </div>
  );
}
