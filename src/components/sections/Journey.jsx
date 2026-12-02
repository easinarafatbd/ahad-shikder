"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { Briefcase, CheckCircle2, GraduationCap, HardHat, Users } from "lucide-react";
import { journey } from "@/data/profile";
import { Reveal, SectionHeading } from "@/components/ui";

const ease = [0.22, 1, 0.36, 1];
const icons = { study: GraduationCap, build: HardHat, found: Briefcase, lead: Users };
const tones = {
  study: "from-indigo-500 to-violet-500",
  build: "from-sky-500 to-cyan-500",
  found: "from-slate-800 to-slate-950",
  lead: "from-amber-400 to-orange-500",
};
const chipTones = ["bg-fuchsia-500", "bg-indigo-500", "bg-sky-500", "bg-emerald-500"];

// The device in the middle of the story. Its screen changes with each chapter.
function Device({ item }) {
  const Icon = icons[item.key];
  return (
    <div className="relative mx-auto w-[300px] lg:w-[320px]">
      <div className="rounded-[2.75rem] bg-slate-950 p-2.5 shadow-[0_50px_100px_-30px_rgba(15,23,42,0.5)] ring-1 ring-slate-800">
        <div className="relative overflow-hidden rounded-[2.2rem] bg-gradient-to-b from-slate-50 to-white">
          <div className="flex items-center justify-between px-6 pb-2 pt-3 text-[11px] font-semibold text-slate-900">
            <span>9:41</span>
            <span className="h-5 w-20 rounded-full bg-slate-950" />
            <span>5G ▮▮▮</span>
          </div>
          <div className="h-[470px] px-5 pb-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={item.key}
                initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -20, filter: "blur(6px)" }}
                transition={{ duration: 0.45, ease }}
                className="flex h-full flex-col"
              >
                <div className={`mt-3 grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br text-white shadow-lg ${tones[item.key]}`}>
                  <Icon size={22} />
                </div>
                <p className="mt-4 text-[11px] font-semibold uppercase tracking-wider text-slate-400">{item.card.eyebrow}</p>
                <p className="mt-1 text-xl font-extrabold leading-tight tracking-tight text-slate-950">{item.card.heading}</p>
                <span className="mt-2 inline-flex w-fit rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
                  {item.period}
                </span>
                <div className="mt-5 space-y-2.5">
                  {item.card.rows.map((r, i) => (
                    <motion.div
                      key={r}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.15 + i * 0.07, duration: 0.4 }}
                      className="flex items-center gap-2.5 rounded-xl border border-slate-100 bg-white px-3 py-2.5 text-[13px] font-medium text-slate-700 shadow-sm"
                    >
                      <CheckCircle2 size={15} className="shrink-0 text-emerald-500" />
                      {r}
                    </motion.div>
                  ))}
                </div>
                <div className="mt-auto flex items-center justify-around rounded-2xl border border-slate-100 bg-white p-2 shadow-sm">
                  {Object.entries(icons).map(([k, I]) => (
                    <span
                      key={k}
                      className={`grid h-9 w-9 place-items-center rounded-xl transition-colors ${
                        k === item.key ? `bg-gradient-to-br text-white ${tones[k]}` : "text-slate-400"
                      }`}
                    >
                      <I size={17} />
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      <AnimatePresence mode="popLayout">
        {item.chips.map((c, i) => (
          <motion.span
            key={item.key + c}
            initial={{ opacity: 0, scale: 0.6, rotate: i ? 6 : -6 }}
            animate={{ opacity: 1, scale: 1, rotate: i ? 4 : -4 }}
            exit={{ opacity: 0, scale: 0.6 }}
            transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.2 + i * 0.1 }}
            className={`absolute z-10 rounded-xl px-3 py-1.5 text-xs font-semibold text-white shadow-lg ${chipTones[(journey.indexOf(item) + i) % 4]} ${
              i ? "-right-14 bottom-32" : "-left-16 top-32"
            }`}
          >
            {c}
          </motion.span>
        ))}
      </AnimatePresence>
    </div>
  );
}

export default function Journey() {
  const ref = useRef(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setActive(Math.min(journey.length - 1, Math.max(0, Math.floor(v * journey.length))));
  });

  const item = journey[active];

  return (
    <section id="journey" className="relative pt-24 md:pt-32">
      <SectionHeading
        eyebrow="My journey"
        title="Four chapters, one direction"
        text="From the classroom to construction sites, from running a business to building a community — each step shaped how I solve problems."
      />

      {/* Desktop: sticky scroll story */}
      <div ref={ref} className="relative hidden md:block" style={{ height: `${journey.length * 90}vh` }}>
        <div className="sticky top-0 flex h-screen items-center overflow-hidden">
          <div aria-hidden className="grid-bg absolute inset-0 opacity-60" />
          <div className="relative mx-auto grid w-full max-w-6xl grid-cols-[1fr_auto_1fr] items-center gap-10 px-6">
            <div className="max-w-sm">
              <AnimatePresence mode="wait">
                <motion.div
                  key={item.key}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -24 }}
                  transition={{ duration: 0.45, ease }}
                >
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-indigo-600">
                    Step {active + 1} of {journey.length}
                  </p>
                  <h3 className="mt-3 text-4xl font-extrabold leading-[1.05] tracking-[-0.03em] text-slate-950 lg:text-5xl">
                    {item.title}
                  </h3>
                  <p className="mt-4 text-[15px] leading-relaxed text-muted">{item.text}</p>
                </motion.div>
              </AnimatePresence>
            </div>

            <Device item={item} />

            <div className="flex justify-end">
              <ol className="relative space-y-6">
                <div className="absolute bottom-2 left-[7px] top-2 w-0.5 rounded bg-slate-200" />
                <motion.div
                  className="absolute left-[7px] top-2 w-0.5 origin-top rounded bg-gradient-to-b from-indigo-500 to-emerald-500"
                  style={{ scaleY: progress, height: "calc(100% - 16px)" }}
                />
                {journey.map((j, i) => (
                  <li key={j.key} className="relative flex items-center gap-4">
                    <span
                      className={`relative z-10 h-4 w-4 rounded-full border-2 transition-all duration-300 ${
                        i <= active ? "border-indigo-500 bg-indigo-500 shadow-[0_0_0_5px_rgba(99,102,241,0.15)]" : "border-slate-300 bg-white"
                      }`}
                    />
                    <span className={`text-sm transition-colors ${i === active ? "font-bold text-slate-950" : "text-slate-400"}`}>
                      {j.step} · {j.period}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile: stacked cards */}
      <div className="mx-auto mt-12 max-w-xl space-y-4 px-4 md:hidden">
        {journey.map((j, i) => {
          const Icon = icons[j.key];
          return (
            <Reveal key={j.key} delay={i * 0.05}>
              <div className="card-shadow rounded-3xl border border-slate-200/70 bg-white p-6">
                <div className="flex items-center gap-3">
                  <span className={`grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br text-white ${tones[j.key]}`}>
                    <Icon size={20} />
                  </span>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-indigo-600">
                      Step {i + 1} · {j.period}
                    </p>
                    <p className="text-lg font-extrabold tracking-tight text-slate-950">{j.title}</p>
                  </div>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted">{j.text}</p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
