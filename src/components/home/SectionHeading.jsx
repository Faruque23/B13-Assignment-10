export default function SectionHeading({ eyebrow, title, description }) {
  return (
    <header className="mb-6 sm:mb-8">
      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-brand-strong">
        {eyebrow}
      </p>
      <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
        {title}
      </h2>
      <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
        {description}
      </p>
    </header>
  );
}
