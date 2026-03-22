import type { ProjectCaseStudy } from "@/lib/types";

type Props = {
  project: ProjectCaseStudy;
};

export function ProjectTechnical({ project }: Props) {
  const cards = project.technicalCards;

  return (
    <section className="bg-surface-container-low py-32">
      <div className="mx-auto max-w-7xl px-8">
        <h2 className="font-headline mb-16 text-4xl font-bold">Technical Deep Dive.</h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {cards.map((card, i) => (
            <div
              key={card.title}
              className={`group rounded-lg bg-surface-container-highest p-10 transition-all hover:bg-surface-bright ${
                i === 0 ? "md:col-span-2" : ""
              }`}
            >
              <div className="mb-12 flex items-start justify-between">
                <span className="material-symbols-outlined text-5xl text-primary">
                  {card.icon}
                </span>
                {card.badge ? (
                  <span className="label-md rounded-full bg-secondary-container/30 px-3 py-1 text-secondary-fixed">
                    {card.badge}
                  </span>
                ) : null}
              </div>
              <h3 className="font-headline mb-4 text-2xl font-bold">{card.title}</h3>
              <p className="mb-6 leading-relaxed text-on-surface-variant">{card.body}</p>
              {card.tags ? (
                <div className="flex flex-wrap gap-2">
                  {card.tags.map((t) => (
                    <span
                      key={t}
                      className="bg-surface-container px-3 py-1 font-label text-xs uppercase tracking-widest text-on-surface-variant"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              ) : null}
            </div>
          ))}
          <div className="rounded-lg border border-outline-variant/15 bg-gradient-to-br from-primary/10 to-tertiary/10 p-10 md:col-span-2">
            <h3 className="font-headline mb-8 text-2xl font-bold">
              Performance Benchmarks
            </h3>
            <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
              {project.benchmarks.map((b) => (
                <div key={b.label} className="space-y-2">
                  <p className="font-headline text-4xl font-bold text-primary">
                    {b.value}
                  </p>
                  <p className="text-xs uppercase tracking-widest text-on-surface-variant">
                    {b.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
