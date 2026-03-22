import Link from "next/link";
import type { ProjectCaseStudy } from "@/lib/types";

type Props = {
  project: ProjectCaseStudy;
};

export function ProjectFeatures({ project }: Props) {
  return (
    <section className="mx-auto max-w-7xl px-8 py-32">
      <div className="editorial-grid items-center">
        <div className="order-2 col-span-12 lg:order-1 lg:col-span-6">
          <div className="grid grid-cols-1 gap-12">
            {project.features.map((f) => (
              <div key={f.title} className="flex gap-6">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-md border border-primary/20 bg-primary/10">
                  <span className="material-symbols-outlined text-primary">
                    {f.icon}
                  </span>
                </div>
                <div>
                  <h4 className="font-headline mb-2 text-xl font-bold">{f.title}</h4>
                  <p className="leading-relaxed text-on-surface-variant">{f.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="order-1 col-span-12 mb-16 lg:order-2 lg:col-span-5 lg:col-start-8 lg:mb-0">
          <h2 className="font-headline mb-6 text-5xl font-bold tracking-tight">
            {project.featuresHeading}
          </h2>
          <p className="mb-8 text-xl leading-relaxed text-on-surface-variant">
            {project.featuresIntro}
          </p>
          <Link
            href={project.sourceHref}
            className="font-headline inline-flex items-center gap-2 font-bold text-primary transition-all hover:gap-4"
          >
            View Source Code{" "}
            <span className="material-symbols-outlined">arrow_forward</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
