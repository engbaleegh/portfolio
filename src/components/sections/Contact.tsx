"use client";

import { AnimatePresence, motion } from "motion/react";
import { Check, Loader2, Mail, Phone, Send } from "lucide-react";
import { useActionState } from "react";
import { sendMessage, type ContactState } from "@/app/actions/contact";
import { profile, ui } from "@/lib/content";
import { useLang } from "../providers/lang";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";
import { GithubIcon, LinkedinIcon } from "../ui/icons";

const field =
  "w-full rounded-2xl border border-line bg-white/[0.03] px-5 py-3.5 text-white placeholder:text-mist/60 outline-none transition focus:border-brand/70 focus:bg-white/[0.05] focus:ring-4 focus:ring-brand/15";

export function Contact() {
  const { t } = useLang();
  const [state, action, pending] = useActionState<ContactState, FormData>(sendMessage, null);

  const channels = [
    { icon: Mail, label: profile.email, href: `mailto:${profile.email}` },
    { icon: Phone, label: profile.phone, href: `tel:${profile.phone}` },
    { icon: LinkedinIcon, label: "linkedin.com/in/engbaleegh", href: profile.linkedin },
    { icon: GithubIcon, label: "github.com/engbaleegh", href: profile.github },
  ];

  return (
    <section id="contact" className="relative mx-auto max-w-6xl px-6 py-28">
      <div className="absolute inset-x-0 top-1/3 -z-10 mx-auto h-72 max-w-3xl rounded-full bg-brand/20 blur-[120px]" />
      <SectionHeading index="06" kicker={t(ui.contact.kicker)} title={t(ui.contact.title)} />

      <div className="grid gap-8 lg:grid-cols-[1fr_1.3fr]">
        <Reveal className="space-y-4">
          <p className="mb-8 text-lg leading-relaxed text-mist">{t(ui.contact.text)}</p>
          {channels.map(({ icon: Icon, label, href }) => (
            <a
              key={href}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className="glass group flex items-center gap-4 rounded-2xl p-4 transition hover:-translate-y-0.5 hover:border-brand/40"
            >
              <span className="rounded-xl bg-white/5 p-3 transition group-hover:bg-brand/20">
                <Icon className="size-5" />
              </span>
              <span dir="ltr" className="text-white/85">{label}</span>
            </a>
          ))}
        </Reveal>

        <Reveal delay={0.15}>
          <form action={action} className="glass relative overflow-hidden rounded-3xl p-7 sm:p-9">
            <div className="grid gap-4 sm:grid-cols-2">
              <input name="name" required minLength={2} placeholder={t(ui.contact.name)} className={field} />
              <input name="email" type="email" required placeholder={t(ui.contact.email)} className={field} />
            </div>
            <input name="subject" placeholder={t(ui.contact.subject)} className={`${field} mt-4`} />
            <textarea name="body" required minLength={10} rows={6} placeholder={t(ui.contact.message)} className={`${field} mt-4 resize-none`} />
            <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

            <button
              disabled={pending}
              className="group mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-brand to-brand-2 px-6 py-4 font-semibold text-[#fff] transition hover:shadow-[0_0_40px_-8px] hover:shadow-brand disabled:opacity-60"
            >
              {pending ? <Loader2 className="size-5 animate-spin" /> : <Send className="size-5 transition group-hover:translate-x-1 rtl:-scale-x-100" />}
              {pending ? t(ui.contact.sending) : t(ui.contact.send)}
            </button>

            <AnimatePresence>
              {state && (
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className={`mt-4 flex items-center gap-2 text-sm ${state.ok ? "text-emerald-300" : "text-rose-300"}`}
                >
                  {state.ok && <Check className="size-4" />}
                  {state.ok ? t(ui.contact.sent) : t(ui.contact.error)}
                </motion.p>
              )}
            </AnimatePresence>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
