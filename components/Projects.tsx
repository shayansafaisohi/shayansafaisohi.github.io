import { Check, Lock } from 'lucide-react';
import { projects, type Project } from '@/data/projects';
import type { TKey } from '@/data/i18n';
import { SectionLabel, SectionTitle } from './SectionHeading';
import { T } from './T';
import { accent, d } from './style';

function DemoLink({ link, c, wrapped }: { link: Project['links'][number]; c: (typeof accent)['cyan']; wrapped: boolean }) {
  return (
    <a href={link.href} target="_blank" rel="noopener" className={`${wrapped ? '' : 'mt-5 self-start '}h-9 px-3 rounded-xl ${c.btn} border transition-colors flex items-center gap-1.5 text-xs font-semibold`}>
      <link.icon className="w-3.5 h-3.5" />
      <T k={link.label} />
    </a>
  );
}

function ProjectCard({ p }: { p: Project }) {
  const c = accent[p.accent];
  const k = (s: string) => `${p.id}${s}` as TKey;
  return (
    <article data-reveal style={p.delay ? d(p.delay) : undefined} className={`project-card spot tilt accent-${p.accent} glass-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between`} data-category={p.category}>
      <div className="space-y-5">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className={`icon-tile w-10 h-10 rounded-xl ${c.tile} flex items-center justify-center ring-1`}><p.icon className="w-5 h-5" /></div>
            <T k={k('Tag')} className={`text-[11px] font-mono font-medium ${c.text}`} />
          </div>
          <span className="shrink-0 flex items-center gap-1.5 text-[10px] font-mono text-amber-200/90 bg-amber-400/10 ring-1 ring-amber-400/25 px-2.5 py-1 rounded-full">
            <Lock className="w-3 h-3" />
            <T k="badgeEnterprise" />
          </span>
        </div>
        <h3 className="font-display text-2xl sm:text-[1.75rem] font-bold text-white"><T k={k('Title')} /></h3>
        <T as="p" k={k('Desc')} className="text-slate-400 text-sm leading-relaxed" />
        <ul className="space-y-2.5 text-[13px] text-slate-300">
          {['B1', 'B2', 'B3'].map((b) => (
            <li key={b} className="flex items-start gap-2.5"><Check className={`w-4 h-4 ${c.text} shrink-0 mt-0.5`} /><T k={k(b)} /></li>
          ))}
        </ul>
      </div>
      <div className="pt-6 mt-7 border-t border-white/5 flex flex-wrap gap-1.5 font-mono text-[11px]" dir="ltr">
        {p.chips.map((chip) => <span key={chip} className="chip px-2.5 py-1 rounded-md bg-slate-800/60 text-slate-300">{chip}</span>)}
      </div>
      {p.links.length === 1 ? (
        <DemoLink link={p.links[0]} c={c} wrapped={false} />
      ) : (
        <div className="mt-5 flex flex-wrap gap-2">
          {p.links.map((l) => <DemoLink key={l.href} link={l} c={c} wrapped />)}
        </div>
      )}
    </article>
  );
}

export function Projects() {
  return (
    <section id="projects" className="space-y-10 scroll-mt-28">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div data-reveal>
          <SectionLabel num="01" tag="projTag" tone="cyan" />
          <SectionTitle k="projTitle" />
        </div>
      </div>
      <div className="projects-grid grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
        {projects.map((p) => <ProjectCard key={p.id} p={p} />)}
      </div>
    </section>
  );
}
