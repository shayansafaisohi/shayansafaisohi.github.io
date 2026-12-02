'use client';

import { useEffect, useRef } from 'react';
import { landmarks } from '@/data/i18n';
import { useLang } from './LanguageProvider';

// Background stack: landmark photo (cross-fades per language), overlay, aurora, grid, particles, grain, cursor layers
export function Background() {
  const { lang } = useLang();
  const layers = useRef<(HTMLDivElement | null)[]>([]);
  const active = useRef(0);

  useEffect(() => {
    const url = landmarks[lang].bgPhoto;
    const apply = () => {
      const bg = layers.current;
      const cur = active.current;
      const next = !bg[cur]?.style.backgroundImage ? cur : 1 - cur;
      bg[next]!.style.backgroundImage = `url('${url}')`;
      bg[next]!.classList.add('is-active');
      if (next !== cur) bg[cur]!.classList.remove('is-active');
      active.current = next;
    };
    const img = new Image();
    img.onload = apply;
    img.onerror = apply;
    img.src = url;
  }, [lang]);

  return (
    <>
      <div id="scroll-progress"></div>
      <div id="landmark-background" aria-hidden="true">
        <div className="bg-layer" ref={(el) => { layers.current[0] = el; }}></div>
        <div className="bg-layer" ref={(el) => { layers.current[1] = el; }}></div>
      </div>
      <div id="landmark-overlay" aria-hidden="true"></div>
      <div className="aurora" aria-hidden="true"><div className="aurora-inner"><span></span><span></span><span></span><span></span></div></div>
      <div className="beams" aria-hidden="true"></div>
      <div className="grid-bg" aria-hidden="true"></div>
      <div id="cursor-glow" aria-hidden="true"></div>
      <canvas id="particles-canvas" className="fixed inset-0 pointer-events-none z-[3] opacity-60" aria-hidden="true"></canvas>
      <div className="grain" aria-hidden="true"></div>
      <canvas id="cursor-trail" aria-hidden="true"></canvas>
      <div id="cursor-ring" aria-hidden="true"><div className="ring"></div></div>
      <div id="cursor-dot" aria-hidden="true"></div>
    </>
  );
}
