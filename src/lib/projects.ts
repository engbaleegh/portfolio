import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { db } from "./db";

export type PublicProject = {
  id: string;
  slug: string;
  titleEn: string;
  titleAr: string;
  summaryEn: string;
  summaryAr: string;
  highlightsEn: string[];
  highlightsAr: string[];
  tech: string[];
  category: string;
  liveUrl: string | null;
  repoUrl: string | null;
  cover: string | null;
  featured: boolean;
};

const select = {
  id: true, slug: true, titleEn: true, titleAr: true, summaryEn: true, summaryAr: true,
  highlightsEn: true, highlightsAr: true, tech: true, category: true, liveUrl: true,
  repoUrl: true, imageUrl: true, imageType: true, featured: true, updatedAt: true,
} as const;

type Row = {
  id: string; imageUrl: string | null; imageType: string | null; updatedAt: Date;
} & Omit<PublicProject, "cover">;

export function toPublic(p: Row): PublicProject {
  const { imageUrl, imageType, updatedAt, ...rest } = p;
  const cover = imageType
    ? `/api/projects/${p.id}/image?v=${updatedAt.getTime()}`
    : imageUrl || null;
  return { ...rest, cover };
}

export async function getPublishedProjects(): Promise<PublicProject[]> {
  try {
    const rows = await db.project.findMany({
      where: { published: true },
      orderBy: [{ featured: "desc" }, { order: "asc" }, { createdAt: "desc" }],
      select,
    });
    return rows.map(toPublic);
  } catch (err) {
    console.error("Could not load projects", err);
    return [];
  }
}

/** Cached copy used by the public homepage. The dashboard calls updateTag("projects") after every change. */
export async function getCachedProjects() {
  "use cache";
  cacheTag("projects");
  cacheLife("hours");
  return getPublishedProjects();
}
