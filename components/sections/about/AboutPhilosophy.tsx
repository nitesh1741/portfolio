export function AboutPhilosophy() {
  return (
    <section className="mx-auto mb-32 max-w-7xl px-8">
      <h2 className="font-headline mb-12 text-center text-4xl font-bold">
        Engineering Philosophy
      </h2>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="rounded-lg bg-surface-container-low p-10 transition-all duration-300 hover:bg-surface-container-highest md:col-span-2">
          <span className="material-symbols-outlined mb-6 text-4xl text-primary">
            architecture
          </span>
          <h3 className="font-headline mb-4 text-2xl font-bold">
            Scalability as First Principle
          </h3>
          <p className="font-body leading-relaxed text-on-surface-variant">
            I build for the future by assuming growth is inevitable. My philosophy
            centers on horizontal scalability and decoupling services to ensure that
            today&apos;s MVP doesn&apos;t become tomorrow&apos;s technical debt.
          </p>
        </div>
        <div className="rounded-lg border-l-2 border-primary bg-surface-container-high p-10">
          <span className="material-symbols-outlined mb-6 text-4xl text-primary">
            auto_awesome
          </span>
          <h3 className="font-headline mb-4 text-2xl font-bold">Code as Poetry</h3>
          <p className="font-body leading-relaxed text-on-surface-variant">
            If a junior developer can&apos;t read it, it&apos;s not
            &quot;clever,&quot; it&apos;s broken. I strive for code that is
            self-documenting, elegant, and maintainable.
          </p>
        </div>
        <div className="rounded-lg bg-surface-container-high p-10">
          <span className="material-symbols-outlined mb-6 text-4xl text-primary">
            security
          </span>
          <h3 className="font-headline mb-4 text-2xl font-bold">Security Mindset</h3>
          <p className="font-body leading-relaxed text-on-surface-variant">
            In a world of zero-trust, security isn&apos;t a feature—it&apos;s the
            foundation.
          </p>
        </div>
        <div className="rounded-lg border border-primary/20 bg-primary/5 p-10 backdrop-blur-sm md:col-span-2">
          <span className="material-symbols-outlined mb-6 text-4xl text-primary">
            bolt
          </span>
          <h3 className="font-headline mb-4 text-2xl font-bold text-primary">
            Performance Obsessed
          </h3>
          <p className="font-body leading-relaxed text-on-surface-variant">
            Every millisecond saved is a win for the user experience. I specialize in
            identifying bottlenecks and optimizing execution paths to ensure
            lightning-fast interactions across all platforms.
          </p>
        </div>
      </div>
    </section>
  );
}
