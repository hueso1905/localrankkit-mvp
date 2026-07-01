import CopyButton from "./CopyButton";

type OutputBlockProps = {
  label: string;
  text: string;
  copyText?: string;
  copyLabel?: string;
};

export default function OutputBlock({
  label,
  text,
  copyText,
  copyLabel,
}: OutputBlockProps) {
  return (
    <div className="rounded-lg border border-border bg-background p-4">
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-sm font-medium text-foreground">{label}</h3>
        <CopyButton text={copyText ?? text} label={copyLabel} />
      </div>
      <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
    </div>
  );
}
