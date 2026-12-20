import { db } from "@/lib/db";

export async function GET(_req: Request, ctx: RouteContext<"/api/projects/[id]/image">) {
  const { id } = await ctx.params;
  const p = await db.project.findUnique({ where: { id }, select: { image: true, imageType: true } });
  if (!p?.image || !p.imageType) return new Response("Not found", { status: 404 });
  return new Response(new Uint8Array(p.image), {
    headers: {
      "Content-Type": p.imageType,
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
