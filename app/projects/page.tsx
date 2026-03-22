import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { projectList } from "@/content/projects";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Projects",
  description: `Selected work by ${site.name} — distributed systems and infrastructure.`,
};

export default function ProjectsPage() {
  return (
    <main className="mx-auto max-w-7xl px-8 pb-20 pt-32">
      <header className="mb-16 md:mb-24">
        <span className="font-label mb-4 block text-sm uppercase tracking-[0.2em] text-primary">
          Portfolio
        </span>
        <h1 className="font-headline mb-6 text-5xl font-bold tracking-tighter md:text-7xl">
          Projects
        </h1>
        <p className="max-w-2xl text-lg text-on-surface-variant">
          Case studies in infrastructure, streaming, and reliability at scale.
        </p>
      </header>
      <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
        {projectList.map((p) => (
          <Link
            key={p.slug}
            href={`/projects/${p.slug}`}
            className="group overflow-hidden rounded-lg border border-outline-variant/15 bg-surface-container-low transition-all hover:border-primary/30 hover:bg-surface-container"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <Image
                src={p.image}
                alt={p.imageAlt}
                fill
                className="object-cover opacity-80 transition-all duration-500 group-hover:scale-105 group-hover:opacity-100"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div className="p-8">
              <span className="font-label text-xs uppercase tracking-widest text-primary-fixed-dim">
                {p.label}
              </span>
              <h2 className="font-headline mt-2 text-2xl font-bold transition-colors group-hover:text-primary">
                {p.title}
              </h2>
              <p className="mt-3 line-clamp-2 text-on-surface-variant">
                {p.description}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
