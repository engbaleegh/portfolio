import Link from "next/link";
import { Suspense } from "react";
import { Eye, EyeOff, FolderKanban, Inbox, Pencil, Star } from "lucide-react";
import { requireOwner } from "@/lib/auth";
import { db } from "@/lib/db";
import { Spinner } from "./Spinner";
import { RowActions } from "./RowActions";

async function Overview() {
  await requireOwner();
  const [projects, unread] = await Promise.all([
    db.project.findMany({
      orderBy: [{ featured: "desc" }, { order: "asc" }, { createdAt: "desc" }],
      select: { id: true, titleEn: true, titleAr: true, category: true, published: true, featured: true, order: true, tech: true, imageType: true, imageUrl: true, updatedAt: true },
    }),
    db.message.count({ where: { read: false } }),
  ]);

  return (
    <>
      <div className="mb-8 grid gap-4 sm:grid-cols-3">
        <div className="glass rounded-2xl p-5">
          <FolderKanban className="mb-3 size-5 text-brand-2" />
          <p className="text-3xl font-bold">{projects.length}</p>
          <p className="text-sm text-mist">إجمالي المشاريع</p>
        </div>
        <div className="glass rounded-2xl p-5">
          <Eye className="mb-3 size-5 text-emerald-300" />
          <p className="text-3xl font-bold">{projects.filter((p) => p.published).length}</p>
          <p className="text-sm text-mist">منشورة في الموقع</p>
        </div>
        <Link href="/studio/messages" className="glass rounded-2xl p-5 transition hover:border-brand/40">
          <Inbox className="mb-3 size-5 text-brand-3" />
          <p className="text-3xl font-bold">{unread}</p>
          <p className="text-sm text-mist">رسائل غير مقروءة</p>
        </Link>
      </div>

      <h1 className="mb-4 text-xl font-bold">المشاريع</h1>
      {projects.length === 0 ? (
        <div className="glass rounded-2xl p-10 text-center text-mist">
          لا توجد مشاريع بعد.{" "}
          <Link href="/studio/projects/new" className="text-brand-2 underline">أضف أول مشروع</Link>
        </div>
      ) : (
        <ul className="space-y-3">
          {projects.map((p) => {
            const cover = p.imageType ? `/api/projects/${p.id}/image?v=${p.updatedAt.getTime()}` : p.imageUrl;
            return (
              <li key={p.id} className="glass flex flex-wrap items-center gap-4 rounded-2xl p-3">
                <div className="h-16 w-24 shrink-0 overflow-hidden rounded-xl bg-white/5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  {cover && <img src={cover} alt="" className="size-full object-cover" />}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="flex items-center gap-2 font-semibold">
                    {p.featured && <Star className="size-4 fill-amber-400 text-amber-400" />}
                    <span dir="ltr">{p.titleEn}</span>
                    {p.titleAr && <span className="text-mist">· {p.titleAr}</span>}
                  </p>
                  <p className="mt-1 truncate text-sm text-mist" dir="ltr">
                    {p.category} · {p.tech.join(", ")}
                  </p>
                </div>
                <span className={`flex items-center gap-1 rounded-full px-3 py-1 text-xs ${p.published ? "bg-emerald-400/10 text-emerald-300" : "bg-white/5 text-mist"}`}>
                  {p.published ? <Eye className="size-3" /> : <EyeOff className="size-3" />}
                  {p.published ? "منشور" : "مخفي"}
                </span>
                <div className="flex items-center gap-1">
                  <Link href={`/studio/projects/${p.id}`} className="rounded-xl p-2 text-mist hover:bg-white/10 hover:text-white" aria-label="تعديل">
                    <Pencil className="size-4" />
                  </Link>
                  <RowActions id={p.id} published={p.published} featured={p.featured} />
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}

export default function StudioHome() {
  return (
    <Suspense fallback={<Spinner />}>
      <Overview />
    </Suspense>
  );
}
