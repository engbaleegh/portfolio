"use client";

import { MailCheck, MailOpen, Trash2 } from "lucide-react";
import { useTransition } from "react";
import { deleteMessage, markRead } from "@/app/actions/messages";

export function MessageActions({ id, read }: { id: string; read: boolean }) {
  const [pending, start] = useTransition();
  return (
    <>
      <button disabled={pending} onClick={() => start(() => markRead(id, !read))} className="rounded-xl p-2 text-mist hover:bg-white/10 hover:text-white" title={read ? "تعليم كغير مقروءة" : "تعليم كمقروءة"}>
        {read ? <MailOpen className="size-4" /> : <MailCheck className="size-4" />}
      </button>
      <button
        disabled={pending}
        onClick={() => confirm("حذف الرسالة؟") && start(() => deleteMessage(id))}
        className="rounded-xl p-2 text-rose-300 hover:bg-rose-500/10"
        title="حذف"
      >
        <Trash2 className="size-4" />
      </button>
    </>
  );
}
