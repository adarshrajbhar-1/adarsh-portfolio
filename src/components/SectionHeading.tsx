interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  highlight?: string;
  description?: string;
  align?: 'left' | 'center';
}

export function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  align = 'center',
}: SectionHeadingProps) {
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <div className={`max-w-2xl mb-12 md:mb-16 ${alignment}`}>
      <div
        className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-amber-400/25 bg-purple-950/40 text-amber-300 text-xs font-mono uppercase tracking-[0.2em] mb-4 ${
          align === 'center' ? 'mx-auto' : ''
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-amber-400 animate-pulse" />
        {eyebrow}
      </div>
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
        {title}{' '}
        {highlight ? <span className="text-gold-gradient">{highlight}</span> : null}
      </h2>
      {description ? (
        <p className="mt-4 text-base sm:text-lg text-slate-300/85 leading-relaxed">
          {description}
        </p>
      ) : null}
    </div>
  );
}
