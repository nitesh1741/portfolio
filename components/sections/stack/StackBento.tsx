import {
  cloudSkills,
  devOpsItems,
  languages,
} from "@/content/projects";

export function StackBento() {
  return (
    <section className="mb-32 grid grid-cols-1 gap-6 md:grid-cols-12">
      <div className="group relative overflow-hidden rounded-xl bg-surface-container-low p-8 transition-all duration-300 hover:bg-surface-container-highest md:col-span-8">
        <div className="mb-12 flex items-start justify-between">
          <div>
            <h2 className="font-headline mb-2 text-3xl font-bold">Core Languages</h2>
            <p className="font-label text-xs uppercase tracking-wide text-on-surface-variant">
              Primary Execution Environments
            </p>
          </div>
          <span
            className="material-symbols-outlined text-4xl text-primary"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            terminal
          </span>
        </div>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
          {languages.map((lang) => (
            <div key={lang.name} className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="text-xl font-bold text-primary">{lang.order}</span>
                <h3 className="font-headline text-xl font-bold text-glow">{lang.name}</h3>
              </div>
              <p className="text-sm leading-relaxed text-on-surface-variant">
                {lang.description}
              </p>
              <div className="h-1 w-full bg-surface-container-highest">
                <div
                  className="h-full bg-primary"
                  style={{ width: `${lang.proficiency}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-xl border-l-4 border-primary/20 bg-surface-container p-8 transition-all duration-500 hover:border-primary md:col-span-4">
        <h2 className="font-headline mb-8 text-2xl font-bold">Cloud Ecosystem</h2>
        <ul className="space-y-8">
          {cloudSkills.map((c) => (
            <li key={c.name} className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <span
                  className={`material-symbols-outlined ${
                    c.icon === "cloud"
                      ? "text-secondary"
                      : c.icon === "filter_drama"
                        ? "text-tertiary"
                        : "text-outline"
                  }`}
                >
                  {c.icon}
                </span>
                <span className="font-headline font-medium">{c.name}</span>
              </div>
              <span className="rounded bg-surface-container-highest px-2 py-1 font-label text-xs text-on-surface-variant">
                {c.level}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="col-span-12 grid grid-cols-1 gap-6 md:grid-cols-3">
        {devOpsItems.map((d) => (
          <div
            key={d.title}
            className="flex aspect-video flex-col justify-between rounded-xl bg-surface-container-low p-8 md:aspect-auto"
          >
            <span
              className={`material-symbols-outlined mb-6 text-5xl ${
                d.title === "Kubernetes"
                  ? "text-secondary"
                  : d.title === "Docker"
                    ? "text-tertiary"
                    : "text-primary"
              }`}
            >
              {d.icon}
            </span>
            <div>
              <h3 className="font-headline mb-2 text-2xl font-bold">{d.title}</h3>
              {d.subtitle ? (
                <h4 className="font-label mb-4 text-xs uppercase tracking-widest text-primary-fixed-dim">
                  {d.subtitle}
                </h4>
              ) : null}
              <p className="text-sm text-on-surface-variant">{d.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
