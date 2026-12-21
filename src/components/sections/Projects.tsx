"use client";

import { AnimatePresence, LayoutGroup, motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { ArrowUpRight, Code2, ExternalLink, Star, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import type { PublicProject } from "@/lib/projects";
import { ui } from "@/lib/content";
import { useLang } from "../providers/lang";
import { SectionHeading } from "../ui/SectionHeading";

function Cover({ p, className = "" }: { p: PublicProject; className?: string }) {
  if (p.cover) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={p.cover} alt={p.titleEn} loading="lazy" className={`size-full object-cover ${className}`} />;
  }
  // Generated artwork when no screenshot was uploaded
  const hue = [...p.slug].reduce((a, c) => a + c.charCodeAt(0), 0) % 360;
  return (
    <div
      className={`relative flex size-full items-center justify-center overflow-hidden ${className}`}
      style={{ background: `radial-gradient(circle at 30% 20%, hsl(${hue} 80% 60% / .55), transparent 55%), radial-gradient(circle at 80% 90%, hsl(${(hue + 120) % 360} 80% 55% / .45), transparent 50%), #0c0c16` }}
    >
      <div className="grid-bg absolute inset-0 opacity-60" />
      <span dir="ltr" className="font-display relative px-6 text-center text-2xl font-bold text-[#fff]/90">{p.titleEn}</span>
    </div>
  );
}

function TiltCard({ p, onOpen }: { p: PublicProject; onOpen: () => void }) {
  const { t, lang } = useLang();
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], [8, -8]), { stiffness: 200, damping: 20 });
  const ry = useSpring(useTransform(mx, [0, 1], [-8, 8]), { stiffness: 200, damping: 20 });
  const glareX = useTransform(mx, (v) => `${v * 100}%`);
  const glareY = useTransform(my, (v) => `${v * 100}%`);
  const glare = useTransform([glareX, glareY], ([x, y]) => `radial-gradient(500px circle at ${x} ${y}, rgba(255,255,255,.10), transparent 40%)`);
  const title = lang === "ar" && p.titleAr ? p.titleAr : p.titleEn;
  const summary = lang === "ar" && p.summaryAr ? p.summaryAr : p.summaryEn;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 1000 }}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width);
        my.set((e.clientY - r.top) / r.height);
      }}
      onPointerLeave={() => {
        mx.set(0.5);
        my.set(0.5);
      }}
      className="group glass relative cursor-pointer overflow-hidden rounded-3xl"
      onClick={onOpen}
    >
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: glare }}
      />
      <div className="relative aspect-[16/10] overflow-hidden">
        <Cover p={p} className="transition duration-700 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
        {p.featured && (
          <span className="absolute top-4 start-4 inline-flex items-center gap-1 rounded-full bg-amber-400/90 px-3 py-1 text-xs font-bold text-[#06060b]">
            <Star className="size-3 fill-[#06060b]" /> {t(ui.projects.featured)}
          </span>
        )}
        <span className="absolute top-4 end-4 rounded-full border border-[#fff]/15 bg-black/40 px-3 py-1 text-xs text-[#fff] backdrop-blur">{p.category}</span>
      </div>
      <div className="relative p-6">
        <h3 className="font-display mb-2 flex items-start justify-between gap-3 text-xl font-semibold">
          {title}
          <ArrowUpRight className="size-5 shrink-0 text-mist transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-brand-2 rtl:-scale-x-100" />
        </h3>
        <p className="mb-5 line-clamp-2 text-sm leading-relaxed text-mist">{summary}</p>
        <ul dir="ltr" className="flex flex-wrap gap-1.5 rtl:justify-end">
          {p.tech.slice(0, 5).map((s) => (
            <li key={s} className="rounded-md bg-white/5 px-2 py-1 font-mono text-[11px] text-white/70">{s}</li>
          ))}
          {p.tech.length > 5 && <li className="rounded-md bg-white/5 px-2 py-1 font-mono text-[11px] text-white/50">+{p.tech.length - 5}</li>}
        </ul>
      </div>
    </motion.article>
  );
}

function ProjectModal({ p, onClose }: { p: PublicProject; onClose: () => void }) {
  const { t, lang } = useLang();
  const title = lang === "ar" && p.titleAr ? p.titleAr : p.titleEn;
  const summary = lang === "ar" && p.summaryAr ? p.summaryAr : p.summaryEn;
  const highlights = lang === "ar" && p.highlightsAr.length ? p.highlightsAr : p.highlightsEn;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[80] flex items-end justify-center bg-black/70 p-0 backdrop-blur-md sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal
        aria-label={title}
        initial={{ y: 60, opacity: 0, scale: 0.96 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 60, opacity: 0, scale: 0.96 }}
        transition={{ type: "spring", stiffness: 260, damping: 28 }}
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[92svh] w-full max-w-3xl overflow-y-auto rounded-t-3xl border border-line bg-ink-2 sm:rounded-3xl"
      >
        <button onClick={onClose} aria-label={t(ui.projects.close)} className="absolute top-4 end-4 z-10 rounded-full bg-black/50 p-2 text-[#fff] backdrop-blur transition hover:bg-black/70">
          <X className="size-5" />
        </button>
        <div className="aspect-[16/8]">
          <Cover p={p} />
        </div>
        <div className="p-7 sm:p-9">
          <p className="mb-2 font-mono text-xs tracking-widest text-brand-2 uppercase">{p.category}</p>
          <h3 className="font-display mb-4 text-3xl font-bold">{title}</h3>
          <p className="mb-7 leading-relaxed text-white/80">{summary}</p>
          {highlights.length > 0 && (
            <>
              <h4 className="mb-3 font-semibold">{t(ui.projects.highlights)}</h4>
              <ul className="mb-7 space-y-2">
                {highlights.map((h, i) => (
                  <li key={i} className="flex gap-3 text-white/75">
                    <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-brand-2" /> {h}
                  </li>
                ))}
              </ul>
            </>
          )}
          <h4 className="mb-3 font-semibold">{t(ui.projects.stack)}</h4>
          <ul dir="ltr" className="mb-8 flex flex-wrap gap-2 rtl:justify-end">
            {p.tech.map((s) => (
              <li key={s} className="rounded-full border border-line bg-white/5 px-3 py-1.5 text-sm">{s}</li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-3">
            {p.liveUrl && (
              <a href={p.liveUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-ink transition hover:opacity-85">
                <ExternalLink className="size-4" /> {t(ui.projects.live)}
              </a>
            )}
            {p.repoUrl && (
              <a href={p.repoUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 font-semibold transition hover:border-brand-2">
                <Code2 className="size-4" /> {t(ui.projects.code)}
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function Projects({ projects }: { projects: PublicProject[] }) {
  const { t } = useLang();
  const [filter, setFilter] = useState("all");
  const [open, setOpen] = useState<PublicProject | null>(null);
  const categories = useMemo(() => ["all", ...Array.from(new Set(projects.map((p) => p.category)))], [projects]);
  const visible = filter === "all" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="relative mx-auto max-w-6xl px-6 py-28">
      <SectionHeading index="04" kicker={t(ui.projects.kicker)} title={t(ui.projects.title)} />

      {categories.length > 2 && (
        <LayoutGroup>
          <div className="mb-10 flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setFilter(c)}
                className={`relative rounded-full px-5 py-2 text-sm transition ${filter === c ? "text-ink" : "text-mist hover:text-white"}`}
              >
                {filter === c && <motion.span layoutId="filter-pill" className="absolute inset-0 -z-10 rounded-full bg-white" />}
                {c === "all" ? t(ui.projects.all) : c}
              </button>
            ))}
          </div>
        </LayoutGroup>
      )}

      {projects.length === 0 ? (
        <p className="glass rounded-3xl p-10 text-center text-mist">{t(ui.projects.empty)}</p>
      ) : (
        <motion.div layout className={`grid gap-6 md:grid-cols-2 ${projects.length >= 3 ? "lg:grid-cols-3" : ""}`}>
          <AnimatePresence mode="popLayout">
            {visible.map((p) => (
              <TiltCard key={p.id} p={p} onOpen={() => setOpen(p)} />
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      <AnimatePresence>{open && <ProjectModal p={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </section>
  );
}
