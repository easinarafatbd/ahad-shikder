"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Check, Copy, Linkedin, Mail, MapPin } from "lucide-react";
import { profile } from "@/data/profile";
import { MagneticButton, Reveal, Sparkles } from "@/components/ui";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  };

  return (
    <section id="contact" className="px-4 pb-24 md:px-6 md:pb-32">
      <Reveal className="mx-auto max-w-6xl">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-indigo-600 via-violet-600 to-emerald-500 px-6 py-16 text-center text-white md:px-14 md:py-24">
          <div aria-hidden className="grid-bg absolute inset-0 opacity-40 [--line:rgba(255,255,255,0.14)]" />
          <Sparkles count={10} />
          <motion.div
            aria-hidden
            animate={{ scale: [1, 1.15, 1], opacity: [0.35, 0.55, 0.35] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute left-1/2 top-1/2 h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/20 blur-[120px]"
          />

          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" /> Available for opportunities
            </span>
            <h2 className="mx-auto mt-6 max-w-3xl text-balance text-4xl font-extrabold leading-[1.05] tracking-[-0.035em] md:text-6xl">
              Let&apos;s build something sustainable together
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-pretty text-[15px] leading-relaxed text-white/80 md:text-lg">
              Open to project coordination, sustainability and research roles — and always happy to talk about circular economy
              and community work.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <MagneticButton
                href={`mailto:${profile.email}`}
                className="group inline-flex items-center gap-2 rounded-2xl bg-white px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-xl shadow-indigo-900/30"
              >
                <Mail size={16} /> Send an email
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </MagneticButton>
              <MagneticButton
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-2xl border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur"
              >
                <Linkedin size={16} /> LinkedIn
              </MagneticButton>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-sm text-white/80">
              <button
                onClick={copy}
                className="inline-flex items-center gap-2 rounded-xl bg-black/15 px-3.5 py-2 font-medium backdrop-blur transition-colors hover:bg-black/25"
              >
                {profile.email}
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={copied ? "y" : "n"}
                    initial={{ opacity: 0, scale: 0.6 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.6 }}
                  >
                    {copied ? <Check size={15} className="text-emerald-300" /> : <Copy size={15} />}
                  </motion.span>
                </AnimatePresence>
              </button>
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={14} /> {profile.location}
              </span>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
