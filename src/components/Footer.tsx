"use client";

import { profile, ui } from "@/lib/content";
import { useLang } from "./providers/lang";

export function Footer() {
  const { t } = useLang();
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-10 text-sm text-mist sm:flex-row">
        <div className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.svg" alt="" className="size-7" />
          <span>© {t(profile.name)}</span>
        </div>
        <p>{t(ui.footer.rights)}</p>
      </div>
    </footer>
  );
}
