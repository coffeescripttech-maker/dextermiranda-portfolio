interface PageIntroProps {
  title: string;
  lead?: string | null;
}

/** Page header: pixel title + short grey lead. */
export function PageIntro({ title, lead }: PageIntroProps) {
  return (
    <header className="reveal pb-10 pt-16 sm:pb-12 sm:pt-24">
      <h1 className="font-pixel text-[28px] leading-none sm:text-[32px]">{title}</h1>
      {lead ? (
        <p className="mt-5 max-w-[52ch] text-[14px] leading-relaxed text-g600">{lead}</p>
      ) : null}
    </header>
  );
}
