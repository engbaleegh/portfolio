import { Suspense } from "react";
import { Mail } from "lucide-react";
import { requireOwner } from "@/lib/auth";
import { db } from "@/lib/db";
import { Spinner } from "../Spinner";
import { MessageActions } from "./MessageActions";

async function Inbox() {
  await requireOwner();
  const messages = await db.message.findMany({ orderBy: { createdAt: "desc" }, take: 200 });
  if (messages.length === 0) return <p className="glass rounded-2xl p-10 text-center text-mist">لا توجد رسائل بعد.</p>;
  return (
    <ul className="space-y-3">
      {messages.map((m) => (
        <li key={m.id} className={`glass rounded-2xl p-5 ${m.read ? "opacity-70" : "border-brand/40"}`}>
          <div className="mb-3 flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="flex items-center gap-2 font-semibold">
                {!m.read && <span className="size-2 rounded-full bg-brand-2" />}
                {m.name}
              </p>
              <a dir="ltr" href={`mailto:${m.email}?subject=${encodeURIComponent("Re: " + (m.subject || "Your message"))}`} className="flex items-center gap-1 text-sm text-brand-2 hover:underline">
                <Mail className="size-3" /> {m.email}
              </a>
            </div>
            <div className="flex items-center gap-2">
              <time className="text-xs text-mist" dir="ltr">{m.createdAt.toISOString().slice(0, 16).replace("T", " ")}</time>
              <MessageActions id={m.id} read={m.read} />
            </div>
          </div>
          {m.subject && <p className="mb-1 font-medium">{m.subject}</p>}
          <p className="whitespace-pre-wrap text-white/80">{m.body}</p>
        </li>
      ))}
    </ul>
  );
}

export default function MessagesPage() {
  return (
    <>
      <h1 className="mb-6 text-2xl font-bold">الرسائل الواردة</h1>
      <Suspense fallback={<Spinner />}>
        <Inbox />
      </Suspense>
    </>
  );
}
