"use client";

import { Reveal } from "./Reveal";

export function SectionHeading({ kicker, title, index }: { kicker: string; title: string; index: string }) {
  return (
    <Reveal className="mb-14 max-w-3xl">
      <div className="mb-4 flex items-center gap-3 font-mono text-xs tracking-[0.25em] text-brand-2 uppercase rtl:font-sans rtl:text-sm rtl:tracking-normal">
        <span className="text-mist">{index}</span>
        <span className="h-px w-10 bg-gradient-to-r from-brand-2 to-transparent rtl:bg-gradient-to-l" />
        {kicker}
      </div>
      <h2 className="font-display text-4xl leading-tight font-bold tracking-tight text-balance sm:text-5xl">{title}</h2>
    </Reveal>
  );
}
