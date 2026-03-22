import type { Metadata } from "next";
import { site, socialLinks } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${site.name} — ${site.role}.`,
};

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-3xl px-8 pb-20 pt-32">
      <span className="font-label mb-4 block text-sm uppercase tracking-[0.2em] text-primary">
        Contact
      </span>
      <h1 className="font-headline mb-6 text-5xl font-bold tracking-tighter md:text-6xl">
        Let&apos;s build something resilient.
      </h1>
      <p className="mb-12 text-lg leading-relaxed text-on-surface-variant">
        For collaborations, speaking, or senior backend / platform roles, reach
        out directly. I typically respond within a few business days.
      </p>
      <div className="rounded-lg border border-outline-variant/15 bg-surface-container-low p-10">
        <p className="font-label text-xs uppercase tracking-widest text-on-surface-variant">
          Email
        </p>
        <a
          href={`mailto:${site.email}`}
          className="font-headline mt-2 block text-2xl font-bold text-primary hover:underline"
        >
          {site.email}
        </a>
        <div className="mt-10 border-t border-outline-variant/15 pt-10">
          <p className="font-label mb-4 text-xs uppercase tracking-widest text-on-surface-variant">
            Elsewhere
          </p>
          <div className="flex flex-wrap gap-6">
            {socialLinks.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-on-surface-variant transition-colors hover:text-primary"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
