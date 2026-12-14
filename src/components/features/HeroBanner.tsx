export default function HeroBanner() {
  return (
    <section aria-labelledby="hero-title" className="border-b border-outline-variant pb-space-lg">
      <h1
        id="hero-title"
        className="text-headline-lg-mobile text-on-surface sm:text-headline-lg"
      >
        TechPulse
      </h1>
      <p className="mt-space-sm max-w-2xl text-body-lg text-on-surface-variant">
        Independent reporting on technology, software, and digital asset markets.
      </p>
    </section>
  );
}
