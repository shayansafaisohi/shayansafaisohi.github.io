'use client';

import { useEffect } from 'react';
import { EMAIL } from '@/data/site';

// Page-wide effects ported from the original script: scroll progress, active nav link, reveal on scroll,
// card spotlight / tilt, magnetic buttons, custom cursor with trail, background parallax, particle network.
// They work on the rendered DOM, so they run once after mount. Renders nothing.
export function Effects() {
  useEffect(() => {
    const cleanups: (() => void)[] = [];
    const on = <K extends keyof WindowEventMap>(t: Window, type: K, fn: (e: WindowEventMap[K]) => void, opts?: AddEventListenerOptions) => {
      t.addEventListener(type, fn as EventListener, opts);
      cleanups.push(() => t.removeEventListener(type, fn as EventListener, opts));
    };
    const onDoc = <K extends keyof DocumentEventMap>(type: K, fn: (e: DocumentEventMap[K]) => void) => {
      document.addEventListener(type, fn as EventListener);
      cleanups.push(() => document.removeEventListener(type, fn as EventListener));
    };
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(pointer: fine)').matches;

    // ---------- Email links: phones hand mailto: to the mail app ----------
    if (window.matchMedia('(pointer: coarse)').matches) {
      document.querySelectorAll<HTMLAnchorElement>('[data-email-link]').forEach((a) => {
        a.href = `mailto:${EMAIL}`;
        a.removeAttribute('target');
      });
    }

    // ---------- Scroll: progress bar, nav state, active section ----------
    const header = document.getElementById('site-header')!;
    const progress = document.getElementById('scroll-progress')!;
    let scrollTicking = false;
    const onScroll = () => {
      if (scrollTicking) return;
      scrollTicking = true;
      requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        progress.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
        header.classList.toggle('is-scrolled', window.scrollY > 24);
        scrollTicking = false;
      });
    };
    on(window, 'scroll', onScroll, { passive: true });
    onScroll();

    const navLinks = document.querySelectorAll<HTMLElement>('.nav-link');
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((l) => l.classList.toggle('is-active', l.dataset.section === entry.target.id));
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('main section[id]').forEach((s) => sectionObserver.observe(s));
    cleanups.push(() => sectionObserver.disconnect());

    // ---------- Reveal on scroll ----------
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target as HTMLElement;
        el.classList.add('is-visible');
        revealObserver.unobserve(el);
        // Hand transform back to hover/tilt effects once the entrance has played
        const delay = parseInt(getComputedStyle(el).getPropertyValue('--d')) || 0;
        setTimeout(() => { el.removeAttribute('data-reveal'); el.classList.remove('is-visible'); }, delay + 950);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    document.querySelectorAll('[data-reveal]').forEach((el) => revealObserver.observe(el));
    cleanups.push(() => revealObserver.disconnect());

    // ---------- Pointer effects: spotlight, tilt, magnetic, glow, custom cursor, parallax ----------
    const clampUnit = (v: number) => Math.max(-1, Math.min(1, v));
    if (finePointer && !prefersReducedMotion) {
      // depth (px of drift) for the layers inside each project card
      const DEPTHS: [string, number][] = [['.icon-tile', 16], ['h3', 9], ['p', 5], ['ul', 6], ['.pt-6', 3], ['.shrink-0.rounded-full', 11]];
      document.querySelectorAll<HTMLElement>('.spot').forEach((card) => {
        const tilt = card.classList.contains('tilt');
        const st = { tx: 0, ty: 0, th: 0, x: 0, y: 0, h: 0, raf: 0 };
        if (tilt && !card.querySelector(':scope > .glare')) {
          const glare = document.createElement('div');
          glare.className = 'glare';
          card.appendChild(glare);
          DEPTHS.forEach(([sel, dp]) => card.querySelectorAll<HTMLElement>(sel).forEach((el) => { el.dataset.depth = ''; el.style.setProperty('--depth', String(dp)); }));
        }
        const step = () => {
          st.x += (st.tx - st.x) * 0.14;
          st.y += (st.ty - st.y) * 0.14;
          st.h += (st.th - st.h) * 0.12;
          card.style.setProperty('--px', st.x.toFixed(4));
          card.style.setProperty('--py', st.y.toFixed(4));
          card.style.setProperty('--h', st.h.toFixed(4));
          const settled = Math.abs(st.tx - st.x) < 0.001 && Math.abs(st.ty - st.y) < 0.001 && Math.abs(st.th - st.h) < 0.001;
          if (settled) { st.raf = 0; if (!st.th) card.classList.remove('tilting'); }
          else st.raf = requestAnimationFrame(step);
        };
        const kick = () => { card.classList.add('tilting'); if (!st.raf) st.raf = requestAnimationFrame(step); };
        const move = (e: PointerEvent) => {
          const r = card.getBoundingClientRect();
          const x = e.clientX - r.left, y = e.clientY - r.top;
          card.style.setProperty('--mx', `${x}px`);
          card.style.setProperty('--my', `${y}px`);
          if (!tilt) return;
          st.tx = clampUnit((x / r.width) * 2 - 1);
          st.ty = clampUnit((y / r.height) * 2 - 1);
          st.th = 1;
          kick();
        };
        const leave = () => {
          if (!tilt) return;
          st.tx = 0; st.ty = 0; st.th = 0;
          kick();
        };
        card.addEventListener('pointermove', move);
        card.addEventListener('pointerleave', leave);
        cleanups.push(() => { card.removeEventListener('pointermove', move); card.removeEventListener('pointerleave', leave); cancelAnimationFrame(st.raf); });
      });

      document.querySelectorAll<HTMLElement>('.magnetic').forEach((btn) => {
        const move = (e: PointerEvent) => {
          const r = btn.getBoundingClientRect();
          const x = (e.clientX - r.left - r.width / 2) * 0.18;
          const y = (e.clientY - r.top - r.height / 2) * 0.28;
          btn.style.transform = `translate(${x}px, ${y}px)`;
        };
        const leave = () => { btn.style.transform = ''; };
        btn.addEventListener('pointermove', move);
        btn.addEventListener('pointerleave', leave);
        cleanups.push(() => { btn.removeEventListener('pointermove', move); btn.removeEventListener('pointerleave', leave); });
      });

      const glow = document.getElementById('cursor-glow')!;
      let gx = window.innerWidth / 2, gy = window.innerHeight / 2, tx = gx, ty = gy;

      // ----- Custom cursor: instant dot + lagging, velocity-stretched gradient ring + comet trail -----
      const root = document.documentElement;
      root.classList.add('custom-cursor');
      cleanups.push(() => root.classList.remove('custom-cursor'));
      const dot = document.getElementById('cursor-dot')!;
      const ring = document.getElementById('cursor-ring')!;
      const trailCanvas = document.getElementById('cursor-trail') as HTMLCanvasElement;
      const tctx = trailCanvas.getContext('2d')!;
      const trail: { x: number; y: number; life: number }[] = [];
      let rx = tx, ry = ty, lastX = tx, lastY = ty;

      const sizeTrail = () => {
        const r = Math.min(window.devicePixelRatio || 1, 2);
        trailCanvas.width = window.innerWidth * r;
        trailCanvas.height = window.innerHeight * r;
        trailCanvas.style.width = window.innerWidth + 'px';
        trailCanvas.style.height = window.innerHeight + 'px';
        tctx.setTransform(r, 0, 0, r, 0, 0);
      };
      sizeTrail();
      on(window, 'resize', sizeTrail);

      let cursorRaf = 0, trailDirty = false;
      const cursorLoop = () => {
        gx += (tx - gx) * 0.12;
        gy += (ty - gy) * 0.12;
        glow.style.transform = `translate3d(${gx}px, ${gy}px, 0)`;
        rx += (tx - rx) * 0.18;
        ry += (ty - ry) * 0.18;
        const vx = rx - lastX, vy = ry - lastY;
        lastX = rx; lastY = ry;
        const speed = Math.min(Math.hypot(vx, vy), 40);
        const angle = Math.atan2(vy, vx) * 180 / Math.PI;
        const stretch = 1 + speed / 60;
        ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) rotate(${angle}deg) scale(${stretch}, ${1 / stretch})`;

        if (trailDirty || trail.length) tctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
        trailDirty = trail.length > 1;
        for (let i = 0; i < trail.length; i++) trail[i].life -= 0.045;
        while (trail.length && trail[0].life <= 0) trail.shift();
        if (trail.length > 1) {
          tctx.lineCap = 'round';
          tctx.lineJoin = 'round';
          for (let i = 1; i < trail.length; i++) {
            const a = trail[i - 1], b = trail[i];
            const t = i / trail.length;
            tctx.strokeStyle = `hsla(${190 + t * 90}, 95%, 70%, ${b.life * 0.55})`;
            tctx.lineWidth = 1 + t * 3.5;
            tctx.beginPath();
            tctx.moveTo(a.x, a.y);
            tctx.lineTo(b.x, b.y);
            tctx.stroke();
          }
        }
        const settled = Math.abs(tx - gx) < 0.3 && Math.abs(ty - gy) < 0.3 && Math.abs(tx - rx) < 0.3 && Math.abs(ty - ry) < 0.3 && !trail.length && !trailDirty;
        cursorRaf = settled ? 0 : requestAnimationFrame(cursorLoop);
      };
      const wakeCursor = () => { if (!cursorRaf) cursorRaf = requestAnimationFrame(cursorLoop); };
      cleanups.push(() => cancelAnimationFrame(cursorRaf));

      on(window, 'pointermove', (e) => { tx = e.clientX; ty = e.clientY; glow.style.opacity = '1'; wakeCursor(); }, { passive: true });
      onDoc('pointerleave', () => { glow.style.opacity = '0'; });

      on(window, 'pointermove', (e) => {
        root.classList.add('cursor-visible');
        dot.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
        const prev = trail[trail.length - 1];
        if (prev && Math.hypot(e.clientX - prev.x, e.clientY - prev.y) > 160) trail.length = 0; // pointer re-entered / jumped
        trail.push({ x: e.clientX, y: e.clientY, life: 1 });
        if (trail.length > 28) trail.shift();
      }, { passive: true });
      onDoc('pointerleave', () => root.classList.remove('cursor-visible'));
      on(window, 'pointerdown', (e) => {
        root.classList.add('cursor-down');
        const b = document.createElement('span');
        b.className = 'cursor-burst';
        b.style.left = e.clientX + 'px';
        b.style.top = e.clientY + 'px';
        document.body.appendChild(b);
        setTimeout(() => b.remove(), 700);
      });
      on(window, 'pointerup', () => root.classList.remove('cursor-down'));

      const hoverSel = 'a, button, [role="button"], .chip, .project-card';
      const textSel = 'p, h1, h2, h3, li';
      onDoc('pointerover', (e) => {
        const target = e.target as Element;
        const isHover = !!target.closest(hoverSel);
        root.classList.toggle('cursor-hover', isHover);
        root.classList.toggle('cursor-text', !isHover && !!target.closest(textSel));
      });
      wakeCursor();

      // ----- Background parallax: photo follows the pointer slightly, aurora drifts the other way -----
      const parallaxLayers = [document.getElementById('landmark-background'), document.querySelector<HTMLElement>('.aurora')];
      on(window, 'pointermove', (e) => {
        const px = (e.clientX / window.innerWidth - 0.5) * -18;
        const py = (e.clientY / window.innerHeight - 0.5) * -14;
        parallaxLayers.forEach((el) => { el?.style.setProperty('--px', `${px.toFixed(1)}px`); el?.style.setProperty('--py', `${py.toFixed(1)}px`); });
      }, { passive: true });
    }

    // ---------- Particle network ----------
    const canvas = document.getElementById('particles-canvas') as HTMLCanvasElement;
    const ctx = canvas.getContext('2d')!;
    const mouse = { x: -9999, y: -9999 };
    const LINK_DIST = 120;

    class Particle {
      x = Math.random() * window.innerWidth;
      y = Math.random() * window.innerHeight;
      size = Math.random() * 1.6 + 0.4;
      speedX = (Math.random() - 0.5) * 0.3;
      speedY = (Math.random() - 0.5) * 0.3;
      opacity = Math.random() * 0.5 + 0.35;
      phase = Math.random() * Math.PI * 2;
      update() {
        const dx = this.x - mouse.x, dy = this.y - mouse.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < 140 * 140) {
          const f = (1 - Math.sqrt(d2) / 140) * 0.6;
          this.x += (dx / (Math.sqrt(d2) || 1)) * f;
          this.y += (dy / (Math.sqrt(d2) || 1)) * f;
        }
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.x < 0 || this.x > window.innerWidth) this.speedX *= -1;
        if (this.y < 0 || this.y > window.innerHeight) this.speedY *= -1;
      }
      draw(time: number) {
        const twinkle = 0.55 + 0.45 * Math.sin(time * 0.002 + this.phase);
        ctx.fillStyle = `rgba(103, 232, 249, ${this.opacity * twinkle})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    const particles: Particle[] = [];

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = window.innerWidth + 'px';
      canvas.style.height = window.innerHeight + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const target = Math.round(Math.min(70, (window.innerWidth * window.innerHeight) / 22000));
      while (particles.length < target) particles.push(new Particle());
      particles.length = target;
    };
    on(window, 'resize', resizeCanvas);
    on(window, 'pointermove', (e) => { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
    resizeCanvas();

    // Occasional shooting stars streaking across the sky
    const meteors: { x: number; y: number; vx: number; vy: number; life: number }[] = [];
    const spawnMeteor = () => {
      const fromLeft = Math.random() < 0.5;
      meteors.push({
        x: fromLeft ? Math.random() * window.innerWidth * 0.6 : window.innerWidth * (0.4 + Math.random() * 0.6),
        y: Math.random() * window.innerHeight * 0.4,
        vx: (fromLeft ? 1 : -1) * (7 + Math.random() * 5),
        vy: 3 + Math.random() * 2.5,
        life: 1,
      });
    };
    const drawMeteors = () => {
      if (Math.random() < 0.006 && meteors.length < 2) spawnMeteor();
      for (let i = meteors.length - 1; i >= 0; i--) {
        const m = meteors[i];
        m.x += m.vx; m.y += m.vy; m.life -= 0.012;
        const tailX = m.x - m.vx * 14, tailY = m.y - m.vy * 14;
        const g = ctx.createLinearGradient(m.x, m.y, tailX, tailY);
        g.addColorStop(0, `rgba(236, 254, 255, ${m.life})`);
        g.addColorStop(0.3, `rgba(103, 232, 249, ${m.life * 0.6})`);
        g.addColorStop(1, 'rgba(129, 140, 248, 0)');
        ctx.strokeStyle = g;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();
        if (m.life <= 0 || m.y > window.innerHeight || m.x < -200 || m.x > window.innerWidth + 200) meteors.splice(i, 1);
      }
    };

    let running = !prefersReducedMotion;
    let raf = 0;
    const animate = (time = 0) => {
      if (!running) return;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      drawMeteors();
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.update();
        p.draw(time);
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x, dy = p.y - q.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < LINK_DIST * LINK_DIST) {
            ctx.globalAlpha = 0.18 * (1 - Math.sqrt(d2) / LINK_DIST);
            ctx.strokeStyle = 'rgb(129, 140, 248)';
            ctx.lineWidth = 0.6;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }
        ctx.globalAlpha = 1;
        const mdx = p.x - mouse.x, mdy = p.y - mouse.y;
        const md2 = mdx * mdx + mdy * mdy;
        if (md2 < 180 * 180) {
          const md = Math.sqrt(md2);
          ctx.strokeStyle = `rgba(34, 211, 238, ${0.35 * (1 - md / 180)})`;
          ctx.lineWidth = 0.7;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
      }
      raf = requestAnimationFrame(animate);
    };
    onDoc('visibilitychange', () => {
      const shouldRun = !document.hidden && !prefersReducedMotion;
      if (shouldRun && !running) { running = true; animate(); }
      else if (!shouldRun) running = false;
    });
    animate();
    cleanups.push(() => { running = false; cancelAnimationFrame(raf); });

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return null;
}
