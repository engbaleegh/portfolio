"use client";

import { motion } from "motion/react";
import { Database, GitBranch, Layers, LayoutDashboard, Palette, ShieldCheck, type LucideIcon } from "lucide-react";
import { marquee, skillGroups, ui } from "@/lib/content";
import { useLang } from "../providers/lang";
import { SectionHeading } from "../ui/SectionHeading";
import { trackSpotlight } from "../ui/spotlight";

const icons: Record<string, LucideIcon> = { Layers, Palette, Database, ShieldCheck, GitBranch, LayoutDashboard };
const accents = [
  "from-brand/40 to-brand-2/10",
  "from-brand-3/40 to-brand/10",
  "from-brand-2/40 to-emerald-400/10",
  "from-amber-400/30 to-brand-3/10",
  "from-emerald-400/30 to-brand-2/10",
  "from-brand/40 to-brand-3/10",
];

export function Skills() {
  const { t } = useLang();
  return (
    <section id="skills" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading index="02" kicker={t(ui.skills.kicker)} title={t(ui.skills.title)} />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((g, i) => {
            const Icon = icons[g.icon];
            return (
              <motion.div
                key={g.key}
                initial={{ opacity: 0, y: 40, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: (i % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -6 }}
                onPointerMove={trackSpotlight}
                className={`glass spotlight group relative overflow-hidden rounded-3xl p-7 ${i === 0 ? "lg:col-span-2" : ""} ${i === skillGroups.length - 1 ? "sm:col-span-2 lg:col-span-3" : ""}`}
              >
                <div className={`absolute -top-16 -right-16 size-40 rounded-full bg-gradient-to-br ${accents[i]} opacity-60 blur-2xl transition duration-500 group-hover:scale-150`} />
                <div className="relative">
                  <div className="mb-5 inline-flex rounded-2xl border border-line bg-white/5 p-3">
                    <Icon className="size-6 text-brand-2" />
                  </div>
                  <h3 className="font-display mb-4 text-xl font-semibold">{t(g.title)}</h3>
                  <ul className="flex flex-wrap gap-2">
                    {g.items.map((s) => (
                      <li
                        key={s}
                        dir="ltr"
                        className="rounded-full border border-line bg-white/[0.03] px-3 py-1.5 text-sm text-white/80 transition group-hover:border-white/15"
                      >
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <div dir="ltr" className="mask-fade-x relative mt-20 overflow-hidden py-4">
        <div className="flex w-max animate-marquee gap-4 hover:[animation-play-state:paused]">
          {[...marquee, ...marquee].map((m, i) => (
            <span key={i} className="font-display rounded-2xl border border-line bg-white/[0.03] px-6 py-3 text-lg font-semibold whitespace-nowrap text-white/70">
              {m}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
