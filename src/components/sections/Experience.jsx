"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { ArrowUpRight, Award, Briefcase, GraduationCap, MapPin } from "lucide-react";
import { education, experience } from "@/data/profile";
import { Reveal, SectionHeading } from "@/components/ui";

export default function Experience() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const line = useSpring(scrollYProgress, { stiffness: 100, damping: 25 });

  return (
    <section id="experience" className="relative overflow-hidden bg-white px-4 py-24 md:px-6 md:py-32">
      <div aria-hidden className="aurora absolute inset-0 opacity-60" />
      <div className="relative">
        <SectionHeading
          eyebrow="Experience"
          title="Where I've worked and studied"
          text="Real responsibility across services, construction and education in Finland."
        />

        <div className="mx-auto mt-16 grid max-w-6xl gap-10 lg:grid-cols-[1.4fr_1fr]">
          {/* Work timeline */}
          <div ref={ref} className="relative pl-10">
            <div className="absolute bottom-0 left-[15px] top-0 w-0.5 rounded bg-slate-200" />
            <motion.div
              style={{ scaleY: line }}
              className="absolute bottom-0 left-[15px] top-0 w-0.5 origin-top rounded bg-gradient-to-b from-indigo-500 via-violet-500 to-emerald-500"
            />
            <div className="space-y-6">
              {experience.map((e, i) => (
                <Reveal key={e.org + e.role} delay={i * 0.05} className="relative">
                  <span className="absolute -left-10 top-6 grid h-8 w-8 place-items-center rounded-full border-4 border-white bg-gradient-to-br from-indigo-500 to-violet-500 text-white shadow-md">
                    <Briefcase size={13} />
                  </span>
                  <motion.div
                    whileHover={{ y: -4 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className="card-shadow rounded-3xl border border-slate-200/70 bg-white p-6"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h3 className="text-lg font-extrabold tracking-tight text-slate-950">{e.role}</h3>
                        <p className="text-[15px] font-semibold text-indigo-600">{e.org}</p>
                      </div>
                      <div className="flex flex-col items-end gap-1.5">
                        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">{e.period}</span>
                        {e.current && (
                          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-600">
                            <span className="relative flex h-2 w-2">
                              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                            </span>
                            Current
                          </span>
                        )}
                      </div>
                    </div>
                    <p className="mt-1 inline-flex items-center gap-1 text-xs text-slate-400">
                      <MapPin size={12} /> {e.place}
                    </p>
                    <ul className="mt-4 space-y-2">
                      {e.points.map((p) => (
                        <li key={p} className="flex gap-2.5 text-[14px] leading-relaxed text-slate-600">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400" />
                          {p}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Education */}
          <div className="space-y-4 lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-400">Education & certification</p>
            </Reveal>
            {education.map((ed, i) => {
              const Icon = i === 0 ? GraduationCap : Award;
              return (
                <Reveal key={ed.title} delay={0.08 + i * 0.08}>
                  <a
                    href={ed.link}
                    target="_blank"
                    rel="noreferrer"
                    className="group card-shadow block overflow-hidden rounded-3xl border border-slate-200/70 bg-white p-6 transition-transform hover:-translate-y-1"
                  >
                    <div className="flex items-start justify-between">
                      <span
                        className={`grid h-12 w-12 place-items-center rounded-2xl text-white shadow-lg ${
                          i === 0 ? "bg-gradient-to-br from-emerald-400 to-teal-600" : "bg-gradient-to-br from-sky-400 to-blue-600"
                        }`}
                      >
                        <Icon size={22} />
                      </span>
                      <ArrowUpRight size={18} className="text-slate-300 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-indigo-500" />
                    </div>
                    <h3 className="mt-4 text-lg font-extrabold leading-snug tracking-tight text-slate-950">{ed.title}</h3>
                    <p className="mt-0.5 text-sm font-semibold text-slate-600">{ed.org}</p>
                    <div className="mt-3 flex flex-wrap gap-2 text-xs text-slate-500">
                      <span className="rounded-full bg-slate-100 px-2.5 py-1 font-medium">{ed.period}</span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 font-medium">
                        <MapPin size={11} /> {ed.place}
                      </span>
                    </div>
                  </a>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
