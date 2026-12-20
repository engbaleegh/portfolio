import Link from "next/link";
import { ExternalLink, FolderKanban, Inbox, LogOut, Plus } from "lucide-react";
import { logout } from "@/app/actions/auth";

export default function PanelLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
      <header className="glass mb-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl px-4 py-3">
        <Link href="/studio" className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.svg" alt="" className="size-9" />
          <span className="font-bold">لوحة التحكم</span>
        </Link>
        <nav className="flex flex-wrap items-center gap-1 text-sm">
          <Link href="/studio" className="flex items-center gap-2 rounded-xl px-3 py-2 text-mist hover:bg-white/5 hover:text-white">
            <FolderKanban className="size-4" /> المشاريع
          </Link>
          <Link href="/studio/messages" className="flex items-center gap-2 rounded-xl px-3 py-2 text-mist hover:bg-white/5 hover:text-white">
            <Inbox className="size-4" /> الرسائل
          </Link>
          <Link href="/studio/projects/new" className="flex items-center gap-2 rounded-xl bg-white px-3 py-2 font-semibold text-ink">
            <Plus className="size-4" /> مشروع جديد
          </Link>
          <a href="/" target="_blank" className="flex items-center gap-2 rounded-xl px-3 py-2 text-mist hover:text-white">
            <ExternalLink className="size-4" /> الموقع
          </a>
          <form action={logout}>
            <button className="flex items-center gap-2 rounded-xl px-3 py-2 text-rose-300 hover:bg-rose-500/10">
              <LogOut className="size-4" /> خروج
            </button>
          </form>
        </nav>
      </header>
      {children}
    </div>
  );
}
