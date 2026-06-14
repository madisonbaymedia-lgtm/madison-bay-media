interface PageHeroProps {
  label?: string;
  title: string;
  subtitle?: string;
}

export default function PageHero({ label, title, subtitle }: PageHeroProps) {
  return (
    <section className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
      {label && (
        <p className="text-xs uppercase tracking-widest text-accent font-medium mb-4">{label}</p>
      )}
      <h1 className="font-display font-bold text-5xl md:text-7xl text-ink leading-none tracking-tight max-w-4xl">
        {title}
      </h1>
      {subtitle && (
        <p className="mt-6 text-lg text-muted max-w-2xl leading-relaxed">{subtitle}</p>
      )}
    </section>
  );
}
