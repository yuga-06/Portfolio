export function SectionHeading({
  eyebrow,
  title,
  lead,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
}) {
  return (
    <div className="max-w-2xl">
      <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.3em] text-primary uppercase">
        <span className="h-px w-10 bg-primary" />
        {eyebrow}
      </p>
      <h2 className="mt-5 font-display text-4xl leading-tight font-medium text-foreground sm:text-5xl">
        {title}
      </h2>
      {lead ? <p className="mt-5 text-base leading-relaxed text-muted-foreground">{lead}</p> : null}
    </div>
  );
}
