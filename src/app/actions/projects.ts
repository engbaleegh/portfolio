"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireOwner } from "@/lib/auth";
import { db } from "@/lib/db";

const lines = (v: FormDataEntryValue | null) =>
  String(v || "")
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);
const list = (v: FormDataEntryValue | null) =>
  String(v || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
const optUrl = z.union([z.url({ protocol: /^https?$/ }), z.literal("")]).transform((v) => v || null);

const schema = z.object({
  titleEn: z.string().trim().min(2).max(120),
  titleAr: z.string().trim().max(120),
  summaryEn: z.string().trim().min(10).max(1000),
  summaryAr: z.string().trim().max(1000),
  category: z.string().trim().min(2).max(40),
  liveUrl: optUrl,
  repoUrl: optUrl,
  imageUrl: optUrl,
  order: z.coerce.number().int().min(0).max(9999),
});

const slugify = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "").slice(0, 60) || "project";

export type ProjectFormState = { error?: string; fields?: Record<string, string> } | null;

async function readImage(formData: FormData) {
  const file = formData.get("image");
  if (!(file instanceof File) || file.size === 0) return null;
  if (!["image/webp", "image/jpeg", "image/png"].includes(file.type)) throw new Error("Image must be WebP, JPEG or PNG.");
  if (file.size > 2_500_000) throw new Error("Image is too large (max 2.5 MB after compression).");
  return { image: new Uint8Array(await file.arrayBuffer()), imageType: file.type };
}

function parse(formData: FormData) {
  const raw = Object.fromEntries(
    ["titleEn", "titleAr", "summaryEn", "summaryAr", "category", "liveUrl", "repoUrl", "imageUrl", "order"].map((k) => [k, String(formData.get(k) ?? "")]),
  );
  const res = schema.safeParse(raw);
  if (!res.success) {
    const first = res.error.issues[0];
    return { error: `${String(first.path[0])}: ${first.message}` } as const;
  }
  return {
    data: {
      ...res.data,
      tech: list(formData.get("tech")),
      highlightsEn: lines(formData.get("highlightsEn")),
      highlightsAr: lines(formData.get("highlightsAr")),
      featured: formData.get("featured") === "on",
      published: formData.get("published") === "on",
    },
  } as const;
}

export async function saveProject(id: string | null, _prev: ProjectFormState, formData: FormData): Promise<ProjectFormState> {
  await requireOwner();
  const parsed = parse(formData);
  if ("error" in parsed) return { error: parsed.error };

  let img: Awaited<ReturnType<typeof readImage>>;
  try {
    img = await readImage(formData);
  } catch (e) {
    return { error: (e as Error).message };
  }
  const removeImage = formData.get("removeImage") === "on";

  try {
    if (id) {
      await db.project.update({
        where: { id },
        data: {
          ...parsed.data,
          ...(img ?? {}),
          ...(removeImage && !img ? { image: null, imageType: null } : {}),
        },
      });
    } else {
      let slug = slugify(parsed.data.titleEn);
      if (await db.project.findUnique({ where: { slug } })) slug = `${slug}-${Date.now().toString(36)}`;
      await db.project.create({ data: { ...parsed.data, ...(img ?? {}), slug } });
    }
  } catch (e) {
    console.error(e);
    return { error: "Could not save the project. Check the database connection." };
  }

  updateTag("projects");
  redirect("/studio");
}

export async function deleteProject(id: string) {
  await requireOwner();
  await db.project.delete({ where: { id } });
  updateTag("projects");
}

export async function togglePublished(id: string, published: boolean) {
  await requireOwner();
  await db.project.update({ where: { id }, data: { published } });
  updateTag("projects");
}

export async function toggleFeatured(id: string, featured: boolean) {
  await requireOwner();
  await db.project.update({ where: { id }, data: { featured } });
  updateTag("projects");
}
