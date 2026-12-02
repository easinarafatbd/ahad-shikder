"use client";

import { motion } from "motion/react";
import { ArrowUpRight, CalendarDays, HeartHandshake, Trophy, Users } from "lucide-react";
import { leadership } from "@/data/profile";
import { Eyebrow, Reveal } from "@/components/ui";

const pills = [
  { icon: Trophy, label: "Cricket matches" },
  { icon: CalendarDays, label: "Community events" },
  { icon: Users, label: "Teamwork" },
  { icon: HeartHandshake, label: "Social inclusion" },
];

export default function Community() {
  return (
    <section id="community" className="px-4 py-24 md:px-6 md:py-32">
      <Reveal className="mx-auto max-w-6xl">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-slate-950 px-6 py-14 text-white md:px-14 md:py-20">
          {/* animated glows */}
          <motion.div
            aria-hidden
            animate={{ x: [0, 60, 0], y: [0, 30, 0] }}
            transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-indigo-600/40 blur-[100px]"
          />
          <motion.div
            aria-hidden
            animate={{ x: [0, -50, 0], y: [0, -40, 0] }}
            transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-24 -right-16 h-96 w-96 rounded-full bg-emerald-500/30 blur-[110px]"
          />
          <div aria-hidden className="grid-bg absolute inset-0 opacity-30 [--line:rgba(255,255,255,0.08)]" />

          <div className="relative grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
            <div>
              <Eyebrow>Community leadership</Eyebrow>
              <h2 className="mt-5 text-balance text-4xl font-extrabold leading-[1.05] tracking-[-0.03em] md:text-5xl">
                Bringing people together through{" "}
                <span className="bg-gradient-to-r from-amber-300 via-orange-300 to-emerald-300 bg-clip-text text-transparent">sport</span>
              </h2>
              <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-slate-300 md:text-base">{leadership.text}</p>

              <div className="mt-7 flex flex-wrap gap-2.5">
                {pills.map((p, i) => (
                  <motion.span
                    key={p.label}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.15 + i * 0.08 }}
                    className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-2 text-sm font-medium text-slate-200 backdrop-blur"
                  >
                    <p.icon size={15} className="text-amber-300" />
                    {p.label}
                  </motion.span>
                ))}
              </div>

              <a
                href={leadership.link}
                target="_blank"
                rel="noreferrer"
                className="group mt-9 inline-flex items-center gap-2 rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition-transform hover:-translate-y-0.5"
              >
                Visit City Bluster ry
                <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>

            {/* role card */}
            <motion.div
              initial={{ opacity: 0, rotate: 4, y: 30 }}
              whileInView={{ opacity: 1, rotate: -2, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ type: "spring", stiffness: 80, damping: 16 }}
              whileHover={{ rotate: 0, scale: 1.02 }}
              className="relative mx-auto w-full max-w-md rounded-3xl border border-white/10 bg-white/[0.06] p-7 backdrop-blur-xl"
            >
              <div className="flex items-center gap-4">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 text-2xl shadow-lg shadow-orange-500/30">
                  🏏
                </span>
                <div>
                  <p className="text-lg font-extrabold">{leadership.org}</p>
                  <p className="text-sm text-slate-400">
                    {leadership.role} · {leadership.period}
                  </p>
                </div>
              </div>
              <ul className="mt-6 space-y-3">
                {leadership.points.map((p, i) => (
                  <motion.li
                    key={p}
                    initial={{ opacity: 0, x: 12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.1 }}
                    className="flex gap-3 rounded-2xl bg-white/[0.04] p-3 text-sm leading-relaxed text-slate-200"
                  >
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-emerald-400/20 text-[11px] font-bold text-emerald-300">
                      {i + 1}
                    </span>
                    {p}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
