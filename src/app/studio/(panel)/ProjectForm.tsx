"use client";

import { ImagePlus, Loader2, Save } from "lucide-react";
import Link from "next/link";
import { useActionState, useRef, useState } from "react";
import { saveProject, type ProjectFormState } from "@/app/actions/projects";

export type ProjectInput = {
  id?: string;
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
  imageUrl: string | null;
  cover: string | null;
  featured: boolean;
  published: boolean;
  order: number;
};

const input = "w-full rounded-xl border border-line bg-white/[0.04] px-4 py-3 outline-none transition focus:border-brand focus:ring-4 focus:ring-brand/15";

/** Resize and convert the picked screenshot to WebP in the browser before upload. */
async function compress(file: File): Promise<File> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, 1600 / bitmap.width);
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  const blob = await new Promise<Blob>((res) => canvas.toBlob((b) => res(b!), "image/webp", 0.82));
  return new File([blob], file.name.replace(/\.\w+$/, "") + ".webp", { type: "image/webp" });
}

function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium">{label}</span>
      {children}
      {hint && <span className="mt-1.5 block text-xs text-mist">{hint}</span>}
    </label>
  );
}

export function ProjectForm({ project }: { project?: ProjectInput }) {
  const action = saveProject.bind(null, project?.id ?? null);
  const [state, formAction, pending] = useActionState<ProjectFormState, FormData>(action, null);
  const [preview, setPreview] = useState<string | null>(project?.cover ?? null);
  const fileRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);

  async function onPick(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (!f) return;
    setBusy(true);
    try {
      const small = await compress(f);
      const dt = new DataTransfer();
      dt.items.add(small);
      e.target.files = dt.files;
      setPreview(URL.createObjectURL(small));
    } finally {
      setBusy(false);
    }
  }

  return (
    <form action={formAction} className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
      <div className="glass space-y-5 rounded-3xl p-6 sm:p-8">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="اسم المشروع (English) *">
            <input dir="ltr" name="titleEn" required defaultValue={project?.titleEn} className={input} placeholder="E-Commerce Web Application" />
          </Field>
          <Field label="اسم المشروع (عربي)">
            <input name="titleAr" defaultValue={project?.titleAr} className={input} placeholder="متجر إلكتروني" />
          </Field>
        </div>
        <Field label="وصف مختصر (English) *">
          <textarea dir="ltr" name="summaryEn" required rows={3} defaultValue={project?.summaryEn} className={`${input} resize-y`} />
        </Field>
        <Field label="وصف مختصر (عربي)">
          <textarea name="summaryAr" rows={3} defaultValue={project?.summaryAr} className={`${input} resize-y`} />
        </Field>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="أبرز النقاط (English)" hint="كل نقطة في سطر">
            <textarea dir="ltr" name="highlightsEn" rows={5} defaultValue={project?.highlightsEn.join("\n")} className={`${input} resize-y`} />
          </Field>
          <Field label="أبرز النقاط (عربي)" hint="كل نقطة في سطر">
            <textarea name="highlightsAr" rows={5} defaultValue={project?.highlightsAr.join("\n")} className={`${input} resize-y`} />
          </Field>
        </div>
        <Field label="التقنيات المستخدمة" hint="افصل بينها بفاصلة: Next.js, Prisma, Stripe">
          <input dir="ltr" name="tech" defaultValue={project?.tech.join(", ")} className={input} />
        </Field>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="رابط العرض المباشر">
            <input dir="ltr" name="liveUrl" type="url" defaultValue={project?.liveUrl ?? ""} className={input} placeholder="https://" />
          </Field>
          <Field label="رابط الكود (GitHub)">
            <input dir="ltr" name="repoUrl" type="url" defaultValue={project?.repoUrl ?? ""} className={input} placeholder="https://github.com/..." />
          </Field>
        </div>
      </div>

      <div className="space-y-6">
        <div className="glass space-y-4 rounded-3xl p-6">
          <span className="block text-sm font-medium">صورة المشروع</span>
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-2xl border border-dashed border-white/20 bg-white/[0.03] transition hover:border-brand"
          >
            {preview ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={preview} alt="" className="size-full object-cover" />
            ) : (
              <span className="flex flex-col items-center gap-2 text-sm text-mist">
                <ImagePlus className="size-8" /> اضغط لرفع صورة
              </span>
            )}
            {busy && <Loader2 className="absolute size-8 animate-spin" />}
          </button>
          <input ref={fileRef} name="image" type="file" accept="image/png,image/jpeg,image/webp" className="hidden" onChange={onPick} />
          <Field label="أو رابط صورة خارجي">
            <input dir="ltr" name="imageUrl" type="url" defaultValue={project?.imageUrl ?? ""} className={input} placeholder="https://..." />
          </Field>
          {project?.cover && (
            <label className="flex items-center gap-2 text-sm text-mist">
              <input type="checkbox" name="removeImage" className="accent-rose-400" /> حذف الصورة المرفوعة
            </label>
          )}
        </div>

        <div className="glass space-y-4 rounded-3xl p-6">
          <Field label="التصنيف *" hint="يظهر كفلتر في الموقع، مثل: E-commerce, SaaS, Dashboard">
            <input dir="ltr" name="category" required defaultValue={project?.category ?? "Full Stack"} className={input} />
          </Field>
          <Field label="الترتيب" hint="الأصغر يظهر أولاً">
            <input dir="ltr" name="order" type="number" min={0} defaultValue={project?.order ?? 0} className={input} />
          </Field>
          <label className="flex items-center gap-3">
            <input type="checkbox" name="published" defaultChecked={project?.published ?? true} className="size-4 accent-emerald-400" /> منشور في الموقع
          </label>
          <label className="flex items-center gap-3">
            <input type="checkbox" name="featured" defaultChecked={project?.featured ?? false} className="size-4 accent-amber-400" /> مشروع مميز (يظهر أولاً بشارة)
          </label>
        </div>

        {state?.error && <p className="rounded-2xl bg-rose-500/10 p-4 text-sm text-rose-300" dir="ltr">{state.error}</p>}

        <div className="flex gap-3">
          <button disabled={pending || busy} className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-gradient-to-l from-brand to-brand-2 py-3.5 font-semibold text-[#fff] disabled:opacity-60">
            {pending ? <Loader2 className="size-4 animate-spin" /> : <Save className="size-4" />} حفظ
          </button>
          <Link href="/studio" className="rounded-2xl border border-line px-6 py-3.5 text-mist hover:text-white">إلغاء</Link>
        </div>
      </div>
    </form>
  );
}
