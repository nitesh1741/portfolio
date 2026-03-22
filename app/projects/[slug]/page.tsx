import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectBottomCta } from "@/components/sections/projects/ProjectBottomCta";
import { ProjectDetailHero } from "@/components/sections/projects/ProjectDetailHero";
import { ProjectFeatures } from "@/components/sections/projects/ProjectFeatures";
import { ProjectProblemSolution } from "@/components/sections/projects/ProjectProblemSolution";
import { ProjectTechnical } from "@/components/sections/projects/ProjectTechnical";
import { getProjectBySlug, getAllProjectSlugs } from "@/content/projects";
import { getAdjacentSlugs } from "@/lib/projects";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return getAllProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project" };
  return {
    title: project.title.replace(/\.$/, ""),
    description: project.description,
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const { prev, next } = getAdjacentSlugs(slug);

  return (
    <main className="pb-20 pt-24">
      <ProjectDetailHero project={project} />
      <ProjectProblemSolution project={project} />
      <ProjectTechnical project={project} />
      <ProjectFeatures project={project} />
      <ProjectBottomCta prevSlug={prev} nextSlug={next} />
    </main>
  );
}
