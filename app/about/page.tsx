import type { Metadata } from "next";
import { AboutHero } from "@/components/sections/about/AboutHero";
import { AboutPhilosophy } from "@/components/sections/about/AboutPhilosophy";
import { AboutStory } from "@/components/sections/about/AboutStory";
import { AboutTimeline } from "@/components/sections/about/AboutTimeline";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description: `About ${site.name} — ${site.role}.`,
};

export default function AboutPage() {
  return (
    <main className="pb-20 pt-32">
      <AboutHero />
      <AboutStory />
      <AboutPhilosophy />
      <AboutTimeline />
    </main>
  );
}
