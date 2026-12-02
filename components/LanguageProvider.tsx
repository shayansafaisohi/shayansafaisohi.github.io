'use client';

import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { DEFAULT_LANG, extraFonts, translations, type Dict, type Lang } from '@/data/i18n';

type Ctx = { lang: Lang; dict: Dict; setLanguage: (lang: string) => void };
const LanguageContext = createContext<Ctx>({ lang: DEFAULT_LANG, dict: translations[DEFAULT_LANG], setLanguage: () => {} });
export const useLang = () => useContext(LanguageContext);

const loadedFonts = new Set<string>();
function ensureFonts(lang: Lang) {
  const family = extraFonts[lang];
  if (!family || loadedFonts.has(lang)) return;
  loadedFonts.add(lang);
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = `https://fonts.googleapis.com/css2?${family}&display=swap`;
  document.head.appendChild(link);
}

const isLang = (v: string | null): v is Lang => !!v && v in translations;

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  // The static HTML is rendered in the default language (fa); a saved choice is applied after load.
  const [lang, setLang] = useState<Lang>(DEFAULT_LANG);
  const langRef = useRef<Lang>(DEFAULT_LANG);
  const switching = useRef(false);

  const setLanguage = useCallback((next: string, initial = false) => {
    if (!isLang(next)) return;
    try { localStorage.setItem('preferred_lang', next); } catch {}
    if (next === langRef.current && !initial) return;
    langRef.current = next;
    ensureFonts(next);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (initial || reduced) return setLang(next);
    // Fade the page out, swap the texts, fade back in
    document.getElementById('page-content')?.classList.add('is-switching');
    switching.current = true;
    setTimeout(() => setLang(next), 220);
  }, []);

  useEffect(() => {
    let saved: string | null = DEFAULT_LANG;
    try { saved = localStorage.getItem('preferred_lang') || DEFAULT_LANG; } catch {}
    setLanguage(isLang(saved) ? saved : DEFAULT_LANG, true);
  }, [setLanguage]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = translations[lang].dir;
    if (switching.current) {
      switching.current = false;
      requestAnimationFrame(() => document.getElementById('page-content')?.classList.remove('is-switching'));
    }
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, dict: translations[lang], setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}
