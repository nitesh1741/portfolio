import { timeline } from "@/content/site";

export function AboutTimeline() {
  return (
    <section className="mx-auto mb-32 max-w-4xl px-8">
      <h2 className="font-headline mb-16 text-center text-4xl font-bold">
        Path to Excellence
      </h2>
      <div className="relative">
        <div className="absolute left-0 h-full w-px bg-surface-variant md:left-1/2 md:-translate-x-1/2" />
        {timeline.map((entry, i) => (
          <div
            key={entry.title + entry.period}
            className={`mb-20 flex w-full flex-col items-center md:flex-row ${
              i % 2 === 1 ? "md:flex-row-reverse" : ""
            } ${i === timeline.length - 1 ? "!mb-0" : ""}`}
          >
            <div
              className={`mb-4 md:mb-0 md:w-1/2 ${
                i % 2 === 0
                  ? "md:pr-12 md:text-right"
                  : "md:pl-12 md:text-left"
              }`}
            >
              <span className="font-label text-xs tracking-widest text-primary">
                {entry.period}
              </span>
              <h4 className="font-headline text-2xl font-bold">{entry.title}</h4>
              <p className="font-body mt-2 text-sm text-on-surface-variant">
                {entry.subtitle}
              </p>
            </div>
            <div
              className={`relative z-10 flex h-4 w-4 items-center justify-center rounded-full shadow-[0_0_15px_rgba(105,218,255,0.6)] ${
                entry.highlight ? "bg-primary" : "bg-outline-variant shadow-none"
              }`}
            />
            <div
              className={`opacity-60 md:w-1/2 ${
                i % 2 === 0 ? "md:pl-12" : "md:pr-12 md:text-right"
              }`}
            >
              <p className="font-body text-sm leading-relaxed">{entry.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
