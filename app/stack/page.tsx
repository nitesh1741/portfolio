import type { Metadata } from "next";
import { StackBento } from "@/components/sections/stack/StackBento";
import { StackHero } from "@/components/sections/stack/StackHero";
import { StackLabs } from "@/components/sections/stack/StackLabs";

export const metadata: Metadata = {
  title: "Tech Stack",
  description:
    "Core languages, cloud ecosystem, DevOps tooling, and experimental labs.",
};

export default function StackPage() {
  return (
    <main className="mx-auto max-w-7xl px-8 pb-20 pt-32">
      <StackHero />
      <StackBento />
      <StackLabs />
    </main>
  );
}
