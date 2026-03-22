import { labs } from "@/content/projects";

export function StackLabs() {
  return (
    <section className="mt-40">
      <div className="mb-16 flex items-center justify-between border-b border-outline-variant/15 pb-8">
        <div>
          <h2 className="font-headline text-4xl font-bold tracking-tight">
            EXPERIMENTAL <span className="text-primary">LABS</span>
          </h2>
          <p className="mt-2 text-on-surface-variant">
            Open source prototypes and technical deep-dives.
          </p>
        </div>
        <div className="hidden gap-4 md:flex">
          <button
            type="button"
            className="rounded border border-outline-variant/30 p-2 transition-colors hover:bg-surface-container-highest"
            aria-label="Previous labs"
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <button
            type="button"
            className="rounded border border-outline-variant/30 p-2 transition-colors hover:bg-surface-container-highest"
            aria-label="Next labs"
          >
            <span className="material-symbols-outlined">arrow_forward</span>
          </button>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
        {labs.map((lab) => (
          <div
            key={lab.id}
            className="group cursor-pointer bg-surface-container-low p-6 transition-all hover:bg-surface-container-high"
          >
            <div className="mb-8 flex items-start justify-between">
              <span className="font-label text-xs text-primary-fixed-dim">
                {lab.id}
              </span>
              <span className="material-symbols-outlined text-on-surface-variant opacity-0 transition-opacity group-hover:opacity-100">
                open_in_new
              </span>
            </div>
            <h3 className="font-headline mb-3 text-lg font-bold transition-colors group-hover:text-primary">
              {lab.title}
            </h3>
            <p className="mb-6 line-clamp-2 text-sm text-on-surface-variant">
              {lab.description}
            </p>
            <div className="flex gap-2">
              {lab.tags.map((t) => (
                <span
                  key={t}
                  className="rounded bg-surface-container-highest px-2 py-0.5 font-label text-[10px] text-on-surface-variant"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
