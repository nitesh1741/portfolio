import type { ProjectCaseStudy } from "@/lib/types";

type Props = {
  project: ProjectCaseStudy;
};

export function ProjectProblemSolution({ project }: Props) {
  return (
    <section className="mx-auto mb-32 max-w-7xl px-8">
      <div className="editorial-grid">
        <div className="col-span-12 md:col-span-5">
          <h2 className="font-headline mb-8 text-3xl font-bold">The Problem Space.</h2>
          <div className="space-y-6 text-lg leading-relaxed text-on-surface-variant">
            {project.problem.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
        <div className="col-span-12 rounded-lg bg-surface-container p-8 md:col-start-7 md:col-span-6 md:p-12">
          <h2 className="font-headline mb-8 text-3xl font-bold text-primary">
            {project.architecture.title}
          </h2>
          {project.architecture.paragraphs.map((p, i) => (
            <p
              key={i}
              className="mb-8 text-lg leading-relaxed text-on-surface-variant"
            >
              {p}
            </p>
          ))}
          <ul className="space-y-4">
            {project.architecture.bullets.map((b) => (
              <li key={b} className="flex items-start gap-4">
                <span className="material-symbols-outlined text-secondary">
                  check_circle
                </span>
                <span className="text-on-surface">{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
