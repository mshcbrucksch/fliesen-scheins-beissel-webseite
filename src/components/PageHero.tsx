interface PageHeroProps {
  title: string;
  subtitle?: string;
}

export default function PageHero({ title, subtitle }: PageHeroProps) {
  return (
    <section className="bg-primary-dark text-text-on-dark py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-3xl md:text-5xl font-bold">{title}</h1>
        {subtitle && (
          <p className="mt-4 text-lg md:text-xl text-text-on-dark/80 max-w-2xl">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
