import { site, socialLinks } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="w-full border-t border-[#484847]/15 bg-[#0e0e0e] py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-8 font-body text-sm tracking-wide md:flex-row">
        <div className="font-headline text-lg font-bold text-[#00D1FF]">
          {site.brand}
        </div>
        <p className="text-center text-[#adaaaa] md:text-left">
          © {site.copyrightYear} {site.footerNote}
        </p>
        <div className="flex gap-6">
          {socialLinks.map((s) => (
            <a
              key={s.label}
              href={s.href}
              className="text-[#adaaaa] opacity-80 transition-colors hover:text-primary hover:opacity-100"
              target="_blank"
              rel="noopener noreferrer"
            >
              {s.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
