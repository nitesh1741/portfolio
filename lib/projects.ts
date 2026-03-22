import { getAllProjectSlugs } from "@/content/projects";

export function getAdjacentSlugs(slug: string): {
  prev?: string;
  next?: string;
} {
  const slugs = getAllProjectSlugs();
  const idx = slugs.indexOf(slug);
  if (idx === -1) return {};
  return {
    prev: idx > 0 ? slugs[idx - 1] : undefined,
    next: idx < slugs.length - 1 ? slugs[idx + 1] : undefined,
  };
}
