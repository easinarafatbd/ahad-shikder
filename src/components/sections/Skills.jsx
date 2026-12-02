"use client";

import { motion } from "motion/react";
import { Languages, Sparkles as SparkIcon, Target } from "lucide-react";
import { interests, languages, profile, skills } from "@/data/profile";
import { Reveal, SectionHeading } from "@/components/ui";

const ease = [0.22, 1, 0.36, 1];

export default function Skills() {
  return (
    <section id="skills" className="relative px-4 pb-24 md:px-6 md:pb-32">
      <SectionHeading
        eyebrow="Skills & languages"
        title="The toolkit behind the work"
        text="Organisational, technical and people skills built in study, business and community life."
      />

      <div className="mx-auto mt-14 grid max-w-6xl gap-4 lg:grid-cols-3">
        {/* Languages */}
        <Reveal className="card-shadow rounded-3xl border border-slate-200/70 bg-white p-7">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white shadow-lg">
              <Languages size={20} />
            </span>
            <h3 className="text-lg font-extrabold tracking-tight text-slate-950">Languages</h3>
          </div>
          <div className="mt-6 space-y-5">
            {languages.map((l, i) => (
              <div key={l.name}>
                <div className="flex items-baseline justify-between">
                  <span className="text-[15px] font-bold text-slate-900">{l.name}</span>
                  <span className="text-xs font-semibold text-slate-500">{l.level}</span>
                </div>
                <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-slate-100">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${l.value}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: 0.2 + i * 0.15, ease }}
                    className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-violet-500 to-emerald-400"
                  />
                </div>
              </div>
            ))}
          </div>
          <p className="mt-5 text-xs leading-relaxed text-slate-400">
            Finnish: listening A2 · reading B1 · speaking & writing A2 (CEFR)
          </p>
        </Reveal>

        {/* Skills cloud */}
        <Reveal delay={0.08} className="card-shadow rounded-3xl border border-slate-200/70 bg-white p-7 lg:col-span-2">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-indigo-500 to-sky-500 text-white shadow-lg">
              <SparkIcon size={20} />
            </span>
            <h3 className="text-lg font-extrabold tracking-tight text-slate-950">Skills</h3>
          </div>
          <div className="mt-6 flex flex-wrap gap-2.5">
            {skills.map((s, i) => (
              <motion.span
                key={s}
                initial={{ opacity: 0, scale: 0.85, y: 8 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 260, damping: 20, delay: i * 0.035 }}
                whileHover={{ y: -3, scale: 1.04 }}
                className="cursor-default rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm font-medium text-slate-700 transition-colors hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
              >
                {s}
              </motion.span>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-emerald-100 bg-gradient-to-r from-emerald-50 to-indigo-50 p-5">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
              <Target size={16} className="text-emerald-600" /> Looking for opportunities in
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {profile.seeking.map((s) => (
                <span key={s} className="rounded-full bg-white px-3 py-1.5 text-[13px] font-semibold text-emerald-700 shadow-sm">
                  {s}
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Interests */}
        <Reveal delay={0.12} className="lg:col-span-3">
          <div className="card-shadow rounded-3xl border border-slate-200/70 bg-white p-7">
            <h3 className="text-lg font-extrabold tracking-tight text-slate-950">Beyond work</h3>
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
              {interests.map((it, i) => (
                <motion.div
                  key={it.label}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05, duration: 0.5, ease }}
                  whileHover={{ y: -6 }}
                  className="flex flex-col items-center gap-2 rounded-2xl border border-slate-100 bg-slate-50/70 px-3 py-5 text-center"
                >
                  <span className="text-3xl">{it.emoji}</span>
                  <span className="text-xs font-semibold leading-snug text-slate-600">{it.label}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
