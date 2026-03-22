import Link from "next/link";

export function HomePhilosophy() {
  return (
    <section className="mb-32 bg-surface-container-low py-24">
      <div className="mx-auto max-w-7xl px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
          <div>
            <span className="material-symbols-outlined mb-4 text-4xl text-primary">
              architecture
            </span>
            <h3 className="font-headline mb-2 text-xl font-bold">Scalability first</h3>
            <p className="text-sm leading-relaxed text-on-surface-variant">
              Horizontal scale, clear boundaries, and systems that survive growth.
            </p>
          </div>
          <div>
            <span className="material-symbols-outlined mb-4 text-4xl text-primary">
              auto_awesome
            </span>
            <h3 className="font-headline mb-2 text-xl font-bold">Readable code</h3>
            <p className="text-sm leading-relaxed text-on-surface-variant">
              Maintainability beats cleverness—always.
            </p>
          </div>
          <div className="flex flex-col justify-between rounded-lg border border-primary/20 bg-primary/5 p-8">
            <p className="font-headline text-lg font-bold text-primary">
              Engineering editorial
            </p>
            <p className="mt-4 text-on-surface-variant">
              Principles, stack, and trajectory—laid out with intent.
            </p>
            <Link
              href="/about"
              className="font-headline mt-6 inline-flex items-center gap-2 text-sm font-bold text-primary hover:gap-3"
            >
              About me
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
