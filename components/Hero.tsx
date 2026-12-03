import { ArrowRight, Atom, Boxes, FlaskConical, Layers, RadioTower, Send, type LucideIcon } from 'lucide-react';
import { TELEGRAM_BOT } from '@/data/site';
import type { TKey } from '@/data/i18n';
import { Counter } from './Counter';
import { T } from './T';
import { accent, d, type Accent } from './style';

const focusTags = ['AI Enablement', 'Claude Code', 'Codex', 'RAG Knowledge Bases', 'Context Engineering', 'Team Training', 'Process Automation', 'Internal Tools'];

const metrics: { icon: LucideIcon; accent: Accent; value: number; suffix?: string; label: TKey; delay: number }[] = [
  { icon: Atom, accent: 'cyan', value: 4, label: 'm1Lbl', delay: 650 },
  { icon: RadioTower, accent: 'indigo', value: 7, label: 'm2Lbl', delay: 730 },
  { icon: FlaskConical, accent: 'violet', value: 44, suffix: '+', label: 'm3Lbl', delay: 810 },
  { icon: Boxes, accent: 'emerald', value: 5, label: 'm4Lbl', delay: 890 },
];

export function Hero() {
  return (
    <section id="about" className="hero-center text-center pt-4 sm:pt-12 space-y-7 max-w-4xl mx-auto min-h-[70vh] flex flex-col items-center justify-center">
      <div data-reveal className="inline-flex self-center items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-400/10 border border-emerald-400/25 text-emerald-300 text-xs font-medium backdrop-blur">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
        </span>
        <T k="heroBadge" />
      </div>

      <h1 className="font-display display-xl text-[2.6rem] sm:text-6xl md:text-7xl lg:text-[4.75rem] font-bold text-white">
        <span className="hero-line"><T k="heroTitle1" style={d(150)} /></span>
        <span className="hero-line"><T k="heroTitle2" style={d(320)} className="gradient-text" /></span>
      </h1>

      <T as="p" k="heroBio" data-reveal style={d(450)} className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto" />
      {/* Learning path and interests */}
      <T as="p" k="heroLearn" data-reveal style={d(480)} className="text-slate-400 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto" />

      <div data-reveal style={d(500)} className="flex flex-wrap justify-center gap-2 font-mono text-[12px] max-w-3xl">
        {focusTags.map((tag) => (
          <span key={tag} dir="ltr" className="px-3 py-1.5 rounded-full bg-white/[0.04] ring-1 ring-white/10 text-slate-200">{tag}</span>
        ))}
      </div>

      <div data-reveal style={d(600)} className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <a href="#projects" className="btn-primary magnetic px-6 py-3.5 rounded-xl text-white font-semibold text-sm flex items-center gap-2">
          <Layers className="w-4 h-4" />
          <T k="heroCtaProjects" />
          <ArrowRight className="w-4 h-4 rtl:rotate-180" />
        </a>
        <a href={TELEGRAM_BOT} target="_blank" rel="noopener" className="btn-ghost magnetic px-6 py-3.5 rounded-xl text-slate-200 font-medium text-sm flex items-center gap-2">
          <Send className="w-4 h-4 text-sky-300" />
          <T k="heroCtaContact" />
        </a>
      </div>

      {/* Quick metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 pt-8 w-full text-center">
        {metrics.map((m) => (
          <div key={m.label} data-reveal style={d(m.delay)} className={`spot accent-${m.accent} glass-card rounded-2xl p-4`}>
            <m.icon className={`block mx-auto w-4 h-4 ${accent[m.accent].text} mb-3`} />
            <Counter value={m.value} suffix={m.suffix} />
            <T k={m.label} as="div" className="text-[11px] text-slate-400 font-mono mt-1.5" />
          </div>
        ))}
      </div>
    </section>
  );
}
