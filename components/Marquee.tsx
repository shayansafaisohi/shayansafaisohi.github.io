import { marqueeItems } from '@/data/site';

// Tech marquee: the list is rendered twice so the CSS loop is seamless
export function Marquee() {
  const items = [...marqueeItems, ...marqueeItems];
  return (
    <div data-reveal className="marquee overflow-hidden -mx-4 sm:mx-0 py-2" dir="ltr" aria-hidden="true">
      <div className="marquee-track gap-3 font-mono text-sm text-slate-400">
        {items.map((t, i) => (
          <span key={i} className="flex items-center gap-3 whitespace-nowrap px-4 py-2 rounded-full bg-white/[0.03] ring-1 ring-white/[0.06]">
            <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-cyan-400 to-violet-400"></span>{t}
          </span>
        ))}
      </div>
    </div>
  );
}
