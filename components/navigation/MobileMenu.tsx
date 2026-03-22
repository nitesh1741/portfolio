"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { NavItem } from "@/lib/types";
import { site } from "@/content/site";

type MobileMenuProps = {
  items: NavItem[];
};

export function MobileMenu({ items }: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-label={open ? "Close menu" : "Open menu"}
        className="text-primary p-2 -mr-2"
        onClick={() => setOpen((o) => !o)}
      >
        <span className="material-symbols-outlined">
          {open ? "close" : "menu"}
        </span>
      </button>
      {open ? (
        <div className="absolute left-0 right-0 top-full border-t border-outline-variant/15 bg-[#0e0e0e]/95 backdrop-blur-md px-8 py-6 flex flex-col gap-4 shadow-lg">
          {items.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href ||
                  pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`font-headline tracking-tight ${
                  active ? "text-primary" : "text-[#adaaaa] hover:text-primary"
                }`}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            );
          })}
          <a
            href={site.resumeHref}
            className="bg-gradient-to-br from-primary to-primary-container text-on-primary px-5 py-2 rounded-md font-bold text-center"
            onClick={() => setOpen(false)}
          >
            Resume
          </a>
        </div>
      ) : null}
    </div>
  );
}
