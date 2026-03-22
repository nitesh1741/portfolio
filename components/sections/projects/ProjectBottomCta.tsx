import Link from "next/link";

type Props = {
  prevSlug?: string;
  nextSlug?: string;
};

export function ProjectBottomCta({ prevSlug, nextSlug }: Props) {
  return (
    <section className="mx-auto max-w-7xl border-t border-outline-variant/15 px-8 py-20">
      <div className="flex flex-col items-center justify-between gap-12 md:flex-row">
        <div>
          <h2 className="font-headline mb-2 text-3xl font-bold">
            Ready to explore more?
          </h2>
          <p className="text-on-surface-variant">
            Check out my other projects in Distributed Systems and DevOps.
          </p>
        </div>
        <div className="flex gap-4">
          {prevSlug ? (
            <Link
              href={`/projects/${prevSlug}`}
              className="rounded-md border border-outline-variant px-8 py-3 font-headline font-medium text-on-surface-variant transition-all hover:border-primary hover:text-primary"
            >
              Previous
            </Link>
          ) : (
            <span className="cursor-not-allowed rounded-md border border-outline-variant/50 px-8 py-3 font-headline font-medium text-on-surface-variant/50">
              Previous
            </span>
          )}
          {nextSlug ? (
            <Link
              href={`/projects/${nextSlug}`}
              className="flex items-center gap-2 rounded-md bg-surface-container-highest px-8 py-3 font-headline font-medium text-on-surface transition-all hover:bg-primary/10"
            >
              Next Project{" "}
              <span className="material-symbols-outlined">arrow_forward</span>
            </Link>
          ) : (
            <span className="flex cursor-not-allowed items-center gap-2 rounded-md bg-surface-container-highest/50 px-8 py-3 font-headline font-medium text-on-surface-variant/50">
              Next Project{" "}
              <span className="material-symbols-outlined">arrow_forward</span>
            </span>
          )}
        </div>
      </div>
    </section>
  );
}
