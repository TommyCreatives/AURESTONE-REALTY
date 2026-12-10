'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Mark } from '@/components/brand/Logo';

export default function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const finish = () => {
      document.documentElement.dataset.preloader = 'done';
      document.body.style.overflow = '';
      window.dispatchEvent(new Event('ar:preloader-done'));
      setDone(true);
    };

    let seen = false;
    try { seen = sessionStorage.getItem('ar_preloaded') === '1'; } catch { /* storage unavailable */ }
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (seen || reduce || !root.current) { finish(); return; }

    document.body.style.overflow = 'hidden';
    const el = root.current;
    const ctx = gsap.context(() => {
      const draws = el.querySelectorAll<SVGGeometryElement>('[data-draw]');
      draws.forEach((d) => {
        const len = d.getTotalLength();
        gsap.set(d, { strokeDasharray: len, strokeDashoffset: len });
      });
      gsap.set('.pl-fill', { opacity: 0 });
      gsap.set('.pl-word', { opacity: 0, y: 14 });

      gsap.timeline({
        onComplete: () => {
          try { sessionStorage.setItem('ar_preloaded', '1'); } catch { /* ignore */ }
          finish();
        },
      })
        .to(draws, { strokeDashoffset: 0, duration: 1.0, ease: 'power2.inOut', stagger: 0.07 })
        .to('.pl-fill', { opacity: 1, duration: 0.35 }, '-=0.3')
        .to('.pl-word', { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', stagger: 0.12 }, '-=0.2')
        .to(el, { yPercent: -100, duration: 0.9, ease: 'power4.inOut' }, '+=0.35');
    }, el);

    return () => { ctx.revert(); document.body.style.overflow = ''; };
  }, []);

  if (done) return null;
  return (
    <div ref={root} className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink" aria-hidden="true">
      <Mark className="h-24 w-auto" />
      <div className="mt-8 flex flex-col items-center">
        <span className="pl-word font-serif text-3xl font-semibold tracking-wordmark text-ivory">AURESTONE</span>
        <span className="pl-word mt-2 font-label text-[0.6rem] tracking-[0.55em] text-gold">REALTY</span>
      </div>
    </div>
  );
}
