"use client";

import { motion } from "motion/react";
import { profile, stats, languages, ui } from "@/lib/content";
import { useLang } from "../providers/lang";
import { Counter } from "../ui/Counter";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";
import { trackSpotlight } from "../ui/spotlight";

export function About() {
  const { t } = useLang();
  return (
    <section id="about" className="relative mx-auto max-w-6xl px-6 py-28">
      <SectionHeading index="01" kicker={t(ui.about.kicker)} title={t(ui.about.title)} />

      <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <Reveal className="glass spotlight rounded-3xl p-8 sm:p-10" onPointerMove={trackSpotlight}>
          <p className="text-lg leading-loose text-white/85">{t(profile.summary)}</p>
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {languages.map((l) => (
              <div key={l.name.en}>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="font-medium">{t(l.name)}</span>
                  <span className="text-mist">{t(l.level)}</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-white/5">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${l.pct}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full rounded-full bg-gradient-to-r from-brand to-brand-2"
                  />
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <div className="grid grid-cols-2 gap-4">
          {stats.map((s, i) => (
            <Reveal
              key={s.label.en}
              delay={i * 0.08}
              onPointerMove={trackSpotlight}
              className="glass spotlight flex flex-col justify-between rounded-3xl p-6"
            >
              <div className="font-display text-4xl font-bold text-gradient sm:text-5xl">
                <Counter to={s.value} suffix={s.suffix} />
              </div>
              <p className="mt-3 text-sm leading-snug text-mist">{t(s.label)}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
