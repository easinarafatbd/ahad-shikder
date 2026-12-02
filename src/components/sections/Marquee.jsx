import { marquee } from "@/data/profile";

export default function Marquee() {
  const items = [...marquee, ...marquee];
  return (
    <div className="relative border-y border-slate-200/70 bg-white/60 py-4 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
      <div className="flex w-max animate-marquee gap-10 hover:[animation-play-state:paused]">
        {items.map((t, i) => (
          <span key={i} className="inline-flex items-center gap-2.5 whitespace-nowrap text-sm font-medium text-slate-500">
            <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-emerald-500 to-indigo-500" />
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
