interface PageHeaderProps {
  label: string;
  title: string;
  lead?: string | null;
}

export function PageHeader({ label, title, lead }: PageHeaderProps) {
  return (
    <header className="container-ed pb-16 pt-10 md:pb-24 md:pt-16 lg:pt-20">
      <p className="text-label flex items-center gap-3 border-t border-rule pt-5">
        <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
        {label}
      </p>
      <h1 className="text-title mt-14 max-w-[18ch] md:mt-20">{title}</h1>
      {lead ? <p className="text-lead mt-8 text-ink-muted">{lead}</p> : null}
    </header>
  );
}
