import type { Metadata, Viewport } from 'next';
import { DEFAULT_LANG, translations } from '@/data/i18n';
import { GITHUB, LINKEDIN, SITE_URL } from '@/data/site';
import './globals.css';

const title = 'Shayan Safai Sohi — AI Specialist · AI Enablement & Solutions';
const ogImage = { url: '/assets/og-image.jpg', width: 1200, height: 630, alt: 'AI Specialist · AI Enablement & Solutions — Shayan Safai Sohi' };
const favicon = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0' stop-color='%2322d3ee'/%3E%3Cstop offset='1' stop-color='%23a78bfa'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='64' height='64' rx='16' fill='%2305070d'/%3E%3Ctext x='50%25' y='56%25' text-anchor='middle' dominant-baseline='middle' font-family='Arial' font-weight='800' font-size='34' fill='url(%23g)'%3ES%3C/text%3E%3C/svg%3E";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description: 'Shayan Safai Sohi — AI specialist: builds working systems for organisations with AI coding agents (Claude Code, Codex) and fixes how teams use AI, with instructions, knowledge bases (RAG) and context management.',
  alternates: { canonical: '/' },
  authors: [{ name: 'Shayan Safai Sohi' }],
  icons: { icon: favicon },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: 'Shayan Safai Sohi',
    title,
    description: 'AI specialist who builds working systems with AI coding agents (Claude Code, Codex) and fixes how teams use AI. Four internal systems with live demos.',
    images: [ogImage],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description: 'AI specialist: builds working systems with AI coding agents and fixes how teams use AI.',
    images: [ogImage.url],
  },
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#05070d' };

const jsonLd = {
  '@context': 'https://schema.org', '@type': 'Person', name: 'Shayan Safai Sohi', alternateName: 'شایان صفایی سهی', jobTitle: 'AI Specialist',
  url: `${SITE_URL}/`, email: 'mailto:shayan.safai.sohi@gmail.com', image: `${SITE_URL}/assets/og-image.jpg`, sameAs: ['https://t.me/shayansafai', GITHUB, LINKEDIN],
  knowsAbout: ['AI automation', 'n8n', 'Python', 'LLM agents', 'TypeScript', 'React', 'Next.js', 'Node.js', 'Django', 'PostgreSQL', 'Supabase', 'WebRTC'],
};

const ESTEDAD = 'https://cdn.jsdelivr.net/gh/aminabedi68/Estedad@8.5/fonts/Estedad%5Bwght%5D.woff2';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // lang/dir and the "js" / cursor classes change at runtime, outside React
    <html lang={DEFAULT_LANG} dir={translations[DEFAULT_LANG].dir} className="scroll-smooth" suppressHydrationWarning>
      <head>
        {/* Reveal animations only hide content once JS is known to run */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js');" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {/* Fonts: Latin display + body + mono, Persian. Arabic / Chinese / Cyrillic load on demand */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="preload" href={ESTEDAD} as="font" type="font/woff2" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&family=Vazirmatn:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
