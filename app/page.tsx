import type { Metadata } from "next";
import { HomeFeatured } from "@/components/sections/home/HomeFeatured";
import { HomeHero } from "@/components/sections/home/HomeHero";
import { HomePhilosophy } from "@/components/sections/home/HomePhilosophy";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Home",
  description: site.description,
};

export default function Home() {
  return (
    <main className="pb-20 pt-32">
      <HomeHero />
      <HomeFeatured />
      <HomePhilosophy />
    </main>
  );
}
