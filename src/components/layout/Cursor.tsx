'use client';

import { useEffect, useRef } from 'react';

/** Subtle gold ring that follows the pointer on desktop. Hidden on touch devices and for reduced-motion users. */
export default function Cursor() {
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const el = ring.current;
    if (!fine || reduce || !el) return;

    let x = -100, y = -100, cx = -100, cy = -100, raf = 0, shown = false;
    const move = (e: PointerEvent) => {
      x = e.clientX; y = e.clientY;
      if (!shown) { shown = true; el.style.opacity = '1'; }
      const t = e.target as Element | null;
      el.dataset.hot = t && t.closest('a,button,[role=button],input,select,textarea,label,summary') ? '1' : '0';
    };
    const leave = () => { shown = false; el.style.opacity = '0'; };
    const tick = () => {
      cx += (x - cx) * 0.18; cy += (y - cy) * 0.18;
      el.style.transform = `translate3d(${cx}px,${cy}px,0) translate(-50%,-50%)`;
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener('pointermove', move, { passive: true });
    document.documentElement.addEventListener('pointerleave', leave);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', move);
      document.documentElement.removeEventListener('pointerleave', leave);
    };
  }, []);

  return <div ref={ring} aria-hidden='true' className='pointer-events-none fixed left-0 top-0 z-[90] h-8 w-8 rounded-full border border-gold/70 opacity-0 transition-[opacity,width,height,background-color] duration-300 data-[hot=1]:h-12 data-[hot=1]:w-12 data-[hot=1]:bg-gold/10' />;
}
