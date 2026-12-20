"use client";

import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { ArrowDown, Download, MapPin, Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { profile, ui } from "@/lib/content";
import { useLang } from "../providers/lang";
import { Magnetic } from "../ui/Magnetic";
import { ParticleField } from "../ui/ParticleField";
import { GithubIcon, LinkedinIcon } from "../ui/icons";

const code = `const developer = {
  name: "Baleegh Al-Soriehy",
  stack: ["Next.js", "TypeScript", "Prisma"],
  focus: "fast, scalable products",
  openToWork: true,
};

await developer.ship(yourIdea);`;

function RotatingRole() {
  const { lang } = useLang();
  const roles = profile.roles[lang];
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % roles.length), 2600);
    return () => clearInterval(id);
  }, [roles.length]);
  return (
    <span className="relative inline-flex h-[1.25em] overflow-hidden align-bottom">
      <AnimatePresence mode="wait">
        <motion.span
          key={roles[i % roles.length]}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-gradient whitespace-nowrap"
        >
          {roles[i % roles.length]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function TypingCode() {
  const [n, setN] = useState(0);
  useEffect(() => {
    let id: ReturnType<typeof setInterval>;
    const start = setTimeout(() => {
      id = setInterval(() => {
        setN((v) => {
          if (v >= code.length) clearInterval(id);
          return Math.min(v + 1, code.length);
        });
      }, 24);
    }, 1400);
    return () => {
      clearTimeout(start);
      clearInterval(id);
    };
  }, []);
  const shown = code.slice(0, n);
  const highlighted = shown
    .replace(/(".*?")/g, '<span class="text-emerald-300">$1</span>')
    .replace(/\b(const|await|true)\b/g, '<span class="text-brand-3">$1</span>')
    .replace(/\b(developer|ship)\b/g, '<span class="text-brand-2">$1</span>');
  return (
    <pre dir="ltr" className="min-h-[220px] overflow-hidden p-5 text-left font-mono text-[13px] leading-6 text-white/85">
      <code dangerouslySetInnerHTML={{ __html: highlighted }} />
      <span className="ms-0.5 inline-block h-4 w-2 translate-y-0.5 animate-pulse bg-brand-2" />
    </pre>
  );
}

export function Hero() {
  const { t, lang } = useLang();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const name = t(profile.name);

  return (
    <section ref={ref} id="top" className="relative flex min-h-svh items-center overflow-hidden pt-28 pb-16">
      <div className="grid-bg absolute inset-0" />
      <ParticleField />
      <div className="absolute -top-40 left-1/2 size-[700px] -translate-x-1/2 rounded-full bg-brand/20 blur-[140px]" />
      <div className="absolute -right-40 bottom-0 size-[500px] rounded-full bg-brand-2/10 blur-[120px]" />

      <motion.div style={{ y, opacity }} className="relative mx-auto grid w-full max-w-6xl items-center gap-14 px-6 lg:grid-cols-[1.25fr_1fr]">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mb-7 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-1.5 text-sm text-emerald-300"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
            </span>
            {t(ui.hero.available)}
          </motion.div>

          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="mb-3 text-lg text-mist">
            {t(ui.hero.hello)}
          </motion.p>

          <h1 key={lang} className="font-display mb-5 text-5xl leading-[1.05] font-bold tracking-tight sm:text-6xl lg:text-7xl">
            {name.split(" ").map((word, wi) => (
              <span key={wi} className="me-[0.25em] inline-block overflow-hidden pb-1">
                <motion.span
                  className="inline-block"
                  initial={{ y: "110%", rotate: 4 }}
                  animate={{ y: "0%", rotate: 0 }}
                  transition={{ duration: 0.9, delay: 0.45 + wi * 0.12, ease: [0.22, 1, 0.36, 1] }}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="font-display mb-6 text-2xl font-semibold sm:text-3xl"
          >
            <RotatingRole />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.95 }}
            className="mb-9 max-w-xl text-lg leading-relaxed text-mist"
          >
            {t(profile.summary).split(". ")[0]}.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1 }}
            className="flex flex-wrap items-center gap-4"
          >
            <Magnetic>
              <a
                href="#projects"
                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-white px-7 py-3.5 font-semibold text-ink transition hover:shadow-[0_0_40px_-5px] hover:shadow-brand"
              >
                <Sparkles className="size-4 transition group-hover:rotate-12" />
                {t(ui.hero.ctaProjects)}
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href={profile.cv}
                download
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-7 py-3.5 font-semibold transition hover:border-brand-2 hover:bg-brand-2/10"
              >
                <Download className="size-4" />
                {t(ui.hero.ctaCv)}
              </a>
            </Magnetic>
            <div className="flex items-center gap-2 ps-1">
              <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="rounded-full border border-line p-3 text-mist transition hover:-translate-y-0.5 hover:text-white">
                <GithubIcon className="size-5" />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="rounded-full border border-line p-3 text-mist transition hover:-translate-y-0.5 hover:text-[#0a66c2]">
                <LinkedinIcon className="size-5" />
              </a>
            </div>
          </motion.div>

          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3 }} className="mt-8 flex items-center gap-2 text-sm text-mist">
            <MapPin className="size-4 text-brand-2" /> {t(profile.location)}
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotateX: 15 }}
          animate={{ opacity: 1, scale: 1, rotateX: 0 }}
          transition={{ duration: 1, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative hidden lg:block"
          style={{ perspective: 1000 }}
        >
          <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-tr from-brand/30 via-transparent to-brand-2/30 blur-2xl" />
          <div className="glass relative animate-float overflow-hidden rounded-2xl shadow-2xl shadow-black/60">
            <div className="flex items-center gap-2 border-b border-line px-4 py-3">
              <span className="size-3 rounded-full bg-[#ff5f57]" />
              <span className="size-3 rounded-full bg-[#febc2e]" />
              <span className="size-3 rounded-full bg-[#28c840]" />
              <span className="ms-3 font-mono text-xs text-mist">developer.ts</span>
            </div>
            <TypingCode />
          </div>
          {[
            { label: "Next.js", cls: "-top-5 -left-6", d: 0 },
            { label: "Prisma", cls: "top-1/2 -right-8", d: 1.2 },
            { label: "TypeScript", cls: "-bottom-6 left-10", d: 2.1 },
          ].map((b) => (
            <motion.span
              key={b.label}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1, y: [0, -10, 0] }}
              transition={{ opacity: { delay: 1.6 + b.d / 3 }, scale: { delay: 1.6 + b.d / 3 }, y: { duration: 5, repeat: Infinity, delay: b.d } }}
              className={`glass absolute rounded-xl px-4 py-2 font-mono text-xs font-semibold shadow-xl ${b.cls}`}
            >
              {b.label}
            </motion.span>
          ))}
        </motion.div>
      </motion.div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-xs tracking-widest text-mist uppercase"
      >
        {t(ui.hero.scroll)}
        <ArrowDown className="size-4 animate-bounce" />
      </motion.a>
    </section>
  );
}
