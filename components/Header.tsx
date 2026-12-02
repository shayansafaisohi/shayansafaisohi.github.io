'use client';

import { useEffect, useRef, useState } from 'react';
import { ChevronDown, FileDown, Mail } from 'lucide-react';
import { landmarks, languageMenu } from '@/data/i18n';
import { EMAIL_HREF } from '@/data/site';
import { useLang } from './LanguageProvider';
import { T } from './T';

const navItems = [
  { id: 'about', k: 'navAbout' },
  { id: 'projects', k: 'navProjects' },
  { id: 'skills', k: 'navStack' },
  { id: 'showcase', k: 'navContact' },
] as const;

export function Header() {
  const { lang, dict, setLanguage } = useLang();
  const lm = landmarks[lang];
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => { if (!wrap.current?.contains(e.target as Node)) setOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('click', onClick);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('click', onClick); document.removeEventListener('keydown', onKey); };
  }, []);

  return (
    <header id="site-header" className="fixed top-4 inset-x-0 mx-auto w-[94%] max-w-5xl z-50">
      <nav className="glass-card rounded-2xl px-4 sm:px-5 py-2.5 flex items-center justify-between shadow-2xl">

        <a href="#about" className="flex items-center space-x-3 rtl:space-x-reverse group">
          <div className="relative w-10 h-7 rounded-md overflow-hidden ring-1 ring-white/20 shadow-lg bg-slate-900 shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img id="nav-real-flag" src={lm.flagUrl} alt="Country Flag" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
          </div>
          <div>
            <span className="font-display font-bold text-white block text-sm sm:text-[15px] leading-tight whitespace-nowrap">Shayan Safai Sohi</span>
            <span id="nav-country-tag" className="text-[11px] text-cyan-300/90 font-mono flex items-center gap-1">
              <span>{lm.countryName}</span>
            </span>
          </div>
        </a>

        <div className="hidden md:flex items-center space-x-7 rtl:space-x-reverse text-sm font-medium text-slate-300">
          {navItems.map((n) => (
            <T key={n.id} as="a" k={n.k} href={`#${n.id}`} className="nav-link" data-section={n.id} />
          ))}
        </div>

        <div className="flex items-center space-x-2 rtl:space-x-reverse">

          <div className="relative" ref={wrap}>
            <button id="lang-btn" onClick={() => setOpen((o) => !o)} aria-haspopup="true" aria-expanded={open} className="h-9 px-3 rounded-xl bg-slate-800/70 hover:bg-slate-700/80 text-slate-200 text-xs font-semibold flex items-center gap-2 border border-white/10 transition-colors">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img id="current-dropdown-flag" src={lm.dropdownFlag} alt="" className="w-4 h-3 rounded-[2px] object-cover" />
              <span id="current-lang-code" className="uppercase font-mono">{dict.code}</span>
              <ChevronDown className="chev w-3.5 h-3.5 text-slate-400" />
            </button>

            <div id="lang-menu" role="menu" className={`absolute right-0 rtl:right-auto rtl:left-0 mt-2 w-52 rounded-2xl glass-card p-1.5 shadow-2xl z-50 text-xs${open ? ' is-open' : ''}`}>
              {languageMenu.map((m) => (
                <button
                  key={m.lang}
                  data-lang={m.lang}
                  onClick={() => { setOpen(false); setLanguage(m.lang); }}
                  className={`w-full text-left rtl:text-right px-3 py-2 rounded-lg hover:bg-white/5 hover:text-cyan-200 flex items-center justify-between transition-colors${m.lang === lang ? ' is-current' : ''}`}
                  style={m.lang === 'fa' ? { fontFamily: 'Vazirmatn, sans-serif' } : undefined}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <span className="flex items-center gap-2.5"><img src={`https://flagcdn.com/w40/${m.flag}.png`} alt="" className="w-5 h-3.5 rounded-[2px] object-cover" /> {m.label}</span>
                  <span className="text-[10px] font-mono text-slate-500">{m.lang.toUpperCase()}</span>
                </button>
              ))}
            </div>
          </div>

          {/* One resume per site language; English keeps the plain file name */}
          <a id="cv-link" href={`/assets/resume-${lang}.pdf`} download={lang === 'en' ? 'Shayan-Safai-Sohi-Resume.pdf' : `Shayan-Safai-Sohi-Resume-${lang.toUpperCase()}.pdf`} aria-label="Resume (PDF)" className="no-print hidden sm:flex h-9 px-2.5 rounded-xl bg-slate-800/70 hover:bg-slate-700/80 text-slate-300 hover:text-white transition-colors text-xs items-center gap-1.5 border border-white/10">
            <FileDown className="w-4 h-4" />
            <T k="btnSavePdf" className="hidden lg:inline" />
          </a>
          <a href={EMAIL_HREF} target="_blank" rel="noopener" data-email-link className="h-9 px-3 rounded-xl bg-cyan-400/10 hover:bg-cyan-400/20 text-cyan-300 border border-cyan-400/30 transition-colors flex items-center gap-1.5 text-xs font-semibold">
            <Mail className="w-4 h-4" />
            <T k="navContactBtn" className="hidden sm:inline" />
          </a>
        </div>
      </nav>
    </header>
  );
}
