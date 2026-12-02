import type { ElementType } from 'react';
import type { TKey } from '@/data/i18n';
import { T } from './T';

const tones = {
  cyan: { line: 'from-cyan-400', text: 'text-cyan-300' },
  indigo: { line: 'from-indigo-400', text: 'text-indigo-300' },
  emerald: { line: 'from-emerald-400', text: 'text-emerald-300' },
  violet: { line: 'from-violet-400', text: 'text-violet-300' },
};

export function SectionLabel({ num, tag, tone }: { num: string; tag: TKey; tone: keyof typeof tones }) {
  return (
    <div className="flex items-center gap-3">
      <span className="font-mono text-xs text-slate-500">{num}</span>
      <span className={`h-px w-10 bg-gradient-to-r rtl:bg-gradient-to-l ${tones[tone].line} to-transparent`}></span>
      <T k={tag} className={`text-xs font-mono uppercase tracking-[0.18em] ${tones[tone].text}`} />
    </div>
  );
}

export function SectionTitle({ k, as = 'h2' }: { k: TKey; as?: ElementType }) {
  return <T as={as} k={k} className="font-display text-3xl sm:text-5xl font-bold text-white mt-3" />;
}
