import Image from "next/image";
import Link from "next/link";
import { featuredProjectSlugs, projectList } from "@/content/projects";

export function HomeFeatured() {
  const featured = projectList.filter((p) =>
    featuredProjectSlugs.includes(p.slug as (typeof featuredProjectSlugs)[number])
  );

  return (
    <section className="mx-auto mb-32 max-w-7xl px-8">
      <div className="mb-12 flex items-end justify-between gap-6">
        <div>
          <h2 className="font-headline text-4xl font-bold tracking-tight">
            Featured work
          </h2>
          <p className="mt-2 text-on-surface-variant">
            Deep dives into architecture and execution.
          </p>
        </div>
        <Link
          href="/projects"
          className="hidden font-headline text-sm font-bold text-primary hover:underline md:inline"
        >
          All projects
        </Link>
      </div>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {featured.map((p) => (
          <Link
            key={p.slug}
            href={`/projects/${p.slug}`}
            className="group relative overflow-hidden rounded-lg bg-surface-container-low lg:col-span-12"
          >
            <div className="grid grid-cols-1 md:grid-cols-12 md:gap-0">
              <div className="relative aspect-[16/10] md:col-span-7 md:aspect-auto md:min-h-[320px]">
                <Image
                  src={p.image}
                  alt={p.imageAlt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                  sizes="(max-width: 768px) 100vw, 60vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent md:bg-gradient-to-r" />
              </div>
              <div className="flex flex-col justify-center p-8 md:col-span-5 md:p-12">
                <span className="font-label text-xs uppercase tracking-widest text-primary-fixed-dim">
                  {p.label}
                </span>
                <h3 className="font-headline mt-2 text-3xl font-bold transition-colors group-hover:text-primary md:text-4xl">
                  {p.title}
                </h3>
                <p className="mt-4 leading-relaxed text-on-surface-variant">
                  {p.description}
                </p>
                <span className="font-headline mt-6 inline-flex items-center gap-2 font-bold text-primary">
                  Read case study
                  <span className="material-symbols-outlined text-lg transition-transform group-hover:translate-x-1">
                    arrow_forward
                  </span>
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
