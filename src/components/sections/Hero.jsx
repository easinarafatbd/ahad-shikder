"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowDown, ArrowRight, Briefcase, Check, GraduationCap, Leaf, MapPin, ShieldCheck, Trophy } from "lucide-react";
import { profile, stats } from "@/data/profile";
import { Counter, MagneticButton, Sparkles } from "@/components/ui";

const ease = [0.22, 1, 0.36, 1];

const word = {
  hidden: { opacity: 0, y: 30, filter: "blur(8px)" },
  show: (i) => ({ opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.8, delay: 0.15 + i * 0.07, ease } }),
};

function Chip({ icon: Icon, label, sub, tone, className, delay, float = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.7, delay, ease }}
      className={`absolute z-20 ${className}`}
    >
      <div
        className="glass card-shadow flex animate-float items-center gap-2.5 rounded-2xl border border-white/80 py-2 pl-2 pr-3.5"
        style={{ animationDelay: `${float}s` }}
      >
        <span className={`grid h-8 w-8 place-items-center rounded-xl text-white ${tone}`}>
          <Icon size={16} />
        </span>
        <span className="leading-tight">
          <span className="block text-[13px] font-bold text-slate-900">{label}</span>
          {sub && <span className="block text-[11px] text-slate-500">{sub}</span>}
        </span>
      </div>
    </motion.div>
  );
}

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const stageY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const stageScale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);

  const line1 = "Engineering a".split(" ");
  const line2 = "sustainable future".split(" ");

  return (
    <section id="top" ref={ref} className="relative overflow-hidden pt-32 md:pt-40">
      <div aria-hidden className="aurora absolute inset-0" />
      <div aria-hidden className="grid-bg absolute inset-0" />
      <Sparkles />

      <div className="relative mx-auto max-w-6xl px-4 text-center md:px-6">
        <motion.a
          href="#journey"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
          className="glass inline-flex items-center gap-2 rounded-full border border-indigo-100 py-1 pl-1 pr-3 text-xs font-medium text-slate-600 shadow-sm"
        >
          <span className="rounded-full bg-gradient-to-r from-emerald-500 to-indigo-600 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
            Open to work
          </span>
          Project coordination · Sustainability
          <ArrowRight size={13} />
        </motion.a>

        <h1 className="mx-auto mt-7 max-w-4xl text-balance text-[2.75rem] font-extrabold leading-[1.02] tracking-[-0.045em] text-slate-950 sm:text-6xl md:text-7xl lg:text-[5.25rem]">
          {line1.map((w, i) => (
            <motion.span key={w} custom={i} variants={word} initial="hidden" animate="show" className="mr-[0.22em] inline-block">
              {w}
            </motion.span>
          ))}
          <br />
          {line2.map((w, i) => (
            <motion.span
              key={w}
              custom={i + line1.length}
              variants={word}
              initial="hidden"
              animate="show"
              className="text-gradient mr-[0.22em] inline-block pb-2"
            >
              {w}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease }}
          className="mx-auto mt-6 max-w-2xl text-pretty text-base leading-relaxed text-muted md:text-lg"
        >
          I&apos;m <strong className="font-semibold text-slate-900">{profile.name}</strong> — a Sustainable Solutions
          Engineering student, founder of a service business and a community builder in {profile.location}.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.62, ease }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          <MagneticButton
            href="#journey"
            className="group inline-flex items-center gap-2 rounded-2xl bg-slate-950 px-6 py-3.5 text-sm font-semibold text-white shadow-xl shadow-slate-900/20"
          >
            Explore my journey
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </MagneticButton>
          <MagneticButton
            href="#contact"
            className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-slate-900 shadow-sm"
          >
            Contact me
          </MagneticButton>
        </motion.div>

        <motion.ul
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.75 }}
          className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[13px] text-slate-500"
        >
          {["LAB University of Applied Sciences", "Founder of MAS Palvelut", "Speaks English · Bengali · Finnish"].map((t) => (
            <li key={t} className="inline-flex items-center gap-1.5">
              <Check size={14} className="text-emerald-500" />
              {t}
            </li>
          ))}
        </motion.ul>

        {/* Portrait stage */}
        <motion.div style={{ y: stageY, scale: stageScale }} className="relative mx-auto mt-16 max-w-4xl md:mt-20">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.55, ease }}
        >
          <div className="relative mx-auto h-[400px] w-full max-w-[560px] sm:h-[460px] md:h-[520px]">
            {/* glow behind the portrait card */}
            <div className="absolute inset-x-4 inset-y-6 rounded-[3rem] bg-gradient-to-br from-indigo-500 via-violet-500 to-emerald-400 opacity-70 blur-3xl" />
            {/* gradient border */}
            <div className="absolute inset-x-8 bottom-0 top-0 rounded-[2.75rem] bg-gradient-to-br from-indigo-400 via-violet-400 to-emerald-300 p-[3px] shadow-[0_40px_100px_-30px_rgba(79,70,229,0.6)] sm:inset-x-14">
              <div className="relative h-full w-full overflow-hidden rounded-[2.6rem] bg-white">
                <Image
                  src={profile.photo}
                  alt={profile.name}
                  fill
                  priority
                  sizes="(max-width: 768px) 90vw, 480px"
                  className="object-cover object-top"
                />
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-slate-950/75 via-slate-950/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between px-5 pb-14 pt-5 text-left text-white">
                  <div>
                    <p className="text-lg font-extrabold tracking-tight">{profile.name}</p>
                    <p className="text-xs text-white/75">Engineering student · Founder · Community lead</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-semibold backdrop-blur">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Helsinki
                  </span>
                </div>
              </div>
            </div>

            <Chip icon={GraduationCap} label="LAB University" sub="Engineering · 2027" tone="bg-indigo-500" className="-left-1 bottom-44 sm:bottom-auto sm:-left-16 sm:top-24" delay={1.0} />
            <Chip icon={Briefcase} label="Business owner" sub="MAS Palvelut" tone="bg-slate-900" className="-right-1 -top-6 sm:-right-20 sm:top-14" delay={1.15} float={1.2} />
            <Chip icon={Trophy} label="Founder & President" sub="City Bluster ry" tone="bg-amber-500" className="bottom-28 hidden sm:-left-24 sm:block" delay={1.3} float={2.1} />
            <Chip icon={Leaf} label="Circular economy" sub="Resource efficiency" tone="bg-emerald-500" className="bottom-40 hidden sm:-right-24 sm:block" delay={1.45} float={0.6} />
            <Chip icon={ShieldCheck} label="Safety Card" sub="Työturvallisuuskortti" tone="bg-sky-500" className="hidden sm:-left-32 sm:top-[44%] sm:block" delay={1.6} float={1.7} />
          </div>

          {/* Stats bar */}
          <div className="glass card-shadow relative z-30 mx-auto -mt-10 grid max-w-3xl grid-cols-2 divide-slate-200/70 rounded-3xl border border-white/80 p-2 md:grid-cols-4 md:divide-x">
            {stats.map((s) => (
              <div key={s.label} className="px-4 py-4 text-center">
                <Counter to={s.value} suffix={s.suffix} className="block text-3xl font-extrabold tracking-tight text-slate-950 md:text-4xl" />
                <span className="mt-1 block text-xs font-medium text-slate-500">{s.label}</span>
              </div>
            ))}
          </div>
        </motion.div>
        </motion.div>

        <div className="mt-12 flex items-center justify-center gap-2 pb-6 text-xs text-slate-400">
          <MapPin size={13} /> Based in {profile.location}
          <span className="mx-2 h-1 w-1 rounded-full bg-slate-300" />
          <ArrowDown size={13} className="animate-bounce" /> Scroll to explore
        </div>
      </div>
    </section>
  );
}
