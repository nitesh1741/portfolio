import Link from "next/link";
import { site } from "@/content/site";

export function HomeHero() {
  return (
    <section className="mx-auto mb-24 max-w-7xl px-8 md:mb-32">
      <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <span className="font-label mb-4 block text-sm uppercase tracking-[0.2em] text-primary">
            {site.role}
          </span>
          <h1 className="font-headline mb-8 text-6xl font-bold leading-none tracking-tighter md:text-8xl">
            {(() => {
              const parts = site.name.split(" ");
              const first = parts[0];
              const rest = parts.slice(1).join(" ");
              return (
                <>
                  {first}{" "}
                  <span className="text-primary">{rest}.</span>
                </>
              );
            })()}
          </h1>
          <p className="font-body max-w-2xl text-xl leading-relaxed text-on-surface-variant">
            {site.tagline}
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/projects"
              className="inline-flex scale-95 items-center gap-2 rounded-md bg-primary px-8 py-3 font-headline font-bold text-on-primary transition-transform hover:scale-100"
            >
              View projects
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center rounded-md border border-outline-variant px-8 py-3 font-headline font-medium text-on-surface-variant transition-colors hover:border-primary hover:text-primary"
            >
              Get in touch
            </Link>
          </div>
        </div>
        <div className="hidden lg:col-span-4 lg:block">
          <div className="border-l-2 border-primary pl-6">
            <p className="font-label text-xs uppercase tracking-widest text-on-surface-variant">
              Focus
            </p>
            <p className="font-headline mt-2 text-2xl font-bold text-on-surface">
              Distributed systems · Platform · Reliability
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
