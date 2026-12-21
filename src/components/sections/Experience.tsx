"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { Briefcase, GraduationCap } from "lucide-react";
import { useRef } from "react";
import { timeline, ui } from "@/lib/content";
import { useLang } from "../providers/lang";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

export function Experience() {
  const { t, lang } = useLang();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 25 });

  return (
    <section id="experience" className="relative mx-auto max-w-6xl px-6 py-28">
      <SectionHeading index="03" kicker={t(ui.experience.kicker)} title={t(ui.experience.title)} />

      <div ref={ref} className="relative ps-12 sm:ps-16">
        <div className="absolute top-0 bottom-0 start-4 w-px bg-white/10 sm:start-6" />
        <motion.div style={{ scaleY }} className="absolute top-0 bottom-0 start-4 w-px origin-top bg-gradient-to-b from-brand via-brand-2 to-brand-3 sm:start-6" />

        <div className="space-y-12">
          {timeline.map((item, i) => {
            const Icon = item.kind === "work" ? Briefcase : GraduationCap;
            return (
              <Reveal key={i} delay={0.1} className="relative">
                <span className="absolute top-7 -start-[50px] flex size-9 items-center justify-center rounded-full border border-brand/50 bg-ink shadow-[0_0_25px] shadow-brand/50 sm:-start-[58px]">
                  <Icon className="size-4 text-brand-2" />
                </span>
                <div className="glass rounded-3xl p-7 sm:p-9">
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h3 className="font-display text-2xl font-semibold">{t(item.title)}</h3>
                      <p className="mt-1 text-brand-2">{t(item.org)}</p>
                    </div>
                    {item.period && <span className="rounded-full border border-line bg-white/5 px-4 py-1.5 font-mono text-sm text-mist">{t(item.period)}</span>}
                  </div>
                  <ul className="space-y-3">
                    {item.points[lang].map((p, pi) => (
                      <motion.li
                        key={pi}
                        initial={{ opacity: 0, x: lang === "ar" ? 16 : -16 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 + pi * 0.08 }}
                        className="flex gap-3 text-white/80"
                      >
                        <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-brand-2" />
                        {p}
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
