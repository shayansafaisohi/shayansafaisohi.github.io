import { AudioLines, ExternalLink, LayoutDashboard, Scale, Smartphone, Workflow, type LucideIcon } from 'lucide-react';
import type { Accent } from '@/components/style';

export type Project = {
  id: 'p1' | 'p2' | 'p3' | 'p4';
  icon: LucideIcon;
  accent: Accent;
  category: string;
  delay?: number;
  chips: string[];
  links: { href: string; label: 'liveDemo' | 'panelDemo'; icon: LucideIcon }[];
};

// Texts (tag, title, description, bullets) live in data/i18n under p1Tag, p1Title, p1Desc, p1B1..p1B3 etc.
export const projects: Project[] = [
  {
    id: 'p1', icon: AudioLines, accent: 'cyan', category: 'ai',
    chips: ['TypeScript', 'React 19', 'Fastify 5', 'LiveKit', 'ONNX', 'WebSockets'],
    links: [{ href: 'https://hamneshin-demo.vercel.app/sessions/mtg-q4-automation', label: 'liveDemo', icon: ExternalLink }],
  },
  {
    id: 'p2', icon: Workflow, accent: 'indigo', category: 'erp', delay: 120,
    chips: ['Python', 'Django', 'PostgreSQL', 'Docker', 'Playwright', 'Ruff/Mypy'],
    links: [{ href: 'https://ads-panel-demo.vercel.app/', label: 'liveDemo', icon: ExternalLink }],
  },
  {
    id: 'p3', icon: Scale, accent: 'violet', category: 'monorepo',
    chips: ['Next.js', 'TypeScript Strict', 'Supabase RLS', 'shadcn/ui', 'Vitest'],
    links: [
      { href: 'https://qaf-web-demo.vercel.app', label: 'liveDemo', icon: ExternalLink },
      { href: 'https://qaf-panel-demo.vercel.app/login', label: 'panelDemo', icon: LayoutDashboard },
    ],
  },
  {
    id: 'p4', icon: Smartphone, accent: 'emerald', category: 'monorepo', delay: 120,
    chips: ['Next.js 16', 'React 19', 'Supabase SSR', 'Tailwind v4', 'Web Push'],
    links: [{ href: 'https://refahi-demo.vercel.app/login', label: 'liveDemo', icon: ExternalLink }],
  },
];
