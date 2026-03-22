export function StackHero() {
  return (
    <header className="mb-24 flex flex-col items-end justify-between gap-8 md:flex-row">
      <div className="max-w-2xl">
        <span className="font-label mb-4 block text-sm tracking-[0.2em] text-primary">
          SYSTEM ARCHITECTURE
        </span>
        <h1 className="font-headline mb-6 text-6xl font-bold leading-none tracking-tighter md:text-8xl">
          TECH <br />
          <span className="text-outline-variant opacity-40">STACK</span>
        </h1>
        <p className="max-w-lg text-lg leading-relaxed text-on-surface-variant">
          A curated selection of tools and languages leveraged to build
          high-availability systems. Rooted in performance, scalability, and
          type-safety.
        </p>
      </div>
      <div className="hidden pb-4 md:block">
        <div className="h-1 w-32 bg-primary" />
      </div>
    </header>
  );
}
