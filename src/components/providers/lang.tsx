"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { Lang } from "@/lib/content";

type Localized = { en: string; ar: string };
type Ctx = { lang: Lang; setLang: (l: Lang) => void; toggle: () => void; t: (v: Localized) => string };

const LangContext = createContext<Ctx | null>(null);

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    const saved = window.localStorage.getItem("lang");
    const initial: Lang = saved === "ar" || saved === "en" ? saved : navigator.language.startsWith("ar") ? "ar" : "en";
    // eslint-disable-next-line react-hooks/set-state-in-effect -- sync from browser-only storage after hydration
    setLangState(initial);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    window.localStorage.setItem("lang", l);
  }, []);

  const value = useMemo<Ctx>(
    () => ({
      lang,
      setLang,
      toggle: () => setLang(lang === "en" ? "ar" : "en"),
      t: (v) => v[lang] || v.en,
    }),
    [lang, setLang],
  );

  return <LangContext value={value}>{children}</LangContext>;
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used inside LangProvider");
  return ctx;
}
