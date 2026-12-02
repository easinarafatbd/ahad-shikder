"use client";

import { motion } from "motion/react";
import { Briefcase, ClipboardList, Globe2, Leaf, Recycle, Users } from "lucide-react";
import { strengths } from "@/data/profile";
import { Reveal, SectionHeading, TiltCard } from "@/components/ui";

const icons = { Leaf, Briefcase, Users, ClipboardList, Globe2 };
const tones = {
  emerald: { icon: "from-emerald-400 to-teal-500", wash: "from-emerald-50" },
  indigo: { icon: "from-indigo-500 to-violet-500", wash: "from-indigo-50" },
  amber: { icon: "from-amber-400 to-orange-500", wash: "from-amber-50" },
  sky: { icon: "from-sky-400 to-blue-500", wash: "from-sky-50" },
  violet: { icon: "from-violet-500 to-fuchsia-500", wash: "from-violet-50" },
};

// Small live illustrations that sit at the bottom of some cards.
function CycleArt() {
  const steps = ["Design", "Use", "Recover", "Reuse"];
  return (
    <div className="mt-6 flex items-center gap-4 rounded-2xl border border-emerald-100 bg-white/80 p-4">
      <motion.div animate={{ rotate: 360 }} transition={{ duration: 14, repeat: Infinity, ease: "linear" }} className="text-emerald-500">
        <Recycle size={40} strokeWidth={1.6} />
      </motion.div>
      <div className="flex flex-1 flex-wrap items-center gap-2">
        {steps.map((s, i) => (
          <motion.span
            key={s}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 + i * 0.12 }}
            className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700"
          >
            {i + 1}. {s}
          </motion.span>
        ))}
      </div>
    </div>
  );
}

function TimelineArt() {
  const items = [
    { label: "Plan", w: "38%", c: "bg-sky-400" },
    { label: "Coordinate", w: "62%", c: "bg-indigo-400" },
    { label: "Report", w: "84%", c: "bg-emerald-400" },
  ];
  return (
    <div className="mt-6 space-y-2.5 rounded-2xl border border-sky-100 bg-white/80 p-4">
      {items.map((it, i) => (
        <div key={it.label} className="flex items-center gap-3">
          <span className="w-20 text-[11px] font-semibold text-slate-500">{it.label}</span>
          <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: it.w }}
              viewport={{ once: true }}
              transition={{ duration: 1.1, delay: 0.2 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
              className={`h-full rounded-full ${it.c}`}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

function GlobeArt() {
  const langs = [
    { code: "BN", hello: "স্বাগতম", name: "Bengali" },
    { code: "EN", hello: "Hello", name: "English" },
    { code: "FI", hello: "Moi", name: "Suomi" },
  ];
  return (
    <div className="mt-6 flex flex-wrap gap-2.5">
      {langs.map((l, i) => (
        <motion.span
          key={l.code}
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.2 + i * 0.1 }}
          className="inline-flex items-center gap-2.5 rounded-2xl border border-violet-100 bg-white py-2 pl-2 pr-4 shadow-sm"
        >
          <span className="grid h-8 w-8 place-items-center rounded-xl bg-violet-100 text-[11px] font-extrabold text-violet-700">{l.code}</span>
          <span className="leading-tight">
            <span className="block text-sm font-bold text-slate-900">{l.hello}</span>
            <span className="block text-[11px] text-slate-500">{l.name}</span>
          </span>
        </motion.span>
      ))}
    </div>
  );
}

const art = { "Sustainability mindset": CycleArt, "Project coordination": TimelineArt, "Intercultural communication": GlobeArt };

export default function Strengths() {
  return (
    <section id="strengths" className="relative px-4 py-24 md:px-6 md:py-32">
      <SectionHeading
        eyebrow="What I bring"
        title="Practical skills for sustainable work"
        text="A mix of engineering study, real business responsibility and community leadership."
      />

      <div className="mx-auto mt-14 grid max-w-6xl gap-4 md:grid-cols-3">
        {strengths.map((s, i) => {
          const Icon = icons[s.icon];
          const t = tones[s.tone];
          const Art = art[s.title];
          return (
            <Reveal key={s.title} delay={i * 0.06} className={s.full ? "md:col-span-3" : s.wide ? "md:col-span-2" : ""}>
              <TiltCard
                className={`card-shadow h-full overflow-hidden rounded-3xl border border-slate-200/70 bg-gradient-to-br ${t.wash} to-white to-60% p-7`}
              >
                <div className={`grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br text-white shadow-lg ${t.icon}`}>
                  <Icon size={22} />
                </div>
                <h3 className="mt-5 text-xl font-extrabold tracking-tight text-slate-950">{s.title}</h3>
                <p className="mt-2 max-w-md text-[15px] leading-relaxed text-muted">{s.text}</p>
                {Art && <Art />}
              </TiltCard>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
