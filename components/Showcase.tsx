'use client';

import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { SectionLabel } from './SectionHeading';
import { T } from './T';
import { d } from './style';

// Showcase video: plays while on screen, unless the visitor paused it
export function Showcase() {
  const video = useRef<HTMLVideoElement>(null);
  const userPaused = useRef(false);
  const [paused, setPaused] = useState(true);

  useEffect(() => {
    const v = video.current!;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting && !userPaused.current && !reduced) v.play().catch(() => {});
        else if (!e.isIntersecting) v.pause();
      });
    }, { threshold: 0.25 });
    obs.observe(v);
    return () => obs.disconnect();
  }, []);

  const toggle = () => {
    const v = video.current!;
    userPaused.current = !v.paused;
    if (v.paused) v.play().catch(() => {}); else v.pause();
  };

  return (
    <section id="showcase" className="space-y-10 scroll-mt-28">
      <div data-reveal>
        <SectionLabel num="04" tag="showTag" tone="violet" />
        <T as="p" k="showDesc" className="font-display text-white text-xl sm:text-2xl font-bold leading-relaxed mt-3 max-w-3xl" />
      </div>

      <div data-reveal style={d(120)} className="spot accent-violet relative rounded-[1.75rem] p-[6px] bg-slate-900/60 backdrop-blur shadow-[0_40px_120px_-40px_rgba(124,58,237,0.6)]">
        <div className="relative overflow-hidden rounded-[1.4rem] bg-[#05070d] aspect-video">
          <video ref={video} id="showcase-video" className="w-full h-full object-cover" src="/assets/showcase.mp4" poster="/assets/showcase-poster.jpg" muted loop playsInline preload="metadata" aria-label="Animated walkthrough of the projects" onPlay={() => setPaused(false)} onPause={() => setPaused(true)}></video>
          <button id="video-toggle" onClick={toggle} aria-label="Pause / play" className="no-print absolute top-3 right-3 rtl:right-auto rtl:left-3 w-9 h-9 rounded-full bg-black/50 hover:bg-black/70 backdrop-blur text-white grid place-items-center ring-1 ring-white/15 transition-colors">
            {paused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </section>
  );
}
