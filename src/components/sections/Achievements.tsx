"use client";

import { Gauge, LayoutDashboard, Lock, ShoppingCart, Smartphone, type LucideIcon } from "lucide-react";
import { achievements, ui } from "@/lib/content";
import { useLang } from "../providers/lang";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";
import { trackSpotlight } from "../ui/spotlight";

const icons: Record<string, LucideIcon> = { ShoppingCart, LayoutDashboard, Gauge, Lock, Smartphone };

export function Achievements() {
  const { t } = useLang();
  return (
    <section className="relative mx-auto max-w-6xl px-6 py-28">
      <SectionHeading index="05" kicker={t(ui.achievements.kicker)} title={t(ui.achievements.title)} />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
        {achievements.map((a, i) => {
          const Icon = icons[a.icon];
          return (
            <Reveal
              key={i}
              delay={i * 0.08}
              onPointerMove={trackSpotlight}
              className={`glass spotlight group rounded-3xl p-6 ${i < 2 ? "lg:col-span-1" : ""}`}
            >
              <div className="mb-5 flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand/30 to-brand-2/20 transition duration-500 group-hover:rotate-6 group-hover:scale-110">
                <Icon className="size-6" />
              </div>
              <p className="leading-relaxed text-white/80">{t(a.text)}</p>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
