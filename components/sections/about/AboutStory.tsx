import Image from "next/image";
import { aboutStoryParagraphs, aboutTags, site } from "@/content/site";

export function AboutStory() {
  return (
    <section className="mb-32 bg-surface-container-low py-24">
      <div className="mx-auto max-w-7xl px-8">
        <div className="grid grid-cols-1 items-center gap-20 md:grid-cols-2">
          <div className="order-2 md:order-1">
            <Image
              src={site.aboutStoryImage}
              alt={site.aboutStoryImageAlt}
              width={640}
              height={480}
              className="rounded-lg shadow-xl brightness-90 transition-all hover:brightness-100"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          <div className="order-1 md:order-2">
            <h2 className="font-headline mb-8 text-4xl font-bold tracking-tight text-primary">
              My Story
            </h2>
            <div className="space-y-6 font-body text-lg leading-relaxed text-on-surface-variant">
              {aboutStoryParagraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
              <div className="flex flex-wrap gap-4 pt-4">
                {aboutTags.map((tag) => (
                  <div
                    key={tag}
                    className="rounded-full border border-outline-variant/15 bg-surface-container-highest px-4 py-2 font-label text-sm text-primary"
                  >
                    {tag}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
