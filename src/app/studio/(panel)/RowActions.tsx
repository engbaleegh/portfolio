"use client";

import { Eye, EyeOff, Loader2, Star, Trash2 } from "lucide-react";
import { useTransition } from "react";
import { deleteProject, toggleFeatured, togglePublished } from "@/app/actions/projects";

export function RowActions({ id, published, featured }: { id: string; published: boolean; featured: boolean }) {
  const [pending, start] = useTransition();
  const btn = "rounded-xl p-2 text-mist hover:bg-white/10 hover:text-white disabled:opacity-40";
  return (
    <>
      <button disabled={pending} className={btn} onClick={() => start(() => toggleFeatured(id, !featured))} aria-label="تمييز" title={featured ? "إلغاء التمييز" : "تمييز"}>
        <Star className={`size-4 ${featured ? "fill-amber-400 text-amber-400" : ""}`} />
      </button>
      <button disabled={pending} className={btn} onClick={() => start(() => togglePublished(id, !published))} aria-label="نشر/إخفاء" title={published ? "إخفاء من الموقع" : "نشر في الموقع"}>
        {published ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
      </button>
      <button
        disabled={pending}
        className="rounded-xl p-2 text-rose-300 hover:bg-rose-500/10 disabled:opacity-40"
        onClick={() => {
          if (confirm("حذف هذا المشروع نهائياً؟")) start(() => deleteProject(id));
        }}
        aria-label="حذف"
      >
        {pending ? <Loader2 className="size-4 animate-spin" /> : <Trash2 className="size-4" />}
      </button>
    </>
  );
}
