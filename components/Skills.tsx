import { LayoutTemplate, Server, ShieldCheck, Workflow, type LucideIcon } from 'lucide-react';
import type { TKey } from '@/data/i18n';
import { SectionLabel, SectionTitle } from './SectionHeading';
import { T } from './T';
import { accent, d, type Accent } from './style';

// The first two chips of each group are highlighted in the group's colour
const groups: { icon: LucideIcon; accent: Accent; title: TKey; desc: TKey; chips: string[] }[] = [
  { icon: Workflow, accent: 'violet', title: 'stackAutoTitle', desc: 'stackAutoDesc', chips: ['n8n', 'LLM / AI Agents', 'Webhooks', 'REST APIs', 'JS / Python Code nodes'] },
  { icon: LayoutTemplate, accent: 'cyan', title: 'stackFrontendTitle', desc: 'stackFrontendDesc', chips: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS v4', 'shadcn/ui', 'Vite', 'PWA'] },
  { icon: Server, accent: 'indigo', title: 'stackBackendTitle', desc: 'stackBackendDesc', chips: ['Fastify 5', 'Python / Django', 'LiveKit WebRTC', 'ONNX Runtime', 'WebSockets', 'Node.js'] },
  { icon: ShieldCheck, accent: 'emerald', title: 'stackDevopsTitle', desc: 'stackDevopsDesc', chips: ['PostgreSQL', 'Supabase RLS', 'Playwright E2E', 'Docker & Caddy', 'pnpm Workspaces', 'Pytest / Vitest'] },
];

export function Skills() {
  return (
    <section id="skills" className="space-y-10 scroll-mt-28">
      <div data-reveal>
        <SectionLabel num="02" tag="stackTag" tone="indigo" />
        <SectionTitle k="stackTitle" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 sm:gap-6">
        {groups.map((g, i) => (
          <div key={g.title} data-reveal style={d(i * 80)} className={`spot accent-${g.accent} glass-card rounded-3xl p-6 sm:p-7 space-y-4`}>
            <div className={`icon-tile w-11 h-11 rounded-xl ${accent[g.accent].tile} flex items-center justify-center ring-1`}><g.icon className="w-5 h-5" /></div>
            <T as="h3" k={g.title} className="font-display text-xl font-bold text-white" />
            <T as="p" k={g.desc} className="text-sm text-slate-400 leading-relaxed" />
            <div className="flex flex-wrap gap-1.5 font-mono text-xs pt-1" dir="ltr">
              {g.chips.map((chip, j) => (
                <span key={chip} className={`chip px-2.5 py-1 rounded-md bg-slate-800/60 ${j < 2 ? accent[g.accent].chip : 'text-slate-300'}`}>{chip}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
