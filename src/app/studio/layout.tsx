import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Studio",
  robots: { index: false, follow: false, nocache: true },
};

export default function StudioRoot({ children }: { children: React.ReactNode }) {
  return (
    <div dir="rtl" lang="ar" className="min-h-svh bg-ink font-sans [font-family:var(--font-arabic),var(--font-inter)]">
      {children}
    </div>
  );
}
