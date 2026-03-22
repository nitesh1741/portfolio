import type { NavItem, SocialLink, TimelineEntry } from "@/lib/types";

export const site = {
  brand: "ENGINEER",
  name: "Jason Martin",
  role: "Digital Architect / Software Engineer",
  aboutHeroImage:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCiiE_HKI4vyOyujB44X9ya6nq13KUDj8BCHb6T6Bpv-AEYf88tPgQ3j9K8r3OWUWfNWcGhXe5BL1wMxQfmsRs8aHcr0867v57Fj6CCl-Blqe8ZEumjMMzPEfOLooongkaW3qrvGuXnMmWT_I6gWTz6uo2sqvaTABlv0zMPZbnVpbMqEWh2hrqLZ5Etd9LA2oCg7MmWxJWhGVsYhKNUsTUM4Ja9N3Vbytf3Jq9E69bqmBNetTJ9GwWdvyn28Zvc8JVd-Hr-ogL7Hp14",
  aboutHeroImageAlt:
    "Professional headshot of Jason Martin in a modern studio",
  aboutStoryImage:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuAphToKVHTzgO16CB2864UecX3iCCeLnAwsoFuzXae46fdDCOY4WK7w0f7hkhm6JN7UhNnWESgNpnZPRUDKWIx1sW6OBLNogosbwhlvxvTFE7IpIpEOCz3zizmRW1ySxNEJQPa6Sqw4vktIzChH3nlJ2yTNO5-nElImudc4oGWiA_GqISpmfWis2Gx7TS6kJzCCYe_gNjcPUCPevlFcy6ClMVGpXFnI2ftOMuD17_xEXzU0rUYBPV7uwA8uJVpLVaqJtLuYOKxs78pp",
  aboutStoryImageAlt:
    "Jason Martin in a casual coding environment with warm lighting",
  description:
    "Building the nervous systems of modern enterprise — scalable distributed systems and high-performance backends.",
  tagline:
    "Building the nervous systems of modern enterprise. I specialize in crafting scalable distributed systems and high-performance backends with an editorial eye for detail.",
  resumeHref: "/resume.pdf",
  email: "hello@jasonmartin.dev",
  copyrightYear: 2024,
  footerNote: "Engineering Editorial. Built for the Digital Architect.",
} as const;

export const navItems: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/stack", label: "Stack" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const socialLinks: SocialLink[] = [
  { label: "Github", href: "https://github.com" },
  { label: "LinkedIn", href: "https://linkedin.com" },
  { label: "Twitter", href: "https://twitter.com" },
  { label: "Source", href: "https://github.com" },
];

export const aboutStoryParagraphs: string[] = [
  "My journey didn't start in a cubicle. It started with a curiosity for how complex machines—both digital and physical—actually communicate. Before I wrote my first line of production Java, I was obsessed with the structural integrity of bridge design.",
  "That architectural mindset never left me. Today, I treat every codebase as a living structure. Whether I'm orchestrating microservices or fine-tuning database queries, I'm looking for the most elegant path through the complexity.",
];

export const aboutTags: string[] = ["System Design", "Rust & Go", "Cloud Native"];

export const timeline: TimelineEntry[] = [
  {
    period: "2021 — PRESENT",
    title: "Lead Backend Architect",
    subtitle: "Nexus Systems Inc.",
    description:
      "Directing the migration from monolithic architecture to a fully containerized microservice ecosystem handling 50k+ req/sec.",
    highlight: true,
  },
  {
    period: "2018 — 2021",
    title: "Senior Software Engineer",
    subtitle: "Fintech Flow",
    description:
      "Engineered highly secure transaction layers and integrated complex third-party payment gateways.",
  },
  {
    period: "2014 — 2018",
    title: "B.S. Computer Science",
    subtitle: "State Institute of Technology",
    description:
      "Focused on Distributed Systems and Computational Logic. Graduated Magna Cum Laude.",
  },
];
