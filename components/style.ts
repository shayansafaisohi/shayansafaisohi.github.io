import type { CSSProperties } from 'react';

// Stagger delay for reveal / hero animations (the CSS reads --d)
export const d = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties;

export type Accent = 'cyan' | 'indigo' | 'violet' | 'emerald';

// Full class strings per accent, written out so Tailwind sees them
export const accent = {
  cyan: { tile: 'bg-cyan-400/10 text-cyan-300 ring-cyan-400/25', text: 'text-cyan-300', chip: 'text-cyan-200', btn: 'bg-cyan-400/10 hover:bg-cyan-400/20 text-cyan-300 border-cyan-400/30' },
  indigo: { tile: 'bg-indigo-400/10 text-indigo-300 ring-indigo-400/25', text: 'text-indigo-300', chip: 'text-indigo-200', btn: 'bg-indigo-400/10 hover:bg-indigo-400/20 text-indigo-300 border-indigo-400/30' },
  violet: { tile: 'bg-violet-400/10 text-violet-300 ring-violet-400/25', text: 'text-violet-300', chip: 'text-violet-200', btn: 'bg-violet-400/10 hover:bg-violet-400/20 text-violet-300 border-violet-400/30' },
  emerald: { tile: 'bg-emerald-400/10 text-emerald-300 ring-emerald-400/25', text: 'text-emerald-300', chip: 'text-emerald-200', btn: 'bg-emerald-400/10 hover:bg-emerald-400/20 text-emerald-300 border-emerald-400/30' },
} satisfies Record<Accent, Record<string, string>>;
