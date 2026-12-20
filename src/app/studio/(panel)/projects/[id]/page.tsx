import { notFound } from "next/navigation";
import { Suspense } from "react";
import { requireOwner } from "@/lib/auth";
import { db } from "@/lib/db";
import { ProjectForm } from "../../ProjectForm";
import { Spinner } from "../../Spinner";

async function Editor({ params }: { params: Promise<{ id: string }> }) {
  await requireOwner();
  const { id } = await params;
  const p = await db.project.findUnique({ where: { id }, omit: { image: true } });
  if (!p) notFound();
  const cover = p.imageType ? `/api/projects/${p.id}/image?v=${p.updatedAt.getTime()}` : p.imageUrl;
  return <ProjectForm project={{ ...p, cover }} />;
}

export default function EditProject(props: PageProps<"/studio/projects/[id]">) {
  return (
    <>
      <h1 className="mb-6 text-2xl font-bold">تعديل المشروع</h1>
      <Suspense fallback={<Spinner />}>
        <Editor params={props.params} />
      </Suspense>
    </>
  );
}
