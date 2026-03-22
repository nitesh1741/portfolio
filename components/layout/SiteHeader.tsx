import { navItems } from "@/content/site";
import { site } from "@/content/site";
import { MobileMenu } from "@/components/navigation/MobileMenu";
import { NavLink } from "@/components/navigation/NavLink";
import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="fixed top-0 z-50 w-full bg-[#0e0e0e]/60 backdrop-blur-md">
      <div className="relative mx-auto flex max-w-7xl items-center justify-between px-8 py-4">
        <Link
          href="/"
          className="font-headline text-2xl font-bold tracking-tighter text-[#00D1FF]"
        >
          {site.brand}
        </Link>
        <nav className="hidden items-center gap-8 font-headline tracking-tight md:flex">
          {navItems.map((item) => (
            <NavLink key={item.href} href={item.href}>
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <a
            href={site.resumeHref}
            className="hidden md:inline-flex scale-95 rounded-md bg-gradient-to-br from-primary to-primary-container px-6 py-2 font-bold text-on-primary transition-transform active:scale-90"
          >
            Resume
          </a>
          <MobileMenu items={navItems} />
        </div>
      </div>
    </header>
  );
}
