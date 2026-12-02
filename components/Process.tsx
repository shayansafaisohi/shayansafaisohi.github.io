import { CodeXml, PenTool, Rocket, Search, type LucideIcon } from 'lucide-react';
import type { TKey } from '@/data/i18n';
import { SectionLabel, SectionTitle } from './SectionHeading';
import { T } from './T';
import { accent, d, type Accent } from './style';

const steps: { icon: LucideIcon; accent: Accent }[] = [
  { icon: Search, accent: 'cyan' },
  { icon: PenTool, accent: 'indigo' },
  { icon: CodeXml, accent: 'violet' },
  { icon: Rocket, accent: 'emerald' },
];

const engagements: { k: TKey; cls: string }[] = [
  { k: 'eng1', cls: 'bg-cyan-400/10 text-cyan-200 ring-cyan-400/25' },
  { k: 'eng2', cls: 'bg-violet-400/10 text-violet-200 ring-violet-400/25' },
  { k: 'eng3', cls: 'bg-emerald-400/10 text-emerald-200 ring-emerald-400/25' },
];

export function Process() {
  return (
    <section id="process" className="space-y-10 scroll-mt-28">
      <div data-reveal>
        <SectionLabel num="03" tag="howTag" tone="emerald" />
        <SectionTitle k="howTitle" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 sm:gap-6">
        {steps.map((s, i) => (
          <div key={i} data-reveal style={d(i * 90)} className={`spot accent-${s.accent} glass-card rounded-3xl p-6 sm:p-7 space-y-4 relative`}>
            <div className="flex items-center justify-between">
              <div className={`icon-tile w-11 h-11 rounded-xl ${accent[s.accent].tile} flex items-center justify-center ring-1`}><s.icon className="w-5 h-5" /></div>
              <span className="font-display text-4xl font-bold text-white/10" dir="ltr">{`0${i + 1}`}</span>
            </div>
            <T as="h3" k={`how${i + 1}T` as TKey} className="font-display text-xl font-bold text-white" />
            <T as="p" k={`how${i + 1}D` as TKey} className="text-sm text-slate-400 leading-relaxed" />
          </div>
        ))}
      </div>

      <div data-reveal className="flex flex-wrap items-center gap-2.5">
        <T k="howEng" className="text-sm text-slate-400 me-1" />
        {engagements.map((e) => <T key={e.k} k={e.k} className={`px-3.5 py-1.5 rounded-full text-sm ring-1 ${e.cls}`} />)}
      </div>
    </section>
  );
}
