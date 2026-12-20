import { Suspense } from "react";
import { requireOwner } from "@/lib/auth";
import { ProjectForm } from "../../ProjectForm";
import { Spinner } from "../../Spinner";

async function Guarded() {
  await requireOwner();
  return <ProjectForm />;
}

export default function NewProject() {
  return (
    <>
      <h1 className="mb-6 text-2xl font-bold">إضافة مشروع جديد</h1>
      <Suspense fallback={<Spinner />}>
        <Guarded />
      </Suspense>
    </>
  );
}
