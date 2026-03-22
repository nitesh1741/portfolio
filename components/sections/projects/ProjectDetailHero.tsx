import Image from "next/image";
import type { ProjectCaseStudy } from "@/lib/types";

type Props = {
  project: ProjectCaseStudy;
};

export function ProjectDetailHero({ project }: Props) {
  return (
    <section className="mx-auto mb-20 max-w-7xl px-8 md:mb-32">
      <div className="editorial-grid">
        <div className="col-span-12 lg:col-span-7">
          <span className="label-md font-headline mb-4 block font-bold uppercase tracking-[0.1em] text-primary">
            {project.label}
          </span>
          <h1 className="font-headline mb-8 text-5xl font-bold leading-[0.9] tracking-tighter md:text-7xl lg:text-8xl">
            {project.title}
          </h1>
          <p className="max-w-2xl text-xl leading-relaxed text-on-surface-variant md:text-2xl">
            {project.description}
          </p>
        </div>
        <div className="col-span-12 flex items-end justify-start gap-4 pb-2 lg:col-span-5 lg:justify-end">
          <div className="flex flex-col border-l-2 border-primary py-2 pl-6">
            <span className="font-headline text-4xl font-bold text-on-surface">
              {project.metrics[0].value}
            </span>
            <span className="label-md uppercase tracking-widest text-on-surface-variant">
              {project.metrics[0].label}
            </span>
          </div>
          <div className="flex flex-col border-l-2 border-outline-variant py-2 pl-6">
            <span className="font-headline text-4xl font-bold text-on-surface">
              {project.metrics[1].value}
            </span>
            <span className="label-md uppercase tracking-widest text-on-surface-variant">
              {project.metrics[1].label}
            </span>
          </div>
        </div>
      </div>
      <div className="group relative mt-16 h-[400px] w-full overflow-hidden rounded-lg bg-surface-container-low md:h-[600px]">
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-surface-container-lowest/80 to-transparent" />
        <Image
          src={project.heroImage}
          alt={project.heroImageAlt}
          fill
          className="object-cover opacity-60 grayscale transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
          sizes="100vw"
          priority
        />
        <div className="absolute bottom-12 left-12 z-20">
          <button
            type="button"
            className="flex items-center gap-3 rounded-md border border-outline-variant/15 bg-surface-bright/60 px-8 py-4 backdrop-blur-xl transition-all hover:bg-primary/20"
          >
            <span className="material-symbols-outlined text-primary">
              play_circle
            </span>
            <span className="font-headline font-medium">Architecture Walkthrough</span>
          </button>
        </div>
      </div>
    </section>
  );
}
