"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type NavLinkProps = {
  href: string;
  children: React.ReactNode;
  className?: string;
};

export function NavLink({ href, children, className = "" }: NavLinkProps) {
  const pathname = usePathname();
  const active =
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <Link
      href={href}
      className={`transition-colors ${
        active
          ? "border-b-2 border-primary pb-1 text-primary"
          : "text-[#adaaaa] hover:text-primary"
      } ${className}`}
    >
      {children}
    </Link>
  );
}
