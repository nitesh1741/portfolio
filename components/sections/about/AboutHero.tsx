import Image from "next/image";
import { site } from "@/content/site";

export function AboutHero() {
  return (
    <section className="mx-auto mb-32 max-w-7xl px-8">
      <div className="grid grid-cols-1 items-end gap-12 md:grid-cols-12">
        <div className="md:col-span-8">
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
        </div>
        <div className="group relative md:col-span-4">
          <div className="absolute -inset-4 rounded-xl bg-primary/10 blur-2xl transition-all duration-500 group-hover:bg-primary/20" />
          <Image
            src={site.aboutHeroImage}
            alt={site.aboutHeroImageAlt}
            width={480}
            height={600}
            className="relative aspect-[4/5] w-full rounded-lg object-cover shadow-2xl grayscale transition-all duration-700 hover:grayscale-0"
            sizes="(max-width: 768px) 100vw, 33vw"
            priority
          />
        </div>
      </div>
    </section>
  );
}
