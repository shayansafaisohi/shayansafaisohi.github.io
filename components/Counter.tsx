'use client';

import { useEffect, useRef, useState } from 'react';
import { useLang } from './LanguageProvider';

// Count-up metric, written with the active language's digits
export function Counter({ value, suffix = '' }: { value: number; suffix?: string }) {
  const { lang } = useLang();
  const [n, setN] = useState(value);
  const [done, setDone] = useState(true);
  const el = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0, timer = 0;
    const obs = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      obs.disconnect();
      timer = window.setTimeout(() => {
        const start = performance.now();
        setDone(false);
        const tick = (now: number) => {
          const t = Math.min((now - start) / 1400, 1);
          setN(Math.round(value * (1 - Math.pow(1 - t, 4))));
          if (t < 1) raf = requestAnimationFrame(tick); else setDone(true);
        };
        raf = requestAnimationFrame(tick);
      }, 500);
    }, { threshold: 0.6 });
    obs.observe(el.current!);
    return () => { obs.disconnect(); clearTimeout(timer); cancelAnimationFrame(raf); };
  }, [value]);

  let text: string;
  try { text = new Intl.NumberFormat(lang).format(n); } catch { text = String(n); }
  return (
    <div ref={el} dir="ltr" className="inline-block font-display text-3xl sm:text-4xl font-bold text-white tabular-nums">
      {text + (done ? suffix : '')}
    </div>
  );
}
