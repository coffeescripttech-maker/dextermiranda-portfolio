interface SectionHeaderProps {
  index: string;
  label: string;
}

/** Hairline, section index, and name. Structure, not decoration. */
export function SectionHeader({ index, label }: SectionHeaderProps) {
  return (
    <div className="flex items-center border-t border-rule pt-5">
      <p className="text-label flex items-center gap-3">
        <span className="text-ink-muted">{index}</span>
        <span aria-hidden="true" className="h-px w-6 bg-ink-muted/60" />
        <span>{label}</span>
      </p>
    </div>
  );
}
