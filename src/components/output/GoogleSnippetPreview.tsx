type GoogleSnippetPreviewProps = {
  previewUrl: string;
  seoTitle: string;
  metaDescription: string;
};

function getSiteLabel(previewUrl: string): string {
  const domainPart = previewUrl.split("/")[0] ?? previewUrl;
  return domainPart.replace(/^www\./, "");
}

export default function GoogleSnippetPreview({
  previewUrl,
  seoTitle,
  metaDescription,
}: GoogleSnippetPreviewProps) {
  const siteLabel = getSiteLabel(previewUrl);

  return (
    <div className="rounded-xl border border-border bg-white p-5 shadow-sm">
      <div className="flex items-center gap-2.5">
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-semibold text-slate-500">
          {siteLabel.charAt(0).toUpperCase() || "?"}
        </span>
        <div className="min-w-0">
          <p className="truncate text-xs font-medium text-[#202124]">{siteLabel}</p>
          <p className="truncate text-xs text-[#4d5156]" title={previewUrl}>
            {previewUrl}
          </p>
        </div>
      </div>

      <p
        className="mt-2 line-clamp-1 text-xl leading-snug text-[#1a0dab]"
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
  );
}
